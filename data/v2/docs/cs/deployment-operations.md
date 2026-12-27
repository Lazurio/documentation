---
title: "Nasazení a provoz"
description: "Jak připravit nasazení, určit odpovědné osoby a ověřit obnovu i odebrání přístupu."
stableId: lazurio-doc-deployment-operations
locale: cs
summary: "Jak připravit nasazení, určit odpovědné osoby a ověřit obnovu i odebrání přístupu."
updatedAt: "2026-12-24"
reviewedAt: "2026-09-15"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-platform-update-recovery
  - lazurio-platform-content-sync
  - lazurio-user-roles-current
  - lazurio-readme
  - lazurio-platform-readme-release
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-external-apps-0162
  - lazurio-secret-custody
  - lazurio-buddy-gen4-folder
audience:
  - it-admin
  - builder
  - agent
---

Nasazení Lazuria nemá jedinou podobu. V popsané verzi provozovatel spravuje
lokální pracovní kopie a jednotlivé moduly. Sepište zařízení, repozitáře, AI nástroje, poskytovatele modelů a připojené
služby. U každé položky určete odpovědnou osobu.

## Dostupné součásti a budoucí cíle

Následující stav odpovídá revizi zdrojů Lazuria
[`3c5bda5`](https://github.com/HumanAndMachines/Lazurio/tree/3c5bda5d54c5556a0e54f3c339d988aa911fda60),
ne automaticky nejnovější verzi produktu.

Současný produkt se od této revize liší: Lazurio Platform se instaluje jako
verzovaná vydání; tato stránka je ověřená proti v0.1.21 z 13. listopadu 2026.
Instalované vydání obsahuje CLI a Aplikace v jednom programu a generuje Lazurio
Folder; aktualizace přicházejí jako nová vydání
([README](https://github.com/Lazurio/LazurioPlatform/blob/8c11468b8f7d90c91ea3a6c618af4b38563c3a56/README.md)).
Do seznamu dnes nasazovaných součástí zapište instalované vydání, ne tuto
tabulku. Buddy běží uvnitř Lazuria Osobního Prostředí
([zdroj v 0.1.24-rc.10](https://github.com/Lazurio/LazurioPlatform/blob/4b42340a72078150340eb9d08e1f8ef325ffee6d/src/folder/buddy-gen4.ts), anglicky),
proto ho uveďte u tohoto Prostředí, ne jako samostatnou službu.

| Součást | Stav | Co to znamená pro provoz |
| --- | --- | --- |
| Zdrojová pracovní kopie s Gitem a Bunem | Dostupná | Provozovatel spravuje přístupy k repozitářům, závislosti a aktualizace. |
| Launchpad, Guide a Doctor | Dostupné | Lokální nástroje pro hledání a spouštění aplikací, návody a kontrolu instalace. Naslouchání na loopback adrese samo neověřuje identitu volajícího. |
| CLI v0 | Experimentální | Používejte pevně určené verze a otestujte produkční automatizaci, která na CLI závisí. |
| Balíčkované CLI a generovaný root bez Gitu | Cíl v této revizi | V této revizi nebyly součástí instalace. Vydaná Lazurio Platform dnes instaluje balíčkované CLI a generuje Lazurio Folder; do seznamu dnes nasazovaných součástí zapište instalované vydání. |
| Dashboard a hostovaný workspace | Volitelné, samostatně nasazované | U každé zapnuté služby evidujte vlastní identitu, síť, úložiště a provozovatele. |

## Součásti nasazení

1. **Zařízení uživatele:** koncové zařízení, ze kterého uživatel pracuje
   s Lazuriem a agenty.
2. **Lokální root Lazuria:** rozhraní a spouštěcí prostředí nad povolenými
   pracovními kopiemi Organizací.
3. **Repozitář Organizace:** hranice jedné firmy, její konfigurace a sdílené
   autoritativní podklady.
4. **Workspace Moduly:** aplikace s vlastními technickými podmínkami,
   závislostmi, kontrolami a cílem nasazení.
5. **GitHub:** systém identit a oprávnění pro repozitáře, Teamy, historii
   kontrol a vynucování pravidel větví v dokumentovaném výchozím modelu.
6. **Klient a poskytovatel AI modelu:** jejich výběr závisí na konkrétním
   nasazení a každý z nich má vlastní obchodní a datové podmínky.
7. **Externí aplikace:** jednotlivě povolené MCP servery, nástroje příkazové
   řádky nebo řízené postupy v prohlížeči s oprávněními u daného poskytovatele.

Ne každý modul musí běžet na veřejném serveru. Některé jsou lokální nástroje,
jiné interní služby a další zpřístupňují veřejný web, například tuto
dokumentaci. O způsobu provozu a návratu k předchozí verzi se rozhoduje pro
každý modul samostatně.

## Postup zavedení

### 1. Vymezte Organizaci

Určete organizaci v GitHubu, repozitáře, Teamy, administrátory a vlastníka
procesu pro odebírání přístupů. Zároveň stanovte, která firemní data do
Organizace patří a která jsou z ní výslovně vyloučená.

### 2. Stanovte minimální zabezpečení zařízení

Zdokumentujte vlastnictví zařízení, šifrování, aktualizace, dohled nad
koncovými zařízeními, lokální zálohy, vzdálené smazání a reakci na incident.
Rozumným výchozím bodem je jedna Organizace na zařízení. Více Organizací na
jednom zařízení je vědomá výjimka uvnitř jedné domény důvěry, ne tvrdé oddělení
tenantů. I zařízení vlastněné uživatelem musí při práci s firemními daty
splňovat pravidla Organizace.
Přihlášení k poskytovatelům musí být samostatně pojmenovaná a odvolatelná.

### 3. Vyberte klienta a poskytovatele modelu

Zaznamenejte používaného klienta, poskytovatele modelu, typ účtu, způsob
přihlášení, pravidla pro zpracování a uchovávání dat, telemetrii a smluvního
vlastníka. Posouzení zopakujte při změně klienta, poskytovatele nebo typu účtu.

### 4. Povolte jen potřebné repozitáře a integrace

Začněte jedním jasně vymezeným scénářem. Uživatel má mít přístup pouze k
repozitářům a rozsahům oprávnění, které pro něj potřebuje. Každou aplikaci
připojte její jedinou cestou, jak popisuje [Napojení Prostředí na
aplikace](/cs/environment-app-connections/), a vyzkoušejte také odebrání
přístupu.

### 5. Nastavte schvalování výsledků

Pro každý repozitář nastavte ochranu větví, povinné kontroly a review. U zpráv,
infrastruktury, plateb, tajných údajů a nevratných operací pojmenujte skutečné
oprávnění nebo potvrzení na straně poskytovatele. Pokud žádné neexistuje,
uveďte, že schválení musí zajistit pracovní postup, nikoli software.

### 6. Proveďte přejímací testy

Ověřte běžný průběh úkolu, zamítnutý přístup k repozitáři, hranici přístupu
klienta k lokálním souborům, odvolání přihlašovacího údaje, selhání CI, návrat
k předchozí verzi, odebrání přístupů a eskalaci incidentu.
Výsledky testů uložte spolu s rozhodnutím o nasazení.

## Aktualizace a návrat k předchozí verzi

Provozovatel příkazem [`lazurio update`](https://github.com/Lazurio/LazurioPlatform/blob/v0.1.34/docs/update.md) sladí
deklarovaný obsah, připraví sestavení změněných aplikací a aktualizuje Lazurio.
Každá část hlásí výsledek zvlášť. Před aktualizací pracovní kopie si uložte
rozpracované změny. Které kopie se aktualizují, popisuje
[synchronizace obsahu](https://github.com/Lazurio/LazurioPlatform/blob/v0.1.34/docs/content-sync.md).

Když se Lazurio po aktualizaci nespustí běžným způsobem, použijte
[režim obnovy](https://github.com/Lazurio/LazurioPlatform/blob/v0.1.34/docs/recovery-mode.md) nebo nainstalujte novější verzi.
Obnovu modulu nebo návrat jeho nasazení řídí pravidla modulu. Při obnově
ponechte odvolané přihlašovací údaje a zastaralá oprávnění mimo provoz.

## Otázky, které musí zodpovědět provozovatel

- Kdo spravuje koncová zařízení, Teamy v GitHubu, závislosti a externí integrace?
- Který poskytovatel modelu a jaké podmínky účtu platí?
- Kde běží jednotlivé moduly a ze kterých sítí jsou dostupné?
- Jaké auditní záznamy vznikají, jak dlouho se uchovávají a kdo řeší incidenty?
- Jak se lokální data a přihlašovací údaje zálohují, mažou a obnovují?
- Které součásti jsou stabilní, experimentální, volitelné nebo zatím pouze plánované?
- Kdo poskytuje podporu a jaká doba reakce je případně smluvně přislíbená?

Odpovědi uložte k podkladům pro schválení nasazení. Pokud některá chybí,
určete, kdo ji doplní, ještě před zahájením produkčního provozu.
