/* ============================================================
   DIVERSER (WORLD OF TROLLGE) — STAR-MARK COMBO & COSMIC MARTIAL (ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="diverser.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm ảnh 2 tên "diverser_face.png"
    vào cùng thư mục để tự động cắt nền và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT ĐEN VIỀN XANH COBALT, MẮT NGÔI SAO 5 CÁNH & RĂNG SÁNG (ẢNH #2)
  function createDiverserFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#04050a';
    ctx.fillRect(0, 0, 512, 512);

    // Khối đầu đen ánh viền xanh dương cobalt ở bên trái/trán
    const fg = ctx.createRadialGradient(135, 165, 25, 256, 256, 250);
    fg.addColorStop(0, '#1d4ed8');
    fg.addColorStop(0.38, '#0b1536');
    fg.addColorStop(0.75, '#05070e');
    fg.addColorStop(1, '#020306');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(256, 260, 208, 198, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hàm răng phát sáng xanh-trắng (Ảnh #2)
    ctx.shadowColor = '#60a5fa';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#dbeafe';
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      const x = 112 + t * 268;
      const yMid = 328 + Math.sin(t * Math.PI) * 32;
      const w = 24 - Math.abs(t - 0.5) * 8;
      ctx.beginPath(); ctx.roundRect(x, yMid - 34, w, 26, 5); ctx.fill();
      ctx.beginPath(); ctx.roundRect(x, yMid + 4, w, 26, 5); ctx.fill();
    }

    // Hai mắt Ngôi Sao 5 cánh xanh Cyan phát sáng (Ảnh #2!)
    function drawStarEye(cx, cy, outerR, innerR) {
      const eg = ctx.createRadialGradient(cx, cy, 4, cx, cy, outerR * 1.45);
      eg.addColorStop(0, 'rgba(224, 242, 254, 1)');
      eg.addColorStop(0.45, 'rgba(56, 189, 248, 0.85)');
      eg.addColorStop(1, 'rgba(29, 78, 216, 0)');
      ctx.fillStyle = eg;
      ctx.beginPath(); ctx.arc(cx, cy, outerR * 1.45, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#bae6fd';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = (i % 2 === 0) ? outerR : innerR;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 22;
    drawStarEye(184, 168, 36, 16);
    drawStarEye(332, 168, 36, 16);
    ctx.shadowBlur = 0;

    return c;
  }

  const faceCanvas = createDiverserFaceCanvas();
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
          const isGreenBg = (d[p + 1] > d[p] + 8 && d[p + 1] > d[p + 2] + 8);
          const isGreyBg = (d[p] > 65 && d[p + 1] > 75 && d[p + 2] > 85 && Math.abs(d[p] - d[p + 2]) < 45);
          if (!isGreenBg && !isGreyBg) continue;
          d[p] = 4; d[p + 1] = 5; d[p + 2] = 10;
          const x = idx % 512, y = (idx / 512) | 0;
          if (x > 0) stack.push(idx - 1); if (x < 511) stack.push(idx + 1);
          if (y > 0) stack.push(idx - 512); if (y < 511) stack.push(idx + 512);
        }
        tctx.putImageData(im, 0, 0);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-diverser img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'diverser_face.png';
  })();

  // 2. OBJECT POOLS CHO HIỆU ỨNG TINH TÚ XANH COBALT (ZERO-LAG, NO SPHERES, NO POINTLIGHT)
  let poolReady = false;
  const slashPool = [];
  const starBoltPool = [];
  const activeVFX = [];
  let starCrestObj = null;
  let blueBeamObj = null;
  let hyperversalObj = null;
  let lastVfxTime = -1;

  function createBlueSlashTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(37, 99, 235, 0.9)';
    ctx.beginPath(); ctx.arc(64, 64, 60, -Math.PI * 0.72, Math.PI * 0.16);
    ctx.arc(64, 64, 34, Math.PI * 0.16, -Math.PI * 0.72, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(186, 230, 253, 0.95)';
    ctx.beginPath(); ctx.arc(62, 62, 56, -Math.PI * 0.65, Math.PI * 0.1);
    ctx.arc(62, 62, 49, Math.PI * 0.1, -Math.PI * 0.65, true); ctx.closePath(); ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  function createStarShurikenTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = (i % 2 === 0) ? 58 : 22;
      const px = 64 + Math.cos(a) * r, py = 64 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(64, 64, 16, 0, Math.PI * 2); ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  const blueSlashTex = createBlueSlashTex();
  const starShurikenTex = createStarShurikenTex();

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 6 Lưỡi chém Xanh Tinh Tú
    const sGeo = new THREE.PlaneGeometry(4.8, 4.8);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: blueSlashTex, color: 0xffffff, transparent: true, opacity: 0,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(sGeo, mat);
      const holder = new THREE.Group();
      holder.add(m); holder.visible = false;
      api.scene.add(holder);
      slashPool.push({ holder, mesh: m, mat, busy: false });
    }

    // B) Pool 8 Phi Tiêu Ngôi Sao 5 Cánh ([3] Blue Barrage & Starburst)
    const stPlaneGeo = new THREE.PlaneGeometry(1.5, 1.5);
    for (let i = 0; i < 8; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: starShurikenTex, color: 0xffffff, transparent: true, opacity: 0.95,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const p1 = new THREE.Mesh(stPlaneGeo, mat); p1.rotation.x = -Math.PI / 2;
      const p2 = new THREE.Mesh(stPlaneGeo, mat);
      const g = new THREE.Group();
      g.add(p1, p2);
      g.visible = false;
      api.scene.add(g);
      starBoltPool.push({ group: g, mat, busy: false });
    }

    // C) Ấn Ngôi Sao Đánh Dấu dưới chân địch (Star-Marked Target)
    const scGroup = new THREE.Group();
    const scMat = new THREE.MeshBasicMaterial({
      map: starShurikenTex, color: 0x38bdf8, transparent: true, opacity: 0.85,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const scPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), scMat);
    scPlane.rotation.x = -Math.PI / 2; scPlane.position.y = 0.08;
    scGroup.add(scPlane);
    scGroup.visible = false;
    api.scene.add(scGroup);
    starCrestObj = { group: scGroup, mat: scMat };

    // D) [1] Blue Beam (Tia Plasma Cobalt-Cyan 2 lớp + Vòng Sao Xoay)
    const bbGroup = new THREE.Group();
    const cGeo = new THREE.CylinderGeometry(0.32, 0.38, 17, 6);
    cGeo.translate(0, 8.5, 0); cGeo.rotateX(Math.PI / 2);
    const oGeo = new THREE.CylinderGeometry(0.75, 0.92, 17, 8, 1, true);
    oGeo.translate(0, 8.5, 0); oGeo.rotateX(Math.PI / 2);
    const bCore = new THREE.Mesh(cGeo, new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.96 }));
    const bOuter = new THREE.Mesh(oGeo, new THREE.MeshBasicMaterial({
      color: 0x2563eb, transparent: true, opacity: 0.68, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    const bRing = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.5, 5), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
    bRing.position.z = 1.0;
    bbGroup.add(bCore, bOuter, bRing);
    bbGroup.visible = false;
    api.scene.add(bbGroup);
    blueBeamObj = { group: bbGroup, core: bCore, outer: bOuter, ring: bRing };

    // E) [4] Hyperversal (Pháp trận Sao 5 Cánh + 6 Tia Hội Tụ + Nổ Chữ Thập Siêu Tân Tinh — NO SPHERE!)
    const hvGroup = new THREE.Group();
    const hvRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.9, wireframe: true
    });
    const hvMandala = new THREE.Mesh(new THREE.RingGeometry(3.2, 8.4, 5), hvRingMat);
    hvMandala.rotation.x = -Math.PI / 2; hvMandala.position.y = 0.12;
    const hvStar = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshBasicMaterial({
      map: starShurikenTex, color: 0x60a5fa, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    hvStar.rotation.x = -Math.PI / 2; hvStar.position.y = 0.14;

    const beamGeo = new THREE.CylinderGeometry(0.28, 0.45, 14, 6);
    const rays = [];
    const rayMat = new THREE.MeshBasicMaterial({
      color: 0x93c5fd, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending
    });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const r = new THREE.Mesh(beamGeo, rayMat);
      r.position.set(Math.cos(a) * 5.2, 5.5, Math.sin(a) * 5.2);
      r.lookAt(0, 0.5, 0); r.rotateX(Math.PI / 2);
      hvGroup.add(r);
      rays.push(r);
    }
    const burstMat = new THREE.MeshBasicMaterial({
      color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const bCol1 = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 16), burstMat); bCol1.position.y = 7;
    const bCol2 = bCol1.clone(); bCol2.rotation.y = Math.PI / 2;
    hvGroup.add(hvMandala, hvStar, bCol1, bCol2);
    hvGroup.visible = false;
    api.scene.add(hvGroup);
    hyperversalObj = { group: hvGroup, mandala: hvMandala, star: hvStar, rays, rayMat, burstMat };
  }

  function spawnBlueSlash(api, pos, yaw, tiltX, tiltZ, scale = 1.0) {
    ensurePools(api);
    const slot = slashPool.find(s => !s.busy) || slashPool[0];
    slot.busy = true;
    slot.mat.opacity = 0.94;
    slot.holder.position.set(pos.x + Math.sin(yaw) * 1.2, pos.y + 1.8, pos.z + Math.cos(yaw) * 1.2);
    slot.holder.rotation.set(0, yaw, 0);
    slot.holder.scale.setScalar(scale);
    slot.mesh.rotation.set(Math.PI / 2 + tiltX, tiltZ, 0);
    slot.holder.visible = true;
    activeVFX.push({ type: 'slash', slot, spin: (tiltZ >= 0 ? 1 : -1) * 7.8, age: 0, dur: 0.24 });
  }

  function applyStarMark(att, def, api) {
    if (!def || def.hp <= 0) return;
    att.custom.starMarkedTimer = 4.5;
    att.meter = 100;
    ensurePools(api);
    starCrestObj.group.visible = true;
  }

  function tryConsumeStarMark(att, def, skillIdx, baseCd, api) {
    if ((att.custom.starMarkedTimer || 0) > 0 && def) {
      att.custom.starMarkedTimer = 0;
      att.meter = 0;
      if (starCrestObj) starCrestObj.group.visible = false;
      // Kích nổ Starburst + Hoàn 35% CD + Hồi +15 HP!
      att.cds[skillIdx] = Math.max(0, att.cds[skillIdx] - baseCd * 0.35);
      att.hp = Math.min(att.maxHp, att.hp + 15);
      api.AudioFX.parry();
      api.spawnRingVFX(def.pos, 0x38bdf8, 0.5, 4.8, 0.35);
      api.applyHit(att, def, 24, { kb: 3 }, 'STARBURST DETONATE! (-35% CD)');
    }
  }

  function updateDiverserVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      if (fx.age < 0) continue;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'slash') {
        fx.slot.mesh.rotation.z += fx.spin * dt;
        fx.slot.mat.opacity = 0.94 * (1 - t);
        if (t >= 1) { fx.slot.holder.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'beam') {
        blueBeamObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 1.9, fx.att.pos.z);
        blueBeamObj.group.rotation.y = fx.yaw;
        const sc = t < 0.2 ? (t / 0.2) : (1 - (t - 0.2) / 0.8);
        blueBeamObj.core.scale.set(sc, sc, 1);
        blueBeamObj.outer.scale.set(sc * 1.15, sc * 1.15, 1);
        blueBeamObj.ring.rotation.z += dt * 16;
        blueBeamObj.ring.position.z = 1.0 + t * 14;
        if (t >= 1) { blueBeamObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'starbolt') {
        const s = fx.slot;
        if (!s.group.visible) s.group.visible = true;
        s.group.position.x += fx.vx * dt;
        s.group.position.z += fx.vz * dt;
        s.group.rotation.y += dt * 14;
        s.group.rotation.z += dt * 14;
        if (!fx.hit && !fx.visualOnly && fx.def && s.group.position.distanceTo(fx.def.pos.clone().setY(1.6)) <= 1.9 + fx.def.cfg.hurtRadius) {
          fx.hit = true;
          api.applyHit(fx.att, fx.def, 12, { kb: 1.2 }, 'Blue Star Bolt');
          applyStarMark(fx.att, fx.def, api);
        }
        if (t >= 1 || fx.hit) { s.group.visible = false; s.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'hyperversal') {
        hyperversalObj.mandala.rotation.z += dt * 3;
        hyperversalObj.star.rotation.z -= dt * 4;
        if (t < 0.55) {
          const p = t / 0.55;
          hyperversalObj.rayMat.opacity = 0.85;
          hyperversalObj.burstMat.opacity = 0;
          hyperversalObj.group.scale.setScalar(0.6 + p * 0.45);
        } else {
          const bt = (t - 0.55) / 0.45;
          if (!fx.exploded) {
            fx.exploded = true;
            api.AudioFX.stomp();
            api.AudioFX.shotgun();
            api.spawnRingVFX(fx.pos, 0x38bdf8, 0.8, 9.2, 0.45);
            if (!fx.visualOnly && fx.def && fx.pos.distanceTo(fx.def.pos) <= 8.5) {
              api.applyHit(fx.att, fx.def, 118, { stun: 0.6, kb: 13, ignoreBlock: true }, 'HYPERVERSAL!');
            }
          }
          hyperversalObj.rayMat.opacity = 0.85 * (1 - bt);
          hyperversalObj.burstMat.opacity = 0.95 * (1 - bt);
        }
        if (t >= 1) { hyperversalObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #1 (THÂN ĐEN VIỀN ÁNH XANH TINH TÚ + ĐẦU MẮT SAO 5 CÁNH)
  function buildDiverserRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x05060b,
      headColor: 0x04050a,
      torsoW: 1.26, torsoH: 1.38, torsoD: 0.68,
      legW: 0.56, legH: 1.36,
      armW: 0.50, armH: 1.32,
      headSize: 1.06,
      neckHeight: 0.52,
      faceCanvas
    });

    // Thân đen có ánh viền xanh dương tinh tú nhẹ
    const cosmicBlackMat = new THREE.MeshStandardMaterial({
      color: 0x060812, emissive: 0x1e3a8a, emissiveIntensity: 0.22, roughness: 0.45, metalness: 0.35
    });
    rig.bodyPivot.traverse((o) => { if (o.isMesh && o.parent === rig.bodyPivot) o.material = cosmicBlackMat; });
    rig.armLPivot.traverse((o) => { if (o.isMesh) o.material = cosmicBlackMat; });
    rig.armRPivot.traverse((o) => { if (o.isMesh) o.material = cosmicBlackMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = cosmicBlackMat; });
    rig.legRPivot.traverse((o) => { if (o.isMesh) o.material = cosmicBlackMat; });

    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) {
        o.material[4].map = faceTex;
        o.material[4].needsUpdate = true;
      }
    });

    return rig;
  }

  // 4. ĐĂNG KÝ DIVERSER VÀO ENGINE
  registerCharacter({
    id: 'diverser',
    name: 'Diverser',
    role: 'Cosmic Striker / CD-Reset',
    difficulty: '★★★★☆ (Khó - Đánh dấu Ấn Sao & Đá xoay)',
    maxHp: 1080,
    speed: 14.2,
    hurtRadius: 1.06,
    m1Range: 4.5,
    m1Damages: [23, 25, 27, 38],
    m1Cooldown: 0.35,
    meterTitle: 'STAR-MARKED TARGET (Kích nổ +24 DMG & Hoàn 35% CD)',
    lore: 'Ra đời từ Blue Blood Cup trong World of Trollge (đối trọng với Mout), Diverser sở hữu đôi mắt ngôi sao 5 cánh xanh cyan và hàm răng phát sáng. Hắn chiến đấu với tốc độ siêu việt cùng võ thuật tinh tú, tia Blue Beam và vụ nổ đa vũ trụ Hyperversal.',
    passives: [
      { name: 'Star-Marked Target (Cơ chế Combo Độc Bản)', desc: 'M1 Hit 4 & [3] Blue Barrage gắn Ấn Ngôi Sao lên địch (4.5s). Dùng [1] Blue Beam hoặc [2] Diversed trúng địch có Ấn sẽ kích nổ +24 DMG, hồi +15 HP & hoàn ngay 35% Hồi chiêu!' },
      { name: 'Astral Velocity', desc: 'Tốc chạy & ra đòn cực nhanh (14.2 Speed, 0.35s M1) với đòn đá xoay tầm cao ở M1 Hit 3.' },
      { name: 'Starlight Parry', desc: 'Khi đỡ đòn hoàn hảo (Parry) sẽ phản lại sóng sao gây thêm 18 DMG lên đối thủ.' }
    ],
    m1Desc: 'Star-Knuckle Rush (4 Hit): Jab trái → Móc phải → ĐÁ XOAY CAO → Đấm móc tung tia sao gắn Ấn Ngôi Sao (23 → 25 → 27 → 38 DMG).',
    skills: [
      { key: '1', name: 'Blue Beam', cd: 7.5, desc: 'Chụm 2 tay bắn Tia Plasma Xanh Cobalt dài 17m gây 76 DMG & đẩy lùi. Kích nổ Ấn Sao để hoàn 35% CD (Wiki)!' },
      { key: '2', name: 'Diversed', cd: 9, desc: 'Dịch chuyển chớp sao ra sau lưng địch (20m) và tung CÚ ĐÁ XOAY TRÊN KHÔNG gây 64 DMG + hất bay + Stun 0.35s (Wiki)!' },
      { key: '3', name: 'Blue Barrage', cd: 10.5, desc: 'Bắn liên thanh 8 Phi Tiêu Ngôi Sao 5 Cánh (12 DMG/tia) tầm 16m và gắn Ấn Ngôi Sao lên địch (Wiki).' },
      { key: '4', name: 'Hyperversal', cd: 14.5, desc: 'Bay lên mở Pháp Trận Ngôi Sao (8.5m) + 6 Tia Hội Tụ kích nổ Siêu Tân Tinh gây 118 DMG + Stun 0.6s (Wiki)!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildDiverserRig,
    slashColor: () => 0x38bdf8,
    getMeterPercent: (f) => (f.custom.starMarkedTimer > 0) ? Math.round((f.custom.starMarkedTimer / 4.5) * 100) : 0,
    getMeterLabel: (f) => (f.custom.starMarkedTimer > 0) ? `STAR-MARKED (${f.custom.starMarkedTimer.toFixed(1)}s)` : 'CHƯA ĐÁNH DẤU',

    getM1HitOpts: (att, step) => ({
      stun: step === 4 ? 0.28 : 0.08,
      kb: step === 4 ? 9.0 : 2.0
    }),
    onM1Hit: (att, def, step, api) => {
      if (step === 4) applyStarMark(att, def, api);
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.30;
      if (step === 1) spawnBlueSlash(api, att.pos, att.yaw, -0.2, 0.5, 0.95);
      else if (step === 2) spawnBlueSlash(api, att.pos, att.yaw, 0.2, -0.5, 0.95);
      else if (step === 3) spawnBlueSlash(api, att.pos, att.yaw, 0.05, 0.85, 1.15); // Đá xoay ngang!
      else if (step === 4) spawnBlueSlash(api, att.pos, att.yaw, -0.65, 0.65, 1.18);
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));

      if (idx === 0) {
        // [1] Blue Beam
        att.animAction = 'bbeam';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'bbeam';
        att.custom.skillTime = 0;
        api.AudioFX.shotgun();
        blueBeamObj.group.position.set(att.pos.x, att.pos.y + 1.9, att.pos.z);
        blueBeamObj.group.rotation.y = att.yaw;
        blueBeamObj.group.visible = true;
        activeVFX.push({ type: 'beam', att, yaw: att.yaw, age: 0, dur: 0.42 });

        if (def && api.isHitInCone(att, def, 17.0, 0.5)) {
          api.applyHit(att, def, 76, { kb: 8.5, stun: 0.28 }, 'Blue Beam!');
          tryConsumeStarMark(att, def, 0, 7.5, api);
        }
      } else if (idx === 1) {
        // [2] Diversed (Dịch chuyển ra sau lưng & Đá xoay văng!)
        att.animAction = 'diversed';
        att.animTimer = 0.44;
        att.custom.skillAnim = 'diversed';
        att.custom.skillTime = 0;
        api.AudioFX.slash();

        if (def && att.pos.distanceTo(def.pos) <= 20.5) {
          const defFwd = new THREE.Vector3(Math.sin(def.yaw), 0, Math.cos(def.yaw));
          const dest = def.pos.clone().addScaledVector(defFwd, -3.0);
          dest.y = 0;
          att.pos.x = dest.x; att.pos.z = dest.z;
          const look = def.pos.clone().sub(dest);
          att.yaw = Math.atan2(look.x, look.z);
        } else {
          att.pos.addScaledVector(fwd, 9.0);
        }
        api.spawnRingVFX(att.pos, 0x38bdf8, 0.4, 3.6, 0.3, 1.5);
        spawnBlueSlash(api, att.pos, att.yaw, 0.1, 0.85, 1.25);

        if (def && att.pos.distanceTo(def.pos) <= 5.5) {
          api.AudioFX.heavyHit();
          api.applyHit(att, def, 64, { kb: 12.5, stun: 0.35 }, 'Diversed Kick!');
          tryConsumeStarMark(att, def, 1, 9.0, api);
        }
      } else if (idx === 2) {
        // [3] Blue Barrage (8 Phi Tiêu Ngôi Sao 5 cánh bay liên thanh)
        att.animAction = 'barrage';
        att.animTimer = 0.55;
        att.custom.skillAnim = 'barrage';
        att.custom.skillTime = 0;
        api.AudioFX.slash();
        for (let k = 0; k < 8; k++) {
          const slot = starBoltPool[k];
          slot.busy = true;
          const spread = (k - 3.5) * 0.085;
          const ang = att.yaw + spread;
          slot.group.position.set(att.pos.x + Math.sin(ang) * 1.4, att.pos.y + 1.8, att.pos.z + Math.cos(ang) * 1.4);
          slot.group.visible = false;
          activeVFX.push({
            type: 'starbolt', slot, att, def,
            vx: Math.sin(ang) * 30, vz: Math.cos(ang) * 30,
            hit: false, age: -k * 0.045, dur: 0.55
          });
        }
      } else if (idx === 3) {
        // [4] Hyperversal (Pháp Trận Sao + Siêu Tân Tinh)
        att.animAction = 'hyper';
        att.animTimer = 0.90;
        att.custom.skillAnim = 'hyper';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        const pos = att.pos.clone(); pos.y = 0;
        hyperversalObj.group.position.copy(pos);
        hyperversalObj.group.visible = true;
        activeVFX.push({ type: 'hyperversal', att, def, pos, exploded: false, age: 0, dur: 0.92 });
        if (att.isLocal) api.sendCustomEvent({ type: 'DIV_HYPER', pos: pos.toArray() });
      }
    },

    onTakeDamage: (def, att, dmg, api) => {
      // Passive Starlight Parry: Nếu đang Parry (0.24s đầu của Block) -> phản 18 DMG
      if (def.blocking && att) {
        const blockAge = (performance.now() - def.blockStartTime) / 1000;
        if (blockAge <= 0.24) {
          att.hp = Math.max(1, att.hp - 18);
          api.spawnRingVFX(def.pos, 0x38bdf8, 0.4, 3.2, 0.28, 1.4);
        }
      }
    },

    onNetEvent: (f, other, payload, api) => {
      ensurePools(api);
      if (payload?.type === 'DIV_HYPER' && payload.pos) {
        const p = new api.THREE.Vector3().fromArray(payload.pos);
        hyperversalObj.group.position.copy(p); hyperversalObj.group.visible = true;
        activeVFX.push({ type: 'hyperversal', att: f, def: other, pos: p, exploded: true, visualOnly: true, age: 0, dur: 0.92 });
      }
    },

    // ANIMATION VÕ THUẬT TINH TÚ (CÓ ĐÒN ĐÁ XOAY HIGH KICK!)
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateDiverserVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 1.36;
      rig.bodyPivot.position.y = baseH;

      // Ấn Ngôi Sao dưới chân đối thủ bị đánh dấu
      if (f.custom.starMarkedTimer > 0) {
        f.custom.starMarkedTimer -= dt;
        if (other && other.hp > 0 && starCrestObj) {
          starCrestObj.group.position.set(other.pos.x, 0, other.pos.z);
          starCrestObj.group.rotation.y += dt * 4;
          starCrestObj.group.visible = true;
        }
        if (f.custom.starMarkedTimer <= 0 && starCrestObj) {
          starCrestObj.group.visible = false;
        }
      }

      rig.headPivot.rotation.set(0, 0, Math.sin(timeNow * 3.0) * 0.04);

      if (f.blocking) {
        rig.armLPivot.rotation.x = -1.35; rig.armRPivot.rotation.x = -1.35;
        rig.armLPivot.rotation.z = -0.5; rig.armRPivot.rotation.z = 0.5;
        return;
      }

      // 1) M1 Võ Thuật (Có ĐÁ XOAY CAO ở Hit 3!)
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const pw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;

        if (s === 1) {
          rig.bodyPivot.rotation.y = 0.55 * pw; rig.armLPivot.rotation.x = -1.6 * pw;
        } else if (s === 2) {
          rig.bodyPivot.rotation.y = -0.6 * pw; rig.armRPivot.rotation.x = -1.6 * pw;
        } else if (s === 3) {
          // ĐÁ XOAY TẦM CAO (High Spin Kick!)
          rig.bodyPivot.rotation.y = p * Math.PI * 2;
          rig.bodyPivot.rotation.x = -0.25 * pw;
          rig.legRPivot.rotation.x = -1.75 * pw;
          rig.legRPivot.rotation.z = 0.45 * pw;
        } else if (s === 4) {
          rig.bodyPivot.rotation.x = 0.25 * pw;
          rig.armRPivot.rotation.x = -2.3 * pw;
          rig.armLPivot.rotation.x = 0.4;
        }
        return;
      }

      // 2) Skill Animations
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'bbeam') {
          rig.armLPivot.rotation.x = -1.55; rig.armRPivot.rotation.x = -1.55;
          rig.armLPivot.rotation.z = 0.3; rig.armRPivot.rotation.z = -0.3;
          return;
        }
        if (f.custom.skillAnim === 'diversed') {
          // Cú Đá Xoay Trên Không sau khi Teleport!
          rig.bodyPivot.position.y = baseH + 0.65;
          rig.bodyPivot.rotation.y = st * 18;
          rig.legLPivot.rotation.x = -1.65;
          return;
        }
        if (f.custom.skillAnim === 'barrage') {
          rig.bodyPivot.position.y = baseH + 0.35;
          rig.armLPivot.rotation.x = -1.5 + Math.sin(st * 35) * 0.4;
          rig.armRPivot.rotation.x = -1.5 - Math.sin(st * 35) * 0.4;
          return;
        }
        if (f.custom.skillAnim === 'hyper') {
          rig.bodyPivot.position.y = baseH + Math.min(1.5, st * 3.0);
          if (st < 0.45) {
            rig.armLPivot.rotation.x = -1.1; rig.armRPivot.rotation.x = -1.1;
            rig.armLPivot.rotation.z = 0.7; rig.armRPivot.rotation.z = -0.7; // Khoanh tay trước ngực
          } else {
            rig.armLPivot.rotation.z = -1.2; rig.armRPivot.rotation.z = 1.2; // Bung 2 tay kích nổ!
          }
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Idle / Run (Dáng võ sĩ nhẹ nhàng lanh lẹ)
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          rig.bodyPivot.rotation.x = 0.24;
        } else {
          rig.armLPivot.rotation.x = -0.65; rig.armRPivot.rotation.x = -0.55;
          rig.bodyPivot.position.y = baseH + Math.sin(timeNow * 3.2) * 0.04;
        }
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 7.8 && bot.cds[3] <= 0 && Math.random() < 0.42) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.5; return true; // Hyperversal
      }
      if (dist > 6 && dist < 15.5 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.0; return true; // Blue Barrage gắn Ấn Sao
      }
      if (dist > 5.5 && dist < 19 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.0; return true; // Diversed dịch chuyển đá văng
      }
      if (dist < 15 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 0.9; return true; // Blue Beam
      }
      return false;
    }
  });
})();