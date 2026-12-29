/* ============================================================
   ARTIFICIAL DIVINITY — TUI WIKI & LORE ACCURATE (MECHANICAL, ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="artificialdivinity.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm ảnh 2 tên "artificial_face.png"
    vào cùng thư mục để tự động cắt nền và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT THÉP XÁM LOANG MÁU ĐỎ, MẮT ĐỎ & MIỆNG ĐEN (CHUẨN ẢNH #2)
  function createArtificialFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#060608';
    ctx.fillRect(0, 0, 512, 512);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(126, 44);
    ctx.quadraticCurveTo(256, 26, 386, 46);
    ctx.quadraticCurveTo(445, 115, 438, 175);
    ctx.quadraticCurveTo(478, 222, 448, 282);
    ctx.quadraticCurveTo(400, 405, 305, 466);
    ctx.quadraticCurveTo(252, 490, 185, 462);
    ctx.quadraticCurveTo(96, 385, 62, 265);
    ctx.quadraticCurveTo(44, 198, 82, 148);
    ctx.closePath();
    ctx.clip();

    // Nền kim loại xám xỉn tối
    const mg = ctx.createRadialGradient(256, 240, 30, 256, 256, 235);
    mg.addColorStop(0, '#52525b');
    mg.addColorStop(0.7, '#3f3f46');
    mg.addColorStop(1, '#18181b');
    ctx.fillStyle = mg;
    ctx.fillRect(0, 0, 512, 512);

    // Vết rỉ sét & máu đỏ sẫm loang lổ trên trán & má (Ảnh #2)
    const stains = ['#7f1d1d', '#991b1b', '#450a0a', '#27272a', '#6b1414'];
    for (let i = 0; i < 150; i++) {
      ctx.fillStyle = stains[Math.floor(Math.random() * stains.length)];
      ctx.globalAlpha = 0.35 + Math.random() * 0.45;
      ctx.beginPath();
      ctx.ellipse(Math.random() * 512, Math.random() * 512, 10 + Math.random() * 28, 8 + Math.random() * 22, Math.random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // Viền đầu & sống mũi thép
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(246, 155); ctx.quadraticCurveTo(222, 205, 202, 218);
    ctx.quadraticCurveTo(238, 234, 272, 220);
    ctx.stroke();

    // Hai hốc mắt đen kịt với đồng tử ĐỎ CAM RỰC (Ảnh #2)
    function drawMachineEye(cx, cy) {
      ctx.fillStyle = '#030304';
      ctx.beginPath(); ctx.ellipse(cx, cy, 42, 34, 0, 0, Math.PI * 2); ctx.fill();
      const rg = ctx.createRadialGradient(cx, cy, 2, cx, cy, 20);
      rg.addColorStop(0, '#fca5a5');
      rg.addColorStop(0.45, '#dc2626');
      rg.addColorStop(1, 'rgba(220,38,38,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
    }
    drawMachineEye(178, 154);
    drawMachineEye(328, 148);

    // Miệng đen khổng lồ há rộng
    ctx.fillStyle = '#020203';
    ctx.beginPath();
    ctx.moveTo(86, 208);
    ctx.quadraticCurveTo(238, 290, 412, 205);
    ctx.quadraticCurveTo(372, 442, 222, 448);
    ctx.quadraticCurveTo(106, 420, 86, 208);
    ctx.closePath();
    ctx.fill();

    return c;
  }

  // Texture Thép Diamond Plate đen xám (Chuẩn 100% Ảnh #1 & Wiki!)
  function createDiamondPlateTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#141418';
    ctx.fillRect(0, 0, 256, 256);

    const step = 32;
    for (let y = 0; y < 256; y += step) {
      for (let x = 0; x < 256; x += step) {
        const alt = ((x / step + y / step) % 2 === 0);
        ctx.save();
        ctx.translate(x + step / 2, y + step / 2);
        ctx.rotate(alt ? Math.PI / 4 : -Math.PI / 4);
        ctx.fillStyle = '#3f3f46';
        ctx.beginPath(); ctx.ellipse(0, 0, 10, 3.6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#71717a';
        ctx.beginPath(); ctx.ellipse(-1.5, -1, 7, 1.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
    return new THREE.CanvasTexture(c);
  }

  const faceCanvas = createArtificialFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  const diamondTex = createDiamondPlateTex();
  diamondTex.wrapS = diamondTex.wrapT = THREE.RepeatWrapping;
  diamondTex.repeat.set(1.5, 1.5);

  (function tryLoadRealFace() {
    if (location.protocol === 'file:') return;
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const tmp = document.createElement('canvas'); tmp.width = 512; tmp.height = 512;
        const tctx = tmp.getContext('2d'); tctx.drawImage(img, 0, 0, 512, 512);
        const im = tctx.getImageData(0, 0, 512, 512); const d = im.data;
        const visited = new Uint8Array(512 * 512);
        const stack = [0, 511, 511 * 512, 512 * 512 - 1];
        while (stack.length > 0) {
          const idx = stack.pop();
          if (visited[idx]) continue; visited[idx] = 1;
          const p = idx * 4;
          if (d[p] < 25 && d[p + 1] < 25 && d[p + 2] < 25) {
            d[p] = 6; d[p + 1] = 6; d[p + 2] = 8;
            const x = idx % 512, y = (idx / 512) | 0;
            if (x > 0) stack.push(idx - 1); if (x < 511) stack.push(idx + 1);
            if (y > 0) stack.push(idx - 512); if (y < 511) stack.push(idx + 512);
          }
        }
        tctx.putImageData(im, 0, 0);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-artificial img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'artificial_face.png';
  })();

  // 2. OBJECT POOLS CHO TOÀN BỘ EFFECT CÔNG NGHIỆP / THẦN TÍNH (NO SPHERES, ZERO POINTLIGHT)
  let poolReady = false;
  const smogPool = [];
  const flamePool = [];
  const activeVFX = [];
  let mouthLaserObj = null;
  let flameConeObj = null;
  let orbitalPool = [];
  let lastVfxTime = -1;

  function createFlameJetTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const tongues = [[64, 8, 30], [36, 30, 22], [92, 28, 22]];
    for (const [tx, ty, w] of tongues) {
      const g = ctx.createLinearGradient(tx, 124, tx, ty);
      g.addColorStop(0, 'rgba(255,255,255,0.95)');
      g.addColorStop(0.35, 'rgba(249,115,22,0.88)');
      g.addColorStop(0.75, 'rgba(220,38,38,0.6)');
      g.addColorStop(1, 'rgba(220,38,38,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(tx - w, 124); ctx.lineTo(tx, ty); ctx.lineTo(tx + w, 124); ctx.closePath(); ctx.fill();
    }
    return new THREE.CanvasTexture(c);
  }
  const flameJetTex = createFlameJetTex();

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 16 Cụm Khói Bụi Đen (Octahedron thô từ 2 ống xả vai - ZERO Sphere)
    const smGeo = new THREE.DodecahedronGeometry(0.32, 0);
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0x27272a, transparent: true, opacity: 0, depthWrite: false });
      const m = new THREE.Mesh(smGeo, mat);
      m.visible = false;
      api.scene.add(m);
      smogPool.push({ mesh: m, mat, busy: false });
    }

    // B) Pool 16 Tia Lửa Đỏ-Cam
    const flGeo = new THREE.ConeGeometry(0.16, 1.25, 4);
    flGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xf97316 : 0xef4444, transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(flGeo, mat);
      m.visible = false;
      api.scene.add(m);
      flamePool.push({ mesh: m, mat, busy: false });
    }

    // C) [1] Mouth Rail-Laser (Tia Laser 2 lớp Đỏ-Cam từ miệng)
    const lGroup = new THREE.Group();
    const coreGeo = new THREE.CylinderGeometry(0.28, 0.34, 17, 6);
    coreGeo.translate(0, 8.5, 0); coreGeo.rotateX(Math.PI / 2);
    const outerGeo = new THREE.CylinderGeometry(0.68, 0.85, 17, 8, 1, true);
    outerGeo.translate(0, 8.5, 0); outerGeo.rotateX(Math.PI / 2);
    const lCore = new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 }));
    const lOuter = new THREE.Mesh(outerGeo, new THREE.MeshBasicMaterial({
      color: 0xef4444, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    const lRing = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.4, 6), new THREE.MeshBasicMaterial({ color: 0xf97316, side: THREE.DoubleSide }));
    lRing.position.z = 0.8;
    lGroup.add(lCore, lOuter, lRing);
    lGroup.visible = false;
    api.scene.add(lGroup);
    mouthLaserObj = { group: lGroup, core: lCore, outer: lOuter, ring: lRing };

    // D) [2] Arm Flamethrower (Nón Lửa Phun Rực Cháy)
    const fGroup = new THREE.Group();
    const fMat = new THREE.MeshBasicMaterial({
      map: flameJetTex, color: 0xffffff, transparent: true, opacity: 0.92,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const fPlane1 = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 8.5), fMat);
    fPlane1.rotation.x = -Math.PI / 2; fPlane1.position.z = 4.6;
    const fPlane2 = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 8.5), fMat);
    fPlane2.rotation.x = -Math.PI / 2; fPlane2.rotation.y = Math.PI / 2; fPlane2.position.z = 4.6;
    fGroup.add(fPlane1, fPlane2);
    fGroup.visible = false;
    api.scene.add(fGroup);
    flameConeObj = { group: fGroup, mat: fMat, p1: fPlane1, p2: fPlane2 };

    // E) [4] 5 Cột Laser Quỹ Đạo Đỏ (Orbital Rail-Strikes)
    const oGeo = new THREE.CylinderGeometry(0.65, 0.95, 22, 6);
    oGeo.translate(0, 11, 0);
    for (let i = 0; i < 5; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0xfef08a : 0xef4444, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(oGeo, mat);
      m.visible = false;
      api.scene.add(m);
      orbitalPool.push({ mesh: m, mat });
    }
  }

  function spawnSmogPuff(api, pos, color = 0x27272a) {
    ensurePools(api);
    const sp = smogPool.find(s => !s.busy);
    if (!sp) return;
    sp.busy = true;
    sp.mat.color.setHex(color);
    sp.mat.opacity = 0.65;
    sp.mesh.position.set(pos.x + (Math.random() - 0.5) * 0.4, pos.y, pos.z + (Math.random() - 0.5) * 0.4);
    sp.mesh.scale.setScalar(0.7);
    sp.mesh.visible = true;
    activeVFX.push({ type: 'smog', slot: sp, vy: 2.8 + Math.random() * 1.5, age: 0, dur: 0.65 });
  }

  function spawnFlameStreaks(api, pos, yaw, count = 6) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const sp = flamePool.find(s => !s.busy);
      if (!sp) break;
      sp.busy = true; sp.mat.opacity = 0.95;
      const a = yaw + (Math.random() - 0.5) * 1.4;
      sp.mesh.position.set(pos.x, pos.y + 1.6, pos.z);
      sp.mesh.rotation.set(0, a, 0);
      sp.mesh.visible = true;
      activeVFX.push({
        type: 'flame', slot: sp,
        vx: Math.sin(a) * (14 + Math.random() * 8),
        vy: 1 + Math.random() * 3.5,
        vz: Math.cos(a) * (14 + Math.random() * 8),
        age: 0, dur: 0.30
      });
    }
  }

  function triggerOverclock(f, api) {
    if (f.meter >= 100 && !f.custom.overclock) {
      f.custom.overclock = true;
      f.custom.overclockTimer = 8.0;
      f.phase2 = true;
      if (f.rig.reactorMat) { f.rig.reactorMat.color.setHex(0xf97316); }
      api.AudioFX.scream();
      api.spawnRingVFX(f.pos, 0xf97316, 0.5, 7.2, 0.45);
      api.addToast('OVERCLOCKED CORE (8s)! +15% DMG, -15% CD & Quá Tải Lò!', '#f97316');
      if (f.isLocal) api.sendCustomEvent({ type: 'AD_OVERCLOCK' });
    }
  }

  function updateADVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'smog') {
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.scale.setScalar(0.7 + t * 1.8);
        fx.slot.mesh.rotation.y += dt * 3;
        fx.slot.mat.opacity = 0.65 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'flame') {
        fx.slot.mesh.position.x += fx.vx * dt;
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.position.z += fx.vz * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'laser') {
        mouthLaserObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 3.05, fx.att.pos.z);
        mouthLaserObj.group.rotation.y = fx.yaw;
        const sc = t < 0.2 ? (t / 0.2) : (1 - (t - 0.2) / 0.8);
        mouthLaserObj.core.scale.set(sc, sc, 1);
        mouthLaserObj.outer.scale.set(sc * 1.15, sc * 1.15, 1);
        mouthLaserObj.ring.rotation.z += dt * 14;
        if (t >= 1) { mouthLaserObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'flamethrower') {
        flameConeObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 1.85, fx.att.pos.z);
        flameConeObj.group.rotation.y = fx.att.yaw;
        const flicker = 0.85 + Math.sin(fx.age * 45) * 0.18;
        flameConeObj.p1.scale.set(flicker, 1, 1);
        flameConeObj.p2.scale.set(flicker, 1, 1);
        flameConeObj.mat.opacity = 0.92 * (1 - Math.max(0, (t - 0.7) / 0.3));

        fx.tickAcc += dt;
        if (!fx.visualOnly && fx.tickAcc >= 0.17) {
          fx.tickAcc = 0;
          if (fx.def && api.isHitInCone(fx.att, fx.def, 8.8, 0.35)) {
            const mult = fx.att.custom.overclock ? 1.15 : 1.0;
            api.applyHit(fx.att, fx.def, 16 * mult, { bleed: 2.5, kb: 1.5 }, 'Flamethrower');
            if (!fx.att.custom.overclock) {
              fx.att.meter = Math.min(100, fx.att.meter + 5);
              triggerOverclock(fx.att, api);
            }
          }
        }
        if (t >= 1) { flameConeObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'rocket') {
        fx.trailAcc += dt;
        if (fx.trailAcc >= 0.07) {
          fx.trailAcc = 0;
          spawnSmogPuff(api, fx.att.pos.clone().setY(3.1), 0xf97316);
          spawnFlameStreaks(api, fx.att.pos, fx.att.yaw + Math.PI, 3);
        }
        if (!fx.hit && !fx.visualOnly && fx.def && fx.att.pos.distanceTo(fx.def.pos) <= 3.9) {
          fx.hit = true;
          const mult = fx.att.custom.overclock ? 1.15 : 1.0;
          api.AudioFX.heavyHit();
          api.applyHit(fx.att, fx.def, 72 * mult, { stun: 0.5, kb: 11 }, 'Rocket Dash!');
          spawnFlameStreaks(api, fx.def.pos, fx.att.yaw, 8);
          if (!fx.att.custom.overclock) {
            fx.att.meter = Math.min(100, fx.att.meter + 18);
            triggerOverclock(fx.att, api);
          }
        }
        if (t >= 1) activeVFX.splice(i, 1);
      } else if (fx.type === 'orbital') {
        fx.strikeAcc += dt;
        orbitalPool.forEach((o, k) => {
          o.mat.opacity = 0.85 * (1 - t);
          o.mesh.scale.set(1 - t * 0.4, 1, 1 - t * 0.4);
        });
        if (!fx.visualOnly && fx.strikeAcc >= 0.34 && fx.hitsLeft > 0) {
          fx.strikeAcc = 0;
          fx.hitsLeft--;
          api.AudioFX.shotgun();
          if (fx.def && fx.center.distanceTo(fx.def.pos) <= 7.8) {
            const mult = fx.att.custom.overclock ? 1.15 : 1.0;
            api.applyHit(fx.att, fx.def, 22 * mult, { kb: 2 }, 'Divine Rail-Strike');
          }
        }
        if (!fx.reactorBoom && t >= 0.88) {
          fx.reactorBoom = true;
          api.AudioFX.stomp();
          api.spawnRingVFX(fx.center, 0xef4444, 0.8, 8.2, 0.45);
          spawnFlameStreaks(api, fx.center, 0, 12);
          if (!fx.visualOnly && fx.def && fx.center.distanceTo(fx.def.pos) <= 7.8) {
            const dmg = fx.att.custom.overclock ? 82 : 65;
            api.applyHit(fx.att, fx.def, dmg, { kb: 13.5, stun: 0.45, ignoreBlock: !!fx.att.custom.overclock }, 'REACTOR MELTDOWN!');
          }
        }
        if (t >= 1) { orbitalPool.forEach(o => { o.mesh.visible = false; }); activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #1 (THÉP DIAMOND PLATE + 2 ỐNG XẢ VAI + LÒ NGỰC)
  function buildArtificialRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x18181c,
      headColor: 0x060608,
      torsoW: 1.44, torsoH: 1.48, torsoD: 0.78,
      legW: 0.64, legH: 1.42,
      armW: 0.56, armH: 1.38,
      headSize: 1.14,
      neckHeight: 0.54,
      faceCanvas
    });

    const plateMat = new THREE.MeshStandardMaterial({
      map: diamondTex, roughness: 0.45, metalness: 0.65
    });
    rig.bodyPivot.traverse((o) => { if (o.isMesh && o.parent === rig.bodyPivot) o.material = plateMat; });
    rig.armLPivot.traverse((o) => { if (o.isMesh) o.material = plateMat; });
    rig.armRPivot.traverse((o) => { if (o.isMesh) o.material = plateMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = plateMat; });
    rig.legRPivot.traverse((o) => { if (o.isMesh) o.material = plateMat; });

    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) {
        o.material[4].map = faceTex;
        o.material[4].needsUpdate = true;
      }
    });

    // HAI ỐNG XẢ KHÓI TRÊN VAI (CHUẨN ẢNH #1 & WIKI!)
    const pipeMat = new THREE.MeshStandardMaterial({ color: 0x08080a, metalness: 0.7, roughness: 0.4 });
    const pipeRimMat = new THREE.MeshBasicMaterial({ color: 0x991b1b });
    function makeExhaust(sideX) {
      const pg = new THREE.Group();
      pg.position.set(sideX * 0.96, rig.torsoH, -0.08);
      const stack = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.95, 0.26), pipeMat);
      stack.position.y = 0.45;
      const rim = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.12, 0.29), pipeRimMat);
      rim.position.y = 0.92;
      pg.add(stack, rim);
      rig.bodyPivot.add(pg);
      return pg;
    }
    rig.pipeL = makeExhaust(-1);
    rig.pipeR = makeExhaust(1);

    // LÒ PHẢN ỨNG THẦN TÍNH Ở GIỮA NGỰC
    const reactorMat = new THREE.MeshBasicMaterial({ color: 0x991b1b });
    const reactor = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.10), reactorMat);
    reactor.position.set(0, rig.torsoH * 0.56, 0.38);
    rig.bodyPivot.add(reactor);
    rig.reactorMat = reactorMat;

    // Nòng Súng Phun Lửa ở tay trái/phải khi dùng Skill 2
    const nozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.22, 0.75, 8),
      new THREE.MeshStandardMaterial({ color: 0x27272a, metalness: 0.8 })
    );
    nozzle.rotation.x = Math.PI / 2;
    nozzle.position.set(0, -rig.armH + 0.15, 0.45);
    nozzle.visible = false;
    rig.armLPivot.add(nozzle);
    rig.nozzle = nozzle;

    return rig;
  }

  // 4. ĐĂNG KÝ ARTIFICIAL DIVINITY VÀO GAME
  registerCharacter({
    id: 'artificial',
    name: 'Artificial Divinity',
    role: 'Heavy Mech / Reactor Tank',
    difficulty: '★★★☆☆ (Trung bình - Áp suất & Khóa tầm)',
    maxHp: 1240,
    speed: 12.0,
    hurtRadius: 1.18,
    m1Range: 4.7,
    m1Damages: [25, 26, 28, 42],
    m1Cooldown: 0.41,
    meterTitle: 'FURNACE PRESSURE (100% → Overclocked 8s)',
    lore: '"Cỗ máy chỉ được tạo ra để làm vật chứa cho tinh hoa của một vị Thần, vậy tại sao nó lại cảm thấy... sống động đến thế?" — Được rèn từ thép Diamond Plate với hai ống xả khói đen trên vai, Artificial Divinity thiêu đốt kẻ thù bằng súng phun lửa, laser từ miệng và lò phản ứng thần tính.',
    passives: [
      { name: 'Divine Vessel Armor (Wiki)', desc: 'Thân thép Diamond Plate giảm 10% mọi sát thương nhận vào (cân bằng bằng tốc độ chậm & không tự hồi máu).' },
      { name: 'Furnace Pressure → Overclock (Wiki)', desc: 'Đánh trúng tích PSI. Đạt 100% kích hoạt Overclocked Core (8s): +15% Sát thương, -15% Hồi chiêu và bùng đỏ lò ngực!' },
      { name: 'Industrial Exhaust', desc: 'Hai ống xả khói trên vai liên tục nhả khói đen (0 lag) và gập ra sau làm động cơ phản lực cho Rocket Dash.' }
    ],
    m1Desc: 'Hydraulic Punches (4 Hit): Đấm piston phải → Móc thép trái → Đấm kép ống khói → Búa Thủy Lực 2 tay (25 → 26 → 28 → 42 DMG).',
    skills: [
      { key: '1', name: 'Mouth Laser', cd: 8, desc: 'Ngửa đầu há miệng đen bắn Tia Laser Đỏ-Cam dài 17m xuyên thẳng gây 80 DMG & đẩy lùi (Wiki).' },
      { key: '2', name: 'Flamethrower', cd: 9.5, desc: 'Biến tay thành súng phun lửa quét nón lửa rực cháy (8.5m) gây 16 × 5 = 80 DMG + thiêu đốt Bleed 2.5s (Wiki).' },
      { key: '3', name: 'Rocket Dash', cd: 10, desc: 'Hai ống khói vai gập ra sau bùng lửa đẩy lao vút tới trước húc thép gây 72 DMG + Stun 0.5s (Wiki).' },
      { key: '4', name: 'Reactor Meltdown', cd: 15, desc: 'Mở lò phản ứng ngực gọi 5 Tia Quỹ Đạo Đỏ (22 × 3) rồi kích nổ 65 DMG (82 DMG khi Overclock) diện rộng 7.5m!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildArtificialRig,
    slashColor: () => 0xf97316,
    modifyIncomingDmg: (def, rawDmg) => rawDmg * 0.90, // Heavy Armor -10% damage taken
    getDmgMult: (att) => att.custom.overclock ? 1.15 : 1.0,
    getCdMult: (att) => att.custom.overclock ? 0.85 : 1.0,
    getMeterPercent: (f) => f.custom.overclock ? Math.round((f.custom.overclockTimer / 8) * 100) : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.overclock ? `OVERCLOCKED (${f.custom.overclockTimer.toFixed(1)}s)` : `${Math.round(f.meter)}% PSI`,

    getM1HitOpts: (att, step) => ({
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 10 : 2.5
    }),
    onM1Hit: (att, def, step, api) => {
      if (!att.custom.overclock) {
        att.meter = Math.min(100, att.meter + (step === 4 ? 12 : 7));
        triggerOverclock(att, api);
      }
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.35;
      if (step === 3 || step === 4) {
        spawnSmogPuff(api, att.pos.clone().setY(3.3), 0x3f3f46);
        spawnFlameStreaks(api, att.pos, att.yaw, step === 4 ? 8 : 4);
      }
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const mult = att.custom.overclock ? 1.15 : 1.0;

      if (idx === 0) {
        // [1] Mouth Rail-Laser
        att.animAction = 'mlaser';
        att.animTimer = 0.48;
        att.custom.skillAnim = 'mlaser';
        att.custom.skillTime = 0;
        api.AudioFX.shotgun();
        mouthLaserObj.group.position.set(att.pos.x, att.pos.y + 3.05, att.pos.z);
        mouthLaserObj.group.rotation.y = att.yaw;
        mouthLaserObj.group.visible = true;
        activeVFX.push({ type: 'laser', att, yaw: att.yaw, age: 0, dur: 0.42 });

        if (def && api.isHitInCone(att, def, 17.0, 0.55)) {
          api.applyHit(att, def, 80 * mult, { kb: 9.5, stun: 0.3 }, 'Mouth Rail-Laser!');
          spawnFlameStreaks(api, def.pos, att.yaw, 9);
          if (!att.custom.overclock) { att.meter = Math.min(100, att.meter + 18); triggerOverclock(att, api); }
        }
      } else if (idx === 1) {
        // [2] Arm Flamethrower
        att.animAction = 'flamer';
        att.animTimer = 0.85;
        att.custom.skillAnim = 'flamer';
        att.custom.skillTime = 0;
        att.rig.nozzle.visible = true;
        setTimeout(() => { if (att.rig.nozzle) att.rig.nozzle.visible = false; }, 880);
        api.AudioFX.scream();
        flameConeObj.group.position.set(att.pos.x, att.pos.y + 1.85, att.pos.z);
        flameConeObj.group.rotation.y = att.yaw;
        flameConeObj.group.visible = true;
        activeVFX.push({ type: 'flamethrower', att, def, tickAcc: 0.1, age: 0, dur: 0.85 });
        if (att.isLocal) api.sendCustomEvent({ type: 'AD_FLAME' });
      } else if (idx === 2) {
        // [3] Exhaust Rocket Dash
        att.animAction = 'rocket';
        att.animTimer = 0.50;
        att.custom.skillAnim = 'rocket';
        att.custom.skillTime = 0;
        att.vel.x = fwd.x * 30; att.vel.z = fwd.z * 30;
        api.AudioFX.stomp();
        activeVFX.push({ type: 'rocket', att, def, hit: false, trailAcc: 0, age: 0, dur: 0.48 });
      } else if (idx === 3) {
        // [4] Reactor Annihilation (5 Orbital Rail-Strikes + Reactor Explosion!)
        att.animAction = 'reactor';
        att.animTimer = 1.1;
        att.custom.skillAnim = 'reactor';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        const center = att.pos.clone(); center.y = 0;
        orbitalPool.forEach((o, k) => {
          const a = (k / 5) * Math.PI * 2;
          const dist = k === 0 ? 0 : 4.6;
          o.mesh.position.set(center.x + Math.cos(a) * dist, 0, center.z + Math.sin(a) * dist);
          o.mat.opacity = 0.85;
          o.mesh.visible = true;
        });
        activeVFX.push({ type: 'orbital', att, def, center, strikeAcc: 0.25, hitsLeft: 3, reactorBoom: false, age: 0, dur: 1.12 });
        if (att.isLocal) api.sendCustomEvent({ type: 'AD_ORBITAL', pos: center.toArray() });
      }
    },

    onNetEvent: (f, other, payload, api) => {
      ensurePools(api);
      if (payload?.type === 'AD_OVERCLOCK') {
        f.custom.overclock = true; f.custom.overclockTimer = 8.0; f.phase2 = true;
        if (f.rig.reactorMat) f.rig.reactorMat.color.setHex(0xf97316);
      } else if (payload?.type === 'AD_FLAME') {
        flameConeObj.group.visible = true;
        activeVFX.push({ type: 'flamethrower', att: f, def: other, visualOnly: true, tickAcc: 0, age: 0, dur: 0.85 });
      } else if (payload?.type === 'AD_ORBITAL' && payload.pos) {
        const c = new api.THREE.Vector3().fromArray(payload.pos);
        orbitalPool.forEach((o, k) => {
          const a = (k / 5) * Math.PI * 2;
          const dist = k === 0 ? 0 : 4.6;
          o.mesh.position.set(c.x + Math.cos(a) * dist, 0, c.z + Math.sin(a) * dist);
          o.mat.opacity = 0.85; o.mesh.visible = true;
        });
        activeVFX.push({ type: 'orbital', att: f, def: other, center: c, visualOnly: true, strikeAcc: 0, hitsLeft: 0, reactorBoom: true, age: 0, dur: 1.12 });
      }
    },

    // ANIMATION CƠ KHÍ THỦY LỰC & ỐNG XẢ KHÓI VAI
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateADVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 1.42;
      rig.bodyPivot.position.y = baseH;

      // Quản lý Overclock 8s
      if (f.custom.overclock) {
        f.custom.overclockTimer -= dt;
        f.meter = Math.max(0, (f.custom.overclockTimer / 8) * 100);
        if (f.custom.overclockTimer <= 0) {
          f.custom.overclock = false; f.phase2 = false; f.meter = 0;
          if (rig.reactorMat) rig.reactorMat.color.setHex(0x991b1b);
          api.addToast('Overclocked Core nguội lại.', '#f97316');
        }
      }

      // Xả khói đen định kỳ từ 2 ống khói vai (Siêu nhẹ vì dùng pool)
      f.custom.smokeAcc = (f.custom.smokeAcc || 0) + dt;
      if (f.custom.smokeAcc >= (f.custom.overclock ? 0.25 : 0.65)) {
        f.custom.smokeAcc = 0;
        const side = Math.random() > 0.5 ? 1 : -1;
        const pipePos = f.pos.clone().add(new api.THREE.Vector3(Math.cos(f.yaw) * side * 0.9, 3.85, -Math.sin(f.yaw) * side * 0.9));
        spawnSmogPuff(api, pipePos, f.custom.overclock ? 0x7f1d1d : 0x27272a);
      }

      // Reset góc 2 ống khói trên vai
      rig.pipeL.rotation.x = 0; rig.pipeR.rotation.x = 0;
      // Đầu máy giật góc theo nấc cơ khí (robotic snap)
      const mechStep = Math.floor(timeNow * 2.5);
      rig.headPivot.rotation.set(0, 0, Math.sin(mechStep * 1.7) * 0.08);

      if (f.blocking) {
        rig.armLPivot.rotation.x = -1.35; rig.armRPivot.rotation.x = -1.35;
        rig.armLPivot.rotation.z = -0.55; rig.armRPivot.rotation.z = 0.55;
        return;
      }

      // 1) M1 Thủy Lực (Hydraulic Punches)
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const snap = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;
        if (s === 1) {
          rig.armLPivot.rotation.x = -1.65 * snap;
          rig.bodyPivot.rotation.y = -0.4 * snap;
        } else if (s === 2) {
          rig.armRPivot.rotation.x = -1.65 * snap;
          rig.bodyPivot.rotation.y = 0.45 * snap;
        } else if (s === 3) {
          rig.armLPivot.rotation.x = -2.2 * snap;
          rig.armRPivot.rotation.x = -2.2 * snap;
          rig.pipeL.rotation.x = -0.6 * snap; rig.pipeR.rotation.x = -0.6 * snap;
        } else if (s === 4) {
          rig.bodyPivot.rotation.x = -0.2 + snap * 0.65;
          rig.armLPivot.rotation.x = -2.7 + snap * 3.1;
          rig.armRPivot.rotation.x = -2.7 + snap * 3.1;
        }
        return;
      }

      // 2) Skill Animations
      if (f.animTimer > 0) {
        if (f.custom.skillAnim === 'mlaser') {
          rig.headPivot.rotation.x = -0.55;
          rig.bodyPivot.rotation.x = -0.22;
          rig.armLPivot.rotation.z = -0.6; rig.armRPivot.rotation.z = 0.6;
          return;
        }
        if (f.custom.skillAnim === 'flamer') {
          rig.armLPivot.rotation.x = -1.55;
          rig.armRPivot.rotation.x = -1.35; rig.armRPivot.rotation.z = 0.55;
          return;
        }
        if (f.custom.skillAnim === 'rocket') {
          // 2 Ống khói vai gập ngang ra sau làm động cơ phản lực!!
          rig.pipeL.rotation.x = -1.25; rig.pipeR.rotation.x = -1.25;
          rig.bodyPivot.rotation.x = 0.58;
          rig.armLPivot.rotation.x = 0.5; rig.armRPivot.rotation.x = 0.5;
          return;
        }
        if (f.custom.skillAnim === 'reactor') {
          rig.bodyPivot.rotation.x = -0.3;
          rig.armLPivot.rotation.z = -1.15; rig.armRPivot.rotation.z = 1.15;
          rig.pipeL.rotation.x = -0.4; rig.pipeR.rotation.x = -0.4;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Dáng đi/đứng máy móc nặng nề (bước dập chân thủy lực)
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          rig.bodyPivot.position.y = baseH + Math.abs(Math.sin(timeNow * 12)) * 0.12;
          rig.bodyPivot.rotation.x = 0.12;
        } else {
          rig.bodyPivot.rotation.x = 0.04;
          rig.armLPivot.rotation.z = -0.10;
          rig.armRPivot.rotation.z = 0.10;
        }
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 7.5 && bot.cds[3] <= 0 && Math.random() < 0.42) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.6; return true; // Reactor Annihilation
      }
      if (dist > 6.5 && dist < 13 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true; // Rocket Dash
      }
      if (dist < 8.2 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.2; return true; // Flamethrower
      }
      if (dist < 15.5 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Mouth Laser
      }
      return false;
    }
  });
})();