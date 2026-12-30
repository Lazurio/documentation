---
title: "Nasazení a provoz"
description: "Jak připravit nasazení, určit odpovědné osoby a ověřit obnovu i odebrání přístupu."
stableId: lazurio-doc-deployment-operations
locale: cs
summary: "Jak připravit nasazení, určit odpovědné osoby a ověřit obnovu i odebrání přístupu."
updatedAt: "2026-12-29"
reviewedAt: "2026-09-15"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-platform-update-recovery
  - lazurio-platform-content-sync
  - lazurio-user-roles-current
  - lazurio-platform-readme-release
  - lazurio-architecture
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-external-apps-0162
  - lazurio-secret-custody
  - lazurio-buddy-gen4-folder
  - lazurio-environment-0266
  - lazurio-decision-register-gen4
audience:
  - it-admin
  - builder
  - agent
---

U každého Prostředí zapište, které vydání Lazuria v něm běží. Sepište repozitáře,
aplikace, nástroje AI, poskytovatele modelů a připojené služby. U každé položky
určete odpovědnou osobu a u každé aplikace postup návratu k předchozí verzi.
Datové toky k ověření najdete v [přehledu pro IT](/cs/it-administrators/).

## Dostupné součásti a budoucí cíle

K 29. prosinci 2026 běží Lazurio jen ve virtuálním počítači s Linuxem na serveru.
[Vydání](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/README.md) obsahuje CLI a webové rozhraní a vytváří složku Lazuria.
Lidé se připojují ze [svých zařízení](/cs/guide/phone-and-computer/).

Server s Proxmoxem dnes spravuje poskytovatel. Provoz Prostředí na virtuálních
počítačích, které dodá IT Organizace, se připravuje
([rozhodnutí 0263](https://github.com/Lazurio/LazurioPlatform/blob/da7f364c66f619135f04029a1ce7cd98301202c2/docs/decision-register.md#L2109-L2128)).

## Postup zavedení

### 1. Vymezte Organizaci

Určete organizaci v GitHubu, repozitáře, Teamy, administrátory a vlastníka
procesu pro odebírání přístupů. Zároveň stanovte, která firemní data do
Organizace patří a která jsou z ní výslovně vyloučená.

### 2. Ověřte zabezpečení Prostředí i připojených zařízení

Zdokumentujte vlastnictví, šifrování, aktualizace, dohled nad zařízeními,
zálohy, vzdálené smazání a reakci na incident. Začněte s jednou Organizací
v každém Prostředí. Více Organizací v jednom Prostředí sdílí hranici důvěry.
Přihlášení k poskytovatelům pojmenujte a ověřte, že je lze samostatně odvolat.
I vlastní zařízení člověka musí splňovat pravidla Organizace.

Naslouchání na loopback adrese samo neověřuje identitu volajícího. Zkontrolujte,
které další procesy v Prostředí mohou službu používat.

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
