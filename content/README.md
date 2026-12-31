# Managing the library

Everything on the website comes from this folder. Change a file here on GitHub, and the website updates by itself a few minutes later.

## Where things are

| Folder                                                    | What it holds                                                 |
| --------------------------------------------------------- | ------------------------------------------------------------- |
| `projects`, `libraries`, `tools`, `knowledge`, `snippets` | One file for each page in that section                        |
| `taxonomy`                                                | The lists of categories, languages, technologies and licenses |
| `site.json`                                               | The site's name and description                               |

Two more folders are outside this one: `public/downloads` for files people can download, and `public/media` for screenshots.

## Add a page

1. Open the folder of the section, then open a page that resembles the one you want and copy its text.
2. Go back to the folder and choose **Add file → Create new file**.
3. Name the file in lowercase with hyphens, ending in `.md`. The name becomes the address: `libraries/javascript/my-library.md` appears at `/libraries/my-library`. The folders inside a section only keep files tidy and aren't part of the address.
4. Paste the text, change it, and choose **Commit changes**.

The part between the two `---` lines holds the facts. The text below it is the page itself, written in Markdown.

## Edit, hide or remove a page

- **Edit:** open the file, choose the pencil, change it, and set `updated` to today's date.
- **Hide while you work on it:** set `publication: draft`.
- **Remove it but keep the file:** set `publication: archived`.
- **Delete it for good:** delete the file. Remove its name from the `related` list of other pages too.

## The facts

Every page needs these:

| Field                | Meaning                                              |
| -------------------- | ---------------------------------------------------- |
| `title`              | The name. Two pages in one section cannot share it.  |
| `summary`            | One sentence, up to 240 characters                   |
| `category`           | The `id` of a category in `taxonomy/categories.json` |
| `publication`        | `published`, `draft` or `archived`                   |
| `created`, `updated` | Dates written as `2026-12-31`                        |

Every page can also have these:

| Field                       | Example                                                                             |
| --------------------------- | ----------------------------------------------------------------------------------- |
| `languages`, `technologies` | `[typescript, python]`, using the `id` from the lists in `taxonomy`                 |
| `tags`                      | `[http, testing]`                                                                   |
| `related`                   | `[libraries/zod, knowledge/rest-api]`. The link shows on both pages.                |
| `references`                | A list of `label` and `url`                                                         |
| `downloads`                 | A list of `label` and `file`, such as `downloads/starter.zip`                       |
| `media`                     | A list of `src`, such as `media/editor.png`, and `alt`, which describes the picture |
| `subcategory`               | The `id` of a topic listed under the page's category                                |
| `useCases`                  | A list of things people use it for                                                  |
| `alternatives`              | `[libraries/jotai]`, resources that can take its place                              |
| `featured`                  | `true` shows a project in the slideshow on the home page                            |

Each section has its own fields as well:

| Section   | Required                                                                        | Optional                                                                                 |
| --------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Projects  | `status` (`active`, `maintenance` or `archived`), `license`, `repositoryUrl`    | `websiteUrl`, `documentationUrl`, `version`, `installation`, `dependencies`, `platforms` |
| Libraries | `license`, `repositoryUrl`, `documentationUrl`, `packages`, `installation`      | `websiteUrl`, `version`, `supportedVersions`, `dependencies`, `platforms`                |
| Tools     | `websiteUrl`, `platforms`, `features`, `pricing` (`free`, `freemium` or `paid`) | `documentationUrl`, `repositoryUrl`, `license`, `version`, `installation`, `pricingNote` |
| Knowledge | `difficulty` (`beginner`, `intermediate` or `advanced`)                         |                                                                                          |
| Snippets  | `difficulty`, `filename`                                                        | `license`, `sourceUrl`, `dependencies`                                                   |

Libraries and projects can also have:

| Field                       | For       | Meaning                                                               |
| --------------------------- | --------- | --------------------------------------------------------------------- |
| `purpose`                   | Both      | What it does and why it exists, in two or three sentences             |
| `status`                    | Both      | `active` means a release or change in the past year                   |
| `released`, `verified`      | Both      | The date of that version, and the day it was compared with its source |
| `solves`                    | Libraries | A list of problems it solves                                          |
| `features`, `requirements`  | Projects  | What it offers, and what it needs before it runs                      |
| `architecture`, `databases` | Projects  | How it is put together, and the databases it can use                  |
| `dockerImage`               | Projects  | The official container image                                          |

For a snippet, the first code block is the code people copy and download. `filename` is the name of the downloaded file.

## Add a download

1. Upload the file to `public/downloads`. GitHub's website accepts files up to 25 MB.
2. List it in the page:

```yaml
downloads:
  - label: Starter project
    file: downloads/starter.zip
```

Link to the official source for anything larger, and never add installed packages such as a `node_modules` folder. GitHub limits the published site to 1 GB, and the build stops when a file is over 25 MB or the site is over 800 MB.

## Counting finished pages

Only complete pages count toward the targets of 1,000 libraries, 200 projects, 150 tools, 300 concepts and 200 snippets. Every run in the **Actions** tab shows a report with the count of each section and what unfinished pages are missing.

**Check content** also runs every Monday. It compares each library and project with npm, PyPI and GitHub, opens every link, and lists new versions and problems. It changes nothing by itself.

## Add a category, language or license

Open the list in `taxonomy` and add a line with an `id` and a `name`. The `id` is what you write in the pages, and the `name` is what visitors see. A category appears on the site once a page uses it.

## When an update doesn't appear

Open the **Actions** tab on GitHub. A red mark means the check found a mistake and the website kept its last good version. Open the failed run to see the file and what to fix, for example:

```text
content/libraries/zod.md: unknown license "MITT". Add it to content/taxonomy/licenses.json or fix the spelling
```
