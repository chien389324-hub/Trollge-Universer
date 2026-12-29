/* ============================================================
   MOUT (WORLD OF TROLLGE) — WIKI & LORE ACCURATE (ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="mout.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm ảnh 2 tên "mout_face.png"
    vào cùng thư mục để tự động cắt nền và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT NỬA TỐI ĐEN, RĂNG KIM NHỌN & 1 MẮT VÀNG RỰC (CHUẨN ẢNH #2)
  function createMoutFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#050507';
    ctx.fillRect(0, 0, 512, 512);

    // Khối đầu Trollface nền xám bên phải, nuốt đen bên trái
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(126, 44);
    ctx.quadraticCurveTo(256, 26, 386, 46);
    ctx.quadraticCurveTo(445, 115, 438, 175);
    ctx.quadraticCurveTo(476, 222, 446, 282);
    ctx.quadraticCurveTo(398, 405, 305, 466);
    ctx.quadraticCurveTo(252, 490, 185, 460);
    ctx.quadraticCurveTo(96, 385, 62, 265);
    ctx.quadraticCurveTo(44, 198, 82, 148);
    ctx.closePath();
    ctx.clip();

    const fg = ctx.createLinearGradient(140, 180, 420, 400);
    fg.addColorStop(0, '#070709');
    fg.addColorStop(0.45, '#18181b');
    fg.addColorStop(0.72, '#71717a');
    fg.addColorStop(1, '#d4d4d8');
    ctx.fillStyle = fg;
    ctx.fillRect(0, 0, 512, 512);

    // Bóng đen kịt nuốt nửa trái & đỉnh trán giống Ảnh #2
    const sh = ctx.createRadialGradient(135, 180, 30, 155, 190, 220);
    sh.addColorStop(0, 'rgba(3,3,4,0.99)');
    sh.addColorStop(0.68, 'rgba(5,5,7,0.96)');
    sh.addColorStop(1, 'rgba(5,5,7,0)');
    ctx.fillStyle = sh;
    ctx.fillRect(0, 0, 512, 512);
    ctx.restore();

    // Sống mũi & nếp nhăn bên phải
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(255, 178); ctx.quadraticCurveTo(235, 220, 215, 232);
    ctx.quadraticCurveTo(248, 246, 282, 234);
    ctx.moveTo(315, 218); ctx.quadraticCurveTo(335, 225, 326, 242);
    ctx.stroke();

    // Miệng cười đen rộng bên phải với 2 hàng răng kim nhọn dày đặc (Ảnh #2)
    ctx.fillStyle = '#030304';
    ctx.beginPath();
    ctx.moveTo(175, 268);
    ctx.quadraticCurveTo(300, 315, 420, 238);
    ctx.quadraticCurveTo(405, 395, 290, 412);
    ctx.quadraticCurveTo(185, 400, 175, 268);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#9ca3af';
    for (let i = 0; i < 11; i++) {
      const t = i / 10;
      const tx = 205 + t * 185;
      const midY = 335 - t * 22;
      // Răng kim trên & dưới
      ctx.beginPath(); ctx.moveTo(tx - 5, midY - 42); ctx.lineTo(tx, midY - 4); ctx.lineTo(tx + 5, midY - 42); ctx.fill();
      ctx.beginPath(); ctx.moveTo(tx - 5, midY + 42); ctx.lineTo(tx, midY + 4); ctx.lineTo(tx + 5, midY + 42); ctx.fill();
    }

    // MỘT CON MẮT VÀNG RỰC CHÓI HẮT ÁNH SÁNG XUỐNG MÁ (Ảnh #2!)
    const eg = ctx.createRadialGradient(328, 175, 6, 328, 200, 75);
    eg.addColorStop(0, 'rgba(255, 255, 255, 1)');
    eg.addColorStop(0.28, 'rgba(250, 204, 21, 0.95)');
    eg.addColorStop(0.65, 'rgba(234, 179, 8, 0.45)');
    eg.addColorStop(1, 'rgba(234, 179, 8, 0)');
    ctx.fillStyle = eg;
    ctx.beginPath();
    ctx.ellipse(328, 198, 62, 82, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(328, 170, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(328, 170, 5, 0, Math.PI * 2); ctx.fill();

    return c;
  }

  const faceCanvas = createMoutFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);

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
          // Lọc nền cỏ xanh lục/nâu ngoài viền đen mặt
          const isGreenBg = (d[p + 1] > d[p] + 10 && d[p + 1] > d[p + 2] + 10);
          if (!isGreenBg && (d[p] < 35 && d[p + 1] < 35 && d[p + 2] < 35)) continue;
          if (isGreenBg || d[p] > 50) {
            d[p] = 5; d[p + 1] = 5; d[p + 2] = 7;
            const x = idx % 512, y = (idx / 512) | 0;
            if (x > 0) stack.push(idx - 1); if (x < 511) stack.push(idx + 1);
            if (y > 0) stack.push(idx - 512); if (y < 511) stack.push(idx + 512);
          }
        }
        tctx.putImageData(im, 0, 0);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-mout img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'mout_face.png';
  })();

  // 2. OBJECT POOLS CHO TOÀN BỘ EFFECT HOÀNG KIM (ZERO-LAG, NO SPHERES, NO POINTLIGHT)
  let poolReady = false;
  const slashPool = [];
  const starNeedlePool = [];
  const activeVFX = [];
  let smashStarObj = null;
  let yellowWaveObj = null;
  let powerBeamObj = null;
  let lastVfxTime = -1;

  function createGoldSlashTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(250, 204, 21, 0.92)';
    ctx.beginPath(); ctx.arc(64, 64, 60, -Math.PI * 0.72, Math.PI * 0.16);
    ctx.arc(64, 64, 34, Math.PI * 0.16, -Math.PI * 0.72, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.beginPath(); ctx.arc(62, 62, 56, -Math.PI * 0.65, Math.PI * 0.10);
    ctx.arc(62, 62, 48, Math.PI * 0.10, -Math.PI * 0.65, true); ctx.closePath(); ctx.fill();
    return new THREE.CanvasTexture(c);
  }
  const goldSlashTex = createGoldSlashTex();

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 6 Lưỡi chém Năng Lượng Vàng
    const sGeo = new THREE.PlaneGeometry(4.8, 4.8);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: goldSlashTex, color: 0xffffff, transparent: true, opacity: 0,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(sGeo, mat);
      const holder = new THREE.Group();
      holder.add(m); holder.visible = false;
      api.scene.add(holder);
      slashPool.push({ holder, mesh: m, mat, busy: false });
    }

    // B) Pool 16 Tia Sao Vàng nhọn
    const nGeo = new THREE.ConeGeometry(0.14, 1.35, 4);
    nGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xfef08a : 0xfacc15, transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(nGeo, mat);
      m.visible = false;
      api.scene.add(m);
      starNeedlePool.push({ mesh: m, mat, busy: false });
    }

    // C) [1] Ground Smash: Sao 8 cánh + Vòng sóng chấn động vàng
    const gsGroup = new THREE.Group();
    const gsMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false
    });
    const gsRing = new THREE.Mesh(new THREE.RingGeometry(4.2, 6.8, 8), gsMat);
    gsRing.rotation.x = -Math.PI / 2; gsRing.position.y = 0.08;
    gsGroup.add(gsRing);
    for (let i = 0; i < 4; i++) {
      const r = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 13.0), gsMat);
      r.rotation.x = -Math.PI / 2; r.rotation.z = (i * Math.PI) / 4; r.position.y = 0.10;
      gsGroup.add(r);
    }
    gsGroup.visible = false;
    api.scene.add(gsGroup);
    smashStarObj = { group: gsGroup, mat: gsMat };

    // D) [2] Yellow Wave: Làn Sóng Lưỡi Liềm Vàng bay tới trước
    const ywGroup = new THREE.Group();
    const ywMat = new THREE.MeshBasicMaterial({
      map: goldSlashTex, color: 0xfef08a, transparent: true, opacity: 0.95,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const ywArc1 = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), ywMat);
    ywArc1.rotation.x = -Math.PI / 2; ywArc1.rotation.z = -Math.PI * 0.25;
    const ywArc2 = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.6), ywMat);
    ywArc2.rotation.z = -Math.PI * 0.25;
    ywGroup.add(ywArc1, ywArc2);
    ywGroup.visible = false;
    api.scene.add(ywGroup);
    yellowWaveObj = { group: ywGroup, mat: ywMat };

    // E) [4] Power Of Yellow: Cột Tia Trời Khổng Lồ + Vụ Nổ Chữ Thập Vàng (NO SPHERE!)
    const pbGroup = new THREE.Group();
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending
    });
    const beamOuterMat = new THREE.MeshBasicMaterial({
      color: 0xeab308, transparent: true, opacity: 0.65, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const colCore = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.4, 28, 8), beamMat);
    colCore.position.y = 14;
    const colOuter = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.8, 28, 8, 1, true), beamOuterMat);
    colOuter.position.y = 14;

    const eruptGroup = new THREE.Group();
    const erMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const erCross1 = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 16), erMat); erCross1.rotation.x = -Math.PI / 2; erCross1.position.y = 0.14;
    const erCross2 = new THREE.Mesh(new THREE.PlaneGeometry(16, 1.8), erMat); erCross2.rotation.x = -Math.PI / 2; erCross2.position.y = 0.15;
    const erPillar1 = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 14), erMat); erPillar1.position.y = 6.5;
    const erPillar2 = erPillar1.clone(); erPillar2.rotation.y = Math.PI / 2;
    eruptGroup.add(erCross1, erCross2, erPillar1, erPillar2);

    pbGroup.add(colCore, colOuter, eruptGroup);
    pbGroup.visible = false;
    api.scene.add(pbGroup);
    powerBeamObj = { group: pbGroup, colCore, colOuter, beamMat, beamOuterMat, eruptGroup, erMat };
  }

  function spawnGoldSlash(api, pos, yaw, tiltX, tiltZ, scale = 1.0) {
    ensurePools(api);
    const slot = slashPool.find(s => !s.busy) || slashPool[0];
    slot.busy = true;
    slot.mat.opacity = 0.95;
    slot.holder.position.set(pos.x + Math.sin(yaw) * 1.2, pos.y + 1.8, pos.z + Math.cos(yaw) * 1.2);
    slot.holder.rotation.set(0, yaw, 0);
    slot.holder.scale.setScalar(scale);
    slot.mesh.rotation.set(Math.PI / 2 + tiltX, tiltZ, 0);
    slot.holder.visible = true;
    activeVFX.push({ type: 'slash', slot, spin: (tiltZ >= 0 ? 1 : -1) * 7.5, age: 0, dur: 0.24 });
  }

  function spawnGoldNeedles(api, pos, yaw, count = 6) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const sp = starNeedlePool.find(s => !s.busy);
      if (!sp) break;
      sp.busy = true; sp.mat.opacity = 0.95;
      const a = yaw + (Math.random() - 0.5) * 2.2;
      sp.mesh.position.set(pos.x, pos.y + 1.6, pos.z);
      sp.mesh.rotation.set(0, a, 0);
      sp.mesh.visible = true;
      activeVFX.push({
        type: 'needle', slot: sp,
        vx: Math.sin(a) * (14 + Math.random() * 9),
        vy: 1.5 + Math.random() * 4,
        vz: Math.cos(a) * (14 + Math.random() * 9),
        age: 0, dur: 0.30
      });
    }
  }

  function triggerGoldenResonance(f, api) {
    if (f.meter >= 100 && !f.custom.resonance) {
      f.custom.resonance = true;
      f.custom.resTimer = 9.0;
      f.phase2 = true;
      if (f.rig.starMat) f.rig.starMat.color.setHex(0xffffff);
      api.AudioFX.scream();
      api.spawnRingVFX(f.pos, 0xfacc15, 0.5, 7.2, 0.45);
      api.addToast('TRUE GOLDEN RESONANCE (9s)! +15% DMG, -15% CD & Tia Sao Phụ!', '#facc15');
      if (f.isLocal) api.sendCustomEvent({ type: 'MOUT_RESONANCE' });
    }
  }

  function updateMoutVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'slash') {
        fx.slot.mesh.rotation.z += fx.spin * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.holder.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'needle') {
        fx.slot.mesh.position.x += fx.vx * dt;
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.position.z += fx.vz * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'smash') {
        smashStarObj.group.scale.setScalar(0.35 + t * 0.85);
        smashStarObj.group.rotation.y += dt * 3;
        smashStarObj.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { smashStarObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'wave') {
        yellowWaveObj.group.position.x += fx.vx * dt;
        yellowWaveObj.group.position.z += fx.vz * dt;
        yellowWaveObj.mat.opacity = 0.95 * (1 - Math.max(0, (t - 0.6) / 0.4));
        if (!fx.hit && !fx.visualOnly && fx.def && yellowWaveObj.group.position.distanceTo(fx.def.pos.clone().setY(1.6)) <= 2.9 + fx.def.cfg.hurtRadius) {
          fx.hit = true;
          const mult = fx.att.custom.resonance ? 1.15 : 1.0;
          api.applyHit(fx.att, fx.def, 72 * mult, { kb: 9.5, stun: 0.35 }, 'Yellow Wave!');
          spawnGoldNeedles(api, fx.def.pos, fx.yaw, 9);
          if (!fx.att.custom.resonance) { fx.att.meter = Math.min(100, fx.att.meter + 18); triggerGoldenResonance(fx.att, api); }
        }
        if (t >= 1 || fx.hit) { yellowWaveObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'flash') {
        fx.tickAcc += dt;
        if (fx.tickAcc >= 0.14 && fx.ticks < 3) {
          fx.tickAcc = 0; fx.ticks++;
          api.AudioFX.slash();
          spawnGoldSlash(api, fx.att.pos, fx.att.yaw, (fx.ticks - 2) * 0.45, fx.ticks % 2 === 0 ? 0.6 : -0.6, 1.25);
          if (!fx.visualOnly && fx.def && api.isHitInCone(fx.att, fx.def, 5.2, -0.3)) {
            const mult = fx.att.custom.resonance ? 1.15 : 1.0;
            api.applyHit(fx.att, fx.def, 18 * mult, { kb: 1.5, stun: 0.15 }, 'Yellow Flash');
          }
        }
        if (!fx.finisher && t >= 0.86) {
          fx.finisher = true;
          api.AudioFX.heavyHit();
          spawnGoldNeedles(api, fx.att.pos, fx.att.yaw, 10);
          if (!fx.visualOnly && fx.def && api.isHitInCone(fx.att, fx.def, 5.6, -0.1)) {
            const mult = fx.att.custom.resonance ? 1.15 : 1.0;
            api.applyHit(fx.att, fx.def, 32 * mult, { kb: 10.5, stun: 0.35 }, 'Yellow Flash Finisher!');
            if (!fx.att.custom.resonance) { fx.att.meter = Math.min(100, fx.att.meter + 20); triggerGoldenResonance(fx.att, api); }
          }
        }
        if (t >= 1) activeVFX.splice(i, 1);
      } else if (fx.type === 'power') {
        if (t < 0.38) {
          // Tia năng lượng vàng khổng lồ giáng thẳng từ trời xuống mặt đất!
          const p = t / 0.38;
          powerBeamObj.colCore.visible = true; powerBeamObj.colOuter.visible = true;
          powerBeamObj.eruptGroup.visible = false;
          powerBeamObj.colCore.scale.set(p, 1, p);
          powerBeamObj.colOuter.scale.set(p * 1.2, 1, p * 1.2);
          powerBeamObj.beamMat.opacity = 0.92;
          powerBeamObj.beamOuterMat.opacity = 0.65;
        } else {
          // Nổ lớn Chữ Thập Năng Lượng Vàng
          const bt = (t - 0.38) / 0.62;
          if (!fx.erupted) {
            fx.erupted = true;
            api.AudioFX.stomp();
            api.AudioFX.shotgun();
            api.spawnRingVFX(fx.pos, 0xfacc15, 0.8, 9.0, 0.45);
            spawnGoldNeedles(api, fx.pos, 0, 14);
            if (!fx.visualOnly && fx.def && fx.pos.distanceTo(fx.def.pos) <= 8.5) {
              const dmg = fx.att.custom.resonance ? 138 : 120;
              api.applyHit(fx.att, fx.def, dmg, {
                kb: 13, stun: 0.65, bleed: 2.5, ignoreBlock: !!fx.att.custom.resonance
              }, 'POWER OF YELLOW!');
            }
          }
          powerBeamObj.beamMat.opacity = 0.92 * (1 - bt);
          powerBeamObj.beamOuterMat.opacity = 0.65 * (1 - bt);
          powerBeamObj.eruptGroup.visible = true;
          powerBeamObj.eruptGroup.scale.setScalar(0.6 + bt * 0.9);
          powerBeamObj.eruptGroup.rotation.y += dt * 3;
          powerBeamObj.erMat.opacity = 0.95 * (1 - bt);
        }
        if (t >= 1) { powerBeamObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #1 (CỔ ÁO LÔNG VÀNG + NGÔI SAO 3 TIA NGỰC + 2 TRỤ LƠ LỬNG)
  function buildMoutRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x0b0a0d,
      headColor: 0x050507,
      torsoW: 1.32, torsoH: 1.42, torsoD: 0.72,
      legW: 0.58, legH: 1.38,
      armW: 0.54, armH: 1.36,
      headSize: 1.08,
      neckHeight: 0.54,
      faceCanvas
    });

    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) {
        o.material[4].map = faceTex;
        o.material[4].needsUpdate = true;
      }
    });

    // Cổ áo lông gai vàng nâu quanh vai (Ảnh #1)
    const furMat = new THREE.MeshStandardMaterial({ color: 0x7a6539, roughness: 0.95 });
    const furCollar = new THREE.Group();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.52, 5), furMat);
      tuft.position.set(Math.cos(a) * 0.62, rig.torsoH + 0.08, Math.sin(a) * 0.36);
      tuft.rotation.z = -Math.cos(a) * 0.55;
      tuft.rotation.x = Math.sin(a) * 0.55;
      furCollar.add(tuft);
    }
    rig.bodyPivot.add(furCollar);

    // Biểu tượng Ngôi Sao 3 Tia Vàng Chói + Vết Nứt giữa ngực (Ảnh #1!)
    const starMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const chestStar = new THREE.Group();
    chestStar.position.set(0, rig.torsoH * 0.55, 0.38);
    const coreDot = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), starMat);
    chestStar.add(coreDot);
    const rayAngles = [0.65, -1.9, -2.55];
    for (const ang of rayAngles) {
      const ray = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.72, 4), starMat);
      ray.position.set(Math.cos(ang) * 0.32, Math.sin(ang) * 0.32, 0);
      ray.rotation.z = ang - Math.PI / 2;
      chestStar.add(ray);
    }
    rig.bodyPivot.add(chestStar);

    // HAI KHỐI TRỤ ĐEN VIỀN VÀNG LƠ LỬNG HAI BÊN HÔNG (Ảnh #1!)
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x0f0d10, roughness: 0.7 });
    const trimMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    function makeFloatingPillar(sideX) {
      const pg = new THREE.Group();
      pg.position.set(sideX * 1.65, 1.35, 0.15);
      const block = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.65, 0.62), pillarMat);
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.14, 0.65), trimMat);
      band.position.y = 0.25;
      pg.add(block, band);
      rig.root.add(pg);
      return pg;
    }
    rig.pillarL = makeFloatingPillar(-1);
    rig.pillarR = makeFloatingPillar(1);
    rig.starMat = starMat;
    rig.chestStar = chestStar;

    return rig;
  }

  // 4. ĐĂNG KÝ MOUT VÀO ENGINE
  registerCharacter({
    id: 'mout',
    name: 'Mout',
    role: 'Golden Star Sovereign / Blitz',
    difficulty: '★★★☆☆ (Trung bình - Lướt chớp & Tia Trời)',
    maxHp: 1150,
    speed: 13.0,
    hurtRadius: 1.12,
    m1Range: 4.8,
    m1Damages: [24, 26, 28, 40],
    m1Cooldown: 0.37,
    meterTitle: 'STARLIGHT (100% → True Golden Resonance 9s)',
    lore: 'Xuất hiện từ Yellow Blood Cup trong World of Trollge, Mout mang nửa khuôn mặt chìm trong bóng tối, hàm răng kim sắc lẹm và con mắt vàng rực chói. Với biểu tượng ngôi sao 3 tia trước ngực và hai khối trụ lơ lửng hộ thể, hắn giáng xuống Power Of Yellow hủy diệt.',
    passives: [
      { name: 'Twin Floating Pillars (Song Trụ)', desc: 'Hai khối trụ đen viền vàng lơ lửng hai bên tham gia đánh M1 tầm xa (4.8m) và xoay ra trước che chắn khi Block.' },
      { name: 'True Golden Resonance (9s)', desc: 'M1 & Skill tích Starlight. Đạt 100% bùng nổ Resonance 9s: +15% Sát thương, -15% Hồi chiêu và M1 Hit 4 bắn thêm Tia Sao Vàng (+14 DMG)!' },
      { name: 'Yellow Blood Resilience', desc: 'Giảm 20% thời gian bị làm chậm (Slow) nhờ dòng máu vàng huyền thoại.' }
    ],
    m1Desc: 'Golden Star Strikes (4 Hit): Trụ Trái đấm → Trụ Phải quét → Song Trụ kẹp chéo → Giáng nổ sao vàng (24 → 26 → 28 → 40 DMG).',
    skills: [
      { key: '1', name: 'Ground Smash', cd: 8.5, desc: 'Bay lên không rồi giáng mạnh xuống đất, tạo Sóng Sao Vàng 8 cánh (6.8m) gây 76 DMG + Stun 0.6s (Wiki).' },
      { key: '2', name: 'Yellow Wave', cd: 9.5, desc: 'Đấm tung Làn Sóng Lưỡi Liềm Vàng dài 18m xé gió gây 72 DMG & đẩy lùi mạnh (Wiki).' },
      { key: '3', name: 'Yellow Flash', cd: 10.5, desc: 'Lao vút trong chớp vàng chém 3 nhát (18 × 3) kết thúc bằng cú đấm nổ năng lượng vàng 32 DMG (Tổng 86 DMG) (Wiki).' },
      { key: '4', name: 'Power Of Yellow', cd: 15, desc: 'Phóng Cột Tia Vàng Khổng Lồ từ trời xuống vị trí địch (14m), kích nổ 120 DMG (138 DMG khi Resonance) + Stun 0.65s (Wiki)!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildMoutRig,
    slashColor: () => 0xfacc15,
    getDmgMult: (att) => att.custom.resonance ? 1.15 : 1.0,
    getCdMult: (att) => att.custom.resonance ? 0.85 : 1.0,
    getMeterPercent: (f) => f.custom.resonance ? Math.round((f.custom.resTimer / 9) * 100) : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.resonance ? `RESONANCE (${f.custom.resTimer.toFixed(1)}s)` : `${Math.round(f.meter)}% STARLIGHT`,

    getM1HitOpts: (att, step) => ({
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 9.5 : 2.2
    }),
    onM1Hit: (att, def, step, api) => {
      if (step === 4 && att.custom.resonance) {
        def.hp = Math.max(1, def.hp - 14);
        spawnGoldNeedles(api, def.pos, att.yaw, 6);
      }
      if (!att.custom.resonance) {
        att.meter = Math.min(100, att.meter + (step === 4 ? 12 : 7));
        triggerGoldenResonance(att, api);
      }
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.34;
      if (step === 1) spawnGoldSlash(api, att.pos, att.yaw, -0.15, 0.45, 0.95);
      else if (step === 2) spawnGoldSlash(api, att.pos, att.yaw, 0.15, -0.45, 0.95);
      else if (step === 3) {
        spawnGoldSlash(api, att.pos, att.yaw, 0.4, 0.65, 1.1);
        spawnGoldSlash(api, att.pos, att.yaw, -0.4, -0.65, 1.1);
      } else if (step === 4) {
        spawnGoldNeedles(api, att.pos, att.yaw, 8);
      }
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));

      if (idx === 0) {
        // [1] Ground Smash (Wiki: Rises up and smashes ground -> AOE yellow shockwave)
        att.animAction = 'gsmash';
        att.animTimer = 0.56;
        att.custom.skillAnim = 'gsmash';
        att.custom.skillTime = 0;
        setTimeout(() => {
          if (att.hp <= 0) return;
          api.AudioFX.stomp();
          smashStarObj.group.position.set(att.pos.x, 0, att.pos.z);
          smashStarObj.group.visible = true;
          activeVFX.push({ type: 'smash', age: 0, dur: 0.48 });
          spawnGoldNeedles(api, att.pos, 0, 10);
          if (def && att.pos.distanceTo(def.pos) <= 6.8) {
            const mult = att.custom.resonance ? 1.15 : 1.0;
            api.applyHit(att, def, 76 * mult, { stun: 0.6, kb: 7 }, 'Ground Smash!');
            if (!att.custom.resonance) { att.meter = Math.min(100, att.meter + 18); triggerGoldenResonance(att, api); }
          }
        }, 280);
      } else if (idx === 1) {
        // [2] Yellow Wave (Wiki: Punches sending out a yellow wave)
        att.animAction = 'ywave';
        att.animTimer = 0.42;
        att.custom.skillAnim = 'ywave';
        att.custom.skillTime = 0;
        api.AudioFX.slash();
        yellowWaveObj.group.position.set(att.pos.x + fwd.x * 1.6, 1.6, att.pos.z + fwd.z * 1.6);
        yellowWaveObj.group.rotation.y = att.yaw;
        yellowWaveObj.group.visible = true;
        activeVFX.push({
          type: 'wave', att, def, yaw: att.yaw,
          vx: fwd.x * 30, vz: fwd.z * 30, hit: false, age: 0, dur: 0.60
        });
        if (att.isLocal) api.sendCustomEvent({ type: 'MOUT_WAVE', pos: yellowWaveObj.group.position.toArray(), yaw: att.yaw });
      } else if (idx === 2) {
        // [3] Yellow Flash (Wiki: Rushes forward slashing, ending with punch sending yellow energy)
        att.animAction = 'yflash';
        att.animTimer = 0.58;
        att.custom.skillAnim = 'yflash';
        att.custom.skillTime = 0;
        att.vel.x = fwd.x * 29; att.vel.z = fwd.z * 29;
        activeVFX.push({ type: 'flash', att, def, tickAcc: 0.1, ticks: 0, finisher: false, age: 0, dur: 0.56 });
      } else if (idx === 3) {
        // [4] Power Of Yellow (Wiki: Fires huge yellow beam onto ground -> enormous explosion)
        att.animAction = 'power';
        att.animTimer = 0.90;
        att.custom.skillAnim = 'power';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        const targetPos = (def && att.pos.distanceTo(def.pos) <= 14.5)
          ? def.pos.clone()
          : att.pos.clone().addScaledVector(fwd, 7.5);
        targetPos.y = 0;
        setTimeout(() => {
          if (att.hp <= 0) return;
          powerBeamObj.group.position.copy(targetPos);
          powerBeamObj.group.visible = true;
          activeVFX.push({ type: 'power', att, def, pos: targetPos, erupted: false, age: 0, dur: 0.95 });
          if (att.isLocal) api.sendCustomEvent({ type: 'MOUT_POWER', pos: targetPos.toArray() });
        }, 220);
      }
    },

    onTakeDamage: (def) => {
      if (def.slowTimer > 0) def.slowTimer *= 0.80;
    },

    onNetEvent: (f, other, payload, api) => {
      ensurePools(api);
      if (payload?.type === 'MOUT_RESONANCE') {
        f.custom.resonance = true; f.custom.resTimer = 9.0; f.phase2 = true;
        if (f.rig.starMat) f.rig.starMat.color.setHex(0xffffff);
      } else if (payload?.type === 'MOUT_WAVE' && payload.pos) {
        const yw = payload.yaw || 0;
        yellowWaveObj.group.position.fromArray(payload.pos);
        yellowWaveObj.group.rotation.y = yw; yellowWaveObj.group.visible = true;
        activeVFX.push({
          type: 'wave', att: f, def: other, yaw: yw,
          vx: Math.sin(yw) * 30, vz: Math.cos(yw) * 30, hit: false, visualOnly: true, age: 0, dur: 0.60
        });
      } else if (payload?.type === 'MOUT_POWER' && payload.pos) {
        const p = new api.THREE.Vector3().fromArray(payload.pos);
        powerBeamObj.group.position.copy(p); powerBeamObj.group.visible = true;
        activeVFX.push({ type: 'power', att: f, def: other, pos: p, erupted: false, visualOnly: true, age: 0, dur: 0.95 });
      }
    },

    // ANIMATION CONTROLLER (SONG TRỤ LƠ LỬNG + BAY ĐẬP GROUND SMASH + CHỚP VÀNG)
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateMoutVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 1.38;
      rig.bodyPivot.position.y = baseH;

      if (f.custom.resonance) {
        f.custom.resTimer -= dt;
        f.meter = Math.max(0, (f.custom.resTimer / 9) * 100);
        if (f.custom.resTimer <= 0) {
          f.custom.resonance = false; f.phase2 = false; f.meter = 0;
          if (rig.starMat) rig.starMat.color.setHex(0xfef08a);
          api.addToast('True Golden Resonance kết thúc.', '#facc15');
        }
      }

      // Vị trí mặc định 2 khối trụ lơ lửng hai bên hông
      const pFloat = Math.sin(timeNow * 3.6) * 0.18;
      rig.pillarL.position.set(-1.65, 1.35 + pFloat, 0.15);
      rig.pillarR.position.set(1.65, 1.35 - pFloat, 0.15);
      rig.pillarL.rotation.set(0, 0, 0);
      rig.pillarR.rotation.set(0, 0, 0);

      rig.headPivot.rotation.set(0, 0, Math.sin(timeNow * 2.5) * 0.05);

      if (f.blocking) {
        // Hai khối trụ bay ra trước mặt ghép thành khiên chắn!
        rig.pillarL.position.set(-0.55, 1.8, 1.35);
        rig.pillarR.position.set(0.55, 1.8, 1.35);
        rig.armLPivot.rotation.x = -1.2; rig.armRPivot.rotation.x = -1.2;
        return;
      }

      // 1) M1: Song Trụ tham gia đấm & đập cùng tay!
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const pw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;

        if (s === 1) {
          rig.pillarL.position.set(-0.8, 1.7, 2.5 * pw);
          rig.pillarL.rotation.x = 1.2 * pw;
          rig.armLPivot.rotation.x = -1.5 * pw;
        } else if (s === 2) {
          rig.pillarR.position.set(0.8, 1.7, 2.5 * pw);
          rig.pillarR.rotation.x = 1.2 * pw;
          rig.armRPivot.rotation.x = -1.5 * pw;
        } else if (s === 3) {
          rig.bodyPivot.rotation.y = p * Math.PI * 2;
          rig.pillarL.position.set(-1.3, 1.8, 1.4 * pw);
          rig.pillarR.position.set(1.3, 1.8, 1.4 * pw);
        } else if (s === 4) {
          rig.bodyPivot.rotation.x = 0.35 * pw;
          rig.pillarL.position.set(-0.6, 1.0 - 0.6 * pw, 2.3 * pw);
          rig.pillarR.position.set(0.6, 1.0 - 0.6 * pw, 2.3 * pw);
          rig.armLPivot.rotation.x = -2.0 * pw; rig.armRPivot.rotation.x = -2.0 * pw;
        }
        return;
      }

      // 2) Skill Animations
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'gsmash') {
          // Bay vọt lên rồi giáng sầm xuống mặt đất!
          const lift = st < 0.28 ? (st / 0.28) * 2.4 : Math.max(0, 2.4 * (1 - (st - 0.28) / 0.16));
          rig.bodyPivot.position.y = baseH + lift;
          rig.armLPivot.rotation.x = st < 0.28 ? -2.8 : 0.4;
          rig.armRPivot.rotation.x = st < 0.28 ? -2.8 : 0.4;
          rig.pillarL.position.y = 1.35 + lift; rig.pillarR.position.y = 1.35 + lift;
          return;
        }
        if (f.custom.skillAnim === 'ywave') {
          rig.armRPivot.rotation.x = -1.65; rig.bodyPivot.rotation.y = -0.45;
          rig.pillarR.position.set(0.7, 1.9, 2.2);
          return;
        }
        if (f.custom.skillAnim === 'yflash') {
          rig.bodyPivot.rotation.x = 0.55;
          rig.bodyPivot.rotation.y = Math.sin(st * 30) * 0.9;
          rig.pillarL.position.set(-1.9, 1.6, -0.8);
          rig.pillarR.position.set(1.9, 1.6, -0.8);
          return;
        }
        if (f.custom.skillAnim === 'power') {
          rig.bodyPivot.position.y = baseH + 1.1;
          rig.bodyPivot.rotation.x = -0.25;
          rig.armLPivot.rotation.z = -1.1; rig.armRPivot.rotation.z = 1.1;
          rig.pillarL.position.set(-1.8, 3.2, 0.5);
          rig.pillarR.position.set(1.8, 3.2, 0.5);
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Idle / Run
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) rig.bodyPivot.rotation.x = 0.20;
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 13.5 && bot.cds[3] <= 0 && Math.random() < 0.42) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.5; return true; // Power Of Yellow
      }
      if (dist > 6 && dist < 13 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true; // Yellow Flash
      }
      if (dist > 5 && dist < 16 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.0; return true; // Yellow Wave
      }
      if (dist < 6.4 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Ground Smash
      }
      return false;
    }
  });
})();