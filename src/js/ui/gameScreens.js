import { renderGameOver as renderGameOverView } from "./gameOverScreen.js";
/**
 * Game Screens - Obrazovky pro herní módy
 * Přesunuto z gameUI.js pro zmenšení velikosti
 */

import { createNeonButton, createNeonCard } from './uiComponents.js';
import gameState from '../game/gameState.js';

export class GameScreens {
    /**
     * Vytvoří obrazovku pravidel
     */
    static createRulesScreen(callbacks) {
        const container = document.createElement('div');
        container.className = 'h-100 d-flex flex-column p-3';

        const header = document.createElement('div');
        header.className = 'text-center mb-3';
        header.innerHTML = '<h2 class="text-neon-blue mb-0"><i class="bi bi-book-fill me-2"></i>PRAVIDLA HRY</h2>';

        const content = document.createElement('div');
        content.className = 'flex-grow-1 overflow-auto text-neon-green';
        content.innerHTML = `
            <div class="mb-3">
                <h4 class="text-neon-yellow">🎯 CÍL HRY</h4>
                <p>Dosáhněte jako první hráč cílového skóre (výchozí 5000 bodů).</p>
            </div>
            <div class="mb-3">
                <h4 class="text-neon-yellow">🎲 ZÁKLADNÍ HRANÍ</h4>
                <ul>
                    <li>Házíte 6 kostkami</li>
                    <li>Vybíráte bodující kostky a odložíte je</li>
                    <li>Můžete pokračovat nebo ukončit tah</li>
                    <li>První zápis: minimálně 300 bodů</li>
                </ul>
            </div>
            <div class="mb-3">
                <h4 class="text-neon-yellow">💎 BODOVÁNÍ</h4>
                <ul>
                    <li><strong>1</strong> = 100 bodů</li>
                    <li><strong>5</strong> = 50 bodů</li>
                    <li><strong>Tři stejné:</strong> hodnota × 100 (tři 1 = 1000)</li>
                    <li><strong>Čtyři stejné:</strong> × 2</li>
                    <li><strong>Pět stejných:</strong> × 4</li>
                    <li><strong>Šest stejných:</strong> × 8</li>
                </ul>
            </div>
            <div class="mb-3">
                <h4 class="text-neon-orange">🔥 HOT DICE</h4>
                <p>Pokud odložíte všech 6 kostek, získáváte je zpět a můžete pokračovat!</p>
            </div>
            <div class="mb-3">
                <h4 class="text-neon-red">💥 FARKLE</h4>
                <p>Nehodíte-li žádné bodující kostky, přicházíte o všechny body v tahu!</p>
            </div>
        `;

        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'text-center mt-3';

        const backBtn = createNeonButton('ZPĚT DO MENU', 'orange', 'bi-arrow-left-circle-fill',
            callbacks.showMainMenu, 'btn w-100');
        buttonContainer.appendChild(backBtn);

        container.appendChild(header);
        container.appendChild(content);
        container.appendChild(buttonContainer);

        return container;
    }

    /**
     * Vytvoří obrazovku síně slávy
     */
    static createHallOfFameScreen(callbacks) {
        const container = document.createElement('div');
        container.className = 'h-100 d-flex flex-column p-3';

        const header = document.createElement('div');
        header.className = 'text-center mb-3';
        header.innerHTML = '<h2 class="text-neon-purple mb-0"><i class="bi bi-trophy-fill me-2"></i>SÍŇ SLÁVY</h2>';

        const content = document.createElement('div');
        content.className = 'flex-grow-1 overflow-auto text-center text-neon-yellow';
        content.innerHTML = `
            <div class="py-5">
                <i class="bi bi-trophy display-1 text-neon-yellow mb-3"></i>
                <h3>Zatím žádní vítězové</h3>
                <p class="text-neon-green">Buďte první, kdo dokončí hru!</p>
            </div>
        `;

        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'text-center mt-3';

        const backBtn = createNeonButton('ZPĚT DO MENU', 'orange', 'bi-arrow-left-circle-fill',
            callbacks.showMainMenu, 'btn w-100');
        buttonContainer.appendChild(backBtn);

        container.appendChild(header);
        container.appendChild(content);
        container.appendChild(buttonContainer);

        return container;
    }

    /**
     * Vytvoří obrazovku konce hry
     */
    static createGameEndScreen(winner, callbacks) {
        const container = document.createElement('div');
        container.className = 'h-100 d-flex flex-column justify-content-center align-items-center p-3 text-center';

        container.innerHTML = `
            <div class="mb-4">
                <i class="bi bi-trophy-fill display-1 text-neon-yellow"></i>
                <h1 class="text-neon-green mt-3">VÍTĚZ!</h1>
                <h2 class="text-neon-blue">${winner.name}</h2>
                <p class="text-neon-purple fs-4">Skóre: ${winner.score.toLocaleString()}</p>
            </div>
        `;

        const btnGroup = document.createElement('div');
        btnGroup.className = 'd-flex gap-3 flex-wrap justify-content-center';

        const newGameBtn = createNeonButton(
            'NOVÁ HRA',
            'green',
            'bi-arrow-clockwise',
            callbacks.startNewGame,
            'btn px-4'
        );

        const menuBtn = createNeonButton(
            'MENU',
            'blue',
            'bi-house-fill',
            callbacks.showMainMenu,
            'btn px-4'
        );

        btnGroup.appendChild(newGameBtn);
        btnGroup.appendChild(menuBtn);
        container.appendChild(btnGroup);

        return container;
    }

