---
title: "Lazurio's values"
description: "The ten principles Lazurio is built on, and what today's version does not meet yet."
stableId: lazurio-doc-values
locale: en
summary: "The ten principles Lazurio is built on, and what today's version does not meet yet."
updatedAt: "2026-12-29"
reviewedAt: "2026-12-29"
reviewOwner: Matej Suchanek
sourceRefs:
  - lazurio-decisions-values
  - lazurio-decision-register-network-0246
  - lazurio-platform-module-parts-f14
  - lazurio-platform-license
  - lazurio-platform-microsoft-365-company-app
  - lazurio-platform-composio-write-gate-question
  - lazurio-app-systems
  - lazurio-app-linux-question
audience:
  - decision-maker
  - it-admin
  - builder
  - agent
---

Lazurio is built on these ten principles. We decide by them when we design
something new, and they apply to people and agents alike. What today's version
does not meet yet is [at the end of the page](#what-does-not-fully-hold-yet).

## 1. The Environment is the boundary

An Environment is a virtual computer on a server where agents work. They reach
only what the Environment itself has access to.

## 2. Access decides, not promises

An agent gets no access to what it should not see or change. Saying so in its
instructions is not enough. Written rules say how we work together and when an
agent asks first.

## 3. A tool is authority you hand over

When you connect your mail for an agent, it can also send email. If it should
not do that, it does not get the tool. It prepares a draft and you send it.

## 4. Inside, agents are free to work

We build the Environment for agents. They have full access in it and may change
even Lazurio itself, as long as it is legal and ethical. When they see a
mistake, they propose the fix themselves.

## 5. Agents are not installed on your computer

Lazurio runs on a server. Your computer and phone have only Lazurio App,
whatever system you use. An agent may work on your computer only when you allow
it in the app, and you can take that permission back at any time.

## 6. You see what happens, and you are in control

You follow the agents' work in Chat and can stop it at any time. When an agent
works on your computer, the computer shows it.

## 7. Personal stays personal

Your Personal Environment belongs only to you. No path leads into it from a Work
Environment or from an Organization.

## 8. We build on trust inside an Organization

Lazurio is for people and agents who work together. They share knowledge, and a
person approves what is to apply to everyone.

## 9. Your work belongs to you

Code, plans and knowledge live in your repositories as ordinary files. They stay
yours even without Lazurio.

## 10. How Lazurio works is public

Anyone can read [the core of Lazurio](https://github.com/Lazurio/LazurioPlatform),
the documentation and [our decisions](https://github.com/Lazurio/LazurioPlatform/blob/main/docs/decision-register.md).
We also say what we cannot promise: whoever runs the server under an Environment
can technically get into it.

## What does not fully hold yet

As of 29 December 2026:

- **Connected apps (principles 2 and 3).** The connection to a company's
  Microsoft 365 can be set up without the right to send mail. An agent gets
  most other apps whole or not at all. The choice "read only, drafts only,
  everything" is still missing there.
- **Lazurio App (principle 5).** It is released for macOS and Windows. The
  version for iPhone, iPad and Android is in preparation, and there is no release
  for Linux yet.
- **Work on your computer (principle 5).** Agents from a Personal Environment
  cannot work on your computer through Lazurio App yet. Some other apps, such as
  ChatGPT, can run an agent directly on your computer. We want to end that way of
  working with Lazurio.
- **Public code (principle 10).** The code of sign-in, server management and the
  Organization overview is not public.
