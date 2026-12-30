---
title: "A ten-minute IT briefing"
description: "What to verify before a Lazurio pilot and production deployment."
stableId: lazurio-doc-it-administrators
locale: en
summary: "An IT checklist for access boundaries, provider terms and publication approval before deployment."
updatedAt: "2026-12-29"
reviewedAt: "2026-09-15"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-github-identity
  - lazurio-buddy-gen4-folder
  - lazurio-user-roles-current
  - lazurio-platform-readme-release
  - lazurio-license
  - lazurio-platform-license
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-external-apps-0162
  - lazurio-secret-custody
  - lazurio-environment-0266
audience:
  - it-admin
  - decision-maker
  - agent
---

Use this briefing to prepare a Lazurio pilot and decide what the operator
must demonstrate before deployment. Lazurio uses Git repositories for company
materials and change history. Agents prepare drafts; publication is approved
separately. GitHub, the operating system and connected services still control
access.

Before approval, identify **the account, Environment, device, Organization,
tools and data**. Separately verify who may publish the result. Lazurio does
not supply an AI subscription or a universal sandbox.

![The Linux Environment holds Lazurio, working copies, the agent client and integrations. Data may flow to GitHub, model and application providers and separately enabled services.](/diagrams/lazurio-data-flow.svg)

Optional hosted services are separate services and belong in the inventory
only when a deployment enables them.

## Decision snapshot

| Item | Current public position |
| --- | --- |
| Where Lazurio runs | Only in an Environment on a Linux server. People connect from their [computers and phones](/en/guide/phone-and-computer/). |
| Release and license | Check the [release status and license](/en/public-evidence/#product-form-and-maturity) against the installed version and verify which services are enabled. |
| Assurance | No certification, universal service level, retention period or deployment topology is claimed. Support and hosting terms belong to the concrete deployment. |

## The short version

| Area | Lazurio's operating model | What IT should verify |
| --- | --- | --- |
| Identity | Agents must stay within the user's authority. GitHub records the account that performed the action. | Check the actual account, repository permissions and device owner. A commit name alone does not establish who acted. |
| Organization boundary | Each Organization has its own GitHub permissions. One Environment is one trust domain. | Check which repositories are present. Use separate Environments or equivalent isolation when Organizations must not share an operating system. |
| Working context | Agents use working copies and tools in the Environment. | Check endpoint protection, encryption, monitoring, backups and revocation. |
| Publication | Agent output stays editable until an authorized merge, deployment, send or provider action. | Branch rules, reviews and provider permissions enforce the intended gate. |
| Integrations | Each connected app has one route: a tool, Executor or, where the Organization allows it, Composio. Tool and Executor sign-ins stay in the Environment and can be revoked separately; Composio connections belong to the Composio account, and Composio holds their tokens and call content. | Every provider, OAuth scope, owner, data path and revocation procedure is accepted. |
| Evidence | Git and provider records can show who changed what, but coverage depends on the tools actually used. | Required endpoint, model, app and deployment logs exist and have named retention. |

## What data can be reached?

Access depends on the account, Environment, repository permissions, AI client and
enabled tools. Check these five areas for your deployment:

1. Git repositories and teams visible to the operating identity.
2. Local files placed inside the active workspace or readable by the client.
3. External applications connected through a tool, Executor (MCP servers)
   or, where the Organization allows it, Composio, and work in a browser under
   the user's supervision.
4. The agent client, model provider and any hosting provider used by modules.
5. Any additional services enabled for the deployment. Include Buddy in
   the inventory of the Personal Environment where it runs.

An integration existing in the ecosystem is not evidence that it is enabled.
Ask for a live list with provider, scopes, owner and revocation instructions.

## Where enforcement lives

Lazurio does not turn policy prose into a universal technical restriction.
Controls remain with the system that owns the capability:

| Action | Effective control |
| --- | --- |
| Read a local file | OS permissions, workspace selection and any client sandbox. A readable file may be sent to the model provider as task context. |
| Push a branch or open a pull request | GitHub write permission. This is reviewable Draft work, but the source has already reached GitHub. |
| Merge or deploy an exact revision | Branch rules, required checks, reviews, merge rights and the module's deployment gate. |
| Create or send something in an external provider | That provider's credential, scopes and confirmations. A provider draft may already transmit data; where no provider-enforced restriction exists, explicit authorization remains a process control. |

An agent prepares the change. Publication requires both the account's
permission and approval from the person responsible for that decision.

<figure class="lz-diagram">
  <picture>
    <source media="(max-width: 80rem)" srcset="/diagrams/draft-publication-flow-mobile.svg" />
    <img src="/diagrams/draft-publication-flow.svg" alt="A person defines the outcome, an Agent prepares a proposed change and proof, and the change takes effect only when the account is allowed to perform it and the responsible person approves it." />
  </picture>
  <figcaption>The agent prepares the result. The authorized user decides whether to publish it.</figcaption>
</figure>

## Minimum approval package

Before production use, ask for:

- the Organization, repository and enabled-service inventory;
- named identities, GitHub team grants and offboarding owners;
- the endpoint protection and local-data baseline;
- the selected agent client, model provider and data-processing terms;
- integration scopes, credential custody and revocation procedures;
- branch protection and provider-specific publication authority;
- logs, retention, backup, deletion, incident response and rollback; and
- a bounded pilot that proves both the normal path and meaningful denials.

Unknowns should become implementation issues, not security claims.

## Suggested decision

Approve a scoped pilot when the identities, repositories, endpoint boundary,
providers, integrations and action-by-action gates are concrete and testable.
Continue with [data access and
security](/en/data-access-security/) and [deployment and
operations](/en/deployment-operations/) before approving production use.
