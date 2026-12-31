---
title: Nodemailer
summary: Sends email from Node.js through any SMTP server, with HTML, attachments and signing.
category: backend-development
subcategory: email
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT-0
version: 11.4.1
released: 2026-12-27
verified: 2026-12-31
supportedVersions: Node.js >=20.0.0
repositoryUrl: https://github.com/nodemailer/nodemailer
websiteUrl: https://nodemailer.com/
documentationUrl: https://nodemailer.com
purpose: Nodemailer builds a valid email message and hands it to a mail server. It has no dependencies.
solves:
  - The details of the email format
  - Connecting to a mail provider without its own library
useCases:
  - Password resets and receipts
  - Reports with an attached file
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - email
  - smtp
packages:
  - manager: npm
    name: nodemailer
installation:
  - label: npm
    command: npm install nodemailer
  - label: pnpm
    command: pnpm add nodemailer
  - label: Yarn
    command: yarn add nodemailer
  - label: Bun
    command: bun add nodemailer
platforms:
  - Node.js
---

## How it works

A transport describes the mail server and can be reused for many messages; `pool` keeps connections open. Include a plain text version next to the HTML one. Whether a message reaches the inbox depends on the SPF, DKIM and DMARC records of the sending domain, not on this library.

## Example

```ts
import nodemailer from "nodemailer";

const transport = nodemailer.createTransport({
  host: process.env["SMTP_HOST"],
  port: 465,
  secure: true,
  pool: true,
  auth: { user: process.env["SMTP_USER"], pass: process.env["SMTP_PASSWORD"] },
});

export async function sendInvoice(to: string, number: string, pdf: Buffer) {
  const info = await transport.sendMail({
    from: '"Example Shop" <billing@example.com>',
    to,
    subject: `Invoice ${number}`,
    text: `Your invoice ${number} is attached.`,
    html: `<p>Your invoice <strong>${number}</strong> is attached.</p>`,
    attachments: [{ filename: `${number}.pdf`, content: pdf }],
  });
  return info.messageId;
}
```
