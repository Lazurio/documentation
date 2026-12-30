---
title: "Jak otevřít Lazurio na telefonu a počítači"
description: "Otevřete Prostředí v prohlížeči telefonu, nainstalujte Lazurio App na počítači, zjistěte, kde běží vaše úloha, nebo kdy můžete spárovat Codex s ChatGPT."
stableId: lazurio-doc-guide-phone-and-computer
locale: cs
summary: "Otevřete Prostředí v prohlížeči telefonu, nainstalujte Lazurio App na počítači, zjistěte, kde běží vaše úloha, nebo kdy můžete spárovat Codex s ChatGPT."
updatedAt: "2026-12-30"
reviewedAt: "2026-11-05"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-desktop-access
  - lazurio-desktop-release
  - lazurio-desktop-sign-in
  - lazurio-client-access
  - lazurio-decision-register-admin-ai
  - lazurio-platform-launchpad-texts-pairing
  - lazurio-environment-0266
audience:
  - builder
  - decision-maker
  - it-admin
  - agent
---

Na telefonu nebo počítači otevřete v prohlížeči adresu Prostředí. Přihlaste se účtem, který do něj má přístup. Lazurio běží v Prostředí na serveru s Linuxem.

K 29. prosinci 2026 má [Lazurio App 0.1.15](https://github.com/Lazurio/lazurio-app/releases/tag/v0.1.15) stabilní instalátory pro Windows a macOS. Na Androidu, iOS a Linuxu použijte prohlížeč. Podpora těchto systémů v aplikaci a připojení ze všech druhů Prostředí se připravují.

## Kde úloha běží a jestli můžete zavřít notebook

Úloha, kterou zadáte v Chatu, běží v Prostředí na serveru, ne na vašem počítači ani telefonu. Můžete zavřít prohlížeč, sklapnout notebook nebo zamknout telefon a agent pracuje dál. Výsledek uvidíte, až stejné Prostředí znovu otevřete. Když se vás agent na něco zeptá, otázka počká ve vlákně na vaši odpověď.

| Jak pracujete | Kde agent běží | Když zavřete notebook |
| --- | --- | --- |
| Chat v prohlížeči nebo v Lazurio App | V Prostředí | Úloha běží dál. |
| ChatGPT Desktop s Prostředím jako vzdáleným projektem | V Prostředí | Lazurio to neověřilo. Nenechte počítač usnout, dokud úloha neskončí, nebo ji zadejte v Chatu. |
| Agent na vašem počítači, který v Prostředí pracuje přes SSH | Na vašem počítači | Úloha závisí na vašem počítači. Nenechte ho usnout, nebo úlohu zadejte v Chatu. |

Poslední způsob Lazurio ukončuje. Aby Mac neusnul, můžete použít Amphetamine z [doporučených aplikací](/cs/guide/recommended-apps/).

## Lazurio App na počítači

1. Stáhněte si stabilní verzi pro [Windows](https://github.com/Lazurio/lazurio-app/releases/latest/download/Lazurio-App-Setup.exe), [Mac s čipem Apple](https://github.com/Lazurio/lazurio-app/releases/latest/download/Lazurio-App-arm64.dmg) nebo [Mac s procesorem Intel](https://github.com/Lazurio/lazurio-app/releases/latest/download/Lazurio-App-x64.dmg). Ve Windows spusťte instalátor. Na Macu otevřete stažený obraz disku a přetáhněte Lazurio App do složky Aplikace.
2. Otevřete Lazurio App a zvolte **Přihlásit se**. Použijte svůj účet Lazuria. Pokud se v prohlížeči otevře přihlášení do sítě, dokončete ho tam. Vraťte se do aplikace a vyberte své Prostředí.
3. Pokud připojení čeká na [schválení zařízení](/cs/guide/device-approval/), řekněte Adminovi Organizace, že se připojujete přes Lazurio App. Aplikace má vlastní připojení do soukromé sítě. Pro práci v ní nemusíte zvlášť instalovat Tailscale.

<figure class="lz-diagram">
  <img src="/guide-assets/desktop-entry-cs.png" alt="Ilustrační maketa. Ve Windows spusťte Lazurio-App-Setup.exe, na Macu přetáhněte Lazurio App do složky Aplikace. Zvolte Přihlásit se, dokončete přihlášení v prohlížeči a v aplikaci vyberte své Prostředí." width="1040" height="1112" loading="lazy" />
</figure>

Aktualizace označená **Lazurio App** se týká aplikace na počítači. Před restartem si uložte práci. Ve Windows zůstaňte na kanálu **Stabilní**, jak popisují [poznámky k vydání 0.1.15](https://github.com/Lazurio/lazurio-app/releases/tag/v0.1.15).

## Ve vlastním prohlížeči

Připojení Lazurio App funguje jen uvnitř aplikace. Pro běžný prohlížeč [připojte zařízení přes Tailscale](/cs/guide/tailscale-add-device/) a potom [se přihlaste do Prostředí](/cs/guide/course/first-sign-in/). K otevření Chatu nepotřebujete rozšíření prohlížeče ani párovací kód.

Párování samostatné aplikace T3 Code s Prostředím je jiný postup. K 20. prosinci 2026 není pro počítač ani telefon ověřené. Samotné připojení k síti ani párovací kód nedávají oprávnění ke vstupu do Prostředí.

## Telefon

Chcete zkontrolovat úkol, který jste začali na počítači? V prohlížeči telefonu otevřete stejné Prostředí. Párovací kód pro ChatGPT k tomu nepotřebujete.

1. Na novém telefonu nastavte Tailscale podle návodu pro [iPhone](/cs/guide/tailscale-add-device/#iphone-a-ipad) nebo [Android](/cs/guide/tailscale-add-device/#android). Pokud už máte telefon nastavený, zapněte Tailscale a vyberte síť své Organizace.
2. V prohlížeči otevřete adresu Prostředí, ve kterém jste práci začali. [Přihlaste se](/cs/guide/course/first-sign-in/) účtem, který do něj má přístup.
3. Než budete pokračovat, zkontrolujte poslední zprávu ve vlákně. Pokud vlákno nemůžete najít, ověřte, ve kterém Prostředí a pod jakým účtem jste přihlášení.

**Adresa se neotevře?** Připojení přes Lazurio App na počítači funguje jen v této aplikaci. V pravidlech Organizace nebo u jejího Admina si ověřte, zda telefon potřebuje [schválení zařízení](/cs/guide/device-approval/).

### Kdy jde párování

Experimentální párování v ChatGPT je volitelné. Umožňuje ovládat chaty Codexu z aplikace ChatGPT v telefonu. Nepřipojí prohlížeč k soukromé síti ani nespáruje aplikaci T3 Code.

I když se v **Nastavení → Připojení → Telefon** objeví tlačítko **Spárovat telefon**, spojení se nemusí podařit dokončit.

Pokud párování chcete vyzkoušet, nejdřív otevřete Prostředí na zařízení, ze kterého už máte přístup. V telefonu musíte být v aplikaci ChatGPT přihlášeni stejným účtem jako Codex v Prostředí (ChatGPT Plus nebo vyšší). Lazurio nabídne párování jen tam, kde rozpozná funkci vzdáleného ovládání. V Týmovém Prostředí ani tam, kde přístup ke Codexu zajišťuje Organizace ([Jak se přihlásit k AI](/cs/guide/ai-source/)), tuto možnost nemáte.

1. V Prostředí zvolte **Spárovat telefon**.
2. V aplikaci ChatGPT v telefonu otevřete **Codex → Přidat počítač** a naskenujte zobrazený QR kód.
3. Počkejte na stav **Telefon je spárovaný**. Samotné zobrazení kódu párování nepotvrzuje.

Pokud tlačítko chybí, aplikace skenování nenabízí nebo se spojení nepotvrdí, pokračujte v prohlížeči telefonu podle návodu výše. **Restartovat Codex** ukončí běžící chaty v Codexu.

Spárovaný telefon najdete v seznamu **Spárované telefony**. Pokud ho ztratíte, zvolte u něj **Odebrat přístup** a u zařízení schváleného do sítě Organizace postupujte také podle [návodu pro ztracené zařízení](/cs/guide/device-approval/#když-zařízení-ztratíte).

## Počítač

### ChatGPT Desktop

Když přidáte Prostředí jako vzdálený projekt, agent běží v Prostředí. Lazurio na svůj počítač neinstalujete.

Když **Nastavení → Připojení → Počítač** nabízí **Připojit počítač**, dá vám
stránka prompt: zkopírujte ho, otevřete ChatGPT Desktop, vložte ho agentovi
a přidejte projekt. Když to stránka nenabízí, pracujte ve
webovém rozhraní v prohlížeči.

**SSH ze zařízení** na téže stránce je pokročilá možnost. Nabízí se jen tam,
kde je SSH do Prostředí povolené.

Počítač, který se takto připojuje, potřebuje ještě Tailscale a přístup, který
vaše Organizace vyžaduje; viz [Přidání nového zařízení do
tailnetu](/cs/guide/tailscale-add-device/) a [Schválení
zařízení](/cs/guide/device-approval/).
