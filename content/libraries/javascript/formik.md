---
title: Formik
summary: A form helper for React that tracks values, errors and visited fields with controlled inputs.
category: frontend-development
subcategory: forms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: maintenance
license: Apache-2.0
version: 2.4.9
released: 2025-11-10
verified: 2026-12-31
supportedVersions: react >=16.8.0
repositoryUrl: https://github.com/jaredpalmer/formik
websiteUrl: https://formik.org
documentationUrl: https://formik.org/docs/overview
purpose: Formik holds the values of a form in React state and gives inputs their value and handlers. It is found in many existing React codebases.
solves:
  - Writing state for values, errors and touched fields
  - Submitting only when a form is valid
useCases:
  - Maintaining apps that already use it
  - Simple forms with a few controlled fields
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - forms
  - validation
packages:
  - manager: npm
    name: formik
installation:
  - label: npm
    command: npm install formik
  - label: pnpm
    command: pnpm add formik
  - label: Yarn
    command: yarn add formik
  - label: Bun
    command: bun add formik
dependencies:
  - "@types/hoist-non-react-statics"
  - deepmerge
  - hoist-non-react-statics
  - lodash
  - lodash-es
  - react-fast-compare
  - tiny-warning
  - tslib
alternatives:
  - libraries/react-hook-form
  - libraries/tanstack-form
---

## How it works

`useFormik` returns `values`, `errors` and `touched`, plus handlers that match an input by its `name`. A `validate` function returns an object with a message for each invalid field. Every change updates React state, so very large forms re-render more than with libraries that keep inputs uncontrolled. Check its release date before choosing it for new work.

## Example

```tsx
import { useFormik } from "formik";

export function ContactForm({ send }: { send: (values: { message: string }) => Promise<void> }) {
  const form = useFormik({
    initialValues: { message: "" },
    validate: (values) => (values.message.trim() ? {} : { message: "Write a message first" }),
    onSubmit: async (values, { resetForm }) => {
      await send(values);
      resetForm();
    },
  });

  return (
    <form onSubmit={form.handleSubmit}>
      <label htmlFor="message">Message</label>
      <textarea id="message" {...form.getFieldProps("message")} />
      {form.touched.message && form.errors.message && <p role="alert">{form.errors.message}</p>}
      <button disabled={form.isSubmitting}>Send</button>
    </form>
  );
}
```
