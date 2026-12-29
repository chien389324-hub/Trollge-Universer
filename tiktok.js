/* ============================================================
   THE "TIKTOK" / TICK-TOCK INCIDENT — STICK TITAN & TIME REWIND (ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="tiktok.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm ảnh 2 tên "tiktok_face.png"
    vào cùng thư mục để tự động cắt nền và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT TỐI NỬA PHẢI, RĂNG CƯỜI LẠNH LẼO (CHUẨN ẢNH #2)
  function createTikTokFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#040406';
    ctx.fillRect(0, 0, 512, 512);

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(256, 256, 208, 200, 0, 0, Math.PI * 2);
    ctx.clip();

    // Nửa trái xám trắng lạnh, nửa phải chìm vào bóng đen (Ảnh #2)
    const fg = ctx.createLinearGradient(60, 120, 420, 380);
    fg.addColorStop(0, '#d4d4d8');
    fg.addColorStop(0.45, '#71717a');
    fg.addColorStop(0.68, '#09090b');
    fg.addColorStop(1, '#020203');
    ctx.fillStyle = fg;
    ctx.fillRect(0, 0, 512, 512);

    // Đường nhăn trán & mũi
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(110, 130); ctx.quadraticCurveTo(185, 112, 235, 145);
    ctx.moveTo(245, 165); ctx.quadraticCurveTo(215, 220, 195, 235);
    ctx.quadraticCurveTo(235, 250, 265, 238);
    ctx.stroke();

    // Hốc mắt trái tối & đốm mắt phải trắng mờ trong bóng tối (Ảnh #2)
    ctx.fillStyle = '#050507';
    ctx.beginPath(); ctx.ellipse(174, 175, 44, 24, -0.08, 0, Math.PI * 2); ctx.fill();

    const eg = ctx.createRadialGradient(328, 175, 3, 328, 175, 36);
    eg.addColorStop(0, 'rgba(244, 244, 245, 0.95)');
    eg.addColorStop(0.45, 'rgba(161, 161, 170, 0.45)');
    eg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = eg;
    ctx.beginPath(); ctx.arc(328, 175, 36, 0, Math.PI * 2); ctx.fill();

    // Miệng cười đen rộng với răng xám
    ctx.fillStyle = '#040406';
    ctx.beginPath();
    ctx.moveTo(95, 275);
    ctx.quadraticCurveTo(250, 338, 405, 265);
    ctx.quadraticCurveTo(378, 412, 245, 416);
    ctx.quadraticCurveTo(112, 402, 95, 275);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#9ca3af';
    for (let i = 0; i < 8; i++) {
      const tx = 130 + i * 32;
      const my = 335 + Math.sin((i / 7) * Math.PI) * 18;
      ctx.fillRect(tx, my - 26, 20, 20);
      ctx.fillRect(tx, my + 4, 20, 20);
    }
    ctx.restore();

    return c;
  }

  // Texture Màn Hình Feed TikTok (Cyan + Hồng Neon cho Skill [2] Doomscroll)
  function createFeedPanelTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#06070c';
    ctx.fillRect(0, 0, 128, 256);
    ctx.strokeStyle = '#06b6d4'; ctx.lineWidth = 6; ctx.strokeRect(4, 4, 120, 248);
    ctx.strokeStyle = '#fe2c55'; ctx.lineWidth = 3; ctx.strokeRect(9, 9, 110, 238);
    // Nút Play ở giữa & thanh giả lập video feed
    ctx.fillStyle = '#06b6d4';
    ctx.beginPath(); ctx.moveTo(46, 95); ctx.lineTo(88, 122); ctx.lineTo(46, 149); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fe2c55';
    ctx.beginPath(); ctx.moveTo(50, 99); ctx.lineTo(92, 126); ctx.lineTo(50, 153); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e4e4e7';
    ctx.fillRect(16, 195, 76, 8);
    ctx.fillRect(16, 212, 52, 8);
    return new THREE.CanvasTexture(c);
  }

  const faceCanvas = createTikTokFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  const feedPanelTex = createFeedPanelTex();

  (function tryLoadRealFace() {
    if (location.protocol === 'file:') return;
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const tmp = document.createElement('canvas'); tmp.width = 512; tmp.height = 512;
        const tctx = tmp.getContext('2d'); tctx.drawImage(img, 0, 0, 512, 512);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-tiktok img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'tiktok_face.png';
  })();

  // 2. OBJECT POOLS CHO ROI QUE, QUẢ LẮC, MÀN HÌNH FEED, MỎ NEO TUA NGƯỢC & ĐỒNG HỒ 12H (ZERO-LAG)
  let poolReady = false;
  const whipPool = [];
  const sparkPool = [];
  const scrollPool = [];
  const activeVFX = [];
  let pendulumObj = null;
  let rewindObj = null;
  let clockDoomObj = null;
  let lastVfxTime = -1;

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 4 Dải Quất Roi Que (Xanh Cyan + Hồng Neon)
    const wGeo = new THREE.BoxGeometry(5.5, 0.12, 0.22);
    for (let i = 0; i < 4; i++) {
      const wg = new THREE.Group();
      const matC = new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0 });
      const matP = new THREE.MeshBasicMaterial({ color: 0xfe2c55, transparent: true, opacity: 0 });
      const l1 = new THREE.Mesh(wGeo, matC);
      const l2 = new THREE.Mesh(wGeo, matP); l2.position.set(0, 0.16, 0.16);
      wg.add(l1, l2);
      wg.visible = false;
      api.scene.add(wg);
      whipPool.push({ group: wg, matC, matP, busy: false });
    }

    // B) Pool 14 Tia Đồng Hồ Cyan/Hồng
    const spGeo = new THREE.OctahedronGeometry(0.16, 0);
    for (let i = 0; i < 14; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x06b6d4 : 0xfe2c55, transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(spGeo, mat);
      m.visible = false;
      api.scene.add(m);
      sparkPool.push({ mesh: m, mat, busy: false });
    }

    // C) [1] Pendulum Sweep: Quả Lắc Đồng Hồ Khổng Lồ quét vòng cung
    const pg = new THREE.Group();
    const pPivot = new THREE.Group();
    pPivot.position.y = 5.5;
    const pRod = new THREE.Mesh(new THREE.BoxGeometry(0.14, 5.2, 0.14), new THREE.MeshBasicMaterial({ color: 0x06b6d4 }));
    pRod.position.y = -2.6;
    const pHead = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), new THREE.MeshBasicMaterial({ color: 0xfe2c55 }));
    pHead.scale.set(1.2, 1.2, 0.25);
    pHead.position.y = -5.2;
    pPivot.add(pRod, pHead);
    pg.add(pPivot);
    pg.visible = false;
    api.scene.add(pg);
    pendulumObj = { group: pg, pivot: pPivot };

    // D) [2] Doomscroll: 3 Màn Hình Feed Dọc phát sáng lướt tới
    const fGeo = new THREE.BoxGeometry(2.6, 4.6, 0.14);
    const fMat = new THREE.MeshBasicMaterial({ map: feedPanelTex });
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(fGeo, fMat);
      m.visible = false;
      api.scene.add(m);
      scrollPool.push({ mesh: m });
    }

    // E) [3] Viral Rewind: Mỏ Neo Đồng Hồ + Sợi Dây Kết Nối Nạn Nhân
    const rwGroup = new THREE.Group();
    const ancMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4, side: THREE.DoubleSide });
    const ancRing = new THREE.Mesh(new THREE.RingGeometry(1.3, 1.9, 12), ancMat);
    ancRing.rotation.x = -Math.PI / 2; ancRing.position.y = 0.08;
    const ancCenter = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), new THREE.MeshBasicMaterial({ color: 0xfe2c55 }));
    ancCenter.position.y = 1.4;
    const tether = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 1), new THREE.MeshBasicMaterial({ color: 0xfe2c55 }));
    rwGroup.add(ancRing, ancCenter, tether);
    rwGroup.visible = false;
    api.scene.add(rwGroup);
    rewindObj = { group: rwGroup, ring: ancRing, center: ancCenter, tether };

    // F) [4] DOOMSDAY CHIME (12:00): Mặt Đồng Hồ 8.5m + Kim Giờ/Phút + 12 Cột Sáng!
    const cdGroup = new THREE.Group();
    const faceRimMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
    const faceRim = new THREE.Mesh(new THREE.RingGeometry(7.2, 8.5, 12), faceRimMat);
    faceRim.rotation.x = -Math.PI / 2; faceRim.position.y = 0.10;
    const handMat = new THREE.MeshBasicMaterial({ color: 0xfe2c55, side: THREE.DoubleSide });
    const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.25, 5.5), handMat);
    hourHand.geometry.translate(0, 0, 2.75); hourHand.position.y = 0.25;
    const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.25, 7.8), new THREE.MeshBasicMaterial({ color: 0x06b6d4 }));
    minHand.geometry.translate(0, 0, 3.9); minHand.position.y = 0.30;

    const chimePillars = [];
    const cPillarGeo = new THREE.CylinderGeometry(0.28, 0.42, 16, 6);
    cPillarGeo.translate(0, 8, 0);
    const cPillarMat = new THREE.MeshBasicMaterial({
      color: 0xfe2c55, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
    });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const pm = new THREE.Mesh(cPillarGeo, cPillarMat);
      pm.position.set(Math.cos(a) * 7.8, 0, Math.sin(a) * 7.8);
      pm.visible = false;
      cdGroup.add(pm);
      chimePillars.push(pm);
    }
    cdGroup.add(faceRim, hourHand, minHand);
    cdGroup.visible = false;
    api.scene.add(cdGroup);
    clockDoomObj = { group: cdGroup, hourHand, minHand, faceRimMat, chimePillars, cPillarMat };
  }

  function spawnWhipLine(api, pos, yaw, tiltZ) {
    ensurePools(api);
    const slot = whipPool.find(s => !s.busy) || whipPool[0];
    slot.busy = true;
    slot.matC.opacity = 0.92; slot.matP.opacity = 0.92;
    slot.group.position.set(pos.x + Math.sin(yaw) * 2.5, pos.y + 2.6, pos.z + Math.cos(yaw) * 2.5);
    slot.group.rotation.set(0, yaw, tiltZ);
    slot.group.visible = true;
    activeVFX.push({ type: 'whip', slot, age: 0, dur: 0.24 });
  }

  function spawnClockSparks(api, pos, count = 6) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const sp = sparkPool.find(s => !s.busy);
      if (!sp) break;
      sp.busy = true; sp.mat.opacity = 0.95;
      const a = Math.random() * Math.PI * 2;
      sp.mesh.position.set(pos.x, pos.y + 2.0, pos.z);
      sp.mesh.visible = true;
      activeVFX.push({
        type: 'spark', slot: sp,
        vx: Math.cos(a) * (10 + Math.random() * 8),
        vy: 3 + Math.random() * 5,
        vz: Math.sin(a) * (10 + Math.random() * 8),
        age: 0, dur: 0.32
      });
    }
  }

  function advanceClock(f, hours, api) {
    if (f.custom.midnight) return;
    f.custom.clockHour = Math.min(12, (f.custom.clockHour || 0) + hours);
    f.meter = (f.custom.clockHour / 12) * 100;
    if (f.custom.clockHour >= 12) {
      f.custom.midnight = true;
      f.custom.midTimer = 8.0;
      f.phase2 = true;
      f.rig.root.scale.setScalar(1.12);
      api.AudioFX.phone();
      api.AudioFX.stomp();
      api.spawnRingVFX(f.pos, 0xfe2c55, 0.6, 8.5, 0.45);
      api.addToast('12:00 MIDNIGHT DOOM (8s)! +16% DMG & -18% CD!', '#06b6d4');
      if (f.isLocal) api.sendCustomEvent({ type: 'TT_MIDNIGHT' });
    }
  }

  function updateTikTokVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      if (fx.age < 0) continue;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'whip') {
        fx.slot.matC.opacity = 0.92 * (1 - t);
        fx.slot.matP.opacity = 0.92 * (1 - t);
        if (t >= 1) { fx.slot.group.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'spark') {
        fx.slot.mesh.position.x += fx.vx * dt;
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.position.z += fx.vz * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'pendulum') {
        pendulumObj.group.position.copy(fx.att.pos);
        pendulumObj.group.rotation.y = fx.yaw;
        pendulumObj.pivot.rotation.z = -1.2 + t * 2.4;
        if (t >= 1) { pendulumObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'scroll') {
        const s = scrollPool[fx.slotIdx];
        if (!s.mesh.visible) s.mesh.visible = true;
        s.mesh.position.x += fx.vx * dt;
        s.mesh.position.z += fx.vz * dt;
        s.mesh.position.y = Math.min(2.3, -2.0 + t * 8.5);
        if (!fx.hit && !fx.visualOnly && fx.def && s.mesh.position.distanceTo(fx.def.pos.clone().setY(2.2)) <= 2.4 + fx.def.cfg.hurtRadius) {
          fx.hit = true;
          const mult = fx.att.custom.midnight ? 1.16 : 1.0;
          api.AudioFX.heavyHit();
          api.applyHit(fx.att, fx.def, 24 * mult, { slow: 2.2, slowFactor: 0.40, kb: 2 }, 'Doomscroll Feed');
          fx.def.vel.y = 4.5;
          advanceClock(fx.att, 1, api);
        }
        if (t >= 1 || fx.hit) { s.mesh.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'rewind') {
        rewindObj.ring.rotation.z += dt * 4;
        rewindObj.center.rotation.y += dt * 6;
        if (fx.def && fx.def.hp > 0) {
          const mid = fx.anchor.clone().add(fx.def.pos).multiplyScalar(0.5);
          const dist = fx.anchor.distanceTo(fx.def.pos);
          rewindObj.tether.position.set(mid.x - fx.anchor.x, 1.4, mid.z - fx.anchor.z);
          rewindObj.tether.lookAt(fx.def.pos.x, 1.4, fx.def.pos.z);
          rewindObj.tether.scale.set(1, 1, Math.max(0.2, dist));
        }
        // Khi hết 2.2s -> TUA NGƯỢC giật nạn nhân về lại điểm Mỏ Neo!
        if (!fx.rewound && t >= 0.92) {
          fx.rewound = true;
          if (!fx.visualOnly && fx.def && fx.def.hp > 0) {
            fx.def.pos.x = fx.anchor.x;
            fx.def.pos.z = fx.anchor.z;
            const mult = fx.att.custom.midnight ? 1.16 : 1.0;
            api.AudioFX.phone();
            api.AudioFX.heavyHit();
            spawnClockSparks(api, fx.anchor, 10);
            api.applyHit(fx.att, fx.def, 45 * mult, { stun: 0.6, kb: 0 }, 'VIRAL REWIND SNAP!');
            advanceClock(fx.att, 2, api);
            if (fx.att.isLocal) api.sendCustomEvent({ type: 'TT_REWIND_SNAP', pos: fx.anchor.toArray() });
          }
        }
        if (t >= 1) { rewindObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'doomsday') {
        clockDoomObj.group.position.set(fx.att.pos.x, 0, fx.att.pos.z);
        if (t < 0.55) {
          const p = t / 0.55;
          clockDoomObj.hourHand.rotation.y = p * Math.PI;
          clockDoomObj.minHand.rotation.y = p * Math.PI * 3;
          clockDoomObj.chimePillars.forEach(pm => { pm.visible = false; });
        } else {
          const bt = (t - 0.55) / 0.45;
          if (!fx.chimed) {
            fx.chimed = true;
            api.AudioFX.stomp();
            api.AudioFX.shotgun();
            clockDoomObj.chimePillars.forEach(pm => { pm.visible = true; });
            spawnClockSparks(api, fx.att.pos, 14);
            if (!fx.visualOnly && fx.def && fx.att.pos.distanceTo(fx.def.pos) <= 8.8) {
              const dmg = fx.att.custom.midnight ? 136 : 118;
              api.applyHit(fx.att, fx.def, dmg, {
                stun: 0.8, kb: 13, ignoreBlock: !!fx.att.custom.midnight
              }, '12:00 DOOMSDAY CHIME!');
            }
          }
          clockDoomObj.cPillarMat.opacity = 0.92 * (1 - bt);
          clockDoomObj.faceRimMat.opacity = 0.85 * (1 - bt);
        }
        if (t >= 1) { clockDoomObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D NGƯỜI QUE SIÊU MẢNH CAO VÚT & TAY CHÂN UỐN LƯỢN (ẢNH #1)
  function buildTikTokRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x040406,
      headColor: 0x040406,
      torsoW: 0.22, torsoH: 1.78, torsoD: 0.22,
      legW: 0.16, legH: 2.75,
      armW: 0.15, armH: 1.48,
      headSize: 0.88,
      neckHeight: 0.52,
      faceCanvas
    });

    const stickMat = new THREE.MeshBasicMaterial({ color: 0x030305 });
    rig.bodyPivot.traverse((o) => { if (o.isMesh && o.parent === rig.bodyPivot) o.material = stickMat; });

    // Cổ cong que vẽ tay nối lên đầu nhỏ (nằm trong bodyPivot để không bị flat_heads_2d xóa mất dáng que!)
    const spineNeck = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.55, 0.15), stickMat);
    spineNeck.position.set(0, rig.torsoH + 0.18, 0.04);
    spineNeck.rotation.z = 0.18;
    rig.bodyPivot.add(spineNeck);
    rig.headPivot.position.set(-0.08, rig.torsoH + 0.52, 0.08);

    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) {
        o.material[4].map = faceTex;
        o.material[4].needsUpdate = true;
      }
    });

    // Làm 2 Chân Que Siêu Dài có khớp gối uốn nhẹ (Ảnh #1!)
    function rebuildStickLeg(legPivot, sideX) {
      legPivot.clear();
      legPivot.position.set(sideX * 0.22, rig.legH, 0);
      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.42, 0.16), stickMat);
      upper.position.y = -0.71;
      const knee = new THREE.Group();
      knee.position.set(0, -1.42, 0);
      const lower = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.38, 0.14), stickMat);
      lower.position.y = -0.68;
      knee.add(lower);
      legPivot.add(upper, knee);
      return knee;
    }
    rig.kneeL = rebuildStickLeg(rig.legLPivot, -1);
    rig.kneeR = rebuildStickLeg(rig.legRPivot, 1);

    // Làm 2 Cánh Tay Que Siêu Dài có khớp khuỷu uốn dẻo như sợi roi (Ảnh #1!)
    function rebuildStickArm(armPivot, sideX) {
      armPivot.clear();
      armPivot.position.set(sideX * 0.22, rig.torsoH - 0.05, 0);
      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.50, 0.14), stickMat);
      upper.position.y = -0.75;
      const elbow = new THREE.Group();
      elbow.position.set(0, -1.50, 0);
      const fore = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.45, 0.12), stickMat);
      fore.position.y = -0.72;
      elbow.add(fore);
      armPivot.add(upper, elbow);
      return elbow;
    }
    rig.elbowL = rebuildStickArm(rig.armLPivot, -1);
    rig.elbowR = rebuildStickArm(rig.armRPivot, 1);

    return rig;
  }

  // 4. ĐĂNG KÝ TIKTOK VÀO GAME (KÈM SẴN uiTheme CHO MENU & TRONG TRẬN!)
  registerCharacter({
    id: 'tiktok',
    name: 'TikTok',
    role: 'Stick-Titan / Time Rewind',
    difficulty: '★★★★☆ (Khó - Quất roi xa & Tua ngược)',
    maxHp: 1120,
    speed: 13.6,
    hurtRadius: 1.05,
    m1Range: 5.8,
    m1Damages: [22, 25, 28, 40],
    m1Cooldown: 0.40,
    meterTitle: 'DOOMSDAY CLOCK (12:00 → Midnight Doom 8s)',
    lore: 'Sự kiện Tháng 5/2021 "The Tick-Tock / TikTok Incident": Tiếng tích tắc đồng hồ vang vọng không ngừng khiến cơ thể kéo dài thành người que khổng lồ chạm tới tầng mây. Hắn bẻ cong nhịp thời gian bằng vòng lặp tua ngược và tiếng chuông nửa đêm 12:00.',
    // CUSTOM SẴN UI CHO CẢ NÚT SKILL, THANH NỘI TẠI & Ô CHỌN MENU!
    uiTheme: {
      primary: '#06b6d4',
      secondary: '#fe2c55',
      bg: 'rgba(6, 8, 14, 0.92)',
      shape: 'glitch',
      badge: 'TICK... TOCK...',
      cardTag: 'TICK-TOCK 12H',
      cardPattern: 'glitch',
      cardIcon: 'clock',
      segments: 12, // 12 nấc giờ trên thanh nội tại!
      icons: ['whip', 'phone', 'clock', 'sun']
    },
    passives: [
      { name: 'Doomsday Clock (0 → 12:00)', desc: 'Đồng hồ tự động nhảy giờ mỗi 1.8s & khi đánh trúng. Đạt 12:00 kích hoạt Midnight Doom (8s): cao +12%, +16% Sát thương & -18% Hồi chiêu!' },
      { name: 'Spindly Whip-Limbs', desc: 'Tay chân que siêu dài cho tầm đánh M1 rộng 5.8m và động tác quất roi uốn lượn.' },
      { name: 'Algorithm Loop', desc: 'Mỗi đòn trúng [3] Viral Rewind rút ngắn thêm 1s hồi chiêu cho các kỹ năng khác.' }
    ],
    m1Desc: 'Spindly Whip-Limbs (4 Hit): Quất tay trái → Quất tay phải → Đá chân que 3m → Bổ quả lắc 2 tay (22 → 25 → 28 → 40 DMG).',
    skills: [
      { key: '1', name: 'Pendulum Sweep', cd: 7.5, desc: 'Vung Quả Lắc Đồng Hồ Khổng Lồ Xanh-Hồng quét vòng cung 6.5m gây 74 DMG & đẩy lùi mạnh (Wiki).' },
      { key: '2', name: 'Doomscroll', cd: 9.5, desc: 'Phóng 3 Tấm Màn Hình Feed Dọc Xanh-Hồng trượt tới (15m), gây 24 × 3 = 72 DMG & Slow 40% (2.2s).' },
      { key: '3', name: 'Viral Rewind', cd: 11, desc: 'Gắn Mỏ Neo Thời Gian lên địch (35 DMG); sau 2.2s TUA NGƯỢC giật phăng đối thủ về chỗ cũ + nổ 45 DMG & Stun 0.6s!' },
      { key: '4', name: 'DOOMSDAY CHIME', cd: 15, desc: 'Mở Mặt Đồng Hồ 12 Giờ (8.5m) dưới đất; khi 2 kim chập 12:00 nổ 12 Cột Sáng gây 118 DMG (136 DMG khi Midnight) + Stun 0.8s!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildTikTokRig,
    slashColor: () => 0x06b6d4,
    getDmgMult: (att) => att.custom.midnight ? 1.16 : 1.0,
    getCdMult: (att) => att.custom.midnight ? 0.82 : 1.0,
    getMeterPercent: (f) => f.custom.midnight ? Math.round((f.custom.midTimer / 8) * 100) : Math.round(((f.custom.clockHour || 0) / 12) * 100),
    getMeterLabel: (f) => f.custom.midnight ? `12:00 DOOM (${f.custom.midTimer.toFixed(1)}s)` : `${f.custom.clockHour || 0}:00 / 12:00`,

    getM1HitOpts: (att, step) => ({
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 9.5 : 2.5
    }),
    onM1Hit: (att, def, step, api) => {
      advanceClock(att, step === 4 ? 2 : 1, api);
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.34;
      if (step === 1) spawnWhipLine(api, att.pos, att.yaw, 0.25);
      else if (step === 2) spawnWhipLine(api, att.pos, att.yaw, -0.25);
      else if (step === 3) spawnWhipLine(api, att.pos, att.yaw, 0.05);
      else if (step === 4) spawnClockSparks(api, att.pos, 8);
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const mult = att.custom.midnight ? 1.16 : 1.0;

      if (idx === 0) {
        // [1] Pendulum Sweep
        att.animAction = 'pendulum';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'pendulum';
        att.custom.skillTime = 0;
        api.AudioFX.slash();
        pendulumObj.group.position.copy(att.pos);
        pendulumObj.group.rotation.y = att.yaw;
        pendulumObj.group.visible = true;
        activeVFX.push({ type: 'pendulum', att, yaw: att.yaw, age: 0, dur: 0.42 });

        if (def && api.isHitInCone(att, def, 6.8, -0.15)) {
          api.applyHit(att, def, 74 * mult, { kb: 9.5, stun: 0.3 }, 'Pendulum Sweep!');
          spawnClockSparks(api, def.pos, 8);
          advanceClock(att, 2, api);
        }
      } else if (idx === 1) {
        // [2] Doomscroll (3 Màn Hình Feed Dọc lao tới)
        att.animAction = 'scroll';
        att.animTimer = 0.48;
        att.custom.skillAnim = 'scroll';
        att.custom.skillTime = 0;
        api.AudioFX.phone();
        for (let k = 0; k < 3; k++) {
          const ang = att.yaw + (k - 1) * 0.18;
          scrollPool[k].mesh.position.set(att.pos.x + Math.sin(ang) * 1.6, -2.0, att.pos.z + Math.cos(ang) * 1.6);
          scrollPool[k].mesh.rotation.y = ang;
          scrollPool[k].mesh.visible = false;
          activeVFX.push({
            type: 'scroll', slotIdx: k, att, def,
            vx: Math.sin(ang) * 26, vz: Math.cos(ang) * 26,
            hit: false, age: -k * 0.08, dur: 0.62
          });
        }
      } else if (idx === 2) {
        // [3] Viral Rewind (Gắn Mỏ Neo -> Tua ngược giật địch quay lại sau 2.2s!)
        att.animAction = 'rewind';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'rewind';
        att.custom.skillTime = 0;
        api.AudioFX.ink();
        if (def && api.isHitInCone(att, def, 16.5, 0.25)) {
          const anchor = def.pos.clone(); anchor.y = 0;
          api.applyHit(att, def, 35 * mult, { kb: 0 }, 'Viral Loop (Sắp Tua Ngược!)');
          rewindObj.group.position.copy(anchor);
          rewindObj.group.visible = true;
          activeVFX.push({ type: 'rewind', att, def, anchor, rewound: false, age: 0, dur: 2.3 });
          // Rút ngắn 1s CD các skill khác
          for (let c = 0; c < 4; c++) if (c !== 2) att.cds[c] = Math.max(0, att.cds[c] - 1.0);
          api.addToast('VIRAL REWIND! Địch sẽ bị tua ngược sau 2.2s!', '#06b6d4');
        }
      } else if (idx === 3) {
        // [4] DOOMSDAY CHIME (12:00)
        att.animAction = 'doomsday';
        att.animTimer = 0.95;
        att.custom.skillAnim = 'doomsday';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        clockDoomObj.group.position.set(att.pos.x, 0, att.pos.z);
        clockDoomObj.group.visible = true;
        activeVFX.push({ type: 'doomsday', att, def, chimed: false, age: 0, dur: 1.0 });
      }
    },

    onNetEvent: (f, other, payload) => {
      if (payload?.type === 'TT_MIDNIGHT') {
        f.custom.midnight = true; f.custom.midTimer = 8.0; f.phase2 = true;
        f.rig.root.scale.setScalar(1.12);
      } else if (payload?.type === 'TT_REWIND_SNAP' && payload.pos && other) {
        other.pos.x = payload.pos[0]; other.pos.z = payload.pos[2];
      }
    },

    // ANIMATION NGƯỜI QUE UỐN DẺO + ĐỒNG HỒ TÍCH TẮC
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateTikTokVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 2.75;
      rig.bodyPivot.position.y = baseH;

      // Đồng hồ tự nhảy giờ mỗi 1.8s (Passive Doomsday Clock)
      if (!f.custom.midnight) {
        f.custom.tickTimer = (f.custom.tickTimer || 0) + dt;
        if (f.custom.tickTimer >= 1.8) {
          f.custom.tickTimer = 0;
          advanceClock(f, 1, api);
        }
      } else {
        f.custom.midTimer -= dt;
        f.meter = Math.max(0, (f.custom.midTimer / 8) * 100);
        if (f.custom.midTimer <= 0) {
          f.custom.midnight = false; f.phase2 = false; f.custom.clockHour = 0; f.meter = 0;
          rig.root.scale.setScalar(1.0);
          api.addToast('Midnight Doom kết thúc.', '#06b6d4');
        }
      }

      rig.elbowL.rotation.set(0, 0, 0); rig.elbowR.rotation.set(0, 0, 0);
      rig.kneeL.rotation.set(0, 0, 0); rig.kneeR.rotation.set(0, 0, 0);
      rig.headPivot.rotation.set(0, 0, Math.sin(timeNow * 3) * 0.12);

      if (f.blocking) {
        rig.armLPivot.rotation.set(-1.3, 0, -0.4);
        rig.armRPivot.rotation.set(-1.3, 0, 0.4);
        return;
      }

      // 1) M1: Quất roi tay que & Đá chân cò siêu dài!
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const pw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;

        if (s === 1) {
          rig.bodyPivot.rotation.y = 0.65 * pw;
          rig.armLPivot.rotation.set(-1.4 * pw, -0.9 * pw, -0.5);
          rig.elbowL.rotation.x = -0.6 * pw;
        } else if (s === 2) {
          rig.bodyPivot.rotation.y = -0.65 * pw;
          rig.armRPivot.rotation.set(-1.4 * pw, 0.9 * pw, 0.5);
          rig.elbowR.rotation.x = -0.6 * pw;
        } else if (s === 3) {
          // Đá ngang chân que 3m!
          rig.bodyPivot.rotation.y = p * Math.PI * 2;
          rig.legRPivot.rotation.x = -1.65 * pw;
          rig.kneeR.rotation.x = 0.35 * pw;
        } else if (s === 4) {
          rig.bodyPivot.rotation.x = 0.45 * pw;
          rig.armLPivot.rotation.x = -2.2 * pw; rig.armRPivot.rotation.x = -2.2 * pw;
        }
        return;
      }

      // 2) Skill Animations
      if (f.animTimer > 0) {
        if (f.custom.skillAnim === 'pendulum') {
          rig.bodyPivot.rotation.z = Math.sin(timeNow * 14) * 0.45;
          rig.armLPivot.rotation.z = -1.2; rig.armRPivot.rotation.z = 1.2;
          return;
        }
        if (f.custom.skillAnim === 'scroll') {
          rig.armRPivot.rotation.x = -1.6; return;
        }
        if (f.custom.skillAnim === 'rewind') {
          rig.armLPivot.rotation.x = -1.6; rig.bodyPivot.rotation.x = -0.2; return;
        }
        if (f.custom.skillAnim === 'doomsday') {
          // Đứng giơ 2 tay que thành Kim Đồng Hồ 12:00!
          rig.bodyPivot.position.y = baseH + 1.0;
          rig.armLPivot.rotation.z = -2.95; rig.armRPivot.rotation.z = 2.95;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Idle / Run: Tay que dài thõng lắc lư như sợi dây (Ảnh #1!)
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      const sway = Math.sin(timeNow * (isMoving ? 10 : 2.5));
      rig.armLPivot.rotation.z = -0.35 + sway * 0.12;
      rig.armRPivot.rotation.z = 0.35 - sway * 0.12;
      rig.elbowL.rotation.z = 0.25 + sway * 0.22;
      rig.elbowR.rotation.z = -0.25 - sway * 0.22;
      if (isMoving) {
        rig.kneeL.rotation.x = Math.max(0, -rig.legLPivot.rotation.x * 0.6);
        rig.kneeR.rotation.x = Math.max(0, -rig.legRPivot.rotation.x * 0.6);
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 8.0 && bot.cds[3] <= 0 && Math.random() < 0.42) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.6; return true; // DOOMSDAY CHIME
      }
      if (dist > 6 && dist < 15.5 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true; // Viral Rewind
      }
      if (dist < 14.5 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.0; return true; // Doomscroll
      }
      if (dist < 6.4 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 0.9; return true; // Pendulum Sweep
      }
      return false;
    }
  });
})();