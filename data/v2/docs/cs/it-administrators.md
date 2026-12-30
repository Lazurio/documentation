---
title: "Deset minut pro IT"
description: "Co ověřit před pilotem a produkčním nasazením Lazuria."
stableId: lazurio-doc-it-administrators
locale: cs
summary: "Přehled pro správce IT: hranice přístupu, podmínky poskytovatelů a schvalování výsledků před nasazením."
updatedAt: "2026-12-29"
reviewedAt: "2026-09-15"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-github-identity
  - lazurio-buddy-gen4-folder
  - lazurio-user-roles-current
  - lazurio-platform-readme-release
  - lazurio-license
  - lazurio-platform-license
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-external-apps-0162
  - lazurio-secret-custody
  - lazurio-environment-0266
audience:
  - it-admin
  - decision-maker
  - agent
---

Tento přehled vám pomůže připravit pilot Lazuria a určit, co musí provozovatel
doložit před nasazením. Lazurio používá Git repozitáře pro firemní podklady
a historii změn. Agent připravuje návrhy, jejich zveřejnění se schvaluje
zvlášť. Přístupy dál určují GitHub, operační systém a připojené služby.

Před schválením určete **účet, Prostředí, zařízení, Organizaci, nástroje
a dostupná data**. Zvlášť ověřte, kdo smí výsledek zveřejnit. Součástí
Lazuria není předplatné AI ani univerzální sandbox.

V Prostředí s Linuxem jsou Lazurio, pracovní kopie, klient agenta a integrace.
Data mohou odcházet do GitHubu, k poskytovatelům modelu a aplikací i do dalších
zapnutých služeb.

Volitelné hostované služby jsou samostatné služby; do seznamu součástí patří
jen tehdy, když je konkrétní nasazení zapne.

## Podklady pro rozhodnutí

| Položka | Současný stav podle veřejných zdrojů |
| --- | --- |
| Kde Lazurio běží | Pouze v Prostředí na serveru s Linuxem. Lidé se připojují z [počítačů a telefonů](/cs/guide/phone-and-computer/). |
| Vydání a licence | Porovnejte [stav vydání a licenci](/cs/public-evidence/#podoba-produktu-a-jeho-zralost) s nainstalovanou verzí a ověřte, které služby jsou zapnuté. |
| Záruky | Nepřislibujeme certifikaci, univerzální úroveň služby, dobu uchování dat ani jednotné uspořádání nasazení. Podpora a hosting se řeší pro konkrétní nasazení. |

## Stručně

| Oblast | Jak je Lazurio navržené | Co má IT ověřit v konkrétním nasazení |
| --- | --- | --- |
| Identita | Agent se musí držet oprávnění uživatele. GitHub zaznamená účet, který úkon provedl. | Ověřte použitý účet, práva k repozitáři a vlastníka zařízení. Ze jména u commitu samotného nepoznáte, kdo jednal. |
| Hranice Organizace | Každá Organizace má vlastní oprávnění na GitHubu. Jedno Prostředí je jedna doména důvěry. | Ověřte přítomné repozitáře. Kde Organizace nesmějí sdílet operační systém, použijte samostatná Prostředí nebo rovnocenné oddělení. |
| Pracovní podklady | Agenti používají pracovní kopie a nástroje v Prostředí. | Ověřte ochranu zařízení, šifrování, dohled, zálohování a odvolání přístupů. |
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
5. Další služby zapnuté v konkrétním nasazení. Buddyho zahrňte do přehledu
   Osobního Prostředí, ve kterém běží.

To, že Lazurio určitý typ integrace podporuje, ještě neznamená, že je v daném
prostředí zapnutý. Pro konkrétní nasazení si vyžádejte aktuální seznam
poskytovatelů, rozsahů oprávnění, vlastníků a postupů pro odebrání přístupu.

## Jak se brání nechtěnému zveřejnění nebo nasazení?

[Pravidla Publikace v Lazuriu](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L343-L349)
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
nasazení neschvalujte pouze na základě tohoto přehledu.
Podrobnosti najdete na
stránkách [Přístup k datům a bezpečnost](/cs/data-access-security/) a
[Nasazení a provoz](/cs/deployment-operations/).
