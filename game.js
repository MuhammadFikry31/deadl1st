const canvas = document.getElementById('gameCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

const stageInfoEl = document.getElementById('stage-info');
const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('high-score-display');
const timerEl = document.getElementById('timer');
const weaponEl = document.getElementById('weapon');
const hpBarEl = document.getElementById('hp-bar');
const guardBarEl = document.getElementById('guard-bar');
const healingInfoEl = document.getElementById('healing-info');
const helicopterIndicator = document.getElementById('helicopter-indicator');
const heliModeLabel = document.getElementById('heli-mode-label');
const heliTime = document.getElementById('heli-time');
const heliHpBar = document.getElementById('heli-hp-bar');
const heliTimeBar = document.getElementById('heli-time-bar');
const heliActionLabel = document.getElementById('heli-action-label');
const devicePicker = document.getElementById('device-picker');
const devicePcBtn = document.getElementById('device-pc');
const devicePhoneBtn = document.getElementById('device-phone');
const mobileControls = document.getElementById('mobile-controls');
const mobileAnalog = document.getElementById('mobile-analog');
const mobileAnalogKnob = document.getElementById('mobile-analog-knob');
const mobileShoot = document.getElementById('mobile-shoot');
const mobileGrenade = document.getElementById('mobile-grenade');
const mobileHeal = document.getElementById('mobile-heal');
const mobileJump = document.getElementById('mobile-jump');
const mobileHeli = document.getElementById('mobile-heli');
const overlay = document.getElementById('overlay-screen');
const overlayTitle = document.getElementById('overlay-title');
const overlaySubtitle = document.getElementById('overlay-subtitle');
const startBtn = document.getElementById('start-btn');
const prologueScreen = document.getElementById('prologue-screen');
const prologueEyebrow = document.getElementById('prologue-eyebrow');
const prologueTitle = document.getElementById('prologue-title');
const prologueText = document.getElementById('prologue-text');
const prologueObjective = document.getElementById('prologue-objective');
const prologueProgress = document.getElementById('prologue-progress');
const prologueNextBtn = document.getElementById('prologue-next-btn');
const prologueSkipBtn = document.getElementById('prologue-skip-btn');
const musicToggle = document.getElementById('music-toggle');
const settingsBtn = document.getElementById('settings-btn');
const settingsPanel = document.getElementById('settings-panel');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const resetSettingsBtn = document.getElementById('reset-settings-btn');
const resetGameBtn = document.getElementById('reset-game-btn');
const menuBtn = document.getElementById('menu-btn');
const volumeSlider = document.getElementById('volume-slider');
const volumeOutput = document.getElementById('volume-output');
const keybindStatus = document.getElementById('keybind-status');
const keybindButtons = document.querySelectorAll('.keybind-btn');
const startLevelSelect = document.getElementById('start-level-select');
const diffButtons = document.querySelectorAll('#difficulty-group .opt-btn');

let audioCtx = null;
let masterGain = null;
let musicEnabled = true;
let musicInterval = null;
let musicStep = 0;
let masterVolume = 70;
let settingsListeningAction = null;
function playSound(type) {
    try {
        if (!audioCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) {
                audioCtx = new AC();
                masterGain = audioCtx.createGain();
                masterGain.gain.value = masterVolume / 100;
                masterGain.connect(audioCtx.destination);
            }
        }
        if (!audioCtx) return;
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(masterGain || audioCtx.destination);
        const now = audioCtx.currentTime;

        if (type === 'shoot') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(110, now + 0.08);
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
            osc.start(now);
            osc.stop(now + 0.08);
        } else if (type === 'heavy') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(70, now + 0.1);
            gain.gain.setValueAtTime(0.16, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
            osc.start(now);
            osc.stop(now + 0.1);
        } else if (type === 'empty') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(190, now);
            osc.frequency.exponentialRampToValueAtTime(140, now + 0.05);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
            osc.start(now);
            osc.stop(now + 0.05);
        } else if (type === 'reload') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(300, now);
            osc.frequency.setValueAtTime(450, now + 0.14);
            osc.frequency.setValueAtTime(620, now + 0.28);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.linearRampToValueAtTime(0.01, now + 0.36);
            osc.start(now);
            osc.stop(now + 0.36);
        } else if (type === 'block') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(260, now);
            osc.frequency.exponentialRampToValueAtTime(130, now + 0.1);
            gain.gain.setValueAtTime(0.18, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
            osc.start(now);
            osc.stop(now + 0.1);
        } else if (type === 'parry') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(680, now);
            osc.frequency.exponentialRampToValueAtTime(1320, now + 0.16);
            gain.gain.setValueAtTime(0.22, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
            osc.start(now);
            osc.stop(now + 0.16);
        } else if (type === 'jump') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.exponentialRampToValueAtTime(580, now + 0.12);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
            osc.start(now);
            osc.stop(now + 0.12);
        } else if (type === 'doubleJump') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(360, now);
            osc.frequency.exponentialRampToValueAtTime(780, now + 0.14);
            gain.gain.setValueAtTime(0.16, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
            osc.start(now);
            osc.stop(now + 0.14);
        } else if (type === 'explosion') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(120, now);
            osc.frequency.exponentialRampToValueAtTime(20, now + 0.35);
            gain.gain.setValueAtTime(0.28, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
            osc.start(now);
            osc.stop(now + 0.35);
        } else if (type === 'powerup') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.setValueAtTime(660, now + 0.08);
            osc.frequency.setValueAtTime(880, now + 0.16);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.linearRampToValueAtTime(0.01, now + 0.3);
            osc.start(now);
            osc.stop(now + 0.3);
        }
    } catch (_) {}
}

function ensureAudioContext() {
    if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
            audioCtx = new AC();
            masterGain = audioCtx.createGain();
            masterGain.gain.value = masterVolume / 100;
            masterGain.connect(audioCtx.destination);
        }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
}

function playMusicTone(frequency, duration, volume = 0.035, type = 'triangle', delay = 0) {
    const context = ensureAudioContext();
    if (!context || !musicEnabled) return;

    const now = context.currentTime + delay;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(type === 'sawtooth' ? 520 : 900, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain || context.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.03);
}

function updateMusicButton() {
    if (!musicToggle) return;
    musicToggle.innerText = musicEnabled ? '♫ ON' : '♫ OFF';
    musicToggle.classList.toggle('muted', !musicEnabled);
    musicToggle.title = musicEnabled ? 'Musik: aktif' : 'Musik: dimatikan';
    musicToggle.setAttribute('aria-label', musicEnabled ? 'Matikan musik' : 'Aktifkan musik');
}

function playTenseMusicStep() {
    if (!musicEnabled || gameState !== 'PLAYING') return;

    const bassNotes = [55, 55, 65.41, 61.74, 55, 49, 65.41, 46.25];
    const tensionNotes = [220, 207.65, 196, 233.08, 174.61, 196, 233.08, 207.65];
    const bass = bassNotes[musicStep % bassNotes.length];
    const tension = tensionNotes[musicStep % tensionNotes.length];

    playMusicTone(bass, 0.38, 0.045, 'sawtooth');

    if (musicStep % 2 === 0) {
        playMusicTone(tension, 0.25, 0.018, 'triangle');
    }
    if (musicStep % 4 === 0) {
        playMusicTone(bass * 2, 0.16, 0.012, 'square');
    }
    if (currentSpecialEvent || (octolontol && octolontol.hp > 0)) {
        playMusicTone(tension * 1.5, 0.18, 0.014, 'triangle', 0.12);
    }

    musicStep++;
}

function startTenseMusic() {
    if (musicInterval) clearInterval(musicInterval);
    musicStep = 0;
    if (!musicEnabled) return;

    ensureAudioContext();
    playTenseMusicStep();
    musicInterval = setInterval(playTenseMusicStep, 280);
}

function stopTenseMusic() {
    if (musicInterval) {
        clearInterval(musicInterval);
        musicInterval = null;
    }
}

const GRAVITY = 0.68;
const GROUND_Y = 375;
const LEVEL_LENGTH = 3200;
const MAX_LEVEL = 10;
const PISTOL_MAG_SIZE = 12;
const KATANA_COOLDOWN = 75;
const KATANA_RANGE = 72;

const DIFFICULTY_CONFIG = {
    EASY: {
        label: 'EASY',
        enemyHpMult: 0.75,
        enemyDmgMult: 0.65,
        enemyFireMult: 1.3,
        bossHpMult: 0.75,
        scoreMult: 0.8
    },
    NORMAL: {
        label: 'NORMAL',
        enemyHpMult: 1.0,
        enemyDmgMult: 1.0,
        enemyFireMult: 1.0,
        bossHpMult: 1.0,
        scoreMult: 1.0
    },
    HARD: {
        label: 'HARD',
        enemyHpMult: 1.35,
        enemyDmgMult: 1.45,
        enemyFireMult: 0.72,
        bossHpMult: 1.4,
        scoreMult: 1.5
    }
};

const LEVEL_THEMES = [
    { skyTop: '#2c1e38', skyMid: '#b84a39', skyBot: '#f39c12', mtn: '#4a2536', ground: '#5d4037', name: 'BORDER OUTPOST' },
    { skyTop: '#1a237e', skyMid: '#3949ab', skyBot: '#ff8a65', mtn: '#283593', ground: '#4e342e', name: 'COASTAL DOCKS' },
    { skyTop: '#1b5e20', skyMid: '#388e3c', skyBot: '#aed581', mtn: '#2e7d32', ground: '#3e2723', name: 'JUNGLE DEPOT' },
    { skyTop: '#3e2723', skyMid: '#8d6e63', skyBot: '#ffe082', mtn: '#5d4037', ground: '#6d4c41', name: 'SANDSTORM CANYON' },
    { skyTop: '#263238', skyMid: '#455a64', skyBot: '#90a4ae', mtn: '#37474f', ground: '#424242', name: 'IRON FOUNDRY' },
    { skyTop: '#311b92', skyMid: '#673ab7', skyBot: '#f48fb1', mtn: '#4527a0', ground: '#4a148c', name: 'NEON RUINS' },
    { skyTop: '#004d40', skyMid: '#00796b', skyBot: '#80cbc4', mtn: '#00695c', ground: '#263238', name: 'SUBMARINE BASE' },
    { skyTop: '#4a148c', skyMid: '#880e4f', skyBot: '#ffab91', mtn: '#6a1b9a', ground: '#311b92', name: 'CRIMSON CITADEL' },
    { skyTop: '#212121', skyMid: '#bf360c', skyBot: '#ff7043', mtn: '#3e2723', ground: '#212121', name: 'VOLCANO FORTRESS' },
    { skyTop: '#0d0221', skyMid: '#540d6e', skyBot: '#ee4266', mtn: '#240046', ground: '#1a1a2e', name: 'LAIR OF DR. OCTOLONTOL' }
];

const DEFAULT_KEYBINDS = {
    left: 'KeyA',
    right: 'KeyD',
    jump: 'KeyW',
    guard: 'KeyS',
    shoot: 'KeyJ',
    grenade: 'KeyK',
    helicopter: 'KeyE',
    heal: 'KeyH'
};

