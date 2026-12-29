---
title: "Lekce 6: Připojené aplikace"
description: "Co je Integrace, kdo ji připojuje a co smějí agenti s vaší poštou nebo kalendářem."
stableId: lazurio-doc-guide-course-connected-apps
locale: cs
summary: "Co je Integrace, kdo ji připojuje a co smějí agenti s vaší poštou nebo kalendářem."
updatedAt: "2026-12-29"
reviewedAt: "2026-11-01"
reviewOwner: Anna Blazickova
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-onboarding-decision-register
  - lazurio-platform-folder-agent-rules
  - lazurio-platform-onboarding-decisions
  - lazurio-platform-launchpad-texts
  - lazurio-decision-0162
  - lazurio-platform-microsoft-365-company-app
  - lazurio-platform-message-approval-f14
  - lazurio-environment-0266
audience:
  - decision-maker
  - builder
  - agent
---

**Co se naučíte:** co je Integrace, kdo ji připojuje a co s ní agenti
smějí.

**Integrace** je aplikace nebo služba připojená k vašemu Prostředí, třeba
pošta, kalendář nebo chat. Najdete je v Aplikacích → **Napojení**, v záložkách
**Vše**, **Připojené** a **Vlastní**. Každá aplikace má právě jednu cestu:
nástroj z Nastavení → Nástroje (například `gh` pro GitHub), Executor
Prostředí, nebo Composio s vaším vlastním účtem tam, kde ho vaše Organizace
povolila.

**Aplikace připojujete vy.** Přihlášení je váš souhlas, takže agent
aplikaci nikdy nepřipojí sám; místo toho vám pošle odkaz na její kartu.

**Co agentům zpřístupníte.** Agenti a boti tohoto Prostředí obvykle získají
přístup k celé aplikaci v mezích oprávnění připojeného účtu. Pokud účet
smí data měnit a mazat, mohou to obvykle i agenti.

K 29. prosinci 2026 mohou agenti přes napojení firemního Microsoftu 365
v Teams jen číst. U Outlooku může Organizace nechat odesílání pošty
vypnuté. Agent pak přes toto napojení připraví koncept, ale neodešle ho.

**Možnost zapisovat není souhlas s Publikací.** Odeslání e-mailu nebo
zprávy, pozvánka na schůzku nebo odeslání formuláře je Publikace.
„Odpověz na ten e-mail“ znamená připravit koncept. I když je odesílání
povolené, agent vám standardně ukáže adresáta a přesné znění a počká
na schválení. Agenti se tímto pravidlem řídí, ale Lazurio ho technicky
nevynucuje. Podrobnosti najdete v části
[Zápisy a Publikace](/cs/environment-app-connections/#zápisy-a-publikace).

Hesla, tokeny ani ověřovací kódy nikdy nevkládejte do chatu. Když má
Prostředí Správce hesel a agent potřebuje heslo nebo klíč, požádá o něj
v Aplikacích → **Správce hesel**, kde ho vyplníte vy.

## Váš úkol

1. Otevřete Aplikace → **Napojení** → **Připojené**.
2. V Chatu pošlete:

   ```text
   Které aplikace jsou v tomto Prostředí připojené a jakou cestou?
   Nic v nich nečti ani neměň.
   ```

3. Porovnejte odpověď se stránkou.

**Hotovo poznáte takto:** víte, ke kterým aplikacím tu agenti dosáhnou,
a víte, že odeslání, pozvánka nebo odeslání formuláře čeká na váš souhlas.
Poštu nebo kalendář připojíte podle návodu
[Propojení nástrojů](/cs/guide/tool-connections/).
