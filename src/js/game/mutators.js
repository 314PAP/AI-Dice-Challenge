/**
 * Herní mutátory a denní výzvy
 */

export const GAME_MUTATORS = [
    {
        id: 'classic',
        name: '🎲 Klasická hra',
        description: 'Standardní pravidla Farkle bez úprav.'
    },
    {
        id: 'golden_five',
        name: '⭐ Zlatá pětka',
        description: 'Každá jednotlivá 5 dává 2× bodů (100 místo 50).'
    },
    {
        id: 'sudden_death',
        name: '⚡ Rychlá smrt',
        description: 'Cíl 3 000 bodů, Farkle odečte 300 bodů.'
    },
    {
        id: 'high_roller',
        name: '🔥 Všechno nebo nic',
        description: 'Hot Dice uděluje +500 bonusových bodů!'
    }
];

let activeMutatorId = 'classic';

export function getActiveMutator() {
    return GAME_MUTATORS.find(m => m.id === activeMutatorId) || GAME_MUTATORS[0];
}

export function setActiveMutator(id) {
    if (GAME_MUTATORS.some(m => m.id === id)) {
        activeMutatorId = id;
    }
}