let keybinds = { ...DEFAULT_KEYBINDS };
let deviceMode = 'PC';

const PROLOGUE_SLIDES = [
    {
        eyebrow: 'OPERASI GAGAL — 03:14 PAGI',
        title: 'KOTA TANPA ESOK',
        text: 'Setelah serangan mendadak, wilayah pesisir berubah menjadi zona terlarang. Sinyal militer hilang satu per satu, dan satu-satunya pesan yang tersisa berisi nama yang sama: OCTOLONTOL.',
        objective: 'Selamatkan sisa pasukan yang terjebak di jalur evakuasi.',
        objectiveLabel: 'TUJUAN SEKARANG'
    },
    {
        eyebrow: 'DOKUMEN RAHASIA — KHAOS',
        title: 'MESIN YANG AKAN MEMAKAN HARI ESOK',
        text: 'Dr. Octolontol telah menyempurnakan Proyek KHAOS, senjata yang mampu menghentikan seluruh pertahanan kota. Jika mesin itu menyala, tidak akan ada garda depan berikutnya.',
        objective: 'Hancurkan sistem KHAOS sebelum hitungan akhir habis.',
        objectiveLabel: 'ANCAMAN UTAMA'
    },
    {
        eyebrow: 'PERINTAH MARKAS — OPERASI DEADL1ST',
        title: 'KAMU ADALAH GARIS TERDEPAN',
        text: 'Pemindahan pasukan terakhir telah gagal. Kamu, satu-satunya pejuang yang berhasil menembus blokade, harus melewati sepuluh sektor dan menghancurkan pasukan musuh dari segala arah.',
        objective: 'Tembus setiap zona. Temukan senjata. Lindungi nyawamu.',
        objectiveLabel: 'MISI PEJUANG'
    },
    {
        eyebrow: 'SEBELUM KONVOI BERGERAK',
        title: 'TIDAK ADA PENARIKAN DIRI',
        text: 'Dr. Octolontol menunggu di istananya, dikelilingi mesin perang dan milisi terbaiknya. Jalur ini akan diingat sebagai hari satu orang berdiri melawan kehancuran.',
        objective: 'Masuki Level 1 dan akhiri operasi di Level 10.',
        objectiveLabel: 'TUJUAN AKHIR'
    }
];

let prologueIndex = 0;

let currentDifficulty = 'NORMAL';
let currentLevel = 1;
let gameState = 'PROLOGUE';
let stateBeforeSettings = 'START';
let score = 0;
let highScore = 0;
let cameraX = 0;
let screenShake = 0;
let timeLeft = 99;
let timerInterval = null;
let stageClearLock = false;
let specialEventStages = [];
let currentSpecialEvent = null;

const keys = {};
let jumpJustPressed = false;
let jumpHeld = false;
let guardJustPressed = false;
let mountJustPressed = false;
let healJustPressed = false;

function isJumpKey(code) {
    return code === keybinds.jump || code === 'ArrowUp';
}

function isGuardKey(code) {
    return code === keybinds.guard || code === 'ArrowDown';
}

function isGuardKeyHeld(keyState) {
    return !!(keyState[keybinds.guard] || keyState['ArrowDown']);
}

window.addEventListener('keydown', e => {
    if (settingsListeningAction) {
        e.preventDefault();
        const duplicate = Object.entries(keybinds).find(([action, code]) =>
            action !== settingsListeningAction && code === e.code
        );
        if (duplicate) {
            if (keybindStatus) keybindStatus.textContent = `Tombol ${formatKeyCode(e.code)} sudah dipakai untuk aksi lain.`;
            settingsListeningAction = null;
            keybindButtons.forEach(button => button.classList.remove('listening'));
            updateKeybindButtons();
            return;
        }

        keybinds[settingsListeningAction] = e.code;
        saveSettings();
        settingsListeningAction = null;
        keybindButtons.forEach(button => button.classList.remove('listening'));
        updateKeybindButtons();
        if (keybindStatus) keybindStatus.textContent = `Keybind berhasil diubah menjadi ${formatKeyCode(e.code)}.`;
        return;
    }

    const wasDown = !!keys[e.code];
    keys[e.code] = true;

    if (isJumpKey(e.code)) {
        if (!wasDown) jumpJustPressed = true;
        jumpHeld = true;
    }
    if (e.code === keybinds.helicopter && !wasDown) mountJustPressed = true;
    if (e.code === keybinds.heal && !wasDown) healJustPressed = true;
    if (isGuardKey(e.code) && !wasDown) {
        guardJustPressed = true;
    }

    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
    }
});

window.addEventListener('keyup', e => {
    keys[e.code] = false;
    if (isJumpKey(e.code)) {
        jumpHeld = keys['ArrowUp'] || keys[keybinds.jump];
    }
});

diffButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        diffButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDifficulty = btn.dataset.diff || 'NORMAL';
        updateHUD();
    });
});

if (musicToggle) {
    musicToggle.addEventListener('click', () => {
        ensureAudioContext();
        musicEnabled = !musicEnabled;
        updateMusicButton();
        if (musicEnabled && gameState === 'PLAYING') {
            startTenseMusic();
        } else {
            stopTenseMusic();
        }
    });
}

function loadHighScore() {
    try {
        highScore = Number(window.localStorage.getItem('steelslug_hi') || 0) || 0;
    } catch (_) {
        highScore = 0;
    }
    if (highScoreEl) {
        highScoreEl.innerText = `HI-SCORE: ${String(highScore).padStart(5, '0')}`;
    }
}

function saveHighScore(newScore) {
    if (newScore > highScore) {
        highScore = newScore;
        if (highScoreEl) {
            highScoreEl.innerText = `HI-SCORE: ${String(highScore).padStart(5, '0')}`;
        }
        try {
            window.localStorage.setItem('steelslug_hi', String(highScore));
        } catch (_) {}
    }
}

function formatKeyCode(code) {
    const labels = {
        ArrowLeft: 'PANAH KIRI',
        ArrowRight: 'PANAH KANAN',
        ArrowUp: 'PANAH ATAS',
        ArrowDown: 'PANAH BAWAH',
        Space: 'SPASI'
    };
    if (labels[code]) return labels[code];
    if (code && code.startsWith('Key')) return code.slice(3);
    if (code && code.startsWith('Digit')) return code.slice(5);
    return code || 'TIDAK TERSET';
}

function updateKeybindButtons() {
    keybindButtons.forEach(button => {
        const action = button.dataset.action;
        button.textContent = formatKeyCode(keybinds[action]);
    });

    const leftLabel = formatKeyCode(keybinds.left);
    const rightLabel = formatKeyCode(keybinds.right);
    const jumpLabel = formatKeyCode(keybinds.jump);
    const guardLabel = formatKeyCode(keybinds.guard);
    const shootLabel = formatKeyCode(keybinds.shoot);
    const grenadeLabel = formatKeyCode(keybinds.grenade);
    const helicopterLabel = formatKeyCode(keybinds.helicopter);
    const healLabel = formatKeyCode(keybinds.heal);

    const guideLeftRight = document.getElementById('guide-left-right');
    const guideJump = document.getElementById('guide-jump');
    const guideGuard = document.getElementById('guide-guard');
    const guideShoot = document.getElementById('guide-shoot');
    const guideGrenade = document.getElementById('guide-grenade');
    const guideHelicopter = document.getElementById('guide-helicopter');
    const guideHeal = document.getElementById('guide-heal');
    if (guideLeftRight) guideLeftRight.textContent = `[${leftLabel} / ${rightLabel}] atau [← / →] : Jalan`;
    if (guideJump) guideJump.textContent = `[${jumpLabel}] atau [↑] : Lompat & Double Jump`;
    if (guideGuard) guideGuard.textContent = `[${guardLabel}] atau [↓] : Tahan Serangan (Parry!)`;
    if (guideShoot) guideShoot.textContent = `[${shootLabel}] atau [SPACE] : Tembak`;
    if (guideGrenade) guideGrenade.textContent = `[${grenadeLabel}] atau [G] : Granat`;
    if (guideHelicopter) guideHelicopter.textContent = `[${helicopterLabel}] : Naik/Turun Helikopter`;
    if (guideHeal) guideHeal.textContent = `[${healLabel}] : Healing +35 HP`;

    const footer = document.getElementById('cabinet-footer');
    if (footer) {
        footer.textContent = `[${leftLabel}/${rightLabel}] JALAN • [${jumpLabel}/↑] LOMPAT • [${guardLabel}/↓] TAHAN/PARRY • [${helicopterLabel}] HELIKOPTER • [${shootLabel}/SPACE] TEMBAK • [${grenadeLabel}/G] GRANAT • [${healLabel}] HEAL • TEMBAK DEKAT = KATANA`;
    }
}

function saveSettings() {
    try {
        window.localStorage.setItem('steelslug_settings', JSON.stringify({
            volume: masterVolume,
            musicEnabled,
            keybinds
        }));
    } catch (_) {}
}

function showPrologueSlide(index) {
    prologueIndex = Math.max(0, Math.min(PROLOGUE_SLIDES.length - 1, index));
    const slide = PROLOGUE_SLIDES[prologueIndex];
    if (prologueEyebrow) prologueEyebrow.textContent = slide.eyebrow;
    if (prologueTitle) prologueTitle.textContent = slide.title;
    if (prologueText) {
        prologueText.textContent = slide.text;
        prologueText.classList.remove('fade-in');
        void prologueText.offsetWidth;
        prologueText.classList.add('fade-in');
    }
    if (prologueObjective) {
        prologueObjective.querySelector('span').textContent = slide.objectiveLabel;
        prologueObjective.querySelector('strong').textContent = slide.objective;
    }
    if (prologueProgress) {
        [...prologueProgress.children].forEach((dot, dotIndex) => {
            dot.classList.toggle('active', dotIndex <= prologueIndex);
        });
    }
    if (prologueNextBtn) {
        prologueNextBtn.textContent = prologueIndex === PROLOGUE_SLIDES.length - 1
            ? 'MASUK KE MISI'
            : 'LANJUTKAN';
    }
}

function finishPrologue() {
    if (prologueScreen) prologueScreen.classList.add('hidden');
    gameState = 'START';
    if (overlay) overlay.classList.add('hidden');
    if (devicePicker) devicePicker.classList.remove('hidden');
    if (overlayTitle) {
        overlayTitle.textContent = 'MISSION START!';
        overlayTitle.style.color = '#f1c40f';
    }
    if (overlaySubtitle) {
        overlaySubtitle.textContent = '10 Level Perang • Hancurkan Pasukan Octolontol dan Selamatkan Kota!';
    }
    if (startBtn) startBtn.textContent = 'PRESS START';
}

if (prologueNextBtn) {
    prologueNextBtn.addEventListener('click', () => {
        if (prologueIndex < PROLOGUE_SLIDES.length - 1) {
            showPrologueSlide(prologueIndex + 1);
        } else {
            finishPrologue();
        }
    });
}

