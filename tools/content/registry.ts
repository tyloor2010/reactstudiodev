/** Asks package registries and GitHub what they say about a package or repository today. */

export interface PackageFacts {
  version: string;
  released: string | null;
  license: string | null;
  repositoryUrl: string | null;
  homepage: string | null;
  documentation: string | null;
  dependencies: string[];
  /** Versions of the language, runtime or host library it accepts. */
  supports: string | null;
  deprecated: string | null;
}

export interface RepositoryFacts {
  /** The repository's current address, after any rename. */
  url: string;
  archived: boolean;
  license: string | null;
  lastCommit: string | null;
}

const DAY = 24 * 60 * 60 * 1000;
const HEADERS = { "user-agent": "ReactStudio content check" };

async function request(url: string, init: RequestInit = {}): Promise<Response> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: HEADERS,
        signal: AbortSignal.timeout(30_000),
        ...init,
      });
      if (attempt >= 3 || (response.status !== 429 && response.status < 500)) return response;
    } catch (error) {
      if (attempt >= 3) throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, 2000 * 2 ** attempt));
  }
}

async function json<T>(url: string): Promise<T | null> {
  const response = await request(url);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return (await response.json()) as T;
}

/** The https address of a GitHub repository written in any of the forms registries use. */
export function githubUrl(value: string | null | undefined): string | null {
  const match = /github\.com[/:]([\w.-]+)\/([\w.-]+)/.exec(value ?? "");
  return match ? `https://github.com/${match[1]}/${match[2]?.replace(/\.git$/, "")}` : null;
}

interface NpmPackage {
  "dist-tags": { latest: string };
  time: Record<string, string>;
  versions: Record<
    string,
    {
      license?: string | { type?: string };
      repository?: string | { url?: string };
      homepage?: string;
      dependencies?: Record<string, string>;
      peerDependencies?: Record<string, string>;
      peerDependenciesMeta?: Record<string, { optional?: boolean }>;
      engines?: { node?: string };
      deprecated?: string;
    }
  >;
}

async function npm(name: string): Promise<PackageFacts | null> {
  const data = await json<NpmPackage>(`https://registry.npmjs.org/${name.replace("/", "%2F")}`);
  const version = data?.["dist-tags"].latest;
  const latest = version ? data?.versions[version] : undefined;
  if (!data || !version || !latest) return null;
  const peers = Object.entries(latest.peerDependencies ?? {}).filter(
    ([peer]) => !latest.peerDependenciesMeta?.[peer]?.optional && !peer.startsWith("@types/"),
  );
  const { license, repository } = latest;
  return {
    version,
    released: data.time[version]?.slice(0, 10) ?? null,
    license: (typeof license === "string" ? license : license?.type) ?? null,
    repositoryUrl: githubUrl(typeof repository === "string" ? repository : repository?.url),
    homepage: latest.homepage ?? null,
    documentation: null,
    dependencies: Object.keys(latest.dependencies ?? {}),
    supports:
      [
        ...(latest.engines?.node ? [`Node.js ${latest.engines.node}`] : []),
        ...peers.map(([peer, range]) => `${peer} ${range}`),
      ].join(", ") || null,
    deprecated: latest.deprecated ?? null,
  };
}

interface PyPiPackage {
  info: {
    version: string;
    license: string | null;
    license_expression: string | null;
    classifiers: string[];
    requires_python: string | null;
    requires_dist: string[] | null;
    home_page: string | null;
    project_urls: Record<string, string> | null;
    yanked: boolean;
  };
  urls: { upload_time: string }[];
}

async function pip(name: string): Promise<PackageFacts | null> {
  const data = await json<PyPiPackage>(`https://pypi.org/pypi/${name}/json`);
  if (!data) return null;
  const { info } = data;
  const links = Object.entries(info.project_urls ?? {});
  const classifier = info.classifiers.find((line) => line.startsWith("License :: OSI Approved ::"));
  // Some packages paste the whole license text into this field.
  const short = info.license && info.license.length < 60 ? info.license : null;
  return {
    version: info.version,
    released: data.urls[0]?.upload_time.slice(0, 10) ?? null,
    license: info.license_expression ?? short ?? classifier?.split(" :: ").at(-1) ?? null,
    repositoryUrl:
      links
        .filter(([label]) => /source|repo|code|github|home/i.test(label))
        .map(([, url]) => githubUrl(url))
        .find(Boolean) ??
      links.map(([, url]) => githubUrl(url)).find(Boolean) ??
      githubUrl(info.home_page),
    homepage: links.find(([label]) => /home/i.test(label))?.[1] ?? (info.home_page || null),
    documentation: links.find(([label]) => /^doc/i.test(label))?.[1] ?? null,
    dependencies: [
      ...new Set(
        (info.requires_dist ?? [])
          .filter((line) => !line.includes(";"))
          .map((line) => /^[\w.-]+/.exec(line)?.[0] ?? line),
      ),
    ],
    supports: info.requires_python ? `Python ${info.requires_python}` : null,
    deprecated: info.yanked ? "The latest version was withdrawn" : null,
  };
}