    /**
     * Zobrazí pravidla
     */
    showRules() {
        gameState.updateState({ gamePhase: 'rules' });
    }

    /**
     * Zobrazí síň slávy  
     */
    showHallOfFame() {
        gameState.updateState({ gamePhase: 'halloffame' });
    }

    /**
     * Vykreslí pravidla
     */
    renderRules(gameArea) {
        const container = document.createElement('div');
        container.className = 'd-flex flex-column h-100 p-2';

        const title = document.createElement('h1');
        title.className = 'text-neon-blue fs-fluid-1 mb-2 text-center';
        title.innerHTML = '<i class="bi bi-book-half"></i> Pravidla';
        container.appendChild(title);

        const rulesCard = createNeonCard('', 'blue', `
            <div class="mb-3">
                <h6 class="text-neon-yellow mb-2">🎯 Cíl hry</h6>
                <p class="text-neon-green small mb-0">Získej <strong class="text-neon-blue">10 000 bodů</strong> jako první hráč!</p>
            </div>
            
            <div class="mb-3">
                <h6 class="text-neon-yellow mb-2">🎲 Jak hrát krok za krokem</h6>
                <ol class="text-neon-green small mb-0 ps-3">
                    <li><strong class="text-neon-orange">Klikni "HODIT"</strong> - hodíš všemi dostupnými kostkami</li>
                    <li><strong class="text-neon-orange">Označ kostky</strong> - klikni na kostky s body (rozsvítí se)</li>
                    <li><strong class="text-neon-orange">Klikni "ODLOŽIT"</strong> - odložíš označené kostky</li>
                    <li><strong class="text-neon-orange">Rozhodnutí:</strong> "HODIT" znovu nebo "UKONČIT TAH"</li>
                </ol>
            </div>
            
            <div class="mb-3">
                <h6 class="text-neon-yellow mb-2">💰 Základní bodování</h6>
                <ul class="text-neon-green small mb-0 ps-3">
                    <li><strong class="text-neon-blue">Kostka 1</strong> = 100 bodů</li>
                    <li><strong class="text-neon-blue">Kostka 5</strong> = 50 bodů</li>
                    <li>Ostatní kostky (2, 3, 4, 6) = <strong class="text-neon-red">0 bodů</strong></li>
                </ul>
            </div>
            
            <div class="mb-3">
                <h6 class="text-neon-yellow mb-2">🏆 Kombinace</h6>
                <ul class="text-neon-green small mb-0 ps-3">
                    <li><strong class="text-neon-purple">Tři 1</strong> = 1000 bodů</li>
                    <li><strong class="text-neon-purple">Tři 2</strong> = 200 bodů</li>
                    <li><strong class="text-neon-purple">Tři 3</strong> = 300 bodů</li>
                    <li><strong class="text-neon-purple">Tři 4</strong> = 400 bodů</li>
                    <li><strong class="text-neon-purple">Tři 5</strong> = 500 bodů</li>
                    <li><strong class="text-neon-purple">Tři 6</strong> = 600 bodů</li>
                    <li><strong class="text-neon-blue">Čtyři stejné</strong> = základní body × 2</li>
                    <li><strong class="text-neon-blue">Pět stejných</strong> = základní body × 4</li>
                    <li><strong class="text-neon-blue">Šest stejných</strong> = <strong class="text-neon-yellow">5000 bodů</strong></li>
                </ul>
            </div>
            
            <div class="mb-3">
                <h6 class="text-neon-yellow mb-2">🎰 Speciální kombinace</h6>
                <ul class="text-neon-green small mb-0 ps-3">
                    <li><strong class="text-neon-orange">Tři dvojice</strong> (např. 223344) = <strong class="text-neon-yellow">1500 bodů</strong></li>
                    <li><strong class="text-neon-orange">Postupka</strong> (123456) = <strong class="text-neon-yellow">2000 bodů</strong></li>
                </ul>
            </div>
            
            <div class="mb-3">
                <h6 class="text-neon-orange mb-2">🔥 HOT DICE</h6>
                <p class="text-neon-green small mb-0">Pokud odložíš <strong>všech 6 kostek</strong>, dostaneš je zpět a můžeš pokračovat v házení!</p>
            </div>
            
            <div class="mb-3">
                <h6 class="text-neon-red mb-2">⚠️ FARKLE (Riziko)</h6>
                <p class="text-neon-red small mb-0">Nehodíš <strong>žádnou 1, 5 nebo kombinaci</strong>? <strong>Ztratíš všechny body z celého tahu!</strong></p>
            </div>
            
            <div class="mb-0">
                <h6 class="text-neon-orange mb-2">🚀 První zápis</h6>
                <p class="text-neon-green small mb-0">Pro první zápis potřebuješ minimálně <strong class="text-neon-yellow">300 bodů</strong> v jednom tahu.</p>
            </div>
        `);

        // Wrapper pro scroll a overflow
        const scrollWrapper = document.createElement('div');
        scrollWrapper.className = 'flex-grow-1 overflow-auto mb-2';
        scrollWrapper.appendChild(rulesCard);
        container.appendChild(scrollWrapper);

        const backBtn = createNeonButton('ZPĚT', 'orange', 'bi-arrow-left',
            () => gameState.updateState({ gamePhase: 'menu' }),
            'px-4 py-2 mx-auto d-block w-auto text-center d-flex align-items-center justify-content-center fw-bold');
        container.appendChild(backBtn);

        if (gameArea) {
            gameArea.innerHTML = '';
            gameArea.appendChild(container);
        }
    }

