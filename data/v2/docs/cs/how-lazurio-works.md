---
title: "Jak Lazurio funguje"
description: "Kdo zadává práci, jak agent připraví návrh a kdo schvaluje zveřejnění."
stableId: lazurio-doc-how-it-works
locale: cs
summary: "Kdo zadává práci, jak agent připraví návrh a kdo schvaluje zveřejnění."
updatedAt: "2026-12-29"
reviewedAt: "2026-11-05"
reviewOwner: Matej Suchanek
sourceRefs:
  - lazurio-platform-readme-release
  - lazurio-user-roles-current
  - lazurio-onboarding-decision-register
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-environment-0266
  - lazurio-decision-register-gen4
audience:
  - it-admin
  - decision-maker
  - builder
  - agent
---

V Lazuriu zadáte agentovi úkol, dáte mu potřebné podklady a zkontrolujete
výsledek. Agent může připravit dokument, změnu aplikace nebo jinou práci.
Zveřejnění či nasazení pak schvaluje ten, kdo k tomu má oprávnění.
Agent si tuto pravomoc nemůže udělit sám.

Organizace určuje, které nástroje a účty mohou agenti v Prostředí použít.
Nástroj může umožnit i nevratné kroky. Má-li agent zprávu jen připravit,
odeberte možnost odesílání celému Prostředí a odeslání svěřte člověku.
Pokyny určují, kdy žádat o souhlas. Přístup odebrat nemohou.
Viz [Architektura](/cs/architecture/).

## Kdo co dělá

**Uživatel** je člověk, se kterým a pro kterého agenti pracují. Drží skutečná
oprávnění a má poslední slovo. V Organizaci je **Kolegou**; co smí, určují jeho
role a Teamy. Samotné slovo uživatel roli neoznačuje: role vždy uvádí svou
úroveň, třeba Admin Organizace, Přispěvatel modulu nebo Uživatel aplikace.
Samotný název role přístup neuděluje.

**Buddy** je osobní AI zástupce uživatele. Jedná jeho jménem v jeho
oprávněních a v mandátech, které mu dá; sám není dalším uživatelem.

**Task Agent** je právě běžící pracovní relace s AI nástrojem. Pracuje pro
uživatele a nemá vlastní oprávnění. Umí navrhnout a připravit práci; prompt z
něj administrátora neudělá.

**Organizace** má vlastní repozitáře a pravidla přístupu. Organizace v jednom
Prostředí sdílejí operační systém a hranici důvěry.

**Aplikace** spojuje práci, data a repozitář pro jednu oblast. Samotný přístup
do Aplikace nedává přístup ke zdrojovému kódu.

**Personalspace** je soukromý prostor jednoho uživatele. Neslouží ke sdílení
firemních informací ani k obcházení hranic mezi Organizacemi.

## Od zadání ke zveřejněnému výsledku

1. **Vymezte práci:** určete Organizaci, Aplikaci a očekávaný výsledek.
2. **Ověřte oprávnění:** pracujte se skutečným přístupem uživatele. Textové
   zadání nová práva nevytváří.
3. **Vyberte kontext:** načtěte jen repozitáře a nástroje potřebné pro úkol.
4. **Připravte Návrh a podklady:** práce zůstává vratná a upravitelná, obvykle
   na větvi v Gitu; zároveň přibývají kontroly a důkazy pro review.
5. **Rozhodněte:** oprávněný uživatel schválí nebo odmítne přesný výsledek.
6. **Zveřejněte:** až potom lze změnu sloučit, nasadit, odeslat nebo jinak
   uvést v účinnost.
7. **Uzavřete práci:** aktualizujte zdroj pravdy, zapište, co zbývá, a ukliďte
   dočasné pracovní prostředí.

I příprava návrhu může přenášet data. Například odeslání pracovní větve do
GitHubu zpřístupní její obsah lidem s přístupem k repozitáři, přestože změna
ještě není v hlavní větvi. Schvalování výsledku nenahrazuje kontrolu toho,
kam během práce posíláte podklady.

## Zdroje pravdy místo jedné obří databáze

Podklady mají své určené místo:

- kód v repozitářích;
- plány v Mission Control organizace;
- firemní znalosti v její Knowledgebase;
- e-maily a další data v původních službách, dostupných přes schválená propojení.

Agent si načte podklady pro daný úkol; nemusíte je kopírovat do jedné AI databáze. Přístupy měňte v systému, který je spravuje: odeberte oprávnění
k repozitáři nebo odvolejte připojený účet. Přejmenování role v dokumentu
samo nic neomezí.

## Co běží dnes

Lazurio a agenti běží v Prostředí. Instalaci popisuje [Nasazení a provoz](/cs/deployment-operations/),
připojení najdete na stránce [Telefon a počítač](/cs/guide/phone-and-computer/).

Vybraný klient AI a poskytovatel modelu zpracovávají požadavky podle svých
podmínek. Hostované služby mají vlastní provozní požadavky. Co ověřit
při nasazení, shrnuje [Deset minut pro IT](/cs/it-administrators/).
