---
title: "GitHub baseline for a new Organization"
description: "What a GitHub Organization needs before Lazurio works in it: roles and Teams, the Lazurio for GitHub app, repository access, protection of main and who merges."
stableId: lazurio-doc-github-baseline
locale: en
summary: "The GitHub settings an Organization Owner prepares and reads back before the first Module Contributor: the app, base permission none, the builders Team, infra only for Organization Owners, protected main and merging."
updatedAt: "2026-12-27"
reviewedAt: "2026-11-05"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-github-identity
  - lazurio-entry-and-access
  - lazurio-first-owner
  - lazurio-decision-register-access-0245-0247
  - lazurio-decision-register-gen4
  - lazurio-decision-register-admin-ai
  - lazurio-decision-0234-role-names
  - lazurio-decision-0236-mission-control-readers
  - lazurio-first-organization-rollout
  - lazurio-organization-install
  - lazurio-root-agent-rules
  - lazurio-platform-folder-release
  - lazurio-platform-folder-roles
  - lazurio-platform-decision-f31
  - lazurio-platform-team-github
  - lazurio-github-app-broker
  - github-organization-roles
  - github-base-permissions
  - github-install-app
  - github-protected-branches
  - github-rulesets
  - github-code-owners
  - github-repository-collaborators
  - github-rest-pull-requests
audience:
  - it-admin
  - decision-maker
  - agent
---

GitHub is the only authority for access to an Organization's source code in
Lazurio. Membership, Teams, repository grants and branch rules decide who
reads, writes, reviews and merges; Lazurio keeps no second access list. One
Lazurio Organization is one GitHub Organization and one access boundary. Before
the first Module Contributor installs Lazurio for a new Organization, an
Organization Owner sets up the baseline below and reads it back against the
Organization's manifest (decision 0150).

**Signing in today (13 December 2026).** The first Organization Owner signs in
and completes setup in Lazurio. Lazurio verifies that they own the GitHub Organization.
Members sign in to Lazurio through GitHub. When assigning a prepared Work
Environment, Lazurio checks membership. This check does not require a linked
GitHub account, but signing in still does. For linked accounts, membership
currently mirrors the GitHub Organization's membership. [How sign-in and assignment differ](https://github.com/Lazurio/LazurioPlatform/blob/34c9e96e6fede0f7330fd1ef58bf9a93db6999b1/docs/github-identity.md#L145-L158).

