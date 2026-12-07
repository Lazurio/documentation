---
title: "Verze aplikace: DEV, STAGING a PROD"
description: "Co znamená rámeček se štítkem DEV nebo STAGING, čím se liší od Aplikace vaší Organizace a s jakými daty která verze pracuje."
stableId: lazurio-doc-guide-app-versions
locale: cs
summary: "Co znamená rámeček se štítkem DEV nebo STAGING, čím se liší od Aplikace vaší Organizace a s jakými daty která verze pracuje."
updatedAt: "2026-12-07"
reviewedAt: "2026-12-07"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-decision-0249-app-versions
  - lazurio-decision-0248-frame
  - lazurio-platform-version-frame
audience:
  - builder
  - decision-maker
  - agent
---

**Rámeček se štítkem DEV nebo STAGING říká, že nemáte před sebou Aplikaci,
kterou používá vaše Organizace, ale verzi modulu z Prostředí.** Slouží těm,
kdo modul staví, a jejich agentům, aby si změnu vyzkoušeli dřív, než ji
dostanou ostatní.

## Tři verze jedné aplikace

- **PROD – Aplikace vaší Organizace, bez rámečku.** Běží na její vlastní
  adrese a patří Organizaci, ne žádnému Prostředí. Otevírají ji lidé, kterým
  Admin Organizace dal přístup, svým účtem Lazurio a bez Prostředí.
- **STAGING – plný modrý rámeček.** Běží ve vašem Prostředí. Je to poslední
  schválená podoba modulu a patří tomu Prostředí, ve kterém běží. Otevře ji
  dlaždice modulu v Aplikacích. Když už modul má Aplikaci, do které máte
  přístup, dlaždice otevře Aplikaci a STAGING najdete v nabídce dlaždice jako
  „Verze z tohoto Pracovního Prostředí“.
- **DEV – čárkovaný modrý rámeček.** Rozpracovaná změna jednoho agenta, která
  ještě není schválená. V Prostředí na serveru se otevře jen v prohlížeči
  Prostředí, do kterého se díváte přes pohled, který vám pošle agent. Když
  Lazurio běží na vašem počítači, otevře se v jeho prohlížeči.

Otazník ve štítku otevře krátké vysvětlení přímo v Lazuriu a z jeho
posledního kroku pokračujete sem.

## S jakými daty která verze pracuje

To je pro každodenní práci nejdůležitější rozdíl.

- **PROD** pracuje s ostrými daty. Co v ní uložíte, vidí všichni, kdo
  Aplikaci používají.
- **STAGING a DEV v Prostředí** pracují dnes se skutečnými daty modulu,
  stejně jako dosud. Co v nich změníte, je skutečná změna. U modulů, kde
  změny dat čekají na publikaci, se projeví až po ní.
- **Zkušební kopie dat se teprve staví** (prosinec 2026). Až ukládání ostrých
  dat převezme Aplikace modulu, dostane STAGING ve vašem Prostředí vlastní
  kopii dat. Co v ní zkusíte, do ostrých dat nepřejde a kolegové to
  neuvidí. Do ostrých dat se změna dostane jen přes Aplikaci.

## Kdy rámeček uvidíte

- **Štítek STAGING** má smysl jen tam, kde se dvě verze dají splést.
  Rozhodnuto je, že se ukáže až u modulu, jehož Aplikace už ukládá ostrá
  data, a jen nad ověřenou zkušební kopií. Modul, který vznikl nedávno a
  Aplikaci zatím nemá, ho mít nebude. **Tato změna se teprve staví;** do té
  doby vidí štítek STAGING každá aplikace modulu otevřená v Prostředí.
- **Štítek DEV** vidíte vždy, když agent ukazuje rozpracovanou změnu.
- **Osobní modul** nemá PROD. Běží jen ve vašem Osobním Prostředí.

## Červený a modrý rámeček podle Prostředí

Rámeček také říká, čí Prostředí máte otevřené, a to i bez štítku verze:

- **Červený** rámeček se jménem: díváte se do Prostředí jiného člověka.
- **Modrý** rámeček se jménem: díváte se do sdíleného Prostředí, třeba do
  Týmového Prostředí.
- **Bez rámečku:** jste ve svém vlastním Prostředí.

Související: [Moduly](/cs/guide/modules/).
