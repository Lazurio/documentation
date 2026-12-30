---
title: "Security and control evidence"
description: "Public sources behind product and security claims, and the limits of that evidence."
stableId: lazurio-doc-public-evidence
locale: en
summary: "Public sources behind product and security claims, and the limits of that evidence."
updatedAt: "2026-12-29"
reviewedAt: "2026-11-06"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-user-roles-current
  - lazurio-onboarding-decision-register
  - lazurio-external-apps-0162
  - lazurio-decision-0162
  - lazurio-platform-folder-manual
  - lazurio-platform-readme-release
  - lazurio-license
  - lazurio-platform-license
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-secret-custody
  - lazurio-buddy-gen4-folder
  - lazurio-environment-0266
  - lazurio-organization-root-standard
audience:
  - it-admin
  - decision-maker
  - builder
  - agent
---

Compare these public sources with the release and controls in your Environment.
They do not certify a deployment or replace an independent audit.

## Product form and maturity

As of 29 December 2026, the [README](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/README.md) describes versioned releases
and labels the project status “release candidates”. [Decision 0266](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L2209-L2237)
places Lazurio in a Linux Environment. See [deployment and operations](/en/deployment-operations/)
for what runs there.

Lazurio Platform uses [Elastic License 2.0](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/LICENSE). It has no automatic transition to Apache.
Offering third parties a hosted or managed service that exposes a substantial
set of the software's features or functionality needs a separate agreement
with the licensor, even when the service is free. The licensing scope states
that this is not a prohibition on every kind of hosting: personal and internal
company use, including a rented server or an internal cloud deployment, is
allowed subject to the license ([scope and notices](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/docs/licensing.md)).

## Identity and authority

The current [user and agent terminology](https://github.com/Lazurio/LazurioPlatform/blob/4681f49720fa7a6a7ceaac6ec07f8bd05d4e2193/docs/decisions.md#f30--the-operator-replaces-the-principal)
names the user as the person agents work with and for. The user has the final
say. Under [decision 0089](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/docs/decision-register.md#0089--buddy-is-the-persons-trusted-personal-representative),
Buddy represents that user within their rights and the mandates they give.
A task agent is a temporary work session with no permissions of its own.
Access comes from GitHub, the operating system and connected services.
A prompt cannot grant it.

The agent may use credentials and files available to its process. Lazurio's
rules specify when that use is permitted. The operating system, provider
controls and any sandbox of the AI tool enforce technical restrictions. In a
Lazurio Environment agents work with full access and without a sandbox: under
[decision 0172](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/docs/decision-register.md#0172--agents-work-with-full-access-the-environment-is-the-boundary)
the Environment is the boundary.

## Environment and Organization boundaries

Under [decision 0266](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L2209-L2237), access applies to the whole Environment.
Each Organization has its own GitHub organization and repository permissions.
If several share one Environment, a process with the same filesystem access
can read across their directories. Use separate Environments or equivalent
isolation where that must be impossible.

Personalspace is private to one user and is not a shared Organization
store. This is an access and process boundary; it should not be described as
cryptographic isolation unless a deployment separately provides that control.

## Draft and publication

The [publication rule](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L343-L349)
defines a Draft as reversible, editable work and Publication as making a result
externally effective or difficult to reverse. Agents may create branches,
commits and pull requests when their repository grant permits it. Protected
branch publication can be mechanically controlled by GitHub permissions,
required checks and reviews. Non-Git publication—such as sending a message or
changing a provider—depends on the actual provider and client controls; an
explicit-authorization rule is process-only where no technical restriction
exists.

## External applications and credentials

Each connected app has exactly one path: its own tool, the Environment's
Executor, or Composio where it is allowed, and agents use them in that order
([Integrations at release v0.1.22](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/integrations.md#the-path-rule)). The user connects an app
themselves; agents never start a connection, and a custom MCP server goes into
Executor only on the user's explicit instruction.

Composio is the sole approved exception to the shared-broker ban and must be
permitted for the Environment. It holds tokens and processes call content;
connections belong to the Composio account and organization, not automatically
to one machine. Decision 0162 excludes new ChatGPT or claude.ai connectors,
other shared brokers, and scraping or browser-session servers. By rule, agents do not use
the ChatGPT apps and connectors in their harness unless the Organization, or the
user on a Personal Environment, allows them. In a Remote Environment Lazurio backs
the rule with two settings in Codex's configuration; an app enabled by name and a
configuration it cannot read stay unchanged and are reported.

Write access is not approval to publish. An OAuth token can be used by a
process that can reach it; MCP approvals do not automatically constrain CLI
or shell access. See [Connecting an Environment to apps](/en/environment-app-connections/)
for account scope and open questions.

Keep credentials outside Git. Check the [Environment vault identity](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L903-L909)
and the [Organization root standard](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/organization-root-standard.md). Separately verify encryption,
rotation, backups and incident handling.

## Local and hosted services

Binding a service to loopback does not authenticate callers. Other processes in
the Environment may still reach it. For each enabled service, record its
operator, identity, storage, network path, processors, logs, retention, backup
and deletion controls.

Buddy runs in a Personal Environment as a Chat thread that works in the folder
`~/Buddy` with that Environment's own tools
([source at Lazurio Platform 0.1.24-rc.10](https://github.com/Lazurio/LazurioPlatform/blob/4b42340a72078150340eb9d08e1f8ef325ffee6d/src/folder/buddy-gen4.ts)).
List Buddy as part of that Environment, under the Environment's operator and
controls.

## What this evidence does not prove

- It does not certify a customer deployment or prove that its controls are
  enabled.
- It does not create a universal retention, training or regional-processing
  claim for model providers.
- It does not log every local file read, prompt or API call.
- It does not turn Organization folders in one Environment into hard tenants.
- It does not make process approval equivalent to a provider-enforced gate.

Use the [IT briefing](/en/it-administrators/) to turn this evidence into a
deployment-specific approval package.
