---
title: "How to ask the Organization Admin"
description: "What only your Organization Admin does, how to ask them today and what a request must and must never contain."
stableId: lazurio-doc-guide-ask-the-admin
locale: en
summary: "What only your Organization Admin does, how to ask them today and what a request must and must never contain."
updatedAt: "2026-12-30"
reviewedAt: "2026-11-05"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-decision-register-access-0245-0247
  - lazurio-decision-register-admin-ai
  - lazurio-decision-0230-request
  - lazurio-platform-folder-admin-request
  - lazurio-decision-0234-role-names
audience:
  - builder
  - decision-maker
  - it-admin
  - agent
---

Some things in your Organization only its Organization Admin does. Ask them
with a request they can act on without asking back.

## What only the Organization Admin does

- Arranges a seat in the Organization's AI team plan, an AI account for
  Henry, and schedules any move from a legacy setup to a direct account once it is available in the Organization ([Sign in to your AI account](/en/guide/ai-source/)).
- Approves or removes a device ([Device approval](/en/guide/device-approval/)).
- Removes the access of somebody who left ([When somebody leaves the Organization](/en/guide/remove-a-person/)).
- Arranges a new Environment or more memory or disk.
- Creates a new module in the Organization from a description you confirmed
  ([Modules](/en/guide/modules/)).
- Gives you a Module role in another Team's module, or access to its
  application. Under decision 0231, not yet deployed, that module's Module
  Contributors and Module Maintainers will also give application roles.
- Connects an Integration for the whole Organization, such as a shared mailbox.
- Changes a server.

What you can do yourself is in Settings. Examples are signing in to AI, trying [experimental phone pairing](/en/guide/phone-and-computer/#phone) where Connections offers it and connecting your own
Integrations.

## How to ask today

Until Lazurio carries requests itself, decision 0230 names two ways. Both
carry the same content (next section):

1. **An issue in your Organization's root repository on GitHub**, titled
   "Request for the Admin: …" (in Czech "Žádost pro Admina: …"), that
   mentions the Organization Admins. Use it if you have access to that
   repository. The title is the fixed form that decision 0230 and the agents'
   skill use.
2. **A message to the Organization Admin**, sent the way your team usually
   reaches them.

### With your agent

Lazurio teaches agents to file such a request with the skill
`admin-request`, included since release v0.1.21 of 13 November 2026
([LazurioPlatform#860](https://github.com/Lazurio/LazurioPlatform/pull/860)).
Say for example "Ask the Organization Admin to approve my new
laptop". The agent then:

1. checks that the matter really is the Organization Admin's;
2. collects what the Organization Admin needs;
3. files the issue;
4. gives you the link, or, without access to the repository, a text for you
   to send.

In an Environment on an older release, your agent can prepare the request
text with you by this page, and you file or send it yourself.

## What a request contains

- **What:** one action.
- **For whom and where:** your name, the Environment, and the device or module
  if it concerns one.
- **Why:** what you need it for.
- **State now:** what you see, for example in Getting started.
- **When:** a time that suits you, and what the change interrupts.

**Never** put a password, token, pairing code or verification code in a
request.

## Who the Organization Admin is

Only an appointed Organization Admin answers your requests and performs
the other administrative acts. An Organization Owner does not stand in for
the Admin; an Owner who wants to do this appoints themselves an Admin
(since 18 November 2026). The plan is for an Organization Owner to assign
the Organization Admin role in Lazurio
([decision 0245](https://github.com/Lazurio/LazurioPlatform/blob/25c72bcf6428cdb321d26b8b8d792a526c97c20b/docs/decision-register.md#0245--who-is-who-in-an-organization-its-deployment-repo-holds-the-boundaries-of-trust-and-lazurio-auth-holds-their-use),
not yet deployed).
The role names follow
[decision 0234](https://github.com/Lazurio/LazurioPlatform/blob/7db84856de0181645884f18893aa9579804c20eb/docs/decision-register.md#0234--the-names-of-access-roles-one-vocabulary-for-every-text-screen-and-agent).

## What is coming

Under decision 0230 you will ask the Organization Admin right in Lazurio. You
will file the request where the matter shows, and it reaches every
Organization Admin in the Organization overview. You will see its state and may withdraw it while it waits.
Until Lazurio carries requests, the ways above apply.

## For the Organization Admin

Open requests are the issues titled "Request for the Admin" or "Žádost pro
Admina" in the Organization's root repository, and the messages your
colleagues send you. Check that a request is the requester's own and ask for
anything missing where it arrived. Agree a time for a change that interrupts
work, and write the progress and the result back. A request grants nothing by
itself and replaces no review.
