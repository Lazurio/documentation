# Source verification — 30 December 2026, entry without a tailnet

One source expired on 29 December 2026 and stopped `validate:content` for every
branch: `lazurio-decision-register-entry-without-tailnet`. It was opened again
on 30 December 2026 and compared with the claims of every page in both locales
that cites it: Architecture and Tailscale.

## Release checked against

The decision register was read on LazurioPlatform main at `34fb833a1bda`
(02:54 UTC on 30 December 2026). Since the earlier pin `4c253f9`:

- decision 0243 is unchanged;
- decision 0204 still says that people enter the reference Organization's
  Environments only through its tailnet since 14 November 2026 and that no
  public-DNS entry runs; only a sentence about the time before is gone;
- decision 0246 still says, in "What runs today", that the retired mode runs
  nowhere and that the public entry of Personal Environments was removed on
  12 November 2026;
- decision 0213 is now only a pointer to 0243, 0246 and 0247 and no longer says
  itself that its mode runs nowhere. Decision 0246 carries that.

## Result

The pages say that both exceptions for entry without a tailnet have ended, on
14 and 12 November 2026, and that the standard way into an Environment is only
through the tailnet. The source still supports that as written, so no page text
changes. The source is re-pinned to main at `34fb833`, its title names where each
fact stands now, and it is renewed on 2026-12-30 until 2027-01-30. The links
inside the pages keep the earlier pin, which shows the text they were written
from.

This record verifies one public source. It is not a provider verification, a
security review or a publication approval.
