---
title: React Testing Library
summary: Tests React components through what a person sees and does.
category: testing-and-quality
subcategory: component-testing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 16.3.3
released: 2026-08-27
verified: 2026-12-31
supportedVersions: Node.js >=18, react ^18.0.0 || ^19.0.0, react-dom ^18.0.0 || ^19.0.0, @testing-library/dom ^10.0.0
repositoryUrl: https://github.com/testing-library/react-testing-library
documentationUrl: https://testing-library.com/docs/react-testing-library/intro/
purpose: React Testing Library renders a component and finds elements by role, label or text. It has no access to a component's internal state, so tests survive refactoring.
solves:
  - Tests that break when internal code changes
  - Components that can't be found by assistive technology
useCases:
  - Testing forms and dialogs
  - Checking loading and error states
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - testing
  - accessibility
packages:
  - manager: npm
    name: "@testing-library/react"
installation:
  - label: npm
    command: npm install @testing-library/react
  - label: pnpm
    command: pnpm add @testing-library/react
  - label: Yarn
    command: yarn add @testing-library/react
  - label: Bun
    command: bun add @testing-library/react
dependencies:
  - "@babel/runtime"
related:
  - libraries/msw
  - tools/vitest
---

## How it works

`getBy` queries fail at once, `findBy` waits for an element, and `queryBy` returns `null` when nothing matches. Prefer `getByRole`, since it also proves that the element has an accessible name. The separate `user-event` package simulates real typing and clicking. The tests run in jsdom or a browser through a test runner such as Vitest or Jest.

## Example

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, test } from "vitest";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  if (sent) return <p role="status">Thank you</p>;
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <label>
        Email <input value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <button disabled={!email}>Subscribe</button>
    </form>
  );
}

test("asks for an email before subscribing", async () => {
  const user = userEvent.setup();
  render(<Newsletter />);

  const button = screen.getByRole<HTMLButtonElement>("button", { name: "Subscribe" });
  expect(button.disabled).toBe(true);

  await user.type(screen.getByLabelText("Email"), "mona@example.com");
  await user.click(button);
  expect((await screen.findByRole("status")).textContent).toBe("Thank you");
});
```
