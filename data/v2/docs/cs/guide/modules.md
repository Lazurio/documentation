---
title: "Moduly"
description: "Co je modul, kde ho najdete, jak vzniká, kdo ho dostane a kde leží jeho data."
stableId: lazurio-doc-guide-modules
locale: cs
summary: "Co je modul, kde ho najdete, jak vzniká, kdo ho dostane a kde leží jeho data."
updatedAt: "2026-12-17"
reviewedAt: "2026-11-05"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-platform-module-standard
  - lazurio-platform-module-parts-f14
  - lazurio-platform-decision-f52
  - lazurio-platform-content-sync
  - lazurio-platform-new-module-tile
  - lazurio-platform-module-texts
  - lazurio-platform-prompt-handoff
  - lazurio-platform-release-v0-1-20
  - lazurio-platform-release-v0-1-21
  - lazurio-platform-marketplace
  - lazurio-marketplace-registry
  - lazurio-template-adoption
  - lazurio-platform-stack-profiles
  - lazurio-platform-register-modules
  - lazurio-platform-folder-manual
  - lazurio-decision-0234-role-names
  - lazurio-platform-apps-tile
  - lazurio-platform-module-data-mounts
  - lazurio-platform-preview-data
  - lazurio-module-kit-data-writer
  - lazurio-platform-module-save
audience:
  - decision-maker
  - builder
  - agent
---

**Modul je jedna oblast vaší práce, třeba zakázky, web nebo receptury.
Drží pohromadě postup, podle kterého agenti pracují, data, se kterými se
pracuje, a aplikaci, ve které je vidíte a měníte.**

<figure class="lz-diagram">
  <video controls playsinline preload="none" poster="/videos/modules-cs.webp" aria-describedby="modules-video-words">
    <source src="/videos/modules-cs.mp4" type="video/mp4" />
  </video>
  <figcaption id="modules-video-words">Modul je jedna oblast vaší práce. Postup, data a aplikace v jednom balíčku. Agenti pracují podle postupu, lidé v aplikaci. Admin Organizace rozhodne, kdo modul dostane. Nový postavíte s agentem, nebo ze šablony.</figcaption>
</figure>

## Tři části modulu

| Část | Pro koho | Co to je |
| --- | --- | --- |
| **Postup** | agenti | Jak se v oblasti pracuje: kroky, pravidla a návody, podle kterých se agenti řídí. |
| **Data** | lidé i agenti | Záznamy a obsah oblasti: zakázky, stránky webu, receptury. |
| **Aplikace** | lidé | Obrazovka, ve které data vidíte a měníte: přehled, formulář, nástěnka, web. Modul může začít i bez ní. |

Pod těmito třemi částmi je repozitář na GitHubu. Změny v modulu mají historii
a jdou vrátit, takže se nebojte zkoušet. Neplatí to pro záznamy v databázi ani
pro to, co agent odeslal ven, třeba e-mail.

## Příklad, který má každá firma

Vezměte si **web firmy**. Postup říká, jak píšete texty a jaké používáte barvy.
Data jsou stránky, texty a obrázky. Aplikace je web sám a jeho náhled. Proto
agentovi stačí poslat snímek obrazovky a napsat „oprav tuhle větu“: modul webu
mu řekne, kde text leží a jak změnu publikovat.

Další dva příklady:

- **Zakázky:** postup přijetí zakázky, zakázky samotné a jejich přehled.
- **Finance bez aplikace:** postup a tabulky. Aplikaci přidáte, až ji budete
  chtít.

Modul není složka. I modul bez aplikace má svůj postup a data a agenti s nimi
pracují.

## Kde modul najdete

Otevřete **Apps**. V části **Workspace** najdete moduly, ke kterým má vaše
Prostředí přístup. Pokud máte přístup k vydané aplikaci Organizace (PROD),
dlaždice ji otevře. Jinak může otevřít aplikaci z vašeho Prostředí.

I ve STAGING a DEV můžete změnit skutečná data. Jak poznat jednotlivé verze,
vysvětluje stránka [Verze aplikace: DEV, STAGING a PROD](/cs/guide/app-versions/).

