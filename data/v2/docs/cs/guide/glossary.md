---
title: "Slovníček pojmů"
description: "Pojmy pro každodenní práci, správu a vývoj Lazuria."
stableId: lazurio-doc-guide-glossary
locale: cs
summary: "Pojmy pro každodenní práci, správu a vývoj Lazuria."
updatedAt: "2026-12-29"
reviewedAt: "2026-11-05"
reviewOwner: Anna Blazickova
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-web-chat
  - lazurio-client-access
  - lazurio-buddy-gen4-folder
  - lazurio-buddy-gen4-sign
  - lazurio-decision-register-access-0245-0247
  - lazurio-user-roles-current
  - lazurio-product-vocabulary
  - lazurio-platform-readme-release
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-onboarding-decision-register
  - lazurio-decision-0234-role-names
  - lazurio-decision-0236-mission-control-readers
  - lazurio-platform-folder-manual
  - lazurio-platform-launchpad-texts
  - lazurio-platform-module-standard
  - lazurio-platform-module-parts-f14
  - lazurio-platform-marketplace
  - lazurio-platform-release-v0-1-21
  - lazurio-marketplace-registry
  - github-about-pull-requests
  - github-protected-branches
  - lazurio-platform-shell-texts
  - lazurio-environment-0266
  - lazurio-environment-kinds-0207
audience:
  - it-admin
  - decision-maker
  - builder
  - agent
---

Základní pojmy potkáte při běžné práci. Pokročilá část vysvětluje správu,
vývoj a schvalování změn.

## Základní pojmy

<div class="lz-glossary">

**Lazurio** Společné pracovní prostředí pro lidi a AI agenty. Pomáhá vám
najít aplikace, práci a potřebné informace.

**Prostředí** Virtuální počítač s Linuxem na serveru. Běží v něm Lazurio a pracují tam agenti.

**Osobní Prostředí** Vaše Prostředí s Buddym a Osobním Workspace.

**Pracovní Prostředí** Prostředí Organizace přiřazené konkrétnímu uživateli.
I když v něm běží automatizace, zůstává Pracovním Prostředím.

**Týmové Prostředí** Sdílené Prostředí členů Teamu. Připojené účty v něm
smějí používat všichni oprávnění členové, proto do něj patří týmová přihlášení.

**Autonomní Prostředí** Organizace v něm svěří agentovi práci a dá mu přístupy, aby mohl pracovat i bez přítomnosti člověka. Odpovídá za něj určený Vlastník nebo Admin Organizace. K 29. prosinci 2026 může rozhraní ještě ukazovat „Pracovní Prostředí s automatizacemi“.

**Váš počítač** Zařízení, ze kterého se [připojujete k Prostředí](/cs/guide/phone-and-computer/). Samotné Lazurio na něj neinstalujete.

**Pracovní stanice** Fyzický počítač, který rozšiřuje právě jedno Prostředí, třeba o připojené telefony. Přihlašuje se na něj jen AI. Lazurio App se na něj neinstaluje. GitHub, pošta a aplikace Organizace zůstávají v Prostředí. Propojení přes T3 Code se k 29. prosinci 2026 připravuje.

**Aplikace** Část Lazuria, kde otevíráte aplikace Organizace. V Prostředí přepínáte mezi Chatem, Aplikacemi a Automatizací.

**Chat** Část Prostředí pro práci s agenty, na každý úkol jedno vlákno.
Lazurio Chat otevřete přímo v Prostředí. Samostatnou aplikaci T3 Code nepotřebujete.

**Automatizace** Část Prostředí pro pravidelné úkoly a automatizaci.

**Začínáme** První oddíl Nastavení Prostředí. Ukazuje kroky, které Prostředí
připraví k práci: AI, GitHub a obsah Organizace, v tomto pořadí.

**Guide** Praktická nápověda k Lazuriu. Když nevíte, co něco znamená nebo
jak pokračovat, začněte tady.

**GitHub** Služba pro repozitáře a jejich oprávnění. Určuje, které
repozitáře můžete číst a upravovat. Přihlášení k AI poskytovateli a jeho
předplatné se řeší samostatně.

**Předplatné AI služby** Tarif zvoleného poskytovatele určuje dostupné
modely a limity. Je oddělený od oprávnění k repozitářům v GitHubu.

