---
title: "Bezpečnost a podklady k ověření"
description: "Veřejné zdroje k produktovým a bezpečnostním tvrzením a hranice jejich platnosti."
stableId: lazurio-doc-public-evidence
locale: cs
summary: "Veřejné zdroje k produktovým a bezpečnostním tvrzením a hranice jejich platnosti."
updatedAt: "2026-12-29"
reviewedAt: "2026-11-06"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-user-roles-current
  - lazurio-onboarding-decision-register
  - lazurio-external-apps-0162
  - lazurio-decision-0162
  - lazurio-platform-folder-manual
  - lazurio-platform-readme-release
  - lazurio-license
  - lazurio-platform-license
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-secret-custody
  - lazurio-buddy-gen4-folder
  - lazurio-environment-0266
  - lazurio-organization-root-standard
audience:
  - it-admin
  - decision-maker
  - builder
  - agent
---

Porovnejte tyto veřejné zdroje s vydáním a opatřeními ve svém Prostředí.
Samotné zdroje nedokládají bezpečnost nasazení ani nenahrazují nezávislý audit.

## Podoba produktu a jeho zralost

K 29. prosinci 2026 popisuje [README](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/README.md) jednotlivá vydání a uvádí stav
„release candidates“ (kandidáti na vydání). Podle [rozhodnutí 0266](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L2209-L2237)
běží Lazurio v Prostředí s Linuxem. Podrobnosti najdete v [Nasazení a provozu](/cs/deployment-operations/).

Lazurio Platform používá licenci [Elastic License 2.0](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/LICENSE). Na Apache se automaticky nepřevádí.
Nabízet třetím stranám hostovanou nebo spravovanou službu, která zpřístupňuje
podstatnou část funkcí nebo funkcionality softwaru, vyžaduje samostatnou
smlouvu s poskytovatelem licence, i když je služba zdarma. Popis rozsahu
licence výslovně uvádí, že nejde o zákaz každého hostingu: osobní i interní
firemní použití, včetně pronajatého serveru nebo nasazení v interním cloudu,
je za podmínek licence povolené ([rozsah a oznámení](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/docs/licensing.md)).

## Identita a oprávnění

