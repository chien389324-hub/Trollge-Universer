/* ============================================================
   THE MAW — FULL REWORKED UNIQUE ANIMATIONS & SKILL EFFECTS (ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và giữ:
   <script src="themaw.js"></script>
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT BÊN TRONG MIỆNG ĐEN ĐỎ, RĂNG NHỌN & LƯỠI ĐỎ (ẢNH #2)
  function createMawFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#030101';
    ctx.fillRect(0, 0, 512, 512);

    const fg = ctx.createRadialGradient(256, 220, 40, 256, 256, 230);
    fg.addColorStop(0, '#450a0a');
    fg.addColorStop(0.55, '#991b1b');
    fg.addColorStop(0.88, '#1c0404');
    fg.addColorStop(1, '#030101');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(256, 256, 204, 208, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#020000';
    ctx.beginPath();
    ctx.ellipse(180, 118, 42, 32, -0.1, 0, Math.PI * 2);
    ctx.ellipse(332, 118, 42, 32, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(185, 118, 6, 0, Math.PI * 2); ctx.arc(325, 118, 6, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.moveTo(252, 115); ctx.lineTo(228, 165); ctx.lineTo(272, 165); ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#020000';
    ctx.beginPath();
    ctx.moveTo(100, 185);
    ctx.quadraticCurveTo(256, 245, 412, 185);
    ctx.quadraticCurveTo(405, 445, 256, 462);
    ctx.quadraticCurveTo(107, 445, 100, 185);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.ellipse(262, 336, 58, 44, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#050101';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(265, 295); ctx.quadraticCurveTo(245, 335, 265, 375); ctx.stroke();

    ctx.fillStyle = '#dc2626';
    for (let i = 0; i < 16; i++) {
      const t = i / 15;
      const tx = 114 + t * 284;
      const curve = Math.sin(t * Math.PI) * 32;
      ctx.beginPath(); ctx.moveTo(tx - 6, 195 + curve * 0.6); ctx.lineTo(tx, 252 + curve * 0.6); ctx.lineTo(tx + 6, 195 + curve * 0.6); ctx.fill();
      ctx.beginPath(); ctx.moveTo(tx - 6, 428 + curve * 0.4); ctx.lineTo(tx, 372 + curve * 0.4); ctx.lineTo(tx + 6, 428 + curve * 0.4); ctx.fill();
    }

    return c;
  }

  function createFleshWormTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#5c0707';
    ctx.fillRect(0, 0, 256, 256);
    const shades = ['#7f1d1d', '#450404', '#991b1b', '#360303', '#6b0a0a'];
    for (let i = 0; i < 190; i++) {
      ctx.fillStyle = shades[Math.floor(Math.random() * shades.length)];
      ctx.globalAlpha = 0.4 + Math.random() * 0.45;
      ctx.beginPath();
      ctx.ellipse(Math.random() * 256, Math.random() * 256, 10 + Math.random() * 26, 8 + Math.random() * 22, Math.random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    return new THREE.CanvasTexture(c);
  }

  const faceCanvas = createMawFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  const wormFleshTex = createFleshWormTex();

  (function tryLoadRealFace() {
    if (location.protocol === 'file:') return;
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const tmp = document.createElement('canvas'); tmp.width = 512; tmp.height = 512;
        const tctx = tmp.getContext('2d'); tctx.drawImage(img, 0, 0, 512, 512);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-themaw img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'themaw_face.png';
  })();

  // 2. OBJECT POOLS ĐỘC BẢN (5 VẾT CÀO SONG SONG, LƯỠI ROI, MẠCH MÁU SỐNG, 2 BÀN TAY 4M, ĐƯỜNG HẦM NUỐT)
  let poolReady = false;
  const clawTearPool = [];
  const bloodPool = [];
  const activeVFX = [];
  let veinSiphonObj = null;
  let clutchesHandsObj = null;
  let breachCraterObj = null;
  let wormholeTunnelObj = null;
  let lastVfxTime = -1;

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 4 Cụm "5 Vết Cào Máu Song Song" (Thay hẳn vệt chém lưỡi liềm cũ!)
    const tearLineGeo = new THREE.BoxGeometry(0.08, 0.08, 4.2);
    for (let i = 0; i < 4; i++) {
      const cg = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({
        color: 0xef4444, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
      });
      for (let f = -2; f <= 2; f++) {
        const line = new THREE.Mesh(tearLineGeo, mat);
        line.position.set(f * 0.34, Math.abs(f) * -0.06, 0);
        cg.add(line);
      }
      cg.visible = false;
      api.scene.add(cg);
      clawTearPool.push({ group: cg, mat, busy: false });
    }

    // B) Pool 16 Mảnh Thịt & Gai Máu
    const bGeo = new THREE.OctahedronGeometry(0.20, 0);
    bGeo.scale(0.7, 0.7, 2.6);
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xdc2626 : 0x7f1d1d, transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(bGeo, mat);
      m.visible = false;
      api.scene.add(m);
      bloodPool.push({ mesh: m, mat, busy: false });
    }

    // C) [1] Blood Drain: Dải Mạch Máu Co Giật 6 đốt cơ thịt uốn lượn + Cục máu chạy ngược vào miệng!
    const vsGroup = new THREE.Group();
    const veinMat = new THREE.MeshBasicMaterial({ color: 0x991b1b });
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xff4d4d });
    const nodes = [];
    for (let i = 0; i < 6; i++) {
      const n = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.55), veinMat);
      vsGroup.add(n);
      nodes.push(n);
    }
    const bloodOrbPulse = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), pulseMat);
    vsGroup.add(bloodOrbPulse);
    vsGroup.visible = false;
    api.scene.add(vsGroup);
    veinSiphonObj = { group: vsGroup, nodes, pulse: bloodOrbPulse };

    // D) [2] The Devil's Clutches: Sương Mù Đỏ + 2 BÀN TAY KHỔNG LỒ 5 NGÓN (4M) KẸP SẬP TỪ LÒNG ĐẤT!
    const dcGroup = new THREE.Group();
    const fogMat = new THREE.MeshBasicMaterial({ color: 0x450a0a, transparent: true, opacity: 0.72, side: THREE.DoubleSide });
    const fog1 = new THREE.Mesh(new THREE.CylinderGeometry(7.8, 8.2, 0.5, 8), fogMat); fog1.position.y = 0.25;
    const fog2 = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6.2, 0.7, 8), fogMat); fog2.position.y = 0.55;
    dcGroup.add(fog1, fog2);

    const gHandMat = new THREE.MeshStandardMaterial({ map: wormFleshTex, roughness: 0.7 });
    function makeGiantGroundHand(sideX) {
      const hg = new THREE.Group();
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.6, 2.4), gHandMat);
      palm.position.y = 1.3;
      hg.add(palm);
      for (let f = -2; f <= 2; f++) {
        const fg = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.5, 4), gHandMat);
        fg.position.set(-sideX * 0.2, 3.1, f * 0.48);
        fg.rotation.z = sideX * 0.35;
        hg.add(fg);
      }
      hg.position.set(sideX * 3.8, -4.5, 0);
      return hg;
    }
    const bigHandL = makeGiantGroundHand(-1);
    const bigHandR = makeGiantGroundHand(1);
    dcGroup.add(bigHandL, bigHandR);
    dcGroup.visible = false;
    api.scene.add(dcGroup);
    clutchesHandsObj = { group: dcGroup, fogMat, fog1, fog2, handL: bigHandL, handR: bigHandR };

    // E) [3] Disdain: Hố Độn Thổ Đỏ Sục Sôi + 8 Mảnh Đất Thịt Phá Vỡ Mặt Đất!
    const bcGroup = new THREE.Group();
    const crMat = new THREE.MeshBasicMaterial({ color: 0x3b0606, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
    const crBase = new THREE.Mesh(new THREE.CircleGeometry(4.2, 8), crMat);
    crBase.rotation.x = -Math.PI / 2; crBase.position.y = 0.06;
    bcGroup.add(crBase);
    const chunks = [];
    const chGeo = new THREE.BoxGeometry(1.1, 1.6, 0.9);
    const chMat = new THREE.MeshStandardMaterial({ map: wormFleshTex, roughness: 0.85 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const cm = new THREE.Mesh(chGeo, chMat);
      cm.position.set(Math.cos(a) * 3.6, -1.2, Math.sin(a) * 3.6);
      cm.rotation.set(0.4, -a, 0.3);
      bcGroup.add(cm);
      chunks.push({ mesh: cm, ang: a });
    }
    bcGroup.visible = false;
    api.scene.add(bcGroup);
    breachCraterObj = { group: bcGroup, crMat, chunks };

    // F) [4] Devour: ĐƯỜNG HẦM HỐ SÂU 3 LỚP XOÁY RĂNG CƯA (Thay hẳn vòng răng cũ!)
    const wtGroup = new THREE.Group();
    const tMat = new THREE.MeshBasicMaterial({ color: 0x991b1b, side: THREE.DoubleSide, transparent: true, opacity: 0.9, wireframe: true });
    const fRingMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const tunnelRings = [];
    for (let r = 0; r < 3; r++) {
      const rg = new THREE.Group();
      const torus = new THREE.Mesh(new THREE.TorusGeometry(2.6 - r * 0.45, 0.28, 6, 12), tMat);
      rg.add(torus);
      for (let t = 0; t < 10; t++) {
        const a = (t / 10) * Math.PI * 2;
        const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.7, 4), fRingMat);
        const rad = 2.4 - r * 0.45;
        tooth.position.set(Math.cos(a) * rad, Math.sin(a) * rad, 0);
        tooth.rotation.z = a + Math.PI / 2;
        rg.add(tooth);
      }
      rg.position.set(0, 2.8, 1.8 - r * 1.1);
      wtGroup.add(rg);
      tunnelRings.push(rg);
    }
    wtGroup.visible = false;
    api.scene.add(wtGroup);
    wormholeTunnelObj = { group: wtGroup, rings: tunnelRings };
  }

  function spawnClawTears(api, pos, yaw, tiltZ, scale = 1.0) {
    ensurePools(api);
    const slot = clawTearPool.find(s => !s.busy) || clawTearPool[0];
    slot.busy = true;
    slot.mat.opacity = 0.95;
    slot.group.position.set(pos.x + Math.sin(yaw) * 2.2, pos.y + 2.2, pos.z + Math.cos(yaw) * 2.2);
    slot.group.rotation.set(0, yaw, tiltZ);
    slot.group.scale.setScalar(scale);
    slot.group.visible = true;
    activeVFX.push({ type: 'clawtear', slot, yaw, age: 0, dur: 0.28 });
  }

  function spawnBloodShards(api, pos, count = 8) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const sp = bloodPool.find(s => !s.busy);
      if (!sp) break;
      sp.busy = true; sp.mat.opacity = 0.95;
      const a = Math.random() * Math.PI * 2;
      sp.mesh.position.set(pos.x, pos.y + 1.8, pos.z);
      sp.mesh.rotation.set(Math.random(), a, Math.random());
      sp.mesh.visible = true;
      activeVFX.push({
        type: 'blood', slot: sp,
        vx: Math.cos(a) * (10 + Math.random() * 7),
        vy: 3 + Math.random() * 5,
        vz: Math.sin(a) * (10 + Math.random() * 7),
        age: 0, dur: 0.36
      });
    }
  }

  function addBiomass(f, amt, api) {
    if (f.custom.frenzy) return;
    f.meter = Math.min(100, f.meter + amt);
    if (f.meter >= 100) {
      f.custom.frenzy = true;
      f.custom.frenzyTimer = 8.0;
      f.phase2 = true;
      f.rig.root.scale.setScalar(1.10);
      api.AudioFX.scream();
      api.spawnRingVFX(f.pos, 0xdc2626, 0.6, 7.8, 0.45);
      api.addToast('PARASITE FRENZY (8s)! +15% DMG & +25% Hút Máu!', '#ef4444');
      if (f.isLocal) api.sendCustomEvent({ type: 'MAW_FRENZY' });
    }
  }

  function pullIntoMaw(att, def, api) {
    if (!def || def.hp <= 0) return;
    const fwd = new api.THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
    const mawPos = att.pos.clone().addScaledVector(fwd, 2.2);
    def.pos.x = mawPos.x; def.pos.z = mawPos.z;
    att.custom.mawTrappedTimer = 3.5;
    if (att.isLocal) api.sendCustomEvent({ type: 'MAW_PULL', pos: mawPos.toArray() });
  }

  function updateMawVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'clawtear') {
        fx.slot.group.position.x += Math.sin(fx.yaw) * 6 * dt;
        fx.slot.group.position.z += Math.cos(fx.yaw) * 6 * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.group.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'blood') {
        fx.slot.mesh.position.x += fx.vx * dt;
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.position.z += fx.vz * dt;
        fx.vy -= 16 * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'veinsiphon') {
        // Dải mạch máu 6 đốt uốn lượn + Cục máu chạy ngược từ nạn nhân vào miệng The Maw!
        if (fx.att && fx.def) {
          const pStart = fx.att.pos.clone().setY(3.1);
          const pEnd = fx.def.pos.clone().setY(1.6);
          veinSiphonObj.nodes.forEach((n, idx) => {
            const frac = (idx + 0.5) / 6;
            n.position.lerpVectors(pStart, pEnd, frac);
            n.position.y += Math.sin(fx.age * 16 + idx * 1.1) * 0.35;
            n.lookAt(pEnd);
          });
          // Cục máu hút ngược về miệng (từ 1 -> 0 lặp lại 2 lần)
          const returnFrac = 1 - ((t * 2) % 1);
          veinSiphonObj.pulse.position.lerpVectors(pStart, pEnd, returnFrac);
          veinSiphonObj.pulse.rotation.y += dt * 15;
        }
        if (t >= 1) { veinSiphonObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'clutcheshands') {
        // 2 Bàn Tay Khổng Lồ trồi từ sương mù kẹp sập vào nhau!
        clutchesHandsObj.fog1.rotation.y += dt * 2;
        clutchesHandsObj.fog2.rotation.y -= dt * 3;
        clutchesHandsObj.fogMat.opacity = 0.72 * (1 - Math.max(0, (t - 0.65) / 0.35));
        if (t < 0.38) {
          const rise = t / 0.38;
          clutchesHandsObj.handL.position.set(-3.8, -4.5 + rise * 4.7, 0);
          clutchesHandsObj.handR.position.set(3.8, -4.5 + rise * 4.7, 0);
        } else if (t < 0.72) {
          // Kẹp sập mạnh vào giữa!
          const clamp = Math.min(1, (t - 0.38) / 0.18);
          clutchesHandsObj.handL.position.set(-3.8 + clamp * 2.7, 0.2, 0);
          clutchesHandsObj.handR.position.set(3.8 - clamp * 2.7, 0.2, 0);
        } else {
          const sink = (t - 0.72) / 0.28;
          clutchesHandsObj.handL.position.y = 0.2 - sink * 4.5;
          clutchesHandsObj.handR.position.y = 0.2 - sink * 4.5;
        }
        if (t >= 1) { clutchesHandsObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'breach') {
        // Hố độn thổ sục sôi & đất thịt văng lên lúc giun trồi!
        const pop = t < 0.25 ? (t / 0.25) : Math.max(0, 1 - (t - 0.25) / 0.75);
        breachCraterObj.chunks.forEach((c) => {
          c.mesh.position.y = -1.2 + pop * 2.2;
          c.mesh.position.x = Math.cos(c.ang) * (3.6 + t * 2.5);
          c.mesh.position.z = Math.sin(c.ang) * (3.6 + t * 2.5);
        });
        breachCraterObj.crMat.opacity = 0.92 * (1 - t);
        if (t >= 1) { breachCraterObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'wormhole') {
        // Đường hầm xoáy 3 lớp răng cưa trước mặt The Maw
        wormholeTunnelObj.group.position.copy(fx.att.pos);
        wormholeTunnelObj.group.rotation.y = fx.att.yaw;
        const sc = t < 0.3 ? (t / 0.3) * 1.15 : (1.15 - Math.max(0, (t - 0.7) / 0.3) * 1.15);
        wormholeTunnelObj.group.scale.setScalar(Math.max(0.1, sc));
        wormholeTunnelObj.rings.forEach((rg, idx) => {
          rg.rotation.z += dt * (idx % 2 === 0 ? 9 : -11);
        });
        if (t >= 1) { wormholeTunnelObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CÓ KHỚP RĂNG NHAI, LƯỠI ĐỎ 3D & 2 BÀN TAY 5 NGÓN (ẢNH #1)
  function buildTheMawRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x6b0808,
      headColor: 0x030101,
      torsoW: 2.2, torsoH: 2.2, torsoD: 1.8,
      legW: 0.4, legH: 0.05,
      armW: 0.56, armH: 1.75,
      headSize: 1.5,
      neckHeight: 0.5,
      faceCanvas
    });

    const fleshMat = new THREE.MeshStandardMaterial({ map: wormFleshTex, roughness: 0.78, metalness: 0.08 });
    const darkThroatMat = new THREE.MeshBasicMaterial({ color: 0x020000 });
    const toothMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.45 });

    rig.legLPivot.clear();
    rig.legRPivot.clear();
    rig.bodyPivot.clear();
    rig.bodyPivot.position.y = 0;

    // Thân giun đỏ khổng lồ
    const wormTrunk = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.65, 2.25, 12), fleshMat);
    wormTrunk.position.y = 1.12;
    wormTrunk.castShadow = true;
    rig.bodyPivot.add(wormTrunk);

    // 6 chân nhỏ xíu bên hông
    const tinyLegs = [];
    for (let row = 0; row < 3; row++) {
      [-1, 1].forEach((side) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.32, 0.32), fleshMat);
        leg.position.set(side * 1.55, 0.42 + row * 0.55, 0.25);
        rig.bodyPivot.add(leg);
        tinyLegs.push({ mesh: leg, side, idx: row });
      });
    }

    // Vòng miệng khổng lồ có 18 chiếc răng có thể đóng mở nhai!
    const mawCollar = new THREE.Group();
    mawCollar.position.set(0, 3.35, 0.15);
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.42, 10, 18), fleshMat);
    const throatBack = new THREE.Mesh(new THREE.CircleGeometry(1.58, 16), darkThroatMat);
    throatBack.position.z = -0.35;
    mawCollar.add(outerRing, throatBack);

    const mawTeeth = [];
    const mawToothGeo = new THREE.ConeGeometry(0.14, 0.62, 4);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const t = new THREE.Mesh(mawToothGeo, toothMat);
      t.position.set(Math.cos(a) * 1.38, Math.sin(a) * 1.38, 0.12);
      t.rotation.z = a + Math.PI / 2;
      mawCollar.add(t);
      mawTeeth.push({ mesh: t, ang: a });
    }

    // LƯỠI ĐỎ 3D BÊN TRONG MIỆNG (CÓ THỂ PHÓNG DÀI RA QUẤT ROI M1 HIT 4!)
    const tonguePivot = new THREE.Group();
    tonguePivot.position.set(0, -0.45, 0.05);
    const tongueMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.22, 1.4),
      new THREE.MeshBasicMaterial({ color: 0xdc2626 })
    );
    tongueMesh.position.z = 0.6;
    tonguePivot.add(tongueMesh);
    tonguePivot.visible = false;
    mawCollar.add(tonguePivot);

    rig.bodyPivot.add(mawCollar);

    // Mặt đỏ-đen nằm sâu bên trong khoang miệng
    rig.headPivot.clear();
    rig.headPivot.position.set(0, 3.35, -0.05);
    rig.bodyPivot.add(rig.headPivot);

    const innerFacePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.15, 2.15),
      new THREE.MeshBasicMaterial({ map: faceTex, transparent: true })
    );
    innerFacePlane.position.z = 0.05;
    rig.headPivot.add(innerFacePlane);

    // 2 Bàn tay 5 ngón to khổng lồ với các ngón cử động xòe/nắm
    function rebuildGiantHandArm(armPivot, sideX) {
      armPivot.clear();
      armPivot.position.set(sideX * 1.72, 2.15, 0.1);
      rig.bodyPivot.add(armPivot);

      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.35, 0.66), fleshMat);
      upper.position.set(sideX * 0.25, -0.55, 0.25);
      upper.rotation.z = -sideX * 0.35;
      upper.rotation.x = -0.35;

      const palmGroup = new THREE.Group();
      palmGroup.position.set(sideX * 0.55, -1.05, 0.85);
      const palm = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 0.45), fleshMat);
      palmGroup.add(palm);

      const fingers = [];
      for (let f = -2; f <= 2; f++) {
        const finger = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.72, 5), fleshMat);
        finger.position.set(f * 0.24, 0.68 - Math.abs(f) * 0.08, 0.05);
        finger.rotation.z = -f * 0.22;
        palmGroup.add(finger);
        fingers.push(finger);
      }
      armPivot.add(upper, palmGroup);
      return fingers;
    }
    rig.fingersL = rebuildGiantHandArm(rig.armLPivot, -1);
    rig.fingersR = rebuildGiantHandArm(rig.armRPivot, 1);

    rig.tinyLegs = tinyLegs;
    rig.mawCollar = mawCollar;
    rig.mawTeeth = mawTeeth;
    rig.tonguePivot = tonguePivot;
    return rig;
  }

  // 4. ĐĂNG KÝ THE MAW REWORKED VÀO GAME
  registerCharacter({
    id: 'themaw',
    name: 'The Maw',
    role: 'Abyssal Worm / Lifesteal Tank',
    difficulty: '★★★☆☆ (Trung bình - Độn thổ & Hầm Nuốt)',
    maxHp: 1260,
    speed: 11.8,
    hurtRadius: 1.36,
    m1Range: 5.4,
    m1Damages: [25, 27, 29, 42],
    m1Cooldown: 0.45,
    meterTitle: 'BIOMASS (100% → Parasite Frenzy 8s)',
    lore: 'Thực thể Cấp 6 bước ra từ Lỗ Sâu (Wormhole Incident) rơi xuống nhà máy thịt. Mang thân giun đỏ khổng lồ với 6 chân nhỏ, 2 bàn tay 5 ngón khổng lồ và vòng miệng răng cưa nuốt chửng nạn nhân vào đường hầm ký sinh.',
    passives: [
      { name: 'Flesh Replication → Parasite Frenzy (8s)', desc: 'Đánh trúng tích Biomass. Đạt 100% kích hoạt Frenzy 8s: thân phồng to +10%, +15% Sát thương và +25% Hút Máu!' },
      { name: 'The Maw\'s Hunger', desc: 'Khi vừa kéo/kẹt đối thủ vào hàm bằng [2] hoặc [3], chiêu [1] Blood Drain gây +20% DMG & hút gấp đôi lượng máu hồi!' },
      { name: 'Worm Carapace (50% KB Resist)', desc: 'Thân giun nặng nề giảm 50% lực đẩy lùi nhận vào và có tầm vả bàn tay khổng lồ 5.4m.' }
    ],
    m1Desc: 'Parasite Palms (4 Hit): Vả 5 vết cào máu trái → Cào phải → Xoắn thân giun mũi khoan → Phóng Lưỡi Đỏ quất roi gây Bleed 2.5s (25 → 27 → 29 → 42 DMG).',
    skills: [
      { key: '1', name: 'Blood Drain', cd: 7.5, desc: 'Phóng Dải Mạch Máu Co Giật dài 12m hút sinh lực từng nhịp tim: gây 62 DMG (75 DMG nếu địch vừa kẹt hàm) & hồi +42 HP (+65 HP khi Frenzy) (Wiki).' },
      { key: '2', name: 'Devil\'s Clutches', cd: 10.5, desc: 'Cắm 2 tay xuống đất tạo sương mù đỏ (8.5m), triệu hồi 2 Bàn Tay Khổng Lồ (4m) kẹp sập kéo thẳng địch vào miệng gây 68 DMG + Stun 1.1s (Wiki)!' },
      { key: '3', name: 'Disdain', cd: 11, desc: 'Độn thổ chui xuống lòng đất rồi trồi vọt thẳng lên phá nát mặt đất (7.0m), gây 78 DMG, Stun 0.65s & kẹt địch trước Hàm (Wiki)!' },
      { key: '4', name: 'Devour', cd: 14.5, desc: 'Mở Đường Hầm Hàm Răng Xoáy 3 Lớp nuốt chửng địch gây 92 DMG & hồi +75 HP. Nếu địch ≤ 28% HP: gây 132 DMG (Xuyên Block) & hồi +130 HP (Wiki)!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildTheMawRig,
    slashColor: () => 0xdc2626,
    getDmgMult: (att) => att.custom.frenzy ? 1.15 : 1.0,
    getMeterPercent: (f) => f.custom.frenzy ? Math.round((f.custom.frenzyTimer / 8) * 100) : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.frenzy ? `FRENZY (${f.custom.frenzyTimer.toFixed(1)}s)` : `${Math.round(f.meter)}% BIOMASS`,

    getM1HitOpts: (att, step) => ({
      bleed: step === 4 ? 2.5 : 0,
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 8.5 : 2.0
    }),
    onM1Hit: (att, def, step, api) => {
      addBiomass(att, step === 4 ? 12 : 7, api);
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.36;
      if (step === 1) spawnClawTears(api, att.pos, att.yaw, 0.45, 1.05);
      else if (step === 2) spawnClawTears(api, att.pos, att.yaw, -0.45, 1.05);
      else if (step === 3) {
        spawnClawTears(api, att.pos, att.yaw, 0.75, 1.2);
        spawnClawTears(api, att.pos, att.yaw, -0.75, 1.2);
      } else if (step === 4) {
        spawnBloodShards(api, att.pos, 9);
      }
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const dmgMult = att.custom.frenzy ? 1.15 : 1.0;
      const healMult = att.custom.frenzy ? 1.25 : 1.0;

      if (idx === 0) {
        // [1] Blood Drain (Dải mạch máu sống co giật)
        att.animAction = 'drain';
        att.animTimer = 0.55;
        att.custom.skillAnim = 'drain';
        att.custom.skillTime = 0;
        api.AudioFX.ink();
        if (def && api.isHitInCone(att, def, 12.5, 0.1)) {
          veinSiphonObj.group.visible = true;
          activeVFX.push({ type: 'veinsiphon', att, def, age: 0, dur: 0.55 });
          const hungry = (att.custom.mawTrappedTimer || 0) > 0;
          const dmg = (hungry ? 75 : 62) * dmgMult;
          const heal = Math.round((hungry ? 78 : 42) * healMult);
          att.hp = Math.min(att.maxHp, att.hp + heal);
          api.applyHit(att, def, dmg, { bleed: 2.0, kb: 2 }, hungry ? `Maw Siphon (+${heal} HP!)` : `Blood Drain (+${heal} HP)`);
          spawnBloodShards(api, def.pos, 8);
          addBiomass(att, 16, api);
        }
      } else if (idx === 1) {
        // [2] The Devil's Clutches (Cắm 2 tay xuống đất -> 2 Bàn Tay Khổng Lồ trồi từ sương đỏ kẹp sập!)
        att.animAction = 'fog';
        att.animTimer = 0.58;
        att.custom.skillAnim = 'fog';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        const fogPos = att.pos.clone().addScaledVector(fwd, 5.2); fogPos.y = 0;
        clutchesHandsObj.group.position.copy(fogPos);
        clutchesHandsObj.group.rotation.y = att.yaw;
        clutchesHandsObj.group.visible = true;
        activeVFX.push({ type: 'clutcheshands', age: 0, dur: 0.95 });

        setTimeout(() => {
          if (att.hp <= 0 || !def || def.hp <= 0) return;
          if (fogPos.distanceTo(def.pos) <= 6.2) {
            api.AudioFX.heavyHit();
            api.applyHit(att, def, 68 * dmgMult, { slow: 2.2, slowFactor: 0.35, stun: 1.1, kb: 0 }, 'Devil\'s Clutches!');
            pullIntoMaw(att, def, api);
            addBiomass(att, 18, api);
          }
        }, 360);
      } else if (idx === 2) {
        // [3] Disdain (Giun độn thổ chui xuống đất rồi phá đất trồi vọt lên!)
        att.animAction = 'disdain';
        att.animTimer = 0.72;
        att.custom.skillAnim = 'disdain';
        att.custom.skillTime = 0;
        api.AudioFX.heavyHit();
        att.vel.x = fwd.x * 16; att.vel.z = fwd.z * 16;
        setTimeout(() => {
          if (att.hp <= 0) return;
          api.AudioFX.stomp();
          breachCraterObj.group.position.set(att.pos.x, 0, att.pos.z);
          breachCraterObj.group.visible = true;
          activeVFX.push({ type: 'breach', age: 0, dur: 0.65 });
          spawnBloodShards(api, att.pos, 12);
          if (def && att.pos.distanceTo(def.pos) <= 7.2) {
            api.applyHit(att, def, 78 * dmgMult, { stun: 0.65, kb: 0 }, 'Disdain: Worm Breach!');
            def.vel.y = 10.5;
            pullIntoMaw(att, def, api);
            addBiomass(att, 18, api);
          }
        }, 300);
      } else if (idx === 3) {
        // [4] Devour (Mở Đường Hầm Hàm Răng Xoáy 3 Lớp nuốt chửng!)
        att.animAction = 'mdevour';
        att.animTimer = 0.75;
        att.custom.skillAnim = 'mdevour';
        att.custom.skillTime = 0;
        att.vel.x = fwd.x * 22; att.vel.z = fwd.z * 22;
        api.AudioFX.slash();
        wormholeTunnelObj.group.position.copy(att.pos);
        wormholeTunnelObj.group.visible = true;
        activeVFX.push({ type: 'wormhole', att, age: 0, dur: 0.75 });

        setTimeout(() => {
          if (att.hp <= 0 || !def || def.hp <= 0) return;
          if (att.pos.distanceTo(def.pos) <= 6.4) {
            const isLow = (def.hp / def.maxHp) <= 0.28;
            const dmg = (isLow ? 132 : 92) * dmgMult;
            const heal = Math.round((isLow ? 130 : 75) * healMult);
            att.hp = Math.min(att.maxHp, att.hp + heal);
            api.AudioFX.stomp();
            spawnBloodShards(api, def.pos, 15);
            api.applyHit(att, def, dmg, {
              bleed: 3.0, stun: 0.6, kb: 9, ignoreBlock: isLow
            }, isLow ? `WORMHOLE DEVOUR (+${heal} HP!)` : `Devour (+${heal} HP)`);
            addBiomass(att, 24, api);
          }
        }, 240);
      }
    },

    onTakeDamage: (def) => {
      def.vel.x *= 0.5;
      def.vel.z *= 0.5;
    },

    onNetEvent: (f, other, payload, api) => {
      ensurePools(api);
      if (payload?.type === 'MAW_FRENZY') {
        f.custom.frenzy = true; f.custom.frenzyTimer = 8.0; f.phase2 = true;
        f.rig.root.scale.setScalar(1.10);
      } else if (payload?.type === 'MAW_PULL' && payload.pos && other) {
        other.pos.x = payload.pos[0]; other.pos.z = payload.pos[2];
      }
    },

    // ANIMATION ĐỘC BẢN: RĂNG NHAI + LƯỠI ROI + GIUN XOẮN + ĐỘN THỔ + ĐƯỜNG HẦM
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateMawVFX(dt, api);
      }

      const rig = f.rig;
      rig.bodyPivot.position.y = 0;
      rig.mawCollar.scale.setScalar(1.0);
      rig.mawCollar.position.set(0, 3.35, 0.15);
      rig.tonguePivot.visible = false;

      if (f.custom.mawTrappedTimer > 0) f.custom.mawTrappedTimer -= dt;
      if (f.custom.frenzy) {
        f.custom.frenzyTimer -= dt;
        f.meter = Math.max(0, (f.custom.frenzyTimer / 8) * 100);
        if (f.custom.frenzyTimer <= 0) {
          f.custom.frenzy = false; f.phase2 = false; f.meter = 0;
          rig.root.scale.setScalar(1.0);
          api.addToast('Parasite Frenzy kết thúc.', '#ef4444');
        }
      }

      // Chân nhỏ ngọ nguậy & 18 răng quanh miệng nhai nhẹ liên tục
      const isMoving = f.vel.lengthSq() > 1.0;
      const legSpd = isMoving ? 18 : 5;
      rig.tinyLegs.forEach((l) => {
        l.mesh.rotation.y = Math.sin(timeNow * legSpd + l.idx * 1.6) * 0.45 * l.side;
      });
      const chomp = 1.32 + Math.sin(timeNow * (f.custom.frenzy ? 14 : 5)) * 0.10;
      rig.mawTeeth.forEach((t) => {
        t.mesh.position.x = Math.cos(t.ang) * chomp;
        t.mesh.position.y = Math.sin(t.ang) * chomp;
      });

      rig.headPivot.rotation.set(0, 0, Math.sin(timeNow * 6) * 0.08);

      if (f.blocking) {
        rig.armLPivot.rotation.set(-0.9, -0.8, 0.3);
        rig.armRPivot.rotation.set(-0.9, 0.8, -0.3);
        return;
      }

      // 1) M1: Cào 2 bàn tay -> Xoắn lộn giun -> Phóng lưỡi đỏ quất roi!
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const pw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;
        if (s === 1) {
          rig.bodyPivot.rotation.y = 0.65 * pw; rig.armLPivot.rotation.x = -1.3 * pw; rig.armLPivot.rotation.y = -0.9 * pw;
        } else if (s === 2) {
          rig.bodyPivot.rotation.y = -0.65 * pw; rig.armRPivot.rotation.x = -1.3 * pw; rig.armRPivot.rotation.y = 0.9 * pw;
        } else if (s === 3) {
          // Xoắn lộn thân giun 360 độ như mũi khoan!
          rig.bodyPivot.rotation.z = p * Math.PI * 2;
          rig.armLPivot.rotation.z = -0.8; rig.armRPivot.rotation.z = 0.8;
        } else if (s === 4) {
          // Phóng Lưỡi Đỏ 3D quất thẳng từ trong miệng ra!
          rig.bodyPivot.rotation.x = 0.45 * pw;
          rig.mawCollar.position.z = 0.15 + pw * 1.1;
          rig.tonguePivot.visible = true;
          rig.tonguePivot.scale.z = 0.5 + pw * 2.8;
        }
        return;
      }

      // 2) Skill Animations Độc Bản
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'drain') {
          // Giơ tay phải hút máu, tay trái ôm bụng giun co giật theo nhịp tim
          rig.armRPivot.rotation.x = -1.45;
          rig.armLPivot.rotation.y = -0.6;
          rig.bodyPivot.rotation.x = -0.25 + Math.sin(st * 24) * 0.08;
          return;
        }
        if (f.custom.skillAnim === 'fog') {
          // Cắm thẳng 2 cánh tay xuống lòng đất để bàn tay trồi lên dưới chân địch!
          rig.bodyPivot.rotation.x = 0.65;
          rig.armLPivot.rotation.x = 0.35; rig.armRPivot.rotation.x = 0.35;
          return;
        }
        if (f.custom.skillAnim === 'disdain') {
          // Độn thổ chìm xuống lòng đất (0.3s đầu) rồi trồi vọt thẳng lên!
          if (st < 0.30) {
            rig.bodyPivot.position.y = -(st / 0.30) * 2.2;
          } else {
            const breach = Math.sin(Math.min(1, (st - 0.30) / 0.36) * Math.PI);
            rig.bodyPivot.position.y = breach * 2.6;
            rig.bodyPivot.rotation.x = -0.25 * breach;
          }
          return;
        }
        if (f.custom.skillAnim === 'mdevour') {
          // Phóng đại vòng miệng & Đẩy 2 bàn tay nhét địch vào Đường Hầm Răng!
          const sc = 1.0 + Math.sin(Math.min(1, st / 0.65) * Math.PI) * 0.65;
          rig.mawCollar.scale.setScalar(sc);
          rig.armLPivot.rotation.x = -1.4; rig.armRPivot.rotation.x = -1.4;
          rig.armLPivot.rotation.y = -0.5; rig.armRPivot.rotation.y = 0.5;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Idle / Slither
      const sway = Math.sin(timeNow * (isMoving ? 10 : 2.6)) * 0.14;
      rig.bodyPivot.rotation.z = isMoving ? Math.sin(timeNow * 10) * 0.08 : 0;
      rig.armLPivot.rotation.set(sway, 0, -0.15);
      rig.armRPivot.rotation.set(-sway, 0, 0.15);
    },

    updateAI: (bot, target, dist) => {
      if (dist < 6.0 && bot.cds[3] <= 0 && (bot.hp < bot.maxHp * 0.7 || (target.hp / target.maxHp) <= 0.3)) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.4; return true;
      }
      if (dist < 6.8 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true;
      }
      if (dist < 9.5 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.1; return true;
      }
      if (dist < 11.5 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true;
      }
      return false;
    }
  });
})();