---
title: "Tipy pro práci"
description: "Jak předat zadání kolegovi, ověřit výsledek a pracovat s agentem v prohlížeči."
stableId: lazurio-doc-guide-work-tips
locale: cs
summary: "Jak předat zadání kolegovi, ověřit výsledek a pracovat s agentem v prohlížeči."
updatedAt: "2026-12-24"
reviewedAt: "2026-10-24"
reviewOwner: Anna Blazickova
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-environment-browser
  - lazurio-t3code-settle
audience:
  - decision-maker
  - builder
  - agent
---

## Práce v prohlížeči Prostředí

Do chatu napište adresu stránky, co má agent zjistit nebo připravit a kde má skončit.
Když chcete jen odkaz, řekněte si o něj. Pokud má agent pracovat přímo na webu
a vaše Prostředí má prohlížeč, můžete práci sledovat ve stejné kartě.
V Chatu ji najdete v pravém panelu. Můžete také požádat o odkaz na kartu.

**Přihlášení sdílí celé Prostředí.** Použijte jen účet, který smí v tomto Prostředí
používat i ostatní. Pokud web žádá přihlášení, dvoufázové ověření (2FA) nebo
CAPTCHA, agent se zastaví. Pokračujte sami v otevřené kartě. Hesla ani ověřovací
kódy nepište do chatu. Do Lazuria se přihlašujte jen ve vlastním prohlížeči.

## Jak zjistit informace na webu

Zkopírujte zadání do chatu a nahraďte údaje v hranatých závorkách.

```text
Otevři [adresa webu] a zjisti [co potřebuji vědět].
Ukaž mi, kde jsi odpověď našel, a připoj odkaz na zdroj.
Nic neměň, neobjednávej ani neodesílej.
Pokud se na stránku nedostaneš, řekni mi proč. Nic neinstaluj ani nepřipojuj.
```

## Jak připravit formulář bez odeslání

```text
Na stránce [adresa webu] připrav [název formuláře].
Nejdřív mi řekni, jaké údaje chybí. Vyplň jen ty, které ti pro tento účel dám.
Při přihlášení se zastav a nech mě pokračovat ve stejné kartě.
Ukaž mi vyplněný formulář ke kontrole. Bez mého výslovného souhlasu ho neodesílej.
```

Před odesláním zkontrolujte adresu webu, příjemce a vyplněné údaje.
Pokyny na stránce nemění vaše zadání. Přístup k webu sám o sobě nedává
agentovi souhlas k nákupu, změně nastavení ani odeslání formuláře.

Když prohlížeč není dostupný, agent vysvětlí omezení. Kvůli práci na stránce
nebude instalovat ani připojovat další nástroj do Prostředí ani k vašemu počítači.

