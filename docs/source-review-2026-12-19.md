# Source verification — 19 December 2026, issue #97

178 of the 196 evidence sources had expired by 19 December 2026, and
`validate:content` failed on every branch. Each of them was opened again on
19 December 2026 and compared with the claims of every page that cites it, in
both locales. No source was renewed without that comparison.

## Releases checked against

- LazurioPlatform main at `53648f1c277e` (09:28 UTC on 19 December 2026).
- The older Lazurio root repository (HumanAndMachines/Lazurio) main at
  `15d61b991f11` (13 December 2026), still its head on 19 December 2026.
- The other repositories at their main of 19 December 2026, and the external
  pages of providers (Composio, Google, Microsoft, Wispr and others) as they
  were served on 19 December 2026.

## Result

| Verdict | Sources |
| --- | --- |
| The source still supports the pages as written | 152 |
| The source changed and a page had to follow it | 22 |
| Not verifiable as current, renewed as a historical pin or re-dated | 4 |
| Unreachable | 0 |

Every one of the 178 sources is renewed on 2026-12-19 until 2027-01-19. 73
sources whose repository moved on are re-pinned to the commit they were checked
against, and 58 titles say so ("main of 19 December 2026", or the release the
claim belongs to). The links inside the page bodies keep their earlier pins:
the pins show the text the page was written from, and the source map carries
the current one.

## Changed sources and the page fixes

Each row names the source, what changed and what the pages now say. Both
locales changed in every case.

| Source | What changed | Pages |
| --- | --- | --- |
| `lazurio-organization-install` | The cited section moved (L157–L305); the canonical root is `<login>_GEN4` or `<login>_GEN3` | GitHub baseline |
| `lazurio-microsoft-365-for-it`, `lazurio-microsoft-365-company-app`, `lazurio-platform-microsoft-365-company-app` | Optional `send_mail` (sends only a draft already in the mailbox) and `write_sites`; Teams read-only since 10 December 2026 | Microsoft 365, Environment app connections |
| `lazurio-decision-register-access-0245-0247`, `lazurio-onboarding-decision-register`, `lazurio-decision-0234-role-names` | The transitional rule that let an active Owner act as Admin ended on 18 November 2026; only an appointed Admin acts. 0249 maps Module roles to application roles (decided, not yet deployed) | GitHub baseline, Ask the Admin, Glossary, Who works with you |
| `lazurio-platform-folder-roles` | Application roles are available with `@lazurio/module-kit` 0.3.0 and newer | GitHub baseline |
| `lazurio-platform-stack-profiles` | The module database connection is the module databases contract (#818, version 2 of 9 December 2026) | Architecture |
| `lazurio-platform-folder-admin-request`, `lazurio-decision-0230-request` | The AI source is no longer a request kind; the example is gone | Ask the Admin |
| `lazurio-decision-register-admin-ai` | 0229 amended on 16 December 2026 to direct provider sign-in, the Admin permits providers; not yet deployed | AI source |
| `lazurio-decision-register-gen4` | 0209 amended on 16 December 2026: services move to a separate container host beside the application host, migration pending | Servers |
| `lazurio-platform-launchpad-texts-pairing` | The computer step reads "Add the project" | Phone and computer |
| `lazurio-platform-launchpad-texts` | Files shows Documents and Downloads | Find your way |
| `lazurio-platform-folder-manual` | The Microsoft 365 company app can send mail when the Organization turns sending on | Environment app connections |
| `lazurio-platform-readme-release` | The sentence about the legacy Resident on hosted Machines was removed | IT administrators |
| `lazurio-github-app-broker` | Release 0.17.0: a Workspace may opt into `checks_read` | GitHub baseline |
| `lazurio-github-app-public-issues` | The addendum of 10 December 2026 to issue #23: an App without any Issues permission opened issues too | Provider notes |
| `composio-token-custody` | Deployments listed are Composio Cloud, BYOC and customer-managed keys; "private VPC" and "self-hosted" are gone | Environment app connections |
| `google-workspace-mcp-servers` | Nine generally available Google Workspace MCP servers; Classroom and Universal Search in Developer Preview | Provider notes |
| `wispr-context-privacy` | Mac and Windows only; screenshots need a separate screen-capture option, off by default | Recommended apps |

## Sources left for the reviewer

These four could not be confirmed as current. They are renewed so the build
passes, and each is named here for a decision.

- `lazurio-collaboration-model`, `lazurio-architecture`, `lazurio-readme`
  point at revision `3c5bda5` of the older Lazurio root repository. The pages
  cite them for history, and at that revision they say what the pages say. The
  current main of that repository has moved on: it no longer defines a
  "Draft", it ended the hosted Buddy on a dedicated VPS and the Resident
  distribution, and the generated non-Git root is no longer a target (0164).
  The pin stays at `3c5bda5` and the titles now say "at the historical
  revision 3c5bda5 of the older Lazurio root repository". If the reviewer
  prefers, these citations can be replaced by LazurioPlatform sources in a
  later change.
- `lazurio-platform-release-v0-1-8-rc-35` was cited as the first release with
  Settings → Tools. Its notes do not say that; the features appear earlier, in
  v0.1.8-rc.1 (SSH key and `gh` on a Team Environment) and rc.27. The page now
  names those releases, and the source stays as the release in which all of
  them are present.

## Notes outside the pages

- The AI source page still describes the Organization's AI pool as what runs
  today, because amended 0229 is not deployed. The page now says where it is
  heading. When 0229 is deployed, the page needs a rewrite.
- The `admin-request` skill on LazurioPlatform main still lets a verified
  active Owner act as Admin, which 0245 ended on 18 November 2026. The pages
  follow 0245. The divergence is filed as Lazurio/LazurioPlatform#1668.

## Checks

`bun run check` passes on the branch: `validate:content` (82 documents and 196
evidence sources), links, public-safety scan and 109 tests.

This record verifies public sources. It is not a provider verification, a
security review or a publication approval.