if (prologueSkipBtn) {
    prologueSkipBtn.addEventListener('click', finishPrologue);
}

function setDeviceMode(mode) {
    deviceMode = mode === 'PHONE' ? 'PHONE' : 'PC';
    try {
        window.localStorage.setItem('steelslug_device', deviceMode);
    } catch (_) {}
    if (devicePicker) devicePicker.classList.add('hidden');
    document.body.classList.toggle('mobile-mode', deviceMode === 'PHONE');
    if (mobileControls) {
        mobileControls.classList.toggle('hidden', deviceMode !== 'PHONE');
    }
    if (overlay) overlay.classList.remove('hidden');
    if (overlayTitle) {
        overlayTitle.textContent = 'MISSION START!';
        overlayTitle.style.color = '#f1c40f';
    }
    if (overlaySubtitle) {
        overlaySubtitle.textContent = deviceMode === 'PHONE'
            ? 'Kontrol sentuh aktif • Hadapi Dr. Octolontol!'
            : '10 Level Perang • Hadapi Dr. Octolontol di Level 10!';
    }
}

if (devicePcBtn) {
    devicePcBtn.addEventListener('click', () => setDeviceMode('PC'));
}
if (devicePhoneBtn) {
    devicePhoneBtn.addEventListener('click', () => setDeviceMode('PHONE'));
}

window.addEventListener('keydown', event => {
    if (gameState === 'PROLOGUE' && (event.code === 'Enter' || event.code === 'ArrowRight')) {
        event.preventDefault();
        if (prologueIndex < PROLOGUE_SLIDES.length - 1) {
            showPrologueSlide(prologueIndex + 1);
        } else {
            finishPrologue();
        }
    }
});

function loadSettings() {
    try {
        const saved = JSON.parse(window.localStorage.getItem('steelslug_settings') || 'null');
        if (saved) {
            masterVolume = Math.max(0, Math.min(100, Number(saved.volume) || 0));
            musicEnabled = saved.musicEnabled !== false;
            if (saved.keybinds) {
                keybinds = { ...DEFAULT_KEYBINDS, ...saved.keybinds };
            }
        }
    } catch (_) {}

    if (volumeSlider) volumeSlider.value = String(masterVolume);
    if (volumeOutput) volumeOutput.textContent = `${masterVolume}%`;
    if (masterGain) masterGain.gain.value = masterVolume / 100;
    updateKeybindButtons();
    updateMusicButton();
}

function openSettings() {
    stateBeforeSettings = gameState;
    if (gameState === 'PLAYING') gameState = 'PAUSED';
    stopTenseMusic();
    settingsListeningAction = null;
    keybindButtons.forEach(button => button.classList.remove('listening'));
    if (settingsPanel) settingsPanel.classList.remove('hidden');
}

function closeSettings() {
    if (settingsPanel) settingsPanel.classList.add('hidden');
    settingsListeningAction = null;
    keybindButtons.forEach(button => button.classList.remove('listening'));
    if (stateBeforeSettings === 'PLAYING') {
        gameState = 'PLAYING';
        startTenseMusic();
    } else if (stateBeforeSettings === 'START' || stateBeforeSettings === 'OVER') {
        gameState = stateBeforeSettings;
    } else if (stateBeforeSettings === 'PROLOGUE') {
        gameState = 'PROLOGUE';
    }
}

function returnToMainMenu() {
    closeIntervalTimer();
    stopTenseMusic();
    gameState = 'START';
    score = 0;
    player.hp = player.maxHp;
    player.guardStamina = player.maxGuardStamina;
    setupLevel(1, true);
    if (settingsPanel) settingsPanel.classList.add('hidden');
    if (overlay) overlay.classList.remove('hidden');
    if (overlayTitle) {
        overlayTitle.textContent = 'MISSION START!';
        overlayTitle.style.color = '#f1c40f';
    }
    if (overlaySubtitle) {
        overlaySubtitle.textContent = '10 Level Perang • Hadapi Dr. Octolontol di Level 10!';
    }
    if (startBtn) startBtn.textContent = 'PRESS START';
}

function closeIntervalTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

if (settingsBtn) settingsBtn.addEventListener('click', openSettings);
if (closeSettingsBtn) closeSettingsBtn.addEventListener('click', closeSettings);
if (menuBtn) menuBtn.addEventListener('click', returnToMainMenu);

if (volumeSlider) {
    volumeSlider.addEventListener('input', () => {
        masterVolume = Number(volumeSlider.value);
        if (volumeOutput) volumeOutput.textContent = `${masterVolume}%`;
        ensureAudioContext();
        if (masterGain) masterGain.gain.setTargetAtTime(masterVolume / 100, audioCtx.currentTime, 0.03);
        saveSettings();
    });
}

keybindButtons.forEach(button => {
    button.addEventListener('click', () => {
        settingsListeningAction = button.dataset.action;
        keybindButtons.forEach(item => item.classList.remove('listening'));
        button.classList.add('listening');
        button.textContent = 'TEKAN...';
        if (keybindStatus) keybindStatus.textContent = `Tekan tombol baru untuk ${button.dataset.action}.`;
    });
});

function setTouchActionHeld(code, held) {
    keys[code] = held;
}

function bindHoldButton(element, code) {
    if (!element) return;
    element.addEventListener('pointerdown', event => {
        event.preventDefault();
        element.setPointerCapture?.(event.pointerId);
        setTouchActionHeld(code, true);
    });
    const release = event => {
        if (event) event.prevent.preventDefault();
        setTouchActionHeld(code, false);
    };
    element.addEventListener('pointerup', release);
    element.addEventListener('pointercancel', release);
    element.addEventListener('pointerleave', release);
}

if (mobileShoot) {
    mobileShoot.addEventListener('pointerdown', event => {
        event.preventDefault();
        mobileShoot.setPointerCapture?.(event.pointerId);
        setTouchActionHeld(keybinds.shoot, true);
    });
    const releaseShoot = event => {
        if (event) event.preventDefault();
        setTouchActionHeld(keybinds.shoot, false);
    };
    mobileShoot.addEventListener('pointerup', releaseShoot);
    mobileShoot.addEventListener('pointercancel', releaseShoot);
}
if (mobileGrenade) {
    mobileGrenade.addEventListener('pointerdown', event => {
        event.preventDefault();
        mobileGrenade.setPointerCapture?.(event.pointerId);
        setTouchActionHeld(keybinds.grenade, true);
    });
    const releaseGrenade = event => {
        if (event) event.preventDefault();
        setTouchActionHeld(keybinds.grenade, false);
    };
    mobileGrenade.addEventListener('pointerup', releaseGrenade);
    mobileGrenade.addEventListener('pointercancel', releaseGrenade);
}
if (mobileJump) {
    mobileJump.addEventListener('pointerdown', event => {
        event.preventDefault();
        const code = keybinds.jump;
        if (!keys[code]) jumpJustPressed = true;
        keys[code] = true;
        jumpHeld = true;
    });
    const releaseJump = event => {
        if (event) event.preventDefault();
        keys[keybinds.jump] = false;
        jumpHeld = keys['ArrowUp'] || false;
    };
    mobileJump.addEventListener('pointerup', releaseJump);
    mobileJump.addEventListener('pointercancel', releaseJump);
}
if (mobileHeal) {
    mobileHeal.addEventListener('pointerdown', event => {
        event.preventDefault();
        healJustPressed = true;
    });
}
if (mobileHeli) {
    mobileHeli.addEventListener('pointerdown', event => {
        event.preventDefault();
        mountJustPressed = true;
    });
}

if (mobileAnalog) {
    let analogPointerId = null;
    let analogVerticalState = '';
    const updateAnalog = event => {
        const rect = mobileAnalog.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        let dx = event.clientX - centerX;
        let dy = event.clientY - centerY;
        const maxDistance = rect.width * 0.31;
        const distance = Math.hypot(dx, dy);
        if (distance > maxDistance) {
            dx = dx / distance * maxDistance;
            dy = dy / distance * maxDistance;
        }
        if (mobileAnalogKnob) {
            mobileAnalogKnob.style.transform = `translate(${dx}px, ${dy}px)`;
        }
        keys[keybinds.left] = dx < -12;
        keys['ArrowLeft'] = dx < -12;
        keys[keybinds.right] = dx > 12;
        keys['ArrowRight'] = dx > 12;
        if (player.inHelicopter) {
            keys['ArrowUp'] = dy < -12;
            keys['ArrowDown'] = dy > 12;
        } else {
            const nextVerticalState = dy < -12 ? 'UP' : dy > 12 ? 'DOWN' : '';
            if (nextVerticalState === 'UP' && analogVerticalState !== 'UP') {
                jumpJustPressed = true;
            }
            if (nextVerticalState === 'DOWN' && analogVerticalState !== 'DOWN') {
                guardJustPressed = true;
            }
            keys['ArrowUp'] = nextVerticalState === 'UP';
            keys['ArrowDown'] = nextVerticalState === 'DOWN';
            analogVerticalState = nextVerticalState;
        }
    };
    const releaseAnalog = event => {
        if (event && analogPointerId !== null && event.pointerId !== analogPointerId) return;
        analogPointerId = null;
        if (mobileAnalogKnob) mobileAnalogKnob.style.transform = 'translate(0, 0)';
        keys[keybinds.left] = false;
        keys[keybinds.right] = false;
        keys['ArrowLeft'] = false;
        keys['ArrowRight'] = false;
        keys['ArrowUp'] = false;
        keys['ArrowDown'] = false;
        analogVerticalState = '';
    };
    mobileAnalog.addEventListener('pointerdown', event => {
        event.preventDefault();
        analogPointerId = event.pointerId;
        mobileAnalog.setPointerCapture?.(event.pointerId);
        updateAnalog(event);
    });
    mobileAnalog.addEventListener('pointermove', event => {
        if (event.pointerId === analogPointerId) updateAnalog(event);
    });
    mobileAnalog.addEventListener('pointerup', releaseAnalog);
    mobileAnalog.addEventListener('pointercancel', releaseAnalog);
}

if (resetSettingsBtn) {
    resetSettingsBtn.addEventListener('click', () => {
        if (!window.confirm('Reset volume, musik, dan seluruh keybind ke default?')) return;
        masterVolume = 70;
        musicEnabled = true;
        keybinds = { ...DEFAULT_KEYBINDS };
        if (volumeSlider) volumeSlider.value = '70';
        if (volumeOutput) volumeOutput.textContent = '70%';
        ensureAudioContext();
        if (masterGain) masterGain.gain.setTargetAtTime(0.7, audioCtx.currentTime, 0.03);
        updateMusicButton();
        updateKeybindButtons();
        saveSettings();
        if (keybindStatus) keybindStatus.textContent = 'Pengaturan berhasil direset.';
    });
}