    /**
     * Vykreslí síň slávy
     */
    async renderHallOfFame(gameArea, state = null) {
        const container = document.createElement('div');
        container.className = 'd-flex flex-column h-100 p-1';

        const title = document.createElement('h1');
        title.className = 'text-neon-orange fs-fluid-1 mb-2 text-center';
        title.innerHTML = '<i class="bi bi-trophy-fill"></i> Síň slávy';
        container.appendChild(title);

        // Zkontrolujeme, jestli se má zobrazit formulář pro uložení
        if (state && state.showSaveForm && state.lastGameWinner) {
            const saveForm = this.createSaveToHallOfFameForm(state.lastGameWinner);
            container.appendChild(saveForm);

            if (gameArea) {
                gameArea.innerHTML = '';
                gameArea.appendChild(container);
            }
            return;
        }

        const table = document.createElement('div');

        try {
            // Načteme reálná data ze síně slavy
            const { getHallOfFame, clearHallOfFame } = await import('../utils/hallOfFame.js');
            let hallOfFameData = getHallOfFame();

            // Vyfiltrujeme AI a obecné hráče z existujících dat
            const aiNames = ['Gemini', 'ChatGPT', 'Claude', 'AI'];
            const genericNames = ['Hráč', 'Player', 'User'];
            const validEntries = hallOfFameData.filter(entry =>
                !aiNames.includes(entry.name) && !genericNames.includes(entry.name)
            );

            // Pokud se data změnila, aktualizujeme localStorage
            if (validEntries.length !== hallOfFameData.length) {
                clearHallOfFame();
                // Znovu uložíme jen validní záznamy
                const { addScoreToHallOfFame } = await import('../utils/hallOfFame.js');
                for (const entry of validEntries) {
                    addScoreToHallOfFame(entry.name, entry.score);
                }
                hallOfFameData = validEntries;
            }

            let tableContent;
            if (hallOfFameData.length === 0) {
                // Prázdná síň slavy
                tableContent = `
                    <div class="text-center p-4">
                        <i class="bi bi-trophy text-neon-orange fs-1 mb-3 d-block"></i>
                        <p class="text-neon-blue">Zatím žádné záznamy</p>
                        <p class="text-neon-green small">Dokončete hru a staňte se prvním v síni slavy!</p>
                    </div>
                `;
            } else {
                // Zobrazíme reálná data
                const rows = hallOfFameData.map((entry, index) =>
                    `<tr>
                        <td class="text-neon-blue fw-bold">${index + 1}. ${entry.name}</td>
                        <td class="text-neon-green fw-bold">${entry.score.toLocaleString()}</td>
                    </tr>`
                ).join('');

                tableContent = `
                    <div class="table-responsive">
                        <table class="table table-dark table-striped table-sm">
                            <thead>
                                <tr>
                                    <th class="text-neon-orange"><i class="bi bi-person-fill me-1"></i>Hráč</th>
                                    <th class="text-neon-green"><i class="bi bi-bar-chart-fill me-1"></i>Skóre</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${rows}
                            </tbody>
                        </table>
                    </div>
                `;
            }

            table.innerHTML = tableContent;
        } catch (error) {
            console.error('❌ Chyba při načítání síně slavy:', error);
            table.innerHTML = `
                <div class="text-center p-4">
                    <i class="bi bi-exclamation-triangle text-neon-red fs-1 mb-3 d-block"></i>
                    <p class="text-neon-red">Chyba při načítání síně slavy</p>
                </div>
            `;
        }

        container.appendChild(table);

        const backBtn = createNeonButton('ZPĚT', 'orange', 'bi-arrow-left',
            () => gameState.updateState({ gamePhase: 'menu' }),
            'px-4 py-2 mx-auto d-block w-auto text-center d-flex align-items-center justify-content-center fw-bold');
        container.appendChild(backBtn);

        if (gameArea) {
            gameArea.innerHTML = '';
            gameArea.appendChild(container);
        }
    }

    /**
     * Vykreslí obrazovku konce hry s výsledky a možností uložení do síně slávy
     */
    renderGameOver(gameArea, state) {
        return renderGameOverView(gameArea, state);
    }
}

export default GameScreens;
