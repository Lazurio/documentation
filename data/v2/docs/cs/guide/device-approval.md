---
title: "Schválení zařízení"
description: "Proč zaregistrované zařízení nemusí hned dosáhnout na vaše Prostředí, kdo o přístupu rozhoduje a co dělat, když zařízení ztratíte."
stableId: lazurio-doc-guide-device-approval
locale: cs
summary: "Proč zaregistrované zařízení nemusí hned dosáhnout na vaše Prostředí, kdo o přístupu rozhoduje a co dělat, když zařízení ztratíte."
updatedAt: "2026-12-20"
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

V cílovém modelu Lazuria pouští Organizace, která vstupuje do svých Prostředí
přes tailnet, dovnitř jen zařízení schválená jejím Adminem Organizace
([rozhodnutí 0245](https://github.com/Lazurio/LazurioPlatform/blob/25c72bcf6428cdb321d26b8b8d792a526c97c20b/docs/decision-register.md#0245--who-is-who-in-an-organization-its-deployment-repo-holds-the-boundaries-of-trust-and-lazurio-auth-holds-their-use)).
Rozhodnutí platí jako cíl, ale přechod na něj zatím není dokončený. **Jak
zařízení dnes získá přístup, se může mezi tailnety lišit**, jak píše
i [Připojení přes Tailscale](/cs/guide/tailscale/). Jak je to u vás, řekne
Admin Organizace nebo pravidla vaší Organizace.

## Co uděláte vy

Postup najdete v návodu [Přidání nového zařízení do
tailnetu](/cs/guide/tailscale-add-device/): instalace Tailscale, přihlášení
Lazurio účtem, jak poznáte, že zařízení čeká nebo je schválené,
a [co poslat Adminovi Organizace](/cs/guide/tailscale-add-device/#co-se-stane-potom).
Samotná registrace přístup nezaručuje; když se adresa Prostředí pořád
neotevře, požádejte Admina Organizace podle tohoto návodu.

Pokud na jednom počítači používáte [Lazurio App](/cs/guide/phone-and-computer/) i Tailscale, každá aplikace se v síti registruje jako samostatné zařízení. Řekněte Adminovi, které připojení potřebujete schválit. Schválení jednoho neplatí pro druhé a nedává vašemu účtu oprávnění ke vstupu do Prostředí.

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
