# Source verification — 30 December 2026, Environment vault

`lazurio-platform-vault` was due for review on 2 January 2027. Data access
and security (`lazurio-doc-data-access-security`), the only document that
cites it, was compared in both locales with current F53 and F54 and the
latest stable release. This reviews the vault section, not all other facts
on the page.

## Revisions checked

- Current public decisions: LazurioPlatform main at
  [`34fb833a1bdadc5dcb5358000172ab03511f6d8c`](https://github.com/Lazurio/LazurioPlatform/blob/34fb833a1bdadc5dcb5358000172ab03511f6d8c/docs/decisions.md).
- Latest stable at review time:
  [v0.1.42](https://github.com/Lazurio/LazurioPlatform/releases/tag/v0.1.42),
  published on 29 December 2026, commit
  `e1e22f055f69afd6632f356f24038ebe0baf948a`.
- Earlier pin: v0.1.34. Since then F53 gained the addendum dated 3 December
  (decided on 5 December) on ending a personal 0197 pilot, and the addendum
  of 5 December on Bitwarden client headers and refusal messages.

The complete F53 and F54 sections are identical between the reviewed main
and stable release. The stable files implementing connection, secret
requests, refusal classification and the vault page also have the same Git
blobs as main. The release's behavior is the basis of the page changes.

## Claims checked in both locales

| Page claim | Current evidence and result |
| --- | --- |
| Open Apps → Vault / Apps → Trezor where available | F53 addenda of 18 October, stable [vault-page-view.ts](https://github.com/Lazurio/LazurioPlatform/blob/e1e22f055f69afd6632f356f24038ebe0baf948a/src/launchpad/vault-page-view.ts): the page follows the vault core's state. Correct the Czech navigation from “Aplikace” to “Apps”. Availability remains conditional. |
| An Organization's Environment uses its configured Lazurio Vaultwarden; a Personal Environment connects its own Bitwarden with a separate agents' account | F53 and its 16 October amendments, stable [host.ts](https://github.com/Lazurio/LazurioPlatform/blob/e1e22f055f69afd6632f356f24038ebe0baf948a/src/vault/host.ts) and [connection.ts](https://github.com/Lazurio/LazurioPlatform/blob/e1e22f055f69afd6632f356f24038ebe0baf948a/src/vault/connection.ts). Add the distinction and the separate account in the person's own EU or US service; never offer the person's main account to agents. An unconverted pilot is described separately. |
| Enter a requested secret on its request page; the Environment saves it into its vault and the agent reads it there | F54, stable [requests.ts](https://github.com/Lazurio/LazurioPlatform/blob/e1e22f055f69afd6632f356f24038ebe0baf948a/src/vault/requests.ts), and [VaultRows.tsx](https://github.com/Lazurio/LazurioPlatform/blob/e1e22f055f69afd6632f356f24038ebe0baf948a/apps/web/src/screens/vault/VaultRows.tsx). Keep the instruction, clarify the destination, and state that a connected vault is needed and the old pilot cannot take requests. |
| Give agents only needed credentials; keep people’s vaults separate; keep secret values out of chat and Git | F53 point 8 and F54's agent guidance. Preserve the restriction. A separate account explains how to keep the person's main credentials separate; this is guidance, not a universal technical isolation guarantee. |
| A Personal Environment's old pilot switches only with the person's confirmation; items stay in the old vault, agents do not move them, and disconnect does not restore the pilot | F53 addendum of 3 December, stable connection.ts and host.ts. Add confirmation, the check of continued access to old items, manual transfer and the permanent end of this personal pilot. |
| Follow the actual connection refusal; a rejected client version is a Lazurio bug, not a bad account | F53 addendum of 5 December, stable [token-answer.ts](https://github.com/Lazurio/LazurioPlatform/blob/e1e22f055f69afd6632f356f24038ebe0baf948a/src/vault/token-answer.ts) and [messages.ts](https://github.com/Lazurio/LazurioPlatform/blob/e1e22f055f69afd6632f356f24038ebe0baf948a/src/launchpad/messages.ts). Add the distinction without promising that every real cloud connection succeeds. |
| Follow the page's instructions or ask the person who manages the Environment when the vault is unavailable | F53's page states in stable vault-page-view.ts distinguish missing configuration, connection and failures. Keep the fallback; a failure is not proof that no vault exists. |

## Renewal and limits

The source is re-pinned to the reviewed main commit and renewed on
2026-12-30 until 2027-01-30. Its title names the December addenda and the
stable release checked. Both vault sections now carry the same facts,
conditions and advice. Their `updatedAt` moves to 2026-12-30; the document's
`reviewedAt` stays unchanged because its other facts were not all reviewed
again.

The December client-header addendum still records a real Bitwarden cloud
connection as unverified. No real account was connected for this review.
Tests use the release's fake cloud, fake Vaultwarden and fake CLI: they
verify implementation paths, not the current provider service or a deployment.
No certification, SLA, security guarantee or customer promise is added.
This record is neither a security audit nor publication approval. Merging
this documentation requires separate authorization.

## Validation

On Linux with Bun 1.4.5:

- `bun run check`: passes, 84 documents and 205 evidence sources.
- `bun run build`: passes.
- `bun run test:browser`: 104 tests pass in desktop and mobile Chromium.
- Both changed pages render at 390 and 1280 px without horizontal overflow;
  the vault headings, dated release, navigation and new advice are present.
- On the exact stable commit, `bun test` for `vault-connection`, `vault-host`,
  `vault-requests`, `vault-page-view`, `launchpad-vault-connect`,
  `launchpad-vault-page` and `launchpad-apps-vault`: 108 tests pass. These
  include confirmation and permanence of the pilot transition, unchanged
  old items, request saving and refusal messages in both languages.

The deployed website was not changed or tested as a new release. These are
checks of the proposed documentation and the stable implementation it cites.
