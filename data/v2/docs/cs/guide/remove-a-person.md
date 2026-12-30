---
title: "Když z Organizace někdo odejde"
description: "Jak Admin Organizace odebere člověku přístup v síti jedním potvrzením, co se tím zavře, co musí udělat dál a jak postupovat, když síť neodpovídá."
stableId: lazurio-doc-guide-remove-a-person
locale: cs
summary: "Jak Admin Organizace odebere člověku přístup v síti jedním potvrzením, co se tím zavře, co musí udělat dál a jak postupovat, když síť neodpovídá."
updatedAt: "2026-12-30"
reviewedAt: "2026-12-30"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-environment-access-model
  - lazurio-decision-register-access-0245-0247
  - lazurio-github-identity
audience:
  - decision-maker
  - it-admin
  - agent
---

Když někdo odejde, potřebujete ho rychle a spolehlivě odříznout od firemních Prostředí. Admin Organizace to udělá na stránce zařízení jedním potvrzením. Síť člověka odpojí ze všech jeho zařízení najednou, i když má zrovna něco otevřené.

**Kde to najdete.** Odebrání je na stejné stránce, kde schvalujete zařízení, v části **Lidé v Organizaci**. Pokud tam tuto část nevidíte, vaše Organizace ji zatím nemá zapnutou. V tom případě požádejte o odebrání provozovatele své sítě.

## Odebrání krok za krokem

1. **Otevřete stránku zařízení** své Organizace ze schváleného počítače a najděte část **Lidé v Organizaci**.
2. **U člověka klikněte na Odebrat přístup.** Stránka nejdřív ukáže, kterých zařízení se to týká a co se stane. Zatím se nic nezměnilo.
3. **Klikněte na Odebrat a potvrdit klíčem** a potvrďte to svým bezpečnostním klíčem.
4. **Počkejte na výpis.** Teprve když se objeví **Přístup odebrán** a čas, od kdy to v síti platí, je hotovo. Pod ním je **Co se zavřelo** a **Co ještě zbývá**.

Admina Organizace takto odebrat nejde, ani sám sebe. Roli mu nejdřív odebere Vlastník Organizace.

**Stránka napsala, že neví, jestli se odebrání zapsalo?** Načtěte ji znovu a podívejte se, co je u člověka v seznamu. Pokud u něj odebrání není, zopakujte ho.

## Co se zavře a co ne

| Zavře se hned | Nezavře se samo |
| --- | --- |
| Otevřená okna Prostředí vaší Organizace a nová přihlášení ze všech jeho zařízení | Úkol, který agentovi zadal dřív: doběhne v jeho Pracovním Prostředí, ale on se k výsledku nedostane |
| SSH do Prostředí Organizace | Jeho Pracovní Prostředí: běží dál, dokud ho Vlastník Organizace nenechá vypnout |
| Propojení z jeho Osobního Prostředí do Organizace | Telefon spárovaný přes aplikaci ChatGPT: funguje, dokud Pracovní Prostředí běží |
| Schválení nového zařízení: dokud odebrání platí, žádné mu schválit nepůjde | Repozitáře a Team na GitHubu |
| | Stažené soubory a hesla, která viděl |

Do jiných Organizací se člověk dostane dál. Jeho Osobní Prostředí zůstává jeho a kolegům se nic nezmění.

## Co udělat potom

1. **GitHub.** Vlastník Organizace odebere člověka z Teamů a z Organizace. Zavřou se mu tím repozitáře a do 5 minut i web Prostředí, do kterých se dá dostat mimo tuto síť.
2. **Pracovní Prostředí.** Až doběhne rozpracovaná práce, požádejte Vlastníka Organizace, ať ho nechá vypnout. Data v něm zůstanou. Když to nesnese odklad, může se vypnout hned.
3. **Autonomní Prostředí.** Pokud za některé odpovídal, určete jiného odpovědného člověka.
4. **Hesla.** Změňte důležitá hesla a klíče, ke kterým měl přístup.

## Když se člověk vrátí

Odebrání zruší jen Vlastník Organizace: změnou v nastavení Organizace člověka odebere ze seznamu členů a další změnou ho znovu přidá. Každé jeho zařízení pak schválíte znovu. Vypnuté Pracovní Prostředí se zatím zpátky zapnout nedá, člověk dostane nové.

## Když síť neodpovídá

Místo seznamu uvidíte **Síť teď neodpovídá**, nebo se stránka neotevře vůbec. Do té doby platí poslední pravidla: otevřená spojení běží dál a nová projdou. Když přístup musíte odebrat hned, postupujte v tomto pořadí:

1. **Web.** Vlastník Organizace odebere člověka z Teamu a z Organizace na GitHubu. Pokud vstupuje přes Lazurio účet, odeberte mu v Přehledu Organizace i přidělení, roli nebo členství. Web se zavře do 5 minut.
2. **SSH, propojení a rozběhnutá práce.** Zavolejte provozovateli serveru, ať vypne Pracovní Prostředí toho člověka. Data zůstanou.
3. **Týmové Prostředí.** SSH toho člověka do něj do obnovení sítě zůstává. Když to nesnese odklad, provozovatel serveru vypne Týmové Prostředí pro všechny.
4. **Až síť poběží,** odeberte člověka běžným postupem a zkontrolujte výpis **Co se zavřelo**.

Uložte si kontakt na provozovatele serveru někam mimo Lazurio, ať ho máte po ruce i při výpadku.

## Souvisí

- [Schválení zařízení](/cs/guide/device-approval/), i co dělat, když se jen ztratilo zařízení
- [Jak požádat Admina Organizace](/cs/guide/ask-the-admin/)
