import { createNeonButton } from "./uiComponents.js";
import { GameLogic } from "../game/gameLogic.js";

export function renderGameOver(gameArea, state) {
    if (!gameArea) {
        console.error('❌ GameScreens.renderGameOver: gameArea není dostupný!');
        return;
    }

    const container = document.createElement('div');
    container.className = 'h-100 d-flex flex-column p-3';

    // Najdeme vítěze
    const winner = state.players.find(p => p.score >= state.targetScore) ||
        state.players.reduce((prev, current) => (prev.score > current.score) ? prev : current);

    // Seřadíme hráče podle skóre
    const sortedPlayers = [...state.players].sort((a, b) => b.score - a.score);

    // Header s výsledkem
    const header = document.createElement('div');
    header.className = 'text-center mb-3';
    header.innerHTML = `
        <h3 class="text-neon-yellow mb-2">
            🏁 KONEC HRY
        </h3>
        <h4 class="text-neon-green mb-2">🏆 Vítěz: ${winner.name}</h4>
        <h5 class="text-neon-blue">📊 Finální skóre: ${winner.score} bodů</h5>
    `;

    // Tabulka výsledků
    const resultsCard = createNeonCard('📊 FINÁLNÍ VÝSLEDKY', 'blue');
    resultsCard.className += ' mb-4';

    let resultsTable = `
        <div class="table-responsive">
            <table class="table table-dark table-striped table-sm">
                <thead class="text-neon-yellow">
                    <tr>
                        <th class="text-neon-orange"><i class="bi bi-trophy-fill me-1"></i>Pozice</th>
                        <th class="text-neon-blue"><i class="bi bi-person-fill me-1"></i>Hráč</th>
                        <th class="text-neon-green"><i class="bi bi-bar-chart-fill me-1"></i>Skóre</th>
                        <th class="text-neon-purple"><i class="bi bi-info-circle-fill me-1"></i>Status</th>
                    </tr>
                </thead>
                <tbody>
    `;

    sortedPlayers.forEach((player, index) => {
        const position = index + 1;
        const isWinner = player === winner;
        const isHuman = !player.isAI;

        let rowClass = '';
        let positionIcon = '';
        let statusBadge = '';

        if (isWinner) {
            rowClass = 'text-neon-yellow fw-bold';
            positionIcon = '<i class="bi bi-trophy-fill text-neon-yellow"></i>';
            statusBadge = '<span class="badge bg-warning text-dark"><i class="bi bi-crown me-1"></i>VÍTĚZ</span>';
        } else if (position === 2) {
            positionIcon = '<i class="bi bi-award-fill text-neon-orange"></i>';
            statusBadge = '<span class="badge bg-secondary text-neon-orange"><i class="bi bi-star me-1"></i>2. MÍSTO</span>';
        } else if (position === 3) {
            positionIcon = '<i class="bi bi-star-fill text-neon-purple"></i>';
            statusBadge = '<span class="badge bg-info text-dark"><i class="bi bi-star me-1"></i>3. MÍSTO</span>';
        } else {
            positionIcon = `<span class="text-neon-blue fw-bold">${position}.</span>`;
            statusBadge = isHuman ?
                `<span class="badge bg-primary text-neon-yellow"><i class="bi bi-person-fill me-1"></i>${position}. MÍSTO</span>` :
                `<span class="badge bg-success text-dark"><i class="bi bi-cpu me-1"></i>${position}. MÍSTO</span>`;
        }

        resultsTable += `
            <tr class="${rowClass}">
                <td>${positionIcon}</td>
                <td class="text-neon-${player.color}">${player.name}</td>
                <td class="text-neon-green fw-bold">${player.score}</td>
                <td>${statusBadge}</td>
            </tr>
        `;
    });

    resultsTable += `
                </tbody>
            </table>
        </div>
    `;

    resultsCard.querySelector('.card-body').innerHTML = resultsTable;

    // Tlačítka akcí
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'd-flex flex-wrap justify-content-center gap-2 mt-auto';

    // Tlačítko pro uložení do síně slávy (pouze pro lidské hráče)
    if (!winner.isAI) {
        const saveToHallBtn = createNeonButton(
            'ULOŽIT DO SÍNĚ SLÁVY',
            'yellow',
            'bi-trophy-fill',
            () => {
                // Přesměruj na síň slávy s možností uložení
                gameState.updateState({
                    gamePhase: 'halloffame',
                    lastGameWinner: winner,
                    showSaveForm: true
                });
            },
            'px-3 py-2'
        );
        actionsDiv.appendChild(saveToHallBtn);
    }

    // Nová hra
    const newGameBtn = createNeonButton(
        'NOVÁ HRA',
        'green',
        'bi-play-circle-fill',
        () => {
            // Reset stavu a spuštění nové hry
            gameState.resetGame();
            gameState.updateState({ gamePhase: 'menu' });
        },
        'px-3 py-2'
    );

    // Síň slávy
    const hallOfFameBtn = createNeonButton(
        'SÍŇ SLÁVY',
        'purple',
        'bi-building-fill',
        () => gameState.updateState({ gamePhase: 'halloffame' }),
        'px-3 py-2'
    );

    // Hlavní menu
    const mainMenuBtn = createNeonButton(
        'MENU',
        'orange',
        'bi-house-fill',
        () => {
            // Import chatSystem pro vymazání zpráv
            import('../ai/chatSystem.js').then(({ default: chatSystem }) => {
                chatSystem.clearMessages();
            }).catch(console.error);

            gameState.updateState({ gamePhase: 'menu' });
        },
        'px-3 py-2'
    );

    actionsDiv.appendChild(newGameBtn);
    actionsDiv.appendChild(hallOfFameBtn);
    actionsDiv.appendChild(mainMenuBtn);

    // Sestavení celé obrazovky
    container.appendChild(header);
    container.appendChild(resultsCard);
    container.appendChild(actionsDiv);

    gameArea.innerHTML = '';
    gameArea.appendChild(container);

    console.log(`🏁 Hra skončena. Vítěz: ${winner.name} (${winner.isAI ? 'AI' : 'Human'})`);
}

