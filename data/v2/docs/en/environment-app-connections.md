---
title: "Connecting an Environment to apps"
description: "Choose a connection, approve its permissions and revoke access when needed."
stableId: lazurio-doc-environment-app-connections
locale: en
summary: "Choose a connection, approve its permissions and revoke access when needed."
updatedAt: "2026-12-29"
reviewedAt: "2026-11-06"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-github-identity
  - lazurio-github-ssh-removal
  - lazurio-platform-folder-manual
  - lazurio-decision-0162
  - lazurio-external-apps-0162
  - lazurio-composio-runbook
  - lazurio-platform-tools-decisions
  - lazurio-platform-environment-tools
  - lazurio-platform-decision-f19
  - lazurio-platform-release-v0-1-7
  - lazurio-platform-release-v0-1-8-rc-35
  - lazurio-platform-release-v0-1-22
  - lazurio-platform-integrations-states-v0-1-41
  - lazurio-platform-release-v0-1-9
  - lazurio-platform-tools-screen-review
  - lazurio-platform-composio-write-gate-question
  - lazurio-platform-composio-custody-question
  - lazurio-platform-composio-shared-connections-question
  - composio-authentication
  - composio-token-custody
  - composio-data-retention
  - composio-zero-data-retention
  - composio-pricing
  - composio-pricing-for-you
audience:
  - builder
  - it-admin
  - decision-maker
  - agent
---

