---
title: React Hook Form
summary: Forms for React that keep values in the inputs themselves, so typing doesn't re-render the whole form.
category: frontend-development
subcategory: forms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 7.94.0
released: 2026-12-18
verified: 2026-12-31
supportedVersions: Node.js >=18.0.0, react ^16.8.0 || ^17 || ^18 || ^19
repositoryUrl: https://github.com/react-hook-form/react-hook-form
websiteUrl: https://react-hook-form.com
documentationUrl: https://react-hook-form.com
purpose: React Hook Form registers native inputs and reads them when needed. It handles validation, errors, dirty fields and submission, and connects to schema validators such as Zod.
solves:
  - Large forms that slow down on every key press
  - Repeated onChange and value code for each field
  - Showing the right error at the right time
useCases:
  - Sign-up, checkout and settings forms
  - Forms with rows that can be added and removed
  - Sharing one validation schema between client and server
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - forms
  - validation
  - hooks
packages:
  - manager: npm
    name: react-hook-form
installation:
  - label: npm
    command: npm install react-hook-form
  - label: pnpm
    command: pnpm add react-hook-form
  - label: Yarn
    command: yarn add react-hook-form
  - label: Bun
    command: bun add react-hook-form
alternatives:
  - libraries/tanstack-form
  - libraries/formik
related:
  - libraries/zod
---

## How it works

`register` returns the `ref` and event handlers of an input, which stays uncontrolled. `formState` is a proxy: the component re-renders only for the parts it reads, such as `errors` or `isSubmitting`. Controlled components from a UI kit connect through `Controller`. `handleSubmit` runs validation first and calls your function only with valid values.

## Example

```tsx
import { useForm } from "react-hook-form";

interface SignUp {
  email: string;
  password: string;
}

export function SignUpForm({ onSave }: { onSave: (values: SignUp) => Promise<void> }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUp>();

  return (
    <form onSubmit={handleSubmit(onSave)} noValidate>
      <label>
        Email
        <input
          type="email"
          aria-invalid={Boolean(errors.email)}
          {...register("email", { required: "Enter your email" })}
        />
      </label>
      {errors.email && <p role="alert">{errors.email.message}</p>}
      <label>
        Password
        <input
          type="password"
          {...register("password", {
            minLength: { value: 12, message: "Use at least 12 characters" },
          })}
        />
      </label>
      {errors.password && <p role="alert">{errors.password.message}</p>}
      <button disabled={isSubmitting}>Create account</button>
    </form>
  );
}
```

## Going further

`useFieldArray` manages rows and gives each one a stable key.

```tsx
import { useFieldArray, useForm } from "react-hook-form";

interface Team {
  members: { email: string }[];
}

export function TeamForm() {
  const { control, register, handleSubmit } = useForm<Team>({
    defaultValues: { members: [{ email: "" }] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "members" });

  return (
    <form onSubmit={handleSubmit((team) => console.log(team.members))}>
      {fields.map((field, index) => (
        <div key={field.id}>
          <input {...register(`members.${index}.email`)} aria-label={`Email ${index + 1}`} />
          <button type="button" onClick={() => remove(index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => append({ email: "" })}>
        Add a person
      </button>
      <button>Save</button>
    </form>
  );
}
```