/**
 * Vytvoří formulář pro uložení do síně slávy
 */
export function createSaveToHallOfFameForm(winner) {
    const formContainer = document.createElement('div');
    formContainer.className = 'flex-grow-1 d-flex flex-column justify-content-center';

    const card = createNeonCard('🏆 GRATULUJI K VÍTĚZSTVÍ!', 'yellow');
    card.className += ' mx-auto';
    card.style.maxWidth = '500px';

    const cardBody = card.querySelector('.card-body');
    cardBody.innerHTML = `
        <div class="text-center mb-4">
            <i class="bi bi-trophy-fill text-neon-yellow display-4 mb-3"></i>
            <h4 class="text-neon-green mb-2">Výborně zahráno!</h4>
            <p class="text-neon-blue mb-2">Skóre: <strong class="text-neon-yellow">${winner.score} bodů</strong></p>
            <p class="text-neon-orange mb-0">Chcete se zapsat do síně slávy?</p>
        </div>
        
        <form id="hallOfFameForm" class="mb-3">
            <div class="mb-3">
                <label for="playerName" class="form-label text-neon-green">
                    <i class="bi bi-person-fill me-1"></i>Vaše jméno:
                </label>
                <input 
                    type="text" 
                    class="form-control bg-dark text-neon-blue border-neon-blue" 
                    id="playerName" 
                    value="${winner.name || ''}"
                    placeholder="Zadejte své jméno..."
                    maxlength="20"
                    required
                >
            </div>
            
            <div class="d-flex gap-2 justify-content-center">
                <button type="submit" class="btn btn-neon" data-neon-color="green">
                    <i class="bi bi-check-circle-fill me-1"></i>ULOŽIT
                </button>
                <button type="button" class="btn btn-neon" data-neon-color="orange" id="skipSave">
                    <i class="bi bi-x-circle-fill me-1"></i>PŘESKOČIT
                </button>
            </div>
        </form>
    `;

    // Event handlers pro formulář
    const form = cardBody.querySelector('#hallOfFameForm');
    const skipBtn = cardBody.querySelector('#skipSave');
    const nameInput = cardBody.querySelector('#playerName');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const playerName = nameInput.value.trim();

        if (playerName) {
            try {
                const { addScoreToHallOfFame } = await import('../utils/hallOfFame.js');
                await addScoreToHallOfFame(playerName, winner.score);

                // Zobrazíme potvrzení
                cardBody.innerHTML = `
                    <div class="text-center">
                        <i class="bi bi-check-circle-fill text-neon-green display-4 mb-3"></i>
                        <h4 class="text-neon-green mb-2">Úspěšně uloženo!</h4>
                        <p class="text-neon-blue mb-3">${playerName} je teď v síni slávy</p>
                        <button type="button" class="btn btn-neon" data-neon-color="blue" id="viewHallOfFame">
                            <i class="bi bi-trophy-fill me-1"></i>ZOBRAZIT SÍŇ SLÁVY
                        </button>
                    </div>
                `;

                // Handler pro zobrazení síně slávy
                cardBody.querySelector('#viewHallOfFame').addEventListener('click', () => {
                    gameState.updateState({
                        gamePhase: 'halloffame',
                        showSaveForm: false,
                        lastGameWinner: null
                    });
                });

            } catch (error) {
                console.error('❌ Chyba při ukládání do síně slávy:', error);
                alert('Chyba při ukládání do síně slávy!');
            }
        }
    });

    skipBtn.addEventListener('click', () => {
        gameState.updateState({
            gamePhase: 'halloffame',
            showSaveForm: false,
            lastGameWinner: null
        });
    });

    // Focus na input
    setTimeout(() => nameInput.focus(), 100);

    formContainer.appendChild(card);
    return formContainer;
}
