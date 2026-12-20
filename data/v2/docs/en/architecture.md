---
title: "Architecture"
description: "How people, devices, Environments, Organizations, modules and outside services fit together, what goes to GitHub and where a module keeps its data."
stableId: lazurio-doc-architecture
locale: en
summary: "How people, devices, Environments, Organizations, modules and outside services fit together, what goes to GitHub and where a module keeps its data."
updatedAt: "2026-11-29"
reviewedAt: "2026-11-05"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-decision-register-access-0245-0247
  - lazurio-platform-module-standard
  - lazurio-platform-module-standard-v0-1-20
  - lazurio-platform-module-parts-f14
  - lazurio-platform-decision-f52
  - lazurio-platform-content-sync
  - lazurio-platform-release-v0-1-20
  - lazurio-platform-release-v0-1-21
  - lazurio-platform-marketplace
  - lazurio-platform-stack-profiles
  - lazurio-platform-register-modules
  - lazurio-environment-access-model
  - lazurio-decision-register-entry-without-tailnet
  - lazurio-platform-app-database-connection-question
  - lazurio-documentation-readme
  - lazurio-decision-register-admin-ai
audience:
  - it-admin
  - decision-maker
  - agent
---

This page is for IT and Organization Admins. A person reaches an
**Environment** from an approved device. The Environment is the computer where
agents work. An **Organization** is one GitHub organization, and each **module**
in it is a repository of its own. [Modules](/en/guide/modules/) explains the
same model without technical terms.

<figure class="lz-diagram">
  <picture>
    <source media="(max-width: 640px)" srcset="/diagrams/lazurio-architecture-mobile.svg" />
    <img src="/diagrams/lazurio-architecture.svg" alt="A person on a device in the tailnet reaches an Environment, the computer where agents work. The Environment keeps copies of the modules of an Organization, which is a GitHub organization with a root repository and a repository for each module. Around the Environment are Integrations, the vault and the AI provider. Server services with a database for modules are decided and not deployed." />
  </picture>
  <figcaption>Solid parts run today. Dashed parts are decided and not deployed.</figcaption>
</figure>

## The layers