**Tokeny** Jednotky, podle kterých se počítá využití AI. Spotřebovávají se
při čtení zadání i vytváření odpovědi; nejde o hesla ani přístupové klíče.

**Organizace** Oddělený pracovní prostor jedné firmy. Má vlastní lidi,
aplikace, data a přístupy.

**Team** Skupina lidí, kteří společně pracují na určité oblasti,
například na obchodu nebo produktu.

**Workspace** Část Organizace s aplikacemi pro každodenní práci.

**Modul** Jedna oblast vaší práce, třeba zakázky, web nebo receptury.
Drží pohromadě postup, podle kterého agenti pracují, data, se kterými se
pracuje, a aplikaci, ve které je vidíte a měníte. Moduly jsou například Mission
Control a Knowledgebase. Víc na stránce [Moduly](/cs/guide/modules/).

**Marketplace** Místo dole v Aplikacích se šablonami modulů. Šablona se do vaší
Organizace přidá jako vaše vlastní soukromá kopie. Od verze 0.1.21, vydané
13. listopadu 2026, nabízí šablony z veřejného seznamu Lazuria.

**Mission Control** Místo pro řízení práce. Uvidíte zde, co se řeší, kdo za
to odpovídá a co má následovat.

**Knowledgebase** Společný firemní notýsek s postupy a souvislostmi pro další
práci. Agent z něj může čerpat, pokud k němu má přístup a načte si příslušný
zápis. Obsah chatu se do něj neukládá automaticky.

**Integrace** Aplikace nebo služba připojená k Prostředí, třeba pošta nebo
kalendář. Připojujete ji vy v Aplikacích → Napojení; potom ji může používat každý
agent tohoto Prostředí. Odeslání nebo Publikace přes ni dál potřebuje váš
souhlas.

**Osobní Workspace** Váš soukromý pracovní obsah v Osobním Prostředí.
Slouží vám a vašemu Buddymu; není sdíleným úložištěm Organizace.
V technických zdrojích se pro něj používá název Personalspace.

**Kolega** Uživatel v Organizaci. Co smí, určují jeho role a Teamy.

**AI Kolega** Starší označení dlouhodobé AI role. Automatizace dnes
popisujeme jako práci agentů v Pracovním Prostředí, za kterou odpovídá
uživatel. Název role sám žádná oprávnění neuděluje.

**Henry** Jméno Pracovního Prostředí Organizace s automatizacemi. Pracuje
v něm tým botů pod personou Organizace a odpovídá za něj jeden odpovědný
uživatel. Není to samostatný druh Prostředí.

**Buddy** Jméno osobního produktu Lazuria a vašeho osobního AI zástupce.
Buddy patří k vašemu Osobnímu Prostředí a jedná jen ve vašich právech
a v rámci mandátů, které mu dáte. Platby, tajné údaje, změny přístupů
a merge nebo Publikace mimo výslovný mandát vždy potřebují váš souhlas
s přesně tímto krokem. Otevřete ho z postavičky vpravo
dole na stránkách Lazuria ve vašem Osobním Prostředí: má vlastní vlákno v Lazurio Chatu
a pracuje ve složce `~/Buddy` s nástroji a zdrojem
AI vašeho Prostředí, bez vlastního přihlášení. Znamení na
postavičce ukazuje, co se děje: bez značky je klid, „?“ znamená, že na vás čeká
otázka, tečka, že odpověděl, a „!“, že něco selhalo; šedá postavička
s přeškrtnutou značkou znamená, že jeho stav teď nejde přečíst. Jeho jméno a to,
jak vás oslovuje, nastavíte v Nastavení → Buddy.

**Prompt** Zadání, které napíšete AI. Například: „Připravte mi přehled
nezaplacených faktur a vysvětlete, co mám řešit jako první.“

**Spustit** Zapnout aplikaci, aby ji bylo možné používat.

**Otevřít** Přejít do vybrané aplikace. Pokud ještě neběží, Lazurio ji
může nejprve spustit.

**Zastavit** Vypnout aplikaci spuštěnou v Prostředí. Její data se tím nemažou.

**Synchronizovat** Načíst aktuální stav projektů a aplikací, abyste
pracovali s nejnovějšími změnami.

</div>

## Pokročilé pojmy

<div class="lz-glossary">

