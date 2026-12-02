import { renderButtonsSection } from "./gameButtonsRenderer.js";
/**
 * SEZNAM POUŽÍVANÝCH CSS TŘÍD:
 * Bootstrap: btn, btn-outline-success, bt    renderPlayersSection(state) {
        const playersSection = document.createElement('div');
        playersSection.className = 'row g-1 flex-shrink-0 players-section';line-danger, col-auto, d-flex, flex-column, justify-content-center, align-items-center, text-center, mb-2, mb-3, position-relative, fs-6, fw-bold, rounded-3, border-2, p-3, mx-auto, w-100
 * Neon třídy: text-neon-green, text-        const hasTurnScore = state.turnScore && state.turnScore > 0;
        
        if (isAiTurn) {
            endTurnBtn.disabled = true;
            endTurnBtn.classList.add('opacity-25');
            endTurnBtn.title = 'AI hraje automaticky';
        } else if (!savedDiceCount || !hasTurnScore) {e, text-neon-purple, text-neon-orange, text-neon-red, text-neon-yellow, border-neon-green, border-neon-blue, border-neon-purple, border-neon-orange, border-neon-red, border-neon-yellow, bg-neon-black
 * Vlastní: btn-neon, dice-area, dice-item, dice-selected, player-avatar, player-farkle-pulse, dice-rolling
 */

/**
 * SEZNAM PROMĚNNÝCH (lokální v metodách):
 * currentPlayer, container, playersSection, finalRoundAlert, isCurrentPlayer, isLeader, playerCol, cardClasses, playerCard, statusContent,
 * diceSection, diceContainer, isSelected, diceEl, infoText, actionButtons, buttonsContainer, isAiTurn, hasSelectedDice, hasCurrentRoll,
 * savedDiceCount, remainingDiceCount, canRoll, rollBtn, rollCol, saveBtn, saveCol, endTurnBtn, hasSavedDice, hasTurnScore, endCol, menuBtn, menuCol
 * 
 * MOŽNÉ DUPLICITY: 
 * - hasSavedDice (používá se v renderActionButtons - zkontrolovat)
 * - container (používá se v renderGameScreen a createErrorContainer)
 */

/**
 * Game Renderer - Vykreslování herní obrazovky
 * Oddělen od GameUI pro lepší modularitu
 */

import { createNeonButton, createDiceElement, createNeonCard } from './uiComponents.js';
import { CONSOLE_COLORS } from '../utils/colors.js';
import { FARKLE_EFFECTS } from '../utils/constants.js';

export class GameRenderer {
    /**
     * Vykreslí herní obrazovku
     * @param {Object} state - Aktuální herní stav
     * @param {Function} toggleDiceSelection - Callback pro výběr kostek
     * @param {Function} rollDice - Callback pro házení
     * @param {Function} saveDice - Callback pro odložení
     * @param {Function} endTurn - Callback pro ukončení tahu
     * @param {Function} showMenuWithConfirmation - Callback pro menu
     * @returns {HTMLElement} Vytvořený herní kontejner
     */
    renderGameScreen(state, callbacks = {}) {

        if (!state.players || state.players.length === 0) {
            console.error('❌ Žádní hráči v herním stavu!');
            return this.createErrorContainer('Žádní hráči');
        }

        const currentPlayer = state.players[state.currentPlayerIndex];
        if (!currentPlayer) {
            console.error('❌ Aktuální hráč nenalezen! Index:', state.currentPlayerIndex);
            return this.createErrorContainer('Aktuální hráč nenalezen');
        }

        const container = document.createElement('div');
        container.className = 'container-fluid h-100 d-flex flex-column p-1 p-md-2';
        // ODSTRANĚNO: Omezující inline styly - CSS řeší modularizovaná struktura (main.css)

        // 1. Responzivní karty hráčů
        container.appendChild(this.renderPlayersSection(state));

        // 2. Cílové skóre pod avatary
        container.appendChild(this.renderTargetScoreSection(state));

        // 3. Sekce s kostkami
        container.appendChild(this.renderDiceSection(state, callbacks.toggleDiceSelection));

        // 4. Akční tlačítka
        container.appendChild(this.renderButtonsSection(state, currentPlayer, callbacks));

        // 5. Rychlý tahák bodování
        const cheatsheet = document.createElement('div');
        cheatsheet.className = 'scoring-cheatsheet mt-1 flex-shrink-0';
        cheatsheet.innerHTML = `
            <span class="scoring-pill">1 = 100</span>
            <span class="scoring-pill">5 = 50</span>
            <span class="scoring-pill">3×1 = 1000</span>
            <span class="scoring-pill">3×N = N×100</span>
            <span class="scoring-pill">3 páry = 1500</span>
            <span class="scoring-pill">1-6 = 2000</span>
        `;
        container.appendChild(cheatsheet);

        return container;
    }