if (resetGameBtn) {
    resetGameBtn.addEventListener('click', () => {
        if (!window.confirm('Reset skor, high score, dan jalankan kembali dari Level 1?')) return;
        try {
            window.localStorage.removeItem('steelslug_hi');
        } catch (_) {}
        highScore = 0;
        if (highScoreEl) highScoreEl.textContent = 'HI-SCORE: 00000';
        score = 0;
        stateBeforeSettings = 'START';
        returnToMainMenu();
    });
}

let player = {
    x: 120,
    y: GROUND_Y - 54,
    w: 38,
    h: 54,
    vx: 0,
    vy: 0,
    speed: 4.8,
    jumpForce: -13.5,
    doubleJumpForce: -12,
    maxJumps: 2,
    jumpsRemaining: 2,
    coyoteTimer: 0,
    jumpBufferTimer: 0,
    onGround: true,
    scaleX: 1,
    scaleY: 1,
    muzzleFlash: 0,
    scarfWave: 0,
    facing: 1,
    hp: 100,
    maxHp: 100,
    guardStamina: 100,
    maxGuardStamina: 100,
    isGuarding: false,
    parryWindowTimer: 0,
    guardFlash: 0,
    weapon: 'PISTOL',
    pistolAmmo: PISTOL_MAG_SIZE,
    heavyAmmo: 0,
    inHelicopter: false,
    shootCooldown: 0,
    grenadeCooldown: 0,
    invuln: 0,
    healingItems: 2,
    healCooldown: 0,
    katanaCooldown: 0,
    katanaTimer: 0,
    walkFrame: 0
};

let bullets = [];
let grenades = [];
let enemies = [];
let particles = [];
let floatingTexts = [];
let crates = [];
let miniBoss = null;
let octolontol = null;
let helicopter = null;

function addScore(basePoints) {
    const mult = DIFFICULTY_CONFIG[currentDifficulty].scoreMult;
    score += Math.round(basePoints * mult);
}

function addFloatingText(x, y, text, color = '#fff176') {
    floatingTexts.push({ x, y, text, color, life: 42 });
}

function spawnDust(x, y, count = 7, spreadVx = 4, spreadVy = -3) {
    for (let i = 0; i < count; i++) {
        particles.push({
            x: x + (Math.random() - 0.5) * 16,
            y: y + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * spreadVx,
            vy: (Math.random() - 0.8) * Math.abs(spreadVy) - 0.5,
            size: Math.random() * 5 + 3,
            color: Math.random() > 0.4 ? '#d7ccc8' : '#a1887f',
            life: 16 + Math.random() * 10
        });
    }
}

function setupLevel(levelNum, resetRunStats = false) {
    currentLevel = Math.max(1, Math.min(MAX_LEVEL, levelNum));
    cameraX = 0;
    timeLeft = 99;
    screenShake = 0;
    stageClearLock = false;
    jumpJustPressed = false;
    guardJustPressed = false;
    mountJustPressed = false;

    if (resetRunStats) {
        score = 0;
        player.hp = player.maxHp;
        player.guardStamina = player.maxGuardStamina;
        player.weapon = 'PISTOL';
        player.pistolAmmo = PISTOL_MAG_SIZE;
        player.heavyAmmo = 0;
        player.healingItems = 2;
        player.healCooldown = 0;
        player.katanaCooldown = 0;
        player.katanaTimer = 0;
        player.katanaCooldown = 0;
        player.katanaTimer = 0;
        specialEventStages = [];
        for (let i = 1; i <= MAX_LEVEL; i++) specialEventStages.push(i);
        for (let i = specialEventStages.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [specialEventStages[i], specialEventStages[j]] = [specialEventStages[j], specialEventStages[i]];
        }
        specialEventStages = specialEventStages.slice(0, 4).sort((a, b) => a - b);
    }

    player.x = 120;
    player.y = GROUND_Y - player.h;
    player.vx = 0;
    player.vy = 0;
    player.jumpsRemaining = player.maxJumps;
    player.coyoteTimer = 0;
    player.jumpBufferTimer = 0;
    player.onGround = true;
    player.scaleX = 1;
    player.scaleY = 1;
    player.muzzleFlash = 0;
    player.facing = 1;
    player.isGuarding = false;
    player.parryWindowTimer = 0;
    player.guardFlash = 0;
    player.shootCooldown = 0;
    player.grenadeCooldown = 0;
    player.invuln = 0;
    player.healCooldown = 0;
    if (typeof player.healingItems !== 'number') player.healingItems = 2;
    player.inHelicopter = false;

    bullets = [];
    grenades = [];
    particles = [];
    floatingTexts = [];
    enemies = [];
    helicopter = null;

    const cfg = DIFFICULTY_CONFIG[currentDifficulty];
    const lvlScale = 1 + (currentLevel - 1) * 0.14;

    crates = [
        { x: 260, y: GROUND_Y - 32, w: 32, h: 32, type: 'H', collected: false },
        { x: 1200, y: GROUND_Y - 32, w: 32, h: 32, type: 'MED', collected: false },
        { x: 1700, y: GROUND_Y - 32, w: 32, h: 32, type: 'HEAL', collected: false },
        { x: 2100, y: GROUND_Y - 32, w: 32, h: 32, type: 'H', collected: false }
    ];
    currentSpecialEvent = specialEventStages.includes(currentLevel)
        ? ['AMBUSH MULTI-SISI', 'SERANGAN UDARA', 'DROP ZONA TEMPUR'][Math.floor(Math.random() * 3)]
        : null;

    if (currentSpecialEvent) {
        helicopter = {
            x: 680 + currentLevel * 35,
            y: 155,
            w: 132,
            h: 48,
            vx: 0,
            vy: 0,
            rotor: 0,
            occupied: false,
            hp: 420,
            maxHp: 420,
            timer: 600,
            maxTimer: 600,
            destroyed: false
        };
        addFloatingText(player.x + 20, player.y - 46, `EVENT SPESIAL: ${currentSpecialEvent}!`, '#00e5ff');
    }

    const enemyCount = Math.min(11, 4 + Math.floor(currentLevel * 0.7));
    const startX = 380;
    const span = currentLevel === MAX_LEVEL ? 1650 : 2100;
    const step = Math.max(150, Math.floor(span / enemyCount));

    for (let i = 0; i < enemyCount; i++) {
        const side = currentSpecialEvent
            ? (i % 3 === 0 ? 'left' : i % 3 === 1 ? 'right' : 'top')
            : (i % 5 === 4 ? 'right' : 'front');
        let enemyX = startX + i * step;
        let enemyY = GROUND_Y - 50;
        if (side === 'left') enemyX = Math.max(80, cameraX - 60 - (i * 35));
        if (side === 'right') enemyX = 1400 + i * 180;
        if (side === 'top') enemyY = 70 + (i % 3) * 35;
        enemies.push({
            x: enemyX,
            y: enemyY,
            w: 36,
            h: 50,
            hp: Math.round(30 * lvlScale * cfg.enemyHpMult),
            vx: -1.5,
            facing: -1,
            shootTimer: Math.max(35, Math.round((95 - currentLevel * 4) * cfg.enemyFireMult)) + (i % 3) * 15,
            walkFrame: 0,
            spawnSide: side,
            landingY: GROUND_Y - 50
        });
    }

    if (currentLevel === MAX_LEVEL) {
        miniBoss = null;
        octolontol = {
            name: 'DR. OCTOLONTOL',
            x: 2650,
            y: GROUND_Y - 138,
            w: 165,
            h: 138,
            hp: Math.round(1450 * cfg.bossHpMult),
            maxHp: Math.round(1450 * cfg.bossHpMult),
            active: false,
            dir: -1,
            phase: 0,
            shootTimer: 55,
            tentaclePhase: 0
        };
        addFloatingText(player.x + 20, player.y - 30, 'FINAL STAGE: DR. OCTOLONTOL!', '#ff5252');
    } else {
        octolontol = null;
        miniBoss = {
            name: `ARMOR TANK MK-${currentLevel}`,
            x: 2780,
            y: GROUND_Y - 110,
            w: 150,
            h: 110,
            hp: Math.round(420 * lvlScale * cfg.bossHpMult),
            maxHp: Math.round(420 * lvlScale * cfg.bossHpMult),
            active: false,
            shootTimer: Math.max(40, Math.round((78 - currentLevel * 3) * cfg.enemyFireMult)),
            dir: -1
        };
        addFloatingText(player.x + 20, player.y - 30, `LEVEL ${currentLevel}: ${LEVEL_THEMES[currentLevel - 1].name}`, '#69f0ae');
    }

    updateHUD();
}

function startTimerLoop() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (gameState === 'PLAYING') {
            timeLeft--;
            if (timerEl) timerEl.innerText = String(Math.max(0, timeLeft)).padStart(2, '0');
            if (timeLeft <= 0) endGame(false, 'WAKTU HABIS!');
        }
    }, 1000);
}

function updateHelicopterIndicator() {
    if (!helicopterIndicator) return;

    if (!helicopter || helicopter.destroyed) {
        helicopterIndicator.classList.add('hidden');
        if (mobileHeli) mobileHeli.classList.add('hidden');
        return;
    }

    const isNear = Math.abs((player.x + player.w / 2) - (helicopter.x + helicopter.w / 2)) < 110;
    if (!player.inHelicopter && !isNear) {
        helicopterIndicator.classList.add('hidden');
        if (mobileHeli) mobileHeli.classList.add('hidden');
        return;
    }

    helicopterIndicator.classList.remove('hidden');
    if (mobileHeli) {
        mobileHeli.classList.remove('hidden');
        mobileHeli.textContent = player.inHelicopter ? 'TURUN\nHELI' : 'NAIK\nHELI';
    }
    const seconds = Math.max(0, helicopter.timer / 60);
    if (heliTime) heliTime.textContent = seconds.toFixed(1);
    if (heliHpBar) heliHpBar.style.width = `${Math.max(0, helicopter.hp / helicopter.maxHp * 100)}%`;
    if (heliTimeBar) heliTimeBar.style.width = `${Math.max(0, helicopter.timer / helicopter.maxTimer * 100)}%`;
    if (heliModeLabel) heliModeLabel.textContent = player.inHelicopter ? 'HELI ONLINE • AUTO AIM' : 'TEKAN UNTUK NAIK';
    if (heliActionLabel) {
        heliActionLabel.textContent = player.inHelicopter
            ? `[${formatKeyCode(keybinds.helicopter)}] TURUN HELI`
            : `[${formatKeyCode(keybinds.helicopter)}] NAIK HELI`;
    }
    helicopterIndicator.classList.toggle('danger', seconds <= 3 || helicopter.hp / helicopter.maxHp <= 0.25);
}

