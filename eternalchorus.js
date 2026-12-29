/* ============================================================
   THE ETERNAL CHORUS — JULY 2021 INCIDENT (6 ARMS, 4 LEGS, ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="eternalchorus.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm ảnh 2 tên "eternalchorus_face.png"
    vào cùng thư mục để tự động cắt nền và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT HÀM CHỮ V NHỌN ĐEN KỊT CHỨA ~10 CON MẮT NHÌN TRỪNG (ẢNH #2)
  function createChorusFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 680;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#070709';
    ctx.fillRect(0, 0, 512, 680);

    // Khối đầu xám trắng nhợt hàm chữ V dài nhọn (Ảnh #2)
    const fg = ctx.createLinearGradient(80, 30, 430, 640);
    fg.addColorStop(0, '#a1a1aa');
    fg.addColorStop(0.5, '#d4d4d8');
    fg.addColorStop(1, '#71717a');
    ctx.fillStyle = fg;
    ctx.strokeStyle = '#020203';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(118, 42);
    ctx.quadraticCurveTo(256, 22, 394, 42);
    ctx.quadraticCurveTo(445, 118, 428, 178);
    ctx.quadraticCurveTo(476, 232, 428, 305);
    ctx.quadraticCurveTo(345, 550, 256, 650);
    ctx.quadraticCurveTo(165, 550, 84, 305);
    ctx.quadraticCurveTo(36, 232, 84, 178);
    ctx.quadraticCurveTo(67, 118, 118, 42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Nếp nhăn trán & mũi khoằm mực đen
    ctx.strokeStyle = '#050507';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(125, 76); ctx.quadraticCurveTo(256, 58, 385, 76);
    ctx.moveTo(246, 155); ctx.quadraticCurveTo(215, 200, 195, 212);
    ctx.quadraticCurveTo(242, 228, 282, 212);
    ctx.stroke();

    // Hai hốc mắt đen chảy tối om
    ctx.fillStyle = '#020203';
    ctx.beginPath();
    ctx.ellipse(174, 138, 48, 36, -0.15, 0, Math.PI * 2);
    ctx.ellipse(338, 138, 48, 36, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Khoang miệng chữ V đen sâu thẳm kéo dài xuống tận cằm nhọn
    ctx.fillStyle = '#020203';
    ctx.beginPath();
    ctx.moveTo(96, 220);
    ctx.quadraticCurveTo(256, 278, 416, 220);
    ctx.quadraticCurveTo(338, 520, 256, 616);
    ctx.quadraticCurveTo(174, 520, 96, 220);
    ctx.closePath();
    ctx.fill();

    // ~10 CON MẮT XÁM-TRẮNG NHÌN TRỪNG TRỪNG BÊN TRONG MIỆNG ĐEN (Ảnh #2!)
    const mouthEyes = [
      [182, 272, 26], [262, 265, 24], [336, 272, 24],
      [212, 326, 22], [295, 328, 26], [252, 385, 28],
      [205, 435, 18], [298, 438, 18], [254, 495, 20], [256, 552, 14]
    ];
    for (const [ex, ey, er] of mouthEyes) {
      ctx.fillStyle = '#a1a1aa';
      ctx.beginPath(); ctx.ellipse(ex, ey, er, er * 0.56, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#020203';
      ctx.beginPath(); ctx.arc(ex, ey, er * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f4f4f5';
      ctx.beginPath(); ctx.arc(ex - 2, ey - 2, er * 0.12, 0, Math.PI * 2); ctx.fill();
    }

    return c;
  }

  // Texture da xám nhợt loang lổ tối ở các chi
  function createPaleAshTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#71717a');
    g.addColorStop(0.55, '#a1a1aa');
    g.addColorStop(1, '#18181b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 240; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(24,24,27,0.35)' : 'rgba(228,228,231,0.28)';
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 14, 4 + Math.random() * 14);
    }
    return new THREE.CanvasTexture(c);
  }

  // Vẽ khuôn mặt nạn nhân đang gào thét gắn trên ngực
  function createVictimFaceTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#9ca3af';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#09090b';
    ctx.beginPath(); ctx.ellipse(40, 42, 14, 18, 0, 0, Math.PI * 2); ctx.ellipse(88, 42, 14, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(64, 92, 22, 28, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e4e4e7';
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(46 + i * 8, 68, 5, 10);
      ctx.fillRect(46 + i * 8, 106, 5, 10);
    }
    return new THREE.CanvasTexture(c);
  }

  const faceCanvas = createChorusFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  const ashTex = createPaleAshTex();
  const victimTex = createVictimFaceTex();

  (function tryLoadRealFace() {
    if (location.protocol === 'file:') return;
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const tmp = document.createElement('canvas'); tmp.width = 512; tmp.height = 680;
        const tctx = tmp.getContext('2d'); tctx.drawImage(img, 0, 0, 512, 680);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-eternalchorus img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'eternalchorus_face.png';
  })();

  // 2. OBJECT POOLS CHO RỪNG CÂY CHẾT, SÓNG ÂM HỢP XƯỚNG & 3 VẾT CÀO 6 TAY (ZERO-LAG, NO SPHERE!)
  let poolReady = false;
  const triScratchPool = [];
  const sirenGlyphPool = [];
  const activeVFX = [];
  let deadForestObj = null;
  let assimHandsObj = null;
  let crescendoObj = null;
  let lastVfxTime = -1;

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 4 Cụm 3 Vệt Cào 3 Tầng (đại diện 3 tay cùng 1 bên quét!)
    const barGeo = new THREE.BoxGeometry(3.8, 0.10, 0.24);
    for (let i = 0; i < 4; i++) {
      const cg = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: 0xe4e4e7, transparent: true, opacity: 0, depthWrite: false });
      for (let tier = -1; tier <= 1; tier++) {
        const bar = new THREE.Mesh(barGeo, mat);
        bar.position.y = tier * 0.85;
        cg.add(bar);
      }
      cg.visible = false;
      api.scene.add(cg);
      triScratchPool.push({ group: cg, mat, busy: false });
    }

    // B) [1] Siren Lure: 4 Vòng Sóng Mê Hoặc Dọc
    const sgGeo = new THREE.RingGeometry(0.6, 1.05, 8);
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xf4f4f5 : 0x52525b, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(sgGeo, mat);
      m.visible = false;
      api.scene.add(m);
      sirenGlyphPool.push({ mesh: m, mat, busy: false });
    }

    // C) [2] Forest Of The Lost: 6 Cây Rừng Đen-Xám Khô Héo Trồi Lên (Ảnh #1!)
    const dfGroup = new THREE.Group();
    const treeMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.95 });
    const mistMat = new THREE.MeshBasicMaterial({ color: 0xd4d4d8, side: THREE.DoubleSide, transparent: true, opacity: 0.45 });
    const mistRing = new THREE.Mesh(new THREE.RingGeometry(2.5, 7.5, 10), mistMat);
    mistRing.rotation.x = -Math.PI / 2; mistRing.position.y = 0.08;
    dfGroup.add(mistRing);
    const trees = [];
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.42, 7.5, 6);
    const branchGeo = new THREE.CylinderGeometry(0.06, 0.14, 2.8, 5);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const tg = new THREE.Group();
      const trunk = new THREE.Mesh(trunkGeo, treeMat); trunk.position.y = 3.75;
      const br1 = new THREE.Mesh(branchGeo, treeMat); br1.position.set(0.6, 5.2, 0); br1.rotation.z = -0.8;
      const br2 = new THREE.Mesh(branchGeo, treeMat); br2.position.set(-0.6, 4.4, 0.3); br2.rotation.z = 0.75;
      tg.add(trunk, br1, br2);
      tg.position.set(Math.cos(a) * 6.2, -7.5, Math.sin(a) * 6.2);
      dfGroup.add(tg);
      trees.push(tg);
    }
    dfGroup.visible = false;
    api.scene.add(dfGroup);
    deadForestObj = { group: dfGroup, trees, mistRing, mistMat };

    // D) [3] 6-Arm Assimilation: 6 Cánh Tay Xương Xám-Đen Vây Bắt Nạn Nhân
    const ag = new THREE.Group();
    const armMat = new THREE.MeshBasicMaterial({ color: 0x27272a, wireframe: false });
    const arms = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const am = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 2.6), armMat);
      am.position.set(Math.cos(a) * 2.2, 1.0 + (i % 3) * 0.65, Math.sin(a) * 2.2);
      am.lookAt(0, am.position.y, 0);
      ag.add(am);
      arms.push({ mesh: am, ang: a });
    }
    ag.visible = false;
    api.scene.add(ag);
    assimHandsObj = { group: ag, arms };

    // E) [4] THE ETERNAL CHORUS: 8 Cột Sóng Âm Đàn Organ Trắng-Đen + Vòng Hợp Xướng 9m!
    const crGroup = new THREE.Group();
    const pipeMat = new THREE.MeshBasicMaterial({ color: 0xe4e4e7, transparent: true, opacity: 0.85, wireframe: true });
    const waveMat = new THREE.MeshBasicMaterial({ color: 0xf4f4f5, side: THREE.DoubleSide, transparent: true, opacity: 0.88 });
    const organPipes = [];
    const pGeo = new THREE.CylinderGeometry(0.35, 0.35, 9.5, 6);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const pm = new THREE.Mesh(pGeo, pipeMat);
      pm.position.set(Math.cos(a) * 6.5, 4.75, Math.sin(a) * 6.5);
      crGroup.add(pm);
      organPipes.push(pm);
    }
    const waveRing = new THREE.Mesh(new THREE.RingGeometry(1.5, 9.0, 12), waveMat);
    waveRing.rotation.x = -Math.PI / 2; waveRing.position.y = 0.14;
    crGroup.add(waveRing);
    crGroup.visible = false;
    api.scene.add(crGroup);
    crescendoObj = { group: crGroup, organPipes, waveRing, pipeMat, waveMat };
  }

  function spawnTriScratch(api, pos, yaw, tiltZ) {
    ensurePools(api);
    const slot = triScratchPool.find(s => !s.busy) || triScratchPool[0];
    slot.busy = true; slot.mat.opacity = 0.94;
    slot.group.position.set(pos.x + Math.sin(yaw) * 2.3, pos.y + 2.3, pos.z + Math.cos(yaw) * 2.3);
    slot.group.rotation.set(0, yaw, tiltZ);
    slot.group.scale.setScalar(1.0);
    slot.group.visible = true;
    activeVFX.push({ type: 'triscratch', slot, yaw, age: 0, dur: 0.25 });
  }

  function addHarmony(f, amt, api) {
    if (f.custom.crescendo) return;
    f.meter = Math.min(100, f.meter + amt);
    if (f.meter >= 100) {
      f.custom.crescendo = true;
      f.custom.crescTimer = 8.0;
      f.phase2 = true;
      api.AudioFX.scream();
      api.spawnRingVFX(f.pos, 0xf4f4f5, 0.6, 8.5, 0.45);
      api.addToast('GRAND CRESCENDO (8s)! +15% DMG, -15% CD & Sóng Hồi Âm!', '#f4f4f5');
      if (f.isLocal) api.sendCustomEvent({ type: 'EC_CRESCENDO' });
    }
  }

  function updateChorusVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'triscratch') {
        fx.slot.group.position.x += Math.sin(fx.yaw) * 6 * dt;
        fx.slot.group.position.z += Math.cos(fx.yaw) * 6 * dt;
        fx.slot.mat.opacity = 0.94 * (1 - t);
        if (t >= 1) { fx.slot.group.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'siren') {
        const s = fx.slot;
        s.mesh.position.x += fx.vx * dt;
        s.mesh.position.z += fx.vz * dt;
        s.mesh.scale.setScalar(1.0 + t * 1.4);
        s.mat.opacity = 0.92 * (1 - t * 0.5);
        if (!fx.hit && !fx.visualOnly && fx.def && s.mesh.position.distanceTo(fx.def.pos.clone().setY(2.2)) <= 2.4 + fx.def.cfg.hurtRadius) {
          fx.hit = true;
          const mult = fx.att.custom.crescendo ? 1.15 : 1.0;
          api.AudioFX.phone();
          api.applyHit(fx.att, fx.def, 58 * mult, { slow: 2.0, slowFactor: 0.40, kb: 0 }, 'Siren Lure (Bị Mê Hoặc!)');
          // Thôi miên kéo nạn nhân tự bước tới gần The Eternal Chorus!
          const pull = fx.att.pos.clone().sub(fx.def.pos); pull.y = 0;
          const d = pull.length();
          if (d > 3.5) {
            pull.normalize();
            const stepD = Math.min(d - 3.0, 5.8);
            fx.def.pos.x += pull.x * stepD;
            fx.def.pos.z += pull.z * stepD;
            if (fx.att.isLocal) api.sendCustomEvent({ type: 'EC_LURE_PULL', pos: fx.def.pos.toArray() });
          }
          addHarmony(fx.att, 16, api);
        }
        if (t >= 1 || fx.hit) { s.mesh.visible = false; s.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'forest') {
        const rise = t < 0.15 ? (t / 0.15) : (t > 0.85 ? (1 - t) / 0.15 : 1);
        deadForestObj.trees.forEach(tr => { tr.position.y = -7.5 + rise * 7.5; });
        deadForestObj.mistRing.rotation.z += dt * 1.2;
        deadForestObj.mistMat.opacity = 0.45 * rise;

        fx.tickAcc += dt;
        if (fx.tickAcc >= 0.90) {
          fx.tickAcc = 0;
          if (!fx.visualOnly && fx.def && fx.def.hp > 0 && fx.center.distanceTo(fx.def.pos) <= 7.6) {
            const mult = fx.att.custom.crescendo ? 1.15 : 1.0;
            api.applyHit(fx.att, fx.def, 18 * mult, { slow: 1.0, slowFactor: 0.30, kb: 0 }, 'Voices In The Woods');
            addHarmony(fx.att, 6, api);
          }
        }
        if (t >= 1) { deadForestObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'assim') {
        assimHandsObj.group.position.set(fx.def.pos.x, 0, fx.def.pos.z);
        assimHandsObj.group.rotation.y += dt * 4;
        const squeeze = Math.sin(t * Math.PI);
        assimHandsObj.arms.forEach((a) => {
          const r = 2.6 - squeeze * 1.1;
          a.mesh.position.x = Math.cos(a.ang) * r;
          a.mesh.position.z = Math.sin(a.ang) * r;
        });
        if (t >= 1) { assimHandsObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'crescendo') {
        crescendoObj.group.position.set(fx.att.pos.x, 0, fx.att.pos.z);
        crescendoObj.group.rotation.y += dt * 2.5;
        const waveCycle = (fx.age % 0.38) / 0.38;
        crescendoObj.waveRing.scale.setScalar(0.3 + waveCycle * 0.9);
        crescendoObj.waveMat.opacity = 0.88 * (1 - waveCycle);
        crescendoObj.pipeMat.opacity = 0.85 * (1 - Math.max(0, (t - 0.7) / 0.3));

        fx.waveAcc += dt;
        if (fx.waveAcc >= 0.36 && fx.waveNum < 3) {
          fx.waveAcc = 0; fx.waveNum++;
          api.AudioFX.scream();
          if (fx.waveNum === 3) api.AudioFX.stomp();
          if (!fx.visualOnly && fx.def && fx.att.pos.distanceTo(fx.def.pos) <= 9.2) {
            const mult = fx.att.custom.crescendo ? 1.15 : 1.0;
            const dmgList = [26, 32, fx.att.custom.crescendo ? 70 : 62];
            const isFinal = fx.waveNum === 3;
            api.applyHit(fx.att, fx.def, dmgList[fx.waveNum - 1] * mult, {
              stun: isFinal ? 0.75 : 0.18, kb: isFinal ? 13 : 2, ignoreBlock: isFinal && fx.att.custom.crescendo
            }, isFinal ? 'THE ETERNAL CHORUS FINALE!' : `Chorus Wave ${fx.waveNum}`);
          }
        }
        if (t >= 1) { crescendoObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #1 (6 CÁNH TAY, 4 CHÂN, 3 KHUÔN MẶT HÉT TRONG NGỰC, HÀM V ĐẦY MẮT)
  function buildEternalChorusRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x71717a,
      headColor: 0x070709,
      torsoW: 1.52, torsoH: 2.05, torsoD: 0.86,
      legW: 0.48, legH: 2.25,
      armW: 0.32, armH: 1.15,
      headSize: 1.18,
      neckHeight: 0.56,
      faceCanvas
    });

    const ashMat = new THREE.MeshStandardMaterial({ map: ashTex, roughness: 0.85 });
    const shadowMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9 });

    rig.bodyPivot.traverse((o) => { if (o.isMesh && o.parent === rig.bodyPivot) o.material = ashMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = ashMat; });
    rig.legRPivot.traverse((o) => { if (o.isMesh) o.material = ashMat; });

    // 2 CHÂN NHỎ DỊ DẠNG LỦNG LẲNG PHÍA TRƯỚC HÔNG (CHUẨN ẢNH #1: 4 CHÂN!)
    function makeDanglingLeg(sideX) {
      const lg = new THREE.Group();
      lg.position.set(sideX * 0.46, 0.05, 0.35);
      const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.85, 0.32), ashMat);
      thigh.position.y = -0.4; thigh.rotation.x = -0.35;
      const shin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.78, 0.24), ashMat);
      shin.position.set(0, -0.95, 0.12); shin.rotation.x = 0.25;
      lg.add(thigh, shin);
      rig.bodyPivot.add(lg);
      return lg;
    }
    rig.dangleLegL = makeDanglingLeg(-1);
    rig.dangleLegR = makeDanglingLeg(1);

    // 3 KHUÔN MẶT NẠN NHÂN GÀO THÉT MỌC TRÊN NGỰC (ẢNH #1!)
    const vicMat = new THREE.MeshBasicMaterial({ map: victimTex });
    const chestFaces = [];
    [[-0.36, 1.18, 0.44, 0.52], [0.34, 1.56, 0.44, 0.48], [0.22, 0.72, 0.44, 0.54]].forEach(([fx, fy, fz, sz]) => {
      const fm = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz * 1.15), vicMat);
      fm.position.set(fx, fy, fz);
      rig.bodyPivot.add(fm);
      chestFaces.push(fm);
    });

    // KÉO DÀI HỘP ĐẦU THEO CHIỀU DỌC CHO KHỚP HÀM CHỮ V NHỌN ẢNH #2 (VẪN GIỮ 6 MATERIAL CHO flat_heads_2d!)
    rig.headPivot.clear();
    const darkHeadMat = new THREE.MeshStandardMaterial({ color: 0x070709, roughness: 0.85 });
    const faceMat = new THREE.MeshBasicMaterial({ map: faceTex });
    const headBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 1.58, 0.90),
      [darkHeadMat, darkHeadMat, darkHeadMat, darkHeadMat, faceMat, darkHeadMat]
    );
    headBox.castShadow = true;
    rig.headPivot.add(headBox);

    // 6 CÁNH TAY GẦY DÀI CÓ KHUỶU (3 TAY TRÁI, 3 TAY PHẢI — ẢNH #1!)
    rig.armLPivot.clear();
    rig.armRPivot.clear();

    function makeChoristerArm(sideX, posY, mat, rest) {
      const sh = new THREE.Group();
      sh.position.set(sideX * 0.78, posY, rest.zOff || 0);
      const up = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.18, 0.28), mat);
      up.position.y = -0.55;
      const el = new THREE.Group();
      el.position.set(0, -1.12, 0);
      const fo = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.12, 0.24), mat);
      fo.position.y = -0.52;
      el.add(fo);
      // 3 ngón tay xương xòe
      for (let f = -1; f <= 1; f++) {
        const fg = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.42, 4), mat);
        fg.rotation.x = Math.PI; fg.position.set(f * 0.1, -1.2, 0.05);
        el.add(fg);
      }
      sh.add(up, el);
      rig.bodyPivot.add(sh);
      return { sh, el, rest, side: sideX };
    }

    rig.chorusArmsL = [
      makeChoristerArm(-1, rig.torsoH + 0.05, shadowMat, { sx: 0, sz: -2.4, ez: 0.7, zOff: -0.22 }), // Tay trên đen
      makeChoristerArm(-1, rig.torsoH * 0.76, ashMat,    { sx: 0, sz: -1.4, ez: -0.8, zOff: 0 }),     // Tay giữa xám
      makeChoristerArm(-1, rig.torsoH * 0.42, shadowMat, { sx: 0, sz: -1.0, ez: -0.3, zOff: -0.18 })  // Tay dưới đen
    ];
    rig.chorusArmsR = [
      makeChoristerArm(1, rig.torsoH + 0.05, shadowMat, { sx: 0, sz: 2.3, ez: -0.8, zOff: -0.22 }),
      makeChoristerArm(1, rig.torsoH * 0.76, ashMat,    { sx: 0, sz: 1.4, ez: 0.8, zOff: 0 }),
      makeChoristerArm(1, rig.torsoH * 0.42, shadowMat, { sx: 0, sz: 1.0, ez: 0.3, zOff: -0.18 })
    ];
    rig.chestFaces = chestFaces;

    return rig;
  }

  // 4. ĐĂNG KÝ THE ETERNAL CHORUS VÀO GAME
  registerCharacter({
    id: 'eternalchorus',
    name: 'The Eternal Chorus',
    role: '6-Arm Amalgam / Forest Choir',
    difficulty: '★★★★☆ (Khó - Mê hoặc kéo & Rừng ma)',
    maxHp: 1220,
    speed: 12.4,
    hurtRadius: 1.28,
    m1Range: 5.2,
    m1Damages: [23, 25, 28, 41],
    m1Cooldown: 0.42,
    meterTitle: 'CHORUS HARMONY (100% → Grand Crescendo 8s)',
    lore: 'Sự kiện Tháng 7/2021 "The Eternal Chorus": Những tiếng hát êm dịu dẫn dụ người lạc bước vào sâu trong khu rừng đơn sắc — nơi hàng chục nạn nhân bị hợp nhất thành một quái vật 6 tay 4 chân với 3 khuôn mặt gào thét trên ngực và hàm răng chữ V chứa đầy những con mắt.',
    passives: [
      { name: 'Grand Crescendo (100% Harmony → 8s)', desc: 'Mọi đòn đánh tích thanh Harmony. Đạt 100% kích hoạt Crescendo 8s: 3 mặt ngực cùng gào vang (+15% Sát thương & -15% Hồi chiêu)!' },
      { name: 'Three-Faced Choir', desc: 'Cơ thể hợp nhất từ nhiều linh hồn giúp giảm 20% thời gian bị Stun.' },
      { name: '6-Armed & 4-Legged Amalgam', desc: 'M1 đánh bằng 3 tay cùng bên tạo 3 vết cào 3 tầng (Cao-Giữa-Thấp) tầm xa 5.2m.' }
    ],
    m1Desc: 'Six-Armed Discord (4 Hit): 3 Tay Trái cào 3 tầng → 3 Tay Phải cào 3 tầng → 3 Mặt Ngực gào sóng âm → 6 Tay xé toạc gây Bleed 2.5s (23 → 25 → 28 → 41 DMG).',
    skills: [
      { key: '1', name: 'Siren Lure', cd: 8.5, desc: 'Hát gọi phóng 4 Sóng Âm Đơn Sắc (16m) gây 58 DMG, Slow 40% & thôi miên kéo đối thủ tự bước tới gần (Lore).' },
      { key: '2', name: 'Forest Of The Lost', cd: 10.5, desc: 'Triệu hồi 6 Thân Cây Rừng Chết Trắng-Đen vây quanh mục tiêu (4.5s), tiếng hát rút 18 × 4 = 72 DMG + Slow 30%!' },
      { key: '3', name: '6-Arm Assimilation', cd: 11, desc: 'Vồ ghì đối thủ bằng cả 6 tay ép vào 3 mặt ngực hét thẳng mặt, gây 84 DMG & hồi +45 HP!' },
      { key: '4', name: 'ETERNAL CHORUS', cd: 15, desc: 'Dang 6 tay như Nhạc Trưởng dựng 8 Cột Sóng Âm (9m), giáng 3 Đợt Hợp Xướng gây 120 DMG (138 DMG khi Crescendo) + Stun 0.75s!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildEternalChorusRig,
    slashColor: () => 0xe4e4e7,
    getDmgMult: (att) => att.custom.crescendo ? 1.15 : 1.0,
    getCdMult: (att) => att.custom.crescendo ? 0.85 : 1.0,
    getMeterPercent: (f) => f.custom.crescendo ? Math.round((f.custom.crescTimer / 8) * 100) : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.crescendo ? `CRESCENDO (${f.custom.crescTimer.toFixed(1)}s)` : `${Math.round(f.meter)}% HARMONY`,

    getM1HitOpts: (att, step) => ({
      bleed: step === 4 ? 2.5 : 0,
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 9.0 : 2.2
    }),
    onM1Hit: (att, def, step, api) => {
      addHarmony(att, step === 4 ? 12 : 7, api);
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.36;
      if (step === 1) spawnTriScratch(api, att.pos, att.yaw, 0.35);
      else if (step === 2) spawnTriScratch(api, att.pos, att.yaw, -0.35);
      else if (step === 3) api.spawnRingVFX(att.pos, 0xe4e4e7, 0.5, 4.8, 0.28, 1.8);
      else if (step === 4) {
        spawnTriScratch(api, att.pos, att.yaw, 0.65);
        spawnTriScratch(api, att.pos, att.yaw, -0.65);
      }
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));

      if (idx === 0) {
        // [1] Siren Lure (Phóng sóng thôi miên kéo địch bước lại gần)
        att.animAction = 'lure';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'lure';
        att.custom.skillTime = 0;
        api.AudioFX.phone();
        for (let k = 0; k < 4; k++) {
          const slot = sirenGlyphPool[k];
          slot.busy = true;
          const a = att.yaw + (k - 1.5) * 0.14;
          slot.mesh.position.set(att.pos.x + Math.sin(a) * 1.4, att.pos.y + 2.2, att.pos.z + Math.cos(a) * 1.4);
          slot.mesh.rotation.y = a;
          slot.mesh.visible = true;
          activeVFX.push({
            type: 'siren', slot, att, def,
            vx: Math.sin(a) * 26, vz: Math.cos(a) * 26,
            hit: false, age: 0, dur: 0.62
          });
        }
      } else if (idx === 1) {
        // [2] Forest Of The Lost (6 Thân Cây Rừng Chết trồi lên vây quanh)
        att.animAction = 'forest';
        att.animTimer = 0.55;
        att.custom.skillAnim = 'forest';
        att.custom.skillTime = 0;
        api.AudioFX.stomp();
        const center = (def && att.pos.distanceTo(def.pos) <= 15)
          ? def.pos.clone() : att.pos.clone().addScaledVector(fwd, 6.5);
        center.y = 0;
        deadForestObj.group.position.copy(center);
        deadForestObj.group.visible = true;
        activeVFX.push({ type: 'forest', att, def, center, tickAcc: 0.45, age: 0, dur: 4.5 });
      } else if (idx === 2) {
        // [3] 6-Arm Assimilation (Vồ ôm 6 tay hút máu)
        att.animAction = 'assim';
        att.animTimer = 0.50;
        att.custom.skillAnim = 'assim';
        att.custom.skillTime = 0;
        att.vel.x = fwd.x * 22; att.vel.z = fwd.z * 22;
        api.AudioFX.slash();
        setTimeout(() => {
          if (att.hp <= 0 || !def || def.hp <= 0) return;
          if (att.pos.distanceTo(def.pos) <= 5.8) {
            def.grabbedTimer = 1.15;
            att.stunTimer = 0.95;
            assimHandsObj.group.position.set(def.pos.x, 0, def.pos.z);
            assimHandsObj.group.visible = true;
            activeVFX.push({ type: 'assim', def, age: 0, dur: 1.15 });
            const mult = att.custom.crescendo ? 1.15 : 1.0;
            att.hp = Math.min(att.maxHp, att.hp + 45);
            api.AudioFX.scream();
            api.applyHit(att, def, 84 * mult, { kb: 8, stun: 0.4, ignoreBlock: true }, '6-Arm Assimilation (+45 HP!)');
            addHarmony(att, 20, api);
          }
        }, 180);
      } else if (idx === 3) {
        // [4] THE ETERNAL CHORUS (8 Cột Sóng Âm + 3 Đợt Hợp Xướng)
        att.animAction = 'crescendo';
        att.animTimer = 1.12;
        att.custom.skillAnim = 'crescendo';
        att.custom.skillTime = 0;
        api.AudioFX.cutscene?.();
        crescendoObj.group.position.set(att.pos.x, 0, att.pos.z);
        crescendoObj.group.visible = true;
        activeVFX.push({ type: 'crescendo', att, def, waveAcc: 0.25, waveNum: 0, age: 0, dur: 1.15 });
      }
    },

    onTakeDamage: (def) => {
      if (def.stunTimer > 0) def.stunTimer *= 0.80;
    },

    onNetEvent: (f, other, payload) => {
      if (payload?.type === 'EC_CRESCENDO') {
        f.custom.crescendo = true; f.custom.crescTimer = 8.0; f.phase2 = true;
      } else if (payload?.type === 'EC_LURE_PULL' && payload.pos && other) {
        other.pos.x = payload.pos[0]; other.pos.z = payload.pos[2];
      }
    },

    // ANIMATION CONTROLLER: 6 TAY MÚA LỆCH NHỊP + 2 CHÂN NHỎ THÕNG + 3 MẶT NGỰC HÉT
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateChorusVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 2.25;
      rig.bodyPivot.position.y = baseH;

      if (f.custom.crescendo) {
        f.custom.crescTimer -= dt;
        f.meter = Math.max(0, (f.custom.crescTimer / 8) * 100);
        if (f.custom.crescTimer <= 0) {
          f.custom.crescendo = false; f.phase2 = false; f.meter = 0;
          api.addToast('Grand Crescendo kết thúc.', '#d4d4d8');
        }
      }

      // 2 chân nhỏ dị dạng trước hông co giật nhẹ
      rig.dangleLegL.rotation.x = Math.sin(timeNow * 6) * 0.22;
      rig.dangleLegR.rotation.x = Math.cos(timeNow * 6) * 0.22;

      // 3 Mặt nạn nhân trên ngực rung nhẹ khi hát hợp xướng
      const singScale = f.custom.crescendo ? (1.1 + Math.sin(timeNow * 22) * 0.15) : (1.0 + Math.sin(timeNow * 5) * 0.05);
      rig.chestFaces.forEach(cf => cf.scale.setScalar(singScale));

      // Reset 6 tay về dáng Ảnh #1
      rig.chorusArmsL.forEach((a) => { a.sh.rotation.set(a.rest.sx, 0, a.rest.sz); a.el.rotation.set(0, 0, a.rest.ez); });
      rig.chorusArmsR.forEach((a) => { a.sh.rotation.set(a.rest.sx, 0, a.rest.sz); a.el.rotation.set(0, 0, a.rest.ez); });

      rig.headPivot.rotation.set(0, 0, Math.sin(timeNow * 2.5) * 0.08);

      if (f.blocking) {
        [...rig.chorusArmsL, ...rig.chorusArmsR].forEach(a => {
          a.sh.rotation.set(-1.3, 0, a.side * 0.45);
          a.el.rotation.z = 0;
        });
        return;
      }

      // 1) M1: 3 Tay Trái quét -> 3 Tay Phải quét -> 3 Mặt Ngực Gào -> 6 Tay Xé Toạc!
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const pw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;

        if (s === 1) {
          rig.bodyPivot.rotation.y = 0.55 * pw;
          rig.chorusArmsL.forEach(a => { a.sh.rotation.x = -1.5 * pw; a.sh.rotation.z = -0.7; a.el.rotation.z = 0; });
        } else if (s === 2) {
          rig.bodyPivot.rotation.y = -0.55 * pw;
          rig.chorusArmsR.forEach(a => { a.sh.rotation.x = -1.5 * pw; a.sh.rotation.z = 0.7; a.el.rotation.z = 0; });
        } else if (s === 3) {
          rig.bodyPivot.rotation.x = -0.25 * pw;
          [...rig.chorusArmsL, ...rig.chorusArmsR].forEach(a => { a.sh.rotation.z = a.side * 1.4; });
        } else if (s === 4) {
          rig.bodyPivot.rotation.x = 0.42 * pw;
          [...rig.chorusArmsL, ...rig.chorusArmsR].forEach(a => { a.sh.rotation.x = -1.8 * pw; a.el.rotation.z = 0; });
        }
        return;
      }

      // 2) Skill Animations
      if (f.animTimer > 0) {
        if (f.custom.skillAnim === 'lure') {
          rig.chorusArmsL[1].sh.rotation.set(-1.3, 0, -0.4);
          rig.chorusArmsR[1].sh.rotation.set(-1.3, 0, 0.4);
          rig.headPivot.rotation.x = -0.2;
          return;
        }
        if (f.custom.skillAnim === 'forest') {
          rig.bodyPivot.rotation.x = 0.55;
          rig.chorusArmsL[2].sh.rotation.x = 0.4; rig.chorusArmsR[2].sh.rotation.x = 0.4;
          return;
        }
        if (f.custom.skillAnim === 'assim') {
          [...rig.chorusArmsL, ...rig.chorusArmsR].forEach(a => { a.sh.rotation.set(-1.4, 0, a.side * 0.35); });
          return;
        }
        if (f.custom.skillAnim === 'crescendo') {
          rig.bodyPivot.position.y = baseH + 0.85;
          rig.headPivot.rotation.x = -0.5;
          [...rig.chorusArmsL, ...rig.chorusArmsR].forEach((a, k) => {
            a.sh.rotation.z = a.side * (1.2 + Math.sin(timeNow * 12 + k) * 0.35);
            a.el.rotation.z = 0;
          });
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Idle / Run: 6 tay uốn lượn lệch pha như dàn hợp xướng rừng đêm (Ảnh #1!)
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        const spd = isMoving ? 7.5 : 2.6;
        rig.chorusArmsL.forEach((a, idx) => {
          a.sh.rotation.z = a.rest.sz + Math.sin(timeNow * spd + idx * 1.3) * 0.18;
        });
        rig.chorusArmsR.forEach((a, idx) => {
          a.sh.rotation.z = a.rest.sz - Math.cos(timeNow * spd + idx * 1.3) * 0.18;
        });
        if (isMoving) rig.bodyPivot.rotation.x = 0.18;
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 8.5 && bot.cds[3] <= 0 && Math.random() < 0.42) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.6; return true; // ETERNAL CHORUS
      }
      if (dist < 5.8 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true; // 6-Arm Assimilation
      }
      if (dist < 14 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.1; return true; // Forest Of The Lost
      }
      if (dist < 15 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Siren Lure
      }
      return false;
    }
  });
})();