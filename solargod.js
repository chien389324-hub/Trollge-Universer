/* ============================================================
   THE "SOLAR GOD" INCIDENT — FULL VFX REWORK (SHARP FLAME & ENERGY)
   Không dùng khối cầu, toàn bộ là lửa & tia năng lượng sắc nét + Zero-Lag Pool
   Đặt cùng thư mục với Trollge.html (thay thế hoàn toàn file solargod.js cũ)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT GLITCH VÀNG-ĐEN & MẮT CHỮ THẬP TRẮNG (ẢNH #2)
  function createSolarGodFaceCanvas() {
    const base = document.createElement('canvas');
    base.width = 512; base.height = 512;
    const bctx = base.getContext('2d');

    bctx.fillStyle = '#120703';
    bctx.fillRect(0, 0, 512, 512);

    const fg = bctx.createLinearGradient(80, 100, 420, 400);
    fg.addColorStop(0, '#450a0a');
    fg.addColorStop(0.38, '#ca8a04');
    fg.addColorStop(0.65, '#facc15');
    fg.addColorStop(1, '#fef08a');
    bctx.fillStyle = fg;
    bctx.beginPath();
    bctx.ellipse(258, 256, 206, 196, 0, 0, Math.PI * 2);
    bctx.fill();

    const sh = bctx.createRadialGradient(130, 265, 25, 165, 265, 200);
    sh.addColorStop(0, 'rgba(3, 2, 2, 0.98)');
    sh.addColorStop(0.62, 'rgba(10, 4, 2, 0.88)');
    sh.addColorStop(1, 'rgba(0, 0, 0, 0)');
    bctx.fillStyle = sh;
    bctx.fillRect(0, 0, 512, 512);

    bctx.strokeStyle = '#290804';
    bctx.lineWidth = 11;
    bctx.lineCap = 'round';
    bctx.beginPath();
    bctx.moveTo(240, 185); bctx.quadraticCurveTo(215, 238, 195, 252); bctx.quadraticCurveTo(235, 268, 265, 255);
    bctx.moveTo(115, 285); bctx.quadraticCurveTo(258, 348, 412, 268);
    bctx.quadraticCurveTo(395, 408, 255, 412);
    bctx.quadraticCurveTo(125, 402, 115, 285);
    bctx.stroke();

    bctx.fillStyle = '#3b0c06';
    for (let i = 0; i < 8; i++) {
      const x = 142 + i * 32;
      const y = 325 + Math.sin((i / 8) * Math.PI) * 22;
      bctx.fillRect(x, y - 22, 22, 18);
      bctx.fillRect(x, y + 8, 22, 18);
    }

    const out = document.createElement('canvas');
    out.width = 512; out.height = 512;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#070402';
    ctx.fillRect(0, 0, 512, 512);

    let y = 0;
    while (y < 512) {
      const h = 10 + Math.floor(Math.random() * 22);
      const shift = (Math.random() > 0.55) ? (Math.random() - 0.5) * 38 : (Math.random() - 0.5) * 10;
      ctx.drawImage(base, 0, y, 512, h, shift, y, 512, h);
      y += h;
    }

    function drawSolarEye(cx, cy) {
      const eg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 44);
      eg.addColorStop(0, 'rgba(255, 30, 30, 1)');
      eg.addColorStop(0.55, 'rgba(220, 38, 38, 0.85)');
      eg.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = eg;
      ctx.beginPath(); ctx.ellipse(cx, cy, 46, 22, -0.06, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#ffffff';
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 12;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx - 32, cy); ctx.lineTo(cx + 32, cy);
      ctx.moveTo(cx, cy - 30); ctx.lineTo(cx, cy + 30);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    drawSolarEye(192, 180);
    drawSolarEye(332, 180);

    return out;
  }

  const faceCanvas = createSolarGodFaceCanvas();

  // 2. PROCEDURAL TEXTURES LỬA & TIA NĂNG LƯỢNG SẮC LẸM (TẠO 1 LẦN)
  function createJaggedFlameTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 128, 128);

    // Các lưỡi lửa nhọn bốc lên từ đáy
    const tongues = [
      [64, 8, 28], [40, 26, 20], [88, 24, 20], [24, 48, 15], [104, 46, 15]
    ];
    for (const [tx, ty, w] of tongues) {
      const g = ctx.createLinearGradient(tx, 124, tx, ty);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      g.addColorStop(0.3, 'rgba(250, 204, 21, 0.88)');
      g.addColorStop(0.7, 'rgba(234, 88, 12, 0.55)');
      g.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(tx - w, 124);
      ctx.quadraticCurveTo(tx - w * 0.45, (124 + ty) * 0.55, tx, ty);
      ctx.quadraticCurveTo(tx + w * 0.45, (124 + ty) * 0.55, tx + w, 124);
      ctx.closePath();
      ctx.fill();
    }
    return new THREE.CanvasTexture(c);
  }

  function createStarFlareTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const cx = 64, cy = 64;
    // Ngôi sao năng lượng 8 cánh sắc nhọn (không phải hình tròn)
    for (let i = 0; i < 8; i++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((i * Math.PI) / 4);
      const len = (i % 2 === 0) ? 62 : 42;
      const wid = (i % 2 === 0) ? 9 : 6;
      const g = ctx.createLinearGradient(0, 0, 0, -len);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.35, 'rgba(250,204,21,0.85)');
      g.addColorStop(1, 'rgba(234,88,12,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-wid, 0); ctx.lineTo(0, -len); ctx.lineTo(wid, 0); ctx.lineTo(0, 10);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    return new THREE.CanvasTexture(c);
  }

  function createSlashArcTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    // Vệt chém tia lửa răng cưa sắc bén
    const g = ctx.createRadialGradient(64, 64, 24, 64, 64, 62);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.75, 'rgba(250,204,21,0.9)');
    g.addColorStop(1, 'rgba(234,88,12,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(64, 64, 62, -Math.PI * 0.7, Math.PI * 0.15);
    ctx.arc(64, 64, 34, Math.PI * 0.15, -Math.PI * 0.7, true);
    ctx.closePath();
    ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  const jaggedFlameTex = createJaggedFlameTex();
  const starFlareTex = createStarFlareTex();
  const slashArcTex = createSlashArcTex();

  // 3. OBJECT POOL CHO TOÀN BỘ EFFECT MỚI (SHARP ENERGY & FLAME)
  let poolReady = false;
  const slashPool = [];
  const sparkPool = [];
  const activeVFX = [];
  let driveObj = null;
  let lariatObj = null;
  let binaryObj = null;
  let zenithObj = null;
  let lastVfxTime = -1;

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 8 Vệt chém Lửa / Tia Energy sắc bén (cho M1)
    const slashGeo = new THREE.PlaneGeometry(4.4, 4.4);
    for (let i = 0; i < 8; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: slashArcTex, color: 0xfef08a, transparent: true, opacity: 0,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(slashGeo, mat);
      const holder = new THREE.Group();
      holder.add(m);
      holder.visible = false;
      api.scene.add(holder);
      slashPool.push({ holder, mesh: m, mat, busy: false });
    }

    // B) Pool 24 Tia lửa nhọn (Kim lửa bay văng khi đấm / nổ — không dùng hộp vuông thô)
    const needleGeo = new THREE.ConeGeometry(0.11, 1.35, 4);
    needleGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < 24; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xffffff : 0xfacc15, transparent: true, opacity: 0,
        depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(needleGeo, mat);
      m.visible = false;
      api.scene.add(m);
      sparkPool.push({ mesh: m, mat, busy: false });
    }

    // C) [1] Daybreak Drive: 2 Nón lửa xoay ngược + Đôi cánh lửa xé gió
    const dGroup = new THREE.Group();
    const dConeOuterMat = new THREE.MeshBasicMaterial({
      map: jaggedFlameTex, color: 0xf97316, transparent: true, opacity: 0.85,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const dConeInnerMat = new THREE.MeshBasicMaterial({
      color: 0xffffff, transparent: true, opacity: 0.55,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const coneOuter = new THREE.Mesh(new THREE.ConeGeometry(2.1, 5.2, 10, 1, true), dConeOuterMat);
    coneOuter.rotation.x = Math.PI / 2;
    const coneInner = new THREE.Mesh(new THREE.ConeGeometry(1.1, 4.4, 8, 1, true), dConeInnerMat);
    coneInner.rotation.x = Math.PI / 2;

    const wingGeo = new THREE.PlaneGeometry(3.2, 4.8);
    const wingL = new THREE.Mesh(wingGeo, dConeOuterMat);
    wingL.position.set(-1.3, 0.2, -1.5); wingL.rotation.set(Math.PI / 2, 0.4, 0.5);
    const wingR = new THREE.Mesh(wingGeo, dConeOuterMat);
    wingR.position.set(1.3, 0.2, -1.5); wingR.rotation.set(Math.PI / 2, -0.4, -0.5);

    dGroup.add(coneOuter, coneInner, wingL, wingR);
    dGroup.visible = false;
    api.scene.add(dGroup);
    driveObj = { group: dGroup, coneOuter, coneInner, outerMat: dConeOuterMat, innerMat: dConeInnerMat };

    // D) [2] Solar Lariat: Lưỡi cưa Ngôi sao Lửa 3D + Sợi roi Plasma xoắn 2 lớp (NO SPHERE!)
    const lGroup = new THREE.Group();
    const starHead = new THREE.Group();
    const starBladeMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const starFlareMat = new THREE.MeshBasicMaterial({
      map: starFlareTex, color: 0xffffff, transparent: true, opacity: 0.95,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    // 2 hình thoi cắt chéo tạo đầu sao nhọn sắc lẹm
    const diamondGeo = new THREE.OctahedronGeometry(0.75, 0);
    diamondGeo.scale(1.2, 0.28, 1.2);
    const blade1 = new THREE.Mesh(diamondGeo, starBladeMat);
    const blade2 = new THREE.Mesh(diamondGeo, starBladeMat);
    blade2.rotation.y = Math.PI / 4;
    const flareBillboard = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), starFlareMat);
    flareBillboard.rotation.x = -Math.PI / 2;
    starHead.add(blade1, blade2, flareBillboard);

    const whipCore = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.14, 1),
      new THREE.MeshBasicMaterial({ color: 0xffffff, blending: THREE.AdditiveBlending })
    );
    const whipFlame = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 1),
      new THREE.MeshBasicMaterial({
        map: jaggedFlameTex, color: 0xf97316, transparent: true, opacity: 0.85,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      })
    );
    whipFlame.rotation.x = -Math.PI / 2;

    lGroup.add(starHead, whipCore, whipFlame);
    lGroup.visible = false;
    api.scene.add(lGroup);
    lariatObj = { group: lGroup, head: starHead, whipCore, whipFlame };

    // E) [3] Binary Horizon: 2 Cơn Lốc Lửa & Đĩa Năng Lượng Vàng-Trắng + Vụ nổ Ngôi Sao Nova (NO SPHERE!)
    const bGroup = new THREE.Group();
    function createSolarVortex(colorHex) {
      const vg = new THREE.Group();
      const ringMat = new THREE.MeshBasicMaterial({
        color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.92,
        depthWrite: false, blending: THREE.AdditiveBlending
      });
      const disc = new THREE.Mesh(new THREE.RingGeometry(0.55, 1.35, 6), ringMat);
      disc.rotation.x = -Math.PI / 2;
      const blade = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({
        map: starFlareTex, color: colorHex, transparent: true, opacity: 0.95,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      }));
      blade.rotation.x = -Math.PI / 2;
      const flamePillar = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.2), new THREE.MeshBasicMaterial({
        map: jaggedFlameTex, color: colorHex, transparent: true, opacity: 0.85,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      }));
      flamePillar.position.y = 1.1;
      const flamePillar2 = flamePillar.clone();
      flamePillar2.rotation.y = Math.PI / 2;
      vg.add(disc, blade, flamePillar, flamePillar2);
      return vg;
    }

    const vortexY = createSolarVortex(0xfacc15);
    const vortexW = createSolarVortex(0xffffff);
    const linkArc = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.28, 1),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, blending: THREE.AdditiveBlending })
    );

    // Vụ nổ Nova bằng Cánh Sao Chéo + Vòng Sóng Lửa (Không dùng Sphere!)
    const novaGroup = new THREE.Group();
    const novaMat = new THREE.MeshBasicMaterial({
      map: starFlareTex, color: 0xfef08a, transparent: true, opacity: 0,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const novaFlameMat = new THREE.MeshBasicMaterial({
      map: jaggedFlameTex, color: 0xf97316, transparent: true, opacity: 0,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const nPlane1 = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), novaMat);
    nPlane1.rotation.x = -Math.PI / 2;
    const nPlane2 = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), novaMat);
    const nPlane3 = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), novaMat);
    nPlane3.rotation.y = Math.PI / 2;
    const nPillar1 = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 9), novaFlameMat);
    nPillar1.position.y = 3.2;
    const nPillar2 = nPillar1.clone(); nPillar2.rotation.y = Math.PI / 2;
    novaGroup.add(nPlane1, nPlane2, nPlane3, nPillar1, nPillar2);
    novaGroup.visible = false;

    bGroup.add(vortexY, vortexW, linkArc, novaGroup);
    bGroup.visible = false;
    api.scene.add(bGroup);
    binaryObj = { group: bGroup, vortexY, vortexW, linkArc, novaGroup, novaMat, novaFlameMat };

    // F) [4] Zenith Engine: 2 Tia Laser 2 Lớp (Lõi Trắng + Vỏ Lửa + Vòng Gia Tốc) + Cột Lửa Hội Tụ!
    const zGroup = new THREE.Group();
    function createLayeredBeam(outerHex) {
      const bg = new THREE.Group();
      const coreGeo = new THREE.CylinderGeometry(0.18, 0.22, 16, 6);
      coreGeo.translate(0, 8, 0); coreGeo.rotateX(Math.PI / 2);
      const core = new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending
      }));
      const sheathGeo = new THREE.CylinderGeometry(0.45, 0.65, 16, 8, 1, true);
      sheathGeo.translate(0, 8, 0); sheathGeo.rotateX(Math.PI / 2);
      const sheath = new THREE.Mesh(sheathGeo, new THREE.MeshBasicMaterial({
        map: jaggedFlameTex, color: outerHex, transparent: true, opacity: 0.72,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      }));
      // Vòng năng lượng sắc bén chạy dọc tia
      const pulseRing = new THREE.Mesh(
        new THREE.RingGeometry(0.6, 1.15, 6),
        new THREE.MeshBasicMaterial({ color: outerHex, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
      );
      pulseRing.position.z = 2;
      bg.add(core, sheath, pulseRing);
      bg.userData.pulseRing = pulseRing;
      return bg;
    }

    const beamY = createLayeredBeam(0xfacc15);
    const beamW = createLayeredBeam(0xf97316);

    // Điểm hội tụ: Cột lửa khổng lồ + Chữ thập sao rực sáng (KHÔNG dùng Sphere!)
    const zImpact = new THREE.Group();
    const zPillarMat = new THREE.MeshBasicMaterial({
      map: jaggedFlameTex, color: 0xfef08a, transparent: true, opacity: 0,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const zStarMat = new THREE.MeshBasicMaterial({
      map: starFlareTex, color: 0xffffff, transparent: true, opacity: 0,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const zCol1 = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 14), zPillarMat);
    zCol1.position.y = 5.5;
    const zCol2 = zCol1.clone(); zCol2.rotation.y = Math.PI / 2;
    const zCross1 = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), zStarMat);
    zCross1.rotation.x = -Math.PI / 2; zCross1.position.y = -1.5;
    const zCross2 = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), zStarMat);
    zImpact.add(zCol1, zCol2, zCross1, zCross2);
    zImpact.visible = false;

    zGroup.add(beamY, beamW, zImpact);
    zGroup.visible = false;
    api.scene.add(zGroup);
    zenithObj = { group: zGroup, beamY, beamW, impact: zImpact, zPillarMat, zStarMat };
  }

  function spawnFlameSlash(api, pos, yaw, tiltX, tiltZ, color = 0xfef08a, scale = 1.0) {
    ensurePools(api);
    const slot = slashPool.find(s => !s.busy) || slashPool[0];
    slot.busy = true;
    slot.mat.color.setHex(color);
    slot.mat.opacity = 0.95;
    slot.holder.position.set(pos.x + Math.sin(yaw) * 1.1, pos.y + 1.85, pos.z + Math.cos(yaw) * 1.1);
    slot.holder.rotation.set(0, yaw, 0);
    slot.holder.scale.setScalar(scale);
    slot.mesh.rotation.set(Math.PI / 2 + tiltX, tiltZ, 0);
    slot.holder.visible = true;
    activeVFX.push({ type: 'slash', slot, spin: (tiltZ >= 0 ? 1 : -1) * 7.5, age: 0, dur: 0.24 });
  }

  function spawnFireNeedles(api, pos, yaw, count = 6, color = 0xfacc15, spread = 0.9) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const sp = sparkPool.find(s => !s.busy);
      if (!sp) break;
      sp.busy = true;
      sp.mat.color.setHex(i % 2 === 0 ? 0xffffff : color);
      sp.mat.opacity = 0.95;
      const a = yaw + (Math.random() - 0.5) * spread;
      const pitch = (Math.random() - 0.3) * 0.45;
      sp.mesh.position.set(pos.x + Math.sin(yaw) * 1.2, pos.y + 1.65, pos.z + Math.cos(yaw) * 1.2);
      sp.mesh.rotation.set(-pitch, a, 0);
      sp.mesh.visible = true;
      activeVFX.push({
        type: 'needle', slot: sp,
        vx: Math.sin(a) * (18 + Math.random() * 10),
        vy: Math.sin(pitch) * 10 + 1.5,
        vz: Math.cos(a) * (18 + Math.random() * 10),
        age: 0, dur: 0.28 + Math.random() * 0.12
      });
    }
  }

  function updateSolarVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'slash') {
        fx.slot.mesh.rotation.z += fx.spin * dt;
        fx.slot.holder.scale.addScalar(dt * 2.2);
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.holder.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'needle') {
        fx.slot.mesh.position.x += fx.vx * dt;
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.position.z += fx.vz * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'drive') {
        driveObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 1.85, fx.att.pos.z);
        driveObj.group.rotation.y = fx.att.yaw;
        driveObj.coneOuter.rotation.y += dt * 14;
        driveObj.coneInner.rotation.y -= dt * 18;
        driveObj.outerMat.opacity = 0.88 * (1 - t * 0.6);
        driveObj.innerMat.opacity = 0.60 * (1 - t * 0.6);

        fx.trailAcc += dt;
        if (fx.trailAcc >= 0.09) {
          fx.trailAcc = 0;
          api.spawnRingVFX(fx.att.pos, 0xf97316, 0.5, 2.8, 0.25, 0.08);
          spawnFireNeedles(api, fx.att.pos, fx.att.yaw + Math.PI, 3, 0xf97316, 1.1);
        }

        if (!fx.hit && fx.def && fx.att.pos.distanceTo(fx.def.pos) <= 3.7) {
          fx.hit = true;
          const mult = fx.att.custom.consumed ? 1.18 : 1.0;
          api.applyHit(fx.att, fx.def, 75 * mult, {
            kb: 11, stun: 0.45, bleed: fx.att.custom.consumed ? 2.5 : 0
          }, 'Daybreak Drive');
          spawnFlameSlash(api, fx.def.pos, fx.att.yaw, 0.4, 0.6, 0xf97316, 1.35);
          spawnFlameSlash(api, fx.def.pos, fx.att.yaw, -0.4, -0.6, 0xffffff, 1.35);
          spawnFireNeedles(api, fx.def.pos, fx.att.yaw, 8, 0xfef08a, Math.PI * 2);
          fx.att.meter = Math.min(100, fx.att.meter + 16);
          checkConsumedStar(fx.att, api);
        }
        if (t >= 1) { driveObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'lariat') {
        const reach = 18.0;
        const distNow = fx.returning ? reach * (1 - t) : reach * Math.min(1, t * 2.1);
        const startPos = new api.THREE.Vector3(fx.att.pos.x, fx.att.pos.y + 1.9, fx.att.pos.z);
        const headPos = startPos.clone().add(new api.THREE.Vector3(Math.sin(fx.yaw) * distNow, 0, Math.cos(fx.yaw) * distNow));

        lariatObj.head.position.copy(headPos);
        lariatObj.head.rotation.y += dt * 18;
        const mid = startPos.clone().add(headPos).multiplyScalar(0.5);
        lariatObj.whipCore.position.copy(mid);
        lariatObj.whipCore.rotation.set(0, fx.yaw, 0);
        lariatObj.whipCore.scale.set(1, 1, Math.max(0.2, distNow));

        lariatObj.whipFlame.position.copy(mid);
        lariatObj.whipFlame.rotation.set(-Math.PI / 2, 0, -fx.yaw + Math.PI / 2);
        lariatObj.whipFlame.scale.set(1.2, Math.max(0.2, distNow), 1);

        if (!fx.hit && !fx.returning && fx.def && headPos.distanceTo(fx.def.pos.clone().setY(1.9)) <= 2.7 + fx.def.cfg.hurtRadius) {
          fx.hit = true;
          fx.returning = true;
          const mult = fx.att.custom.consumed ? 1.18 : 1.0;
          api.applyHit(fx.att, fx.def, 45 * mult, {
            stun: 0.55, kb: 0, bleed: fx.att.custom.consumed ? 2.2 : 0
          }, 'Solar Lariat (Kéo!)');
          spawnFireNeedles(api, fx.def.pos, fx.yaw + Math.PI, 8, 0xfacc15, Math.PI);
          fx.att.meter = Math.min(100, fx.att.meter + 16);
          checkConsumedStar(fx.att, api);
          const pullDest = fx.att.pos.clone().add(new api.THREE.Vector3(Math.sin(fx.yaw) * 3.0, 0, Math.cos(fx.yaw) * 3.0));
          fx.def.pos.x = pullDest.x;
          fx.def.pos.z = pullDest.z;
          if (fx.att.isLocal) api.sendCustomEvent({ type: 'LARIAT_PULL', pos: pullDest.toArray() });
        }
        if (t >= 1) { lariatObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'binary') {
        if (t < 0.72) {
          const spinT = t / 0.72;
          const radius = 3.9 * (1 - spinT * 0.90);
          const ang = spinT * Math.PI * 5.5;
          binaryObj.vortexY.visible = true; binaryObj.vortexW.visible = true; binaryObj.linkArc.visible = true;
          binaryObj.novaGroup.visible = false;

          binaryObj.vortexY.position.set(Math.cos(ang) * radius, 0.25, Math.sin(ang) * radius);
          binaryObj.vortexW.position.set(-Math.cos(ang) * radius, 0.25, -Math.sin(ang) * radius);
          binaryObj.vortexY.rotation.y += dt * 12;
          binaryObj.vortexW.rotation.y -= dt * 12;

          binaryObj.linkArc.position.set(0, 1.3, 0);
          binaryObj.linkArc.rotation.y = -ang + Math.PI / 2;
          binaryObj.linkArc.scale.set(1 + Math.sin(t * 40) * 0.35, 1, Math.max(0.2, radius * 2));

          fx.tickAcc += dt;
          if (fx.tickAcc >= 0.28 && fx.def && fx.center.distanceTo(fx.def.pos) <= 4.8) {
            fx.tickAcc = 0;
            const mult = fx.att.custom.consumed ? 1.18 : 1.0;
            api.applyHit(fx.att, fx.def, 12 * mult, { kb: 0 }, 'Binary Orbit');
            spawnFireNeedles(api, fx.center, ang, 3, 0xfacc15, Math.PI * 2);
          }
        } else {
          const expT = (t - 0.72) / 0.28;
          if (!fx.exploded) {
            fx.exploded = true;
            api.AudioFX.stomp();
            api.spawnRingVFX(fx.center, 0xfacc15, 0.6, 6.8, 0.4);
            api.spawnRingVFX(fx.center, 0xf97316, 0.4, 5.2, 0.32, 0.2);
            spawnFireNeedles(api, fx.center, 0, 12, 0xf97316, Math.PI * 2);
            if (fx.def && fx.center.distanceTo(fx.def.pos) <= 6.2) {
              const mult = fx.att.custom.consumed ? 1.18 : 1.0;
              api.applyHit(fx.att, fx.def, 52 * mult, {
                kb: 10, stun: 0.35, bleed: fx.att.custom.consumed ? 2.5 : 0
              }, 'Binary Horizon!');
              fx.att.meter = Math.min(100, fx.att.meter + 18);
              checkConsumedStar(fx.att, api);
            }
          }
          binaryObj.vortexY.visible = false; binaryObj.vortexW.visible = false; binaryObj.linkArc.visible = false;
          binaryObj.novaGroup.visible = true;
          binaryObj.novaGroup.scale.setScalar(0.75 + expT * 1.15);
          binaryObj.novaGroup.rotation.y += dt * 4;
          binaryObj.novaMat.opacity = 0.95 * (1 - expT);
          binaryObj.novaFlameMat.opacity = 0.9 * (1 - expT);
        }
        if (t >= 1) { binaryObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'zenith') {
        zenithObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 2.0, fx.att.pos.z);
        zenithObj.group.rotation.y = fx.yaw;
        if (t < 0.68) {
          const sw = t / 0.68;
          const spread = 0.68 * (1 - sw);
          zenithObj.beamY.visible = true; zenithObj.beamW.visible = true; zenithObj.impact.visible = false;
          zenithObj.beamY.position.set(-1.1 * (1 - sw), 0, 0);
          zenithObj.beamW.position.set(1.1 * (1 - sw), 0, 0);
          zenithObj.beamY.rotation.y = -spread;
          zenithObj.beamW.rotation.y = spread;

          // Vòng gia tốc trượt dọc 2 tia laser
          const rPos = ((t * 45) % 14) + 1;
          zenithObj.beamY.userData.pulseRing.position.z = rPos;
          zenithObj.beamW.userData.pulseRing.position.z = rPos;
          zenithObj.beamY.userData.pulseRing.rotation.z += dt * 15;
          zenithObj.beamW.userData.pulseRing.rotation.z -= dt * 15;
        } else {
          const bt = (t - 0.68) / 0.32;
          if (!fx.blasted) {
            fx.blasted = true;
            api.AudioFX.shotgun();
            const blastWorld = fx.att.pos.clone().add(new api.THREE.Vector3(Math.sin(fx.yaw) * 9.5, 0, Math.cos(fx.yaw) * 9.5));
            api.spawnRingVFX(blastWorld, 0xffffff, 0.8, 7.5, 0.4);
            api.spawnRingVFX(blastWorld, 0xf97316, 0.5, 6.0, 0.35);
            spawnFireNeedles(api, blastWorld, 0, 12, 0xfacc15, Math.PI * 2);

            if (fx.def && api.isHitInCone(fx.att, fx.def, 15.5, 0.45)) {
              const mult = fx.att.custom.consumed ? 1.18 : 1.0;
              api.applyHit(fx.att, fx.def, 96 * mult, {
                kb: 11, stun: 0.45, bleed: fx.att.custom.consumed ? 3.0 : 0
              }, 'Zenith Engine!');
              fx.att.meter = Math.min(100, fx.att.meter + 22);
              checkConsumedStar(fx.att, api);
            }
          }
          zenithObj.beamY.visible = false; zenithObj.beamW.visible = false;
          zenithObj.impact.visible = true;
          zenithObj.impact.position.set(0, 0, 9.5);
          zenithObj.impact.scale.set(0.8 + bt * 0.8, 0.8 + bt * 0.6, 0.8 + bt * 0.8);
          zenithObj.impact.rotation.y += dt * 5;
          zenithObj.zPillarMat.opacity = 0.95 * (1 - bt);
          zenithObj.zStarMat.opacity = 0.98 * (1 - bt);
        }
        if (t >= 1) { zenithObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  function checkConsumedStar(f, api) {
    if (f.meter >= 100 && !f.custom.consumed) {
      f.custom.consumed = true;
      f.custom.consumedTimer = 10.0;
      f.phase2 = true;
      if (f.rig.flareGroup) f.rig.flareGroup.scale.setScalar(1.45);
      api.AudioFX.stomp();
      api.spawnRingVFX(f.pos, 0xfacc15, 0.5, 7.5, 0.5);
      spawnFireNeedles(api, f.pos, 0, 10, 0xf97316, Math.PI * 2);
      api.addToast('CONSUMED STAR! (+18% DMG, -15% CD, Thiêu đốt 10s!)', '#facc15');
      if (f.isLocal) api.sendCustomEvent({ type: 'CONSUMED_STAR' });
    }
  }

  // 4. BUILD MODEL 3D (Vàng Neon + Helios Gauntlets + Hào quang lửa nhọn sau lưng)
  function buildSolarGodRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0xfacc15,
      headColor: 0x291502,
      torsoW: 1.28, torsoH: 1.38, torsoD: 0.70,
      legW: 0.56, legH: 1.36,
      armW: 0.50, armH: 1.32,
      headSize: 1.05,
      neckHeight: 0.50,
      faceCanvas
    });

    const neonYellowMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 0.78, roughness: 0.35
    });
    rig.root.traverse((obj) => {
      if (obj.isMesh && obj.parent !== rig.headPivot) {
        obj.material = neonYellowMat;
      }
    });

    // Cặp Helios Gauntlets
    const gauntletMat = new THREE.MeshStandardMaterial({
      color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.6, metalness: 0.45
    });
    const knuckleMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    [rig.armLPivot, rig.armRPivot].forEach((armP) => {
      const gBox = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.58, 0.62), gauntletMat);
      gBox.position.y = -rig.armH + 0.34;
      const gGlow = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.14, 0.66), knuckleMat);
      gGlow.position.y = -rig.armH + 0.12;
      armP.add(gBox, gGlow);
    });

    // Hào quang lửa nhọn bốc cháy sau lưng (3 lớp ngọn lửa sắc cạnh)
    const flareGroup = new THREE.Group();
    const flameMat = new THREE.MeshBasicMaterial({
      map: jaggedFlameTex, color: 0xfacc15, transparent: true, opacity: 0.9,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const mainAura = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 5.2), flameMat);
    mainAura.position.set(0, 2.35, -0.45);
    const wingAuraL = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.4), flameMat);
    wingAuraL.position.set(-0.9, 2.4, -0.42); wingAuraL.rotation.set(0, 0.45, 0.25);
    const wingAuraR = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.4), flameMat);
    wingAuraR.position.set(0.9, 2.4, -0.42); wingAuraR.rotation.set(0, -0.45, -0.25);
    flareGroup.add(mainAura, wingAuraL, wingAuraR);
    rig.root.add(flareGroup);

    rig.flareGroup = flareGroup;
    rig.mainAura = mainAura;
    return rig;
  }

  // 5. ĐĂNG KÝ SOLAR GOD VÀO ENGINE
  registerCharacter({
    id: 'solargod',
    name: 'Solar God',
    role: 'Solar Brawler / Zoner',
    difficulty: '★★★☆☆ (Trung bình-Khó - Kéo & dồn tia)',
    maxHp: 1120,
    speed: 13.3,
    hurtRadius: 1.08,
    m1Range: 4.5,
    m1Damages: [24, 26, 28, 40],
    m1Cooldown: 0.38,
    meterTitle: 'SOLAR HEAT (100% → Consumed Star)',
    lore: 'Một phi hành gia bị các Impostor phá hủy tàu vũ trụ gần sao Thủy và hất văng vào Mặt Trời. Giữa cơn đau da thịt tan chảy, hắn hấp thụ sức mạnh thái dương trở thành Solar God: "RỜI KHỎI MẶT TRỜI VÀ THIÊU RỤI MỌI SINH VẬT TRÊN TRÁI ĐẤT!"',
    passives: [
      { name: 'Consumed Star (Đặc biệt)', desc: 'M1 (+8%) & Skill (+16–22%) tích Solar Heat. Đạt 100% sẽ bùng nổ 10 giây: +18% Sát thương, -15% Hồi chiêu và toàn bộ đòn đánh gây thiêu đốt!' },
      { name: 'Helios Gauntlets (Wiki)', desc: 'Chiến đấu bằng cặp găng tay mặt trời với 4 đòn đấm boxing liên hoàn; Hit 4 tung Heavy Punch tạo vụ nổ sao lửa đẩy lùi.' },
      { name: 'Solar Core (Thân Nhiệt)', desc: 'Lơ lửng trên mặt đất với hào quang lửa nhọn sau lưng; giảm 50% thời gian bị làm chậm nhờ thân nhiệt cực cao.' }
    ],
    m1Desc: 'Helios Gauntlets (4 Hit): Đấm Jab trái → Cross phải → Xoay Uppercut → Heavy Punch 2 tay (24 → 26 → 28 → 40 DMG).',
    skills: [
      { key: '1', name: 'Daybreak Drive', cd: 8.5, desc: 'Bọc nón lửa & cánh lửa lao húc xuyên tới trước như thiên thạch, gây 75 DMG & hất văng (Wiki).' },
      { key: '2', name: 'Solar Lariat', cd: 10.5, desc: 'Phóng ngôi sao lửa nối roi năng lượng (18m); trúng địch gây 45 DMG và kéo thẳng về trước mặt (Wiki).' },
      { key: '3', name: 'Binary Horizon', cd: 12.5, desc: 'Gọi 2 cơn lốc lửa Vàng & Trắng xoay tròn hút vào nhau rồi nổ Nova 52 DMG (Wiki).' },
      { key: '4', name: 'Zenith Engine', cd: 14.5, desc: 'Bắn 2 tia laser Vàng & Trắng từ 2 tay quét hội tụ tạo cột lửa Thái Dương 96 DMG cực mạnh (Wiki).' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildSolarGodRig,
    slashColor: () => 0xfacc15,
    getDmgMult: (att) => att.custom.consumed ? 1.18 : 1.0,
    getCdMult: (att) => att.custom.consumed ? 0.85 : 1.0,
    getMeterPercent: (f) => f.custom.consumed ? Math.round((f.custom.consumedTimer / 10) * 100) : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.consumed ? `CONSUMED STAR (${f.custom.consumedTimer.toFixed(1)}s)` : `${Math.round(f.meter)}% HEAT`,

    getM1HitOpts: (att, step) => ({
      bleed: att.custom.consumed ? 2.2 : 0,
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 9.5 : 2.0
    }),
    onM1Hit: (att, def, step, api) => {
      if (!att.custom.consumed) {
        att.meter = Math.min(100, att.meter + 8);
        checkConsumedStar(att, api);
      }
    },

    // VFX M1: Lưỡi liềm lửa + Kim lửa sắc nhọn (Không dùng vòng tròn thô)
    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.34;
      if (step === 1) {
        spawnFlameSlash(api, att.pos, att.yaw, -0.2, 0.55, 0xfef08a, 0.95);
        spawnFireNeedles(api, att.pos, att.yaw, 4, 0xfacc15, 0.7);
      } else if (step === 2) {
        spawnFlameSlash(api, att.pos, att.yaw, 0.25, -0.55, 0xfacc15, 0.95);
        spawnFireNeedles(api, att.pos, att.yaw, 4, 0xf97316, 0.7);
      } else if (step === 3) {
        spawnFlameSlash(api, att.pos, att.yaw, -0.8, 0.85, 0xf97316, 1.1);
        spawnFireNeedles(api, att.pos, att.yaw, 5, 0xfef08a, 1.1);
      } else if (step === 4) {
        spawnFlameSlash(api, att.pos, att.yaw, 0.45, 0.65, 0xffffff, 1.25);
        spawnFlameSlash(api, att.pos, att.yaw, -0.45, -0.65, 0xf97316, 1.25);
        spawnFireNeedles(api, att.pos, att.yaw, 8, 0xf97316, 1.6);
      }
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const fwd = new api.THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));

      if (idx === 0) {
        att.animAction = 'drive';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'drive';
        att.custom.skillTime = 0;
        att.vel.x = fwd.x * 32; att.vel.z = fwd.z * 32;
        api.AudioFX.shotgun();
        driveObj.group.visible = true;
        activeVFX.push({ type: 'drive', att, def, hit: false, trailAcc: 0, age: 0, dur: 0.42 });
      } else if (idx === 1) {
        att.animAction = 'lariat';
        att.animTimer = 0.5;
        att.custom.skillAnim = 'lariat';
        att.custom.skillTime = 0;
        api.AudioFX.slash();
        lariatObj.group.visible = true;
        activeVFX.push({ type: 'lariat', att, def, yaw: att.yaw, hit: false, returning: false, age: 0, dur: 0.52 });
      } else if (idx === 2) {
        att.animAction = 'binary';
        att.animTimer = 0.65;
        att.custom.skillAnim = 'binary';
        att.custom.skillTime = 0;
        api.AudioFX.ink();
        const center = att.pos.clone().addScaledVector(fwd, 7.5);
        center.y = 0;
        binaryObj.group.position.copy(center);
        binaryObj.group.visible = true;
        activeVFX.push({ type: 'binary', att, def, center, tickAcc: 0, exploded: false, age: 0, dur: 1.35 });
      } else if (idx === 3) {
        att.animAction = 'zenith';
        att.animTimer = 0.72;
        att.custom.skillAnim = 'zenith';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        zenithObj.group.visible = true;
        activeVFX.push({ type: 'zenith', att, def, yaw: att.yaw, blasted: false, age: 0, dur: 0.85 });
      }
    },

    onTakeDamage: (def) => {
      if (def.slowTimer > 0) def.slowTimer *= 0.65;
    },

    onNetEvent: (f, other, payload) => {
      if (payload?.type === 'LARIAT_PULL' && payload.pos && other) {
        other.pos.x = payload.pos[0]; other.pos.z = payload.pos[2];
      } else if (payload?.type === 'CONSUMED_STAR') {
        f.custom.consumed = true; f.custom.consumedTimer = 10.0; f.phase2 = true;
        if (f.rig.flareGroup) f.rig.flareGroup.scale.setScalar(1.45);
      }
    },

    onUpdate: (f, other, dt, timeNow, api) => {
      // Đảm bảo VFX chỉ update đúng 1 lần/frame kể cả khi Bot dùng Solar God!
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateSolarVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 1.36;

      if (f.custom.consumed) {
        f.custom.consumedTimer -= dt;
        f.meter = Math.max(0, (f.custom.consumedTimer / 10) * 100);
        if (f.custom.consumedTimer <= 0) {
          f.custom.consumed = false;
          f.phase2 = false;
          f.meter = 0;
          if (rig.flareGroup) rig.flareGroup.scale.setScalar(1.0);
          api.addToast('Consumed Star kết thúc.', '#facc15');
        }
      }

      const hover = 0.34 + Math.sin(timeNow * 3.8) * 0.14;
      rig.bodyPivot.position.y = baseH + hover;
      rig.legLPivot.position.y = baseH + hover;
      rig.legRPivot.position.y = baseH + hover;
      if (rig.flareGroup) {
        const pulse = 1 + Math.sin(timeNow * 20) * 0.09;
        rig.mainAura.scale.set(pulse, 1 + Math.cos(timeNow * 17) * 0.14, 1);
      }

      const glitchSnap = (Math.sin(timeNow * 11) > 0.92) ? (Math.sin(timeNow * 90) * 0.16) : 0;
      rig.headPivot.position.x = glitchSnap;
      rig.headPivot.rotation.z = Math.sin(timeNow * 3) * 0.05 + glitchSnap;

      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const pw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;
        if (s === 1) {
          rig.bodyPivot.rotation.y = 0.55 * pw; rig.armLPivot.rotation.x = -1.65 * pw; rig.armRPivot.rotation.x = -0.7;
        } else if (s === 2) {
          rig.bodyPivot.rotation.y = -0.65 * pw; rig.armRPivot.rotation.x = -1.75 * pw; rig.armLPivot.rotation.x = -0.6;
        } else if (s === 3) {
          rig.bodyPivot.rotation.y = p * Math.PI * 2; rig.armRPivot.rotation.x = -2.4 * pw; rig.armLPivot.rotation.z = -0.5;
        } else if (s === 4) {
          rig.bodyPivot.rotation.x = 0.42 * pw; rig.armLPivot.rotation.x = -1.9 * pw; rig.armRPivot.rotation.x = -1.9 * pw;
          rig.armLPivot.rotation.z = 0.35 * pw; rig.armRPivot.rotation.z = -0.35 * pw;
        }
        return;
      }

      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'drive') {
          rig.bodyPivot.rotation.x = 0.68; rig.armLPivot.rotation.x = 0.75; rig.armRPivot.rotation.x = 0.75;
          rig.legLPivot.rotation.x = 0.45; rig.legRPivot.rotation.x = 0.45;
          return;
        }
        if (f.custom.skillAnim === 'lariat') {
          const pull = Math.min(1, st / 0.35);
          rig.armRPivot.rotation.x = -1.55 + pull * 1.1; rig.bodyPivot.rotation.y = -0.35 + pull * 0.7;
          return;
        }
        if (f.custom.skillAnim === 'binary') {
          rig.armLPivot.rotation.x = -1.45; rig.armRPivot.rotation.x = -1.45;
          rig.armLPivot.rotation.z = -0.45 + Math.min(0.45, st); rig.armRPivot.rotation.z = 0.45 - Math.min(0.45, st);
          return;
        }
        if (f.custom.skillAnim === 'zenith') {
          const close = Math.min(1, st / 0.58);
          rig.armLPivot.rotation.x = -1.55; rig.armRPivot.rotation.x = -1.55;
          rig.armLPivot.rotation.z = -0.95 * (1 - close); rig.armRPivot.rotation.z = 0.95 * (1 - close);
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (!f.blocking && f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          rig.bodyPivot.rotation.x = 0.32; rig.armLPivot.rotation.x = 0.55; rig.armRPivot.rotation.x = 0.55;
          rig.legLPivot.rotation.x = 0.25; rig.legRPivot.rotation.x = 0.45;
        } else {
          rig.armLPivot.rotation.x = -0.45; rig.armLPivot.rotation.z = -0.25;
          rig.armRPivot.rotation.x = -0.45; rig.armRPivot.rotation.z = 0.25;
          rig.legLPivot.rotation.z = -0.08; rig.legRPivot.rotation.z = 0.08;
        }
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist > 7 && dist < 17 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.0; return true;
      }
      if (dist < 14 && bot.cds[3] <= 0 && Math.random() < 0.45) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.2; return true;
      }
      if (dist < 10 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true;
      }
      if (dist < 11 && dist > 4 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 0.9; return true;
      }
      return false;
    }
  });
})();