---
title: "Frequently asked questions"
description: "Answers about the product, access, data and approval of results."
stableId: lazurio-doc-faq
locale: en
summary: "Answers about the product, access, data and approval of results."
updatedAt: "2026-12-29"
reviewedAt: "2026-09-15"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-platform-readme-release
  - lazurio-license
  - lazurio-platform-license
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-secret-custody
  - lazurio-onboarding-decision-register
  - microsoft-copilot-architecture
  - lazurio-environment-0266
audience:
  - it-admin
  - decision-maker
  - builder
  - agent
---

<details>

<summary>Is Lazurio an AI model?</summary>

No. Lazurio is the working environment for company materials and applications.
The selected AI client and model provider supply the AI. Review their pricing,
security and data terms separately.

</details>

<details>

<summary>Do I install Lazurio on my computer?</summary>

No. Lazurio runs in an Environment on a Linux server. Use your browser or
[Lazurio App](/en/guide/phone-and-computer/) to connect. For the release
status and license, see [security and control evidence](/en/public-evidence/#product-form-and-maturity).

</details>

<details>

<summary>Does Lazurio replace Microsoft Copilot?</summary>

In our assessment, the tools serve different needs. Microsoft Copilot mainly
assists with work in Microsoft 365. Lazurio focuses on reviewing and approving
versioned work across repositories and tools. An Organization may use both.
See the [full comparison](/en/lazurio-vs-microsoft-copilot/).

</details>

<details>

<summary>Can an agent access everything the user can?</summary>

It depends on the setup. An agent may use files, accounts and tools available
to its running process. OS permissions, the workspace, service credentials
and any sandbox of the AI tool determine access. In a Lazurio Environment
agents work with full access and without a sandbox: the Environment is the
boundary, and narrower rights need a separate Environment. A prompt neither grants new rights
nor removes existing ones. Test what should be allowed and what should be denied.

</details>

<details>

<summary>Does all data stay in the Environment?</summary>

No. Working copies stay in the Environment, but Git repositories, model requests,
connected applications and deployed services can use provider infrastructure.
Map the data flows for your deployment.

</details>

<details>

<summary>How are secrets handled?</summary>

Keep credentials out of Git and chat. See [Data access and security](/en/data-access-security/)
for storage, backups, rotation and incident handling.

</details>

<details>

<summary>What stops an agent from publishing a bad change?</summary>

For Git work, branch rules, required checks, reviews and merge permissions can
mechanically protect the target branch. Pushing a review branch is still a data
transfer to GitHub. Email, chat and other providers need their own permissions
and confirmations; explicit authorization is process-only where no provider
interlock exists.

</details>

<details>

<summary>Are Organizations isolated from each other in one Environment?</summary>

They are separate GitHub and repository boundaries, not isolated operating-system environments. One
Environment is one trust domain. Use separate Environments or equivalent infrastructure
when a process compromise must not cross company boundaries.

</details>

<details>

<summary>Is Lazurio certified for a compliance framework?</summary>

No certification or universal compliance claim is made. Evaluate the actual
deployment, providers, controls and legal obligations.

</details>

<details>

<summary>Is there an audit trail?</summary>

Git changes can be tied to commits, pull requests, reviews and deployments.
Provider and endpoint actions need their own logs. Local file reads and model
requests are not automatically logged by Lazurio.

</details>

<details>

<summary>Does the documentation have an MCP server?</summary>

Not yet. Agents can use [/llms.txt](/llms.txt) and
[/content-index.json](/content-index.json) today. A future MCP server is
planned as a read-only view over the same content, not a second source.

</details>

<details>

<summary>Where should I start an IT review?</summary>

Start with the [ten-minute IT briefing](/en/it-administrators/), then test
[data access and security](/en/data-access-security/) and [deployment and
operations](/en/deployment-operations/) against the proposed configuration.

</details>
