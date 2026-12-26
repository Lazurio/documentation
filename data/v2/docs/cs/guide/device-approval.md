---
title: "Schválení zařízení v Lazurio App a Tailscale"
description: "Zjistěte, proč se Prostředí neotevře, které připojení potřebuje schválení a co oznámit Adminovi Organizace při ztrátě zařízení."
stableId: lazurio-doc-guide-device-approval
locale: cs
summary: "Zjistěte, proč se Prostředí neotevře, které připojení potřebuje schválení a co oznámit Adminovi Organizace při ztrátě zařízení."
updatedAt: "2026-12-26"
reviewedAt: "2026-11-05"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-desktop-access
  - lazurio-client-access
  - lazurio-decision-register-access-0245-0247
  - lazurio-decision-register-admin-ai
  - lazurio-environment-access-model
audience:
  - builder
  - decision-maker
  - it-admin
  - agent
---

Otevře se vám Prostředí v Lazurio App, ale v prohlížeči ne? Začněte kontrolou připojení prohlížeče. I na stejném počítači se [Lazurio App a Tailscale](/cs/guide/phone-and-computer/#ve-vlastním-prohlížeči) registrují jako dvě samostatná zařízení. Schválení jednoho připojení neplatí pro druhé.

## Co uděláte vy

1. **Zkontrolujte síť.** Pro přístup z prohlížeče [zapněte Tailscale a vyberte síť své Organizace](/cs/guide/tailscale/#zapněte-tailscale-a-vyberte-tailnet). Pokud v seznamu chybí, postupujte podle [návodu k připojení zařízení](/cs/guide/tailscale-add-device/).
2. **Ověřte, které připojení potřebuje schválení.** Pokud máte vybranou správnou síť a adresa se pořád neotevře, požádejte Admina Organizace o kontrolu tohoto připojení. Ze samotné chyby připojení nepoznáte, jestli zařízení čeká na schválení. Pokud Admin schválení potvrdí, [projděte další možné příčiny](/cs/guide/tailscale/#pořád-to-nejde).
3. **Zkontrolujte účet.** Pokud se přihlásíte, ale do Prostředí se nedostanete, požádejte Admina o ověření [přístupu k danému Prostředí](/cs/guide/course/first-sign-in/). Schválením zařízení váš účet nezíská další oprávnění.

**Příklad zprávy pro Admina**

> Na Macu se do Prostředí dostanu přes Lazurio App. Dnes v 9 hodin proběhla na stejném Macu registrace přes Tailscale. Mám vybranou naši síť, ale v prohlížeči se adresa neotevře. Můžete prosím zkontrolovat registraci přes Tailscale?

Napište cestou, podle které vás Admin pozná. Do zprávy doplňte [typ svého zařízení a čas registrace](/cs/guide/tailscale-add-device/#co-se-stane-potom).

V cílovém modelu Lazuria pouští Organizace, která vstupuje do svých Prostředí
přes tailnet, dovnitř jen zařízení schválená jejím Adminem Organizace
([rozhodnutí 0245](https://github.com/Lazurio/LazurioPlatform/blob/25c72bcf6428cdb321d26b8b8d792a526c97c20b/docs/decision-register.md#0245--who-is-who-in-an-organization-its-deployment-repo-holds-the-boundaries-of-trust-and-lazurio-auth-holds-their-use)).
Rozhodnutí platí jako cíl, ale přechod na něj zatím není dokončený. **Jak
zařízení dnes získá přístup, se může mezi tailnety lišit**, jak píše
i [Připojení přes Tailscale](/cs/guide/tailscale/). Jak je to u vás, řekne
Admin Organizace nebo pravidla vaší Organizace.

## Kdy zařízení v tailnetu nepotřebujete

- **Telefon úspěšně spárovaný přes aplikaci ChatGPT**, pokud vaše Prostředí experimentální párování
  nabízí ([Telefon a počítač](/cs/guide/phone-and-computer/)). Telefon tailnet
  nepotřebuje pro ovládání Codexu přes ChatGPT. Prohlížeč telefonu Tailscale potřebuje dál. Párovací kód ale vytvoříte uvnitř Prostředí, takže ho už
  musíte umět otevřít.

## Když zařízení ztratíte

Hned to řekněte Adminovi Organizace, ať zařízení odebere přístup. Pokud jste používali Lazurio App i Tailscale, upozorněte ho na obě připojení. Pokud jste ztracený
telefon spárovali přes ChatGPT, odeberte ho i v seznamu **Spárované telefony**
v Nastavení → Připojení. V cílovém modelu budete moct ztracené zařízení
odebrat i sami (rozhodnutí 0245). Dokud to Lazurio nenabízí, dělá to Admin
Organizace.

## Pro Admina Organizace

Jak zařízení dnes schválit, co předtím ověřit a jaký je cíl v Přehledu
Organizace, popisuje [Pro Admina
Organizace](/cs/guide/tailscale-add-device/#co-se-stane-potom). Schválení
zařízení pro Prostředí Organizace neotevírá nic v Osobním Prostředí člověka.
