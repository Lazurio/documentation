---
title: "Verze aplikace: DEV, STAGING a PROD"
description: "Kterou verzi otevřít pro běžnou práci, jak poznat STAGING a DEV a kdy můžete změnit skutečná data."
stableId: lazurio-doc-guide-app-versions
locale: cs
summary: "Kterou verzi otevřít pro běžnou práci, jak poznat STAGING a DEV a kdy můžete změnit skutečná data."
updatedAt: "2026-12-17"
reviewedAt: "2026-12-17"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-decision-0249-app-versions
  - lazurio-decision-0248-frame
  - lazurio-platform-version-frame
  - lazurio-platform-version-toolbar
  - lazurio-platform-version-guide
  - lazurio-platform-apps-tile
  - lazurio-platform-module-page
  - lazurio-platform-module-data-mounts
  - lazurio-platform-preview-data
  - lazurio-module-kit-data-writer
  - lazurio-platform-module-save
audience:
  - builder
  - decision-maker
  - agent
---

**Pro běžnou práci otevřete PROD, pokud ji máte k dispozici.** Když v ní
něco uložíte, měníte skutečná data. **I ve STAGING a DEV můžete změnit
skutečná data.** Chcete si něco jen vyzkoušet? Než změnu uložíte,
ověřte si u člověka, který vám náhled poslal, že používáte zkušební data.

## Jak poznám, kde jsem?

Štítek hledejte u horního okraje aplikace. V panelu i v samostatném okně
prohlížeče Prostředí může být také vedle adresy.

- **STAGING** má plný rámeček. Můžete si tu vyzkoušet změny v aplikaci.
- **DEV** má přerušovaný rámeček. Agent na změně ještě pracuje a některé
  části aplikace nemusí fungovat.
- **PROD** nemá rámeček. Bez rámečku ale může být i jiná verze. Když
  aplikace nemá PROD, rámeček STAGING se nezobrazuje.

Třeba když v náhledu změníte termín zakázky, může se nový termín ukázat
i kolegům. Pokud si nejste jistí, kde změnu uložit, vraťte se do **Apps**.
Máte-li přístup k PROD, otevře ji dlaždice aplikace. Jinak si u správce
aplikace ověřte, kterou verzi máte používat.

## Co otevře otazník u verze?

V liště prohlížeče Prostředí otevře **?** tuto stránku v nové záložce.
Přímo v aplikaci se nejdřív zobrazí krátké vysvětlení, pokud je tam
průvodce k dispozici. V posledním kroku najdete odkaz **Dokumentace**.
Bez průvodce se rovnou otevře tato stránka.

## Co znamená barva rámečku?

Červený rámeček se jménem člověka označuje jeho Prostředí. Modrý rámeček
s názvem Týmového Prostředí uvidíte, když ho sdílíte s kolegy. Barva sama
o sobě vám neřekne, kam se změny uloží.

## Když aplikaci stavíte

PROD je vydaná aplikace vaší Organizace. STAGING běží v konkrétním Prostředí
z hlavní větve modulu. Pokud dlaždice otevírá PROD a verze z Prostředí je
dostupná, najdete ji v nabídce dlaždice. V Pracovním Prostředí se volba
jmenuje **Verze z tohoto Pracovního Prostředí**.

DEV je náhled rozpracované změny. V Prostředí na serveru vám ho agent ukáže
v prohlížeči Prostředí. Na vašem počítači ho otevře v místním prohlížeči.
Před zkoušením zápisu ověřte, ke kterým datům je náhled připojený.

Více o tom, jak aplikace vzniká, najdete na stránce [Moduly](/cs/guide/modules/).