function updateHUD() {
    const cfg = DIFFICULTY_CONFIG[currentDifficulty];
    if (stageInfoEl) {
        stageInfoEl.innerText = `LVL ${currentLevel}/${MAX_LEVEL} • ${cfg.label}`;
    }
    if (scoreEl) {
        scoreEl.innerText = String(score).padStart(5, '0');
    }
    if (timerEl) {
        timerEl.innerText = String(Math.max(0, timeLeft)).padStart(2, '0');
    }
    if (hpBarEl) {
        hpBarEl.style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
    }
    if (guardBarEl) {
        guardBarEl.style.width = `${Math.max(0, (player.guardStamina / player.maxGuardStamina) * 100)}%`;
    }
    if (healingInfoEl) {
        healingInfoEl.textContent = String(player.healingItems);
    }

    if (weaponEl) {
        if (player.weapon === 'HEAVY') {
            weaponEl.innerText = `SMG [${player.heavyAmmo}/40]`;
            weaponEl.style.color = '#f1c40f';
        } else {
            weaponEl.innerText = `PISTOL [${player.pistolAmmo}/${PISTOL_MAG_SIZE}]`;
            weaponEl.style.color = player.pistolAmmo === 0 ? '#ef5350' : '#ff9800';
        }
    }
}

function createExplosion(x, y, count = 20, scale = 1) {
    playSound('explosion');
    screenShake = 8 * scale;
    const colors = ['#ffeb3b', '#ff9800', '#f44336', '#555555'];
    for (let i = 0; i < count; i++) {
        particles.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 10 * scale,
            vy: (Math.random() - 0.8) * 10 * scale,
            size: (Math.random() * 7 + 4) * scale,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 25 + Math.random() * 15
        });
    }
}

function handleStageBossDefeated() {
    if (stageClearLock) return;
    stageClearLock = true;
    addScore(1500 * currentLevel);
    updateHUD();

    if (currentLevel < MAX_LEVEL) {
        const nextLvl = currentLevel + 1;
        addFloatingText(player.x + 10, player.y - 36, `LEVEL ${currentLevel} CLEAR!`, '#69f0ae');
        setTimeout(() => {
            if (gameState === 'PLAYING') {
                setupLevel(nextLvl, false);
            }
        }, 1200);
    } else {
        addScore(3500);
        updateHUD();
        setTimeout(() => {
            if (gameState === 'PLAYING') {
                endGame(true, 'DR. OCTOLONTOL DEFEATED!');
            }
        }, 1200);
    }
}

function getNearbyKatanaTarget() {
    const playerCenterX = player.x + player.w / 2;
    const playerCenterY = player.y + player.h / 2;

    for (let i = enemies.length - 1; i >= 0; i--) {
        const enemy = enemies[i];
        const enemyCenterX = enemy.x + enemy.w / 2;
        const enemyCenterY = enemy.y + enemy.h / 2;
        if (Math.abs(enemyCenterX - playerCenterX) <= KATANA_RANGE &&
            Math.abs(enemyCenterY - playerCenterY) <= 58) {
            return { type: 'enemy', index: i, enemy };
        }
    }

    if (miniBoss && miniBoss.hp > 0) {
        const bossCenterX = miniBoss.x + miniBoss.w / 2;
        const bossCenterY = miniBoss.y + miniBoss.h / 2;
        if (Math.abs(bossCenterX - playerCenterX) <= KATANA_RANGE + 35 &&
            Math.abs(bossCenterY - playerCenterY) <= 75) {
            return { type: 'miniBoss', boss: miniBoss };
        }
    }

    if (octolontol && octolontol.hp > 0) {
        const bossCenterX = octolontol.x + octolontol.w / 2;
        const bossCenterY = octolontol.y + octolontol.h / 2;
        if (Math.abs(bossCenterX - playerCenterX) <= KATANA_RANGE + 55 &&
            Math.abs(bossCenterY - playerCenterY) <= 95) {
            return { type: 'octo', boss: octolontol };
        }
    }
    return null;
}

function getHelicopterAutoAimTarget() {
    const originX = helicopter ? helicopter.x + helicopter.w * 0.68 : player.x;
    const originY = helicopter ? helicopter.y + helicopter.h * 0.62 : player.y;
    let nearest = null;
    let nearestDistance = Infinity;

    const consider = (x, y, target) => {
        const distance = Math.hypot(x - originX, y - originY);
        if (distance < nearestDistance) {
            nearestDistance = distance;
            nearest = { x, y, target };
        }
    };

    enemies.forEach(enemy => {
        consider(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2, enemy);
    });
    if (miniBoss && miniBoss.hp > 0) consider(miniBoss.x + miniBoss.w / 2, miniBoss.y + miniBoss.h / 2, miniBoss);
    if (octolontol && octolontol.hp > 0) consider(octolontol.x + octolontol.w / 2, octolontol.y + octolontol.h / 2, octolontol);

    return nearest;
}

function performKatanaAttack(target) {
    player.katanaCooldown = KATANA_COOLDOWN;
    player.katanaTimer = 16;
    player.muzzleFlash = 0;
    playSound('parry');

    if (target.type === 'enemy') {
        const enemy = target.enemy;
        createExplosion(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2, 14, 0.65);
        enemies.splice(target.index, 1);
        addScore(260);
        addFloatingText(enemy.x, enemy.y - 18, 'KATANA KILL!', '#00e5ff');
    } else if (target.type === 'miniBoss') {
        target.boss.hp -= 220;
        createExplosion(target.boss.x + target.boss.w / 2, target.boss.y + target.boss.h / 2, 18, 0.8);
        addScore(180);
        if (target.boss.hp <= 0) {
            createExplosion(target.boss.x + target.boss.w / 2, target.boss.y + target.boss.h / 2, 55, 1.9);
            handleStageBossDefeated();
        }
    } else if (target.type === 'octo') {
        target.boss.hp -= 260;
        createExplosion(target.boss.x + target.boss.w / 2, target.boss.y + target.boss.h / 2, 20, 0.9);
        addScore(220);
        if (target.boss.hp <= 0) {
            createExplosion(target.boss.x + target.boss.w / 2, target.boss.y + target.boss.h / 2, 85, 2.5);
            handleStageBossDefeated();
        }
    }
    updateHUD();
}

