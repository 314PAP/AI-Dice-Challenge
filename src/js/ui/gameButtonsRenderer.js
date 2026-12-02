import { createNeonButton } from "./uiComponents.js";

/**
 * Vykreslí sekci s tlačítky
 */
export function renderButtonsSection(state, currentPlayer, callbacks) {
        const actionButtons = document.createElement('div');
        actionButtons.className = 'mt-1 mb-1 flex-shrink-0';

        const buttonsContainer = document.createElement('div');
        buttonsContainer.className = 'row g-3 px-1 mx-0';

        const isAiTurn = currentPlayer && !currentPlayer.isHuman;

        // OPRAVENÁ LOGIKA HÁZENÍ - hráč musí odložit vybrané kostky před dalším hodem
        const hasSelectedDice = state.selectedDice && state.selectedDice.length > 0;
        const hasCurrentRoll = state.currentRoll && state.currentRoll.length > 0;
        const savedDiceCount = state.savedDice?.length || 0;

        // Můžeme hodit pouze pokud:
        // 1. Není animace házení  
        // 2. NEMÁME vybrané kostky (musí je odložit)
        // 3. Buď nemáme kostky na stole (začátek) NEBO máme odložené kostky a zbývají kostky k hodu
        const remainingDiceCount = 6 - savedDiceCount;
        const canRoll = !state.isRolling &&
            !hasSelectedDice &&
            (!hasCurrentRoll || (savedDiceCount > 0 && remainingDiceCount > 0));


        // 1. Tlačítko HODIT
        const rollBtn = createNeonButton(
            'HODIT',
            'green',
            'bi-dice-6-fill',
            () => {
                // Dodatečná kontrola před voláním callbacku
                if (rollBtn.disabled || rollBtn.classList.contains('disabled')) {
                    console.log('🚫 Rollback - tlačítko je deaktivované');
                    return;
                }
                if (callbacks.rollDice) callbacks.rollDice();
            },
            'btn-sm w-100 btn-no-scale'
        );

        if (isAiTurn) {
            rollBtn.disabled = true;
            rollBtn.classList.add('disabled', 'opacity-50');
            rollBtn.title = 'AI hraje automaticky';
        } else if (!canRoll) {
            rollBtn.disabled = true;
            rollBtn.classList.add('disabled', 'opacity-50');
            if (state.isRolling) {
                rollBtn.title = 'Probíhá házení...';
            } else if (state.selectedDice && state.selectedDice.length > 0) {
                rollBtn.title = 'Nejprve odložte vybrané kostky';
            } else {
                rollBtn.title = 'Nelze hodit';
            }
        } else {
            rollBtn.disabled = false;
            rollBtn.classList.remove('disabled', 'opacity-50');
            rollBtn.title = 'Hodit kostkami';
        }

        const rollCol = document.createElement('div');
        rollCol.className = 'col-6 mb-2 px-2';
        rollCol.appendChild(rollBtn);
        buttonsContainer.appendChild(rollCol);

        // 2. Tlačítko ODLOŽIT
        const saveBtn = createNeonButton(
            'ODLOŽIT',
            'blue',
            'bi-floppy-fill',
            () => {
                // Dodatečná kontrola před voláním callbacku
                if (saveBtn.disabled || saveBtn.classList.contains('disabled')) {
                    console.log('🚫 SaveDice - tlačítko je deaktivované');
                    return;
                }
                if (callbacks.saveDice) callbacks.saveDice();
            },
            'btn-sm w-100 btn-no-scale'
        );

        if (isAiTurn) {
            saveBtn.disabled = true;
            saveBtn.classList.add('disabled', 'opacity-50');
            saveBtn.title = 'AI hraje automaticky';
        } else if (!state.selectedDice || state.selectedDice.length === 0) {
            saveBtn.disabled = true;
            saveBtn.classList.add('disabled', 'opacity-50');
            saveBtn.title = 'Nejsou vybrané kostky';
        } else {
            saveBtn.disabled = false;
            saveBtn.classList.remove('disabled', 'opacity-50');
            saveBtn.title = 'Odložit vybrané kostky';
        }

        const saveCol = document.createElement('div');
        saveCol.className = 'col-6 mb-2 px-2';
        saveCol.appendChild(saveBtn);
        buttonsContainer.appendChild(saveCol);

        // 3. Tlačítko UKONČIT TAH
        const endTurnBtn = createNeonButton(
            'UKONČIT TAH',
            'orange',
            'bi-skip-forward-fill',
            () => {
                // Dodatečná kontrola před voláním callbacku
                if (endTurnBtn.disabled || endTurnBtn.classList.contains('disabled')) {
                    console.log('🚫 EndTurn - tlačítko je deaktivované');
                    return;
                }
                if (callbacks.endTurn) callbacks.endTurn();
            },
            'btn-sm w-100 btn-no-scale'
        );

        const hasSavedDice = state.savedDice && state.savedDice.length > 0;
        const hasTurnScore = state.turnScore && state.turnScore > 0;

        if (isAiTurn) {
            endTurnBtn.disabled = true;
            endTurnBtn.classList.add('disabled', 'opacity-50');
            endTurnBtn.title = 'AI hraje automaticky';
        } else if (!hasSavedDice && !hasTurnScore) {
            endTurnBtn.disabled = true;
            endTurnBtn.classList.add('disabled', 'opacity-50');
            endTurnBtn.title = 'Nejsou body k ukončení';
        } else {
            endTurnBtn.disabled = false;
            endTurnBtn.classList.remove('disabled', 'opacity-50');
            endTurnBtn.title = 'Ukončit tah';
        }

        const endCol = document.createElement('div');
        endCol.className = 'col-6 mb-2 px-2';
        endCol.appendChild(endTurnBtn);
        buttonsContainer.appendChild(endCol);

        // 4. Tlačítko MENU
        const menuBtn = createNeonButton(
            'MENU',
            'red',
            'bi-list',
            callbacks.showMenuWithConfirmation,
            'btn-sm w-100 btn-no-scale'
        );

        const menuCol = document.createElement('div');
        menuCol.className = 'col-6 mb-2 px-2';
        menuCol.appendChild(menuBtn);
        buttonsContainer.appendChild(menuCol);

        actionButtons.appendChild(buttonsContainer);
        return actionButtons;
    }