Když Kolega zmíní modul, který nevidíte, možná k němu nemáte přístup. Zeptejte
se Admina Organizace.

## Jak modul vzniká

**S agentem.** V Aplikacích v části **Workspace** zvolte **Nový modul**. Krátký
dialog vysvětlí, co je modul, a zeptá se, co má řešit; popíšete to vlastními
slovy. Tlačítko **Otevřít v Chatu** pak otevře Chat v novém vlákně se zadáním,
zatím neodeslaným. Agent se doptá na to, co mu chybí, a technické věci zvolí
sám. Ukáže vám plán a modul založí až po vašem souhlasu.

Kdo to může udělat, záleží na tom, kam modul patří:

- **V Organizaci zakládá moduly Admin Organizace.** Z modulu se stane soukromý
  repozitář Organizace.
- **Když Adminem Organizace nejste,** uvidíte dlaždici **Nový modul** ztlumenou,
  se zámkem a řádkem „Zakládá Admin Organizace“. Otevře stejný dialog: popíšete,
  co potřebujete, a agent z toho připraví žádost pro Admina Organizace a před
  odesláním vám ji ukáže. V Týmovém Prostředí tato dlaždice není; tam
  [požádejte Admina Organizace](/cs/guide/ask-the-admin/).
- **V Osobním Prostředí si zakládáte moduly sami.** Stejnou dlaždici najdete ve
  svém osobním prostoru. Z modulu se stane soukromý repozitář na vašem vlastním
  GitHub účtu. Patří jen vám a do žádné Organizace nejde.

**Ze šablony.** Od verze 0.1.21, vydané 13. listopadu 2026, nabízí
**Marketplace** dole v Aplikacích šablony z veřejného seznamu Lazuria, třeba
Mission Control, Design System a Presentations. Nová šablona se v něm objeví
i bez nového vydání Lazuria. Tlačítko **Přidat do Organizace** předá zadání
vašemu agentovi, který vám ukáže plán a připraví soukromou kopii ve vaší
Organizaci. Založí ji i tady Admin Organizace: když jím nejste, tlačítko
v dialogu se jmenuje **Požádat Admina Organizace** a agent mu připraví žádost.

Ať modul vznikne jakkoli, je to váš modul. Začněte malou první verzí. Modul
roste dalšími zadáními v Chatu.

## Jak se modul mění

Napište do Chatu, co chcete změnit. Agent změnu připraví a ukáže vám ji v panelu
vpravo. Když vám vyhovuje, napište „publikuj“. Na GitHub nikdo chodit nemusí.
Poslední krok vysvětluje [Kontrola a Publikace](/cs/guide/course/review/).

## Kdo modul dostane a kdy se objeví

Organizace sdílí moduly po Teamech. Admin Organizace rozhoduje, které Teamy
k modulu dosáhnou, a to v Přehledu Organizace nebo přímo na GitHubu. Přístup
Teamu k modulu má úroveň, jednu z rolí v modulu: Čtenář modulu, Přispěvatel
modulu nebo Správce modulu (rozhodnutí 0232 a 0234). Modul se
doručuje do Prostředí: co v Prostředí není, to v Aplikacích nevidíte a agent tam nepřečte.
Jméno modulu ale agent vidět může v manifestu Organizace.

Rozhoduje, co v Prostředí opravdu leží. Kdo má plný přístup do sdíleného Prostředí,
pracuje i s jeho moduly, i když sám přístup k modulu nemá. Co se stane po odebrání přístupu, záleží na Prostředí. V Pracovním Prostředí
přiřazeném člověku Lazurio kopii modulu smaže i s neuloženou prací, jakmile
dvě kontroly po sobě potvrdí, že přístup skončil. V Týmovém Prostředí,
v Henrym a na vašem počítači kopie zůstane: agent v něm ji přečte a jen se
přestane aktualizovat.

Od verze 0.1.20 k vám modul dorazí sám, jakmile k němu máte přístup. Lazurio se ho
pokusí stáhnout do vašeho Prostředí při startu a potom každou hodinu, takže se
v Aplikacích obvykle objeví do hodiny a nikdo nemusí nic instalovat. Je to pokus, ne
záruka. Když nejde aktualizovat kopii kořenového repozitáře Organizace ve vašem
Prostředí nebo když GitHub operaci odmítne či se nepovede, modul nedorazí a Lazurio
to zkusí znovu v dalším kole. Když očekávaný modul nepřichází, zeptejte se Admina
Organizace.

