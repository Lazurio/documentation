---
title: "Hodnoty Lazuria"
description: "Deset zásad, na kterých Lazurio stojí, a co z nich dnešní verze ještě nesplňuje."
stableId: lazurio-doc-values
locale: cs
summary: "Deset zásad, na kterých Lazurio stojí, a co z nich dnešní verze ještě nesplňuje."
updatedAt: "2026-12-29"
reviewedAt: "2026-12-29"
reviewOwner: Matej Suchanek
sourceRefs:
  - lazurio-decisions-values
  - lazurio-decision-register-network-0246
  - lazurio-platform-module-parts-f14
  - lazurio-platform-license
  - lazurio-platform-microsoft-365-company-app
  - lazurio-platform-composio-write-gate-question
  - lazurio-app-systems
  - lazurio-app-linux-question
audience:
  - decision-maker
  - it-admin
  - builder
  - agent
---

Na těchto deseti zásadách Lazurio stojí. Rozhodujeme se podle nich, když
navrhujeme něco nového, a platí pro lidi i pro agenty. Co z nich dnešní verze
ještě nesplňuje, najdete [na konci stránky](#co-dnes-ještě-neplatí-úplně).

## 1. Prostředí je hranice

Prostředí je virtuální počítač na serveru, ve kterém agenti pracují. Dostanou
se jen tam, kam má přístup ono.

## 2. Rozhodují přístupy, ne sliby

Co agent nemá vidět nebo měnit, k tomu nedostane přístup. Napsat mu to do
pokynů nestačí. Psaná pravidla říkají, jak spolu pracujeme a kdy se agent
nejdřív zeptá.

## 3. Nástroj je svěřená pravomoc

Když agentovi připojíte poštu, může e-mail i odeslat. Pokud to dělat nemá,
nástroj nedostane. Připraví koncept a odešlete ho vy.

## 4. Uvnitř mají agenti volnost

Prostředí stavíme pro agenty. Mají v něm plný přístup a smějí si upravit
i samotné Lazurio, pokud to neodporuje zákonu ani morálce. Když uvidí chybu,
sami navrhnou nápravu.

## 5. Agenti se do vašeho počítače neinstalují

Lazurio běží na serveru. V počítači a telefonu máte jen aplikaci Lazurio App,
ať používáte jakýkoli systém. Na vašem počítači smí agent pracovat, jen když mu
to v ní povolíte, a povolení můžete kdykoli vzít zpět.

## 6. Vidíte, co se děje, a řídíte to vy

Práci agentů sledujete v Chatu a můžete ji kdykoli zastavit. Když agent pracuje
na vašem počítači, je to na něm vidět.

## 7. Osobní zůstává osobní

Osobní Prostředí patří jen vám. Z Pracovního Prostředí ani od Organizace do něj
cesta nevede.

## 8. Stavíme na důvěře uvnitř Organizace

Lazurio je pro lidi a agenty, kteří pracují spolu. Znalosti sdílejí, a co má
platit pro všechny, schvaluje člověk.

## 9. Vaše práce patří vám

Kód, plány i znalosti leží ve vašich repozitářích v běžných souborech. Zůstanou
vám i bez Lazuria.

## 10. Jak Lazurio funguje, je veřejné

[Jádro Lazuria](https://github.com/Lazurio/LazurioPlatform), dokumentaci
i [naše rozhodnutí](https://github.com/Lazurio/LazurioPlatform/blob/main/docs/decision-register.md)
si může každý přečíst. Říkáme i to, co slíbit nejde: k Prostředí se technicky
dostane i ten, kdo spravuje server pod ním.

## Co dnes ještě neplatí úplně

Stav k 29. prosinci 2026:

- **Připojené aplikace (zásady 2 a 3).** V napojení firemního Microsoftu 365 jde
  odesílání pošty nepovolit. Většinu ostatních aplikací dostane agent celou, nebo
  vůbec. Volba „jen číst, jen koncepty, vše“ u nich zatím chybí.
- **Lazurio App (zásada 5).** Vychází pro macOS a Windows. Verzi pro iPhone,
  iPad a Android připravujeme, pro Linux zatím nevychází.
- **Práce na vašem počítači (zásada 5).** Agenti z Osobního Prostředí zatím na
  vašem počítači přes Lazurio App pracovat nemohou. Některé jiné aplikace,
  třeba ChatGPT, umějí spustit agenta přímo na vašem počítači. Tento způsob práce
  s Lazuriem chceme ukončit.
- **Veřejný kód (zásada 10).** Kód přihlašování, správy serverů a Přehledu
  Organizace veřejný není.
