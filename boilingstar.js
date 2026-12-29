/* ============================================================
   BOILING STAR — WOT / TUI COSMIC DEITY (4 TENTACLE ARMS, ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="boilingstar.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm ảnh 2 tên "boilingstar_face.png"
    vào cùng thư mục để tự động cắt nền và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT TINH VÂN ĐEN THẪM & CHÙM ~12 MẮT SAO XANH-TRẮNG RỰC SÁNG (ẢNH #2)
  function createBoilingStarFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#020c14';
    ctx.fillRect(0, 0, 512, 512);

    // Khối đầu xanh đen biển sâu viền ánh cyan nhẹ
    const fg = ctx.createRadialGradient(256, 256, 40, 256, 256, 235);
    fg.addColorStop(0, '#031521');
    fg.addColorStop(0.75, '#041b29');
    fg.addColorStop(1, '#020c14');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(256, 256, 210, 200, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bụi sao xanh cyan viền nhẹ quanh rìa đầu
    for (let i = 0; i < 180; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 185 + Math.random() * 38;
      ctx.fillStyle = Math.random() > 0.4 ? 'rgba(34, 211, 238, 0.5)' : 'rgba(255,255,255,0.4)';
      ctx.fillRect(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, 3, 3);
    }

    // Chùm 12 Đốm Mắt Sao Sáng Rực nhiều kích thước (Ảnh #2!)
    const starEyes = [
      [182, 205, 28], [242, 185, 16], [308, 198, 26], [358, 232, 14],
      [215, 258, 18], [272, 245, 20], [338, 272, 22], [176, 290, 15],
      [246, 305, 16], [304, 326, 24], [362, 318, 14], [268, 362, 12]
    ];
    for (const [ex, ey, er] of starEyes) {
      const eg = ctx.createRadialGradient(ex, ey, 2, ex, ey, er * 1.6);
      eg.addColorStop(0, 'rgba(255, 255, 255, 1)');
      eg.addColorStop(0.35, 'rgba(165, 243, 252, 0.9)');
      eg.addColorStop(0.7, 'rgba(6, 182, 212, 0.35)');
      eg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = eg;
      ctx.beginPath(); ctx.arc(ex, ey, er * 1.6, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(ex, ey, er * 0.45, 0, Math.PI * 2); ctx.fill();
    }

    return c;
  }

  // Texture Bụi Sao Lấp Lánh Xanh Cyan cho Aura sau lưng (Ảnh #1)
  function createStardustTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
    g.addColorStop(0, 'rgba(34, 211, 238, 0.55)');
    g.addColorStop(0.5, 'rgba(6, 182, 212, 0.35)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 320; i++) {
      const x = Math.random() * 256, y = Math.random() * 256;
      const d = Math.hypot(x - 128, y - 128);
      if (d > 118) continue;
      ctx.fillStyle = Math.random() > 0.35 ? '#ecfeff' : '#22d3ee';
      ctx.globalAlpha = (1 - d / 125) * (0.4 + Math.random() * 0.6);
      const sz = 1.5 + Math.random() * 3.5;
      ctx.fillRect(x, y, sz, sz);
    }
    ctx.globalAlpha = 1;
    return new THREE.CanvasTexture(c);
  }

  function createCosmicSlashTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(6, 182, 212, 0.9)';
    ctx.beginPath(); ctx.arc(64, 64, 60, -Math.PI * 0.72, Math.PI * 0.16);
    ctx.arc(64, 64, 34, Math.PI * 0.16, -Math.PI * 0.72, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(236, 254, 255, 0.96)';
    ctx.beginPath(); ctx.arc(62, 62, 56, -Math.PI * 0.65, Math.PI * 0.1);
    ctx.arc(62, 62, 48, Math.PI * 0.1, -Math.PI * 0.65, true); ctx.closePath(); ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  const faceCanvas = createBoilingStarFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  const stardustTex = createStardustTex();
  const cosmicSlashTex = createCosmicSlashTex();

  (function tryLoadRealFace() {
    if (location.protocol === 'file:') return;
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const tmp = document.createElement('canvas'); tmp.width = 512; tmp.height = 512;
        const tctx = tmp.getContext('2d'); tctx.drawImage(img, 0, 0, 512, 512);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-boilingstar img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'boilingstar_face.png';
  })();

  // 2. OBJECT POOLS CHO TOÀN BỘ EFFECT TINH VÂN XANH (ZERO-LAG, NO SPHERES, NO POINTLIGHT)
  let poolReady = false;
  const slashPool = [];
  const starNeedlePool = [];
  const meteorPool = [];
  const activeVFX = [];
  let tripleBeamObj = null;
  let blackHoleObj = null;
  let supernovaObj = null;
  let lastVfxTime = -1;

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 6 Lưỡi chém Tinh Vân Xanh Cyan
    const sGeo = new THREE.PlaneGeometry(5.2, 5.2);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: cosmicSlashTex, color: 0xffffff, transparent: true, opacity: 0,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(sGeo, mat);
      const holder = new THREE.Group();
      holder.add(m); holder.visible = false;
      api.scene.add(holder);
      slashPool.push({ holder, mesh: m, mat, busy: false });
    }

    // B) Pool 18 Kim Bụi Sao Cyan
    const nGeo = new THREE.OctahedronGeometry(0.16, 0);
    nGeo.scale(0.6, 0.6, 3.0);
    for (let i = 0; i < 18; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xecfeff : 0x22d3ee, transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(nGeo, mat);
      m.visible = false;
      api.scene.add(m);
      starNeedlePool.push({ mesh: m, mat, busy: false });
    }

    // C) [1] Boiling Starlight: 3 Tia Plasma Sao Xanh Xoắn Đôi
    const tbGroup = new THREE.Group();
    const bGeo = new THREE.CylinderGeometry(0.22, 0.34, 17, 6);
    bGeo.translate(0, 8.5, 0); bGeo.rotateX(Math.PI / 2);
    const beams = [];
    [[0, 0, 0], [-1.35, 0.6, -0.08], [1.35, 0.6, 0.08]].forEach(([ox, oy, ry], idx) => {
      const m = new THREE.Mesh(bGeo, new THREE.MeshBasicMaterial({
        color: idx === 0 ? 0xecfeff : 0x06b6d4, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending
      }));
      m.position.set(ox, oy, 0); m.rotation.y = ry;
      tbGroup.add(m);
      beams.push(m);
    });
    tbGroup.visible = false;
    api.scene.add(tbGroup);
    tripleBeamObj = { group: tbGroup, beams };

    // D) [2] Celestial Meteor Hail: 5 Thiên Thạch Sao Xanh Sắc Nhọn rơi từ bầu trời
    const metCoreGeo = new THREE.OctahedronGeometry(0.65, 0);
    metCoreGeo.scale(0.85, 1.8, 0.85);
    const metTailGeo = new THREE.ConeGeometry(0.75, 3.8, 5);
    for (let i = 0; i < 5; i++) {
      const mg = new THREE.Group();
      const core = new THREE.Mesh(metCoreGeo, new THREE.MeshBasicMaterial({ color: 0xecfeff }));
      const tail = new THREE.Mesh(metTailGeo, new THREE.MeshBasicMaterial({
        color: 0x06b6d4, transparent: true, opacity: 0.72, side: THREE.DoubleSide
      }));
      tail.position.y = 2.0;
      mg.add(core, tail);
      mg.visible = false;
      api.scene.add(mg);
      meteorPool.push({ group: mg });
    }

    // E) [3] Gravitational Collapse: Hố Đen Bát Giác Phẳng Viền Sao Cyan (NO SPHERE!)
    const bhGroup = new THREE.Group();
    const bhVoidMat = new THREE.MeshBasicMaterial({ color: 0x01060a, side: THREE.DoubleSide, transparent: true, opacity: 0.94 });
    const bhRimMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0.9, wireframe: true });
    const bhDisc = new THREE.Mesh(new THREE.CircleGeometry(4.5, 8), bhVoidMat);
    bhDisc.rotation.x = -Math.PI / 2; bhDisc.position.y = 0.08;
    const bhRing = new THREE.Mesh(new THREE.RingGeometry(4.2, 8.5, 8), bhRimMat);
    bhRing.rotation.x = -Math.PI / 2; bhRing.position.y = 0.12;
    bhGroup.add(bhDisc, bhRing);
    bhGroup.visible = false;
    api.scene.add(bhGroup);
    blackHoleObj = { group: bhGroup, disc: bhDisc, ring: bhRing, voidMat: bhVoidMat, rimMat: bhRimMat };

    // F) [4] SUPERNOVA: Cột Lửa Sao Xanh Trắng + Đĩa Bát Giác + 10 Tia Phóng Xạ (NO SPHERE!)
    const snGroup = new THREE.Group();
    const snMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const snCoreMat = new THREE.MeshBasicMaterial({
      color: 0xecfeff, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const snRing = new THREE.Mesh(new THREE.RingGeometry(2.5, 8.5, 8), snMat);
    snRing.rotation.x = -Math.PI / 2; snRing.position.y = 0.14;
    const snCol1 = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 18), snCoreMat); snCol1.position.y = 8.5;
    const snCol2 = snCol1.clone(); snCol2.rotation.y = Math.PI / 2;
    snGroup.add(snRing, snCol1, snCol2);
    for (let i = 0; i < 5; i++) {
      const ray = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 17), snMat);
      ray.rotation.x = -Math.PI / 2; ray.rotation.z = (i * Math.PI) / 5; ray.position.y = 0.18;
      snGroup.add(ray);
    }
    snGroup.visible = false;
    api.scene.add(snGroup);
    supernovaObj = { group: snGroup, mat: snMat, coreMat: snCoreMat };
  }

  function spawnCosmicSlash(api, pos, yaw, tiltX, tiltZ, scale = 1.1) {
    ensurePools(api);
    const slot = slashPool.find(s => !s.busy) || slashPool[0];
    slot.busy = true; slot.mat.opacity = 0.94;
    slot.holder.position.set(pos.x + Math.sin(yaw) * 1.4, pos.y + 2.2, pos.z + Math.cos(yaw) * 1.4);
    slot.holder.rotation.set(0, yaw, 0);
    slot.holder.scale.setScalar(scale);
    slot.mesh.rotation.set(Math.PI / 2 + tiltX, tiltZ, 0);
    slot.holder.visible = true;
    activeVFX.push({ type: 'slash', slot, spin: (tiltZ >= 0 ? 1 : -1) * 7.5, age: 0, dur: 0.25 });
  }

  function spawnStarNeedles(api, pos, count = 7) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const sp = starNeedlePool.find(s => !s.busy);
      if (!sp) break;
      sp.busy = true; sp.mat.opacity = 0.95;
      const a = Math.random() * Math.PI * 2;
      sp.mesh.position.set(pos.x, pos.y + 1.8, pos.z);
      sp.mesh.rotation.set(0, a, 0);
      sp.mesh.visible = true;
      activeVFX.push({
        type: 'needle', slot: sp,
        vx: Math.cos(a) * (13 + Math.random() * 8),
        vy: 1.5 + Math.random() * 4.5,
        vz: Math.sin(a) * (13 + Math.random() * 8),
        age: 0, dur: 0.32
      });
    }
  }

  function triggerOverboil(f, api) {
    if (f.meter >= 100 && !f.custom.overboil) {
      f.custom.overboil = true;
      f.custom.overboilTimer = 8.0;
      f.phase2 = true;
      if (f.rig.haloMat) f.rig.haloMat.color.setHex(0xffffff);
      api.AudioFX.scream();
      api.spawnRingVFX(f.pos, 0x22d3ee, 0.6, 8.0, 0.45);
      api.addToast('SUPERGIANT OVERBOIL (8s)! +15% DMG, -15% CD & Sao Phụ!', '#22d3ee');
      if (f.isLocal) api.sendCustomEvent({ type: 'BS_OVERBOIL' });
    }
  }

  function updateBSVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      if (fx.age < 0) continue;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'slash') {
        fx.slot.mesh.rotation.z += fx.spin * dt;
        fx.slot.mat.opacity = 0.94 * (1 - t);
        if (t >= 1) { fx.slot.holder.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'needle') {
        fx.slot.mesh.position.x += fx.vx * dt;
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.position.z += fx.vz * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'triplebeam') {
        tripleBeamObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 2.2, fx.att.pos.z);
        tripleBeamObj.group.rotation.y = fx.yaw;
        const sc = t < 0.2 ? (t / 0.2) : (1 - (t - 0.2) / 0.8);
        tripleBeamObj.beams.forEach(b => b.scale.set(sc, sc, 1));
        if (t >= 1) { tripleBeamObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'meteor') {
        const m = meteorPool[fx.slotIdx];
        if (!m.group.visible) m.group.visible = true;
        m.group.position.lerpVectors(fx.startPos, fx.endPos, t);
        m.group.rotation.y += dt * 10;
        if (!fx.hit && t >= 0.92) {
          fx.hit = true;
          api.AudioFX.heavyHit();
          api.spawnRingVFX(fx.endPos, 0x22d3ee, 0.4, 3.8, 0.28);
          spawnStarNeedles(api, fx.endPos, 5);
          if (!fx.visualOnly && fx.def && fx.endPos.distanceTo(fx.def.pos) <= 4.2) {
            const mult = fx.att.custom.overboil ? 1.15 : 1.0;
            api.applyHit(fx.att, fx.def, 16 * mult, { slow: 1.5, slowFactor: 0.15, kb: 1.5 }, 'Meteor Hail');
            if (!fx.att.custom.overboil) { fx.att.meter = Math.min(100, fx.att.meter + 5); triggerOverboil(fx.att, api); }
          }
        }
        if (t >= 1) { m.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'blackhole') {
        blackHoleObj.ring.rotation.z += dt * 9;
        blackHoleObj.disc.rotation.z -= dt * 5;
        if (t < 0.78) {
          blackHoleObj.group.scale.setScalar(0.5 + Math.sin(t * Math.PI) * 0.55);
          // Hút kéo đối thủ vào tâm Hố Đen!
          if (!fx.visualOnly && fx.def && fx.def.hp > 0) {
            const toCenter = fx.pos.clone().sub(fx.def.pos); toCenter.y = 0;
            const d = toCenter.length();
            if (d <= 10.5 && d > 1.2) {
              toCenter.normalize();
              fx.def.pos.x += toCenter.x * 13.5 * dt;
              fx.def.pos.z += toCenter.z * 13.5 * dt;
            }
          }
        } else {
          if (!fx.imploded) {
            fx.imploded = true;
            api.AudioFX.stomp();
            api.spawnRingVFX(fx.pos, 0xecfeff, 0.5, 7.5, 0.4);
            spawnStarNeedles(api, fx.pos, 10);
            if (!fx.visualOnly && fx.def && fx.pos.distanceTo(fx.def.pos) <= 6.2) {
              const mult = fx.att.custom.overboil ? 1.15 : 1.0;
              api.applyHit(fx.att, fx.def, 58 * mult, { stun: 0.6, kb: 6 }, 'Gravitational Collapse!');
              if (!fx.att.custom.overboil) { fx.att.meter = Math.min(100, fx.att.meter + 18); triggerOverboil(fx.att, api); }
            }
          }
          blackHoleObj.group.scale.setScalar(Math.max(0.05, 1.0 - (t - 0.78) / 0.22));
        }
        if (t >= 1) { blackHoleObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'supernova') {
        if (t < 0.42) {
          supernovaObj.group.scale.setScalar(0.35 + (t / 0.42) * 0.65);
          supernovaObj.mat.opacity = 0.75;
          supernovaObj.coreMat.opacity = 0;
        } else {
          const bt = (t - 0.42) / 0.58;
          if (!fx.exploded) {
            fx.exploded = true;
            api.AudioFX.stomp();
            api.AudioFX.shotgun();
            spawnStarNeedles(api, fx.pos, 14);
            if (!fx.visualOnly && fx.def && fx.pos.distanceTo(fx.def.pos) <= 8.8) {
              const dmg = fx.att.custom.overboil ? 136 : 118;
              api.applyHit(fx.att, fx.def, dmg, {
                stun: 0.7, kb: 13.5, bleed: 3.0, ignoreBlock: !!fx.att.custom.overboil
              }, 'SUPERNOVA: EXTINCTION!');
            }
          }
          supernovaObj.group.scale.setScalar(0.9 + bt * 0.8);
          supernovaObj.group.rotation.y += dt * 4;
          supernovaObj.mat.opacity = 0.92 * (1 - bt);
          supernovaObj.coreMat.opacity = 0.95 * (1 - bt);
        }
        if (t >= 1) { supernovaObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #1 (4 TAY XÚC TU + VÒNG CỔ NGỌC SAO + HALO 5 SAO + BỤI SAO)
  function buildBoilingStarRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x03111a,
      headColor: 0x020c14,
      torsoW: 1.48, torsoH: 1.68, torsoD: 0.78,
      legW: 0.58, legH: 1.62,
      armW: 0.46, armH: 1.15,
      headSize: 1.16,
      neckHeight: 0.58,
      faceCanvas
    });

    const abyssMat = new THREE.MeshStandardMaterial({
      color: 0x031521, emissive: 0x083344, emissiveIntensity: 0.32, roughness: 0.65
    });
    rig.bodyPivot.traverse((o) => { if (o.isMesh && o.parent === rig.bodyPivot) o.material = abyssMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = abyssMat; });
    rig.legRPivot.traverse((o) => { if (o.isMesh) o.material = abyssMat; });

    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) {
        o.material[4].map = faceTex;
        o.material[4].needsUpdate = true;
      }
    });

    // VÒNG CỔ NGỌC SAO XANH PHÁT SÁNG GIỮA NGỰC (ẢNH #1!)
    const jewelMat = new THREE.MeshBasicMaterial({ color: 0xa5f3fc });
    const collarGroup = new THREE.Group();
    collarGroup.position.set(0, rig.torsoH - 0.25, 0.40);
    for (let j = -2; j <= 2; j++) {
      const sz = j === 0 ? 0.22 : (Math.abs(j) === 1 ? 0.14 : 0.09);
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(sz, 0), jewelMat);
      gem.position.set(j * 0.24, Math.abs(j) * 0.09, 0);
      collarGroup.add(gem);
    }
    rig.bodyPivot.add(collarGroup);

    // DẢI BỤI SAO XANH CYAN LẤP LÁNH SAU LƯNG (ẢNH #1!)
    const dustPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 5.6),
      new THREE.MeshBasicMaterial({
        map: stardustTex, transparent: true, opacity: 0.85,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      })
    );
    dustPlane.position.set(0, 2.5, -0.55);
    rig.root.add(dustPlane);

    // VẦNG HÀO QUANG (HALO) & 5 NGÔI SAO QUAY QUANH TRÊN ĐỈNH ĐẦU (ẢNH #1 & #2!)
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, rig.torsoH + 1.55, 0);
    const haloMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.09, 8, 20), haloMat);
    haloRing.rotation.x = Math.PI / 2;
    haloGroup.add(haloRing);

    const haloStars = [];
    const starGemGeo = new THREE.OctahedronGeometry(0.16, 0);
    for (let s = 0; s < 5; s++) {
      const st = new THREE.Mesh(starGemGeo, jewelMat);
      haloGroup.add(st);
      haloStars.push({ mesh: st, ang: (s / 5) * Math.PI * 2 });
    }
    rig.bodyPivot.add(haloGroup);

    // 4 CÁNH TAY XÚC TU UỐN LƯỢN (2 TAY TRÊN TO + 2 TAY DƯỚI, MỖI TAY 4 NGÓN XÚC TU!)
    rig.armLPivot.clear();
    rig.armRPivot.clear();

    function makeTentacleArm(sideX, posY, scaleLen) {
      const shoulder = new THREE.Group();
      shoulder.position.set(sideX * 0.82, posY, 0);

      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.42 * scaleLen, 1.15 * scaleLen, 0.42 * scaleLen), abyssMat);
      upper.position.y = -0.52 * scaleLen;

      const elbow = new THREE.Group();
      elbow.position.set(0, -1.05 * scaleLen, 0);
      const fore = new THREE.Mesh(new THREE.BoxGeometry(0.36 * scaleLen, 1.05 * scaleLen, 0.36 * scaleLen), abyssMat);
      fore.position.y = -0.45 * scaleLen;
      elbow.add(fore);

      // 4 Ngón Tay Xúc Tu xoắn vươn ra ở đầu bàn tay (Ảnh #1!)
      const tentacles = [];
      for (let t = 0; t < 4; t++) {
        const tg = new THREE.Group();
        tg.position.set((t - 1.5) * 0.14 * scaleLen, -0.95 * scaleLen, 0);
        const seg = new THREE.Mesh(new THREE.ConeGeometry(0.08 * scaleLen, 0.95 * scaleLen, 4), abyssMat);
        seg.rotation.x = Math.PI;
        seg.position.y = -0.45 * scaleLen;
        tg.add(seg);
        elbow.add(tg);
        tentacles.push(tg);
      }
      shoulder.add(upper, elbow);
      rig.bodyPivot.add(shoulder);
      return { shoulder, elbow, tentacles, side: sideX };
    }

    const upperArmL = makeTentacleArm(-1, rig.torsoH - 0.12, 1.15);
    const upperArmR = makeTentacleArm(1, rig.torsoH - 0.12, 1.15);
    const lowerArmL = makeTentacleArm(-1, rig.torsoH * 0.46, 0.85);
    const lowerArmR = makeTentacleArm(1, rig.torsoH * 0.46, 0.85);

    rig.cosmicArms = [upperArmL, upperArmR, lowerArmL, lowerArmR];
    rig.haloGroup = haloGroup;
    rig.haloMat = haloMat;
    rig.haloStars = haloStars;
    rig.dustPlane = dustPlane;
    return rig;
  }

  // 4. ĐĂNG KÝ BOILING STAR VÀO GAME
  registerCharacter({
    id: 'boilingstar',
    name: 'Boiling Star',
    role: 'Cosmic Deity / Gravity & Hail',
    difficulty: '★★★★☆ (Khó - Hố đen & Ném Halo)',
    maxHp: 1180,
    speed: 12.7,
    hurtRadius: 1.22,
    m1Range: 5.0,
    m1Damages: [23, 25, 28, 40],
    m1Cooldown: 0.38,
    meterTitle: 'BOIL HEAT (100% → Supergiant Overboil 8s)',
    lore: 'Một thực thể Siêu Sao Xanh đang sôi sục nguồn năng lượng vũ trụ khủng khiếp. Với khuôn mặt tinh vân chứa hàng chục con mắt sáng rực, vòng cổ ngọc sao, vầng hào quang 5 sao và 4 cánh tay xúc tu, Boiling Star bẻ cong trọng lực bằng hố đen và nhấn chìm đối thủ trong vụ nổ Siêu Tân Tinh.',
    passives: [
      { name: 'Boiling Plasma → Overboil (8s)', desc: 'Đánh trúng tích thanh BOIL. Đạt 100% kích hoạt Supergiant Overboil 8s: +15% Sát thương, -15% Hồi chiêu & 5 Ngôi Sao bắn bồi +12 DMG ở M1 Hit 4!' },
      { name: 'Plasma Scald', desc: 'Các kỹ năng sao xanh gây bỏng nhiệt làm chậm nhẹ mục tiêu 15% trong 1.5s.' },
      { name: 'Gravitational Halo Parry', desc: 'Đỡ hoàn hảo (Parry) sẽ bật sóng hào quang đẩy văng kẻ tấn công ra xa.' }
    ],
    m1Desc: 'Cosmic Tentacle & Halo (4 Hit): Quét tay xúc tu trên → Chém tay phải → NÉM HÀO QUANG TRÊN ĐẦU XOAY TÍT → Đập 4 tay xúc tu (23 → 25 → 28 → 40 DMG).',
    skills: [
      { key: '1', name: 'Boiling Starlight', cd: 8, desc: 'Chụm tay ngọc phóng 3 Tia Plasma Sao Xanh dài 17m gây 76 DMG + Slow 25% (Wiki).' },
      { key: '2', name: 'Meteor Hail', cd: 10, desc: 'Gọi 5 Thiên Thạch Sao Xanh từ bầu trời giáng xuống vị trí địch (15m), mỗi mảnh gây 16 DMG & nổ chữ thập (Tổng 80 DMG) (Wiki).' },
      { key: '3', name: 'Black Hole Collapse', cd: 11.5, desc: 'Mở Hố Đen Bát Giác (14m) liên tục hút địch về tâm trong 0.8s rồi siết nổ gây 58 DMG + Stun 0.6s (Wiki)!' },
      { key: '4', name: 'SUPERNOVA', cd: 15, desc: 'Giơ 4 tay xúc tu lên trời mở Đĩa Siêu Tân Tinh (8.5m) kích nổ Cột Lửa Sao Xanh gây 118 DMG (136 DMG khi Overboil) + Stun 0.7s & Burn (Wiki)!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildBoilingStarRig,
    slashColor: () => 0x22d3ee,
    getDmgMult: (att) => att.custom.overboil ? 1.15 : 1.0,
    getCdMult: (att) => att.custom.overboil ? 0.85 : 1.0,
    getMeterPercent: (f) => f.custom.overboil ? Math.round((f.custom.overboilTimer / 8) * 100) : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.overboil ? `OVERBOIL (${f.custom.overboilTimer.toFixed(1)}s)` : `${Math.round(f.meter)}% BOIL`,

    getM1HitOpts: (att, step) => ({
      bleed: step === 4 ? 2.2 : 0,
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 9.0 : 2.2
    }),
    onM1Hit: (att, def, step, api) => {
      if (step === 4 && att.custom.overboil) {
        def.hp = Math.max(1, def.hp - 12);
        spawnStarNeedles(api, def.pos, 6);
      }
      if (!att.custom.overboil) {
        att.meter = Math.min(100, att.meter + (step === 4 ? 12 : 7));
        triggerOverboil(att, api);
      }
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.34;
      if (step === 1) spawnCosmicSlash(api, att.pos, att.yaw, -0.25, 0.55, 1.1);
      else if (step === 2) spawnCosmicSlash(api, att.pos, att.yaw, 0.25, -0.55, 1.1);
      else if (step === 3) spawnCosmicSlash(api, att.pos, att.yaw, 0, 0.9, 1.25);
      else if (step === 4) spawnStarNeedles(api, att.pos, 9);
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const mult = att.custom.overboil ? 1.15 : 1.0;

      if (idx === 0) {
        // [1] Boiling Starlight (3 Tia Plasma Sao Xanh)
        att.animAction = 'bsbeam';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'bsbeam';
        att.custom.skillTime = 0;
        api.AudioFX.shotgun();
        tripleBeamObj.group.position.set(att.pos.x, att.pos.y + 2.2, att.pos.z);
        tripleBeamObj.group.rotation.y = att.yaw;
        tripleBeamObj.group.visible = true;
        activeVFX.push({ type: 'triplebeam', att, yaw: att.yaw, age: 0, dur: 0.42 });

        if (def && api.isHitInCone(att, def, 17.0, 0.48)) {
          api.applyHit(att, def, 76 * mult, { slow: 1.8, slowFactor: 0.25, kb: 7 }, 'Boiling Starlight!');
          spawnStarNeedles(api, def.pos, 8);
          if (!att.custom.overboil) { att.meter = Math.min(100, att.meter + 18); triggerOverboil(att, api); }
        }
      } else if (idx === 1) {
        // [2] Celestial Meteor Hail (5 Thiên thạch Sao Xanh rơi chéo từ trời)
        att.animAction = 'meteor';
        att.animTimer = 0.55;
        att.custom.skillAnim = 'meteor';
        att.custom.skillTime = 0;
        api.AudioFX.slash();
        const center = (def && att.pos.distanceTo(def.pos) <= 15.5)
          ? def.pos.clone() : att.pos.clone().addScaledVector(fwd, 7.5);
        center.y = 0;
        for (let k = 0; k < 5; k++) {
          const off = k === 0 ? new THREE.Vector3(0, 0, 0)
            : new THREE.Vector3(Math.cos(k * 1.57) * 2.2, 0, Math.sin(k * 1.57) * 2.2);
          const endP = center.clone().add(off);
          const startP = endP.clone().add(new THREE.Vector3(-4.5, 18, -3.0));
          meteorPool[k].group.visible = false;
          activeVFX.push({
            type: 'meteor', slotIdx: k, att, def,
            startPos: startP, endPos: endP, hit: false,
            age: -k * 0.11, dur: 0.36
          });
        }
      } else if (idx === 2) {
        // [3] Gravitational Collapse (Hố Đen Bát Giác hút gom tâm!)
        att.animAction = 'bhole';
        att.animTimer = 0.65;
        att.custom.skillAnim = 'bhole';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        const center = (def && att.pos.distanceTo(def.pos) <= 14.5)
          ? def.pos.clone() : att.pos.clone().addScaledVector(fwd, 6.5);
        center.y = 0;
        blackHoleObj.group.position.copy(center);
        blackHoleObj.group.visible = true;
        activeVFX.push({ type: 'blackhole', att, def, pos: center, imploded: false, age: 0, dur: 1.0 });
      } else if (idx === 3) {
        // [4] SUPERNOVA: EXTINCTION
        att.animAction = 'nova';
        att.animTimer = 0.90;
        att.custom.skillAnim = 'nova';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        const pos = att.pos.clone(); pos.y = 0;
        supernovaObj.group.position.copy(pos);
        supernovaObj.group.visible = true;
        activeVFX.push({ type: 'supernova', att, def, pos, exploded: false, age: 0, dur: 0.95 });
      }
    },

    onTakeDamage: (def, att, dmg, api) => {
      // Passive Gravitational Halo Parry: Parry hất văng kẻ tấn công!
      if (def.blocking && att) {
        const blockAge = (performance.now() - def.blockStartTime) / 1000;
        if (blockAge <= 0.24) {
          const push = att.pos.clone().sub(def.pos); push.y = 0;
          if (push.lengthSq() > 0.01) push.normalize();
          att.vel.x += push.x * 13; att.vel.z += push.z * 13;
          spawnStarNeedles(api, def.pos, 8);
        }
      }
    },

    onNetEvent: (f, other, payload, api) => {
      if (payload?.type === 'BS_OVERBOIL') {
        f.custom.overboil = true; f.custom.overboilTimer = 8.0; f.phase2 = true;
        if (f.rig.haloMat) f.rig.haloMat.color.setHex(0xffffff);
      }
    },

    // ANIMATION CONTROLLER: 4 TAY XÚC TU UỐN LƯỢN + NÉM HALO M1 HIT 3 + TẠO HÌNH ẢNH #1
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateBSVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 1.62;
      const hover = 0.36 + Math.sin(timeNow * 3.0) * 0.14;
      rig.bodyPivot.position.y = baseH + hover;
      rig.legLPivot.position.y = baseH + hover;
      rig.legRPivot.position.y = baseH + hover;

      if (f.custom.overboil) {
        f.custom.overboilTimer -= dt;
        f.meter = Math.max(0, (f.custom.overboilTimer / 8) * 100);
        if (f.custom.overboilTimer <= 0) {
          f.custom.overboil = false; f.phase2 = false; f.meter = 0;
          if (rig.haloMat) rig.haloMat.color.setHex(0x22d3ee);
          api.addToast('Supergiant Overboil kết thúc.', '#22d3ee');
        }
      }

      // Hào quang & 5 Ngôi sao quay quanh đỉnh đầu
      rig.haloGroup.position.set(0, rig.torsoH + 1.55, 0);
      rig.haloGroup.rotation.set(0.12, timeNow * 1.8, 0);
      rig.haloStars.forEach((s) => {
        const a = s.ang + timeNow * (f.custom.overboil ? 4.5 : 2.2);
        s.mesh.position.set(Math.cos(a) * 1.18, Math.sin(timeNow * 4 + s.ang) * 0.14, Math.sin(a) * 1.18);
        s.mesh.rotation.y += dt * 4;
      });
      if (rig.dustPlane) {
        rig.dustPlane.rotation.z = Math.sin(timeNow * 0.8) * 0.15;
      }

      // Reset 4 cánh tay xúc tu về dáng uy nghi Ảnh #1 (2 tay trên giơ lên, 2 tay dưới dang ngang)
      const [uL, uR, lL, lR] = rig.cosmicArms;
      uL.shoulder.rotation.set(-0.4, 0, -2.25); uL.elbow.rotation.set(0, 0, 0.75);
      uR.shoulder.rotation.set(-0.4, 0, 2.25);  uR.elbow.rotation.set(0, 0, -0.75);
      lL.shoulder.rotation.set(-0.2, 0, -0.85); lL.elbow.rotation.set(0, 0, -0.45);
      lR.shoulder.rotation.set(-0.2, 0, 0.85);  lR.elbow.rotation.set(0, 0, 0.45);

      // Các ngón xúc tu ở cả 4 bàn tay uốn lượn liên hồi!
      rig.cosmicArms.forEach((arm, aIdx) => {
        arm.tentacles.forEach((t, tIdx) => {
          t.rotation.z = Math.sin(timeNow * 5 + aIdx + tIdx * 1.2) * 0.35;
          t.rotation.x = Math.cos(timeNow * 4 + tIdx) * 0.3;
        });
      });

      rig.headPivot.rotation.set(0, 0, Math.sin(timeNow * 2.4) * 0.05);

      if (f.blocking) {
        uL.shoulder.rotation.set(-1.3, 0, -0.5); uR.shoulder.rotation.set(-1.3, 0, 0.5);
        lL.shoulder.rotation.set(-1.1, 0, -0.4); lR.shoulder.rotation.set(-1.1, 0, 0.4);
        return;
      }

      // 1) M1: Quét 4 tay xúc tu & NÉM HÀO QUANG Ở HIT 3!
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const pw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;

        if (s === 1) {
          uL.shoulder.rotation.set(-1.4 * pw, -0.8 * pw, -1.2);
          rig.bodyPivot.rotation.y = 0.5 * pw;
        } else if (s === 2) {
          uR.shoulder.rotation.set(-1.4 * pw, 0.8 * pw, 1.2);
          lR.shoulder.rotation.set(-1.3 * pw, 0.6 * pw, 0.8);
          rig.bodyPivot.rotation.y = -0.5 * pw;
        } else if (s === 3) {
          // NÉM VẦNG HÀO QUANG TRÊN ĐẦU BAY TỚI TRƯỚC XOAY TÍT!
          rig.haloGroup.position.set(0, rig.torsoH + 0.6, 4.2 * pw);
          rig.haloGroup.rotation.y = p * Math.PI * 6;
          rig.haloGroup.scale.setScalar(1.0 + pw * 0.5);
        } else if (s === 4) {
          rig.haloGroup.scale.setScalar(1.0);
          rig.bodyPivot.rotation.x = 0.42 * pw;
          rig.cosmicArms.forEach((a) => {
            a.shoulder.rotation.x = -1.6 * pw;
            a.shoulder.rotation.z = a.side * 0.45;
          });
        }
        return;
      }
      rig.haloGroup.scale.setScalar(1.0);

      // 2) Skill Animations
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'bsbeam') {
          uL.shoulder.rotation.set(-1.5, 0, -0.6); uR.shoulder.rotation.set(-1.5, 0, 0.6);
          lL.shoulder.rotation.set(-1.4, 0, -0.2); lR.shoulder.rotation.set(-1.4, 0, 0.2);
          return;
        }
        if (f.custom.skillAnim === 'meteor') {
          rig.cosmicArms.forEach((a) => { a.shoulder.rotation.set(-2.5, 0, a.side * 0.9); });
          rig.headPivot.rotation.x = -0.4;
          return;
        }
        if (f.custom.skillAnim === 'bhole') {
          lL.shoulder.rotation.set(-1.5, 0, -0.3); lR.shoulder.rotation.set(-1.5, 0, 0.3);
          return;
        }
        if (f.custom.skillAnim === 'nova') {
          // Đúng tư thế Ảnh #1 uy nghiêm bùng nổ Supernova!
          rig.bodyPivot.position.y = baseH + hover + 1.3;
          uL.shoulder.rotation.set(-0.2, 0, -2.6); uR.shoulder.rotation.set(-0.2, 0, 2.6);
          rig.haloGroup.scale.setScalar(1.6 + Math.sin(st * 18) * 0.25);
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Idle / Run: Lơ lửng thần thánh với 4 tay xúc tu vẫy nhẹ
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        const wave = Math.sin(timeNow * (isMoving ? 6 : 2.5));
        uL.shoulder.rotation.z = -2.25 + wave * 0.14;
        uR.shoulder.rotation.z = 2.25 - wave * 0.14;
        lL.shoulder.rotation.z = -0.85 - wave * 0.12;
        lR.shoulder.rotation.z = 0.85 + wave * 0.12;
        if (isMoving) rig.bodyPivot.rotation.x = 0.24;
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 8.0 && bot.cds[3] <= 0 && Math.random() < 0.42) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.6; return true; // SUPERNOVA
      }
      if (dist < 13.5 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.2; return true; // Black Hole Collapse
      }
      if (dist < 14.5 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.1; return true; // Meteor Hail
      }
      if (dist < 15.5 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Boiling Starlight
      }
      return false;
    }
  });
})();