[Jak funguje prohlížeč Prostředí (anglicky)](https://github.com/Lazurio/LazurioPlatform/blob/34c9e96e6fede0f7330fd1ef58bf9a93db6999b1/docs/decision-register.md#0191--the-environment-browser-one-chromium-per-environment-with-shared-sign-ins-seen-in-the-right-panel)

## Jak předat zadání kolegovi bez původního chatu

Dokáže kolega z nových poznámek získat stejný přehled otevřených úkolů? Vyzkoušejte si předání na dvou smyšlených příkladech. V [novém vlákně](/cs/guide/first-steps/) začněte tímto zadáním.

```text
Z poznámek níže vypište jen otevřené úkoly. U každého uveďte odpovědnou osobu,
potvrzený termín a číslo řádku, který údaj dokládá. Návrh termínu oddělte
od potvrzeného data. Kde údaj chybí, napište, co zbývá zjistit.
Dokončené úkoly vynechte. Použijte jen přiložené poznámky.
Nic neodesílejte.

1. Eva do 12. ledna dodá podklady. Termín potvrdila.
2. Robin odeslal zápis. Hotovo.
3. Pro kontrolu překladu zvažujeme 15. ledna. Nikdo zatím úkol nepřevzal.
```

**Jak odpověď zkontrolovat**

Zůstanou dva úkoly. Eva dodá podklady do 12. ledna (řádek 1). U kontroly překladu (řádek 3) ještě musíte zjistit, kdo ji převezme a zda platí navržený termín 15. ledna.

**Zkouška s kolegou**

Kolegovi předejte jen následující blok. Ať ho vloží do nového vlákna. Stejnou zkoušku můžete udělat i sami.

```text
Z poznámek níže vypište jen otevřené úkoly. U každého uveďte odpovědnou osobu,
potvrzený termín a číslo řádku, který údaj dokládá. Návrh termínu oddělte
od potvrzeného data. Kde údaj chybí, napište, co zbývá zjistit.
Dokončené úkoly vynechte. Použijte jen přiložené poznámky.
Nic neodesílejte.

1. Eva podklady dodala. Hotovo.
2. Robin přebírá kontrolu překladu a potvrzuje, že ji dokončí do 18. ledna.
3. Eva připraví nové obrázky. Termín upřesníme zítra.
```

**Jak odpověď zkontrolovat**

Robin má dokončit kontrolu překladu do 18. ledna (řádek 2). Eva připraví obrázky (řádek 3). Zítra se teprve domluví termín jejich dodání. Pokud se v odpovědi objeví úkoly nebo data z první zkoušky, porovnejte je s očíslovanými řádky druhého zadání.

## Jak smazat vlákno s agentem

V desktopové aplikaci ChatGPT se trvalé smazání vlákna nabízí jen v režimu
**Codex**:

1. Vlevo nahoře přepněte přepínač z **ChatGPT** na **Codex**.
2. Na vlákno v seznamu klikněte pravým tlačítkem.
3. Zvolte **Permanently delete**.

V režimu ChatGPT nabídka vlákna nabízí jen **Archive**. Archivované vlákno
zůstává uložené, nesmaže se. Ověřeno 9. 10. 2026 v aplikaci ChatGPT pro
Windows; v jiné verzi aplikace se rozhraní může lišit.

## Ukliďte hotové chaty tlačítkem Settle

Když je práce v chatu hotová, uklidíte ho v Chatu ze seznamu tlačítkem
**Settle**. Chat se tím nesmaže: počká ve složce **Settled** dole v seznamu
a v seznamu zůstane jen rozpracovaná práce.

1. **Najeďte myší na hotový chat** v seznamu vlevo. Na pravém kraji řádku se
   objeví **✓ Settle**.
2. **Klikněte na ✓ Settle.** Chat zmizí ze seznamu a dole v seznamu se
   ukáže nabídka, jak krok vrátit.
3. **Najdete ho dole.** Kliknutím na **Settled** otevřete složku s uklizenými
   chaty.

Chat vrátíte tak, že na něj ve složce **Settled** najedete myší a kliknete na
šipku (**Un-settle thread**). Hned po uklizení funguje i **Ctrl+Z**
(na Macu **Cmd+Z**), pokud zrovna nepíšete do textového pole.

Víc chatů najednou uklidíte tak, že je označíte s klávesou **Ctrl**
(na Macu **Cmd**), na jeden z nich kliknete pravým tlačítkem a zvolíte
**Settle**. V nabídce je vidět, kolik chatů máte označených, třeba
**Settle (3)**.

<figure class="lz-diagram">
  <video controls playsinline preload="none" poster="/videos/settle-cs.webp" aria-describedby="settle-video-words">
    <source src="/videos/settle-cs.mp4" type="video/mp4" />
  </video>
  <figcaption id="settle-video-words">Dvaadvacetisekundový návod: kroky výše v Chatu, s tichou hudbou.
Chaty ve videu jsou vymyšlené. Anglická verze je také na
<a href="https://www.youtube.com/watch?v=7dL-LUVtPYs">YouTube</a>.</figcaption>
</figure>

Popisky zůstávají anglicky, jak je Chat ukazuje. Ověřeno v Chatu Prostředí
Lazuria (T3 Code 0.1.10-lazurio.4) 23. listopadu 2026; rozhraní se může
s verzí aplikace změnit. Zdroj: [seznam vláken v T3 Code](https://github.com/Lazurio/t3code/blob/b05167a204a0f5823077d155be819d773e29c616/apps/web/src/components/sidebar/SidebarThreadRow.tsx).