Jinak je to ve dvou případech:

- **Týmové Prostředí** nový modul tímto způsobem nedostane. Požádejte Admina
  Organizace.
- **Modul vyhrazený Adminům Organizace** sám nedorazí ani jim. Instaluje se zvlášť.

Osobní modul zůstává ve vašem Osobním Prostředí.

## Moduly, Soubory a Integrace

| | Co to je | Co to pro vás znamená |
| --- | --- | --- |
| **Modul** | Sdílená oblast práce vaší Organizace. | Má historii a k lidem se dostává podle přístupů. |
| **Soubory** | Složka Dokumenty jednoho Prostředí: pracovní stůl, na kterém agentům předáváte podklady a od nich si berete hotové soubory. | Zůstává v tomto jednom Prostředí a nemá historii změn. |
| **Integrace** | Cizí aplikace, kterou agenti používají zvenku, třeba e-mail nebo kalendář. | Pracujete s tím, co připojení nabízí. Kód aplikace není váš. |

Dvě pravidla, která doporučujeme:

- Co má sdílet tým nebo přežít jedno Prostředí, patří do modulu.
- Vlastní modul se vyplatí, když chcete vlastní postup a aplikaci. Integrace,
  když většinu práce zvládne hotová aplikace.

## Kde leží data

Moduly se liší tím, kde mají data. Vybírat nemusíte: agent zvolí nejjednodušší
místo, které stačí, a modul se posune dál, až když to používání opravdu
potřebuje.

| Kde data leží | Kdy se to hodí | Příklad |
| --- | --- | --- |
| Přímo v aplikaci | Modul nemá vlastní záznamy. | Sada prezentací |
| Vedle aplikace ve stejném repozitáři | Obsahu je hodně, mění se občas a upravují ho agenti. | Tato dokumentace |
| Ve vlastním datovém repozitáři | Záznamy se mění denně a chcete historii a schvalování. Změna počká, až ji člověk publikuje. | Plány v Mission Controlu |
| V databázi na serveru vaší Organizace | Zapisuje mnoho lidí najednou, přístup se liší uvnitř dat nebo se musí dát smazat osobní údaje. **Rozhodnuto, zatím není k dispozici.** | CRM celého obchodu |

Stejnou tabulku s technickými názvy pro IT najdete v části
[Architektura](/cs/architecture/).

## Časté otázky

**Když modul používá dvacet lidí, jsou data dvacetkrát?**
Ne. Zdroj je jeden, na GitHubu. Každé Prostředí s přístupem má jeho kopii
a Lazurio ji pravidelně aktualizuje.

**Má každý svůj repozitář, nebo je jeden pro celou Organizaci?**
Ani jedno. Organizace má jeden kořenový repozitář a každý modul má vlastní.
Lidé pracují s kopií ve svém Prostředí.

**Jsou to naše vlastní moduly, nebo ty vaše?**
Vždycky vaše. I šablona se přidá jako vaše vlastní soukromá kopie.

**Je stránka Aplikace něco jiného než modul?**
Ano. Na stránce Aplikace v Lazuriu moduly najdete. Modul je to, co otevře
její dlaždice.

**Musím nový modul přesunout do nějaké složky?**
Ne. Agent ho založí na správné místo a v Aplikacích se objeví sám.

**Postaví jedno zadání celé CRM?**
Najednou ne. Zadejte malou první verzi, která dělá dobře jednu věc, a v Chatu
ji pak rozšiřujte.

**Musím kvůli změně modulu něco mergovat na GitHubu?**
Ne. Napište změnu do Chatu, zkontrolujte ji v panelu vpravo a napište
„publikuj“.

**Dosáhne agent na naši stávající databázi nebo jiný systém?**
Ano, jako Integrace, pokud se k systému dá připojit. Podrobnosti pro IT jsou
v části [Architektura](/cs/architecture/#modul-nebo-integrace).
