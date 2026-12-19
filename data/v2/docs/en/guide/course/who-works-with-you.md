---
title: "Lesson 4: Who works with you"
description: "You as the user, agents, colleagues and their roles, Henry and Buddy: who decides what."
stableId: lazurio-doc-guide-course-who-works-with-you
locale: en
summary: "You as the user, agents, colleagues and their roles, Henry and Buddy: who decides what."
updatedAt: "2026-12-02"
reviewedAt: "2026-11-01"
reviewOwner: Anna Blazickova
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-buddy-gen4-folder
  - lazurio-onboarding-decision-register
  - lazurio-decision-0234-role-names
  - lazurio-decision-0236-mission-control-readers
  - lazurio-platform-folder-manual
audience:
  - decision-maker
  - builder
  - agent
---

**In this lesson:** who decides what in your Environment and in your
Organization.

**You are the user.** The agents in your Environment work for you and act
with your rights. You give the instruction to publish their work and you
have the last word.

**An agent** (Task Agent) is a working session of an AI tool such as Codex
or Claude Code, for example one thread in Chat. It has no authority of its
own, and no prompt gives it any. Inside the Environment it works with full
access, without a sandbox and without approval of each command: the
Environment is the boundary (decision 0172). Whatever is signed in to your
Environment, its agents can use. Full access is a capability, not consent:
Publication stays with you.

**A colleague** (Kolega) is a user in an Organization. Their roles and Teams
say what they may do. Every role names its level (decision 0234):

- **Organization:** the **Organization Owner** owns its GitHub Organization,
  the **Organization Admin** manages the Organization's members, Teams, access
  and Environments, and everyone else is an **Organization Member**. Only an
  appointed Organization Admin performs the Organization Admin's
  administrative acts, such as approving devices and answering requests; an
  Organization Owner who wants to perform them appoints themselves an Admin
  (decision 0245). For GEN4 the Organization Admin is decided as a role of
  Lazurio that an Organization Owner appoints (the role in Lazurio Auth is not
  yet deployed).
- **Module:** a **Module Reader** reads it and changes nothing, a **Module
  Contributor** builds it and proposes changes, and a **Module Maintainer**
  may also merge into its protected `main` under the repository's rules;
  publishing needs a separate permission (decision 0249).
- **Application:** an **Application Admin** and an **Application User** may
  do what the Organization's rule in the Module allows. These application
  roles are decided and not yet deployed (decision 0231).

A role name authorizes nothing by itself. For the Organization and Module
roles, the live grant on GitHub decides today (decisions 0062 and 0232).

Under [decision 0236](https://github.com/Lazurio/LazurioPlatform/blob/cfbd1b3cf2887f4f254f2fa63a20f5f90e8ef26f/docs/decision-register.md#0236--mission-control-is-every-members-each-organization-member-reads-it-and-proposes-through-issues), every Organization Member will be at least a Module Reader of their Organization’s Mission Control and submit proposals as issues (not yet deployed).

**Henry** is the name of an Organization's Work Environment with
automations. A team of bots works there under the Organization's persona,
and one responsible user, an Organization Owner or an Organization Admin,
answers for it (decision 0169). Where your Organization runs Henry, you meet it
mostly on GitHub, for example in a review of a pull request.

**Buddy** is your personal representative. Buddy runs in your Personal
Environment, if you have one (in Buddy GEN4, as a thread in a window that you
open from the figure at the bottom right of its Lazurio pages), and acts only within your rights and the
mandates you give. Billing and ownership, recovery, secrets, changes of
access and destructive steps always need your consent to that exact step,
and so do a merge, a publication or a release that no explicit mandate
covers (decision 0089).

A persona is an Organization's agent account, such as Henry's. Like the name
you give your Buddy, it is not a user and holds no authority of its own. The
decision numbers refer to the public
[Lazurio decision register](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/docs/decision-register.md).
[Decision 0234](https://github.com/Lazurio/LazurioPlatform/blob/7db84856de0181645884f18893aa9579804c20eb/docs/decision-register.md#0234--the-names-of-access-roles-one-vocabulary-for-every-text-screen-and-agent) defines the role names and builds on decisions 0231 and 0232.

## Your task

In a new Chat thread, send:

```text
Check what I may do in our Organization on GitHub. For the Organization's
root repository and for the repository where we keep shared knowledge,
tell me whether I can write to them or only read them, and who can merge
changes there. Only read; do not change anything.
```

**Done means:** you know whether you can write to the repository where your
first task will go and, if you cannot, who publishes changes there.
