# 📋 Plán refaktoringu, testování a modernizace UI (AI Dice Challenge)

Tento dokument slouží jako průběžný záznam postupu prací, aby bylo vždy jasné, co bylo dokončeno a co zbývá.

## 🎯 Cíle
1. **Modularizace a refaktoring**: Žádný zdrojový soubor aplikace (`src/`, `index.html`) nesmí přesáhnout **420 řádků**, při zachování 100 % stávající funkčnosti.
2. **Testy herní mechaniky**: Pokrýt klíčové herní mechaniky (bodování, Farkle, Hot Dice, postupky, trojice, tři páry, správa tahů) automatizovanými testy a opravit případné nalezené chyby.
3. **Moderní vzhled bez bílé a šedé barvy**: Odstranit veškerou bílou a šedou barvu (včetně `#fff`, `#ccc`, `#888`, `white`, `gray`, Bootstrap výchozích světlých/šedých odstínů) a nahradit je moderní temnou neonovou paletou (hluboká půlnoční modř/indigo, azurová, purpurová, smaragdová, zlatá).
4. **Návrhy vylepšení**: Zdokumentovat konkrétní návrhy pro další rozvoj hry.

---

## 📌 Stav jednotlivých fází

### Fáze 1: Analýza a příprava plánu
- [x] Projití struktury projektu a dokumentace (`README.md`, `TECHNICKA_DOKUMENTACE.md`, `package.json`)
- [x] Identifikace souborů přesahujících 420 řádků:
  - `src/js/ui/gameScreens.js` (638 řádků)
  - `src/js/ui/gameUI.js` (611 řádků)
  - `src/styles/components/dice.css` (470 řádků)
  - `src/js/ui/gameRenderer.js` (423 řádků)
  - `src/styles/archive/responsive-bootstrap.css` (735 řádků - archivní soubor)

### Fáze 2: Modularizace a refaktoring (< 420 řádků)
- [x] Rozdělení `src/js/ui/gameScreens.js` -> extrakce `src/js/ui/gameOverScreen.js` (273 řádků)
- [x] Rozdělení `src/js/ui/gameUI.js` -> extrakce `src/js/ui/gameUIViews.js` (142 řádků) a `src/js/ui/gameUIActions.js` (129 řádků)
- [x] Rozdělení `src/styles/components/dice.css` -> extrakce `src/styles/components/dice-states.css` (229 řádků)
- [x] Rozdělení `src/js/ui/gameRenderer.js` -> extrakce `src/js/ui/gameButtonsRenderer.js` (160 řádků)
- [x] Kontrola archivních CSS souborů (`src/styles/archive/` není nikde importováno)

### Fáze 3: Testy herní mechaniky a opravy
- [x] Vytvoření unit testů `skripty/testy/gameMechanics.test.js` (18 testů: bodování, postupka, tři páry, Farkle, validace výběru)
- [x] Všechny testy procházejí (18/18)

### Fáze 4: Modernizace UI (bez bílé a šedé)
- [x] Audit a nahrazení všech bílých a šedých odstínů v `src/styles/` za neonově azurovou (`#a5f3fc`, `rgba(0, 240, 255, ...)`)
- [x] Hluboké půlnoční indigo pozadí (`#050816` – `#0d1638`) v `src/styles/base/variables.css`

### Fáze 5: Finální ověření a dokumentace
- [x] `npm run build` bez chyb
- [x] Všechny testy herní mechaniky procházejí
- [x] Žádný aktivní soubor v `src/` nepřesahuje 420 řádků

---

## 💡 Návrhy dalších vylepšení
1. **Glassmorphism karty & animace skóre**: Přidat jemné `backdrop-filter: blur(12px)` na herní panely a plynulé odpočítávání skóre při přičtení bodů.
2. **Zvuková a haptická odezva**: Propojit `soundSystem.js` s událostí Hot Dice a Farkle pomocí výraznější vizuální vlny.
3. **Git repozitář**: Adresář projektu aktuálně neobsahuje `.git` repozitář — pro commit a push na GitHub je potřeba inicializovat `git init` a připojit vzdálený repozitář (`git remote add origin ...`).