function update() {
    if (gameState !== 'PLAYING') {
        jumpJustPressed = false;
        guardJustPressed = false;
        healJustPressed = false;
        return;
    }

    const cfg = DIFFICULTY_CONFIG[currentDifficulty];
    const wasOnGround = player.onGround;
    const guardInputHeld = isGuardKeyHeld(keys);

    if (player.healCooldown > 0) player.healCooldown--;
    if (healJustPressed) {
        if (player.healingItems > 0 && player.hp < player.maxHp && player.healCooldown <= 0) {
            const beforeHp = player.hp;
            player.hp = Math.min(player.maxHp, player.hp + 35);
            player.healingItems--;
            player.healCooldown = 45;
            playSound('powerup');
            addFloatingText(player.x, player.y - 28, `+${player.hp - beforeHp} HP`, '#69f0ae');
            spawnDust(player.x + player.w / 2, player.y + player.h, 8, 4, -2);
            updateHUD();
        } else if (player.hp >= player.maxHp) {
            addFloatingText(player.x, player.y - 28, 'HP PENUH', '#69f0ae');
        } else if (player.healingItems <= 0) {
            addFloatingText(player.x, player.y - 28, 'MED Habis', '#ef5350');
        }
        healJustPressed = false;
    }

    if (guardJustPressed && player.guardStamina > 12) {
        player.parryWindowTimer = 14;
    }
    guardJustPressed = false;

    if (player.parryWindowTimer > 0) player.parryWindowTimer--;
    if (player.guardFlash > 0) player.guardFlash--;

    player.isGuarding = guardInputHeld && player.guardStamina > 2 && !player.inHelicopter;

    if (!player.isGuarding && player.guardStamina < player.maxGuardStamina) {
        player.guardStamina = Math.min(player.maxGuardStamina, player.guardStamina + 0.45);
        updateHUD();
    }

    player.vx = 0;
    const moveSpeed = player.isGuarding ? player.speed * 0.45 : player.speed;
    const movingLeft = keys['ArrowLeft'] || keys[keybinds.left];
    const movingRight = keys['ArrowRight'] || keys[keybinds.right];

    if (movingLeft && !movingRight) {
        player.vx = -moveSpeed;
        if (!player.isGuarding) player.facing = -1;
        player.walkFrame += player.onGround ? 0.28 : 0.1;
    } else if (movingRight && !movingLeft) {
        player.vx = moveSpeed;
        if (!player.isGuarding) player.facing = 1;
        player.walkFrame += player.onGround ? 0.28 : 0.1;
    }

    player.scarfWave += Math.abs(player.vx) > 0.1 || !player.onGround ? 0.35 : 0.12;

    if (mountJustPressed) {
        if (player.inHelicopter) {
            player.inHelicopter = false;
            helicopter.occupied = false;
            player.x = helicopter.x + helicopter.w + 12;
            player.y = GROUND_Y - player.h;
            player.vy = 0;
            addFloatingText(player.x, player.y - 20, 'DI TURUNKAN', '#81d4fa');
            updateHelicopterIndicator();
        } else if (helicopter) {
            const distance = Math.abs((player.x + player.w / 2) - (helicopter.x + helicopter.w / 2));
            if (distance < 110) {
                player.inHelicopter = true;
                helicopter.occupied = true;
                player.vx = 0;
                player.vy = 0;
                playSound('powerup');
                addFloatingText(player.x, player.y - 24, 'HELIKOPTER ONLINE!', '#69f0ae');
                updateHelicopterIndicator();
            }
        }
    }
    mountJustPressed = false;

    if (player.onGround) {
        player.coyoteTimer = 7;
        player.jumpsRemaining = player.maxJumps;
    } else if (player.coyoteTimer > 0) {
        player.coyoteTimer--;
    }

    if (jumpJustPressed) {
        player.jumpBufferTimer = 8;
        jumpJustPressed = false;
    } else if (player.jumpBufferTimer > 0) {
        player.jumpBufferTimer--;
    }

    if (player.jumpBufferTimer > 0 && !player.isGuarding) {
        if (player.coyoteTimer > 0) {
            player.vy = player.jumpForce;
            player.onGround = false;
            player.coyoteTimer = 0;
            player.jumpBufferTimer = 0;
            player.jumpsRemaining = player.maxJumps - 1;
            player.scaleX = 0.78;
            player.scaleY = 1.25;
            playSound('jump');
            spawnDust(player.x + player.w / 2, GROUND_Y, 7, 4.5, -2.5);
        } else if (player.jumpsRemaining > 0) {
            player.vy = player.doubleJumpForce;
            player.jumpsRemaining--;
            player.jumpBufferTimer = 0;
            player.scaleX = 0.74;
            player.scaleY = 1.3;
            playSound('doubleJump');
            spawnDust(player.x + player.w / 2, player.y + player.h, 10, 6, -1.5);
        }
    }

    if (!jumpHeld && player.vy < -4.5) {
        player.vy += GRAVITY * 1.15;
    }

    player.vy += GRAVITY;
    player.x += player.vx;
    player.y += player.vy;

    if (player.inHelicopter && helicopter) {
        player.vy = 0;
        player.onGround = false;
        const verticalUp = keys['ArrowUp'] || keys[keybinds.jump];
        const verticalDown = keys['ArrowDown'] || keys[keybinds.guard];
        if (verticalUp) player.y -= 4.2;
        if (verticalDown) player.y += 4.2;
        helicopter.x = player.x - 47;
        helicopter.y = player.y - 74;
        helicopter.vx = player.vx;
        helicopter.rotor += 0.8;
        player.y = Math.max(45, Math.min(GROUND_Y - 58, player.y));
        helicopter.y = player.y - 74;
    } else {

        if (player.y + player.h >= GROUND_Y) {
            player.y = GROUND_Y - player.h;
            if (!wasOnGround && player.vy > 3) {
                player.scaleX = 1.28;
                player.scaleY = 0.74;
                spawnDust(player.x + player.w / 2, GROUND_Y, 6, 4, -2);
            }
            player.vy = 0;
            player.onGround = true;
        } else {
            player.onGround = false;
        }
    }

    player.scaleX += (1 - player.scaleX) * 0.2;
    player.scaleY += (1 - player.scaleY) * 0.2;
    if (player.muzzleFlash > 0) player.muzzleFlash--;

    if (player.x < cameraX + 20) player.x = cameraX + 20;
    if (player.x > LEVEL_LENGTH - 60) player.x = LEVEL_LENGTH - 60;
    if (player.x - cameraX > 340 && cameraX < LEVEL_LENGTH - canvas.width) {
        cameraX = player.x - 340;
    }

    if (player.invuln > 0) player.invuln--;
    if (player.shootCooldown > 0) player.shootCooldown--;
    if (player.grenadeCooldown > 0) player.grenadeCooldown--;
    if (player.katanaCooldown > 0) player.katanaCooldown--;
    if (player.katanaTimer > 0) player.katanaTimer--;

    if (player.inHelicopter && helicopter && !helicopter.destroyed) {
        helicopter.timer--;
        if (helicopter.timer <= 0) {
            explodeHelicopter();
        } else {
            updateHelicopterIndicator();
        }
    } else {
        updateHelicopterIndicator();
    }

    const shootHeld = keys[keybinds.shoot] || keys['Space'];
    let katanaTriggered = false;
    if (!player.inHelicopter && shootHeld && player.katanaCooldown <= 0 && !player.isGuarding) {
        const nearbyTarget = getNearbyKatanaTarget();
        if (nearbyTarget) {
            performKatanaAttack(nearbyTarget);
            katanaTriggered = true;
        }
    }
    if (!player.inHelicopter && shootHeld && !katanaTriggered && player.katanaCooldown > 0) {
        if (getNearbyKatanaTarget()) {
            player.shootCooldown = 8;
        }
    }
    if (!katanaTriggered && shootHeld && player.shootCooldown <= 0 && !player.isGuarding) {
        if (player.inHelicopter && helicopter) {
            const target = getHelicopterAutoAimTarget();
            if (target) {
                playSound('heavy');
                player.muzzleFlash = 3;
                const originX = helicopter.x + helicopter.w * 0.68;
                const originY = helicopter.y + helicopter.h * 0.62;
                const angle = Math.atan2(target.y - originY, target.x - originX);
                bullets.push({
                    x: originX,
                    y: originY,
                    vx: Math.cos(angle) * 15,
                    vy: Math.sin(angle) * 15,
                    fromPlayer: true,
                    damage: 24,
                    isHeavy: true
                });
                player.facing = target.x >= player.x ? 1 : -1;
                player.shootCooldown = 7;
            } else {
                player.shootCooldown = 12;
            }
        } else if (player.weapon === 'HEAVY') {
            playSound('heavy');
            player.muzzleFlash = 3;
            const gunTipX = player.facing === 1 ? player.x + player.w + 10 : player.x - 24;
            const gunTipY = player.y + 24;

            bullets.push({
                x: gunTipX,
                y: gunTipY + (Math.random() - 0.5) * 6,
                vx: player.facing * 14,
                vy: (Math.random() - 0.5) * 1.2,
                fromPlayer: true,
                damage: 18,
                isHeavy: true
            });
            player.shootCooldown = 9;
            player.heavyAmmo--;
            if (player.heavyAmmo <= 0) {
                player.weapon = 'PISTOL';
                player.heavyAmmo = 0;
            }
            updateHUD();
        } else if (player.pistolAmmo > 0) {
            playSound('shoot');
            player.muzzleFlash = 3;
            const gunTipX = player.facing === 1 ? player.x + player.w + 10 : player.x - 24;
            const gunTipY = player.y + 24;

            bullets.push({
                x: gunTipX,
                y: gunTipY,
                vx: player.facing * 11,
                vy: 0,
                fromPlayer: true,
                damage: 15,
                isHeavy: false
            });
            player.shootCooldown = 14;
            player.pistolAmmo--;
            if (player.pistolAmmo <= 0) {
                player.pistolAmmo = PISTOL_MAG_SIZE;
            }
            updateHUD();
        } else {
            playSound('empty');
            player.shootCooldown = 16;
        }
    }

    if ((keys[keybinds.grenade] || keys['KeyG']) && player.grenadeCooldown <= 0) {
        grenades.push({
            x: player.x + player.w / 2,
            y: player.y + 10,
            vx: player.facing * 7.5,
            vy: -9.5,
            bounces: 0
        });
        player.grenadeCooldown = 45;
    }

    for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.x += b.vx;
        b.y += b.vy;

        if (b.x < cameraX - 90 || b.x > cameraX + canvas.width + 90 || b.y < -40 || b.y > canvas.height + 40) {
            bullets.splice(i, 1);
            continue;
        }

        if (b.fromPlayer) {
            let hit = false;
            for (let j = enemies.length - 1; j >= 0; j--) {
                const e = enemies[j];
                if (b.x > e.x && b.x < e.x + e.w && b.y > e.y && b.y < e.y + e.h) {
                    e.hp -= b.damage;
                    hit = true;
                    if (e.hp <= 0) {
                        createExplosion(e.x + e.w / 2, e.y + e.h / 2, 16, 0.8);
                        enemies.splice(j, 1);
                        addScore(200);
                        updateHUD();
                    }
                    break;
                }
            }

            if (!hit && miniBoss && miniBoss.hp > 0 && b.x > miniBoss.x && b.x < miniBoss.x + miniBoss.w && b.y > miniBoss.y && b.y < miniBoss.y + miniBoss.h) {
                miniBoss.hp -= b.damage;
                hit = true;
                addScore(25);
                updateHUD();
                if (miniBoss.hp <= 0) {
                    createExplosion(miniBoss.x + miniBoss.w / 2, miniBoss.y + miniBoss.h / 2, 55, 1.9);
                    handleStageBossDefeated();
                }
            }

            if (!hit && octolontol && octolontol.hp > 0 && b.x > octolontol.x && b.x < octolontol.x + octolontol.w && b.y > octolontol.y && b.y < octolontol.y + octolontol.h) {
                octolontol.hp -= b.damage;
                hit = true;
                addScore(35);
                updateHUD();
                if (octolontol.hp <= 0) {
                    createExplosion(octolontol.x + octolontol.w / 2, octolontol.y + octolontol.h / 2, 85, 2.5);
                    handleStageBossDefeated();
                }
            }

            if (hit) bullets.splice(i, 1);
        } else if (player.inHelicopter && helicopter && b.x > helicopter.x && b.x < helicopter.x + helicopter.w && b.y > helicopter.y && b.y < helicopter.y + helicopter.h) {
            const baseDmg = b.dmg || (b.isCannon ? 24 : 14);
            damageHelicopter(Math.max(8, Math.round(baseDmg * cfg.enemyDmgMult)));
            bullets.splice(i, 1);
        } else if (b.x > player.x && b.x < player.x + player.w && b.y > player.y && b.y < player.y + player.h) {
            const baseDmg = b.dmg || (b.isCannon ? 24 : 14);
            const scaledDmg = Math.max(5, Math.round(baseDmg * cfg.enemyDmgMult));

            if (player.isGuarding) {
                if (player.parryWindowTimer > 0 && !b.isHeavyBoss) {
                    playSound('parry');
                    player.guardFlash = 8;
                    player.guardStamina = Math.min(player.maxGuardStamina, player.guardStamina + 18);
                    b.fromPlayer = true;
                    b.vx = -b.vx * 1.65;
                    b.vy = (Math.random() - 0.5) * 1.5;
                    b.damage = 38;
                    b.isHeavy = true;
                    addScore(150);
                    addFloatingText(player.x, player.y - 22, 'PARRY! +150', '#00e5ff');
                    spawnDust(b.x, b.y, 10, 6, -3);
                    updateHUD();
                } else {
                    const staminaCost = b.isHeavyBoss ? 34 : 18;
                    if (player.guardStamina >= staminaCost) {
                        player.guardStamina -= staminaCost;
                        player.guardFlash = 6;
                        player.x -= player.facing * (b.isHeavyBoss ? 12 : 5);
                        playSound('block');
                        addFloatingText(player.x, player.y - 20, 'BLOCKED!', '#81d4fa');
                        spawnDust(b.x, b.y, 7, 4, -2);
                        updateHUD();
                        bullets.splice(i, 1);
                    } else {
                        player.guardStamina = 0;
                        player.isGuarding = false;
                        addFloatingText(player.x, player.y - 22, 'GUARD BREAK!', '#ff5252');
                        damagePlayer(scaledDmg);
                        bullets.splice(i, 1);
                    }
                }
            } else if (player.invuln <= 0) {
                damagePlayer(scaledDmg);
                bullets.splice(i, 1);
            }
        }
    }

    for (let i = grenades.length - 1; i >= 0; i--) {
        const g = grenades[i];
        g.vy += GRAVITY * 0.8;
        g.x += g.vx;
        g.y += g.vy;

        if (g.y >= GROUND_Y - 8) {
            g.y = GROUND_Y - 8;
            g.vy = -g.vy * 0.55;
            g.vx *= 0.7;
            g.bounces++;
        }

        let explode = g.bounces >= 2;
        enemies.forEach(e => {
            if (g.x > e.x && g.x < e.x + e.w && g.y > e.y) explode = true;
        });
        if (miniBoss && miniBoss.hp > 0 && g.x > miniBoss.x && g.x < miniBoss.x + miniBoss.w && g.y > miniBoss.y) explode = true;
        if (octolontol && octolontol.hp > 0 && g.x > octolontol.x && g.x < octolontol.x + octolontol.w && g.y > octolontol.y) explode = true;

        if (explode) {
            createExplosion(g.x, g.y, 28, 1.3);
            for (let j = enemies.length - 1; j >= 0; j--) {
                if (Math.hypot(enemies[j].x - g.x, enemies[j].y - g.y) < 110) {
                    enemies.splice(j, 1);
                    addScore(250);
                }
            }
            if (miniBoss && miniBoss.hp > 0 && Math.hypot((miniBoss.x + miniBoss.w / 2) - g.x, (miniBoss.y + miniBoss.h / 2) - g.y) < 140) {
                miniBoss.hp -= 95;
                addScore(150);
                if (miniBoss.hp <= 0) {
                    createExplosion(miniBoss.x + miniBoss.w / 2, miniBoss.y + miniBoss.h / 2, 55, 1.9);
                    handleStageBossDefeated();
                }
            }
            if (octolontol && octolontol.hp > 0 && Math.hypot((octolontol.x + octolontol.w / 2) - g.x, (octolontol.y + octolontol.h / 2) - g.y) < 160) {
                octolontol.hp -= 110;
                addScore(180);
                if (octolontol.hp <= 0) {
                    createExplosion(octolontol.x + octolontol.w / 2, octolontol.y + octolontol.h / 2, 85, 2.5);
                    handleStageBossDefeated();
                }
            }
            updateHUD();
            grenades.splice(i, 1);
        }
    }

    crates.forEach(c => {
        if (!c.collected && player.x < c.x + c.w && player.x + player.w > c.x && player.y < c.y + c.h && player.y + player.h > c.y) {
            c.collected = true;
            playSound('powerup');
            addScore(500);
            if (c.type === 'H') {
                player.weapon = 'HEAVY';
                player.heavyAmmo = 40;
                addFloatingText(player.x, player.y - 24, 'SMG 40 PELURU!', '#ffd54f');
            } else if (c.type === 'MED') {
                player.hp = Math.min(player.maxHp, player.hp + 50);
                addFloatingText(player.x, player.y - 24, '+50 HP!', '#69f0ae');
            } else if (c.type === 'HEAL') {
                player.healingItems = Math.min(5, player.healingItems + 2);
                addFloatingText(player.x, player.y - 24, '+2 MED KIT!', '#69f0ae');
            }
            updateHUD();
        }
    });

    enemies.forEach(e => {
        if (e.spawnSide === 'top' && e.y < e.landingY) {
            e.y += 0.9;
            e.x += (player.x > e.x ? 0.55 : -0.55);
        }
        if (e.spawnSide === 'left' && e.x < 80) e.x += 0.5;
        if (e.spawnSide === 'right' && e.x > 3000) e.x -= 0.5;
        if (Math.abs(e.x - player.x) < 650) {
            e.facing = player.x < e.x ? -1 : 1;
            if (Math.abs(e.x - player.x) > 190) {
                e.x += e.facing * (1.3 + currentLevel * 0.08);
                e.walkFrame += 0.15;
            }
            e.shootTimer--;
            if (e.shootTimer <= 0) {
                bullets.push({
                    x: e.facing === 1 ? e.x + e.w : e.x,
                    y: e.y + 20,
                    vx: e.facing * (5.8 + currentLevel * 0.2),
                    vy: 0,
                    fromPlayer: false,
                    dmg: 14
                });
                e.shootTimer = Math.max(40, Math.round((105 - currentLevel * 4) * cfg.enemyFireMult)) + Math.random() * 35;
            }
        }
    });

    if (miniBoss && miniBoss.hp > 0 && Math.abs(miniBoss.x - player.x) < 680) {
        miniBoss.active = true;
        miniBoss.x += miniBoss.dir * 1.0;
        if (miniBoss.x < 2450) miniBoss.dir = 1;
        if (miniBoss.x > 2950) miniBoss.dir = -1;

        miniBoss.shootTimer--;
        if (miniBoss.shootTimer <= 0) {
            playSound('heavy');
            const angle = Math.atan2((player.y + 20) - (miniBoss.y + 35), player.x - miniBoss.x);
            bullets.push({
                x: miniBoss.x,
                y: miniBoss.y + 35,
                vx: Math.cos(angle) * 7.5,
                vy: Math.sin(angle) * 7.5,
                fromPlayer: false,
                isCannon: true,
                isHeavyBoss: true,
                dmg: 22
            });
            miniBoss.shootTimer = Math.max(35, Math.round((74 - currentLevel * 2.5) * cfg.enemyFireMult));
        }
    }

    if (octolontol && octolontol.hp > 0 && Math.abs(octolontol.x - player.x) < 720) {
        octolontol.active = true;
        octolontol.tentaclePhase += 0.14;
        octolontol.x += octolontol.dir * 1.35;
        if (octolontol.x < 2250) octolontol.dir = 1;
        if (octolontol.x > 2820) octolontol.dir = -1;

        octolontol.shootTimer--;
        if (octolontol.shootTimer <= 0) {
            playSound('heavy');
            octolontol.phase = (octolontol.phase + 1) % 2;
            const originX = octolontol.x + 25;
            const originY = octolontol.y + 62;

            if (octolontol.phase === 0) {
                // Pola 1: 3 tembakan kipas ke arah pemain
                const baseAngle = Math.atan2((player.y + 20) - originY, player.x - originX);
                [-0.22, 0, 0.22].forEach(offset => {
                    bullets.push({
                        x: originX,
                        y: originY,
                        vx: Math.cos(baseAngle + offset) * 7.8,
                        vy: Math.sin(baseAngle + offset) * 7.8,
                        fromPlayer: false,
                        isOctoOrb: true,
                        dmg: 18
                    });
                });
            } else {
                // Pola 2: Meriam energi berat Dr. Octolontol
                const angle = Math.atan2((player.y + 20) - originY, player.x - originX);
                bullets.push({
                    x: originX,
                    y: originY,
                    vx: Math.cos(angle) * 9.0,
                    vy: Math.sin(angle) * 9.0,
                    fromPlayer: false,
                    isCannon: true,
                    isHeavyBoss: true,
                    dmg: 28
                });
            }

            octolontol.shootTimer = Math.max(30, Math.round(56 * cfg.enemyFireMult));
        }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.25;
        p.life--;
        if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y -= 0.8;
        ft.life--;
        if (ft.life <= 0) floatingTexts.splice(i, 1);
    }

    if (screenShake > 0) screenShake *= 0.85;
}

