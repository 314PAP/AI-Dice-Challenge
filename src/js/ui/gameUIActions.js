import gameState from "../game/gameState.js";
import { GameLogic } from "../game/gameLogic.js";
import { calculatePoints } from "../game/diceMechanics.js";
import chatSystem from "../ai/chatSystem.js";
import soundSystem from "../utils/soundSystem.js";
import { showFloatingPoints } from "./gameJuice.js";
import { recordTurnStats } from "../utils/playerProfile.js";

export function handleToggleDiceSelection(ui, index) {
        const state = gameState.getState();

        // Blokovat interakci během AI tahu
        if (state.currentPlayerIndex !== 0) {
            console.log('🚫 Nelze vybírat kostky během AI tahu');
            soundSystem.play('error');
            return;
        }

        let selectedDice = [...(state.selectedDice || [])];

        if (selectedDice.includes(index)) {
            // Odznačování - vždy povoleno
            selectedDice = selectedDice.filter(i => i !== index);
        } else {
            // Označování - kontrolujeme platnost kostky
            const dieValue = state.currentRoll[index];

            if (isValidDiceForSelection(dieValue, state.currentRoll)) {
                selectedDice.push(index);
            } else {
                const warningMsg = `⚠️ Kostka ${dieValue} nemůže být označena! Potřebujete alespoň 3 stejné kostky.`;
                console.warn(warningMsg);
                // Přehrajeme error zvuk - kostka nejde označit
                soundSystem.play('error');
                return;
            }
        }

        gameState.updateState({ selectedDice });
    }

    /**
     * Kontroluje, zda lze kostku vybrat
     * @param {number} dieValue - Hodnota kostky
     * @param {Array} currentRoll - Aktuální hod
     * @returns {boolean} Zda lze kostku vybrat
     */
    export function isValidDiceForSelection(dieValue, currentRoll) {
        // KONTROLA POSTUPKY (1,2,3,4,5,6) - všechny kostky lze vybrat
        if (currentRoll.length === 6) {
            const sortedDice = [...currentRoll].sort();
            const isSequence = sortedDice.every((value, index) => value === index + 1);
            if (isSequence) {
                return true; // V postupce lze vybrat jakoukoli kostku
            }
        }

        // KONTROLA TŘÍ PÁRŮ - všechny kostky lze vybrat
        if (currentRoll.length === 6) {
            const counts = {};
            currentRoll.forEach(die => {
                counts[die] = (counts[die] || 0) + 1;
            });

            let pairCount = 0;
            for (let value = 1; value <= 6; value++) {
                if (counts[value] === 2) {
                    pairCount++;
                }
            }

            if (pairCount === 3) {
                return true; // Ve třech párech lze vybrat jakoukoli kostku
            }
        }

        // Jedničky a pětky lze vždy vybrat
        if (dieValue === 1 || dieValue === 5) {
            return true;
        }

        // Pro ostatní hodnoty musí být alespoň 3 stejné
        const countOfValue = currentRoll.filter(die => die === dieValue).length;
        return countOfValue >= 3;
    }

    /**
     * Ukončí tah s validací prvního zápisu
     */
    export function handleEndTurnWithValidation(ui) {
        const state = gameState.getState();

        // Blokovat interakci během AI tahu
        if (state.currentPlayerIndex !== 0) {
            console.log('🚫 Nelze ukončit tah během AI tahu');
            soundSystem.play('error');
            return;
        }

        const currentPlayer = state.players[state.currentPlayerIndex];
        const turnScore = state.turnScore || 0;

        // KONTROLA PRVNÍHO ZÁPISU před ukončením tahu
        if (currentPlayer.score === 0 && turnScore < 300) {
            const errorMsg = `❌ První zápis vyžaduje minimálně 300 bodů! Máte jen ${turnScore} bodů. Pokračujte v házení nebo odložte více kostek.`;
            console.warn(errorMsg);

            // Zobraz chybovou zprávu
            import('../ai/chatSystem.js').then(({ default: chatSystem }) => {
                import('../utils/colors.js').then(({ CHAT_COLORS }) => {
                    chatSystem.addSystemMessage(errorMsg, CHAT_COLORS.RED);
                });
            });

            // Přehraj error zvuk
            soundSystem.play('error');
            return; // BLOKUJ ukončení tahu
        }

        // Pokud validace prošla, ukončíme tah
        const turnPoints = gameState.getState().turnScore || 0;
        if (turnPoints > 0) {
            showFloatingPoints(ui.gameArea, turnPoints);
            recordTurnStats({ turnScore: turnPoints, isFarkle: false });
        }
        ui.gameLogic.endTurn();
    }

    // =============================================================================
    // MENU A OSTATNÍ OBRAZOVKY (TODO: přesunout do MenuRenderer)
    // =============================================================================

    /**
     * Vykreslí hlavní menu - optimalizované pro všechny režimy zobrazení
     */