Současné [názvosloví uživatele a agentů](https://github.com/Lazurio/LazurioPlatform/blob/4681f49720fa7a6a7ceaac6ec07f8bd05d4e2193/docs/decisions.md#f30--the-operator-replaces-the-principal)
označuje jako uživatele člověka, se kterým a pro kterého agenti pracují. Má
poslední slovo. Podle [rozhodnutí 0089](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/docs/decision-register.md#0089--buddy-is-the-persons-trusted-personal-representative)
(anglicky) ho Buddy zastupuje v jeho oprávněních a v mandátech, které mu dá.
Task Agent je dočasná pracovní relace a nemá vlastní nezávislá oprávnění. Prompt nemůže udělit přístup k repozitáři ani schopnost poskytovatele:
rozhodující jsou živá oprávnění v GitHubu, operačním systému a jednotlivých
službách.

Agent může použít soubory a přihlášení dostupné jeho procesu. Pravidla
Lazuria určují, kdy je to dovoleno; technická omezení zajišťují operační
systém, poskytovatel a případný sandbox AI nástroje. V Prostředí Lazuria
pracují agenti s plným přístupem a bez sandboxu: podle
[rozhodnutí 0172](https://github.com/Lazurio/LazurioPlatform/blob/fe72f68721e3f9968e8e52cee390af106f4e319c/docs/decision-register.md#0172--agents-work-with-full-access-the-environment-is-the-boundary)
(anglicky) je hranicí Prostředí.

## Hranice Prostředí a Organizace

Podle [rozhodnutí 0266](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L2209-L2237) se přístup vztahuje na celé Prostředí.
Každá Organizace má vlastní organizaci na GitHubu a oprávnění k repozitářům.
Když více Organizací sdílí jedno Prostředí, proces se stejnými právy k souborům může
číst napříč jejich adresáři. Kde to nesmí být možné, použijte samostatná
Prostředí nebo rovnocenné oddělení.

Personalspace patří jednomu uživateli. Není to společné úložiště Organizace
ani zkratka pro přesun firemních dat přes přístupové hranice. Jde o hranici
přístupu a procesu; bez dalšího opatření konkrétního nasazení se nemá popisovat
jako kryptografické oddělení.

## Návrh a zveřejnění

[Pravidlo Publikace](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L343-L349)
rozlišuje Návrh — vratnou, upravitelnou práci — a Zveřejnění, tedy okamžik, kdy
se výsledek stává účinným navenek nebo se těžko vrací. Agent smí vytvořit větev,
commit a pull request, pokud mu to dovolují práva repozitáře. Zveřejnění do
chráněné větve může GitHub technicky bránit pomocí oprávnění, povinných kontrol
a review. Odeslání zprávy nebo změna nastavení u jiného poskytovatele závisí na
jeho skutečných kontrolách a na klientovi; tam, kde technická závora neexistuje,
je výslovné schválení pouze procesní pravidlo.

## Externí aplikace a přihlašovací údaje

Každá připojená aplikace má právě jednu cestu: vlastní nástroj, Executor
Prostředí, nebo Composio tam, kde je povolené, a agenti je používají v tomto
pořadí ([Integrace ve vydání v0.1.22](https://github.com/Lazurio/LazurioPlatform/blob/4e9c6b9bc25b4bc22d8555e1a2364a90dce8acbd/docs/integrations.md#the-path-rule)). Aplikaci připojuje
uživatel sám; agent připojení nikdy sám nezahajuje a vlastní MCP server patří
do Executoru jen na výslovný pokyn uživatele.

Composio je jedinou povolenou výjimkou ze zákazu sdílených brokerů a musí být
pro dané Prostředí povolené. Uchovává tokeny a zpracovává obsah volání;
propojení patří účtu a organizaci v Composiu, nikoli automaticky jednomu
zařízení. Nové konektory ChatGPT nebo claude.ai, jiné sdílené brokery
a scraping či cookie-session servery rozhodnutí 0162 nepovoluje. Aplikace a konektory ChatGPT
v harnessu agenti podle pravidla nepoužívají, dokud je nepovolí Organizace,
v Osobním Prostředí uživatel. V Prostředí na serveru pravidlo Lazurio podpírá
dvěma nastaveními v konfiguraci Codexu; aplikace zapnutá jménem a konfigurace,
kterou neumí přečíst, zůstávají beze změny a Lazurio je hlásí.

Přístup k zápisu není souhlas se zveřejněním. OAuth token může použít proces,
který na něj dosáhne; schvalování v MCP neomezuje automaticky CLI ani shell.
Podrobnosti a otevřené otázky uvádí [návod k propojení aplikací](/cs/environment-app-connections/).

Přihlašovací údaje udržujte mimo Git. Ověřte [identitu Prostředí v trezoru](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L903-L909)
a [standard kořenového repozitáře Organizace](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/organization-root-standard.md). Zvlášť prověřte
šifrování, obměnu údajů, zálohy a reakci na incident.

## Lokální a hostované služby

Naslouchání na adrese místní smyčky (loopback) neověřuje totožnost volajícího.
Ke službě se mohou dostat další procesy v Prostředí. U každé zapnuté služby
zapište provozovatele, identitu, úložiště, síťovou cestu, zpracovatele, logy,
dobu uchování, zálohy a pravidla mazání.

Buddy běží v Osobním Prostředí jako vlákno v Chatu, které pracuje ve složce `~/Buddy` s nástroji
tohoto Prostředí
([zdroj v Lazurio Platform 0.1.24-rc.10](https://github.com/Lazurio/LazurioPlatform/blob/4b42340a72078150340eb9d08e1f8ef325ffee6d/src/folder/buddy-gen4.ts), anglicky).
Uveďte ho jako součást tohoto Prostředí, pod jeho provozovatelem a jeho
kontrolami.

## Co tyto podklady nedokazují

- Nepotvrzují konkrétní nasazení zákazníka ani to, že má kontroly skutečně
  zapnuté.
- Nedávají univerzální příslib retence, trénování modelů ani regionu zpracování.
- Nezaznamenávají každé přečtení lokálního souboru, prompt ani volání API.
- Nemění adresáře Organizací v jednom Prostředí v tvrdě oddělené tenancy.
- Neztotožňují procesní schválení s technickou kontrolou poskytovatele.

Pro promítnutí těchto podkladů do schválení konkrétního nasazení použijte
[přehled pro správce IT](/cs/it-administrators/).