**Uživatel** Člověk, se kterým a pro kterého agenti pracují a který má poslední
slovo. Agenti jednají jeho jménem v jeho živých oprávněních a v rozsahu zadání.
Samotné slovo uživatel roli neoznačuje. Když má někdo dostat roli „admina“
nebo „uživatele“, vždy se upřesní, jestli jde o Organizaci, nebo o kterou
aplikaci.

**Role** Pojmenovaný přístup člověka na jedné úrovni: v Organizaci, v modulu,
v aplikaci nebo v Prostředí. Píše se s velkým písmenem a vždy s úrovní, třeba
Admin Organizace nebo Uživatel aplikace. Samotný název role nic neopravňuje;
rozhoduje skutečný přístup.

**Vlastník Organizace** Vlastní GitHub Organization, ve které Organizace
žije (na GitHubu role owner). Jmenuje a odvolává Adminy Organizace. Sám tím
do Prostředí přístup nemá.

**Admin Organizace** Spravuje členy, Teamy, přístupy a Prostředí Organizace;
tím ale nezískává přístup do cizího Personalspace ani do ničího Osobního
Prostředí. Správní úkony, třeba schvalování zařízení a odpovědi na
žádosti, dělá jen jmenovaný Admin Organizace; Vlastník Organizace ho
nezastupuje (od 18. 11. 2026). Podle plánu bude tuto roli v Lazuriu přidělovat Vlastník Organizace.

