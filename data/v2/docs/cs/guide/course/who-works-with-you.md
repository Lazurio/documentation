---
title: "Lekce 4: Kdo s vámi pracuje"
description: "Vy jako uživatel, agenti, Kolegové a jejich role, Henry a Buddy: kdo o čem rozhoduje."
stableId: lazurio-doc-guide-course-who-works-with-you
locale: cs
summary: "Vy jako uživatel, agenti, Kolegové a jejich role, Henry a Buddy: kdo o čem rozhoduje."
updatedAt: "2026-12-02"
reviewedAt: "2026-11-01"
reviewOwner: Anna Blazickova
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-buddy-gen4-folder
  - lazurio-onboarding-decision-register
  - lazurio-decision-0234-role-names
  - lazurio-decision-0236-mission-control-readers
  - lazurio-platform-folder-manual
audience:
  - decision-maker
  - builder
  - agent
---

**Co se naučíte:** kdo o čem rozhoduje ve vašem Prostředí a ve vaší
Organizaci.

**Vy jste uživatel.** Agenti ve vašem Prostředí pracují pro vás a jednají ve
vašich právech. Pokyn k Publikaci jejich práce dáváte vy a poslední slovo
máte vy.

**Agent** (Task Agent) je pracovní relace AI nástroje, jako je Codex nebo
Claude Code, třeba jedno vlákno v Chatu. Nemá žádné vlastní pravomoce
a žádný prompt mu je nedá. Uvnitř Prostředí pracuje s plným přístupem, bez
sandboxu a bez schvalování jednotlivých příkazů: hranicí je Prostředí
(rozhodnutí 0172). Co je ve vašem Prostředí přihlášené, mohou jeho agenti
použít. Plný přístup je schopnost, ne souhlas: Publikace zůstává vám.

**Kolega** je uživatel v Organizaci. Co smí, určují jeho role a Teamy.
Každá role říká, na jaké úrovni platí (rozhodnutí 0234):

- **Organizace:** **Vlastník Organizace** vlastní její GitHub Organization,
  **Admin Organizace** spravuje členy, Teamy, přístupy a Prostředí Organizace
  a každý další je **Člen Organizace**. Správní úkony Admina Organizace, třeba
  schvalování zařízení a odpovědi na žádosti, dělá jen jmenovaný Admin
  Organizace; Vlastník Organizace, který je chce dělat, jmenuje Adminem sám
  sebe (rozhodnutí 0245). Pro GEN4 je Admin Organizace rozhodnutý jako role
  Lazuria, kterou jmenuje Vlastník Organizace (role v Lazurio Auth zatím
  nenasazená).
- **Modul:** **Čtenář modulu** ho čte a nic nemění, **Přispěvatel modulu**
  ho staví a navrhuje změny a **Správce modulu** navíc smí mergovat jeho
  chráněnou `main` podle pravidel repozitáře; publikace potřebuje samostatné
  oprávnění (rozhodnutí 0249).
- **Aplikace:** **Admin aplikace** a **Uživatel aplikace** smějí to, co
  dovolí pravidlo Organizace v modulu. Tyto role v aplikaci jsou rozhodnuté,
  ale zatím nenasazené (rozhodnutí 0231).

Název role sám nic neopravňuje. U rolí v Organizaci a v modulu dnes rozhoduje
živý grant na GitHubu (rozhodnutí 0062 a 0232).

Podle [rozhodnutí 0236](https://github.com/Lazurio/LazurioPlatform/blob/cfbd1b3cf2887f4f254f2fa63a20f5f90e8ef26f/docs/decision-register.md#0236--mission-control-is-every-members-each-organization-member-reads-it-and-proposes-through-issues) má každý Člen Organizace v jejím Mission Controlu mít aspoň roli Čtenář modulu a návrhy podávat jako issues (zatím nenasazené).

**Henry** je jméno Pracovního Prostředí Organizace s automatizacemi.
Pracuje v něm tým botů pod personou Organizace a odpovídá za něj jeden
odpovědný uživatel, Vlastník Organizace nebo Admin Organizace (rozhodnutí
0169). Kde vaše Organizace Henryho provozuje, potkáte ho hlavně na GitHubu,
třeba v review pull requestu.

**Buddy** je váš osobní zástupce. Běží ve vašem Osobním Prostředí, pokud ho
máte (u Buddyho GEN4 jako vlákno v okně, které otevřete z postavičky vpravo
dole na jeho stránkách Lazuria), a jedná jen ve vašich právech a v rámci mandátů, které mu dáte. Platby
a vlastnictví, obnova, tajné údaje, změny přístupů a ničivé kroky vždy
potřebují váš souhlas s přesně tímto krokem, stejně jako merge, Publikace
nebo Release, na které se nevztahuje výslovný mandát (rozhodnutí 0089).

Persona je účet agenta Organizace, třeba Henryho. Stejně jako jméno, které
dáte svému Buddymu, není uživatel a nemá žádnou vlastní pravomoc. Čísla
rozhodnutí odkazují na veřejný
[rejstřík rozhodnutí Lazuria](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/docs/decision-register.md).
Názvy rolí určuje [rozhodnutí 0234](https://github.com/Lazurio/LazurioPlatform/blob/7db84856de0181645884f18893aa9579804c20eb/docs/decision-register.md#0234--the-names-of-access-roles-one-vocabulary-for-every-text-screen-and-agent), které navazuje na rozhodnutí 0231 a 0232.

## Váš úkol

V novém vlákně v Chatu pošlete:

```text
Zjisti, co v naší Organizaci smím na GitHubu. U kořenového repozitáře
Organizace a u repozitáře, kde máme sdílené znalosti, mi řekni, jestli
do nich můžu zapisovat, nebo je jen číst, a kdo v nich smí mergovat
změny. Jen čti, nic neměň.
```

**Hotovo poznáte takto:** víte, jestli můžete zapisovat do repozitáře, kam
půjde váš první úkol, a pokud ne, kdo v něm změny publikuje.
