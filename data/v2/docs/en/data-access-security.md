---
title: "Data access and security"
description: "Which data an agent can use and how to test access restrictions."
stableId: lazurio-doc-data-access-security
locale: en
summary: "Which data an agent can use and how to test access restrictions."
updatedAt: "2026-12-13"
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

### Machine and Organization

An Organization is one company's GitHub and repository boundary. Company data,
secrets and strategy must not cross into another Organization. One machine,
however, is one trust domain. Directory and repository boundaries are not
kernel or cryptographic isolation from another process with the same OS access.
Use separate machines or equivalent infrastructure when a compromise must not
cross company boundaries.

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
Real credentials stay outside Git in scoped ignored paths or approved provider
stores. Endpoint, backup, rotation and incident controls must protect them.

### Secrets for agents

If your Environment has a configured vault, open **Apps → Vault**. When an
agent asks for a secret, enter it on the request page. Give the Environment's
vault only the credentials its work requires. Keep your personal or
Organization vault for people separate, and keep secret values out of chat
and Git. If the Vault page says it is unavailable, follow the setup instructions
there or ask the person who manages the Environment.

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

Dashboard, hosted team workspaces and hosted Personal Environments are
optional or separately deployed. In a Personal Environment moved to Buddy GEN4
(Lazurio 0.1.24 and later), Buddy runs inside Lazurio rather than as a
separate service; an Environment not yet moved still runs the earlier Buddy
service until its move. If enabled, each needs its own operator,
identity, storage, network path, processor list, logs, retention, backup,
deletion and incident controls. Source code being present does not prove that a
service is active.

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
