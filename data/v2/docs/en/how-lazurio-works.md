---
title: "How Lazurio works"
description: "Who assigns work, how an agent prepares a draft and who approves publication."
stableId: lazurio-doc-how-it-works
locale: en
summary: "Who assigns work, how an agent prepares a draft and who approves publication."
updatedAt: "2026-12-29"
reviewedAt: "2026-11-05"
reviewOwner: Matej Suchanek
sourceRefs:
  - lazurio-platform-readme-release
  - lazurio-user-roles-current
  - lazurio-onboarding-decision-register
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-environment-0266
  - lazurio-decision-register-gen4
audience:
  - it-admin
  - decision-maker
  - builder
  - agent
---

In Lazurio, you give an agent a task and the materials it needs, then review
the result. The agent may prepare a document, an application change or other
work. Publishing or deploying that result requires approval from someone
authorized to make the decision. The agent cannot authorize itself.

The Organization determines which tools and accounts agents can use in an
Environment. A tool can allow irreversible actions. If an agent must only draft
a message, withhold the ability to send it across the whole Environment and
have a person send it. Instructions say when to ask for approval. They cannot
remove access. See [Architecture](/en/architecture/).

## Who does what

**User** is the person agents work with and for. The user holds real
permissions and has the final say. In an Organization, that person is a
**Colleague**, whose roles and Teams decide what they may do. The bare word
user names no role: roles always name their level, such as Organization Admin,
Module Contributor or Application User. A role name alone does not grant
access.

**Buddy** is the user's personal AI representative. It acts on the user's
behalf within their rights and the mandates they give; it is not a separate
user.

**Task agent** is the active tool session. It works for the user and has
no independent authority. It can propose and prepare; a prompt does not make it
an administrator.

An **Organization** has its own repositories and access rules. Organizations
that share an Environment share one operating system and trust boundary.

An **Application** brings together the work, data and repository for one area.
Access to the application alone does not grant access to its source code.

**Personalspace** is private to one user. It is not an organizational
collaboration store and is never a shortcut for moving company data across
access boundaries.

## From request to published result

1. **Scope:** identify the Organization, Application and intended outcome.
2. **Authority:** use the user's live access; do not invent permissions
   in prose.
3. **Context:** load only the repositories and tools needed for the task.
4. **Draft + evidence:** make the work reversible and editable, commonly on a
   Git branch; run checks and gather review evidence as the Draft changes.
5. **Decision:** an authorized user approves or rejects the exact result.
6. **Publication:** merge, deploy, send or otherwise make it effective.
7. **Closeout:** update the source of truth, record what remains and clean
   temporary workspaces.

Preparing a draft can already transfer data. The diagram shows approval of
the result; it does not mean that all preceding work stays in the Environment.

<figure class="lz-diagram">
  <picture>
    <source media="(max-width: 80rem)" srcset="/diagrams/draft-publication-flow-mobile.svg" />
    <img src="/diagrams/draft-publication-flow.svg" alt="A person defines the outcome, an Agent prepares a proposed change and proof, and the change takes effect only when the account is allowed to perform it and the responsible person approves it." />
  </picture>
  <figcaption>The agent prepares the result. The authorized user decides whether to publish it.</figcaption>
</figure>

Git provides the clearest mechanical version of this flow. A task agent with
write access may push a branch and open a pull request; at that point the
source has already reached GitHub, but the protected branch has not changed.
Branch rules, checks, reviews and merge permission can then block publication.
Email, chat and other providers need their own controls. Where a provider
offers no equivalent restriction, explicit authorization remains a process rule.

## Source of truth, not one giant AI database

Keep each kind of material in its designated place:

- code in repositories;
- plans in the Organization's Mission Control;
- company knowledge in its Knowledgebase;
- email and other service data in the original applications, accessed through approved connections.

The agent loads what the task needs. You do not have to copy everything into
one AI database. Change access in the system that manages it: revoke a
repository permission or an app credential. Renaming a role in a document
does not restrict anything by itself.

## What runs today

Lazurio and the agents run in the Environment. See [deployment and operations](/en/deployment-operations/)
for the installation and [Phone and computer](/en/guide/phone-and-computer/) for ways to connect.

Your chosen AI client and model provider process requests under their own
terms. Hosted services have their own operating requirements. The
[IT guide](/en/it-administrators/) explains what to check for your deployment.