    /**
     * Vykreslí sekci s kartami hráčů
     */
    renderPlayersSection(state) {
        const playersSection = document.createElement('div');
        playersSection.className = 'row g-1 g-md-2 mb-1 flex-shrink-0 players-section';

        state.players.forEach((player, index) => {
            const isCurrentPlayer = index === state.currentPlayerIndex;
            const isLeader = state.finalRound && player.name === state.finalRoundLeader;

            // Avatary PŘÍSNĚ v Bootstrap grid - col-3 (4 sloupce)
            const playerCol = document.createElement('div');
            playerCol.className = 'col-3 player-col';

            // Čistá karta hráče s neonovým rámečkem podle barvy - s dynamickým Farkle efektem
            let cardClasses = `card bg-black border border-neon-${player.color} h-100 ${isCurrentPlayer ? 'border-3 player-active' : 'border-2'}`;
            if (isLeader) {
                cardClasses += ' border-neon-orange border-3'; // Leader má oranžový rámeček
            }

            // Aplikujeme Farkle efekt - pouze diagonální
            if (player.hasFarkle) {
                // Používáme jen diagonální efekt, takže kartu neměníme
            }

            const playerCard = document.createElement('div');
            playerCard.className = cardClasses;
            playerCard.id = `player-card-${index}`; // ID pro animace

            // Status pro finální kolo
            let statusContent = '';
            if (state.finalRound) {
                if (isLeader) {
                    statusContent = '<div class="text-neon-orange fw-bold small">👑 LEADER</div>';
                } else {
                    statusContent = '<div class="text-neon-yellow small">Last chance!</div>';
                }
            }

            // Responzivní obsah - kompaktní layout pro malé obrazovky
            let cardContent = `
                <div class="card-body text-center p-1">
                    <div class="mb-1 d-flex justify-content-center">
                        <img src="public/ai-icons/${player.avatar}" alt="${player.name}" 
                             class="player-avatar rounded-circle ${isCurrentPlayer ? 'player-avatar-active' : ''} img-fluid">
                    </div>
                    <div class="text-neon-${player.color} small fw-bold mb-1 text-truncate">${player.name}</div>
                    <div class="text-neon-green small">Score:</div>
                    <div class="text-neon-green fw-bold score-value">${player.score}</div>
                    <div class="player-progress-track">
                        <div class="player-progress-fill" style="width: ${Math.min(100, Math.round((player.score / (state.targetScore || 5000)) * 100))}%"></div>
                    </div>
                    <div id="player-status-${index}" class="mt-1 small min-h-0">${statusContent}</div>
                </div>
            `;

            playerCard.innerHTML = cardContent;

            playerCol.appendChild(playerCard);
            playersSection.appendChild(playerCol);
        });

        return playersSection;
    }

