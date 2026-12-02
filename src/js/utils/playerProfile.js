/**
 * Player Profile - Statistiky hráče, úspěchy a odemykatelné skiny kostek
 */

const STORAGE_KEY = 'aidice_player_profile_v1';

const DEFAULT_PROFILE = {
    gamesPlayed: 0,
    wins: 0,
    bestTurnScore: 0,
    hotDiceCount: 0,
    longestNoFarkleStreak: 0,
    currentNoFarkleStreak: 0,
    activeSkin: 'cyber',
    unlockedSkins: ['cyber']
};

export const DICE_SKINS = [
    { id: 'cyber', name: 'Kyber-azurová', requirement: 'Výchozí' },
    { id: 'plasma', name: 'Plazma purpurová', requirement: '1× výhra nebo Hot Dice' },
    { id: 'gold', name: 'Zlatý jackpot', requirement: 'Tah 1000+ bodů' }
];

export function getProfile() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return { ...DEFAULT_PROFILE };
        return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    } catch {
        return { ...DEFAULT_PROFILE };
    }
}

function saveProfile(profile) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
        // Ignorovat chybu úložiště
    }
}

export function setActiveSkin(skinId) {
    const profile = getProfile();
    if (!profile.unlockedSkins.includes(skinId)) return false;
    profile.activeSkin = skinId;
    saveProfile(profile);
    applySkinToBody(skinId);
    return true;
}

export function applySkinToBody(skinId = null) {
    if (typeof document === 'undefined') return;
    const id = skinId || getProfile().activeSkin;
    document.body.classList.remove('dice-skin-cyber', 'dice-skin-plasma', 'dice-skin-gold');
    document.body.classList.add(`dice-skin-${id}`);
}

export function recordTurnStats({ turnScore = 0, isFarkle = false, isHotDice = false }) {
    const p = getProfile();
    if (turnScore > p.bestTurnScore) p.bestTurnScore = turnScore;
    if (isHotDice) p.hotDiceCount += 1;
    if (isFarkle) {
        p.currentNoFarkleStreak = 0;
    } else if (turnScore > 0) {
        p.currentNoFarkleStreak += 1;
        if (p.currentNoFarkleStreak > p.longestNoFarkleStreak) {
            p.longestNoFarkleStreak = p.currentNoFarkleStreak;
        }
    }
    if ((isHotDice || p.wins > 0) && !p.unlockedSkins.includes('plasma')) {
        p.unlockedSkins.push('plasma');
    }
    if (turnScore >= 1000 && !p.unlockedSkins.includes('gold')) {
        p.unlockedSkins.push('gold');
    }
    saveProfile(p);
    return p;
}

export function recordGameResult(won) {
    const p = getProfile();
    p.gamesPlayed += 1;
    if (won) {
        p.wins += 1;
        if (!p.unlockedSkins.includes('plasma')) p.unlockedSkins.push('plasma');
    }
    saveProfile(p);
    return p;
}
