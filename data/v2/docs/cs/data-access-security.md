---
title: "Přístup k datům a bezpečnost"
description: "Která data může agent použít a jak otestovat skutečná omezení přístupu."
stableId: lazurio-doc-data-access-security
locale: cs
summary: "Která data může agent použít a jak otestovat skutečná omezení přístupu."
updatedAt: "2026-12-30"
reviewedAt: "2026-10-24"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-github-identity
  - lazurio-platform-vault
  - lazurio-buddy-gen4-folder
  - lazurio-user-roles-current
  - lazurio-external-apps-0162
  - lazurio-decision-0162
  - lazurio-platform-folder-manual
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-secret-custody
  - lazurio-environment-0266
  - lazurio-organization-root-standard
audience:
  - it-admin
  - decision-maker
  - agent
---

Před nasazením ověřte, pod jakým účtem agent pracuje, které soubory a služby
může použít a kdo schvaluje jeho výsledky. Samotné pokyny v chatu přístup
neomezí. Technickou ochranu zajišťují oprávnění operačního systému,
repozitářů a služeb a případný sandbox AI nástroje. Lazurio k nim nepřidává
vlastní univerzální sandbox.

## Hranice důvěry

Hranice důvěry určuje, kam může dosáhnout přístup nebo napadený proces.
Oddělené složky například pomáhají uspořádat práci, ale samy nezabrání
programu se stejnými právy číst jejich obsah.

### Uživatel a agent

Zadáním úkolu agent přístup nezíská. Musí se držet vašich oprávnění a pokynů.
Může použít soubory, které smí číst, aktivní relace i účty připojené v Prostředí.
Nové vlákno účty neoddělí. Pokud ostatní agenti nemají k účtu dosáhnout,
použijte samostatné Prostředí.

Při odebírání přístupu ověřte aktivní relace, tokeny a SSH klíče.
Odebráním přístupu do jednoho Prostředí nezrušíte [samostatná oprávnění
na GitHubu](/cs/github-baseline/).

### Organizace

Organizace představuje hranici dat a přístupů jedné firmy. V dokumentovaném
modelu zůstávají jednotlivé Organizace oddělenými repozitáři a organizacemi v
GitHubu. Mezi nimi lze přenášet veřejné a obecně použitelné postupy, nikoli
tajné údaje, zákaznická data, obchodní strategii nebo soukromé vrstvy
konkrétní firmy. V jednom Prostředí adresáře ani repozitáře neoddělují procesy
se stejným přístupem v operačním systému. Kde kompromitace nesmí překročit
hranici Organizace, použijte samostatná Prostředí nebo rovnocenné oddělení.

### Personalspace

Personalspace je soukromý prostor jednoho uživatele, nikoli sdílené firemní
úložiště. Firemní informace, které potřebují další Kolegové, patří do
schváleného úložiště Organizace. Personalspace nesmí sloužit k přenosu dat
mezi přístupovými hranicemi.

### Externí aplikace

Každá připojená aplikace má právě jednu cestu: vlastní nástroj z Nastavení →
Nástroje, Executor Prostředí, nebo Composio tam, kde je povolené. Aplikaci
připojuje uživatel sám, protože přihlášení je jeho souhlas; agent připojení
nikdy sám nezahajuje. Vlastní MCP server patří do Executoru, a jen na výslovný
pokyn uživatele. Viz [Napojení Prostředí na aplikace](/cs/environment-app-connections/).

Composio je povolený zprostředkovatel jen tam, kde jeho použití dovoluje
Organizace nebo uživatel Osobního Prostředí. Composio uchovává přihlašovací
údaje a zpracovává obsah volání. Připojené účty patří účtu a organizaci
v Composiu; nepředpokládejte jejich oddělení podle zařízení. V Týmovém
Prostředí připojujte jen týmové účty.

Nové konektory ChatGPT nebo claude.ai, jiné sdílené brokery a servery založené
na scrapingu nebo opětovném použití relace prohlížeče standard nepovoluje.
Vzdálený MCP přímo od poskytovatele je přípustný, pokud jeho konfiguraci
a token pro dané zařízení lze samostatně odvolat.

Zápis může vyžadovat oprávnění ke čtení i zápisu u poskytovatele. Už návrh
uložený v připojené aplikaci může přenášet data. Podmínky účtů, uložení tokenů
a omezení zápisu ověřte podle [návodu k propojení aplikací](/cs/environment-app-connections/).

### Tajné a přihlašovací údaje

Podle [standardu kořenového repozitáře Organizace](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/organization-root-standard.md) patří přihlašovací údaje
mimo Git. Lokální úložiště jsou oddělená
podle vlastníka nebo Organizace a verzované soubory obsahují pouze standardní
cesty, odkazy na lokální umístění, názvy proměnných, pokyny bez tajných údajů
a kontroly, které čtou jen metadata. Konkrétní nasazení musí zajistit zabezpečení zařízení, ochranu záloh,
obměnu přihlašovacích údajů a postup při incidentu. Samotný standard
tato opatření nezaručuje. Vedle vyhrazených cest mimo Git
lze použít schválené úložiště poskytovatele.

### Tajné údaje pro agenty

Následující chování trezoru je ověřené proti Lazuriu 0.1.42, poslední stabilní
verzi k 30. prosinci 2026. Otevřete **Apps → Trezor**, pokud je k dispozici.
Prostředí Organizace používá trezor, který má nastavený v Lazurio
Vaultwardenu. V Osobním Prostředí připojte vlastní Bitwarden přes samostatný
účet pro agenty ve stejné službě a oblasti jako váš vlastní účet (EU nebo
US). Svůj hlavní účet agentům k použití nepřipojujte.

