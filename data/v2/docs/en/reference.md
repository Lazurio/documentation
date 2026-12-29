---
title: "Public references"
description: "Lazurio and Microsoft source links and how their review dates are tracked."
stableId: lazurio-doc-reference
locale: en
summary: "Lazurio and Microsoft source links and how their review dates are tracked."
updatedAt: "2026-12-29"
reviewedAt: "2026-10-04"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-platform-readme-release
  - lazurio-license
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-secret-custody
  - microsoft-copilot-architecture
  - microsoft-copilot-data-protection
  - microsoft-copilot-privacy
  - microsoft-copilot-requirements
  - microsoft-copilot-extensibility
  - lazurio-environment-0266
  - lazurio-environment-kinds-0207
audience:
  - it-admin
  - decision-maker
  - builder
  - agent
---

Lazurio links point to the specific repository revision used by this
documentation. Microsoft pages change over time; the source map records
when they were last checked. An editorial revision does not by itself update
that source review date.

See [security and control evidence](/en/public-evidence/) for the scope and limits of these sources.

## Lazurio source

- [Product overview](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/README.md)
- [License](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/LICENSE)
- [Architecture](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/ARCHITECTURE.md)
- [Environments, devices and agent access](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L2209-L2237)
- [Environment kinds](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L1018-L1047)
- [Publication and review](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L343-L349)
- [Integrations](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/integrations.md)
- [Environment vault identity](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L903-L909)

## Microsoft provider documentation

- [Microsoft Copilot overview](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview)
- [Data protection and auditing](https://learn.microsoft.com/en-us/copilot/plan/architecture-data-protection-auditing)
- [Data, privacy, and security](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy)
- [Requirements](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements)
- [Copilot plugins](https://learn.microsoft.com/en-us/plugins/overview)

## Review contract

The **Last updated** date under a page title shows when the content last changed.
The date of the last full factual review is recorded as `reviewedAt` in the
page's source metadata and the [content index](/content-index.json).

The source map records an owner, review date and expiry for each reference.
Expired evidence fails content validation. Trust-critical pages also require an
exact-commit review before production publication. Pablo AI is the persona,
an Organization's agent account, used for that review, not an independent
auditor or certification of a customer's deployment. The deploy script checks
for a clean main branch and an operator-supplied approved commit; matching that
commit to the exact-head review remains an explicit delivery step.