**Person and device.** Entry has three conditions: the network
(Tailscale on the right Headscale tailnet, from a device the Organization
Admin approved), active membership of the Organization, and a grant to the whole
Environment or to one app. This is the target model of
[decision 0247](https://github.com/Lazurio/LazurioPlatform/blob/25c72bcf6428cdb321d26b8b8d792a526c97c20b/docs/decision-register.md#0247--entry-into-an-environment-and-its-record-normal-service-and-break-glass-entries-and-what-is-not-guaranteed),
and the transition is not complete: how a device gets in today can still differ
between tailnets.
[Decision 0246](https://github.com/Lazurio/LazurioPlatform/blob/25c72bcf6428cdb321d26b8b8d792a526c97c20b/docs/decision-register.md#0246--the-network-every-environment-in-one-tailnet-conglomerates-lazurios-personal-tailnet-and-one-way-edges)
(the target model, not yet deployed) makes the tailnet the only way into every
Environment. Decision 0243 retired entry without a tailnet, and no Organization
or Personal Environment switches to it. The
[public decision register](https://github.com/Lazurio/LazurioPlatform/blob/4c253f94eecd690e313cafa453209fb7fccf8efb/docs/decision-register.md) listed two
exceptions, and both have ended: Lazurio's reference Organization has been back
in its tailnet since 14 November 2026 (decision 0204), and the public entry of
Personal Environments was removed on 12 November 2026. Public entry as part of
Lazurio has thereby ended, and the standard way into an Environment is only
through the tailnet.

**Environment.** The computer where agents work: a Personal, Work or Team
Environment. Agents work there with full access, without a sandbox or approval of
single commands (decision 0172). The Environment is the boundary, so narrower rights
mean a separate Environment with its own sign-ins and GitHub grants. The apps of
modules run here, and **Files** is this Environment's Documents folder.

**Organization.** One GitHub organization. Its root repository declares the
modules: each module is a slot in `modules.manifest.json`, and a Team is a
declaration on the slot, not a directory.

**Module.** One Git repository with `lazurio.module.json` at its root. Its
process is `AGENTS.md` with skills in `.agents/skills/`. Its app is a package in
`app/v<N>/`. Where its data lies follows from its generation, [below](#where-a-module-keeps-its-data).
A module can have no app at all. An Organization's module is a private repository
`<GitHub Organization>/<module>`. A personal module is a private repository
`<login>/<module>` on the person's own account, without an Organization or Teams.

**Around the Environment.**

- **Integrations** are apps connected to an Environment, one path each
  (decision 0162).
- **The vault** holds secrets. Each Environment has its own vault identity, and
  values never go into chat, Git, logs or pull requests (decisions 0193, 0198
  and 0203).
- **The AI provider** runs the models; the target direction is direct sign-in with your own account (implementation of decision 0229 and migration of existing Environments are planned); see
  [Sign in to your AI account](/en/guide/ai-source/) for the status shown in your version.
- **Server services** run on one services Machine on each Organization server,
  with one container per service. Only Organization Admins enter them; an
  Organization Owner who is not also an Organization Admin does not (decisions
  0209 and 0245). Their
  status is decided, not yet deployed.

## One source, synchronized copies

GitHub holds the one source of a module. Every Environment that can read the
module keeps a checkout of it. The number of checkouts follows the Environments,
not the people: twenty people in one Team Environment share one checkout. However
many there are, they are checkouts of one repository, not separate sets of data.

The installed Lazurio fast-forwards clean checkouts at its start and then every
hour. Since release v0.1.20 the same synchronization also clones a declared
module or data repository once this Environment's identity can read it, unless
the slot is restricted to Organization Admins or the Environment is a Team
Environment. A restricted slot is not cloned this way even for an Organization
Admin; it stays an explicit installation. Each round is an attempt: a root that
does not end current stops its Organization, and a denied or failed operation
leaves that repository as it is until the next round.

A change goes the other way as a Publication: a merged pull request, or for
repository-db data a commit and push of the unpublished change.

## Access by Team

Which Teams reach a module is decided by the live grant on GitHub (decision
0186). `teams` in the Organization's manifest is only the default when a module
is created, and creating a module grants Write to each Team named. Organization
overview changes a grant through the GitHub app Lazurio Administration Access,
with the acting person's own rights, so GitHub's audit names that person. A
change that a Module Maintainer asks for is a request that an Organization
Admin approves.

Revoking access stops the operations on that repository. What happens to the
checkout depends on the Environment. On a Work Environment assigned to a person,
Lazurio deletes the module's checkout, unsaved work included, once two
synchronizations in a row, at least 30 minutes apart, prove that the access has
ended (decision F72). On a Team Environment, in Henry, in Server services and on
a person's own computer the checkout stays: an agent with access to that
Environment can still read it, and it stops updating. The Organization's
manifest names every module, so a name alone is not hidden.

Lazurio controls entry to a module and passes it a verified identity. What each
person may do inside is the Organization's own rules in its code and data
(decision 0196).

## What goes to GitHub and what does not

| What | Where it lives | On GitHub |
| --- | --- | --- |
| Process, skills and app code | The module's repository | Yes |
| Content of a `v2` module | `data/v2/` in the module's repository | Yes |
| Records of a `v3` module | The data repository `<module>-data` | Yes |
| Schema of a `v4` module | The module's repository | Yes, once deployed |
| Rows of a `v4` module | The database in the Server services | No, once deployed |
| Secrets | The vault | No |
| Files | The Documents folder of one Environment | No |
| Sign-ins of tools | The Machine under the Environment | No |
| Data in connected apps | Those apps | No, unless an agent copies it into a module |

## Where a module keeps its data

The generation of an app, the directory `app/v<N>`, names where the data lies,
not the app's quality (decision F69, since release v0.1.21).

| Generation | Where the data lies | When it fits | Public example | Status |
| --- | --- | --- | --- | --- |
| `v1` | Content is part of the app. There is no data layer. | The module has no records of its own. | Design System and Presentations templates | Available |
| `v2` | Content lies beside the app in the same repository, in `data/v2/`. There is no data layer of its own. | There is a lot of content, it changes now and then and agents edit it. | [This documentation](https://github.com/Lazurio/documentation) | Available |
| `v3` | Records lie in a data repository `<owner>/<module>-data`, managed by repository-db and checked out as `db/`. A person's edit is an unpublished change; publishing it is one commit and push. | Records change daily and you want history and approval. This is the default for a new module with data. | Mission Control template | Available |
| `v4` | Records lie in a Dolt database in the Server services of the Organization's server. GitHub holds the app, the process and the schema, not the rows. | Many people write at once, access differs inside the data, personal data must be deletable, or an outside service writes. | None yet | **Decided, not deployed** |

Three things about the table:

- **Before v0.1.21.** In release v0.1.20, a new module with data starts in
  `app/v1`, with its data in repository-db. From v0.1.21 it starts in `app/v3`.
  An existing module keeps its directory and moves at its next planned
  transition.
- **Moving up.** A module starts as low as it can. A transition is a planned
  step: a new generation beside the old one, the data converted, then the
  default app switched by a Module Maintainer or the user. A module keeps
  at most two generations.
- **`v4` today.** No template exists, `lazurio module create` has no stack for
  it, and how an app gets its connection without `.env` is described by the
  [module databases contract](https://github.com/Lazurio/LazurioPlatform/blob/53648f1c277efb43bac240d128ae64ca4e6e0eac/docs/module-databases.md)
  ([#818](https://github.com/Lazurio/LazurioPlatform/issues/818)), whose Platform side is not built yet. The decided
  design is a primary on one server, a hot standby on a second server where
  there is one, and a copy of the whole database every 15 minutes to Google Cloud
  Storage in the Organization's own project in the EU. An Environment connects
  only to the services of its own server. A Dolt database outside the server is
  a connection setting of `v4`, not a `v5`.

## Module or Integration

An outside system stays where it is. An agent reaches it as an Integration, for
example through a custom MCP server in Executor, and sees what that connection
allows. The data stay in that system. The `v4` database is for the Organization's
internal work. Production data stay apart from it: the Organization's production
applications run on a separate application host, and once the database service
serves them too, it keeps their data in separate databases with their own
identities and grants (decisions 0209 and 0239, decided, not yet deployed).

Our assessment, not a technical limit: build a module when you want your own
process and app, and connect an Integration when you mostly use someone else's
app.

## Who did what

A change to a repository is a Git commit with its author, and a pull request
keeps its review. GitHub's audit names the person who changed a Team's grant
(decision 0186). For `v4`, a Dolt commit with its author and message is the
planned publication; the stack profile calls that mapping a design to prove on a
prototype, not verified behaviour.

## Sources

- [Lazurio Module Standard](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/module-standard.md) at release v0.1.22, and [at release v0.1.20](https://github.com/Lazurio/LazurioPlatform/blob/5edbc2b7ebf53aec4e116663db60021d24593dbe/docs/module-standard.md) for where a new module with data started before v0.1.21.
- [Stack profiles](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/stack-profiles.md) at release v0.1.22: the data layer of each generation, `app-data` and `app-database`.
- [Content synchronization](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/content-sync.md) at release v0.1.22.
- [Environment access](https://github.com/Lazurio/LazurioPlatform/blob/7db84856de0181645884f18893aa9579804c20eb/docs/environment-access.md) of 17 November 2026.
- [Decision register](https://github.com/Lazurio/LazurioPlatform/blob/7db84856de0181645884f18893aa9579804c20eb/docs/decision-register.md) of 17 November 2026: decisions 0162, 0171, 0172, 0186, 0193, 0196, 0198, 0203, 0209, 0213 and 0239.
- [Decision register](https://github.com/Lazurio/LazurioPlatform/blob/4c253f94eecd690e313cafa453209fb7fccf8efb/docs/decision-register.md) of 29 November 2026: decisions 0204, 0213 and 0246, by which both exceptions for entry without a tailnet have ended.
- [Decisions 0245, 0246 and 0247](https://github.com/Lazurio/LazurioPlatform/blob/25c72bcf6428cdb321d26b8b8d792a526c97c20b/docs/decision-register.md) of 2026-11-14, the target model, not yet deployed: who is who in an Organization, the network (every Environment only through a tailnet) and entry into an Environment. They consolidate decisions 0192, 0228 and 0243.
- [Decision F14](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/decisions.md#f14--agent-manuals-live-in-the-lazurio-folder) (what a module holds) and [F52](https://github.com/Lazurio/LazurioPlatform/blob/5edbc2b7ebf53aec4e116663db60021d24593dbe/docs/decisions.md#f52--one-module-generator-in-the-platform-a-persons-own-modules-in-their-personalspace) (one generator, personal modules).
