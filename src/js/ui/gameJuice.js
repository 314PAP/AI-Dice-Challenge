/**
 * Game Juice - Vizuální efekty, plovoucí body, částice a screen shake
 */

export function showFloatingPoints(targetEl, points, color = '#39ff14') {
    if (!targetEl || !points || typeof document === 'undefined') return;
    const rect = targetEl.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'floating-points';
    el.textContent = `+${points}!`;
    el.style.left = `${rect.left + rect.width / 2}px`;
    el.style.top = `${rect.top}px`;
    el.style.color = color;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1100);
}

export function spawnParticles(targetEl, count = 18, colors = ['#39ff14', '#00f0ff', '#ff00ff', '#ffd700']) {
    if (typeof document === 'undefined') return;
    const rect = targetEl ? targetEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'juice-particle';
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const dist = 45 + Math.random() * 85;
        p.style.left = `${cx}px`;
        p.style.top = `${cy}px`;
        p.style.background = colors[i % colors.length];
        p.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
        p.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        p.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 900);
    }
}

export function triggerFarkleShake(containerSelector = '#game-area') {
    if (typeof document === 'undefined') return;
    const el = document.querySelector(containerSelector) || document.body;
    el.classList.remove('farkle-shake');
    void el.offsetWidth;
    el.classList.add('farkle-shake');
    setTimeout(() => el.classList.remove('farkle-shake'), 500);
}
