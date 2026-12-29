/* ============================================================
   TROLLGE PVP — ROYALTY-FREE PROCEDURAL BATTLE BGM PLAYER (LOUD & CLEAR)
   Phát ngẫu nhiên 1 trong 4 bản nhạc nền căng thẳng mỗi trận 1v1
   100% không bản quyền, chạy cả offline lẫn Web!
   ============================================================ */
(function () {
  const NOTE_MAP = {
    A1: 55.0, Bb1: 58.27, B1: 61.74,
    C2: 65.41, D2: 73.42, Eb2: 77.78, E2: 82.41, F2: 87.31, G2: 98.0, Ab2: 103.83, A2: 110.0, B2: 123.47,
    C3: 130.81, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, G3: 196.0, Ab3: 207.65, Gs3: 207.65, A3: 220.0, Bb3: 233.08, B3: 246.94,
    C4: 261.63, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, Ab4: 415.30, A4: 440.0, Bb4: 466.16, B4: 493.88,
    C5: 523.25
  };

  const TRACKS = [
    {
      name: 'Incident 04: Dark Garage',
      bpm: 112,
      bassWave: 'sawtooth', bassCut: 520,
      leadWave: 'triangle', leadCut: 1850,
      bass: ['D2', null, 'D2', null, 'F2', null, 'D2', null, 'A1', null, 'A1', null, 'C2', null, 'Bb1', null],
      lead: ['D4', null, 'A4', null, 'F4', null, 'E4', null, 'D4', null, 'Bb4', null, 'A4', null, 'G4', 'E4'],
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
      hat:  [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0]
    },
    {
      name: 'Abyssal Choir',
      bpm: 98,
      bassWave: 'triangle', bassCut: 440,
      leadWave: 'triangle', leadCut: 1650,
      bass: ['C2', null, null, null, 'C2', null, null, null, 'Ab2', null, null, null, 'G2', null, null, null],
      lead: ['G4', null, null, 'Eb4', null, null, 'D4', null, 'C4', null, null, 'G4', null, null, 'F4', 'D4'],
      pad:  [['C3', 'Eb3', 'G3'], null, null, null, null, null, null, null, ['Ab2', 'C3', 'Eb3'], null, null, null, ['G2', 'D3', 'F3'], null, null, null],
      kick: [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0],
      hat:  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0]
    },
    {
      name: 'Overload Protocol',
      bpm: 124,
      bassWave: 'sawtooth', bassCut: 620,
      leadWave: 'triangle', leadCut: 1900,
      bass: ['E2', 'E2', 'E3', 'E2', 'G2', 'E2', 'A2', 'G2', 'C2', 'C2', 'C3', 'C2', 'B1', 'B1', 'D2', 'B1'],
      lead: ['E4', null, 'B4', null, 'G4', null, 'Fs4', null, 'E4', null, 'C5', null, 'B4', null, 'A4', 'Fs4'],
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
      hat:  [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0]
    },
    {
      name: 'Solar Collapse',
      bpm: 116,
      bassWave: 'sawtooth', bassCut: 540,
      leadWave: 'triangle', leadCut: 1850,
      bass: ['A1', null, 'A1', null, 'F2', null, 'F2', null, 'D2', null, 'D2', null, 'E2', null, 'E2', null],
      lead: ['A3', 'C4', 'E4', 'A4', 'F3', 'A3', 'C4', 'F4', 'D3', 'F3', 'A3', 'D4', 'E3', 'Gs3', 'B3', 'E4'],
      kick: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0],
      hat:  [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1]
    }
  ];

  let audioCtx = null;
  let masterGain = null;
  let compressor = null;
  let timerId = null;
  let currentTrackIdx = -1;
  let stepIdx = 0;
  let isPlaying = false;
  let volMode = 0; // 0: To (0.78), 1: Vừa (0.48), 2: Nhỏ (0.22), 3: Tắt (0)
  const VOL_LEVELS = [0.78, 0.48, 0.22, 0.0];
  const VOL_LABELS = ['🎵 Nhạc: To', '🎵 Nhạc: Vừa', '🎵 Nhạc: Nhỏ', '🎵 Nhạc: Tắt'];

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -10;
      compressor.knee.value = 12;
      compressor.ratio.value = 3;
      masterGain = audioCtx.createGain();
      masterGain.gain.value = VOL_LEVELS[volMode];
      compressor.connect(masterGain);
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  ['pointerdown', 'keydown'].forEach((ev) => {
    window.addEventListener(ev, () => {
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    }, { passive: true });
  });

  function playSynthNote(freq, wave, cutoff, dur, gainPeak, attack = 0.012) {
    if (!audioCtx || !freq || volMode === 3) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const flt = audioCtx.createBiquadFilter();
    const g = audioCtx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(cutoff, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainPeak, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(flt);
    flt.connect(g);
    g.connect(compressor);

    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playSoftKick() {
    if (!audioCtx || volMode === 3) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    g.gain.setValueAtTime(0.58, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(g);
    g.connect(compressor);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  function playMutedTick() {
    if (!audioCtx || volMode === 3) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const flt = audioCtx.createBiquadFilter();
    const g = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1050, now);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.035);
    flt.type = 'bandpass';
    flt.frequency.value = 1600;
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 0.045);
    osc.connect(flt); flt.connect(g); g.connect(compressor);
    osc.start(now); osc.stop(now + 0.05);
  }

  function tickStep() {
    if (!isPlaying || !audioCtx || audioCtx.state !== 'running') return;
    const tr = TRACKS[currentTrackIdx];
    if (!tr) return;

    const inCut = (typeof gameState !== 'undefined' && gameState.cutsceneActive);
    const targetVol = VOL_LEVELS[volMode] * (inCut ? 0.65 : 1.0);
    masterGain.gain.setTargetAtTime(targetVol, audioCtx.currentTime, 0.12);

    const s = stepIdx % 16;
    const stepDur = (60 / tr.bpm) / 2;

    const bassNote = tr.bass[s];
    if (bassNote && NOTE_MAP[bassNote]) {
      playSynthNote(NOTE_MAP[bassNote], tr.bassWave, tr.bassCut, stepDur * 1.15, 0.48, 0.01);
    }

    const leadNote = tr.lead[s];
    if (leadNote && NOTE_MAP[leadNote]) {
      playSynthNote(NOTE_MAP[leadNote], tr.leadWave, tr.leadCut, stepDur * 1.65, 0.34, 0.02);
    }

    if (tr.pad && tr.pad[s]) {
      tr.pad[s].forEach((pn) => {
        if (NOTE_MAP[pn]) playSynthNote(NOTE_MAP[pn], 'triangle', 950, stepDur * 7.5, 0.17, 0.15);
      });
    }

    if (tr.kick[s]) playSoftKick();
    if (tr.hat[s]) playMutedTick();

    stepIdx++;
  }

  function startRandomBGM() {
    stopBGM();
    const ctx = ensureAudio();
    if (!ctx) return;

    let nextIdx = Math.floor(Math.random() * TRACKS.length);
    if (TRACKS.length > 1 && nextIdx === currentTrackIdx) {
      nextIdx = (nextIdx + 1 + Math.floor(Math.random() * (TRACKS.length - 1))) % TRACKS.length;
    }
    currentTrackIdx = nextIdx;
    stepIdx = 0;
    isPlaying = true;

    const tr = TRACKS[currentTrackIdx];
    const intervalMs = ((60 / tr.bpm) / 2) * 1000;
    tickStep();
    timerId = setInterval(tickStep, intervalMs);

    if (typeof addToast === 'function' && volMode !== 3) {
      addToast(`🎵 BGM: ${tr.name}`, '#a855f7');
    }
  }

  function stopBGM() {
    isPlaying = false;
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  const topActions = document.querySelector('.hud-top-actions');
  if (topActions) {
    const btn = document.createElement('button');
    btn.id = 'btn-bgm-toggle';
    btn.className = 'hud-action-btn';
    btn.textContent = VOL_LABELS[volMode];
    btn.title = 'Đổi âm lượng / Tắt nhạc nền trận đấu';
    btn.onclick = () => {
      volMode = (volMode + 1) % 4;
      btn.textContent = VOL_LABELS[volMode];
      if (masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime(VOL_LEVELS[volMode], audioCtx.currentTime, 0.08);
      }
      if (volMode !== 3 && !isPlaying && typeof gameState !== 'undefined' && gameState.running) {
        startRandomBGM();
      }
    };
    topActions.prepend(btn);
  }

  if (typeof beginMatch === 'function') {
    const origBegin = beginMatch;
    beginMatch = function (mode) {
      origBegin.call(this, mode);
      startRandomBGM();
    };
  }
  if (typeof endMatch === 'function') {
    const origEnd = endMatch;
    endMatch = function (...args) {
      stopBGM();
      origEnd.apply(this, args);
    };
  }
  if (typeof backToMenu === 'function') {
    const origBack = backToMenu;
    backToMenu = function () {
      stopBGM();
      origBack.call(this);
    };
  }
})();