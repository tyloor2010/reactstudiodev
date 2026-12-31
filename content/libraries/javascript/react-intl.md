---
title: React Intl
summary: Translated messages, dates, numbers and relative time for React, using the ICU message format.
category: frontend-development
subcategory: internationalization
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 13.0.1
released: 2026-12-29
verified: 2026-12-31
supportedVersions: react >=18.0.0
repositoryUrl: https://github.com/formatjs/formatjs
websiteUrl: https://formatjs.github.io/docs/react-intl
documentationUrl: https://formatjs.github.io/docs/react-intl/
purpose: React Intl is part of FormatJS. It formats text with the ICU message syntax used by many translation tools, and formats values with the browser's own Intl features.
solves:
  - Sentences whose wording depends on a number or gender
  - Dates and prices written the wrong way for a country
useCases:
  - React apps translated by professional tools
  - Prices and dates for several countries
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - internationalization
  - translation
  - formatting
packages:
  - manager: npm
    name: react-intl
installation:
  - label: npm
    command: npm install react-intl
  - label: pnpm
    command: pnpm add react-intl
  - label: Yarn
    command: yarn add react-intl
  - label: Bun
    command: bun add react-intl
dependencies:
  - "@formatjs/intl"
  - intl-messageformat
  - "@formatjs/icu-messageformat-parser"
alternatives:
  - libraries/i18next
---

## How it works

A message has an id and a default text. The ICU syntax keeps plural and select rules inside the message, so translators control the whole sentence. `IntlProvider` sets the language and messages. `FormattedMessage` is used in markup, and `useIntl` where a plain string is needed, such as an `aria-label`.

## Example

```tsx
import { FormattedDate, FormattedMessage, FormattedNumber, IntlProvider } from "react-intl";

const german = {
  "cart.summary": "{count, plural, one {# Artikel} other {# Artikel}} im Warenkorb",
};

export function CartSummary({ count, total }: { count: number; total: number }) {
  return (
    <IntlProvider locale="de" messages={german}>
      <p>
        <FormattedMessage
          id="cart.summary"
          defaultMessage="{count, plural, one {# item} other {# items}} in your cart"
          values={{ count }}
        />
      </p>
      <p>
        <FormattedNumber value={total} style="currency" currency="EUR" />
        {", "}
        <FormattedDate value={new Date()} dateStyle="medium" />
      </p>
    </IntlProvider>
  );
}
```
