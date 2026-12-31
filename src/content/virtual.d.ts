declare module "virtual:library-index" {
  const index: import("./types").LibraryIndex;
  export default index;
}

declare module "virtual:library-resources" {
  const resources: import("./types").ResourceSummary[];
  export default resources;
}

declare module "virtual:library-items" {
  type Load<T> = () => Promise<{ default: T }>;
  const items: Record<string, Load<Record<string, Load<import("./types").ResourceDetail>>>>;
  export default items;
}