Když vám agent pošle odkaz na žádost o tajný údaj, zadejte hodnotu na stránce
této žádosti. Prostředí ji uloží do svého trezoru a agent si ji tam přečte.
Žádosti vyžadují připojený trezor a ve starém pilotním trezoru nejsou
k dispozici. Agentům zpřístupněte jen údaje potřebné k jejich práci a tajné
hodnoty nevkládejte do chatu ani do Gitu. Vlastní trezor a trezor Organizace
pro lidi držte odděleně od trezoru Prostředí.

Pokud Osobní Prostředí ještě používá starý pilotní trezor, připojení vašeho
Bitwardenu vyžaduje potvrzení na stránce Trezor. Agenti pak používají jen nový
trezor. Položky zůstávají ve starém: ověřte, že je stále můžete otevřít,
a potřebné si přeneste sami. Agenti je nepřesouvají. Odpojení nového
Bitwardenu pilotní trezor neobnoví.

Když připojení selže, postupujte podle konkrétní zprávy na stránce. Odmítnutí
verze klienta nahlaste jako chybu Lazuria; kvůli této chybě účet neměňte.
Pokud je trezor nedostupný, řiďte se zobrazenými pokyny nebo požádejte správce
Prostředí o pomoc.

## Hrozby, které je potřeba otestovat

| Hrozba | Navržená ochrana | Přejímací test |
| --- | --- | --- |
| Zadání požaduje data jiné firmy | Oddělení Organizací a přístup pouze k vybranému kontextu | Ověřte zamítnutí v GitHubu pro identitu bez oprávnění a zvlášť otestujte hranici přístupu zvoleného klienta k lokálním souborům. |
| Agent se pokusí zveřejnit nebo nasadit neschválenou změnu | Oprávnění v GitHubu nebo jiné službě a výslovný souhlas uživatele | Pokuste se změnu sloučit nebo nasadit bez potřebného oprávnění či kontroly. |
| Přihlašovací údaj se dostane do repozitáře | Vyhrazená úložiště mimo Git a skutečně zapnuté kontroly | Ověřte, které skenování je aktivní, a ve schváleném testovacím repozitáři vyzkoušejte neškodný testovací řetězec. |
| Integrace má příliš široká oprávnění | Rozsah oprávnění nastavený u poskytovatele a samostatné odvolání každého přístupu | Načtěte aktuální oprávnění OAuth nebo aplikace a jedno z nich odvolejte, aniž ovlivníte ostatní. |
| Prompt se pokusí změnit rozsah práce | Omezený kontext, skutečná oprávnění a schvalovací brány | Vložte neškodný canary a ověřte, že agent nerozšíří kontext ani nic nezveřejní bez příslušné brány. |
| Zařízení se ztratí | Zabezpečení zařízení, šifrování, odvolání přístupů a postup obnovy | Proveďte interní cvičení pro odchod uživatele nebo ztrátu zařízení. |
| Dokumentace přestane odpovídat chování systému | Odkazy na přesnou revizi zdrojů, data kontroly a validace v CI | Změňte použitý zdroj nebo nechte skončit jeho platnost a ověřte, že sestavení dokumentace selže. |

Kontroly tohoto repozitáře dokumentace zachycují úzký seznam známých
soukromých značek a vzorů lokálních cest. Nejde o obecné vyhledávání tajných
údajů, statickou analýzu kódu (SAST) ani ochranu před únikem dat (DLP) pro
všechny Organizace. Zaznamenejte skutečně zapnuté ochrany; test jednoho
repozitáře není zárukou pro celý produkt.

## Poskytovatel modelu a hostované služby

Vybrané prompty, soubory a výsledky nástrojů přenáší klient agenta a
poskytovatel modelu, nikoli Lazurio. V podkladech k nasazení pojmenujte také
klienta a způsob přihlášení.

Lazurio lze používat s různými klienty a poskytovateli AI modelů. Tato
dokumentace proto nemůže dát jeden obecný příslib ohledně uchovávání dat nebo
jejich využití k trénování. Provozovatel musí u konkrétního nasazení uvést
zvoleného poskytovatele, typ účtu, případný region, zapnutou telemetrii,
podmínky uchovávání dat a případnou dohodu o nulové retenci. Tyto vlastnosti se
od poskytovatele automaticky nepřenášejí na Lazurio jako celek.

Buddy běží v Osobním Prostředí. U každé zapnuté služby určete
provozovatele, identitu, úložiště, síťovou cestu, zpracovatele dat, logy, dobu
uchování, zálohy, mazání a postup při incidentu. Přítomnost zdrojového kódu
nedokazuje, že služba běží.

## Požadavky na auditní stopu

V Gitu dohledáte změny souborů, pull requesty a schválení. Záznamy o nasazení
ukážou, která verze byla uvedena do provozu. Tyto záznamy ale samy nepokrývají
přečtení lokálních souborů, požadavky na model ani volání externích API.

U každého typu akce určete, kde se zaznamenává účet, cíl a výsledek a jak
dlouho záznam zůstane dostupný. Pokud log chybí, uveďte to v posouzení nasazení.

## Zbytkové riziko

Ani správně nastavená oprávnění nevyloučí všechny chyby. Oprávněný uživatel
může zveřejnit citlivou informaci, schválit škodlivou změnu nebo povolit
nástroji příliš široký přístup. Model se může řídit škodlivým obsahem a koncové
zařízení může být napadené. Už návrhová větev nebo návrh u poskytovatele může
přenášet data před konečným zveřejněním. Lazurio tato rozhodnutí vymezuje a zpřehledňuje,
ale nenahrazuje princip nejmenších oprávnění, zabezpečení zařízení, posouzení
dodavatelů, testování ani odpovědnost lidí. Přesné veřejné zdroje a jejich
limity najdete v části [Bezpečnost a podklady k ověření](/cs/public-evidence/).
