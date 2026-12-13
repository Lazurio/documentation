---
title: "Deset minut pro IT"
description: "Co ověřit před pilotem a produkčním nasazením Lazuria."
stableId: lazurio-doc-it-administrators
locale: cs
summary: "Přehled pro správce IT: hranice přístupu, podmínky poskytovatelů a schvalování výsledků před nasazením."
updatedAt: "2026-12-13"
reviewedAt: "2026-09-15"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-github-identity
  - lazurio-buddy-gen4-folder
  - lazurio-user-roles-current
  - lazurio-readme
  - lazurio-platform-readme-release
  - lazurio-license
  - lazurio-platform-license
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-external-apps-0162
  - lazurio-secret-custody
audience:
  - it-admin
  - decision-maker
  - agent
---

Tento přehled vám pomůže připravit pilot Lazuria a určit, co musí provozovatel
doložit před nasazením. Lazurio používá Git repozitáře pro firemní podklady
a historii změn. Agent připravuje návrhy, jejich zveřejnění se schvaluje
zvlášť. Přístupy dál určují GitHub, operační systém a připojené služby.

Tento přehled vychází z instalovatelné Lazurio Platform v0.1.21 z 13. listopadu
2026. CLI a Aplikace sdílejí jeden instalovaný program, který připravuje instrukce
pro agenty v Lazurio Folderu
([README](https://github.com/Lazurio/LazurioPlatform/blob/8c11468b8f7d90c91ea3a6c618af4b38563c3a56/README.md)).
Součástí není předplatné AI ani univerzální sandbox. Starší repozitář Lazurio
rootu se v revizi `3c5bda5`, na kterou tento přehled u některých pravidel dál
odkazuje, spouštěl ze zdrojové pracovní kopie s Gitem a Bunem spravované
technickým provozovatelem a měl experimentální CLI v0; to popisuje tuto revizi,
ne současné vydání.

Před schválením určete **účet, zařízení, Organizaci, nástroj a dostupná data**.
Zvlášť ověřte, kdo smí výsledek zveřejnit.

Volitelné hostované služby jsou samostatné služby; do seznamu součástí patří
jen tehdy, když je konkrétní nasazení zapne.

## Podklady pro rozhodnutí

| Položka | Současný stav podle veřejných zdrojů |
| --- | --- |
| Podoba produktu | Instalovatelné CLI a Aplikace s generovanými instrukcemi. Kopie zdrojového kódu není podmínkou každodenní práce. Vydání jsou verzovaná; tento přehled je ověřený proti v0.1.21 z 13. listopadu 2026. |
| Vyspělost prostředí | README Lazurio Platform stav dál označuje jako kandidáty na vydání (release candidates) a hostovaná Prostředí vedle ní zatím provozují dřívější Resident, dokud nebude nasazený hostovaný vstup a synchronizace obsahu. Ověřte instalované vydání a zapnuté služby. Vydání produktu nedokládá nasazení každé volitelné služby. |
| Licence | Lazurio Platform je dostupná pod [Elastic License 2.0](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/LICENSE) a na Apache se automaticky nepřevádí. Hostovaná nebo spravovaná služba pro třetí strany, která zpřístupňuje podstatnou část funkcí nebo funkcionality softwaru, vyžaduje samostatnou smlouvu, i když je zdarma. Nejde o zákaz každého hostingu: interní použití ve firmě, i na pronajatém serveru nebo v interním cloudu, licence za svých podmínek povoluje ([rozsah](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/docs/licensing.md)). Starší repozitář Lazurio rootu je pod [FSL-1.1-Apache-2.0](https://github.com/HumanAndMachines/Lazurio/blob/3c5bda5d54c5556a0e54f3c339d988aa911fda60/LICENSE.md) a na každou jeho vydanou verzi se po dvou letech začne vztahovat Apache 2.0. |
| Záruky | Nepřislibujeme certifikaci, univerzální úroveň služby, dobu uchování dat ani jednotné uspořádání nasazení. Podpora a hosting se řeší pro konkrétní nasazení. |

## Stručně

| Oblast | Jak je Lazurio navržené | Co má IT ověřit v konkrétním nasazení |
| --- | --- | --- |
| Identita | Agent se musí držet oprávnění uživatele. GitHub zaznamená účet, který úkon provedl. | Ověřte použitý účet, práva k repozitáři a vlastníka zařízení. Ze jména u commitu samotného nepoznáte, kdo jednal. |
| Oddělení firem | Jedna firma odpovídá jedné Organizaci a hranici přístupů v GitHubu; jedno zařízení je však stále jedna doména důvěry. | Připojené jsou jen zamýšlené repozitáře. Kde firmy nemají sdílet hranici operačního systému, použijte oddělená zařízení nebo rovnocennou izolaci. |
| Lokální pracovní prostředí | Práce vychází z lokálně stažených, verzovaných podkladů na zařízení uživatele. | Zabezpečení zařízení, šifrování disku, dohled nad koncovými zařízeními, zálohování a odebrání přístupů odpovídají interním pravidlům. |
| Schválení výsledku | Výstup agenta je nejprve vratný návrh. Sloučení změny, nasazení, odeslání nebo jiné zveřejnění vyžaduje příslušné oprávnění. | Pravidla repozitářů, povinné kontroly a oprávnění k nasazení skutečně vynucují zamýšlený schvalovací postup. |
| Externí aplikace | Každá připojená aplikace má jednu cestu: nástroj, Executor, nebo Composio, pokud ho Organizace povolí. Přihlášení nástrojů a Executoru zůstávají v Prostředí a lze je samostatně odvolat; připojení přes Composio patří účtu Composia a Composio drží jejich tokeny i obsah volání. | U každého poskytovatele jsou schválené rozsahy oprávnění, datové toky, uchovávání dat i postup odebrání přístupu. |
| Přihlašovací a tajné údaje | Citlivé údaje patří do vyhrazených úložišť mimo Git a veřejnou dokumentaci. | Zvolené úložiště, obměna údajů, reakce na incident a kontrola úniků fungují i v praxi. |
| Audit | Commity, pull requesty, schválení a záznamy o nasazení dobře dokládají změny zdrojů; jejich pokrytí závisí na použitých nástrojích. | Potřebné záznamy existují v GitHubu, na koncových zařízeních, u poskytovatele modelu, v připojených aplikacích i v infrastruktuře pro nasazení. |

Tabulka popisuje pravidla a kontroly, které je třeba ověřit; není bezpečnostní
certifikací. Odkazy na zdroje a omezení tohoto popisu najdete v části
[Bezpečnost a podklady k ověření](/cs/public-evidence/).

## Ke kterým datům může Lazurio přistupovat?

Rozsah přístupu není pro všechna nasazení stejný. Závisí na identitě
uživatele, použitém zařízení, oprávněních k repozitářům a zapnutých nástrojích.
Před nasazením zmapujte těchto pět míst:

1. Git repozitáře a Teamy dostupné přihlášené identitě.
2. Lokální soubory v aktivním pracovním prostředí i jiné soubory, které klient dokáže přečíst.
3. Externí aplikace připojené přes nástroj, Executor (MCP servery) nebo,
   pokud ho Organizace povolí, Composio, a práce v prohlížeči pod dohledem
   uživatele.
4. Poskytovatele modelu a hostingu, které využívá zvolený klient a jednotlivé
   Moduly.
5. Volitelné hostované služby Lazuria, například Dashboard, týmový workspace
   nebo hostované Osobní Prostředí, pokud je konkrétní nasazení skutečně používá.
   Po převodu na Buddyho GEN4 (Lazurio 0.1.24 a novější) v něm běží Buddy uvnitř
   Lazuria, před ním dřívější služba Buddyho pro jednoho vlastníka.

To, že Lazurio určitý typ integrace podporuje, ještě neznamená, že je v daném
prostředí zapnutý. Pro konkrétní nasazení si vyžádejte aktuální seznam
poskytovatelů, rozsahů oprávnění, vlastníků a postupů pro odebrání přístupu.

## Jak se brání nechtěnému zveřejnění nebo nasazení?

[Pravidla spolupráce v Lazuriu](https://github.com/HumanAndMachines/Lazurio/blob/3c5bda5d54c5556a0e54f3c339d988aa911fda60/AGENTS.md)
oddělují editovatelný návrh od okamžiku, kdy se výsledek skutečně zveřejní nebo
nasadí. Při vývoji se běžně pracuje na samostatné větvi a přes pull request.
Pravidla větví, povinné kontroly, review a oprávnění k merge mohou chránit
cílovou větev; odeslání review větve je přesto už přenos dat do GitHubu. Mimo
Git rozhodují oprávnění a potvrzení daného poskytovatele. Tam, kde technická
závora neexistuje, zůstává výslovné schválení procesním pravidlem.

Procesní pravidlo má být podpořené technickou kontrolou všude, kde ji platforma
umožňuje. V rámci přejímacího testu proto ověřte také zamítnutý přístup k
repozitáři, neschválený externí nástroj, pokus o sloučení do chráněné větve a
použití odvolaného přihlašovacího údaje. Samotné přečtení pravidel nestačí.

### Kde se jednotlivé akce skutečně omezují

Lazurio nemění text pravidel v univerzální technickou zábranu. Rozhoduje
systém, který daný přístup poskytuje:

| Akce | Účinná kontrola |
| --- | --- |
| Čtení lokálního souboru | Oprávnění operačního systému, výběr pracovního prostředí a případný sandbox klienta. Čitelný soubor může klient odeslat poskytovateli modelu jako kontext úkolu. |
| Push větve nebo otevření pull requestu | Právo zápisu v GitHubu. Jde o návrh určený ke kontrole, ale soubory už byly přeneseny do GitHubu. |
| Sloučení nebo nasazení přesné revize | Pravidla větví, povinné kontroly, review, právo sloučit změny a schvalovací podmínky nasazení daného modulu. |
| Vytvoření nebo odeslání obsahu v externí službě | Přihlašovací údaj, rozsahy oprávnění a potvrzení u poskytovatele. Už návrh uložený u poskytovatele může znamenat přenos dat; pokud poskytovatel omezení technicky nevynucuje, výslovný souhlas zůstává procesním pravidlem. |

## Co si vyžádat před schválením

Před produkčním nasazením by měl provozovatel doložit:

- seznam Organizací, repozitářů, Teamů a zapnutých služeb zahrnutých do nasazení;
- konkrétní lidské nebo servisní identity a jejich oprávnění v GitHubu;
- minimální požadavky na zabezpečení zařízení a lokálních dat;
- poskytovatele modelu a podmínky zpracování dat pro zvoleného klienta;
- seznam integrací včetně rozsahu oprávnění a vlastníka jejich odebrání;
- postupy pro správu citlivých údajů, zálohy, mazání dat a ukončení přístupu;
- pravidla chráněných větví a určení osob oprávněných ke schválení výsledku;
- zdroje auditních záznamů, dobu jejich uchování a kontakt pro incidenty;
- postup návratu k předchozí verzi a omezený pilot, který ověří běžný úkol i skutečné zamítnutí nepovolených akcí.

Pokud některý z těchto bodů není známý, patří mezi otevřené otázky konkrétního
nasazení. Architektonický záměr sám o sobě není důkazem, že je opatření opravdu
zapnuté.

## Doporučený postup

Začněte omezeným pilotem, pokud lze jednoznačně určit a otestovat identity,
repozitáře, integrace, poskytovatele modelu a schvalování výsledků. Plošné
nasazení neschvalujte pouze na základě tohoto přehledu. Pilot ze zdrojové
pracovní kopie má jiná rizika podpory a správy změn než spravovaný produkt.
Podrobnosti najdete na
stránkách [Přístup k datům a bezpečnost](/cs/data-access-security/) a
[Nasazení a provoz](/cs/deployment-operations/).