    /**
     * Vykreslí sekci s kostkami
     */
    renderDiceSection(state, toggleDiceCallback) {
        const currentPlayer = state.players[state.currentPlayerIndex];
        const isAiTurn = state.currentPlayerIndex !== 0;

        // Určíme třídy pro dice section podle Farkle efektu
        let diceSectionClasses = 'flex-grow-1 d-flex align-items-center justify-content-center dice-section';
        if (currentPlayer && currentPlayer.hasFarkle && state.farkleEffect === FARKLE_EFFECTS.DICE_DIAGONAL) {
            diceSectionClasses += ' dice-section-farkle';
        }

        const diceSection = document.createElement('div');
        diceSection.className = diceSectionClasses;
        // ODSTRANĚNO: Veškeré inline styly - CSS řeší modularizovaná struktura (main.css)

        // Kontejner pro kostky - POUZE CSS třídy, žádné inline styly
        const diceContainer = document.createElement('div');
        diceContainer.className = 'd-flex justify-content-center align-items-center gap-1 dice-container';
        // ODSTRANĚNO: Veškeré inline styly - CSS řeší modularizovaná struktura (main.css)

        // Pokud jsou nějaké aktuální kostky, zobrazíme je VLEVO
        if (state.currentRoll && state.currentRoll.length > 0) {
            state.currentRoll.forEach((dieValue, index) => {
                const isSelected = state.selectedDice.includes(index);
                const diceEl = createDiceElement(
                    dieValue || '?', // Zobrazíme ? pro házející kostky
                    isSelected,
                    (state.isRolling || isAiTurn) ? null : () => toggleDiceCallback(index)
                );

                // Přidáme animaci házení, pokud je aktivní
                if (state.isRolling) {
                    diceEl.classList.add('dice-rolling');
                    // ODSTRANĚNO: inline style - CSS řeší přes .dice-rolling
                } else {
                    diceEl.classList.remove('dice-rolling');
                    // ODSTRANĚNO: inline style - CSS řeší přes .dice
                }

                diceContainer.appendChild(diceEl);
            });
        }

        // Potom zobrazíme odložené kostky (modré, vpravo)
        if (state.savedDice && state.savedDice.length > 0) {
            state.savedDice.forEach(dieValue => {
                const diceEl = createDiceElement(dieValue, false, null);
                diceEl.classList.add('saved');
                // ODSTRANĚNO: inline style filter - CSS řeší přes .dice.saved
                diceContainer.appendChild(diceEl);
            });
        }

        // Pokud nejsou žádné kostky
        if ((!state.currentRoll || state.currentRoll.length === 0) && (!state.savedDice || state.savedDice.length === 0)) {
            const infoText = document.createElement('div');
            // OPRAVENO: Responzivní velikost textu - malý na mobilu, větší na desktopu
            infoText.className = 'text-neon-yellow small fs-md-6';
            infoText.innerHTML = '<i class="bi bi-dice-6"></i> Stiskněte HODIT pro začátek';
            diceContainer.appendChild(infoText);
        }

        diceSection.appendChild(diceContainer);
        return diceSection;
    }

    /**
     * Vykreslí sekci s tlačítky
     */
    renderButtonsSection(state, currentPlayer, callbacks) {
        return renderButtonsSection(state, currentPlayer, callbacks);
    }

    /**
     * Vykreslí sekci s cílovým skóre pod avatary
     */
    renderTargetScoreSection(state) {
        const targetSection = document.createElement('div');
        targetSection.className = 'row mb-2 flex-shrink-0';

        const targetCol = document.createElement('div');
        targetCol.className = 'col-12 text-center';

        let targetContent = `<div class="text-neon-yellow small">🎯 Cílové skóre: <span class="fw-bold fs-6">${state.targetScore}</span></div>`;

        targetCol.innerHTML = targetContent;
        targetSection.appendChild(targetCol);

        return targetSection;
    }

    /**
     * Vytvoří error kontejner
     */
    createErrorContainer(message) {
        const container = document.createElement('div');
        container.className = 'd-flex flex-column justify-content-center align-items-center h-100';
        container.innerHTML = `
            <div class="text-neon-red fs-4 mb-3">
                <i class="bi bi-exclamation-triangle-fill"></i> ${message}
            </div>
        `;
        return container;
    }

    /**
     * Získá emoji pro hráče místo avataru
     * @param {Object} player - Hráč
     * @returns {string} Emoji
     */
    getPlayerEmoji(player) {
        if (player.isHuman) {
            return '👤'; // Člověk
        }

        // AI emoji podle jména
        switch (player.name) {
            case 'Gemini':
                return '🔵';
            case 'ChatGPT':
                return '🟣';
            case 'Claude':
                return '🟠';
            default:
                return '🤖'; // Fallback pro jiné AI
        }
    }
}
