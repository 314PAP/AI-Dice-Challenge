import assert from 'node:assert/strict';
import {
    rollDie,
    rollDice,
    calculatePoints,
    countDiceValues,
    hasScoringDice,
    isValidFarkleCombination
} from '../../src/js/game/diceMechanics.js';

let passed = 0;
let failed = 0;

function test(name, fn) {
    try {
        fn();
        console.log(`✅ ${name}`);
        passed++;
    } catch (err) {
        console.error(`❌ ${name}: ${err.message}`);
        failed++;
    }
}

// 1. Házení kostkami
test('rollDie vrací číslo 1–6', () => {
    for (let i = 0; i < 50; i++) {
        const v = rollDie();
        assert.ok(v >= 1 && v <= 6 && Number.isInteger(v));
    }
});

test('rollDice(6) vrací 6 kostek v rozsahu 1–6', () => {
    const dice = rollDice(6);
    assert.equal(dice.length, 6);
    dice.forEach(d => assert.ok(d >= 1 && d <= 6));
});

// 2. Jednotlivé kostky (1 a 5)
test('Jedna 1 = 100 bodů', () => {
    assert.equal(calculatePoints([1]), 100);
});
test('Dvě 1 = 200 bodů', () => {
    assert.equal(calculatePoints([1, 1]), 200);
});
test('Jedna 5 = 50 bodů', () => {
    assert.equal(calculatePoints([5]), 50);
});
test('Kombinace 1 a 5 = 150 bodů', () => {
    assert.equal(calculatePoints([1, 5]), 150);
});

// 3. Trojice a více stejných
test('Tři 1 = 1000 bodů', () => {
    assert.equal(calculatePoints([1, 1, 1]), 1000);
});
test('Čtyři 1 = 2000 bodů', () => {
    assert.equal(calculatePoints([1, 1, 1, 1]), 2000);
});
test('Tři 2 = 200 bodů', () => {
    assert.equal(calculatePoints([2, 2, 2]), 200);
});
test('Čtyři 3 = 600 bodů', () => {
    assert.equal(calculatePoints([3, 3, 3, 3]), 600);
});
test('Pět 4 = 1600 bodů', () => {
    assert.equal(calculatePoints([4, 4, 4, 4, 4]), 1600);
});
test('Šest 6 = 5000 bodů', () => {
    assert.equal(calculatePoints([6, 6, 6, 6, 6, 6]), 5000);
});

// 4. Speciální kombinace (6 kostek)
test('Postupka 1-6 = 2000 bodů', () => {
    assert.equal(calculatePoints([1, 2, 3, 4, 5, 6]), 2000);
    assert.equal(calculatePoints([6, 4, 2, 1, 5, 3]), 2000);
});
test('Tři páry = 1500 bodů', () => {
    assert.equal(calculatePoints([2, 2, 3, 3, 4, 4]), 1500);
    assert.equal(calculatePoints([1, 1, 5, 5, 6, 6]), 1500);
});

// 5. Farkle & hasScoringDice
test('Farkle detekce (2, 3, 4, 6, 2, 3)', () => {
    assert.equal(calculatePoints([2, 3, 4, 6, 2, 3]), 0);
    assert.equal(hasScoringDice([2, 3, 4, 6, 2, 3]), false);
});
test('Není Farkle pokud je tam 1 nebo 5', () => {
    assert.equal(hasScoringDice([2, 3, 4, 6, 2, 5]), true);
    assert.equal(hasScoringDice([2, 3, 4, 6, 2, 1]), true);
});

// 6. countDiceValues & isValidFarkleCombination
test('countDiceValues správně spočítá výskyty', () => {
    const counts = countDiceValues([1, 1, 5, 6, 6, 6]);
    assert.equal(counts[1], 2);
    assert.equal(counts[5], 1);
    assert.equal(counts[6], 3);
});
test('isValidFarkleCombination odmítne nebodující výběr', () => {
    assert.equal(isValidFarkleCombination([2, 3]), false);
    assert.equal(isValidFarkleCombination([1, 5]), true);
});

console.log(`\n📊 Výsledek: ${passed} prošlo, ${failed} selhalo.`);
if (failed > 0) process.exit(1);
