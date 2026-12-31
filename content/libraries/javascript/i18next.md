---
title: i18next
summary: Translations for any JavaScript app, with plurals, fallbacks and loading on demand.
category: frontend-development
subcategory: internationalization
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 27.2.17
released: 2026-12-25
verified: 2026-12-31
supportedVersions: Node.js >=22
repositoryUrl: https://github.com/i18next/i18next
websiteUrl: https://www.i18next.com
documentationUrl: https://www.i18next.com
purpose: i18next looks up text by key in the current language and fills in values. Separate packages connect it to React, Vue and other frameworks, and load or detect languages.
solves:
  - Plural forms, which differ between languages
  - Missing translations that leave empty text
  - Shipping every language to every visitor
useCases:
  - Websites in several languages
  - Emails and messages sent from a server
  - Mobile and desktop apps built with JavaScript
languages:
  - typescript
  - javascript
technologies:
  - react
  - vue
  - nodejs
tags:
  - internationalization
  - translation
packages:
  - manager: npm
    name: i18next
installation:
  - label: npm
    command: npm install i18next
  - label: pnpm
    command: pnpm add i18next
  - label: Yarn
    command: yarn add i18next
  - label: Bun
    command: bun add i18next
platforms:
  - Browser
  - Node.js
alternatives:
  - libraries/react-intl
---

## How it works

Resources are grouped by language and namespace. When a key has `count`, i18next picks the form that `Intl.PluralRules` gives for that language; Arabic, for example, has six. A missing key falls back to `fallbackLng`. Values are escaped by default, which React already does, so React apps turn that off.

## Example

```ts
import i18next from "i18next";

await i18next.init({
  lng: "ar",
  fallbackLng: "en",
  resources: {
    en: {
      translation: {
        welcome: "Hello {{name}}",
        item_one: "{{count}} item",
        item_other: "{{count}} items",
      },
    },
    ar: {
      translation: {
        welcome: "أهلا {{name}}",
        item_zero: "لا عناصر",
        item_one: "عنصر واحد",
        item_two: "عنصران",
        item_few: "{{count}} عناصر",
        item_many: "{{count}} عنصرا",
        item_other: "{{count}} عنصر",
      },
    },
  },
});

console.log(i18next.t("welcome", { name: "Mona" }));
console.log(i18next.t("item", { count: 2 }));
await i18next.changeLanguage("en");
console.log(i18next.t("item", { count: 2 })); // "2 items"
```