interface Crate {
  crate: {
    max_stable_version: string | null;
    max_version: string;
    repository: string | null;
    homepage: string | null;
    documentation: string | null;
  };
  versions: {
    num: string;
    created_at: string;
    license: string | null;
    rust_version: string | null;
    yanked: boolean;
  }[];
}

async function cargo(name: string): Promise<PackageFacts | null> {
  const data = await json<Crate>(`https://crates.io/api/v1/crates/${name}`);
  if (!data) return null;
  const version = data.crate.max_stable_version ?? data.crate.max_version;
  const latest = data.versions.find((item) => item.num === version);
  return {
    version,
    released: latest?.created_at.slice(0, 10) ?? null,
    license: latest?.license ?? null,
    repositoryUrl: githubUrl(data.crate.repository),
    homepage: data.crate.homepage,
    documentation: data.crate.documentation ?? `https://docs.rs/${name}`,
    dependencies: [],
    supports: latest?.rust_version ? `Rust ${latest.rust_version} or later` : null,
    deprecated: latest?.yanked ? "The latest version was withdrawn" : null,
  };
}

const REGISTRIES: Record<string, (name: string) => Promise<PackageFacts | null>> = {
  npm,
  pip,
  cargo,
};

export const canCheck = (manager: string) => Object.hasOwn(REGISTRIES, manager);

/** Null when the registry has no such package. */
export async function packageFacts(manager: string, name: string): Promise<PackageFacts | null> {
  const lookup = REGISTRIES[manager];
  if (!lookup) throw new Error(`No registry lookup for "${manager}"`);
  return lookup(name);
}

/** Reads the public repository page, which needs no token and has no hourly limit of 60. */
export async function repositoryFacts(url: string): Promise<RepositoryFacts | null> {
  const response = await request(url);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  const page = await response.text();
  const license = /"spdxId":"([^"]+)"/.exec(page)?.[1] ?? null;
  const feed = await request(`${response.url}/commits.atom`);
  const lastCommit = feed.ok
    ? (/<entry>[\s\S]*?<updated>([^<]+)</.exec(await feed.text())?.[1]?.slice(0, 10) ?? null)
    : null;
  return {
    url: response.url.replace(/\/$/, ""),
    archived: page.includes('"isArchived":true'),
    license: license === "NOASSERTION" ? null : license,
    lastCommit,
  };
}

/** The newest full release on GitHub, or null for repositories that publish none. */
export async function latestRelease(url: string) {
  const response = await request(`${url}/releases/latest`);
  const tag = /\/releases\/tag\/(.+)$/.exec(response.url)?.[1];
  if (!tag) return null;
  const page = await response.text();
  const released = /<relative-time[^>]*datetime="(\d{4}-\d{2}-\d{2})/.exec(page)?.[1] ?? null;
  return { version: decodeURIComponent(tag).replace(/^v(?=\d)/, ""), released };
}

/** "active" needs a release or a commit in the past year. */
export function statusOf(facts: {
  archived: boolean;
  deprecated?: string | null;
  dates: (string | null)[];
}): "active" | "maintenance" | "archived" {
  if (facts.archived || facts.deprecated) return "archived";
  const recent = facts.dates.some((date) => date && Date.now() - Date.parse(date) < 365 * DAY);
  return recent ? "active" : "maintenance";
}

/** Null when the address works, otherwise what went wrong. */
export async function linkProblem(url: string): Promise<string | null> {
  try {
    const response = await request(url, {
      headers: { ...HEADERS, accept: "text/html,*/*", "user-agent": "Mozilla/5.0 ReactStudio" },
    });
    void response.body?.cancel();
    // Sites that block automated visits still work in a browser.
    if (response.ok || [401, 403, 405, 429].includes(response.status)) return null;
    return `answered ${response.status}`;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}

/** Runs a job for every item, a few at a time. */
export async function eachOf<T, R>(
  items: T[],
  limit: number,
  job: (item: T) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await job(items[index] as T);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}
