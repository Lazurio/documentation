---
title: "Lekce 9: Když něco nefunguje"
description: "Kam se obrátit, když se něco zastaví, jak popsat problém a co nikdy neposílat."
stableId: lazurio-doc-guide-course-when-stuck
locale: cs
summary: "Kam se obrátit, když se něco zastaví, jak popsat problém a co nikdy neposílat."
updatedAt: "2026-12-20"
reviewedAt: "2026-11-01"
reviewOwner: Anna Blazickova
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-desktop-access
  - lazurio-desktop-sign-in
  - lazurio-platform-launchpad-texts-pairing
  - lazurio-github-identity
  - lazurio-recovery-report
  - lazurio-service-entry
  - lazurio-platform-launchpad-texts
  - lazurio-platform-folder-manual
  - lazurio-onboarding-decision-register
audience:
  - decision-maker
  - builder
  - agent
---

**Co se naučíte:** kam se obrátit, když se něco zastaví, a jak popsat
problém, aby vám někdo mohl pomoct.

| Co se děje | Co udělat |
| --- | --- |
| Lazurio App se k Prostředí nepřipojí | Zkontrolujte účet v aplikaci. Pokud se v prohlížeči otevřelo přihlášení do sítě, dokončete ho tam. Požádejte Admina, aby ověřil [schválení připojení Lazurio App](/cs/guide/device-approval/) a váš přístup do Prostředí. |
| Adresa se ve vlastním prohlížeči neotevře | Na daném zařízení zkontrolujte [Tailscale a vybranou síť](/cs/guide/tailscale/), i když Lazurio App funguje. Pokud se stránka otevře, ale odmítne vás, ověřte účet a zeptejte se Admina na oprávnění ke vstupu. |
| Párování telefonu s ChatGPT se nedaří | Otevřete Prostředí v [prohlížeči telefonu](/cs/guide/phone-and-computer/#telefon). Restart Codexu ukončí běžící chaty v Codexu. |
| Ztratíte zařízení | [Hned to řekněte Adminovi](/cs/guide/device-approval/#když-zařízení-ztratíte). Pokud jste telefon spárovali s ChatGPT, zrušte i toto párování. |
| Krok v Začínáme se zastavil | Přečtěte si, co krok říká. Když je připojené AI, otevře **Vyřešit v Chatu** nové vlákno s připraveným zadáním; přečtěte si ho a odešlete. Když krok říká, že Organizaci připravuje Admin Organizace, obraťte se na Admina Organizace. |
| Aplikace modulu se neotevře | Proč, říká přehled modulu v Aplikacích. Požádejte agenta v Chatu, ať se na to podívá. |
| Agent jako by se zasekl | Nejdřív zkontrolujte, jestli nečeká na vaši odpověď na otázku. Pak se ho zeptejte, co už ověřil, na co čeká a co mu chybí. |
| Lazurio hlásí vlastní závadu | Otevřete Nastavení → **Obnova**. Když kontrola selže, můžete získat zadání pro opravného agenta. Případný návrh hlášení před sdílením zkontrolujte. |

Pokud může agent závadu bezpečně nahlásit a má k tomu oprávnění, zapíše
ji na GitHub jako issue a dá vám odkaz. Když hlášení nemůže odeslat, požádejte
ho o popis, který můžete předat [Adminovi Organizace](/cs/guide/ask-the-admin/).

Problém popište třemi věcmi: o co se pokoušíte, co se stalo a co vidíte,
případně se screenshotem. Nejdřív z popisu odstraňte hesla, tokeny, kódy
a data jiných lidí a nikdy je neposílejte do chatu. Když nevíte, co se
děje, neklikejte dál naslepo.

## Po servisním zásahu

Ověřte si u Admina Organizace, co se změnilo a zda zásah skončil.
Zkontrolujte výsledek původního úkolu, aniž byste ho odeslali nebo zveřejnili.
V Pracovním Prostředí zkontrolujte připojený účet v části
[Nastavení → Nástroje](/cs/environment-app-connections/). V Týmovém Prostředí
neodpojujte sdílené účty ani nepřipojujte vlastní účet GitHubu.
Pokud vidíte neznámý účet nebo nečekanou výzvu k přihlášení,
přerušte práci a ověřte důvod s Adminem.

## Váš úkol

1. Otevřete Nastavení → **Obnova** a přečtěte si, jestli je Lazurio v tomto
   Prostředí v pořádku. Nic nespouštějte.
2. Ve vlákně svého prvního úkolu pošlete:

   ```text
   Shrň, co už máš ověřené, na co právě čekáš a co ti chybí.
   ```

**Hotovo poznáte takto:** pro každou situaci z tabulky víte, kam se obrátit,
a máte shrnutí stavu svého prvního úkolu.

Tím kurz končí. Pokračujte odkazy v části [Po kurzu](/cs/guide/course/#po-kurzu).