**Člen Organizace** Každý další člověk v Organizaci. Co smí, plyne z jeho
rolí v modulech a aplikacích. Cílově ho určuje členství v Lazuriu, které účet
na GitHubu nepotřebuje; zatím rozhoduje živé členství v GitHub Organization.
Podle [rozhodnutí 0236](https://github.com/Lazurio/LazurioPlatform/blob/cfbd1b3cf2887f4f254f2fa63a20f5f90e8ef26f/docs/decision-register.md#0236--mission-control-is-every-members-each-organization-member-reads-it-and-proposes-through-issues) má každý Člen Organizace v jejím Mission Controlu mít aspoň roli Čtenář modulu a návrhy podávat jako issues (zatím nenasazené).

**Čtenář modulu** Čte zdrojový kód modulu a nic nemění. Na GitHubu oprávnění
`pull`. Podle rozhodnutí 0249 (zatím nenasazeného) z člověka dělá i Uživatele
aplikace, pokud Admin Organizace tento automatický vstup nevypnul.

**Přispěvatel modulu** Staví modul a navrhuje změny. Na GitHubu oprávnění
`push` v repozitáři, který smí mít pravidla větví.

**Správce modulu** Navíc smí mergovat do chráněné `main` modulu podle
pravidel repozitáře; publikace potřebuje samostatné oprávnění (rozhodnutí 0249). Na
GitHubu oprávnění `maintain`, nebo `push` tam, kde repozitář pravidla větví
mít nemůže. Slovem Správce označuje Lazurio jen tuto roli.

**Přístup k modulu** Nastavení, které drží roli člověka nebo Teamu v modulu.
Samo roli neoznačuje. Kdo žádnou roli v modulu nemá, k modulu přístup nemá.

**Admin aplikace** Role v aplikaci modulu, rozhodnutá a zatím nenasazená
(rozhodnutí 0231). Co smí, určuje pravidlo Organizace v kódu modulu. Bez dalšího nastavení je Adminem aplikace Admin Organizace a ve vývojové verzi
ten, kdo má celé Prostředí, kde běží. Adminem aplikace je i Přispěvatel modulu
a Správce modulu, pokud Admin Organizace tento automatický vstup nevypnul
(rozhodnutí 0249).

**Uživatel aplikace** Druhá role v aplikaci modulu, také zatím nenasazená. Co
smí, určuje také pravidlo Organizace v kódu modulu.

**Přidělený uživatel** Člověk, kterému je přidělené Pracovní Prostředí.

**Servisní vstup** Vstup do Prostředí pro někoho jiného, než je jeho
Přidělený uživatel. Není to role. Podle rozhodnutí 0247, které je schválené
a zatím není nasazené, bude mít Admin Organizace servisní vstup do každého Pracovního
a Týmového Prostředí své Organizace, nikdy do Osobního Prostředí: otevírá ho
s důvodem, vstup vede přes nahrávací vstupní bod a ve výchozí úrovni Admin
jen pozoruje. Kdokoli jiný ho má jen tehdy, když mu ho někdo udělí pro jedno
Prostředí.

**Persona** Účet agenta Organizace, třeba Henryho. Nikdy neoznačuje roli
člověka.

**Principál** Označení odpovědné identity ve starších zdrojích Lazuria.
Aktuální texty mluví o uživateli jako o člověku, který práci zadává a má
poslední slovo.

**Task Agent** Pracovní relace AI nástroje pro konkrétní úkol. Nemá vlastní
oprávnění; používá přístupy dostupné v Prostředí a řídí se zadáním uživatele.

**Skill** Uložený návod pro agenta k určitému typu práce, například přípravě
prezentace nebo kontrole změn. Může obsahovat instrukce, šablony a skripty.
Nenahrazuje kontrolu výsledku.

**MCP server** Spojení, přes které může AI používat konkrétní nástroj nebo
pracovat s jeho daty, například s GitHubem. Sám AI nedává další oprávnění —
použije jen přístupy dostupné v Prostředí.

**Opatrovník** Ve starších zdrojích určený člověk, který pomáhá s obnovou
nebo servisním zásahem u AI Kolegy. Tato role sama neuděluje obecný přístup.

**Draft** Rozpracovaný návrh, který ještě není oficiální. Můžete ho
kontrolovat, měnit nebo zahodit.

**Publikace** Okamžik, kdy se Draft stane oficiálním nebo viditelným
ostatním, třeba merge pull requestu nebo odeslání e-mailu či zprávy. Agent ji
provede pouze po výslovném souhlasu uživatele; co smí publikovat, určují jeho
živá práva.

**Handoff** Závěr práce agenta: odkaz na ni, co Publikace zavede, co agent
ověřil, a otázka, kdo změny publikuje.

**Release** Oficiální vydání označené verze produktu nebo aplikace,
například nové verze pro zákazníky.

**Pull request (PR)** Návrh změn čekající na kontrolu a schválení před
zařazením do oficiální verze.

**Draft pull request** Pull request, který je ještě rozpracovaný. GitHub ho
nikomu nedovolí mergnout, dokud ho někdo nepřepne na Ready for review.
Agenti v Lazuriu ho otevírají hned, jak začnou na změně pracovat; kde plán
GitHubu pro repozitář Drafty nenabízí, otevřou běžný pull request a do jeho
popisu napíšou, že je práce rozpracovaná.

**Review** Kontrola pull requestu někým jiným než autorem, než se mergne.
U chráněné větve může GitHub schvalující review vyžadovat.

**Main** Hlavní, aktuálně platná verze projektu. Rozpracované změny se do ní
dostanou až po potřebných kontrolách.

**Worktree** Oddělená pracovní kopie projektu. Agent nebo vývojář v ní může
bezpečně připravovat změny bez zásahu do hlavní verze.

**Productionspace** Technická část Organizace pro zdrojové kódy a systémy,
které nejsou běžnými pracovními aplikacemi.

**Folder (Lazurio Folder)** Složka v Prostředí, ve které Lazurio drží
instrukce, manuály a skilly pro agenty, vedle vašich Organizací. Každé nové
vlákno v Chatu začíná v ní. Soubory v ní generuje Lazurio, takže ruční
úprava v nich zablokuje jejich aktualizace.

**Bun** Technický nástroj používaný k instalaci, spouštění a testování
aplikací. Pokud nejste vývojář, obvykle s ním nemusíte pracovat přímo.

**Machine** Technická hranice pro zabezpečení, přístupy a obnovu. U Prostředí je to jeho virtuální počítač s Linuxem.

**Přístup** Skutečné oprávnění něco zobrazit nebo změnit. Oprávnění
k repozitářům určuje GitHub. Samotný název role přístup neuděluje.

</div>

Pojmenování odpovídá veřejným [rozhodnutím Lazuria](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md),
zejména 0170, 0207 a 0266, 0169 pro Henryho a 0089 pro Buddyho.
Názvy rolí určuje [rozhodnutí 0234](https://github.com/Lazurio/LazurioPlatform/blob/7db84856de0181645884f18893aa9579804c20eb/docs/decision-register.md#0234--the-names-of-access-roles-one-vocabulary-for-every-text-screen-and-agent)
(anglicky); dřívější názvy Builder, Steward a User už role neoznačují.
Konkrétní instalace může používat starší popisky; technické názvy a příkazy
zůstávají přesné. Pojmy krok za krokem používá [Úvodní kurz](/cs/guide/course/).
