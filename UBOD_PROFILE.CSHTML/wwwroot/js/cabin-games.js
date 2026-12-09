/* FLIGHT N°001 — optional seatback game library. No dependencies. */
(() => {
    'use strict';
    const games = [
        { id: 'radar', title: 'Air Traffic Control', code: 'ATC', desc: 'Guide an animated aircraft through a live radar route.', label: 'Best clearance', unit: 'points' },
        { id: 'baggage', title: 'Baggage Inspector', code: 'XRY', desc: 'Search a packed X-ray suitcase. Training or express scan.', label: 'Best express scan', unit: 'points' },
        { id: 'decoder', title: 'Departure Decoder', code: 'DEC', desc: 'Beginner-friendly code puzzles with helpful clues.', label: 'Best solve', unit: 'points' },
        { id: 'memory', title: 'Cabin Memory', code: 'MEM', desc: 'Flip illustrated travel cards. Six or eight pairs.', label: 'Economy best', unit: 'moves' }
    ];
    const storageKey = 'flight-n001-cabin-games-v2';
    let best = {};
    try { const data = JSON.parse(localStorage.getItem(storageKey) || '{}'); if (data && typeof data === 'object') best = data; } catch { /* storage optional */ }
    const shuffle = items => {
        const a = [...items];
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; }
        return a;
    };
    function record(id, value) {
        if (!Number.isFinite(value)) return;
        const old = best[id];
        if (!Number.isFinite(old) || (id.startsWith('memory') ? value < old : value > old)) {
            best[id] = value;
            try { localStorage.setItem(storageKey, JSON.stringify(best)); } catch { /* play without storage */ }
        }
    }
    // Small original vector icons; text names are also provided for assistive technology.
    const symbols = {
        laptop: '<rect x="5" y="5" width="22" height="17" rx="2"/><path d="M2 25h28l-3 3H5z"/>',
        usb: '<path d="M11 3h10v9H11zM8 12h16v17H8zM14 5v4m4-4v4"/>',
        cable: '<path d="M6 4v8a9 9 0 0 0 18 0V8M3 4h6M21 4h6v4h-6zM15 21v8"/>',
        headphones: '<path d="M5 17V14a11 11 0 0 1 22 0v3M5 16h6v11H5zM21 16h6v11h-6z"/>',
        mouse: '<rect x="8" y="3" width="16" height="26" rx="8"/><path d="M16 4v9M8 14h16"/>',
        book: '<path d="M3 5h10l3 3 3-3h10v22H19l-3 2-3-2H3zM16 8v20"/>',
        glasses: '<circle cx="8" cy="17" r="6"/><circle cx="24" cy="17" r="6"/><path d="M14 17q2-4 4 0M2 15l2-8m26 8-2-8"/>',
        bottle: '<path d="M12 3h8v6l4 6v13H8V15l4-6zM8 17h16"/>',
        watch: '<circle cx="16" cy="16" r="8"/><path d="M12 8V2h8v6m-8 16v6h8v-6m-4-13v5l4 2"/>',
        key: '<circle cx="9" cy="9" r="6"/><path d="M13 13l16 16m-7-7 4-4m-8 0 4-4"/>',
        wallet: '<rect x="3" y="7" width="26" height="19" rx="3"/><path d="M20 13h9v8h-9zM23 17h1"/>',
        camera: '<rect x="3" y="9" width="26" height="19" rx="3"/><circle cx="16" cy="18" r="6"/><path d="M9 9l3-5h8l3 5"/>',
        plane: '<path d="M16 2l3 11 11 7v4l-11-3-1 7 4 2H10l4-2-1-7-11 3v-4l11-7z"/>',
        case: '<rect x="5" y="9" width="22" height="20" rx="3"/><path d="M11 9V4h10v5M10 12v14m12-14v14"/>',
        passport: '<rect x="6" y="3" width="20" height="26" rx="2"/><circle cx="16" cy="14" r="6"/><path d="M10 14h12M16 8q-6 6 0 12m0-12q6 6 0 12M11 24h10"/>',
        compass: '<circle cx="16" cy="16" r="13"/><path d="M21 7l-3 11-7 7 3-11z"/>',
        ticket: '<path d="M3 8h26v6a3 3 0 0 0 0 6v5H3v-5a3 3 0 0 0 0-6zM21 9v4m0 3v3m0 3v2"/>',
        cloud: '<path d="M9 26a7 7 0 1 1 0-14 8 8 0 0 1 15-2 8 8 0 1 1 0 16z"/>'
    };
    const icon = (name) => `<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;
    const names = { laptop: 'Laptop', usb: 'USB drive', cable: 'Cable', headphones: 'Headphones', mouse: 'Mouse', book: 'Book', glasses: 'Glasses', bottle: 'Bottle', watch: 'Watch', key: 'Key', wallet: 'Wallet', camera: 'Camera', plane: 'Aircraft', case: 'Suitcase', passport: 'Passport', compass: 'Compass', ticket: 'Ticket', cloud: 'Cloud' };
    const libraryArt = {
        radar: '<svg viewBox="0 0 160 88" aria-hidden="true"><g fill="none" stroke="#79ac81" opacity=".55"><circle cx="80" cy="44" r="19"/><circle cx="80" cy="44" r="37"/><path d="M0 44H160M80 0V88"/></g><path d="M80 44L95 4 125 17Z" fill="#80df8f" opacity=".2"/><path d="M12 72L48 20 102 48 148 12" stroke="#f5c542" stroke-width="2" stroke-dasharray="4 3" fill="none"/><g fill="#f5c542"><circle cx="12" cy="72" r="3"/><circle cx="48" cy="20" r="3"/><circle cx="102" cy="48" r="3"/><circle cx="148" cy="12" r="3"/></g><path d="M98 44l8-14 2 1-3 13 12 3-1 3-12-1-2 9-3-1-1-9-8 2-1-2Z" fill="#faf0c9"/></svg>',
        baggage: '<svg viewBox="0 0 160 88" aria-hidden="true"><rect x="9" y="12" width="142" height="69" rx="15" fill="#17606e88" stroke="#83e6e6"/><path d="M61 12V5H99V12" fill="none" stroke="#83e6e6"/><g stroke="#8ce7e5" fill="#8ce7e533" stroke-width="2"><rect x="20" y="25" width="46" height="27" rx="2"/><path d="M17 55H71L65 60H22Z"/><path d="M101 48V35a16 16 0 0 1 32 0v13" fill="none"/><rect x="96" y="41" width="10" height="21" rx="3"/><rect x="128" y="41" width="10" height="21" rx="3"/></g><path d="M72 35Q104 66 72 70T75 53" stroke="#e7cc86" stroke-width="3" fill="none"/><rect x="35" y="64" width="24" height="10" fill="#e7cc8666" stroke="#e7cc86"/></svg>',
        decoder: '<svg viewBox="0 0 160 88" aria-hidden="true"><text x="80" y="19" fill="#f5c542" text-anchor="middle" font-size="8" font-family="monospace">DEPARTURE CODE</text>' + ["R", "A", "Z", "O", "R"].map((c, i) => `<rect x="${8 + i * 29}" y="27" width="26" height="41" rx="2" fill="#354137" stroke="#80917a"/><text x="${21 + i * 29}" y="55" text-anchor="middle" font-family="monospace" font-size="23" font-weight="bold" fill="#f5efdb">${c}</text><path d="M${8 + i * 29} 47h26" stroke="#0c140e"/>`).join('') + '</svg>',
        memory: '<svg viewBox="0 0 160 88" aria-hidden="true">' + Array.from({ length: 8 }, (_, i) => `<rect x="${12 + i % 4 * 35}" y="${8 + Math.floor(i / 4) * 36}" width="30" height="32" rx="3" fill="${i === 1 || i === 6 ? '#e6d5a9' : '#355640'}" stroke="#8aa68a"/><text x="${27 + i % 4 * 35}" y="${28 + Math.floor(i / 4) * 36}" text-anchor="middle" font-size="14" fill="${i === 1 || i === 6 ? '#254333' : '#f5c542'}">${i === 1 || i === 6 ? '✈' : '✦'}</text>`).join('') + '</svg>'
    };
    let active = null;
    function stop() { if (active) { active.dispose(); active = null; } }
    function init() {
        const root = document.getElementById('boarding-gates');
        if (!root) return;
        const cabin = root.querySelector('[data-bg-cabin]');
        if (!cabin || root.dataset.cgInstalled) return;
        root.dataset.cgInstalled = 'true';
        const controllers = [];
        root.querySelectorAll('[data-bg-project]').forEach(project => {
            const nav = project.querySelector('.bg-ife-nav');
            const content = project.querySelector('[data-bg-screen-content]');
            if (!nav || !content) return;
            const originalMenus = [...nav.querySelectorAll('[data-bg-menu]')];
            const originalViews = [...content.querySelectorAll('[data-bg-view]')];
            const tab = document.createElement('button');
            tab.type = 'button'; tab.textContent = 'Games'; tab.className = 'cg-tab'; tab.setAttribute('aria-pressed', 'false');
            nav.append(tab);
            const panel = document.createElement('section'); panel.className = 'cg-panel'; panel.hidden = true; panel.setAttribute('aria-label', 'In-flight games'); content.append(panel);
            let cleanup = () => { };
            function dispose() { cleanup(); cleanup = () => { }; }
            function hide() { dispose(); panel.hidden = true; tab.setAttribute('aria-pressed', 'false'); if (active === controller) active = null; }
            const controller = { dispose: hide };
            controllers.push(controller);
            function library(focus = false) {
                dispose();
                panel.innerHTML = `<header class="cg-header"><div><small>FLIGHT N°001 / SEAT 01A</small><h4>Cabin arcade.</h4><p>Your seatback game collection.</p></div><span class="cg-status">● OFFLINE READY</span></header><div class="cg-library">${games.map(g => `<button type="button" class="cg-card" data-cg-start="${g.id}"><div class="cg-library-art cg-art-${g.id}">${libraryArt[g.id]}<span>${g.code}</span></div><strong>${g.title}</strong><span>${g.desc}</span><small>${g.label}: ${Number.isFinite(best[g.id]) ? best[g.id] + ' ' + g.unit : '—'}${g.id === 'memory' && Number.isFinite(best['memory-hard']) ? ' · First class: ' + best['memory-hard'] + ' moves' : g.id === 'baggage' && Number.isFinite(best['baggage-training']) ? ' · Training: ' + best['baggage-training'] + ' points' : ''}</small><b>PLAY →</b></button>`).join('')}</div><p class="cg-foot">Personal bests stay on this browser. Games are optional and do not affect Explorer clearance.</p>`;
                panel.querySelectorAll('[data-cg-start]').forEach(b => b.addEventListener('click', () => start(b.dataset.cgStart)));
                if (focus) panel.querySelector('[data-cg-start]')?.focus({ preventScroll: true });
            }
            function start(id) {
                dispose(); const game = games.find(g => g.id === id); if (!game) return;
                panel.innerHTML = `<header class="cg-gamehead"><button type="button" class="cg-back">← LIBRARY</button><div><small>NOW PLAYING / ${game.code}</small><h4>${game.title}</h4></div></header><div class="cg-body"></div>`;
                panel.querySelector('.cg-back').addEventListener('click', () => library(true));
                const body = panel.querySelector('.cg-body');
                const finish = (won, value, message, scoreKey = id) => {
                    dispose(); if (won) record(scoreKey, value);
                    body.innerHTML = `<div class="cg-result"><small>${won ? 'MISSION COMPLETE' : 'TRY AGAIN'}</small><h5>${won ? 'Cleared for arrival.' : 'Back to the gate.'}</h5><p>${message}</p>${won ? `<strong>${value} ${game.unit}</strong><span>${scoreKey === 'memory-hard' ? 'First class best' : scoreKey === 'baggage-training' ? 'Training best' : game.label}: ${best[scoreKey]} ${game.unit}</span>` : ''}<div class="cg-actions"><button type="button" data-cg-retry>PLAY AGAIN</button><button type="button" data-cg-library>LIBRARY</button></div></div>`;
                    body.querySelector('[data-cg-retry]').onclick = () => start(id);
                    body.querySelector('[data-cg-library]').onclick = () => library(true);
                    body.querySelector('[data-cg-retry]').focus({ preventScroll: true });
                };
                cleanup = ({ radar, baggage, decoder, memory })[id](body, finish) || (() => { });
                panel.querySelector('.cg-back').focus({ preventScroll: true });
            }
            tab.addEventListener('click', () => {
                if (!panel.hidden) return;
                stop(); active = controller;
                originalMenus.forEach(b => b.setAttribute('aria-pressed', 'false'));
                originalViews.forEach(v => v.hidden = true);
                panel.hidden = false; tab.setAttribute('aria-pressed', 'true'); library();
            });
            originalMenus.forEach(b => b.addEventListener('click', hide));
            // Original JS owns its menus and refreshes them on boarding. We only manage our panel.
        });
        root.querySelector('[data-bg-return]')?.addEventListener('click', stop);
        const observer = new MutationObserver(() => { if (cabin.hidden) controllers.forEach(c => c.dispose()); });
        observer.observe(cabin, { attributes: true, attributeFilter: ['hidden'] });
        // Stop timers when leaving the cabin via the gate return or the tab being hidden.
        window.addEventListener('pagehide', stop);
    }
    const action = (label, attr) => `<button type="button" ${attr}>${label}</button>`;
    const clockText = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    function radar(body, finish) {
        const points = [{ id: 'CEB', x: 10, y: 80 }, { id: 'KILO', x: 29, y: 22 }, { id: 'LIMA', x: 29, y: 66 }, { id: 'MIKE', x: 54, y: 25 }, { id: 'NOV', x: 55, y: 76 }, { id: 'OSCAR', x: 76, y: 39 }, { id: 'PAPA', x: 77, y: 79 }, { id: 'NKL', x: 91, y: 15 }];
        // Two cleared corridors keep the aircraft outside the depicted central weather cell.
        const route = shuffle([['KILO', 'MIKE', 'OSCAR', 'NKL'], ['LIMA', 'NOV', 'PAPA', 'NKL']])[0];
        let step = 0, errors = 0, busy = false, stopped = false, timer, animation;
        const visited = ['CEB'];
        const coords = id => points.find(p => p.id === id);
        body.innerHTML = `<div class="cg-mission"><div><small>TRAINING FLIGHT / CEB–NKL</small><strong>You're the controller.</strong><p>Read the clearance below, then guide the aircraft one waypoint at a time. Avoid the red weather cell.</p></div><span class="cg-tag">4 LEGS</span></div><div class="cg-route-strip" data-cg-route></div><div class="cg-metrics"><span data-cg-errors></span><span data-cg-fuel></span></div><div class="cg-radar cg-radar-v2" aria-label="Training radar"><div class="cg-sweep"></div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><circle cx="50" cy="50" r="15"/><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="45"/><path d="M0 50h100M50 0v100"/><path d="M38 39 Q44 31 49 40 T62 47 Q60 57 50 58 T38 39Z" fill="#a7514938" stroke="#e98677" stroke-dasharray="1 1"/><polyline class="cg-planned" data-cg-plan/><polyline data-cg-trail points="10,80"/></svg><span class="cg-weather">WX</span>${points.map(p => `<button type="button" data-cg-waypoint="${p.id}" style="--x:${p.x}%;--y:${p.y}%"><i></i>${p.id}</button>`).join('')}<div class="cg-aircraft" aria-hidden="true">${icon('plane')}</div></div><div class="cg-radarlegend"><span>● CLEARED</span><span>◌ WAYPOINT</span><span>▧ WEATHER</span></div><p class="cg-live" role="status"></p><div class="cg-actions">${action('SHOW NEXT WAYPOINT', 'data-cg-radar-hint')}</div>`;
        const live = body.querySelector('.cg-live'), plane = body.querySelector('.cg-aircraft'); let pos = coords('CEB');
        const place = p => { plane.style.left = p.x + '%'; plane.style.top = p.y + '%'; }; place(pos);
        function paint() { body.querySelector('[data-cg-route]').innerHTML = ['CEB', ...route].map((id, i) => `<span class="${i <= step ? 'cg-done' : i === step + 1 ? 'cg-next-leg' : ''}">${i <= step ? '✓ ' : ''}${id}</span>`).join('<b>›</b>'); body.querySelector('[data-cg-errors]').textContent = `WARNINGS ${errors}/3`; body.querySelector('[data-cg-fuel]').textContent = `LEGS ${step}/4`; body.querySelector('[data-cg-plan]').setAttribute('points', visited.map(id => { const p = coords(id); return `${p.x},${p.y}`; }).join(' ')); body.querySelectorAll('[data-cg-waypoint]').forEach(b => { let done = visited.includes(b.dataset.cgWaypoint); b.classList.toggle('cg-visited', done); b.disabled = done || busy; }); }
        function fly(to, cb) { const from = pos; const angle = Math.atan2((to.y - from.y) * .65, to.x - from.x) * 180 / Math.PI + 90; plane.style.setProperty('--heading', angle + 'deg'); let start = performance.now(); const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 700; const tick = now => { if (stopped) return; const f = Math.min(1, (now - start) / duration); const p = { x: from.x + (to.x - from.x) * f, y: from.y + (to.y - from.y) * f }; place(p); body.querySelector('[data-cg-trail]').setAttribute('points', [...visited.map(id => { const q = coords(id); return `${q.x},${q.y}`; }), `${p.x},${p.y}`].join(' ')); if (f < 1) animation = requestAnimationFrame(tick); else { pos = to; cb(); } }; animation = requestAnimationFrame(tick); }
        paint(); live.textContent = `Tower: cleared to ${route[0]}. Select it on radar.`;
        body.querySelector('[data-cg-radar-hint]').onclick = () => { if (busy) return; const b = body.querySelector(`[data-cg-waypoint="${route[step]}"]`); b?.classList.add('cg-hinted'); live.textContent = `Tower repeats: proceed to ${route[step]}.`; };
        body.querySelectorAll('[data-cg-waypoint]').forEach(b => b.onclick = () => { if (busy || stopped) return; const id = b.dataset.cgWaypoint; if (id !== route[step]) { errors++; b.classList.add('cg-alert'); clearTimeout(timer); timer = setTimeout(() => b.classList.remove('cg-alert'), 450); if (errors === 3) { finish(false, 0, 'Flight diverted after three warnings. Read the clearance and try again.'); return; } paint(); live.textContent = `Hold position! Next clearance is ${route[step]}.`; return; } busy = true; paint(); b.classList.remove('cg-hinted'); live.textContent = `${id} confirmed. Aircraft en route…`; fly(coords(id), () => { visited.push(id); step++; busy = false; paint(); if (step === 4) { finish(true, 100 - errors * 20, errors === 0 ? 'Perfect flight! All four legs cleared without a warning.' : 'Safe arrival! All four legs cleared.'); return; } live.textContent = `Tower: ${id} reached. Proceed to ${route[step]}.`; }); });
        return () => { stopped = true; cancelAnimationFrame(animation); clearTimeout(timer); };
    }
    // X-ray illustrations use translucent layered vector shapes, not separate tiles.
    const xrayShapes = {
        laptop: '<rect x="3" y="4" width="26" height="20" rx="2"/><rect x="5" y="6" width="22" height="15" fill="none"/><path d="M1 25H31L28 29H4Z"/><path d="M12 27h8"/>',
        headphones: '<path d="M4 20V14a12 12 0 0 1 24 0v6" fill="none" stroke-width="3"/><rect x="2" y="15" width="8" height="13" rx="3"/><rect x="22" y="15" width="8" height="13" rx="3"/><path d="M6 17v9m20-9v9"/>',
        cable: '<path d="M5 3v5h5V3H5m20 21v5h5v-5z"/><path d="M8 8C8 28 29 5 19 5S2 27 15 25s13-12 13-1" fill="none" stroke-width="2.4"/>',
        camera: '<rect x="2" y="9" width="28" height="20" rx="3"/><path d="M8 9l3-5h10l3 5"/><circle cx="17" cy="19" r="8" fill="#0f3344"/><circle cx="17" cy="19" r="5" fill="none"/><rect x="4" y="12" width="5" height="3"/>',
        usb: '<rect x="8" y="11" width="16" height="18" rx="2"/><rect x="11" y="2" width="10" height="11"/><path d="M14 4v5m4-5v5M11 17h10m-10 3h10"/>',
        mouse: '<rect x="7" y="2" width="18" height="28" rx="9"/><path d="M16 3v12M8 14h16"/><rect x="14" y="6" width="4" height="6" rx="1"/>',
        book: '<rect x="3" y="3" width="25" height="27" rx="2"/><path d="M7 3v27m3-22h15m-15 4h15m-15 4h15m-15 4h15m-15 4h15"/>',
        bottle: '<path d="M11 2h10v6l5 7v14H6V15l5-7Z"/><path d="M6 17h20M6 24h20M12 4h8"/>',
        glasses: '<path d="M2 11l4-6m24 6-4-6M13 15q3-4 6 0" fill="none"/><rect x="1" y="11" width="13" height="11" rx="5"/><rect x="18" y="11" width="13" height="11" rx="5"/>',
        wallet: '<rect x="2" y="5" width="28" height="23" rx="3"/><path d="M4 9h24m-24 4h24m-9 3h11v7H19Z"/><circle cx="23" cy="19.5" r="1"/>',
        watch: '<path d="M12 2h8v28h-8Z"/><circle cx="16" cy="16" r="9"/><circle cx="16" cy="16" r="6" fill="#173a45"/><path d="M16 11v5l4 2"/>',
        key: '<circle cx="9" cy="9" r="7"/><circle cx="9" cy="9" r="3" fill="#123744"/><path d="M14 14l15 15 2-3-4-4-3 2-3-4 2-3-6-6Z"/>'
    };
    const xrayIcon = id => `<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor" fill-opacity=".27" stroke="currentColor" stroke-width=".8" stroke-linejoin="round">${xrayShapes[id]}</svg>`;
    function baggage(body, finish) {
        let cleanup = () => { };
        function setup() { body.innerHTML = `<div class="cg-mission"><div><small>SECURITY TRAINING / X-RAY 01</small><strong>Inspect a packed suitcase.</strong><p>Find only the objects on your manifest. Use the scan to look through the luggage.</p></div></div><div class="cg-difficulty"><button type="button" data-cg-mode="easy"><strong>Training</strong><span>8 objects · no timer · hints</span></button><button type="button" data-cg-mode="normal"><strong>Express scan</strong><span>12 objects · 60 sec · 2 hints</span></button></div>`; body.querySelectorAll('[data-cg-mode]').forEach(b => b.onclick = () => { cleanup(); cleanup = play(b.dataset.cgMode); }); }
        function play(mode) {
            const easy = mode === 'easy'; const pool = Object.keys(xrayShapes); const targets = shuffle(['laptop', 'usb', 'cable', 'headphones', 'mouse', 'camera']).slice(0, 4); const items = shuffle([...targets, ...shuffle(pool.filter(x => !targets.includes(x))).slice(0, easy ? 4 : 8)]); let found = new Set(), mistakes = 0, left = 60, hints = 0, ended = false, timer, hintTimer;
            const spots = easy ? [[20, 24, 30, 36, -12], [51, 22, 27, 34, 12], [80, 21, 25, 31, -14], [30, 51, 27, 32, 16], [67, 49, 28, 37, -8], [17, 80, 25, 28, 14], [51, 79, 30, 29, -12], [83, 78, 24, 31, 11]] : [[18, 19, 28, 34, -15], [47, 19, 26, 31, 12], [78, 19, 24, 32, -14], [16, 46, 25, 32, 11], [43, 43, 29, 34, -12], [70, 43, 27, 34, 8], [87, 52, 20, 30, -20], [19, 77, 26, 30, 16], [43, 75, 26, 29, -9], [69, 77, 27, 31, 15], [86, 83, 20, 23, -13], [49, 56, 17, 22, 28]];
            // The largest item is laid underneath; each object's center remains selectable.
            body.innerHTML = `<div class="cg-metrics"><span data-cg-found>0/4 FOUND</span><span data-cg-clock></span></div><div class="cg-xray-machine"><div class="cg-machinehead"><span>● XR-01 / LIVE SCAN</span><span>${easy ? 'TRAINING' : 'EXPRESS'}</span></div><div class="cg-scanviewport"><div class="cg-suitcase"><div class="cg-casehandle"></div><div class="cg-caseclothes"></div><div class="cg-casestraps"></div>${items.map((id, i) => { const [x, y, w, h, r] = spots[i]; return `<button type="button" class="cg-packed cg-mat-${i % 3}" data-cg-item="${id}" aria-label="${names[id]}" style="--x:${x}%;--y:${y}%;--w:${w}%;--h:${h}%;--r:${r}deg">${xrayIcon(id)}</button>`; }).join('')}</div><div class="cg-scanbeam"></div></div><div class="cg-machinefoot"><span>▥ DUAL ENERGY</span><span>ORGANIC / METAL</span></div></div><div class="cg-manifest-title">INSPECTION MANIFEST</div><div class="cg-manifest cg-manifest-v2">${targets.map(id => `<span data-cg-target="${id}">${icon(id)}<b>${names[id]}</b><i>○</i></span>`).join('')}</div><p class="cg-live" role="status">Select the matching shapes inside the bag.</p><div class="cg-actions">${action('SCAN HINT', 'data-cg-xray-hint')}${action('NEW BAG', 'data-cg-newbag')}</div>`;
            const live = body.querySelector('.cg-live'), hint = body.querySelector('[data-cg-xray-hint]'); function paint() { body.querySelector('[data-cg-clock]').textContent = `${easy ? 'NO TIMER' : clockText(left)} · WARNINGS ${mistakes}${easy ? '' : '/3'}`; body.querySelector('[data-cg-found]').textContent = `${found.size}/4 FOUND`; hint.textContent = easy ? 'SCAN HINT' : `SCAN HINT (${2 - hints})`; hint.disabled = !easy && hints >= 2; }
            function end(won, msg) { if (ended) return; ended = true; clearInterval(timer); clearTimeout(hintTimer); finish(won, Math.max(0, 100 + (easy ? 0 : left) - mistakes * 10 - hints * 5), msg, easy ? 'baggage-training' : 'baggage'); }
            body.querySelectorAll('[data-cg-item]').forEach(b => b.onclick = () => { if (ended) return; const id = b.dataset.cgItem; if (targets.includes(id)) { found.add(id); b.classList.remove('cg-hinted'); b.classList.add('cg-correct'); b.disabled = true; const mark = body.querySelector(`[data-cg-target="${id}"]`); mark.classList.add('cg-checked'); mark.querySelector('i').textContent = '✓'; live.textContent = `${names[id]} located. ${found.size}/4 cleared.`; if (found.size === 4) { end(true, 'Inspection complete. All four manifest items located.'); return; } } else { mistakes++; b.classList.add('cg-wrong'); b.disabled = true; live.textContent = `${names[id]} is not on the manifest.`; if (!easy && mistakes >= 3) { end(false, 'Three incorrect selections. Inspect a fresh suitcase.'); return; } } paint(); });
            hint.onclick = () => { if (ended || (!easy && hints >= 2)) return; const id = targets.find(x => !found.has(x)); if (!id) return; hints++; body.querySelectorAll('.cg-hinted').forEach(b => b.classList.remove('cg-hinted')); const b = body.querySelector(`[data-cg-item="${id}"]`); b.classList.add('cg-hinted'); clearTimeout(hintTimer); hintTimer = setTimeout(() => b.classList.remove('cg-hinted'), 1800); live.textContent = `Scanner highlighted the ${names[id]}.`; paint(); }; body.querySelector('[data-cg-newbag]').onclick = () => { cleanup(); setup(); }; paint(); if (!easy) timer = setInterval(() => { left--; paint(); if (left <= 0) end(false, 'Scan time expired. Try training mode or a new bag.'); }, 1000); return () => { ended = true; clearInterval(timer); clearTimeout(hintTimer); };
        }
        setup(); return () => cleanup();
    }
    const wordBank = [['HTML', 'Web basics', 'The markup language that creates headings, paragraphs and links.', 'Think of the skeleton of a webpage.'], ['CSS', 'Web basics', 'This styles colors, fonts and layouts on a website.', 'Cascading Style Sheets.'], ['RAZOR', 'Web technology', 'ASP.NET syntax that combines C# with HTML.', 'The name sounds like something used to shave.'], ['XAML', 'App development', 'This markup language describes screens in .NET MAUI.', 'Starts with X; ends with ML.'], ['MAUI', 'App development', 'The .NET framework used to build cross-platform mobile and desktop apps.', 'Its name is also a Hawaiian island.'], ['DEBUG', 'Developer tools', 'The process of finding and fixing errors in a program.', 'Remove a bug: DE + BUG.'], ['MODEL', 'C# basics', 'A class that represents the information used by your page.', 'Your portfolio stores its data in these classes.'], ['LOOP', 'C# basics', 'A structure that repeats instructions several times.', 'Think of going around in a circle.']];
    function decoder(body, finish) {
        const rounds = shuffle(wordBank).slice(0, 3); let round = 0, misses = 0, hints = 0, skips = 0, used = [], letters = [], locked = 1, solved = 0;
        body.innerHTML = `<div class="cg-mission"><div><small>CODE EDITION / BEGINNER FRIENDLY</small><strong>Decode the departure board.</strong><p>Use the clue to fill the missing letters. Your first letter is already provided.</p></div></div><div class="cg-metrics"><span data-cg-round></span><span data-cg-misses></span></div><div class="cg-decoder"><small data-cg-category></small><h5 data-cg-clue></h5><p class="cg-extra" data-cg-extra hidden></p><div class="cg-word" data-cg-word></div><div class="cg-letters" data-cg-letters></div><div class="cg-actions">${action('UNDO', 'data-cg-undo')}${action('CLEAR', 'data-cg-clear')}${action('HINT', 'data-cg-hint')}${action('SKIP', 'data-cg-skip')}${action('DECODE →', 'data-cg-submit')}</div></div><p class="cg-live" role="status"></p>`;
        const word = body.querySelector('[data-cg-word]'), tiles = body.querySelector('[data-cg-letters]'), live = body.querySelector('.cg-live'), submit = body.querySelector('[data-cg-submit]');
        function paint() { word.innerHTML = [...rounds[round][0]].map((_, i) => `<span class="${i < locked ? 'cg-given' : ''}">${used[i] === undefined ? '·' : letters[used[i]]}</span>`).join(''); tiles.querySelectorAll('button').forEach((b, i) => b.disabled = used.includes(i)); submit.disabled = used.length !== letters.length; body.querySelector('[data-cg-undo]').disabled = used.length <= locked; body.querySelector('[data-cg-clear]').disabled = used.length <= locked; body.querySelector('[data-cg-hint]').disabled = locked >= letters.length; body.querySelector('[data-cg-misses]').textContent = `SOLVED ${solved} · HINTS ${hints}`; }
        function load() { const [answer, category, clue] = rounds[round]; letters = shuffle([...answer]); used = [letters.indexOf(answer[0])]; locked = 1; body.querySelector('[data-cg-category]').textContent = category.toUpperCase() + ` / ${answer.length} LETTERS`; body.querySelector('[data-cg-round]').textContent = `MESSAGE ${round + 1}/3`; body.querySelector('[data-cg-clue]').textContent = clue; body.querySelector('[data-cg-extra]').hidden = true; tiles.innerHTML = letters.map((c, i) => `<button type="button" data-cg-letter="${i}">${c}</button>`).join(''); tiles.querySelectorAll('button').forEach((b, i) => b.onclick = () => { if (used.length < letters.length && !used.includes(i)) { used.push(i); paint(); } }); live.textContent = 'First letter supplied. Choose the remaining letters.'; paint(); }
        function advance() { round++; if (round === 3) { finish(solved > 0, Math.max(0, 100 - misses * 5 - hints * 5 - skips * 25), `${solved}/3 messages decoded. ${skips ? skips + ' skipped.' : 'Great work, developer!'}`); return; } load(); }
        body.querySelector('[data-cg-undo]').onclick = () => { if (used.length > locked) used.pop(); paint(); }; body.querySelector('[data-cg-clear]').onclick = () => { used = used.slice(0, locked); paint(); }; body.querySelector('[data-cg-hint]').onclick = () => { const answer = rounds[round][0]; if (locked >= answer.length) return; used = used.slice(0, locked); used.push(letters.findIndex((c, i) => c === answer[locked] && !used.includes(i))); locked++; hints++; const extra = body.querySelector('[data-cg-extra]'); extra.hidden = false; extra.textContent = rounds[round][3]; live.textContent = 'Another correct letter revealed. Hints never end the game.'; paint(); };
        // Keep the original controls alive on skip: show the answer in place and use the same submit button to continue.
        let skipped = false; body.querySelector('[data-cg-skip]').onclick = () => { if (skipped) return; skips++; skipped = true; const answer = rounds[round][0]; used = []; for (const c of answer) used.push(letters.findIndex((x, i) => x === c && !used.includes(i))); locked = answer.length; paint(); live.textContent = `Answer: ${answer}. Press Continue for the next message.`; submit.textContent = 'CONTINUE →'; body.querySelector('[data-cg-skip]').disabled = true; };
        submit.onclick = () => { if (skipped) { skipped = false; submit.textContent = 'DECODE →'; body.querySelector('[data-cg-skip]').disabled = false; advance(); return; } if (used.map(i => letters[i]).join('') !== rounds[round][0]) { misses++; live.textContent = 'Not quite! Try Undo, Clear or Hint. You have unlimited attempts.'; return; } solved++; advance(); }; load();
    }
    function memory(body, finish) {
        let cleanup = () => { }; body.innerHTML = `<div class="cg-mission"><div><small>MEMORY LOUNGE / AVIATION EDITION</small><strong>Find your travel pairs.</strong><p>Flip two cards and match their illustrations. Every pair earns a stamp.</p></div></div><div class="cg-difficulty"><button type="button" data-cg-mode="easy"><strong>Economy</strong><span>6 pairs · relaxed</span></button><button type="button" data-cg-mode="hard"><strong>First class</strong><span>8 pairs · more challenge</span></button></div>`;
        body.querySelectorAll('[data-cg-mode]').forEach(b => b.onclick = () => { const count = b.dataset.cgMode === 'hard' ? 8 : 6; cleanup = play(count); });
        function play(count) {
            const ids = shuffle(['plane', 'case', 'passport', 'compass', 'ticket', 'camera', 'cloud', 'watch'].slice(0, count).flatMap(x => [x, x])); let open = [], matched = new Set(), moves = 0, locked = false, timeout, seconds = 0; const key = count === 8 ? 'memory-hard' : 'memory';
            body.innerHTML = `<div class="cg-metrics"><span data-cg-pairs>PAIRS 0/${count}</span><span data-cg-moves>MOVES 0</span><span data-cg-time>0:00</span></div><div class="cg-memory cg-memory-v2">${ids.map((id, i) => `<button type="button" data-cg-card="${i}" aria-label="Card ${i + 1}, face down"><span class="cg-cardinner"><span class="cg-cardback"><i>✦</i><small>N001</small></span><span class="cg-cardfront cg-color-${['plane', 'case', 'passport', 'compass', 'ticket', 'camera', 'cloud', 'watch'].indexOf(id) % 4}">${icon(id)}<small>${names[id]}</small><b>✓</b></span></span></button>`).join('')}</div><p class="cg-live" role="status">Choose any two cards. Best: ${Number.isFinite(best[key]) ? best[key] + ' moves' : '—'}.</p>`; const buttons = [...body.querySelectorAll('[data-cg-card]')], live = body.querySelector('.cg-live'); const timer = setInterval(() => { seconds++; body.querySelector('[data-cg-time]').textContent = clockText(seconds); }, 1000);
            function paint() { buttons.forEach((b, i) => { const face = matched.has(i) || open.includes(i); b.classList.toggle('cg-face', face); b.classList.toggle('cg-matched', matched.has(i)); b.disabled = matched.has(i) || open.includes(i) || locked; b.setAttribute('aria-label', `Card ${i + 1}, ${face ? names[ids[i]] : 'face down'}${matched.has(i) ? ', matched' : ''}`); }); body.querySelector('[data-cg-pairs]').textContent = `PAIRS ${matched.size / 2}/${count}`; body.querySelector('[data-cg-moves]').textContent = `MOVES ${moves}`; }
            buttons.forEach((b, i) => b.onclick = () => { if (locked || matched.has(i) || open.includes(i)) return; open.push(i); if (open.length === 2) { moves++; if (ids[open[0]] === ids[open[1]]) { open.forEach(n => matched.add(n)); open = []; paint(); if (matched.size === ids.length) { record(key, moves); finish(true, moves, `All ${count} pairs matched in ${clockText(seconds)}. Excellent memory!`, key); return; } live.textContent = 'Pair matched! Keep going.'; } else { locked = true; live.textContent = 'Not a match. Remember these cards.'; timeout = setTimeout(() => { open = []; locked = false; paint(); }, 900); } } paint(); }); paint(); return () => { clearInterval(timer); clearTimeout(timeout); };
        }
        return () => cleanup();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();