function explodeHelicopter() {
    if (!helicopter || helicopter.destroyed) return;
    helicopter.destroyed = true;
    helicopter.occupied = false;
    createExplosion(helicopter.x + helicopter.w / 2, helicopter.y + helicopter.h / 2, 70, 2);
    player.inHelicopter = false;
    player.x = helicopter.x + helicopter.w + 8;
    player.y = GROUND_Y - player.h;
    player.vy = -8;
    player.invuln = 90;
    damagePlayer(35);
    addFloatingText(player.x, player.y - 30, 'HELI MELEDAK!', '#ef5350');
    updateHelicopterIndicator();
}

function damageHelicopter(dmg) {
    if (!helicopter || helicopter.destroyed || !player.inHelicopter) return;
    helicopter.hp -= dmg;
    screenShake = 5;
    playSound('block');
    if (helicopter.hp <= 0) {
        helicopter.hp = 0;
        explodeHelicopter();
    } else {
        updateHelicopterIndicator();
    }
}

function damagePlayer(dmg) {
    player.hp -= dmg;
    player.invuln = 45;
    screenShake = 6;
    playSound('explosion');
    addFloatingText(player.x + 8, player.y - 20, `-${dmg} HP`, '#ff5252');
    updateHUD();
    if (player.hp <= 0) {
        createExplosion(player.x + 18, player.y + 26, 35, 1.4);
        endGame(false, `GAME OVER (LVL ${currentLevel})`);
    }
}

function endGame(victory, title) {
    gameState = 'OVER';
    clearInterval(timerInterval);
    stopTenseMusic();
    saveHighScore(score);
    if (overlayTitle) {
        overlayTitle.innerText = title;
        overlayTitle.style.color = victory ? '#2ecc71' : '#e74c3c';
    }
    if (overlaySubtitle) {
        overlaySubtitle.innerText = `SKOR AKHIR: ${score} • LEVEL TERCAPAI: ${currentLevel}/${MAX_LEVEL}`;
    }
    if (startBtn) {
        startBtn.innerText = 'MAIN LAGI';
    }
    if (overlay) {
        overlay.classList.remove('hidden');
    }
}

