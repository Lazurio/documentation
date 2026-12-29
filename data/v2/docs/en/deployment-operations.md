---
title: "Deployment and operations"
description: "Plan the deployment, assign owners and test recovery and access revocation."
stableId: lazurio-doc-deployment-operations
locale: en
summary: "Plan the deployment, assign owners and test recovery and access revocation."
updatedAt: "2026-12-29"
reviewedAt: "2026-09-15"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-platform-update-recovery
  - lazurio-platform-content-sync
  - lazurio-user-roles-current
  - lazurio-platform-readme-release
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-external-apps-0162
  - lazurio-secret-custody
  - lazurio-buddy-gen4-folder
  - lazurio-environment-0266
  - lazurio-decision-register-gen4
audience:
  - it-admin
  - builder
  - agent
---

Record which release of Lazurio runs in each Environment. List its repositories,
applications, AI tools, model providers and connected services. Assign an owner to
each and record how to roll back each application. See the [IT briefing](/en/it-administrators/)
for the data flows to check.

## Current and target state

As of 29 December 2026, Lazurio runs only in a Linux virtual machine on a server.
The [release](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/README.md) includes the CLI and the web interface and generates
the Lazurio Folder. People connect from [their devices](/en/guide/phone-and-computer/).

Today the provider manages the Proxmox server. Running Environments on virtual
machines supplied by the Organization’s IT team is planned
([decision 0263](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L2109-L2128)).

## Rollout sequence

### 1. Define the Organization

Name its GitHub organization, repositories, teams, administrators and
offboarding owner. State what company data belongs there and what is excluded.

### 2. Check the Environment and the devices that connect to it

Document ownership, encryption, patching, endpoint monitoring, backups,
remote wipe and incident handling. Start with one Organization per Environment.
Several Organizations in one Environment share a trust boundary. Keep provider
sessions separately named and revocable. Devices must meet the Organization’s
rules even when people own them.

Loopback listeners are not caller authentication. Check which other processes
in the Environment can reach each service.

### 3. Select the agent and model providers

Record the client, model provider, account type, authentication, data handling,
retention, telemetry and contractual owner. Repeat the review when the client
or account tier changes.

### 4. Enable only the required context

Begin with one bounded use case. Grant only the repositories and provider
scopes it needs, connect each app by its one path as [Connecting an
Environment to apps](/en/environment-app-connections/) describes, and test
revocation.

### 5. Enforce publication

Set branch rules, checks and reviewers for repository changes. For messages,
infrastructure, billing, secrets and destructive actions, name the real
provider-side permission or confirmation. Where none exists, mark the rule as
process-only.

### 6. Exercise the rollout

Prove the normal task, a repository denial, the client's local filesystem
boundary, credential revocation, failed CI, rollback, offboarding and incident
escalation. Keep the evidence with the approval decision.

## Updates, rollback and ownership

For operators, [`lazurio update`](https://github.com/Lazurio/LazurioPlatform/blob/v0.1.34/docs/update.md) synchronizes
declared content, prepares builds for changed apps and updates Lazurio.
Each part reports its own result. Preserve work in a dirty checkout before
updating it. See [content synchronization](https://github.com/Lazurio/LazurioPlatform/blob/v0.1.34/docs/content-sync.md)
for which checkouts are eligible.

If the product fails to start normally after an update, use
[Recovery mode](https://github.com/Lazurio/LazurioPlatform/blob/v0.1.34/docs/recovery-mode.md) or install a newer release.
Recovering a module or reverting its deployment follows that module's own
procedure. Keep revoked credentials and obsolete access out of any restored setup.

Before production use, close the remaining deployment-specific questions:

- Who maintains machines, GitHub teams, dependencies and integrations?
- Where do services run, and which networks can reach them?
- Which logs exist, how long are they retained and who handles incidents?
- How are local data and credentials backed up, deleted and recovered?
- Which components are stable, experimental, optional or target-only?
- Who provides support, and what response time—if any—is promised?

Keep these answers with the deployment approval. Assign an owner to resolve
any missing answer before production use.