**Approved changes, not yet available.** Under [the new access model](https://github.com/Lazurio/LazurioPlatform/blob/5a091c3a2d5be6dbb2cd76cbf27cd520829e03ef/docs/decision-register.md#L1693-L1701),
members will be able to enter Work and Team Environments, use Chat and work
with agents without a personal GitHub account. Direct work with source code
will still require GitHub access. A Work Environment will be able to use
its own machine account or a GitHub account you choose to connect.

A Personal Environment on a Conglomerate's network will still require its
user's linked GitHub account. Outside all such networks, entry with a Lazurio
account alone is still planned.

## The baseline

These steps cover the current installation. The approved model separates
membership management from access to selected repositories. The Organization
Owner decides which repositories the app may reach. Under that model, an
Admin can create Modules and grant access without owning the GitHub Organization.

| Item | Required state | What enforces it |
| --- | --- | --- |
| GitHub Organization | One per Lazurio Organization. Ownership alone gives no access to Environments. | Lazurio checks the owner role on GitHub. |
| Root repository | The Organization's root repository on `main`, by convention `<login>/<login>_GEN4` or, before the Organization moves to it, `<login>/<login>_GEN3`, with the manifest `lazurio.organization.json`. Where both exist, the root is the one that declares itself the root; the suffix alone does not decide. | Lazurio reads it; GitHub controls access |
| Lazurio for GitHub | An Organization Owner installs the app with access to **All repositories**. "Only select repositories" is a supported exception; it must include the root and every repository Lazurio serves, and it is never presented as the full Organization. | GitHub installation scope |
| Base repository permission | `none` (API `default_repository_permission`). Membership alone opens no private repository. | GitHub |
| Team `builders` | Exactly one Team gives the approved people their Write on the Organization's repositories. Its complete roster equals the approved list, and each is an active member of the GitHub Organization, not a pending invitation. | GitHub membership |
| Grants of `builders` | Explicit Write (API `push`) on the root and on every active repository that is not restricted. A new repository gets this grant in the same step that creates or activates it. | GitHub grants |
| Restricted repositories | No grant for `builders` on `infra` or on any repository the manifest declares `default_access: restricted` or `private`. The `infra` repository, the Organization's Deployment Repo, belongs to its Organization Owners: only they see and change it, beside the named machines of decision 0245 (decisions 0093 and 0245). An Organization Admin's changes there are to go through the Dashboard; until that is deployed, an Organization Admin who works in the repository keeps the grant they hold today. | GitHub grants |
| Design Systems | Every person and account in the Organization, including the accounts of Environments with automations, has at least Read on the Organization's Design Systems. | Process: a rule of the Organization template and of the GEN3 Lazurio Root that the Organization Admin checks; no Lazurio decision requires it |

GitHub cannot express "every current and future repository except `infra`",
so each new regular repository needs its own grant for `builders`. Whether a
repository is restricted follows only from its declaration in the manifest,
never from its name or path (decision 0143). Organization Owners reach
restricted repositories through GitHub's owner role; Lazurio records that as
an owner-role exception, never as a grant of `builders`. Changing members, Teams, grants or app
installations is a write to GitHub that needs the user's explicit instruction;
an agent prepares it and reads it back.

An Organization that runs automated work in an Environment with automations
(Henry) adds its persona: a machine user account with two-factor
authentication, an Organization Member and never an Organization Owner,
different in every Organization. It works through a Team `steward` with
Maintain, the Module Maintainer role, on all repositories except `infra`. On
`infra` it may get only a direct Write, never through a Team and never GitHub's
`admin` permission, as the named reviewer of infra pull requests once the Organization
switches its review policy to it (decisions 0169 and 0093).

## Read it back before the first Module Contributor

The Organization Owner compares the live state with the manifest's active
repositories, not with a hand-kept list. An `unknown` status, incomplete
provider data or a member of `builders` who is missing or extra blocks the
installation (decision 0150).

```sh
gh api "orgs/<org>" --jq '{login, id, default_repository_permission}'
gh api "orgs/<org>/teams/builders" --jq '{name, slug, id, privacy}'
gh api --paginate "orgs/<org>/teams/builders/members?role=all&per_page=100" \
  --jq '.[].login'
gh api --paginate "orgs/<org>/teams/builders/repos?per_page=100" \
  --jq '.[] | {name, push: .permissions.push}'
gh api --paginate "repos/<org>/infra/collaborators?affiliation=all&per_page=100" \
  --jq '.[] | {login, role_name}'
```

Repeat the last command for every restricted repository. GitHub's list of
collaborators includes Organization Owners and members who have access through
a Team or the base permission, so it shows effective access and does not say
where it comes from. Compare it with each person's Organization role: a person
who is not an Organization Owner must not appear there, apart from the
persona's direct Write on `infra` described above.

When a person's Work Environment or computer installs the Organization,
`lazurio organization install <login>` first verifies that person's live role
on GitHub. Module Contributors and Module Maintainers skip the repositories
only for Organization Admins, and a role that cannot be verified stops the
installation (decision 0188).

### How to check a GitHub team’s access to one repository

**Worked example.** A colleague can open the fictional repository `catalog`. Does the `builders` team have the expected access? Check these three records together before changing any permissions.

| Record | Example value | What it tells you |
| --- | --- | --- |
| Organization manifest | `catalog` is active and unrestricted | The team needs an explicit Write grant. |
| Approved roster and GitHub membership | The colleague is on the approved list, is an active Organization member and belongs to `builders` | Their membership matches the plan. |
| Repository access for `builders` | `catalog` lists `builders` with an explicit Write grant | The team has the expected access to this repository. |

If the only evidence is that the colleague can open `catalog`, the team grant is still **unverified**. Ask the Organization Owner to check the team’s role on that repository. If the manifest instead marks `catalog` as `restricted`, the same Write grant is a **mismatch**. Flag it for review without changing access. This example checks one repository. The full installation check covers every active repository.

## Roles

A role name authorizes nothing by itself; the person's live rights on GitHub
decide (decision 0062). Every role names its level, and its English and Czech
names, identifier and the deployed value it maps to are fixed by decision 0234.

| Role | What the role does | On GitHub today |
| --- | --- | --- |
| Organization Owner | Owns the GitHub Organization and appoints and removes the Organization Admins. Gets no access to Environments by that alone (decision 0245). | GitHub's owner role |
| Organization Admin | Manages Teams, grants, restricted repositories, branch rules, Environments, devices and permitted AI providers. Under the approved model, the Owner appoints the Admin and adds members. The Admin can prepare a membership change and narrow access immediately. Admins may merge their own pull requests where allowed (decision 0095), but cannot approve their own changes. | No GitHub role of its own: an Organization Owner appoints the Admin. Since 18 November 2026 only an appointed Admin performs administrative acts such as device approvals; an Owner who wants to perform them appoints themselves an Admin (decision 0245). |
| Organization Member | Everyone else in the Organization. What they may do follows from their Module and application roles; without a Module role they install nothing and use the applications made available to them (decisions 0060 and 0231). Under [decision 0236](https://github.com/Lazurio/LazurioPlatform/blob/cfbd1b3cf2887f4f254f2fa63a20f5f90e8ef26f/docs/decision-register.md#0236--mission-control-is-every-members-each-organization-member-reads-it-and-proposes-through-issues), every Organization Member will be at least a Module Reader of their Organization’s Mission Control and submit proposals as issues (not yet deployed). | Membership of the GitHub Organization |
| Module Reader | Reads a Module's source and changes nothing. As decided (0249, not yet deployed), it also gives the Application User role unless the Organization Admin switched that automatic entry off. | `pull` |
| Module Contributor | Builds the Module and proposes changes, and may merge a young `main` that is still deliberately open. | `push` where the repository can have branch rules |
| Module Maintainer | May also merge the Module's protected `main` and typically releases it. | `maintain`, or `push` where the repository cannot have branch rules (decision 0232) |
| Application Admin, Application User | The two roles in a Module's application. What they may do is the Organization's rule in the Module's code, enforced on the server (decision 0231). | None; the application reads the person and their role through `appAccess` of `@lazurio/module-kit` 0.3.0 and newer (`appRole: "admin"` or `"user"`) |

The Team slugs `builders` and `steward` are identifiers and keep their names;
they no longer name roles. The install option takes `--role module-contributor`,
`--role module-maintainer` and, in GEN4, `--role module-reader`; the former
values `builder`, `steward` and, in GEN4, `reader` work only as deprecated
aliases with a warning.

## Protecting `main` and who merges

Agents deliver every change as a pull request. A merge is a Publication: it
happens only on the user's explicit instruction, through an assignee handover
or under a standing mandate that a decision records, and the user's live GitHub
rights decide what may be merged. Before merging, the agent checks that the
approval belongs to the exact head commit and merges with
`--match-head-commit` (decision 0103). Every pull request has an assignee who
takes it to `main` (decision 0222; its automatic check is not deployed yet).

`main` locks progressively. A young Module's `main` may stay open so that a
Module Contributor can publish; the Organization Admin locks it deliberately
with branch rules when it matters. The Organization Admin also decides who
must approve: in GitHub,
branch protection rules and rulesets are created by people with admin access to
the repository, and requiring a review from code owners needs admin or owner
permissions. Organization Owners have complete administrative access.

Your GitHub plan decides what GitHub enforces. Branch protection rules,
rulesets and code owners work in private repositories only with GitHub Pro,
GitHub Team or GitHub Enterprise; GitHub Free offers them for public
repositories. By default, branch protection does not apply to people with admin
access unless "Do not allow bypassing the above settings" is on. Where GitHub
does not enforce a rule, it is held by process and by the Organization's
`AGENTS.md`. Where the plan offers no GitHub Draft pull requests, as in private
repositories on GitHub Free, agents open a regular pull request and state its
progress in the description (decision 0103).

Our recommendation for a locked `main` on a paid plan:

- require a pull request with at least one approval;
- require a review from the code owners named in `CODEOWNERS`;
- dismiss stale approvals when new commits are pushed, so GitHub itself keeps
  the approval tied to the reviewed changes;
- require conversation resolution and the repository's status checks;
- do not allow bypassing the rules.

Three Lazurio rules depend on this:

- **A Team Environment never merges.** Its pull requests come from
  `lazurio-for-github[bot]` with the label `team:<slug>`, and a named person
  approves and publishes them under their own account (decision 0148). This
  is a working rule on every plan. Branch protection that requires an
  approval and checks does not stop the app: once they are met, its token,
  which may write repository contents, can merge. Only a restriction that
  allows merging to named people or Teams and leaves the app out would
  enforce the rule, and an Organization Admin who relies on one verifies it on
  the repository.
- **The persona's own pull requests are approved by a person**: an
  Organization Owner, an Organization Admin or a Module Maintainer, or that
  person's bot under the person's own account. The persona merges only pull
  requests it is assigned to, never
  runs an infrastructure apply, issues no Release and changes no access,
  secrets or billing (decision 0169). On a paid plan branch rules enforce the approval; on a free one it is an
  agreement. GitHub cannot tell a person's bot from the person, so the bot's
  limits (a scope the person recorded, never a Deployment Repo, a signature
  that shows a bot approved) are held by process, not by branch rules.
- **A Release is not a Publication.** Only someone whose GitHub rights allow it
  issues a Release, and only on the user's explicit instruction or under a
  standing mandate that a decision records.

Every text an agent writes on GitHub ends with
`Agent: environment <UUID> · T3 thread <UUID>`, or `bot <UUID>` for a bot of
Lazurio MausBot (decision 0218). This is a rule agents follow, not a GitHub
control.

## What Lazurio for GitHub can do

A Team Environment, shared by the members of a Team, works on GitHub through the
Lazurio for GitHub app via the Organization's token broker. People's personal
GitHub accounts are not signed in there, and Lazurio refuses such a sign-in.
In a Personal Environment, sign in with your own GitHub account. In a Work
Environment, all agents can use the account you connect, including in later
tasks. GitHub shows that account as the actor on a pull request or review.
A commit name alone cannot identify who used the account. To remove access,
[check sessions and credentials](/en/data-access-security/) as well.

Under the approved model, GitHub must distinguish each Environment's machine
account. Its public name must be neutral and reveal no customer information.
Lazurio must keep a record of the person behind the change.

The broker's [public source](https://github.com/Lazurio/github-app/blob/962a90046111f51f26a7f6939737341c097d79cc/README.md),
release 0.17.0 of 23 November 2026, issues a short-lived installation token for
one repository at a time. The Team's live grant on that repository chooses the
permissions:

| Team's grant | Token permissions |
| --- | --- |
| Write, Maintain or Admin | `actions: write`, `checks: read`, `contents: write`, `members: read`, `pull_requests: write`, plus `workflows: write` and `issues: write` where the Organization's broker policy declares them |
| Read or Triage | `actions: read`, `checks: read`, `contents: read`, `members: read`, `pull_requests: read`, plus `issues: write` where the policy declares it |

The Organization's broker policy can also cap the tokens of one Team
Environment below its grant: with the `read` ceiling every grant gets the read
set with each permission at `read`, and with the `contents` ceiling (since
0.16.0) a token carries only `contents: write` or `contents: read` and no
Actions, issue, membership, pull request or workflow permission. It has no
Checks permission either, unless the Workspace opts in with `checks_read: true`
(since 0.17.0): then its Read and Triage grants also get `checks: read`, so an
application host can verify a commit's check runs before it deploys it. A
ceiling never adds a repository.

The token never gets administration or membership changes. The app's private
key exists only in the broker, never on the Environment. GitHub's
documentation adds that an installed app always has at least read-only access
to all public repositories on GitHub.
Lazurio's decision register still lists the Team-bound check of every token as
a target that is not built (decision 0147), while the broker's public source
already implements it; public source is not proof of what a deployment runs, so
ask the operator of your Lazurio deployment which broker release serves your
Organization.

Changing a Team's grant from Organization overview is assigned to a separate
narrow app, Lazurio Administration Access, which uses the acting person's own
one-time token, so GitHub's audit log names that person; neither Lazurio for
GitHub nor the broker can change access (decision 0186). A change that a
Module Maintainer asks for is a request that an Organization Admin approves.

In GEN3, a Module Contributor's computer runs `lazurio organization install <login> --role module-contributor`,
which refuses to clone when Write is missing on the root or on any repository
of the `builders` Team and changes nothing on GitHub (decision 0141).

## Sources

- Lazurio: the [decision register](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/docs/decision-register.md) (decisions 0060, 0062, 0093, 0095, 0103, 0141, 0143, 0147, 0148, 0150, 0165, 0169, 0186, 0188, 0218 and 0222), [decision 0245](https://github.com/Lazurio/LazurioPlatform/blob/25c72bcf6428cdb321d26b8b8d792a526c97c20b/docs/decision-register.md#0245--who-is-who-in-an-organization-its-deployment-repo-holds-the-boundaries-of-trust-and-lazurio-auth-holds-their-use) for the Organization Owner, the Organization Admin and the `infra` repository and, for the names of roles, [decision 0234](https://github.com/Lazurio/LazurioPlatform/blob/7db84856de0181645884f18893aa9579804c20eb/docs/decision-register.md#0234--the-names-of-access-roles-one-vocabulary-for-every-text-screen-and-agent) with 0231 and 0232, the GEN3 [Organization rollout](https://github.com/HumanAndMachines/Lazurio/blob/31028d51893b2f7caa4a723dbe0081b4f17fbada/manual/first-client-organization-rollout.md#L293-L434) and [Organization install](https://github.com/HumanAndMachines/Lazurio/blob/31028d51893b2f7caa4a723dbe0081b4f17fbada/manual/organization-install.md#L131-L275) runbooks (in Czech), the GEN3 Root's [rules for agents](https://github.com/HumanAndMachines/Lazurio/blob/31028d51893b2f7caa4a723dbe0081b4f17fbada/AGENTS.md) (in Czech), the Folder's [access roles](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/src/folder/manual.ts#L1095-L1206) and its [Release rule](https://github.com/Lazurio/LazurioPlatform/blob/8c11468b8f7d90c91ea3a6c618af4b38563c3a56/src/folder/manual.ts#L691-L694), [decision F31](https://github.com/Lazurio/LazurioPlatform/blob/a2927744b5a87113425f93f5e1517ac97b2f6c06/docs/decisions.md#f31--a-team-environment-publishes-under-the-teams-identity), [gh on a Team Environment](https://github.com/Lazurio/LazurioPlatform/blob/a2927744b5a87113425f93f5e1517ac97b2f6c06/docs/environment-tools.md#gh-on-a-team-environment) and the [Lazurio for GitHub broker](https://github.com/Lazurio/github-app/blob/56975c96615887520dddc20db60a4b647d4d344d/README.md).
- GitHub, read on 1 November 2026 and again on 17 November 2026: [roles in an organization](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization), [base permissions](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/setting-base-permissions-for-an-organization), [installing a GitHub App](https://docs.github.com/en/apps/using-github-apps/installing-a-github-app-from-a-third-party), [protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), [rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets), [code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners), [repository collaborators](https://docs.github.com/en/rest/collaborators/collaborators) and [draft pull requests by plan](https://docs.github.com/en/rest/pulls/pulls).
