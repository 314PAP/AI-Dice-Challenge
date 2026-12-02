import gameState from "../game/gameState.js";
import { GameLogic } from "../game/gameLogic.js";
import { MenuComponents } from "./menuComponents.js";
import { createNeonButton } from "./uiComponents.js";
import { getProfile, DICE_SKINS, setActiveSkin, applySkinToBody } from "../utils/playerProfile.js";
import { GAME_MUTATORS, getActiveMutator, setActiveMutator } from "../game/mutators.js";

export function renderMainMenuView(ui) {
        if (!ui.gameArea) {
            console.error('❌ GameUI.renderMainMenu: gameArea není dostupný při renderování!');
            return;
        }

        // Přidání úvodních zpráv do chatu při zobrazení menu (BEZ triggeru state update)
        ui.addWelcomeMessages();

        const container = document.createElement('div');
        container.className = 'd-flex flex-column justify-content-center align-items-center h-100 py-2 py-sm-3 py-md-5';

        // Nadpis - responzivní mezery
        const title = document.createElement('h1');
        title.className = 'text-neon-green fs-4 mb-2 mb-sm-2 mb-md-3 text-center';
        title.innerHTML = '<i class="bi bi-star-fill"></i> Cílové skóre';
        container.appendChild(title);

        // Selector pro cílové skóre - responzivní spacing
        const scoreSelector = document.createElement('div');
        scoreSelector.className = 'mb-2 mb-sm-3 mb-md-4 d-flex align-items-center justify-content-center';

        // Tlačítka - přesná velikost pro text fs-4
        const minusBtn = createNeonButton('-', 'blue', null, () => ui.adjustTargetScore(-1000), 'btn px-3 py-2 fs-4 lh-1 btn-no-scale');

        const scoreValue = document.createElement('div');
        scoreValue.className = 'px-3 text-neon-yellow fs-4 lh-1 d-flex align-items-center';
        scoreValue.textContent = gameState.getState().targetScore;
        scoreValue.id = 'targetScoreValue';

        const plusBtn = createNeonButton('+', 'blue', null, () => ui.adjustTargetScore(1000), 'btn px-3 py-2 fs-4 lh-1 btn-no-scale');

        scoreSelector.appendChild(minusBtn);
        scoreSelector.appendChild(scoreValue);
        scoreSelector.appendChild(plusBtn);

        container.appendChild(scoreSelector);

        // Tlačítka akcí - mezery pro hover animace
        const buttonsContainer = document.createElement('div');
        buttonsContainer.className = 'row g-2';

        const startBtn = createNeonButton(
            'ZAČÍT HRU',
            'green',
            'bi-play-fill',
            () => ui.startGame(),
            'btn w-100'
        );

        const rulesBtn = createNeonButton(
            'PRAVIDLA',
            'blue',
            'bi-book-fill',
            () => ui.showRules(),
            'btn w-100'
        );

        const hallOfFameBtn = createNeonButton(
            'SÍŇ SLÁVY',
            'orange',
            'bi-trophy-fill',
            () => ui.showHallOfFame(),
            'btn w-100'
        );

        const exitGameBtn = createNeonButton(
            'UKONČIT', // Zkráceno pro lepší fit na mobilu 
            'red',
            'bi-power',
            () => window.close(),
            'btn w-100'
        );

        const col1 = document.createElement('div');
        col1.className = 'col-12 col-sm-6 mb-2 px-2';
        col1.appendChild(startBtn);

        const col2 = document.createElement('div');
        col2.className = 'col-12 col-sm-6 mb-2 px-2';
        col2.appendChild(rulesBtn);

        const col3 = document.createElement('div');
        col3.className = 'col-12 col-sm-6 mb-2 px-2';
        col3.appendChild(hallOfFameBtn);

        const col4 = document.createElement('div');
        col4.className = 'col-12 col-sm-6 mb-2 px-2';
        col4.appendChild(exitGameBtn);

        buttonsContainer.appendChild(col1);
        buttonsContainer.appendChild(col2);
        buttonsContainer.appendChild(col3);
        buttonsContainer.appendChild(col4);

        container.appendChild(buttonsContainer);

        // Statistiky, mutátor a skiny kostek
        applySkinToBody();
        const profile = getProfile();
        const extrasBox = document.createElement('div');
        extrasBox.className = 'glass-panel rounded p-2 mt-2 w-100';
        extrasBox.innerHTML = `
            <div class="d-flex justify-content-around text-center mb-2 small" style="color: #a5f3fc;">
                <span>🏆 Výhry: <strong style="color:#39ff14">${profile.wins}</strong></span>
                <span>🔥 Nejlepší tah: <strong style="color:#ffd700">${profile.bestTurnScore}</strong></span>
                <span>⚡ Hot Dice: <strong style="color:#ff00ff">${profile.hotDiceCount}</strong></span>
            </div>
            <div class="mb-2">
                <div class="cyber-pill-group" id="mutator-pills">
                    ${GAME_MUTATORS.map(m => `<button type="button" class="cyber-pill ${m.id === getActiveMutator().id ? 'active' : ''}" data-mutator="${m.id}" data-tooltip="${m.description}">${m.name}</button>`).join('')}
                </div>
            </div>
            <div>
                <div class="cyber-pill-group" id="skin-pills">
                    ${DICE_SKINS.map(s => {
                        const unlocked = profile.unlockedSkins.includes(s.id);
                        return `<button type="button" class="cyber-pill ${s.id === profile.activeSkin ? 'active' : ''}" data-skin="${s.id}" ${!unlocked ? 'disabled' : ''} data-tooltip="${unlocked ? s.name : s.requirement}">🎨 ${s.name}${unlocked ? '' : ' 🔒'}</button>`;
                    }).join('')}
                </div>
            </div>
        `;
        extrasBox.querySelectorAll('[data-mutator]').forEach(btn => {
            btn.addEventListener('click', () => {
                setActiveMutator(btn.dataset.mutator);
                extrasBox.querySelectorAll('[data-mutator]').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
        extrasBox.querySelectorAll('[data-skin]').forEach(btn => {
            btn.addEventListener('click', () => {
                if (setActiveSkin(btn.dataset.skin)) {
                    extrasBox.querySelectorAll('[data-skin]').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                }
            });
        });
        container.appendChild(extrasBox);

        // Vyčistíme a přidáme nový obsah
        if (ui.gameArea) {
            ui.gameArea.innerHTML = '';
            ui.gameArea.appendChild(container);
        } else {
            console.warn('⚠️ GameUI.renderMainMenu: gameArea není dostupný');
        }
    }

    /**
     * Upraví cílové skóre
     * @param {number} change - O kolik změnit skóre
     */

export function renderBasicGameOverView(ui, state) {
        ui.gameArea.innerHTML = '';

        const container = document.createElement('div');
        container.className = 'h-100 d-flex flex-column justify-content-center align-items-center p-3';

        const winner = state.players.find(p => p.score >= state.targetScore) ||
            state.players.reduce((prev, current) => (prev.score > current.score) ? prev : current);

        container.innerHTML = `
            <h1 class="text-neon-yellow mb-4">🏆 KONEC HRY</h1>
            <h2 class="text-neon-green mb-3">Vítěz: ${winner.name}</h2>
            <h3 class="text-neon-blue mb-4">Skóre: ${winner.score} bodů</h3>
            <div class="d-flex gap-3">
                <button class="btn btn-neon" data-neon-color="green" onclick="gameState.updateState({gamePhase: 'menu'})">
                    <i class="bi bi-house-fill me-2"></i>Hlavní menu
                </button>
                <button class="btn btn-neon" data-neon-color="blue" onclick="gameState.updateState({gamePhase: 'halloffame'})">
                    <i class="bi bi-trophy-fill me-2"></i>Síň slávy
                </button>
            </div>
        `;

        ui.gameArea.appendChild(container);
    }