You decide which external apps your Environment reaches. Agents in that
Environment act wherever the sign-ins on its Machine reach. An Organization can
switch Composio off for its Environments; beyond that, Lazurio enforces nothing
centrally. Before you connect the first app, read
[what you accept](#what-you-accept-before-the-first-connection) and check
[what is available today](#what-is-available-today).

An **Environment** is the place where agents work for you. It can run on your
own computer or be hosted as a Personal, Work or Team Environment. The
**Machine** is the computer or virtual machine under an Environment. The
**user** is the person for whom and with whom agents work, and who controls the
Environment and the agents that run there. An **Integration** is an app or
service connected to an Environment. The rules on this page apply to every kind
of Environment.

## The model in one paragraph

The `lazurio` command and Lazurio's Apps and Settings (called Launchpad in the sources) use the same
core. They manage the Environment's tools and prepare agent instructions. Codex,
Claude Code, `gh`, Composio and other tools are command-line programs installed
and signed in on the Machine. If you work across several Organizations, the same
Environment can serve them. Agents work there with full access: whatever the
Environment allows, they may do, without a sandbox or approval of single
commands. If you need narrower rights or separate contexts, create another
Environment and sign in other accounts there.

## Which path an app takes

Every Integration has exactly one path. Where GitHub CLI `gh` is a required
tool, that tells you it stays enabled. It does not tell you whose account to use.

1. **Its own tool** from Settings → Tools, such as `gh` for GitHub or `wacli`
   for WhatsApp.
2. **Directly through Executor**, the Environment's MCP gateway. Lazurio
   installs and runs it, and it answers only on localhost. An app goes this way
   where its official MCP server is just as easy, or where it is a company app
   your Organization set up.
3. **Through Composio**, with your own Composio account, where your Organization
   allows it.

Agents use them in that order, and every agent and bot of the Environment gets
all of them. An app that is already connected keeps its path. Where an
Environment has no Executor, as on your own computer today, an app takes the
next path.

Agents never connect an Integration themselves, because signing in is your
consent. They send you a link to its card in **Apps → Integrations**. A custom
MCP server goes into the Environment's Executor, and only on your explicit
instruction.

A company app is a choice for the whole Organization, and it then connects
directly. Today that is Microsoft 365, which Lazurio supports since release
v0.1.9. Its setting goes into the Organization's repository by a reviewed pull
request, because editing it in Organization overview is decided, not yet
deployed. See [Microsoft 365 for IT and the Organization Admin](/en/microsoft-365/). Google
Workspace as a company app is decided and not implemented yet, so Google apps
take the paths above.

**When an app has no path.** If Apps → Integrations does not offer an app, an
agent tells you so and sends you its card. Your Organization Admin sets up a
company app, your Organization allows Composio on a Work Environment and you
do on a Personal Environment; otherwise ask your Organization Admin. Agents do
not build an integration of their own, such as their own OAuth app, API client
or scraper, without your explicit decision.

Never allowed: scraping a website, servers built on a signed-in browser
session's cookies, shared brokers other than Composio, keys or tokens in a
chat, Git or a log, and new ChatGPT or claude.ai connectors (decision 0162).

**The rule.** Agents do not use the ChatGPT apps, plugins and connectors their
harness offers, unless the Organization, or you on a Personal Environment, allows
them, and then only for apps outside Integrations. Agents get this rule in the
Folder instructions. An Organization allows them in its settings: the switch
in Organization overview is decided, not yet deployed, so until then the
setting goes into the Organization's repository by a reviewed pull request,
as for Microsoft 365.

**What Lazurio does technically.** Where they are not allowed, Lazurio adds two
settings of its own to Codex's configuration in a Remote Environment: apps off by
default, and no suggestions of plugins. That is a safeguard, not a guarantee:

- An app that the configuration enables by name stays on. Lazurio reports it as
  an exception.
- A configuration Lazurio cannot read or does not support, such as a file that
  does not parse, stays as it is and is reported.
- Where the apps are allowed, Lazurio takes its settings back.
- It covers only Codex in a Remote Environment. Lazurio never changes your own
  computer, where a connector may keep running.

To see the real state, look at the foot of Apps → Integrations → All, which warns
where the apps are not allowed and Codex still has them. For IT and agents,
`lazurio integrations chatgpt-apps` prints the same.

## The tool catalog

The catalog lists the tools that agents can be told to use. Each has a
**tier** and a **setup mode**.

| Tool | Command | Tier | Setup mode |
| --- | --- | --- | --- |
| GitHub CLI | `gh` | Required: always on, cannot be turned off | Settings |
| Executor | `executor` | Required; offered in a Remote Environment on Linux | Lazurio's own setup |
| Composio | `composio` | Recommended | Settings |
| Bitwarden CLI | `bw` | Recommended; offered in a Remote Environment on Linux | Its own flow |
| wacli | `wacli` | Optional | Settings |
| gogcli | `gog` | Optional; offered on a computer and in a personal Remote Environment, not in a work one | Agent |
| Neon CLI | `neon` | Optional | Agent |

- **Settings setup** has a curated installation and sign-in, both in
  Settings → Tools and on the command line. See
  [connecting a tool](#connecting-a-tool).
- **Agent setup** gives you a prepared prompt. You copy it into a new agent
  chat; the agent installs the tool and guides your sign-in.

Each catalog entry tells the agent how the installed tool should be set up. If
the prepared installation fails, Lazurio offers a prompt to finish it with an
agent. A tool the Environment does not offer is left out of the agents'
instructions and cannot be turned on.

On an Organization's Environment the Organization's settings take precedence.
Where they do not allow Composio, agents do not use it, whatever you chose:
Settings → Tools shows its switch locked off and offers neither adding nor
signing in.

## Connecting a tool

Open **Settings → Tools** in Lazurio. Each tool has a row with its real
name, one sentence on what it is for and its state: **Connected as** an
account, or **Not connected**. The row offers one action:

- **Add and connect** when the tool is not installed yet;
- **Connect** when it is installed but not signed in;
- **Link SSH key** when `gh` is signed in but the Machine's key is not linked;
- **Allow CI changes** when `gh` is signed in and its key is linked, but its
  sign-in cannot push changes to `.github/workflows` yet; it renews the
  sign-in with one more code;
- **Disconnect** when it is signed in;
- **Connect with an agent** for a tool an agent sets up.

For IT and agents, the same flow runs on the command line with
`lazurio tools install <tool>`, `lazurio tools login <tool>` and
`lazurio tools logout <tool>`.

The installation is for the current user, without administrator rights, from
the tool's official source; Composio comes as Lazurio's own build of its CLI. A
tool that already works is left as it is. You never copy an API key, and you can
finish the sign-in on any device:

- **GitHub.** In a Team Environment, never connect a personal GitHub account.
  In a Work Environment, check the account before confirming the one-time
  code on GitHub. All agents here can use this account, even in later tasks
  and unattended runs. They act under its name without asking you to choose
  an account each time. Signing in does not authorize Publication.
  When you confirm the code shown by `gh`, Lazurio links the device's SSH key
  to that account.
- **`composio`** shows a link. Open it and sign in. An Organization's Environment
  then works in the Composio organization named after that Organization: Lazurio
  selects it itself and, where it does not exist yet, shows the one step that
  creates it. Until the Organization is downloaded in this Environment, in
  Getting started, Composio's sign-in waits and says so. A Personal Environment
  uses the account's default organization, the one Composio made when you
  signed up; Lazurio selects it itself, and you choose only where it cannot
  tell which one that is.
- **`wacli`** shows a QR code to scan in WhatsApp, or pairs with your phone
  number instead.

Disconnecting `gh` or `composio` signs you out on this device. Check whether
Lazurio also removed the SSH key from GitHub. If the key remains or removal
could not be verified, check [SSH and GPG keys](https://github.com/settings/keys)
in your GitHub account. If access must end, revoke the relevant permissions
at the provider too. Disconnecting `wacli` unlinks the device.

The curated flows run on Linux and macOS. On Windows they are refused and the
prepared agent prompt is offered instead.

## What "Used by agents" does

Each row has a switch, **Used by agents**. A tool you connect in Settings
turns it on, so agents can use the tool right away; you can turn it off again.
For IT and agents, the switch on the command line is `lazurio tools enable` and
`lazurio tools disable`.

A tool that is used by agents is written into the agent instructions of the
Lazurio Folder on that Machine. The **Lazurio Folder** is the directory whose
generated instructions and manual agents read when they start. Executor manages
MCP servers and exposes them to agents. Where an Environment does not run
Executor, agents use the MCP servers available in their client.

The switch changes agent instructions. It does not grant access, install a tool,
sign in an account or pin a version. Turning it off removes the tool from the
instructions. It does not sign you out or disconnect any app: to remove access,
disconnect the app in Apps → Integrations or disconnect the tool.

You can add a short note to a tool that agents use, for example "read-only for
customer mail", under the tool's details. Agents read it in the Folder manual.
The note instructs agents but does not technically restrict access. Turning the
tool off removes its note.

## Connecting an app

1. Decide which Environment you connect. Organization rules apply in Work and
   Team Environments; you decide in a Personal Environment.
2. Open **Apps → Integrations** and find the app. An agent can send you the link
   to its card.
3. Choose **Connect**. If the app goes through Composio and Composio is not
   signed in yet, you sign in to Composio first.

   <figure class="lz-app-step lz-app-step--wide">
     <img src="/guide-assets/integrations/integrations-all-en.png" alt="Apps → Integrations with the tabs All, Connected and Custom. Each app has a card that says how it is connected, for example directly, through gh or through Composio. The Connect button of Google Calendar is highlighted." width="930" height="588" loading="lazy" />
     <figcaption>Each card shows the app's path. The accounts in the picture are examples.</figcaption>
   </figure>

4. Sign in directly at the app, with the account agents should use.
5. Confirm on the card that the intended account is connected.

   <figure class="lz-app-step">
     <img src="/guide-assets/integrations/integrations-connected-en.png" alt="The card of Notion: Connected directly, with the example account jana@example.com and the buttons Add account and Disconnect." width="312" height="225" loading="lazy" />
     <figcaption>A connected app shows its path and its account.</figcaption>
   </figure>

6. If agents should not have all of the app, narrow the connection before you
   hand them work.

[Lesson 6 of the course](/en/guide/course/connected-apps/) explains the tabs and
what agents may do with a connected app, and [Connect your
tools](/en/guide/tool-connections/) walks through common connections.

### The account of the Environment

A connection made through Composio belongs to the Composio account and its
organization, not to a Machine. Two Environments signed in with the same account
and the same Composio organization share their connections. That follows from
Composio's documentation and the source of its CLI, [checked on
2026-10-07](https://github.com/Lazurio/LazurioPlatform/issues/45) without a live
run. Do not treat a separate Machine as isolation of connected accounts. Use a
separate Composio account when access must differ.

### Team Environments

A Team Remote Environment is shared by the members of a Team, so the accounts
signed in there belong to the whole Environment. Every Team member and every
agent there can use them.

- **GitHub.** A Team Environment works in GitHub through the Organization's
  GitHub App, Lazurio for GitHub. Personal GitHub accounts are not signed in
  there.
- **Composio.** A Team Environment signs in with the Team's Composio account,
  never with a person's own.
- **Other apps.** Sign in only team accounts, such as a shared mailbox or
  calendar, that everyone in the Team may use. Connect personal accounts in your
  own Environment. Lazurio warns about this before a sign-in, and an agent
  asks which team account to connect before it connects an app.

## Why an agent cannot find a file

When an agent says it cannot find a file, check three things before you ask
anyone for wider access: whether the source is connected in this Environment,
which account the agent searched, and whether that account can open the file.
An agent reaches only what the connected account can reach.

| What you see on the app's card in Apps → Integrations | What it means | What to do |
| --- | --- | --- |
| **Connect**, and no account | The source is not connected in this Environment. | Connect it with the account that has the file. |
| **The sign-in expired**, or **Finish the connection in the browser, or disconnect the account** | The connection stopped working or was never finished. | Choose **Sign in again**, or finish the connection. |
| **Can't verify right now** | Lazurio could not read the state. The app may still be connected. | Choose **Check connections**, the refresh icon at the top of the page. Do not connect the app again. |
| Several accounts | The agent may have searched a different account. | Tell the agent which account holds the file. |
| The right account, connected | The source and the account are fine. | Open the file in the app itself with the same account. If you cannot open it there either, ask the file's owner for access. |

**Example.** An agent cannot find a quote in SharePoint. Ask it: "Which app and
which account did you search? Do not open or change anything else. If you
could not verify the connection, say so." If it answers that SharePoint is not
connected, open its card. If it searched Outlook only, or a different account,
name the right one. If the account is right and you cannot open the file in
SharePoint either, the file's owner shares it with you. Agents follow the same
order: they do not tell you an app is disconnected when its state only could
not be verified, and when it is not clear which Microsoft account to use, they ask.

With the Microsoft 365 company app, the connection also covers only the parts
your Organization chose. [How to connect Outlook and
SharePoint](/en/microsoft-365/#how-to-connect-outlook-and-sharepoint-in-lazurio)
shows how the user, the Organization Admin and IT check them.

## Guidance for Organization Admins

Beyond the Organization's settings, Lazurio does not enforce or monitor how a
user connects an Environment.

- **Organization settings.** Whether Composio is allowed is a setting of the
  Organization. Where it says no, no app of its Environments goes through
  Composio.
- **Composio accounts and organizations.** Each user signs in with their own
  Composio account, and works in a Composio organization of their own named after
  the Lazurio Organization, with nobody else in it. A Team Environment uses a
  team account. Lazurio holds no Composio organization key and creates no shared
  Composio organizations. Names help select the right connection; verify actual
  access with the provider.
- **Integrations the whole Organization shares** go into the Organization's
  tracked integration catalog, through a reviewed pull request. The catalog holds
  commands, addresses and the names of environment variables, never their values.
  It is a recommendation and a shared definition, not a gate: a tool a user uses
  only on their own Environment is not written there.

## Writes and Publication

A connected app is available to agents in full, including writing and deleting,
until you narrow it. A capability to write is not consent to publish. An agent
makes an externally visible write, such as sending an email or changing a shared
calendar, only on your instruction. Full access inside the Environment does not
change this.

Today this is a working rule that agents follow. Lazurio does not block a write
through a connected app. Executor can pause a call for approval, but the agent
itself resumes it, under the same rule. Whether Composio's own filters hold on
every path is an [open question](https://github.com/Lazurio/LazurioPlatform/issues/39).
The Microsoft 365 company app sends mail only where the Organization turns
sending on (`send_mail` in its Microsoft 365 setting, with the tenant admin's
consent to `Mail.Send`). Even then the agent prepares the mail as a draft, shows
it to you and sends exactly that draft only after your consent to send. Where
sending is off, the agent can prepare a draft but cannot send it.

## What you accept before the first connection

Review these conditions and risks before connecting:

- **A third party holds tokens and call content.** With Composio, app tokens and
  the content of calls are held by Composio unless an Organization runs its own
  installation. Composio's
  [token custody documentation](https://docs.composio.dev/docs/security/token-custody)
  says that Composio has custody of the credentials in its default cloud
  deployment. It describes a deployment in your own cloud account (BYOC,
  on Enterprise) and customer-managed keys as alternatives, and says that with your own OAuth app Composio
  still stores the connected-account tokens. Lazurio has not verified these
  options, their terms or their price.
- **Composio keeps logs.** Its [data retention
  page](https://docs.composio.dev/docs/security/data-retention), read on
  2026-11-17, says that tool execution logs stay for up to one year on every plan
  and that files staged for a tool are deleted after 24 hours. [Zero Data
  Retention](https://docs.composio.dev/docs/security/zero-data-retention) stops
  storing the payloads of covered calls. It is available on paid plans for a
  usage-based price and included on Enterprise, and it does not stop processing
  during a call. Apps connected through Composio's own OAuth app are covered only
  on Enterprise.
- **Where the data is and on what terms.** Composio's public pages read on that
  date name no hosting region and point to its Trust Center for sub-processors
  and data-handling terms. Composio has two price lists. Its [platform
  pricing](https://composio.dev/pricing/platform), for building with its SDK,
  lists a Data Processing Addendum on Pro and Enterprise, not on Hobby. Its
  [“For you” pricing](https://composio.dev/pricing/for-you), where
  composio.dev/pricing now leads, lists Free, Standard and Enterprise, includes
  Zero Data Retention on Standard and Enterprise only and names no Data
  Processing Addendum. Lazurio has not reviewed those terms or established which
  price list applies to an Environment's Composio account, and whether to
  recommend Zero Data Retention to Organizations is [still
  open](https://github.com/Lazurio/LazurioPlatform/issues/40).
- **A sign-in reaches wherever its account reaches.** Agents can use everything
  the signed-in account can use, not only what the current task needs.
- **Several Organizations on one Machine are one Environment.** Agents choose the
  tool of the Organization they work for and do not move data between
  Organizations. That is a working rule, not a technical boundary. Where a
  boundary must hold, use separate Environments.
- **An Organization does not see into your Composio organization.** Nobody else
  is in it, and Lazurio holds no key to it.

<span id="what-is-available-today"></span>

## Release status, checked against v0.1.22

This table was checked on 17 November 2026 against
[LazurioPlatform](https://github.com/Lazurio/LazurioPlatform) release
[v0.1.22](https://github.com/Lazurio/LazurioPlatform/releases/tag/v0.1.22) of
2026-11-17.

| Capability | Status | Evidence |
| --- | --- | --- |
| Catalog with tiers and setup modes; `lazurio tools list`, `enable`, `disable`, `note` and `prompt`; tools in the Folder instructions | Released since v0.1.7 (2026-09-27) | [Decision F18](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/decisions.md#f18--enabled-tools-of-the-environment), [release v0.1.7](https://github.com/Lazurio/LazurioPlatform/releases/tag/v0.1.7) |
| Curated installation and sign-in of `gh`, `composio` and `wacli` on Linux and macOS | Released since v0.1.7 (2026-09-27) | [Decision F19](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/decisions.md#f19--curated-installation-and-login-of-catalog-tools), [environment tools](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/environment-tools.md) |
| **Settings → Tools** with Connect and Disconnect, a sign-in that turns **Used by agents** on, `gh` linking the Machine's SSH key, `gh` on a Team Environment through Lazurio for GitHub | First in v0.1.8 release candidates (SSH key and Team `gh` from [v0.1.8-rc.1](https://github.com/Lazurio/LazurioPlatform/releases/tag/v0.1.8-rc.1), 2026-09-28; Connect, Disconnect and the switch turned on by a sign-in from [v0.1.8-rc.27](https://github.com/Lazurio/LazurioPlatform/releases/tag/v0.1.8-rc.27), 2026-10-05); in v0.1.22 | [Tools section](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/launchpad-development.md#tools-section) |
| `gh`'s **Allow CI changes** where its sign-in cannot push changes to `.github/workflows`; Composio's sign-in waiting until the Organization is downloaded in the Environment | Since v0.1.21 (2026-11-13) | [Environment tools](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/environment-tools.md), [Integrations](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/integrations.md#the-composio-organization-of-an-environment) |
| **Apps → Integrations**, Executor in a Remote Environment, Lazurio's build of Composio, the Organization's setting for Composio, the two Codex settings against ChatGPT apps in a Remote Environment, with the exceptions above | In v0.1.22 | [Integrations](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/integrations.md) |
| The Microsoft 365 company app (Outlook, OneDrive, SharePoint) without `Mail.Send`, set by a reviewed pull request | Supported since [v0.1.9](https://github.com/Lazurio/LazurioPlatform/releases/tag/v0.1.9) (2026-10-19), with [open checks](/en/microsoft-365/) | [Integrations](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/integrations.md#the-microsoft-365-company-app) |
| The switch for ChatGPT apps and the Microsoft 365 settings in Organization overview, including sending mail | Decided, not yet deployed | [Decision 0162](https://github.com/Lazurio/LazurioPlatform/blob/7db84856de0181645884f18893aa9579804c20eb/docs/decision-register.md#0162--integrations-applications-connected-to-an-environment-one-path-each) |
| Google Workspace as a company app | Decided, not implemented | [Integrations](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/integrations.md), [decision 0162](https://github.com/Lazurio/LazurioPlatform/blob/7db84856de0181645884f18893aa9579804c20eb/docs/decision-register.md#0162--integrations-applications-connected-to-an-environment-one-path-each) |
| Handing a tool's prepared prompt directly into an agent chat (today it is shown for copying); the curated flows on Windows | Planned, not built | [Decision F19](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/decisions.md#f19--curated-installation-and-login-of-catalog-tools) |

Check which version your Environment actually runs. An older version can name
these actions differently or not have them: v0.1.7 names them **Install and sign
in**, **Sign in** and **Sign out** and does not turn the switch on by itself.

## Sources

- [Lazurio decision register](https://github.com/Lazurio/LazurioPlatform/blob/7db84856de0181645884f18893aa9579804c20eb/docs/decision-register.md) on main of 17 November 2026: decision 0162 with its addenda, 0170 (Environment), 0172 (full access inside the Environment) and 0175 (the user).
- [Integrations](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/integrations.md) at release v0.1.22: the path rule, the Composio organization of an Environment, ChatGPT apps and Executor's approvals.
- [Lazurio Platform agents' manual](https://github.com/Lazurio/LazurioPlatform/blob/8c11468b8f7d90c91ea3a6c618af4b38563c3a56/src/folder/manual.ts) at release v0.1.21, unchanged in v0.1.22: agents never connect an Integration themselves, what they do when an app has no path, and no integration of their own.
- [LazurioPlatform decisions F17, F18 and F19](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/decisions.md#f18--enabled-tools-of-the-environment), with their addenda: the user's tools, the catalog, the Folder instructions, the note, the curated sign-in, `gh` on a Team Environment and team accounts on a Team Environment.
- [Environment tools](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/environment-tools.md): the catalog, where a tool is offered, what the Organization decides and the `lazurio tools` commands.
- [Launchpad Tools section](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/launchpad-development.md#tools-section): what the section shows and its actions.
- LazurioPlatform [release v0.1.22](https://github.com/Lazurio/LazurioPlatform/releases/tag/v0.1.22), [release v0.1.7](https://github.com/Lazurio/LazurioPlatform/releases/tag/v0.1.7) and [release candidate v0.1.8-rc.35](https://github.com/Lazurio/LazurioPlatform/releases/tag/v0.1.8-rc.35).
- [Composio authentication](https://docs.composio.dev/docs/authentication), [token custody](https://docs.composio.dev/docs/security/token-custody), [data retention](https://docs.composio.dev/docs/security/data-retention), [Zero Data Retention](https://docs.composio.dev/docs/security/zero-data-retention) and pricing ([platform](https://composio.dev/pricing/platform), [“For you”](https://composio.dev/pricing/for-you)): Composio's own description of sign-in, credential custody, logs and terms.