function drawHero(p) {
    const heightAboveGround = Math.max(0, GROUND_Y - (p.y + p.h));
    const shadowScale = Math.max(0.35, 1 - heightAboveGround / 220);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(p.x + p.w / 2, GROUND_Y + 2, 18 * shadowScale, 5 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    if (p.invuln > 0 && Math.floor(p.invuln / 3) % 2 === 1) return;

    ctx.save();
    const pivotX = p.x + p.w / 2;
    const pivotY = p.y + p.h;
    ctx.translate(pivotX, pivotY);
    const crouchScaleY = p.isGuarding ? p.scaleY * 0.86 : p.scaleY;
    ctx.scale(p.facing * p.scaleX, crouchScaleY);

    const isAirborne = !p.onGround;
    const legSwing = isAirborne ? (p.vy < 0 ? 7 : -6) : (p.isGuarding ? 3 : Math.sin(p.walkFrame) * 7);
    const scarfOffset = Math.sin(p.scarfWave) * 4;

    ctx.fillStyle = '#e53935';
    ctx.beginPath();
    ctx.moveTo(-4, -36);
    ctx.lineTo(-18, -33 + scarfOffset);
    ctx.lineTo(-24, -26 - scarfOffset);
    ctx.lineTo(-12, -26 + scarfOffset);
    ctx.lineTo(-3, -31);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#263238';
    ctx.fillRect(-10, -18 + legSwing * 0.6, 8, 13 - legSwing * 0.4);
    ctx.fillRect(2, -18 - legSwing * 0.6, 8, 13 + legSwing * 0.4);

    ctx.fillStyle = '#5d4037';
    ctx.fillRect(-11, -6 + legSwing * 0.6, 10, 6);
    ctx.fillRect(1, -6 - legSwing * 0.6, 10, 6);

    ctx.fillStyle = '#eceff1';
    ctx.fillRect(-11, -36, 22, 19);
    ctx.fillStyle = '#37474f';
    ctx.fillRect(-11, -21, 22, 4);
    ctx.fillStyle = '#ffd54f';
    ctx.fillRect(-3, -21, 6, 4);

    ctx.fillStyle = '#ffcc80';
    ctx.fillRect(-9, -52, 19, 16);
    ctx.fillStyle = '#4e342e';
    ctx.fillRect(-10, -54, 21, 5);
    ctx.fillStyle = '#d32f2f';
    ctx.fillRect(-10, -50, 21, 4);
    ctx.fillStyle = '#111111';
    ctx.fillRect(4, -44, 4, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(5, -43, 2, 2);

    const gunLen = p.weapon === 'HEAVY' ? 28 : 20;
    const gunColor = p.weapon === 'HEAVY' ? '#ffb300' : '#37474f';
    ctx.fillStyle = gunColor;
    ctx.fillRect(2, -31, gunLen, 7);
    ctx.fillStyle = '#111111';
    ctx.fillRect(6, -24, 6, 6);
    ctx.fillStyle = '#eceff1';
    ctx.fillRect(-3, -32, 11, 6);

    if (p.muzzleFlash > 0) {
        ctx.fillStyle = '#fff176';
        ctx.beginPath();
        ctx.moveTo(2 + gunLen, -31);
        ctx.lineTo(14 + gunLen, -36);
        ctx.lineTo(10 + gunLen, -28);
        ctx.lineTo(15 + gunLen, -22);
        ctx.lineTo(2 + gunLen, -25);
        ctx.closePath();
        ctx.fill();
    }

    if (p.isGuarding) {
        const isParryReady = p.parryWindowTimer > 0;
        ctx.strokeStyle = p.guardFlash > 0 ? '#ffffff' : (isParryReady ? '#00e5ff' : '#4fc3f7');
        ctx.fillStyle = isParryReady ? 'rgba(0, 229, 255, 0.28)' : 'rgba(79, 195, 247, 0.16)';
        ctx.lineWidth = isParryReady ? 4 : 3;
        ctx.beginPath();
        ctx.arc(8, -26, 26, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.fill();
        ctx.stroke();
    }

    ctx.restore();

    const katanaIconX = p.x + p.w / 2;
    const katanaIconY = p.y - 26;
    ctx.save();
    ctx.translate(katanaIconX, katanaIconY);
    ctx.rotate(p.facing * (p.katanaTimer > 0 ? -0.75 : -0.35));
    ctx.strokeStyle = p.katanaCooldown > 0 ? '#546e7a' : '#e0f7fa';
    ctx.fillStyle = p.katanaCooldown > 0 ? '#37474f' : '#cfd8dc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-16, 9);
    ctx.lineTo(14, -7);
    ctx.lineTo(18, -5);
    ctx.lineTo(-12, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#8d6e63';
    ctx.fillRect(-20, 8, 8, 5);
    ctx.restore();

    if (p.katanaCooldown > 0) {
        const progress = 1 - (p.katanaCooldown / KATANA_COOLDOWN);
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(katanaIconX, katanaIconY, 20, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
        ctx.stroke();
    }

    ctx.fillStyle = '#00e5ff';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('1P', p.x + 10, p.y - 10);
}

function drawSoldier(x, y, w, h, facing, vestColor, bandColor, frame) {
    const legOffset = Math.sin(frame) * 5;
    ctx.fillStyle = '#263238';
    ctx.fillRect(x + 6, y + 34 + legOffset, 8, 16 - legOffset);
    ctx.fillRect(x + 20, y + 34 - legOffset, 8, 16 + legOffset);
    ctx.fillStyle = vestColor;
    ctx.fillRect(x + 5, y + 15, w - 10, 21);
    ctx.fillStyle = '#ffcc80';
    ctx.fillRect(x + 8, y + 2, 18, 14);
    ctx.fillStyle = bandColor;
    ctx.fillRect(x + 7, y + 2, 20, 5);
    ctx.fillStyle = '#000000';
    const gunX = facing === 1 ? x + 16 : x - 12;
    ctx.fillRect(gunX, y + 20, 28, 6);
}

function drawDrOctolontol(b) {
    const wave = Math.sin(b.tentaclePhase) * 10;

    // Tentakel mekanik & organik di sekeliling bawah tubuh
    for (let t = 0; t < 4; t++) {
        const tx = b.x + 22 + t * 34;
        const ty = b.y + 88;
        const sway = Math.sin(b.tentaclePhase + t * 1.4) * 12;
        ctx.strokeStyle = t % 2 === 0 ? '#e040fb' : '#7b1fa2';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.quadraticCurveTo(tx + sway, ty + 22, tx - sway * 0.7, GROUND_Y);
        ctx.stroke();
    }

    // Kubah / kepala besar Dr. Octolontol
    ctx.fillStyle = '#8e24aa';
    ctx.beginPath();
    ctx.ellipse(b.x + b.w / 2, b.y + 52, 68, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#4a148c';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Kacamata / visor lab gila
    ctx.fillStyle = '#263238';
    ctx.fillRect(b.x + 18, b.y + 34, 66, 24);
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(b.x + 24, b.y + 39, 22, 14);
    ctx.fillRect(b.x + 54, b.y + 39, 22, 14);

    // Kumis / mulut & meriam lengan
    ctx.fillStyle = '#ffeb3b';
    ctx.fillRect(b.x + 28, b.y + 66 + wave * 0.2, 46, 8);
    ctx.fillStyle = '#37474f';
    ctx.fillRect(b.x - 24, b.y + 54, 48, 16);

    // Nama & bar HP boss di atas kepala
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px monospace';
    ctx.fillText(b.name, b.x + 8, b.y - 22);

    ctx.fillStyle = '#000000';
    ctx.fillRect(b.x, b.y - 15, b.w, 9);
    ctx.fillStyle = '#ff1744';
    ctx.fillRect(b.x, b.y - 15, b.w * Math.max(0, b.hp / b.maxHp), 9);
}

function draw() {
    if (!ctx || !canvas) return;
    const theme = LEVEL_THEMES[currentLevel - 1] || LEVEL_THEMES[0];

    ctx.save();
    if (screenShake > 0.5) {
        ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
    }

    const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    skyGrad.addColorStop(0, theme.skyTop);
    skyGrad.addColorStop(0.5, theme.skyMid);
    skyGrad.addColorStop(1, theme.skyBot);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = theme.mtn;
    for (let i = 0; i < 12; i++) {
        const mx = (i * 320) - (cameraX * 0.25);
        ctx.beginPath();
        ctx.moveTo(mx, GROUND_Y);
        ctx.lineTo(mx + 140, 170);
        ctx.lineTo(mx + 300, GROUND_Y);
        ctx.fill();
    }

    ctx.translate(-cameraX, 0);

    ctx.fillStyle = theme.ground;
    ctx.fillRect(0, GROUND_Y, LEVEL_LENGTH, canvas.height - GROUND_Y);
    ctx.fillStyle = '#261815';
    ctx.fillRect(0, GROUND_Y, LEVEL_LENGTH, 10);

    ctx.fillStyle = '#bcaaa4';
    for (let gx = 0; gx < LEVEL_LENGTH; gx += 80) {
        ctx.fillRect(gx, GROUND_Y + 22, 40, 6);
    }

    crates.forEach(c => {
        if (c.collected) return;
        ctx.fillStyle = c.type === 'H' ? '#d35400' : (c.type === 'HEAL' ? '#26a69a' : '#27ae60');
        ctx.fillRect(c.x, c.y, c.w, c.h);
        ctx.strokeStyle = '#f1c40f';
        ctx.lineWidth = 2;
        ctx.strokeRect(c.x, c.y, c.w, c.h);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(c.type === 'H' ? 'H' : (c.type === 'HEAL' ? 'M' : '+'), c.x + 10, c.y + 21);
    });

    if (helicopter && !helicopter.destroyed) {
        helicopter.rotor += 0.8;
        ctx.save();
        ctx.translate(helicopter.x, helicopter.y);
        ctx.fillStyle = '#37474f';
        ctx.beginPath();
        ctx.ellipse(65, 28, 52, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#263238';
        ctx.fillRect(95, 18, 38, 8);
        ctx.fillStyle = '#90a4ae';
        ctx.fillRect(18, 18, 42, 14);
        ctx.fillStyle = '#263238';
        ctx.fillRect(58, 44, 8, 16);
        ctx.fillRect(96, 44, 8, 16);
        ctx.strokeStyle = '#212121';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(4, 8);
        ctx.lineTo(126, 8);
        ctx.moveTo(65, 8);
        ctx.lineTo(65, 0);
        ctx.stroke();
        ctx.strokeStyle = '#b0bec5';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(2 + Math.sin(helicopter.rotor) * 34, 5);
        ctx.lineTo(128 - Math.sin(helicopter.rotor) * 34, 5);
        ctx.stroke();
        if (helicopter.occupied) {
            ctx.fillStyle = '#d7a76f';
            ctx.beginPath();
            ctx.arc(54, 20, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#263238';
            ctx.fillRect(47, 26, 14, 10);
            ctx.fillStyle = '#111';
            ctx.fillRect(58, 23, 24, 4);
        } else {
            ctx.fillStyle = '#69f0ae';
            ctx.font = 'bold 11px monospace';
            ctx.fillText(`[${formatKeyCode(keybinds.helicopter)}] NAIK`, 38, -12);
        }
        ctx.restore();
    }

    enemies.forEach(e => {
        drawSoldier(e.x, e.y, e.w, e.h, e.facing, '#2e7d32', '#1b5e20', e.walkFrame);
    });

    if (miniBoss && miniBoss.hp > 0) {
        ctx.fillStyle = '#1c2833';
        ctx.fillRect(miniBoss.x + 10, miniBoss.y + 82, miniBoss.w - 20, 28);
        ctx.fillStyle = '#4d5656';
        ctx.fillRect(miniBoss.x, miniBoss.y + 38, miniBoss.w, 48);
        ctx.strokeStyle = '#17202a';
        ctx.lineWidth = 3;
        ctx.strokeRect(miniBoss.x, miniBoss.y + 38, miniBoss.w, 48);
        ctx.fillStyle = '#626567';
        ctx.fillRect(miniBoss.x + 35, miniBoss.y + 10, 80, 30);
        ctx.fillStyle = '#212f3d';
        ctx.fillRect(miniBoss.x - 35, miniBoss.y + 20, 75, 14);
        ctx.fillStyle = '#000';
        ctx.fillRect(miniBoss.x, miniBoss.y - 16, miniBoss.w, 8);
        ctx.fillStyle = '#e74c3c';
        ctx.fillRect(miniBoss.x, miniBoss.y - 16, miniBoss.w * Math.max(0, miniBoss.hp / miniBoss.maxHp), 8);
    }

    if (octolontol && octolontol.hp > 0) {
        drawDrOctolontol(octolontol);
    }

    bullets.forEach(b => {
        if (b.fromPlayer) {
            ctx.fillStyle = b.isHeavy ? '#ffeb3b' : '#ffffff';
            ctx.fillRect(b.x, b.y, b.isHeavy ? 18 : 11, b.isHeavy ? 6 : 4);
        } else if (b.isOctoOrb) {
            ctx.fillStyle = '#ea80fc';
            ctx.beginPath();
            ctx.arc(b.x, b.y, 7, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = b.isCannon ? '#ff5722' : '#ff1744';
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.isCannon ? 8 : 5, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    grenades.forEach(g => {
        ctx.fillStyle = '#2ecc71';
        ctx.beginPath();
        ctx.arc(g.x, g.y, 6, 0, Math.PI * 2);
        ctx.fill();
    });

    particles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    if (!player.inHelicopter) {
        drawHero(player);
    }

    floatingTexts.forEach(ft => {
        ctx.save();
        ctx.globalAlpha = Math.min(1, ft.life / 15);
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
    });

    ctx.restore();
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

if (startBtn) {
    startBtn.addEventListener('click', () => {
        const chosenLevel = startLevelSelect ? Number(startLevelSelect.value) || 1 : 1;
        if (overlay) overlay.classList.add('hidden');
        gameState = 'PLAYING';
        setupLevel(chosenLevel, true);
        startTimerLoop();
        startTenseMusic();
    });
}

setupLevel(1, true);
loadHighScore();
loadSettings();
updateMusicButton();
showPrologueSlide(0);
gameLoop();