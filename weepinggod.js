/* ============================================================
   THE WEEPING GOD — APRIL 26TH, 2021 INCIDENT
   Model chuẩn ảnh: Đầu Trollge khổng lồ khắc nét + 6 Xúc Tu Đỏ-Đen uốn lượn
   Đặt cùng thư mục với Trollge.html (index.html) và thêm:
   <script src="weepinggod.js"></script>
   (Tùy chọn khi chạy Web/Live Server: đặt ảnh "weepinggod_face.png" cùng thư mục)
   ============================================================ */
(function () {
  const CHAR_ID = 'weepinggod';

  /* ============================================================
     1. VẼ KHUÔN MẶT KHẮC NÉT STIPPLED + HÀM RĂNG 2 TẦNG (CHUẨN ẢNH #2)
     ============================================================ */
  function createWeepingFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    // Nền đen tuyệt đối
    ctx.fillStyle = '#030304';
    ctx.fillRect(0, 0, 512, 512);

    // Tạo hạt nhiễu khắc nét (stipple grain) cho chất cảm analog horror
    function drawStippleStroke(drawFn, color, width, density) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      drawFn(ctx);
      ctx.stroke();
      ctx.restore();
      if (density) {
        ctx.save();
        ctx.strokeStyle = '#040405';
        ctx.lineWidth = Math.max(1.5, width * 0.25);
        ctx.setLineDash([2, density]);
        ctx.beginPath();
        drawFn(ctx);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Viền ngoài khối đầu phình gò má đặc trưng của Weeping God (Ảnh #2)
    ctx.fillStyle = '#070709';
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(118, 42);
    ctx.quadraticCurveTo(256, 22, 394, 42);
    ctx.quadraticCurveTo(432, 92, 434, 152);
    ctx.quadraticCurveTo(488, 206, 474, 266);
    ctx.quadraticCurveTo(454, 340, 394, 412);
    ctx.quadraticCurveTo(324, 476, 256, 478);
    ctx.quadraticCurveTo(188, 476, 118, 412);
    ctx.quadraticCurveTo(58, 340, 38, 266);
    ctx.quadraticCurveTo(24, 206, 78, 152);
    ctx.quadraticCurveTo(80, 92, 118, 42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Đường vân trán khắc sâu xếp lớp
    const browRibs = [
      [115, 76, 256, 56, 397, 76, '#b8bcc4', 12],
      [96, 102, 232, 82, 240, 128, '#9ca3af', 9],
      [416, 102, 280, 82, 272, 128, '#9ca3af', 9],
      [94, 134, 182, 110, 228, 146, '#71717a', 7],
      [418, 134, 330, 110, 284, 146, '#71717a', 7]
    ];
    for (const [x1, y1, cx, cy, x2, y2, col, lw] of browRibs) {
      drawStippleStroke((g) => { g.moveTo(x1, y1); g.quadraticCurveTo(cx, cy, x2, y2); }, col, lw, 4);
    }

    // Sống mũi gãy dọc giữa trán
    drawStippleStroke((g) => {
      g.moveTo(256, 62);
      g.lineTo(254, 208);
      g.moveTo(240, 220);
      g.quadraticCurveTo(256, 236, 274, 218);
    }, '#b4b8c0', 11, 4);

    // Hai hốc mắt đen đặc sâu hoắm không đáy
    ctx.fillStyle = '#010102';
    ctx.beginPath();
    ctx.ellipse(166, 168, 62, 46, -0.18, 0, Math.PI * 2);
    ctx.ellipse(346, 168, 62, 46, 0.18, 0, Math.PI * 2);
    ctx.fill();

    // Đường khắc gò má phồng & nếp nhăn cười rộng hai bên (Ảnh #2)
    drawStippleStroke((g) => {
      g.moveTo(86, 178);
      g.quadraticCurveTo(42, 214, 58, 266);
      g.quadraticCurveTo(78, 326, 126, 376);
    }, '#c4c8d0', 13, 4);
    drawStippleStroke((g) => {
      g.moveTo(426, 178);
      g.quadraticCurveTo(470, 214, 454, 266);
      g.quadraticCurveTo(434, 326, 386, 376);
    }, '#c4c8d0', 13, 4);

    drawStippleStroke((g) => {
      g.moveTo(106, 208);
      g.quadraticCurveTo(76, 244, 92, 294);
    }, '#71717a', 8, 3);
    drawStippleStroke((g) => {
      g.moveTo(406, 208);
      g.quadraticCurveTo(436, 244, 420, 294);
    }, '#71717a', 8, 3);

    // Khung miệng nhe rộng kéo xuống cằm
    ctx.fillStyle = '#010102';
    ctx.beginPath();
    ctx.moveTo(98, 248);
    ctx.quadraticCurveTo(256, 266, 414, 248);
    ctx.quadraticCurveTo(420, 355, 368, 412);
    ctx.quadraticCurveTo(256, 458, 144, 412);
    ctx.quadraticCurveTo(92, 355, 98, 248);
    ctx.closePath();
    ctx.fill();

    // HÀM RĂNG 2 TẦNG + BÓNG RĂNG GIỮA ĐẶC TRƯNG CỦA ẢNH #2
    const cols = 13;
    for (let i = 0; i < cols; i++) {
      const t = i / (cols - 1);
      const tx = 114 + t * 284;
      const curve = Math.sin(t * Math.PI);
      const toothW = 14 + curve * 5;

      // Hàng răng trên
      const topY = 264 + curve * 14;
      const topH = 38 + (i % 2) * 8;
      ctx.fillStyle = i % 3 === 0 ? '#a1a1aa' : '#d4d4d8';
      ctx.fillRect(tx - toothW / 2, topY, toothW - 3, topH);

      // Hàng răng bóng mờ tầng giữa (hiệu ứng rung/nhiều hàm như Ảnh #2)
      ctx.fillStyle = 'rgba(130, 134, 142, 0.34)';
      ctx.fillRect(tx - toothW / 2 + 2, topY + 34, toothW - 4, 24);

      // Hàng răng dưới
      const botY = 398 - curve * 12;
      const botH = 38 + ((i + 1) % 2) * 7;
      ctx.fillStyle = i % 2 === 0 ? '#c4c8cf' : '#9ca3af';
      ctx.fillRect(tx - toothW / 2, botY - botH, toothW - 3, botH);
    }

    // Viền môi dưới & cằm khắc nét
    drawStippleStroke((g) => {
      g.moveTo(118, 396);
      g.quadraticCurveTo(256, 466, 394, 396);
    }, '#b4b8c0', 11, 4);
    drawStippleStroke((g) => {
      g.moveTo(176, 444);
      g.quadraticCurveTo(256, 476, 336, 444);
    }, '#71717a', 8, 5);

    // Rắc hạt nhiễu khắc đá lên toàn mặt
    for (let i = 0; i < 1600; i++) {
      const px = Math.random() * 512;
      const py = Math.random() * 512;
      const dist = Math.hypot(px - 256, py - 256);
      if (dist > 225) continue;
      ctx.fillStyle = Math.random() > 0.55 ? 'rgba(5,5,7,0.55)' : 'rgba(220,224,230,0.22)';
      ctx.fillRect(px, py, 2 + Math.random() * 2, 2 + Math.random() * 2);
    }

    return c;
  }

  const faceCanvas = createWeepingFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);

  (function tryLoadRealFace() {
    if (location.protocol === 'file:') return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const tmp = document.createElement('canvas');
        tmp.width = 512;
        tmp.height = 512;
        tmp.getContext('2d').drawImage(img, 0, 0, 512, 512);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector(`#card-${CHAR_ID} img`);
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'weepinggod_face.png';
  })();

  /* ============================================================
     2. CUSTOM UI RIÊNG CHO MENU CARD & SKILL BUTTONS (PC + MOBILE)
     ============================================================ */
  const SKILL_ICONS = [
    // [1] Tendril Skewer
    `<svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2">
       <path d="M5 27 C10 20, 14 14, 26 6" stroke-linecap="round"/>
       <path d="M19 6 L26 6 L26 13" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M7 18 C12 16, 16 18, 22 25" stroke-dasharray="2 2"/>
     </svg>`,
    // [2] Weeping Bang
    `<svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2">
       <path d="M6 6 L26 26 M26 6 L6 26" stroke-linecap="round"/>
       <polygon points="16,3 19,13 29,16 19,19 16,29 13,19 3,16 13,13" stroke-width="1.5"/>
     </svg>`,
    // [3] Whispers' Meltdown
    `<svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1">
       <path d="M6 27 L9 11 L12 27 M14 27 L16 6 L18 27 M20 27 L23 13 L26 27" stroke-linejoin="round"/>
       <path d="M4 27 L28 27" stroke-linecap="round"/>
     </svg>`,
    // [4] THE WEEPING END
    `<svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
       <circle cx="16" cy="14" r="6"/>
       <path d="M10 14 C6 18, 5 24, 4 28 M13 19 C11 23, 11 27, 10 30 M19 19 C21 23, 21 27, 22 30 M22 14 C26 18, 27 24, 28 28" stroke-linecap="round"/>
       <path d="M12 13 L20 13 M13 16 L19 16" stroke-width="1.5"/>
     </svg>`
  ];

  function injectWeepingStyles() {
    if (document.getElementById('style-weepinggod-ui')) return;
    const st = document.createElement('style');
    st.id = 'style-weepinggod-ui';
    st.textContent = `
      /* === CUSTOM MENU CARD: WEEPING GOD === */
      #card-${CHAR_ID} {
        position: relative;
        overflow: hidden;
        background: linear-gradient(145deg, rgba(36, 7, 10, 0.94) 0%, rgba(9, 4, 6, 0.98) 65%, rgba(65, 11, 18, 0.72) 100%);
        border: 2px solid rgba(153, 27, 27, 0.65);
        box-shadow: inset 0 0 22px rgba(127, 29, 29, 0.35), 0 6px 18px rgba(0, 0, 0, 0.75);
      }
      #card-${CHAR_ID}::before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(circle at 88% 14%, rgba(220, 38, 38, 0.22), transparent 45%),
          repeating-linear-gradient(180deg, rgba(255,255,255,0.015) 0 1px, transparent 1px 4px);
      }
      #card-${CHAR_ID}:hover {
        border-color: #ef4444;
        transform: translateY(-2px);
        box-shadow: inset 0 0 26px rgba(220, 38, 38, 0.45), 0 0 20px rgba(185, 28, 28, 0.45);
      }
      #card-${CHAR_ID}.selected {
        border-color: #f87171;
        background: linear-gradient(145deg, rgba(69, 10, 14, 0.96), rgba(14, 4, 7, 0.98));
        box-shadow: 0 0 24px rgba(220, 38, 38, 0.6), inset 0 0 24px rgba(239, 68, 68, 0.35);
      }
      #card-${CHAR_ID} .char-portrait {
        border: 2px solid #991b1b;
        box-shadow: 0 0 14px rgba(185, 28, 28, 0.55);
        filter: contrast(1.12);
      }
      #card-${CHAR_ID} .char-meta h3 {
        color: #fecaca;
        text-shadow: 0 0 10px rgba(220, 38, 38, 0.75);
        letter-spacing: 0.4px;
      }
      #card-${CHAR_ID} .char-tag {
        background: linear-gradient(90deg, #450a0a, #7f1d1d);
        color: #fca5a5;
        border: 1px solid rgba(248, 113, 113, 0.4);
      }
      .wg-card-stamp {
        position: absolute;
        top: 6px;
        right: 8px;
        font-size: 0.56rem;
        font-weight: 900;
        letter-spacing: 1px;
        color: #fca5a5;
        background: rgba(69, 10, 10, 0.85);
        border: 1px solid rgba(220, 38, 38, 0.5);
        padding: 1px 5px;
        border-radius: 4px;
        pointer-events: none;
      }

      /* === CUSTOM IN-GAME SKILL BUTTONS & METER: WEEPING GOD === */
      #pc-hud-bottom.wg-hud-active .meter-wrap {
        background: linear-gradient(90deg, rgba(16, 4, 7, 0.94), rgba(45, 7, 12, 0.92));
        border: 1px solid rgba(220, 38, 38, 0.65);
        box-shadow: 0 0 16px rgba(153, 27, 27, 0.45);
      }
      #pc-hud-bottom.wg-hud-active .meter-label {
        color: #fecaca;
        text-shadow: 0 0 6px rgba(220, 38, 38, 0.7);
      }
      #pc-hud-bottom.wg-hud-active .meter-fill,
      #mobile-controls.wg-hud-active #mob-meter-bar {
        background: linear-gradient(90deg, #450a0a 0%, #b91c1c 45%, #ef4444 80%, #fef2f2 100%);
        box-shadow: 0 0 10px rgba(239, 68, 68, 0.85);
      }
      #pc-hud-bottom.wg-hud-active.wg-revelation .meter-wrap {
        border-color: #fca5a5;
        animation: wgPulseBar 0.8s infinite alternate;
      }
      @keyframes wgPulseBar {
        from { box-shadow: 0 0 10px rgba(220, 38, 38, 0.6); }
        to { box-shadow: 0 0 22px rgba(248, 113, 113, 0.95); }
      }

      #pc-hud-bottom.wg-hud-active .skill-slot {
        width: 84px;
        height: 84px;
        background: radial-gradient(circle at 50% 25%, rgba(69, 10, 12, 0.92), rgba(7, 3, 5, 0.96));
        border: 2px solid rgba(153, 27, 27, 0.8);
        border-radius: 12px 4px 12px 4px;
        box-shadow: inset 0 0 14px rgba(127, 29, 29, 0.45), 0 4px 12px rgba(0,0,0,0.8);
        transition: transform 0.14s, border-color 0.14s, box-shadow 0.14s;
      }
      #pc-hud-bottom.wg-hud-active .skill-slot.ready {
        border-color: #dc2626;
        box-shadow: inset 0 0 16px rgba(185, 28, 28, 0.5), 0 0 12px rgba(220, 38, 38, 0.45);
      }
      #pc-hud-bottom.wg-hud-active .skill-slot.recast {
        border-color: #fca5a5;
        box-shadow: 0 0 18px #ef4444, inset 0 0 16px rgba(254, 202, 202, 0.4);
        transform: translateY(-3px);
      }
      #pc-hud-bottom.wg-hud-active .skill-slot:nth-child(4) {
        border-color: #b91c1c;
        background: radial-gradient(circle at 50% 30%, rgba(127, 29, 29, 0.94), rgba(8, 2, 4, 0.98));
      }
      #pc-hud-bottom.wg-hud-active .skill-key {
        color: #fca5a5;
        background: rgba(69, 10, 10, 0.9);
        border: 1px solid rgba(248, 113, 113, 0.45);
        padding: 0 4px;
        border-radius: 3px;
        font-size: 0.64rem;
      }
      #pc-hud-bottom.wg-hud-active .skill-name {
        color: #fee2e2;
        font-size: 0.62rem;
        margin-top: 2px;
        text-shadow: 0 1px 3px #000;
      }
      .wg-skill-icon {
        color: #f87171;
        margin-top: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 0 5px rgba(220, 38, 38, 0.75));
        pointer-events: none;
      }

      /* Mobile Custom Skill Buttons */
      #mobile-controls.wg-hud-active .mob-btn.skill {
        background: radial-gradient(circle, rgba(69, 10, 12, 0.92), rgba(10, 4, 6, 0.95));
        border-color: #dc2626;
        color: #fecaca;
        box-shadow: 0 0 12px rgba(185, 28, 28, 0.45);
      }
      #mobile-controls.wg-hud-active .mob-btn.skill.recast {
        border-color: #fef2f2;
        box-shadow: 0 0 16px #ef4444;
      }
      #mobile-controls.wg-hud-active .mob-btn.m1 {
        border-color: #ef4444;
        background: radial-gradient(circle, rgba(153, 27, 27, 0.75), rgba(20, 4, 6, 0.92));
        color: #fee2e2;
      }
    `;
    document.head.appendChild(st);
  }

  function decorateWeepingMenuCard() {
    injectWeepingStyles();
    const card = document.getElementById(`card-${CHAR_ID}`);
    if (card && !card.querySelector('.wg-card-stamp')) {
      const stamp = document.createElement('div');
      stamp.className = 'wg-card-stamp';
      stamp.textContent = 'APR 26, 2021';
      card.appendChild(stamp);
    }
  }

  function syncWeepingCombatUI(enable, inRevelation) {
    injectWeepingStyles();
    const pcHud = document.getElementById('pc-hud-bottom');
    const mobHud = document.getElementById('mobile-controls');
    if (!pcHud || !mobHud) return;

    if (!enable) {
      if (pcHud.classList.contains('wg-hud-active')) {
        pcHud.classList.remove('wg-hud-active', 'wg-revelation');
        mobHud.classList.remove('wg-hud-active');
        pcHud.querySelectorAll('.wg-skill-icon').forEach(el => el.remove());
      }
      return;
    }

    pcHud.classList.add('wg-hud-active');
    mobHud.classList.add('wg-hud-active');
    pcHud.classList.toggle('wg-revelation', !!inRevelation);

    for (let i = 0; i < 4; i++) {
      const slot = document.getElementById(`slot-skill-${i}`);
      const nameEl = document.getElementById(`slot-name-${i}`);
      if (slot && nameEl && !slot.querySelector('.wg-skill-icon')) {
        const iconWrap = document.createElement('div');
        iconWrap.className = 'wg-skill-icon';
        iconWrap.innerHTML = SKILL_ICONS[i];
        slot.insertBefore(iconWrap, nameEl);
      }
    }
  }

  // Theo dõi #char-grid và #hud để gắn/gỡ Custom UI tự động mọi lúc
  (function initUiObservers() {
    injectWeepingStyles();
    const grid = document.getElementById('char-grid');
    if (grid) {
      const obs = new MutationObserver(() => decorateWeepingMenuCard());
      obs.observe(grid, { childList: true });
      decorateWeepingMenuCard();
    }
    const hud = document.getElementById('hud');
    if (hud) {
      const hudObs = new MutationObserver(() => {
        if (hud.classList.contains('hidden')) syncWeepingCombatUI(false, false);
      });
      hudObs.observe(hud, { attributes: true, attributeFilter: ['class'] });
    }
  })();

  /* ============================================================
     3. OBJECT POOLS CHO TẤT CẢ VFX (ZERO-LAG, KHÔNG TẠO POINTLIGHT/SPHERE)
     ============================================================ */
  let poolReady = false;
  let lastVfxTime = -1;
  const activeVFX = [];

  const crescentPool = [];     // Lưỡi chém hình trăng khuyết sắc nét cho M1
  const spikeClusterPool = []; // Cụm gai nhọn đỏ-đen cho Hit 4 & Meltdown
  const spearBeamPool = [];    // 2 Xúc tu lao xiên dài cho Skill [1]
  const barbRingPool = [];     // Dấu ấn Agony Barb gắn trên mục tiêu khi bị xiên
  let bangBurstObj = null;     // Skill [2] Weeping Bang: X-Slash + 12 mảnh vỡ sắc nhọn
  let meltdownZoneObj = null;  // Skill [3] Whispers' Meltdown: Vòng tế đàn + 8 cột gai rỉ máu
  let weepingEndObj = null;    // Skill [4] THE WEEPING END: 6 Cột sấm huyết + vòng khải huyền

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) 6 Lưỡi chém trăng khuyết sắc cạnh (M1)
    const arcGeo = new THREE.RingGeometry(1.4, 3.6, 16, 1, -Math.PI * 0.42, Math.PI * 0.84);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xdc2626 : 0x7f1d1d,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
        depthWrite: false
      });
      const m = new THREE.Mesh(arcGeo, mat);
      m.visible = false;
      api.scene.add(m);
      crescentPool.push({ mesh: m, mat, busy: false });
    }

    // B) 6 Cụm gai góc cạnh (Hit 4 slam & Spike bursts)
    const spikeGeo = new THREE.ConeGeometry(0.28, 2.35, 4);
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: 0x991b1b, transparent: true, opacity: 0.92 });
      const darkMat = new THREE.MeshBasicMaterial({ color: 0x090405, transparent: true, opacity: 0.92 });
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        const sp = new THREE.Mesh(spikeGeo, k % 2 === 0 ? mat : darkMat);
        sp.position.set(Math.cos(a) * 0.85, 0.9, Math.sin(a) * 0.85);
        sp.rotation.z = -Math.cos(a) * 0.45;
        sp.rotation.x = Math.sin(a) * 0.45;
        g.add(sp);
      }
      g.visible = false;
      api.scene.add(g);
      spikeClusterPool.push({ group: g, mat, darkMat, busy: false });
    }

    // C) 2 Xúc tu giáo dài Skill [1] Tendril Skewer
    const spearGeo = new THREE.BoxGeometry(0.24, 0.24, 1.0);
    const tipGeo = new THREE.ConeGeometry(0.24, 0.95, 4);
    for (let i = 0; i < 2; i++) {
      const g = new THREE.Group();
      const shaftMat = new THREE.MeshBasicMaterial({ color: 0x2a0808, transparent: true, opacity: 0.95 });
      const edgeMat = new THREE.MeshBasicMaterial({ color: 0xdc2626, transparent: true, opacity: 0.9 });
      const shaft = new THREE.Mesh(shaftGeo(THREE), shaftMat);
      shaft.position.z = 0.5;
      const tip = new THREE.Mesh(tipGeo, edgeMat);
      tip.rotation.x = Math.PI / 2;
      tip.position.z = 1.25;
      g.add(shaft, tip);
      g.visible = false;
      api.scene.add(g);
      spearBeamPool.push({ group: g, shaftMat, edgeMat, busy: false });
    }
    function shaftGeo(T) { return spearGeo; }

    // D) Vòng dấu ấn Agony Barb (khối bát giác kép quay quanh địch bị xiên)
    const barbGeo = new THREE.RingGeometry(1.1, 1.55, 6);
    for (let i = 0; i < 2; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.9
      });
      const m = new THREE.Mesh(barbGeo, mat);
      m.rotation.x = -Math.PI / 2;
      m.visible = false;
      api.scene.add(m);
      barbRingPool.push({ mesh: m, mat, busy: false });
    }

    // E) Skill [2] Weeping Bang: Chữ X Huyết Sắc + 12 Mảnh Vỡ Tứ Diện
    const bg = new THREE.Group();
    const xMat = new THREE.MeshBasicMaterial({ color: 0xdc2626, side: THREE.DoubleSide, transparent: true, opacity: 0.95 });
    const barGeo = new THREE.BoxGeometry(13.5, 0.35, 0.55);
    const bar1 = new THREE.Mesh(barGeo, xMat); bar1.rotation.y = Math.PI / 4; bar1.position.y = 1.3;
    const bar2 = new THREE.Mesh(barGeo, xMat); bar2.rotation.y = -Math.PI / 4; bar2.position.y = 1.3;
    const waveRing = new THREE.Mesh(
      new THREE.RingGeometry(1.8, 7.6, 8),
      new THREE.MeshBasicMaterial({ color: 0x7f1d1d, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    waveRing.rotation.x = -Math.PI / 2;
    waveRing.position.y = 0.12;
    bg.add(bar1, bar2, waveRing);

    const shardGeo = new THREE.TetrahedronGeometry(0.42);
    const shards = [];
    for (let i = 0; i < 12; i++) {
      const sm = new THREE.Mesh(
        shardGeo,
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xef4444 : 0x180506, transparent: true, opacity: 0.95 })
      );
      bg.add(sm);
      const a = (i / 12) * Math.PI * 2;
      shards.push({ mesh: sm, dx: Math.cos(a), dz: Math.sin(a), vy: 3.5 + (i % 3) * 2.2 });
    }
    bg.visible = false;
    api.scene.add(bg);
    bangBurstObj = { group: bg, xMat, waveMat: waveRing.material, waveRing, shards };

    // F) Skill [3] Whispers' Meltdown: Tế đàn bát giác + 8 Gai Huyết Trồi Lên
    const mg = new THREE.Group();
    const mRingMat = new THREE.MeshBasicMaterial({ color: 0x991b1b, side: THREE.DoubleSide, transparent: true, opacity: 0.78 });
    const mOuter = new THREE.Mesh(new THREE.RingGeometry(4.6, 5.5, 8), mRingMat);
    mOuter.rotation.x = -Math.PI / 2; mOuter.position.y = 0.08;
    const mInner = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.3, 4), mRingMat);
    mInner.rotation.x = -Math.PI / 2; mInner.position.y = 0.10;
    mg.add(mOuter, mInner);

    const mSpikes = [];
    const pillarSpikeGeo = new THREE.ConeGeometry(0.45, 4.8, 4);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = i % 2 === 0 ? 4.3 : 2.6;
      const spMat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x7f1d1d : 0x1c0607, transparent: true, opacity: 0.9 });
      const sp = new THREE.Mesh(pillarSpikeGeo, spMat);
      sp.position.set(Math.cos(a) * r, -2.5, Math.sin(a) * r);
      mg.add(sp);
      mSpikes.push(sp);
    }
    mg.visible = false;
    api.scene.add(mg);
    meltdownZoneObj = { group: mg, mOuter, mInner, mRingMat, mSpikes };

    // G) Skill [4] THE WEEPING END: 6 Cột Huyết Sấm Lục Giác + Sóng Khải Huyền 10m
    const weGroup = new THREE.Group();
    const weRingMat = new THREE.MeshBasicMaterial({ color: 0xdc2626, side: THREE.DoubleSide, transparent: true, opacity: 0.88 });
    const weRing = new THREE.Mesh(new THREE.RingGeometry(2.2, 10.0, 12), weRingMat);
    weRing.rotation.x = -Math.PI / 2; weRing.position.y = 0.15;
    weGroup.add(weRing);

    const beamGeo = new THREE.CylinderGeometry(0.55, 1.05, 22, 6, 1, true);
    const beamCoreGeo = new THREE.BoxGeometry(0.38, 22, 0.38);
    const pillars = [];
    for (let i = 0; i < 6; i++) {
      const pg = new THREE.Group();
      const bMat = new THREE.MeshBasicMaterial({ color: 0xb91c1c, transparent: true, opacity: 0.82, wireframe: true });
      const cMat = new THREE.MeshBasicMaterial({ color: 0xfef2f2, transparent: true, opacity: 0.92 });
      const outer = new THREE.Mesh(beamGeo, bMat); outer.position.y = 11;
      const core = new THREE.Mesh(beamCoreGeo, cMat); core.position.y = 11;
      pg.add(outer, core);
      weGroup.add(pg);
      pillars.push({ group: pg, bMat, cMat });
    }
    weGroup.visible = false;
    api.scene.add(weGroup);
    weepingEndObj = { group: weGroup, weRing, weRingMat, pillars };
  }

  function spawnCrescent(api, pos, yaw, rollZ, scale = 1.0, yOff = 1.9) {
    ensurePools(api);
    const slot = crescentPool.find(s => !s.busy) || crescentPool[0];
    slot.busy = true;
    slot.mat.opacity = 0.95;
    slot.mesh.position.set(pos.x + Math.sin(yaw) * 1.4, pos.y + yOff, pos.z + Math.cos(yaw) * 1.4);
    slot.mesh.rotation.set(-Math.PI / 2, 0, -yaw + Math.PI / 2);
    slot.mesh.rotateX(rollZ);
    slot.mesh.scale.setScalar(scale);
    slot.mesh.visible = true;
    activeVFX.push({ type: 'crescent', slot, yaw, age: 0, dur: 0.24 });
  }

  function spawnSpikeBurst(api, pos, scale = 1.0) {
    ensurePools(api);
    const slot = spikeClusterPool.find(s => !s.busy) || spikeClusterPool[0];
    slot.busy = true;
    slot.mat.opacity = 0.94;
    slot.darkMat.opacity = 0.94;
    slot.group.position.set(pos.x, 0, pos.z);
    slot.group.rotation.y = Math.random() * Math.PI * 2;
    slot.group.scale.set(scale, 0.1, scale);
    slot.group.visible = true;
    activeVFX.push({ type: 'spikeburst', slot, scale, age: 0, dur: 0.48 });
  }

  function addTorment(f, amt, api) {
    if (f.custom.revelation) return;
    f.meter = Math.min(100, f.meter + amt);
    if (f.meter >= 100) {
      triggerRevelation(f, api, false);
    }
  }

  function triggerRevelation(f, api, fromNet) {
    f.custom.revelation = true;
    f.custom.revTimer = 9.0;
    f.custom.revTick = 0;
    f.phase2 = true;
    f.meter = 100;
    api.AudioFX.scream();
    spawnSpikeBurst(api, f.pos, 1.45);
    api.spawnRingVFX(f.pos, 0xdc2626, 0.6, 8.0, 0.42, 0.14);
    if (!fromNet) {
      api.addToast('ANTICHRIST REVELATION (9s): +16% DMG, -15% CD & Hút Huyết!', '#ef4444');
      if (f.isLocal) api.sendCustomEvent({ type: 'WG_REVELATION' });
    }
  }

  function updateWeepingVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'crescent') {
        fx.slot.mesh.position.x += Math.sin(fx.yaw) * 7 * dt;
        fx.slot.mesh.position.z += Math.cos(fx.yaw) * 7 * dt;
        fx.slot.mesh.scale.multiplyScalar(1 + dt * 1.8);
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }

      } else if (fx.type === 'spikeburst') {
        const pop = t < 0.25 ? (t / 0.25) : (1 - (t - 0.25) / 0.75);
        fx.slot.group.scale.set(fx.scale, Math.max(0.05, pop * fx.scale), fx.scale);
        fx.slot.mat.opacity = 0.94 * (1 - t);
        fx.slot.darkMat.opacity = 0.94 * (1 - t);
        if (t >= 1) { fx.slot.group.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }

      } else if (fx.type === 'skewer') {
        const len = 1.5 + Math.sin(Math.min(1, t * 1.35) * Math.PI * 0.5) * 14.0;
        const sideSpread = fx.idx === 0 ? -0.75 : 0.75;
        const rightX = Math.cos(fx.yaw), rightZ = -Math.sin(fx.yaw);
        fx.slot.group.position.set(
          fx.att.pos.x + rightX * sideSpread,
          fx.att.pos.y + 2.45,
          fx.att.pos.z + rightZ * sideSpread
        );
        fx.slot.group.rotation.y = fx.yaw;
        fx.slot.group.scale.set(1, 1, len);
        fx.slot.shaftMat.opacity = 0.95 * (1 - Math.max(0, (t - 0.55) / 0.45));
        fx.slot.edgeMat.opacity = fx.slot.shaftMat.opacity;

        if (!fx.checkedHit && fx.age >= 0.10) {
          fx.checkedHit = true;
          if (!fx.visualOnly && fx.def && fx.def.hp > 0 && api.isHitInCone(fx.att, fx.def, 14.8, 0.72)) {
            const mult = fx.att.custom.revelation ? 1.16 : 1.0;
            api.AudioFX.heavyHit();
            api.applyHit(fx.att, fx.def, 50 * mult, { stun: 0.35, kb: 0 }, 'Tendril Skewer (Xiên Thấu!)');
            addTorment(fx.att, 12, api);
            fx.att.custom.skewerTarget = fx.def;
            fx.att.custom.skewerWindow = 2.4;
            if (fx.att.custom.revelation) {
              fx.att.hp = Math.min(fx.att.maxHp, fx.att.hp + 18);
            }
            const bSlot = barbRingPool[0];
            bSlot.busy = true;
            bSlot.mesh.visible = true;
            activeVFX.push({ type: 'barb', slot: bSlot, target: fx.def, att: fx.att, age: 0, dur: 2.4 });
            if (fx.att.isLocal) api.sendCustomEvent({ type: 'WG_SKEWER_HIT' });
          }
        }
        if (t >= 1) { fx.slot.group.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }

      } else if (fx.type === 'barb') {
        if (!fx.target || fx.target.hp <= 0 || fx.att.custom.skewerWindow <= 0) {
          fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1);
          continue;
        }
        fx.slot.mesh.position.set(fx.target.pos.x, 0.14, fx.target.pos.z);
        fx.slot.mesh.rotation.z += dt * 4.2;
        fx.slot.mat.opacity = 0.85 * (1 - t * 0.35);

      } else if (fx.type === 'bang') {
        if (!fx.exploded && fx.age >= 0.28) {
          fx.exploded = true;
          bangBurstObj.group.position.set(fx.att.pos.x, 0, fx.att.pos.z);
          bangBurstObj.group.visible = true;
          api.AudioFX.shotgun();
          api.AudioFX.stomp();
          if (!fx.visualOnly && fx.def && fx.def.hp > 0) {
            const dist = fx.att.pos.distanceTo(fx.def.pos);
            if (dist <= 7.8 + fx.def.cfg.hurtRadius) {
              const mult = fx.att.custom.revelation ? 1.16 : 1.0;
              const isCore = dist <= 3.9;
              api.applyHit(fx.att, fx.def, (isCore ? 84 : 74) * mult, {
                stun: isCore ? 0.48 : 0.30,
                kb: 11.5,
                ignoreBlock: isCore
              }, isCore ? 'WEEPING BANG (TÂM NỔ!)' : 'Weeping Bang');
              addTorment(fx.att, 15, api);
              if (fx.att.custom.revelation) fx.att.hp = Math.min(fx.att.maxHp, fx.att.hp + 26);
            }
          }
        }
        if (fx.exploded) {
          const bt = Math.min(1, (fx.age - 0.28) / (fx.dur - 0.28));
          bangBurstObj.group.rotation.y += dt * 2.2;
          bangBurstObj.waveRing.scale.setScalar(0.35 + bt * 1.1);
          bangBurstObj.waveMat.opacity = 0.88 * (1 - bt);
          bangBurstObj.xMat.opacity = 0.95 * (1 - bt);
          bangBurstObj.shards.forEach((s) => {
            const r = bt * 9.5;
            s.mesh.position.set(s.dx * r, 0.8 + s.vy * bt - 4.5 * bt * bt, s.dz * r);
            s.mesh.rotation.x += dt * 9;
            s.mesh.rotation.y += dt * 7;
            s.mesh.material.opacity = 1 - bt;
          });
        }
        if (t >= 1) { bangBurstObj.group.visible = false; activeVFX.splice(i, 1); }

      } else if (fx.type === 'meltdown') {
        const rise = t < 0.16 ? (t / 0.16) : (t > 0.84 ? (1 - t) / 0.16 : 1);
        meltdownZoneObj.mOuter.rotation.z += dt * 1.8;
        meltdownZoneObj.mInner.rotation.z -= dt * 3.1;
        meltdownZoneObj.mRingMat.opacity = 0.82 * rise;
        const pulse = Math.abs(Math.sin(fx.age * 7.5));
        meltdownZoneObj.mSpikes.forEach((sp, k) => {
          sp.position.y = -2.4 + rise * (2.6 + (k % 2) * 0.6 + pulse * 0.7);
        });

        fx.tickAcc += dt;
        if (fx.tickAcc >= 0.58 && fx.ticksDone < 4) {
          fx.tickAcc = 0;
          fx.ticksDone++;
          api.AudioFX.ink();
          if (!fx.visualOnly && fx.def && fx.def.hp > 0 && fx.center.distanceTo(fx.def.pos) <= 5.6 + fx.def.cfg.hurtRadius) {
            const mult = fx.att.custom.revelation ? 1.16 : 1.0;
            api.applyHit(fx.att, fx.def, 22 * mult, {
              slow: 1.1, slowFactor: 0.35, kb: 0
            }, `Whispers' Meltdown (${fx.ticksDone}/4)`);
            addTorment(fx.att, 5, api);
            const healAmt = fx.att.custom.revelation ? 12 : 7;
            fx.att.hp = Math.min(fx.att.maxHp, fx.att.hp + healAmt);
          }
        }
        if (t >= 1) { meltdownZoneObj.group.visible = false; activeVFX.splice(i, 1); }

      } else if (fx.type === 'weepingend') {
        weepingEndObj.group.position.set(fx.center.x, 0, fx.center.z);
        weepingEndObj.group.rotation.y += dt * 1.9;
        const cyc = (fx.age % 0.35) / 0.35;
        weepingEndObj.weRing.scale.setScalar(0.28 + cyc * 0.95);
        weepingEndObj.weRingMat.opacity = 0.88 * (1 - cyc);

        fx.waveAcc += dt;
        if (fx.waveAcc >= 0.34 && fx.waveNum < 4) {
          fx.waveAcc = 0;
          fx.waveNum++;
          api.AudioFX.stomp();
          if (fx.waveNum === 4) api.AudioFX.scream();

          weepingEndObj.pillars.forEach((p, k) => {
            const a = (k / 6) * Math.PI * 2 + fx.waveNum * 0.55;
            const rad = fx.waveNum === 4 ? 2.5 : (3.5 + (k % 2) * 3.8);
            p.group.position.set(Math.cos(a) * rad, 0, Math.sin(a) * rad);
            p.bMat.opacity = 0.85;
            p.cMat.opacity = 0.95;
          });
          spawnSpikeBurst(api, fx.center, fx.waveNum === 4 ? 1.85 : 1.1);

          if (!fx.visualOnly && fx.def && fx.def.hp > 0 && fx.center.distanceTo(fx.def.pos) <= 10.2 + fx.def.cfg.hurtRadius) {
            const mult = fx.att.custom.revelation ? 1.16 : 1.0;
            const isFinal = fx.waveNum === 4;
            const dmg = isFinal ? (fx.att.custom.revelation ? 68 : 58) : 26;
            api.applyHit(fx.att, fx.def, dmg * mult, {
              stun: isFinal ? 0.85 : 0.16,
              kb: isFinal ? 13.5 : 1.5,
              ignoreBlock: isFinal
            }, isFinal ? 'THE WEEPING END!' : `Punishment Pillar ${fx.waveNum}`);
            addTorment(fx.att, 8, api);
            if (fx.att.custom.revelation) fx.att.hp = Math.min(fx.att.maxHp, fx.att.hp + 15);
          }
        }

        weepingEndObj.pillars.forEach((p) => {
          p.bMat.opacity = Math.max(0, p.bMat.opacity - dt * 1.9);
          p.cMat.opacity = Math.max(0, p.cMat.opacity - dt * 2.1);
        });
        if (t >= 1) { weepingEndObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  /* ============================================================
     4. BUILD MODEL 3D CHUẨN ẢNH #1:
        - ĐẦU WEEPING GOD KHỔNG LỒ LƠ LỬNG (GIỮ 6 MATERIAL CHO flat_heads_2d)
        - 6 XÚC TU ĐỎ-NÂU ĐEN (5 ĐỐT CONG MƯỢT + DƯ ẢNH MỜ SAU LƯNG)
     ============================================================ */
  function buildWeepingGodRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x110505,
      headColor: 0x050304,
      torsoW: 0.5, torsoH: 0.4, torsoD: 0.3,
      legW: 0.1, legH: 2.65,
      armW: 0.1, armH: 0.1,
      headSize: 1.75,
      neckHeight: 0.35,
      faceCanvas
    });

    // Ẩn/xóa khung chân tay R6 vuông mặc định — Weeping God chỉ có Đầu + 6 Xúc tu như Ảnh #1!
    rig.legLPivot.clear();
    rig.legRPivot.clear();
    rig.armLPivot.clear();
    rig.armRPivot.clear();
    for (let i = rig.bodyPivot.children.length - 1; i >= 0; i--) {
      const ch = rig.bodyPivot.children[i];
      if (ch !== rig.headPivot) rig.bodyPivot.remove(ch);
    }

    // Dựng Đầu Khổng Lồ với mảng 6 Material chuẩn (index 4 = mặt trước)
    rig.headPivot.clear();
    rig.headPivot.position.set(0, 0.55, 0);

    const darkHeadMat = new THREE.MeshStandardMaterial({ color: 0x060405, roughness: 0.88 });
    const faceMat = new THREE.MeshBasicMaterial({ map: faceTex });
    const headMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 1.88, 1.18),
      [darkHeadMat, darkHeadMat, darkHeadMat, darkHeadMat, faceMat, darkHeadMat]
    );
    headMesh.castShadow = true;
    rig.headPivot.add(headMesh);

    // Khối viền sọ đen-đỏ phía sau đầu để nhìn 3D có chiều sâu gò má & gáy (không che mặt [4])
    const skullBackMat = new THREE.MeshStandardMaterial({ color: 0x0a0405, roughness: 0.9 });
    const browCrown = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.42, 0.85), skullBackMat);
    browCrown.position.set(0, 0.92, -0.18);
    const cheekWingL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.96, 0.86), skullBackMat);
    cheekWingL.position.set(-1.12, -0.08, -0.16);
    cheekWingL.rotation.z = 0.14;
    const cheekWingR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.96, 0.86), skullBackMat);
    cheekWingR.position.set(1.12, -0.08, -0.16);
    cheekWingR.rotation.z = -0.14;
    const chinFin = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.36, 0.85), skullBackMat);
    chinFin.position.set(0, -0.95, -0.18);
    rig.headPivot.add(browCrown, cheekWingL, cheekWingR, chinFin);

    // Hạt nhân họng đen-huyết sau cổ nơi 6 xúc tu tỏa ra
    const nexusMat = new THREE.MeshStandardMaterial({ color: 0x1c0706, roughness: 0.72 });
    const nexusCore = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.42, 0.55, 8), nexusMat);
    nexusCore.position.set(0, -0.25, -0.35);
    rig.bodyPivot.add(nexusCore);

    // Chất liệu xúc tu nâu-đỏ sẫm + lớp bóng dư ảnh mờ (đúng Ảnh #1!)
    const tendrilMats = [
      new THREE.MeshStandardMaterial({ color: 0x2c0b08, roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ color: 0x220806, roughness: 0.78 }),
      new THREE.MeshStandardMaterial({ color: 0x180504, roughness: 0.82 })
    ];
    const ghostMat = new THREE.MeshBasicMaterial({
      color: 0x3b0d0a, transparent: true, opacity: 0.28, depthWrite: false
    });

    // Hàm tạo 1 xúc tu 5 đốt khớp xoay nối tiếp nhau
    function makeTendril(sideSign, slotIdx, cfg) {
      const rootJoint = new THREE.Group();
      rootJoint.position.set(sideSign * cfg.ox, cfg.oy, cfg.oz);
      rig.bodyPivot.add(rootJoint);

      const segs = [];
      let parent = rootJoint;
      for (let s = 0; s < 5; s++) {
        const j = new THREE.Group();
        if (s > 0) j.position.set(0, -cfg.segLen, 0);
        const w = cfg.baseW * (1 - s * 0.13);
        const segMesh = new THREE.Mesh(
          new THREE.BoxGeometry(w, cfg.segLen + 0.08, w * 0.92),
          tendrilMats[Math.min(2, Math.floor(s / 2))]
        );
        segMesh.position.y = -cfg.segLen * 0.5;
        segMesh.castShadow = true;
        j.add(segMesh);

        // Lớp bóng dư ảnh lệch nhẹ phía sau như Ảnh #1
        const shadowStrip = new THREE.Mesh(
          new THREE.BoxGeometry(w * 1.45, cfg.segLen, w * 0.4),
          ghostMat
        );
        shadowStrip.position.set(sideSign * 0.06, -cfg.segLen * 0.5, -0.09);
        j.add(shadowStrip);

        parent.add(j);
        segs.push(j);
        parent = j;
      }

      return { rootJoint, segs, sideSign, slotIdx, cfg };
    }

    // Cấu hình chính xác 3 cặp xúc tu (6 xúc tu tổng cộng) theo góc vươn trong Ảnh #1:
    // L1/R1: Cặp ngoài cùng mọc từ hai bên đầu, vồng rộng rồi uốn cong vào ở đầu mút
    // L2/R2: Cặp giữa vươn chéo xuống hai bên
    // L3/R3: Cặp trong cùng rủ thẳng xuống đất (1 chân thấp 1 chân cao nhẹ như Ảnh #1)
    const tendrilConfigs = [
      { ox: 0.72, oy: 0.46, oz: -0.34, segLen: 0.96, baseW: 0.25, baseRotZ: 1.52, curveZ: -0.30, baseRotX: 0.08 },
      { ox: 0.56, oy: -0.06, oz: -0.32, segLen: 0.92, baseW: 0.24, baseRotZ: 0.88, curveZ: -0.17, baseRotX: 0.04 },
      { ox: 0.34, oy: -0.26, oz: -0.26, segLen: 0.86, baseW: 0.23, baseRotZ: 0.24, curveZ: -0.05, baseRotX: -0.04 }
    ];

    rig.tendrilsL = tendrilConfigs.map((cfg, idx) => makeTendril(-1, idx, cfg));
    rig.tendrilsR = tendrilConfigs.map((cfg, idx) => makeTendril(1, idx, cfg));
    rig.allTendrils = [...rig.tendrilsL, ...rig.tendrilsR];

    return rig;
  }

  /* ============================================================
     5. ĐĂNG KÝ NHÂN VẬT WEEPING GOD
     ============================================================ */
  registerCharacter({
    id: CHAR_ID,
    name: 'Weeping God',
    role: 'Eldritch Tendril Weaver / Torment',
    difficulty: '★★★★☆ (Khó - Khống chế & Cưỡng bức)',
    maxHp: 1180,
    speed: 12.5,
    hurtRadius: 1.22,
    m1Range: 5.4,
    m1Damages: [24, 27, 29, 42],
    m1Cooldown: 0.43,
    meterTitle: 'TORMENT > ECSTASY (100% → Revelation)',
    lore: 'Sự kiện 26/04/2021 — "The Weeping God": Một linh hồn lạc bước qua chuyến taxi định mệnh, bị những tiếng thì thầm xé nát lý trí rồi gào thét chất vấn Chúa Trời để hóa thân thành đầu quỷ khổng lồ với 6 xúc tu huyết sắc. "Hình hài này là vô hạn khoái lạc và đớn đau — nhưng khoái lạc chẳng bao giờ thắng nổi nỗi đau."',
    passives: [
      {
        name: 'Agony Over Ecstasy (Revelation 9s)',
        desc: 'Gây & nhận sát thương tích thanh Torment. Đạt 100% hóa thân Antichrist Revelation (9s): +16% DMG, -15% CD, Skill hút máu (+15~26 HP) nhưng tự rỉ 3 HP/s (không gây chết).'
      },
      {
        name: 'False Salvation (Dưới 35% HP)',
        desc: 'Lần đầu máu xuống dưới 35% HP: Torment bùng nổ ngay lập tức lên 100% và hất lùi kẻ địch áp sát (KB 9).'
      },
      {
        name: '6-Tendril Radial Anatomy',
        desc: '6 xúc tu linh hoạt giúp tầm đánh M1 đạt 5.4m; khi Đỡ đòn sẽ đan thành lồng gai quanh đầu.'
      }
    ],
    m1Desc: 'Six-Tendril Lash (4 Hit): 3 Xúc Tu Trái quất chéo → 3 Xúc Tu Phải cắt ngang → Song Xúc Tu Trên lao đâm → Cả 6 Xúc Tu giáng sập nổ gai đất (Bleed 2.5s | 24 → 27 → 29 → 42 DMG).',
    skills: [
      {
        key: '1',
        name: 'Tendril Skewer',
        cd: 7.5,
        desc: 'Phóng 2 xúc tu giáo (15m) xiên mục tiêu gây 50 DMG + Trói 0.35s và gắn Agony Barb (2.4s). Nhấn lại [1] ("Suffer With Me") để giật văng địch gây thêm 26 DMG + Slow 45%!'
      },
      {
        key: '2',
        name: 'Weeping Bang',
        cd: 9.5,
        desc: 'Khép 6 xúc tu làm kén 0.28s rồi bung nổ chữ X Huyết Sắc & 12 mảnh vỡ (7.8m), gây 74 DMG (84 DMG ở tâm nổ <3.9m + Phá đỡ!) & Stun 0.48s.'
      },
      {
        key: '3',
        name: "Whispers' Meltdown",
        cd: 11.5,
        desc: 'Cắm 2 xúc tu đáy xuống đất, ngửa đầu gào lên trời dựng tế đàn gai (5.5m, 2.4s) rút 22 × 4 = 88 DMG + Slow 35% và tự hồi 28–48 HP!'
      },
      {
        key: '4',
        name: 'THE WEEPING END',
        cd: 15,
        desc: 'Cutscene Phòng Tối (y=180) trói nạn nhân trước lời nguyền 26/04, sau đó giáng 4 đợt Cột Huyết Sấm Khải Huyền (10m) gây 136–158 DMG + Stun 0.85s!'
      }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildWeepingGodRig,
    slashColor: (att) => att.custom.revelation ? 0xf87171 : 0x991b1b,
    getDmgMult: (att) => att.custom.revelation ? 1.16 : 1.0,
    getCdMult: (att) => att.custom.revelation ? 0.85 : 1.0,
    getSpeed: (f) => f.custom.revelation ? 13.4 : 12.5,
    getMeterPercent: (f) => f.custom.revelation ? Math.round((f.custom.revTimer / 9) * 100) : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.revelation ? `REVELATION (${f.custom.revTimer.toFixed(1)}s)` : `${Math.round(f.meter)}% TORMENT`,

    canRecastSkill: (att, def, idx) => idx === 0 && (att.custom.skewerWindow || 0) > 0 && att.custom.skewerTarget && att.custom.skewerTarget.hp > 0,
    getRecastName: (idx) => idx === 0 ? 'SUFFER! (GIẬT)' : 'RECAST!',

    getM1HitOpts: (att, step) => ({
      bleed: step === 4 ? 2.5 : 0,
      stun: step === 4 ? 0.28 : 0.08,
      kb: step === 4 ? 9.5 : 2.3
    }),

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = step === 4 ? 0.42 : 0.34;
      if (step === 1) spawnCrescent(api, att.pos, att.yaw, 0.32, 1.15, 2.0);
      else if (step === 2) spawnCrescent(api, att.pos, att.yaw, -0.35, 1.2, 2.1);
      else if (step === 3) {
        spawnCrescent(api, att.pos, att.yaw, 1.35, 0.95, 2.2);
        spawnCrescent(api, att.pos, att.yaw, -1.35, 0.95, 2.2);
      } else if (step === 4) {
        const fwdPos = att.pos.clone().add(new THREE.Vector3(Math.sin(att.yaw) * 3.2, 0, Math.cos(att.yaw) * 3.2));
        spawnSpikeBurst(api, fwdPos, 1.25);
      }
    },

    onM1Hit: (att, def, step, api) => {
      addTorment(att, step === 4 ? 10 : 6, api);
    },

    castSkill: (att, def, idx, api, isRecast) => {
      ensurePools(api);
      const THREE = api.THREE;

      if (idx === 0) {
        // [1] TENDRIL SKEWER hoặc RECAST "SUFFER WITH ME!"
        if (isRecast) {
          const tgt = att.custom.skewerTarget;
          att.custom.skewerWindow = 0;
          att.custom.skewerTarget = null;
          if (!tgt || tgt.hp <= 0) return;

          att.custom.skillAnim = 'skewer_yank';
          att.custom.skillTime = 0;
          att.custom.skillDur = 0.35;
          att.animTimer = 0.35;

          const toAtt = att.pos.clone().sub(tgt.pos);
          toAtt.y = 0;
          if (toAtt.length() > 3.2) {
            toAtt.normalize();
            tgt.pos.addScaledVector(toAtt, Math.min(6.2, att.pos.distanceTo(tgt.pos) - 2.6));
          }
          const mult = att.custom.revelation ? 1.16 : 1.0;
          api.AudioFX.slash();
          spawnSpikeBurst(api, tgt.pos, 0.95);
          api.applyHit(att, tgt, 26 * mult, {
            slow: 1.8, slowFactor: 0.45, stun: 0.25, kb: 4.5
          }, 'Suffer With Me! (Giật Xé)');
          if (att.isLocal) api.sendCustomEvent({ type: 'WG_SKEWER_YANK', pos: tgt.pos.toArray() });
          return;
        }

        att.animAction = 'skewer';
        att.animTimer = 0.42;
        att.custom.skillAnim = 'skewer';
        att.custom.skillTime = 0;
        att.custom.skillDur = 0.42;
        api.AudioFX.slash();

        for (let k = 0; k < 2; k++) {
          const slot = spearBeamPool[k];
          slot.busy = true;
          slot.shaftMat.opacity = 0.95;
          slot.edgeMat.opacity = 0.95;
          slot.group.visible = true;
          activeVFX.push({
            type: 'skewer', slot, idx: k, att, def, yaw: att.yaw,
            checkedHit: k !== 0, visualOnly: false, age: 0, dur: 0.42
          });
        }

      } else if (idx === 1) {
        // [2] WEEPING BANG (Kén 0.28s → Nổ X-Slash + 12 Mảnh Vỡ)
        att.animAction = 'bang';
        att.animTimer = 0.72;
        att.custom.skillAnim = 'bang';
        att.custom.skillTime = 0;
        att.custom.skillDur = 0.72;
        api.AudioFX.ink();
        activeVFX.push({ type: 'bang', att, def, exploded: false, visualOnly: false, age: 0, dur: 0.85 });

      } else if (idx === 2) {
        // [3] WHISPERS' MELTDOWN (Cắm xúc tu tạo Tế Đàn Gai Hút Máu)
        att.animAction = 'meltdown';
        att.animTimer = 0.56;
        att.custom.skillAnim = 'meltdown';
        att.custom.skillTime = 0;
        att.custom.skillDur = 0.56;
        api.AudioFX.scream();

        const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
        const center = (def && att.pos.distanceTo(def.pos) <= 13.5)
          ? def.pos.clone()
          : att.pos.clone().addScaledVector(fwd, 5.2);
        center.y = 0;

        meltdownZoneObj.group.position.copy(center);
        meltdownZoneObj.group.visible = true;
        activeVFX.push({
          type: 'meltdown', att, def, center, tickAcc: 0.35, ticksDone: 0, visualOnly: false, age: 0, dur: 2.45
        });
        if (att.isLocal) api.sendCustomEvent({ type: 'WG_MELTDOWN', pos: center.toArray() });

      } else if (idx === 3) {
        // [4] THE WEEPING END (Cutscene Phòng Tối y=180 → 4 Đợt Huyết Sấm Khải Huyền)
        launchWeepingEndCutscene(att, def, api, false);
        if (att.isLocal) api.sendCustomEvent({ type: 'WG_ULT_CUTSCENE' });
      }
    },

    onTakeDamage: (def, att, dmg, api) => {
      addTorment(def, Math.max(2, Math.round(dmg / 12)), api);
      // Passive 2: False Salvation (lần đầu xuống <= 35% HP)
      if (def.hp > 0 && !def.custom.salvationUsed && def.hp <= def.maxHp * 0.35) {
        def.custom.salvationUsed = true;
        triggerRevelation(def, api, false);
        if (att && att.hp > 0 && def.pos.distanceTo(att.pos) <= 6.5) {
          const push = att.pos.clone().sub(def.pos); push.y = 0;
          if (push.lengthSq() > 0.01) push.normalize();
          att.vel.x += push.x * 11;
          att.vel.z += push.z * 11;
        }
        api.addToast('FALSE SALVATION! Đau Đớn Bùng Nổ!', '#fca5a5');
        if (def.isLocal) api.sendCustomEvent({ type: 'WG_FALSE_SALVATION' });
      }
    },

    onNetEvent: (f, other, payload, api) => {
      ensurePools(api);
      if (!payload) return;
      if (payload.type === 'WG_REVELATION') {
        triggerRevelation(f, api, true);
      } else if (payload.type === 'WG_FALSE_SALVATION') {
        f.custom.salvationUsed = true;
        triggerRevelation(f, api, true);
      } else if (payload.type === 'WG_SKEWER_HIT' && other) {
        const bSlot = barbRingPool[0];
        bSlot.busy = true; bSlot.mesh.visible = true;
        activeVFX.push({ type: 'barb', slot: bSlot, target: other, att: f, age: 0, dur: 2.4 });
      } else if (payload.type === 'WG_SKEWER_YANK' && payload.pos && other) {
        other.pos.set(payload.pos[0], 0, payload.pos[2]);
        spawnSpikeBurst(api, other.pos, 0.95);
      } else if (payload.type === 'WG_MELTDOWN' && payload.pos) {
        const c = new api.THREE.Vector3(payload.pos[0], 0, payload.pos[2]);
        meltdownZoneObj.group.position.copy(c);
        meltdownZoneObj.group.visible = true;
        activeVFX.push({ type: 'meltdown', att: f, def: other, center: c, tickAcc: 0.35, ticksDone: 0, visualOnly: true, age: 0, dur: 2.45 });
      } else if (payload.type === 'WG_ULT_CUTSCENE') {
        launchWeepingEndCutscene(f, other, api, true);
      }
    },

    /* ============================================================
       6. ANIMATION CONTROLLER CỰC KỲ CẦU KỲ (30 KHỚP XÚC TU + ĐẦU)
       ============================================================ */
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateWeepingVFX(dt, api);
      }

      // Đồng bộ Custom Combat UI nếu là người chơi nội bộ
      if (f.isLocal) {
        syncWeepingCombatUI(true, !!f.custom.revelation);
      }

      f.custom.skewerWindow = Math.max(0, (f.custom.skewerWindow || 0) - dt);

      // Xử lý Revelation 9s (tăng sức mạnh + tự rỉ 3 HP/s không gây tử vong)
      if (f.custom.revelation) {
        f.custom.revTimer -= dt;
        f.custom.revTick = (f.custom.revTick || 0) + dt;
        if (f.custom.revTick >= 1.0) {
          f.custom.revTick = 0;
          if (f.hp > 1) f.hp = Math.max(1, f.hp - 3);
        }
        f.meter = Math.max(0, (f.custom.revTimer / 9) * 100);
        if (f.custom.revTimer <= 0) {
          f.custom.revelation = false;
          f.phase2 = false;
          f.meter = 0;
          if (f.isLocal) api.addToast('Antichrist Revelation tạm lắng xuống...', '#a1a1aa');
        }
      }

      const rig = f.rig;
      const baseH = rig.legH || 2.65;
      const hoverBob = Math.sin(timeNow * 2.2) * 0.14;
      rig.bodyPivot.position.y = baseH + hoverBob;
      rig.bodyPivot.rotation.set(0, 0, 0);
      rig.headPivot.rotation.set(0, 0, 0);

      // Đưa 6 xúc tu về dáng cong radial Ảnh #1 trước khi pha hoạt ảnh
      for (const td of rig.allTendrils) {
        td.rootJoint.rotation.set(td.cfg.baseRotX, 0, td.sideSign * td.cfg.baseRotZ);
        for (let s = 0; s < 5; s++) {
          td.segs[s].rotation.set(0, 0, td.sideSign * td.cfg.curveZ);
        }
      }

      // A) Khi bị Khống chế / Grab
      if (f.grabbedTimer > 0 || f.stunTimer > 0) {
        rig.headPivot.rotation.set(-0.22, Math.sin(timeNow * 38) * 0.25, Math.sin(timeNow * 22) * 0.12);
        for (const td of rig.allTendrils) {
          td.rootJoint.rotation.x = 0.25;
          for (let s = 0; s < 5; s++) {
            td.segs[s].rotation.x = Math.sin(timeNow * 16 + s + td.slotIdx) * 0.22;
          }
        }
        return;
      }

      // B) Khi Đỡ đòn: 6 Xúc Tu Đan Thành Lồng Gai Quanh Đầu!
      if (f.blocking) {
        rig.headPivot.rotation.x = 0.28;
        for (const td of rig.allTendrils) {
          td.rootJoint.rotation.set(-1.35, td.sideSign * 0.35, td.sideSign * (0.28 + td.slotIdx * 0.18));
          for (let s = 0; s < 5; s++) {
            td.segs[s].rotation.set(-0.28, 0, td.sideSign * -0.18);
          }
        }
        return;
      }

      // C) CHUỖI M1 4-HIT ĐA PHA (Wind-up -> Snap -> Follow-through)
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const step = f.custom.m1Step;

        if (step === 1) {
          // Hit 1: 3 Xúc Tu Trái cuộn ra sau rồi quất roi ngang sang phải
          const whip = p < 0.28 ? -(p / 0.28) : Math.sin(((p - 0.28) / 0.72) * Math.PI);
          rig.bodyPivot.rotation.y = 0.68 * whip;
          rig.headPivot.rotation.z = -0.18 * whip;
          rig.tendrilsL.forEach((td, idx) => {
            td.rootJoint.rotation.set(-1.45 * whip, 0.85 * whip, -1.25 + idx * 0.25);
            td.segs.forEach((sg, s) => {
              sg.rotation.set(0.26 * Math.sin(p * Math.PI * 2 - s * 0.45), 0, -0.05);
            });
          });
        } else if (step === 2) {
          // Hit 2: 3 Xúc Tu Phải chém cắt chéo từ trên-phải xuống trái
          const whip = p < 0.25 ? -(p / 0.25) : Math.sin(((p - 0.25) / 0.75) * Math.PI);
          rig.bodyPivot.rotation.y = -0.72 * whip;
          rig.headPivot.rotation.z = 0.20 * whip;
          rig.tendrilsR.forEach((td, idx) => {
            td.rootJoint.rotation.set(-1.55 * whip, -0.90 * whip, 1.30 - idx * 0.25);
            td.segs.forEach((sg, s) => {
              sg.rotation.set(0.24 * Math.sin(p * Math.PI * 2 - s * 0.45), 0, 0.05);
            });
          });
        } else if (step === 3) {
          // Hit 3: Song Xúc Tu Trên (L1, R1) lao đâm thẳng về trước + Đầu vồ cắn!
          const lunge = Math.sin(p * Math.PI);
          rig.bodyPivot.position.y = baseH + 0.25 * lunge;
          rig.headPivot.rotation.x = 0.38 * lunge;
          rig.headPivot.scale.setScalar(1 + 0.14 * lunge);
          [rig.tendrilsL[0], rig.tendrilsR[0]].forEach((td) => {
            td.rootJoint.rotation.set(-1.68 * lunge, td.sideSign * -0.45 * lunge, td.sideSign * 0.35);
            td.segs.forEach((sg) => sg.rotation.set(0, 0, td.sideSign * -0.04));
          });
          return;
        } else if (step === 4) {
          // Hit 4: Nhô cao rồi giáng cả 6 xúc tu xuống đất làm nổ gai
          if (p < 0.42) {
            const up = p / 0.42;
            rig.bodyPivot.position.y = baseH + 1.25 * up;
            rig.headPivot.rotation.x = -0.48 * up;
            for (const td of rig.allTendrils) {
              td.rootJoint.rotation.set(-0.6 * up, 0, td.sideSign * (2.25 - td.slotIdx * 0.25));
              td.segs.forEach((sg) => sg.rotation.z = td.sideSign * -0.15);
            }
          } else {
            const dn = Math.min(1, (p - 0.42) / 0.35);
            rig.bodyPivot.position.y = baseH + 1.25 * (1 - dn) - 0.35 * dn;
            rig.bodyPivot.rotation.x = 0.32 * dn;
            rig.headPivot.rotation.x = 0.35 * dn;
            for (const td of rig.allTendrils) {
              td.rootJoint.rotation.set(-1.35 * dn, 0, td.sideSign * (0.45 + td.slotIdx * 0.18));
              td.segs.forEach((sg) => sg.rotation.set(0.18 * dn, 0, td.sideSign * -0.08));
            }
          }
        }
        rig.headPivot.scale.setScalar(1);
        return;
      }
      rig.headPivot.scale.setScalar(1);

      // D) ANIMATION CÁC SKILL
      if (f.custom.skillAnim && f.custom.skillTime < f.custom.skillDur) {
        f.custom.skillTime += dt;
        const p = Math.min(1, f.custom.skillTime / f.custom.skillDur);
        const sa = f.custom.skillAnim;

        if (sa === 'skewer') {
          const thrust = Math.sin(p * Math.PI);
          rig.bodyPivot.rotation.x = 0.28 * thrust;
          [rig.tendrilsL[1], rig.tendrilsR[1]].forEach((td) => {
            td.rootJoint.rotation.set(-1.62, td.sideSign * -0.18, td.sideSign * 0.22);
            td.segs.forEach((sg) => sg.rotation.set(0, 0, 0));
          });
          return;
        }
        if (sa === 'skewer_yank') {
          const yank = Math.sin(p * Math.PI);
          rig.bodyPivot.rotation.y = yank * 0.85;
          [rig.tendrilsL[1], rig.tendrilsR[1]].forEach((td) => {
            td.rootJoint.rotation.set(-0.9, td.sideSign * 1.15 * yank, td.sideSign * 1.45);
          });
          return;
        }
        if (sa === 'bang') {
          if (p < 0.39) {
            // Đóng kén 6 xúc tu trước mặt
            const fold = p / 0.39;
            rig.headPivot.rotation.z = Math.sin(timeNow * 55) * 0.16;
            for (const td of rig.allTendrils) {
              td.rootJoint.rotation.set(-1.45 * fold, 0, td.sideSign * 0.22);
              td.segs.forEach((sg) => sg.rotation.set(-0.24 * fold, 0, td.sideSign * -0.2));
            }
          } else {
            // Bung nổ tung 6 xúc tu ra ngoài
            const boom = Math.sin(((p - 0.39) / 0.61) * Math.PI);
            rig.headPivot.rotation.x = -0.58 * boom;
            rig.bodyPivot.position.y = baseH + 0.75 * boom;
            for (const td of rig.allTendrils) {
              td.rootJoint.rotation.set(0.55 * boom, 0, td.sideSign * (1.85 + td.slotIdx * 0.2));
              td.segs.forEach((sg) => sg.rotation.set(0, 0, td.sideSign * 0.12));
            }
          }
          return;
        }
        if (sa === 'meltdown') {
          // Cắm 2 xúc tu dưới xuống đất, ngửa đầu rung dữ dội gào thét
          rig.headPivot.rotation.set(-0.72, Math.sin(timeNow * 48) * 0.26, Math.cos(timeNow * 38) * 0.14);
          [rig.tendrilsL[2], rig.tendrilsR[2]].forEach((td) => {
            td.rootJoint.rotation.set(0.15, 0, td.sideSign * 0.28);
            td.segs.forEach((sg) => sg.rotation.set(0, 0, td.sideSign * -0.02));
          });
          [rig.tendrilsL[0], rig.tendrilsR[0], rig.tendrilsL[1], rig.tendrilsR[1]].forEach((td) => {
            td.rootJoint.rotation.set(-0.4, 0, td.sideSign * (2.05 + Math.sin(timeNow * 18 + td.slotIdx) * 0.3));
          });
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // E) DÁNG BAY LƠ LỬNG / DI CHUYỂN: 6 XÚC TU UỐN LƯỢN NHƯ QUÁI VẬT KHẢI HUYỀN
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      const spd = isMoving ? 6.8 : 2.3;
      const amp = isMoving ? 0.22 : 0.13;

      if (isMoving) {
        rig.bodyPivot.rotation.x = 0.20;
        rig.headPivot.rotation.x = -0.14;
      } else {
        // Thỉnh thoảng giật nghiêng đầu rợn người khi đứng yên
        const twitch = Math.sin(timeNow * 1.7) > 0.94 ? Math.sin(timeNow * 42) * 0.16 : 0;
        rig.headPivot.rotation.z = Math.sin(timeNow * 1.2) * 0.07 + twitch;
      }

      for (const td of rig.allTendrils) {
        const phase = td.slotIdx * 1.15 + (td.sideSign > 0 ? 1.4 : 0);
        td.rootJoint.rotation.x = td.cfg.baseRotX + (isMoving ? 0.26 : 0) + Math.sin(timeNow * spd + phase) * amp;
        td.rootJoint.rotation.z = td.sideSign * (td.cfg.baseRotZ + Math.cos(timeNow * (spd * 0.8) + phase) * (amp * 0.7));
        for (let s = 0; s < 5; s++) {
          const wave = Math.sin(timeNow * spd - s * 0.65 + phase) * (amp * 0.9);
          td.segs[s].rotation.x = wave;
          td.segs[s].rotation.z = td.sideSign * (td.cfg.curveZ + wave * 0.35);
        }
      }
    },

    updateAI: (bot, target, dist) => {
      // Ưu tiên giật ngay nếu Skill 1 đã xiên trúng địch!
      if (bot.cfg.canRecastSkill?.(bot, target, 0)) {
        trySkill(bot, target, 0);
        bot.aiCooldown = 0.65;
        return true;
      }
      if (dist < 9.5 && bot.cds[3] <= 0 && Math.random() < 0.45) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.6; return true; // THE WEEPING END
      }
      if (dist < 7.2 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.1; return true; // Weeping Bang
      }
      if (dist < 11.5 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true; // Whispers' Meltdown
      }
      if (dist >= 4.2 && dist < 14.5 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Tendril Skewer
      }
      return false;
    }
  });

  /* ============================================================
     7. CUTSCENE PHÒNG TỐI (y = 180) + CƠN MƯA HUYẾT SẤM THE WEEPING END
     ============================================================ */
  function launchWeepingEndCutscene(att, def, api, visualOnly) {
    ensurePools(api);
    const savedAttPos = att.pos.clone();
    const savedAttYaw = att.yaw;
    const savedDefPos = def ? def.pos.clone() : null;
    const savedDefYaw = def ? def.yaw : 0;

    api.startCutscene(
      2.65,
      () => {
        api.AudioFX.cutscene?.();
        api.AudioFX.scream();
        if (api.cutsceneObj.slashFlash) api.cutsceneObj.slashFlash.material.opacity = 0;

        // Đặt nạn nhân ngồi/bị trói trên ghế phòng tối (0, 180, 0), Weeping God sừng sững phía sau!
        if (def) {
          def.rig.root.position.set(0, api.cutsceneObj.baseY + 0.35, 0.25);
          def.rig.root.rotation.set(0, 0, 0);
        }
        att.rig.root.position.set(0, api.cutsceneObj.baseY + 0.9, -2.7);
        att.rig.root.rotation.set(0, 0, 0);
        att.rig.root.scale.setScalar(1.42);
      },
      (t, dt, subEl) => {
        const by = api.cutsceneObj.baseY;
        if (t < 1.15) {
          subEl.textContent = '"THIS FORM IS INFINITE PAIN. INFINITE TORMENT..."';
          api.camera.position.set(Math.sin(t * 1.4) * 3.8, by + 2.4, 5.4 - t * 0.9);
          api.camera.lookAt(0, by + 2.6, -0.8);
          att.rig.headPivot.rotation.set(-0.2, Math.sin(t * 18) * 0.14, Math.cos(t * 12) * 0.1);
          att.rig.allTendrils.forEach((td, i) => {
            td.rootJoint.rotation.set(-1.1, td.sideSign * -0.35, td.sideSign * (1.2 + Math.sin(t * 9 + i) * 0.4));
          });
        } else if (t < 2.15) {
          subEl.textContent = '"...FOR TO KNOW GOD, ONE MUST KNOW THE ANTICHRIST WITHIN HIMSELF."';
          api.camera.position.set(-1.6, by + 2.8, 3.3);
          api.camera.lookAt(0, by + 3.4, -2.2);
          att.rig.headPivot.rotation.set(-0.55, Math.sin(t * 42) * 0.22, 0);
          att.rig.allTendrils.forEach((td) => {
            td.rootJoint.rotation.set(-1.6, 0, td.sideSign * 1.85);
          });
        } else {
          subEl.textContent = 'APRIL 26TH, 2021 — THE "WEEPING GOD" INCIDENT';
          if (api.cutsceneObj.slashFlash) {
            api.cutsceneObj.slashFlash.material.color.setHex(0xdc2626);
            api.cutsceneObj.slashFlash.material.opacity = Math.sin(((t - 2.15) / 0.5) * Math.PI);
            api.cutsceneObj.slashFlash.scale.setScalar(1.6 + (t - 2.15) * 3.2);
          }
          api.camera.position.set(0.3, by + 3.1, 4.4);
          api.camera.lookAt(0, by + 2.2, 0);
        }
      },
      () => {
        if (api.cutsceneObj.slashFlash) api.cutsceneObj.slashFlash.material.opacity = 0;
        att.rig.root.scale.setScalar(1);
        att.rig.root.position.copy(savedAttPos);
        att.rig.root.rotation.y = savedAttYaw;
        if (def && savedDefPos) {
          def.rig.root.position.copy(savedDefPos);
          def.rig.root.rotation.y = savedDefYaw;
        }

        // Trở lại đấu trường: phóng 4 Đợt Huyết Sấm Khải Huyền quanh Weeping God!
        const center = (def && savedAttPos.distanceTo(def.pos) <= 13)
          ? def.pos.clone()
          : savedAttPos.clone();
        center.y = 0;

        weepingEndObj.group.position.copy(center);
        weepingEndObj.group.visible = true;
        activeVFX.push({
          type: 'weepingend',
          att, def, center,
          waveAcc: 0.25, waveNum: 0,
          visualOnly: !!visualOnly,
          age: 0, dur: 1.55
        });
      }
    );
  }
})();