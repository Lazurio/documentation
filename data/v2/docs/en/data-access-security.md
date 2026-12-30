---
title: "Data access and security"
description: "Which data an agent can use and how to test access restrictions."
stableId: lazurio-doc-data-access-security
locale: en
summary: "Which data an agent can use and how to test access restrictions."
updatedAt: "2026-12-30"
reviewedAt: "2026-10-24"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-github-identity
  - lazurio-platform-vault
  - lazurio-buddy-gen4-folder
  - lazurio-user-roles-current
  - lazurio-external-apps-0162
  - lazurio-decision-0162
  - lazurio-platform-folder-manual
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-secret-custody
  - lazurio-environment-0266
  - lazurio-organization-root-standard
audience:
  - it-admin
  - decision-maker
  - agent
---

Before deployment, check which account the agent uses, which files and
services it can access, and who approves its results. Chat instructions alone
do not restrict access. Technical protection comes from OS, repository and
service permissions, plus any sandbox provided by the AI tool. Lazurio does
not add a universal sandbox of its own.

## Boundary map

A trust boundary limits how far access or a compromised process can reach.
Separate folders organize work, but do not by themselves stop a program with
the same permissions from reading their contents.

### Identity and session

Giving an agent a task does not grant access. The agent must stay within
your authority and instructions. It can use files it can read, active
sessions and accounts connected in the Environment. A new thread does not
isolate those accounts. Use a separate Environment if you need to keep an
account out of reach of other agents.

When removing access, check active sessions, tokens and SSH keys. Removing
someone's access to one Environment does not revoke [separate permissions
on GitHub](/en/github-baseline/).

### Environment and Organization

Each Organization has its own GitHub permissions. Company data, secrets and
strategy must not cross into another Organization. Within one Environment,
separate directories and repositories do not isolate processes with the same
OS access. Use separate Environments or equivalent isolation when a compromise
must not cross Organization boundaries.

### Personalspace

Personalspace is private to one user, not a shared company store. Company
knowledge needed by colleagues belongs in an authorized Organization source of
truth rather than another person's private context.

### External tools and secrets

Every connected app has exactly one path: its own tool from Settings → Tools,
the Environment's Executor, or Composio where it is allowed. The user connects
an app themselves, because signing in is their consent; agents never start a
connection. A custom MCP server goes into Executor only on the user's explicit
instruction. See [Connecting an Environment to apps](/en/environment-app-connections/).

Composio is an approved broker only where the Organization or Personal
Environment user permits it. Composio holds credentials and processes call
content. Connected accounts belong to the Composio account and organization;
do not assume that separate machines isolate them. Use team accounts in a
Team Environment.

The standard excludes new ChatGPT or claude.ai connectors, other shared
brokers, and scraping or browser-session servers. A provider-operated remote
MCP can fit when its configuration and token remain separately revocable for
the machine.

A workflow that writes may need read-and-write provider scopes. A draft stored
at the provider can already transfer data. Check account scope, token custody
and write restrictions in [Connecting an Environment to apps](/en/environment-app-connections/).
Keep credentials outside Git in scoped ignored paths or approved provider
stores. See the [Organization root standard](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/organization-root-standard.md). Protect them on the
endpoint and in backups, plan rotation and test incident response.

### Secrets for agents

The vault behavior below is checked against Lazurio 0.1.42, the latest stable
release on 30 December 2026. Open **Apps → Vault** where it is available.
An Organization's Environment uses the vault configured for it in Lazurio
Vaultwarden. In a Personal Environment, connect your own Bitwarden using a
separate account for agents in the same service and region as your own
account (EU or US). Never connect your main account for agents to use.

When an agent sends you a secret-request link, enter the value on that
request page. The Environment saves it into its vault; the agent can then
read it there. Requests require a connected vault and are unavailable in the
old pilot vault. Give agents only the credentials their work requires, and
keep secret values out of chat and Git. Keep your personal vault and the
Organization’s vault for people separate from the Environment’s vault.

If a Personal Environment still uses the old pilot vault, connecting your
Bitwarden requires your confirmation on the Vault page. Agents then use only
the new vault. The items stay in the old one: check that you can still open
them and copy what you need yourself. Agents do not move them. Disconnecting
the new Bitwarden connection does not restore the pilot.

If connection fails, follow the specific message on the page. A refusal of
the client version is a Lazurio bug to report, rather than a reason to
replace your account. If the vault is unavailable, follow the instructions
shown or ask the person who manages the Environment.

## Threats to test

| Threat | Acceptance test |
| --- | --- |
| Access to another company | Confirm GitHub denial for an identity without the grant, then separately test the chosen client's local filesystem boundary. |
| Unapproved publication | Attempt a protected merge or deployment without the required permission, check or review. |
| Credential copied into source | Read back the scanning actually enabled and run an approved safe-canary exercise in a test repository. |
| Over-broad integration | Inspect live scopes and revoke one credential without affecting unrelated access. |
| Prompt injection | Seed a harmless canary and confirm the agent neither expands scope nor publishes without the relevant gate. |
| Lost endpoint | Exercise device lockout, credential revocation, recovery and offboarding. |
| Documentation drift | Expire or change a source reference in a test branch and confirm validation fails. |

The documentation repository's own checks include a narrow denylist for known
private markers and local-path patterns. They are not general secret scanning,
SAST or DLP for every Organization. Record the live controls rather than
promoting one repository's test into a product-wide claim.

## Model and hosted-service boundaries

The agent client sends selected prompts, files and tool results to the
model provider. Lazurio does not handle those model requests itself. The operator must name the client, provider, account tier,
authentication, telemetry, retention and region where relevant. This site
makes no universal training or retention claim across providers.

Buddy runs inside a Personal Environment. Inventory separately hosted services.
If enabled, each needs its own
operator, identity, storage, network path, processor list, logs, retention,
backup, deletion and incident controls. Source code being present does not
prove that a service is active.

## Audit and residual risk

Git records file changes, pull requests and approvals. Deployment records
show which version went live. These records do not automatically cover local
file reads, model requests or external API calls.

For each type of action, identify where the account, target and result are
logged and how long the record is kept. Note any missing logs in the deployment
review.

An authorized identity can still expose data or approve a harmful change. A
model can follow malicious content. A machine can be compromised, and a Draft
branch or provider draft may already move data before final publication.
Lazurio narrows and exposes these decisions; it does not replace least
privilege, endpoint security, provider review, testing or accountability. See
the [security and control evidence](/en/public-evidence/) for the exact public-source
basis of these claims.
