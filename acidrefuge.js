/* ============================================================
   ACID REFUGE — TUI / WOT CORROSION MECHANIC (ZERO-LAG, NEW VFX)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="acidrefuge.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm ảnh 2 tên "acidrefuge_face.png"
    vào cùng thư mục để tự động cắt nền và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT ĐEN ÁNH XANH LỤC ĐỘC & RĂNG TRẮNG XÁM (CHUẨN ẢNH #2)
  function createAcidFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#030503';
    ctx.fillRect(0, 0, 512, 512);

    // Khối đầu Trollge đen ám ánh xanh độc (Toxic Green Glow)
    const fg = ctx.createRadialGradient(240, 220, 25, 256, 256, 230);
    fg.addColorStop(0, '#14532d');
    fg.addColorStop(0.45, '#052e16');
    fg.addColorStop(0.85, '#061209');
    fg.addColorStop(1, '#020402');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(256, 260, 206, 198, 0, 0, Math.PI * 2);
    ctx.fill();

    // Vệt ánh sáng xanh lục chói trên trán, 2 gò má & cằm (Ảnh #2)
    function greenPatch(cx, cy, rx, ry, alpha) {
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(rx, ry));
      g.addColorStop(0, `rgba(34, 197, 94, ${alpha})`);
      g.addColorStop(0.55, `rgba(21, 128, 61, ${alpha * 0.55})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    }
    greenPatch(168, 190, 62, 42, 0.72);
    greenPatch(315, 185, 58, 40, 0.65);
    greenPatch(145, 345, 65, 55, 0.68);
    greenPatch(275, 425, 85, 42, 0.70);
    greenPatch(245, 225, 34, 28, 0.55);

    // Hốc mắt đen sâu
    ctx.fillStyle = '#020302';
    ctx.beginPath();
    ctx.ellipse(176, 152, 46, 28, -0.1, 0, Math.PI * 2);
    ctx.ellipse(326, 148, 48, 28, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Miệng đen há lệch & hàng răng xám trắng mờ (Ảnh #2)
    ctx.fillStyle = '#020302';
    ctx.beginPath();
    ctx.moveTo(106, 255);
    ctx.quadraticCurveTo(256, 232, 398, 258);
    ctx.quadraticCurveTo(378, 412, 235, 415);
    ctx.quadraticCurveTo(125, 395, 106, 255);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#9ca3af';
    for (let i = 0; i < 8; i++) {
      const tx = 148 + i * 28;
      ctx.fillRect(tx, 256 + Math.sin(i * 0.4) * 8, 17, 34);
      ctx.fillRect(tx + 4, 346 + Math.sin(i * 0.4) * 6, 15, 26);
    }

    return c;
  }

  const faceCanvas = createAcidFaceCanvas();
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
          const isBgGreen = (d[p + 1] > 30 && d[p] < 35 && d[p + 2] < 35);
          if (!isBgGreen) continue;
          d[p] = 3; d[p + 1] = 5; d[p + 2] = 3;
          const x = idx % 512, y = (idx / 512) | 0;
          if (x > 0) stack.push(idx - 1); if (x < 511) stack.push(idx + 1);
          if (y > 0) stack.push(idx - 512); if (y < 511) stack.push(idx + 512);
        }
        tctx.putImageData(im, 0, 0);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-acidrefuge img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'acidrefuge_face.png';
  })();

  // 2. OBJECT POOLS CHO TOÀN BỘ EFFECT AXIT (PUDDLE, GEYSER, MƯA AXIT, CAUSTIC STREAM - NO SPHERES!)
  let poolReady = false;
  const slashPool = [];
  const puddlePool = [];
  const geyserPool = [];
  const activeVFX = [];
  let spitStreamObj = null;
  let acidRainObj = null;
  let cataclysmObj = null;
  let lastVfxTime = -1;

  function createAcidSlashTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(22, 163, 74, 0.9)';
    ctx.beginPath(); ctx.arc(64, 64, 60, -Math.PI * 0.72, Math.PI * 0.16);
    ctx.arc(64, 64, 34, Math.PI * 0.16, -Math.PI * 0.72, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(134, 239, 172, 0.95)';
    ctx.beginPath(); ctx.arc(62, 62, 56, -Math.PI * 0.65, Math.PI * 0.1);
    ctx.arc(62, 62, 49, Math.PI * 0.1, -Math.PI * 0.65, true); ctx.closePath(); ctx.fill();
    return new THREE.CanvasTexture(c);
  }
  const acidSlashTex = createAcidSlashTex();

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 6 Lưỡi chém Vuốt Axit Xanh
    const sGeo = new THREE.PlaneGeometry(5.0, 5.0);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: acidSlashTex, color: 0xffffff, transparent: true, opacity: 0,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(sGeo, mat);
      const holder = new THREE.Group();
      holder.add(m); holder.visible = false;
      api.scene.add(holder);
      slashPool.push({ holder, mesh: m, mat, busy: false });
    }

    // B) Pool 3 Vũng Axit Lục Giác + Gai Bọt Tinh Thể Lơ Lửng
    const pGeo = new THREE.CircleGeometry(4.2, 6);
    const pRimGeo = new THREE.RingGeometry(3.8, 4.3, 6);
    const bubGeo = new THREE.OctahedronGeometry(0.24, 0);
    for (let i = 0; i < 3; i++) {
      const pg = new THREE.Group();
      const baseMat = new THREE.MeshBasicMaterial({ color: 0x15803d, transparent: true, opacity: 0.72, side: THREE.DoubleSide });
      const rimMat = new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.9, side: THREE.DoubleSide });
      const base = new THREE.Mesh(pGeo, baseMat); base.rotation.x = -Math.PI / 2; base.position.y = 0.05;
      const rim = new THREE.Mesh(pRimGeo, rimMat); rim.rotation.x = -Math.PI / 2; rim.position.y = 0.07;
      const bubbles = [];
      for (let b = 0; b < 4; b++) {
        const bm = new THREE.Mesh(bubGeo, rimMat);
        const a = (b / 4) * Math.PI * 2;
        bm.position.set(Math.cos(a) * 2.1, 0.3, Math.sin(a) * 2.1);
        pg.add(bm);
        bubbles.push({ mesh: bm, ang: a });
      }
      pg.add(base, rim);
      pg.visible = false;
      api.scene.add(pg);
      puddlePool.push({ group: pg, baseMat, rimMat, bubbles, active: false, pos: new THREE.Vector3(), age: 0, dur: 5.5, tickAcc: 0, owner: null, target: null, visualOnly: false });
    }

    // C) [1] Caustic Rail-Spit (Dòng tia Axit 2 lớp dài 15m)
    const spGroup = new THREE.Group();
    const spCoreGeo = new THREE.CylinderGeometry(0.22, 0.38, 15, 6);
    spCoreGeo.translate(0, 7.5, 0); spCoreGeo.rotateX(Math.PI / 2);
    const spOuterGeo = new THREE.CylinderGeometry(0.55, 0.95, 15, 6, 1, true);
    spOuterGeo.translate(0, 7.5, 0); spOuterGeo.rotateX(Math.PI / 2);
    const spCore = new THREE.Mesh(spCoreGeo, new THREE.MeshBasicMaterial({ color: 0xbbf7d0, transparent: true, opacity: 0.92 }));
    const spOuter = new THREE.Mesh(spOuterGeo, new THREE.MeshBasicMaterial({
      color: 0x22c55e, transparent: true, opacity: 0.65, side: THREE.DoubleSide, depthWrite: false
    }));
    spGroup.add(spCore, spOuter);
    spGroup.visible = false;
    api.scene.add(spGroup);
    spitStreamObj = { group: spGroup, core: spCore, outer: spOuter };

    // D) [2] Toxic Geyser (2 Cụm gai tinh thể axit trồi từ đất)
    const gSpikeGeo = new THREE.ConeGeometry(0.55, 4.2, 5);
    const gSpikeMat = new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.92 });
    const gWireMat = new THREE.MeshBasicMaterial({ color: 0xbbf7d0, wireframe: true });
    for (let i = 0; i < 2; i++) {
      const gg = new THREE.Group();
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        const s = new THREE.Mesh(gSpikeGeo, gSpikeMat);
        const sw = new THREE.Mesh(gSpikeGeo, gWireMat);
        const dist = k === 0 ? 0 : 1.1;
        s.position.set(Math.cos(a) * dist, 1.8, Math.sin(a) * dist);
        s.rotation.z = k === 0 ? 0 : -Math.cos(a) * 0.35;
        s.rotation.x = k === 0 ? 0 : Math.sin(a) * 0.35;
        sw.position.copy(s.position); sw.rotation.copy(s.rotation);
        gg.add(s, sw);
      }
      gg.visible = false;
      api.scene.add(gg);
      geyserPool.push({ group: gg });
    }

    // E) [3] ACID RAIN (Đám Mây Bão Axit Lục Giác + 16 Kim Mưa Rơi Liên Hoàn!)
    const arGroup = new THREE.Group();
    const cloudMat = new THREE.MeshBasicMaterial({ color: 0x052e16, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
    const cloudRimMat = new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide, wireframe: true });
    const cloud = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 9.2, 0.9, 8), cloudMat);
    cloud.position.y = 12.5;
    const cloudWire = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 9.3, 1.0, 8), cloudRimMat);
    cloudWire.position.y = 12.5;
    arGroup.add(cloud, cloudWire);

    const drops = [];
    const dropGeo = new THREE.ConeGeometry(0.11, 1.6, 4);
    dropGeo.rotateX(Math.PI);
    const dropMat = new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.88 });
    for (let i = 0; i < 16; i++) {
      const dm = new THREE.Mesh(dropGeo, dropMat);
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 8.0;
      dm.position.set(Math.cos(a) * r, 2 + Math.random() * 10, Math.sin(a) * r);
      arGroup.add(dm);
      drops.push({ mesh: dm, x: dm.position.x, z: dm.position.z, spd: 18 + Math.random() * 8 });
    }
    arGroup.visible = false;
    api.scene.add(arGroup);
    acidRainObj = { group: arGroup, cloudWire, drops };

    // F) [4] Corrosive Cataclysm (6 Xúc tu đầu quất + Vòng xoáy tan chảy bát giác)
    const cGroup = new THREE.Group();
    const cRingMat = new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide, transparent: true, opacity: 0 });
    const cRing = new THREE.Mesh(new THREE.RingGeometry(1.5, 7.8, 8), cRingMat);
    cRing.rotation.x = -Math.PI / 2; cRing.position.y = 0.14;
    cGroup.add(cRing);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const tendril = new THREE.Mesh(new THREE.ConeGeometry(0.35, 8.0, 4), cRingMat);
      tendril.rotation.x = Math.PI / 2;
      tendril.rotation.z = -a + Math.PI / 2;
      tendril.position.set(Math.cos(a) * 4.0, 1.4, Math.sin(a) * 4.0);
      cGroup.add(tendril);
    }
    cGroup.visible = false;
    api.scene.add(cGroup);
    cataclysmObj = { group: cGroup, mat: cRingMat };
  }

  function spawnAcidSlash(api, pos, yaw, tiltX, tiltZ, scale = 1.0) {
    ensurePools(api);
    const slot = slashPool.find(s => !s.busy) || slashPool[0];
    slot.busy = true;
    slot.mat.opacity = 0.92;
    slot.holder.position.set(pos.x + Math.sin(yaw) * 1.3, pos.y + 2.3, pos.z + Math.cos(yaw) * 1.3);
    slot.holder.rotation.set(0, yaw, 0);
    slot.holder.scale.setScalar(scale);
    slot.mesh.rotation.set(Math.PI / 2 + tiltX, tiltZ, 0);
    slot.holder.visible = true;
    activeVFX.push({ type: 'slash', slot, spin: (tiltZ >= 0 ? 1 : -1) * 7.0, age: 0, dur: 0.26 });
  }

  function spawnAcidPuddle(api, pos, owner, target, visualOnly = false) {
    ensurePools(api);
    // Tìm slot trống hoặc thay thế vũng cũ nhất
    let slot = puddlePool.find(p => !p.active);
    if (!slot) {
      slot = puddlePool.reduce((a, b) => (a.age > b.age ? a : b));
    }
    slot.active = true;
    slot.age = 0;
    slot.dur = 5.5;
    slot.tickAcc = 0;
    slot.owner = owner;
    slot.target = target;
    slot.visualOnly = visualOnly;
    slot.pos.set(pos.x, 0, pos.z);
    slot.group.position.copy(slot.pos);
    slot.group.scale.setScalar(1);
    slot.group.visible = true;
  }

  function addCorrosion(att, def, stacks, api) {
    if (!def || def.hp <= 0) return;
    att.custom.corrStacks = Math.min(5, (att.custom.corrStacks || 0) + stacks);
    att.meter = (att.custom.corrStacks / 5) * 100;
    if (att.custom.corrStacks === 5 && !att.custom.notified5) {
      att.custom.notified5 = true;
      api.addToast('5 TẦNG ĂN MÒN! Bấm [4] kích hoạt MELTDOWN!', '#4ade80');
    }
  }

  function updateAcidVFX(dt, api) {
    // 1) Update tối đa 3 Vũng Axit Độc đang tồn tại trên sân
    let ownerOnAcid = false;
    for (const p of puddlePool) {
      if (!p.active) continue;
      p.age += dt;
      const t = p.age / p.dur;
      p.baseMat.opacity = 0.72 * (t > 0.8 ? (1 - t) / 0.2 : 1);
      p.rimMat.opacity = 0.90 * (t > 0.8 ? (1 - t) / 0.2 : 1);
      p.bubbles.forEach((b, k) => {
        b.mesh.position.y = 0.2 + ((p.age * 2 + k * 0.4) % 1.0) * 0.8;
        b.mesh.rotation.y += dt * 4;
      });

      if (p.owner && p.owner.pos.distanceTo(p.pos) <= 4.3) ownerOnAcid = true;

      p.tickAcc += dt;
      if (p.tickAcc >= 0.80) {
        p.tickAcc = 0;
        if (p.owner && p.owner.hp > 0 && p.owner.pos.distanceTo(p.pos) <= 4.3) {
          p.owner.hp = Math.min(p.owner.maxHp, p.owner.hp + 5); // Hấp thụ axit hồi nhẹ
        }
        if (!p.visualOnly && p.target && p.target.hp > 0 && p.target.pos.distanceTo(p.pos) <= 4.3 && p.target.pos.y < 1.3) {
          const bonus = 1 + ((p.owner?.custom.corrStacks || 0) * 0.05);
          api.applyHit(p.owner, p.target, 10 * bonus, { slow: 0.9, slowFactor: 0.22, kb: 0 }, 'Acid Puddle');
          addCorrosion(p.owner, p.target, 1, api);
        }
      }
      if (p.age >= p.dur) { p.active = false; p.group.visible = false; }
    }
    if (puddlePool[0]?.owner) puddlePool[0].owner.custom.onAcidBoost = ownerOnAcid;

    // 2) Update hiệu ứng Active
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'slash') {
        fx.slot.mesh.rotation.z += fx.spin * dt;
        fx.slot.mat.opacity = 0.92 * (1 - t);
        if (t >= 1) { fx.slot.holder.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'spit') {
        spitStreamObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 3.8, fx.att.pos.z);
        spitStreamObj.group.rotation.y = fx.yaw;
        const sc = 1 - Math.max(0, (t - 0.35) / 0.65);
        spitStreamObj.core.scale.set(sc, sc, 1);
        spitStreamObj.outer.scale.set(sc * 1.15, sc * 1.15, 1);
        if (t >= 1) { spitStreamObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'geyser') {
        const slot = geyserPool[fx.slotIdx];
        if (t < 0.42) {
          slot.group.position.y = -3.8 + (t / 0.42) * 3.8;
        } else {
          if (!fx.erupted) {
            fx.erupted = true;
            api.AudioFX.stomp();
            spawnAcidPuddle(api, fx.pos, fx.att, fx.def, fx.visualOnly);
            if (!fx.visualOnly && fx.def && fx.pos.distanceTo(fx.def.pos) <= 4.3) {
              const bonus = 1 + ((fx.att.custom.corrStacks || 0) * 0.05);
              api.applyHit(fx.att, fx.def, 64 * bonus, { kb: 5, stun: 0.35 }, 'Toxic Geyser!');
              fx.def.vel.y = 9.0;
              addCorrosion(fx.att, fx.def, 1, api);
            }
          }
          slot.group.position.y = -((t - 0.42) / 0.58) * 4.2;
        }
        if (t >= 1) { slot.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'acidrain') {
        acidRainObj.cloudWire.rotation.y += dt * 1.2;
        acidRainObj.drops.forEach((d) => {
          d.mesh.position.y -= d.spd * dt;
          if (d.mesh.position.y < 0.3) d.mesh.position.y = 12.0;
        });
        fx.waveAcc += dt;
        if (fx.waveAcc >= 0.85) {
          fx.waveAcc = 0;
          if (fx.att && fx.att.hp > 0 && fx.att.pos.distanceTo(fx.center) <= 9.0) {
            fx.att.hp = Math.min(fx.att.maxHp, fx.att.hp + 8); // Hồi máu trong Mưa Axit
          }
          if (!fx.visualOnly && fx.def && fx.def.hp > 0 && fx.def.pos.distanceTo(fx.center) <= 9.0) {
            const bonus = 1 + ((fx.att.custom.corrStacks || 0) * 0.05);
            api.applyHit(fx.att, fx.def, 18 * bonus, { slow: 1.2, slowFactor: 0.35, kb: 0 }, 'Acid Rain');
            addCorrosion(fx.att, fx.def, 1, api);
          }
        }
        if (t >= 1) { acidRainObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'cataclysm') {
        cataclysmObj.group.scale.setScalar(0.5 + t * 0.9);
        cataclysmObj.group.rotation.y += dt * 6;
        cataclysmObj.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { cataclysmObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #1 (CAO MẢNH KHẢNH, 3 NGÓN VUỐT DÀI, TUA RÂU ĐỈNH ĐẦU)
  function buildAcidRefugeRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x030403,
      headColor: 0x020402,
      torsoW: 1.06, torsoH: 2.02, torsoD: 0.56,
      legW: 0.42, legH: 2.22,
      armW: 0.36, armH: 2.38,
      headSize: 1.08,
      neckHeight: 0.65,
      hasNeck: true,
      faceCanvas
    });

    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) {
        o.material[4].map = faceTex;
        o.material[4].needsUpdate = true;
      }
    });

    // 3 NGÓN VUỐT ĐEN DÀI MẢNH Ở MỖI BÀN TAY (CHUẨN ẢNH #1!)
    const clawMat = new THREE.MeshStandardMaterial({ color: 0x050805, roughness: 0.7 });
    function attachThreeFingers(armPivot) {
      const fg = new THREE.Group();
      fg.position.set(0, -rig.armH + 0.08, 0);
      [-0.14, 0, 0.14].forEach((ox, idx) => {
        const finger = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.55, 0.07), clawMat);
        finger.position.set(ox, -0.22, 0.04);
        finger.rotation.z = ox * 1.6;
        finger.rotation.x = idx === 1 ? -0.15 : 0.15;
        fg.add(finger);
      });
      armPivot.add(fg);
    }
    attachThreeFingers(rig.armLPivot);
    attachThreeFingers(rig.armRPivot);

    // 5 TUA RÂU / ĂNG-TEN MỌC VƯƠN TỪ ĐỈNH ĐẦU (CHUẨN ẢNH #1 & #2!)
    const tendrilMat = new THREE.MeshBasicMaterial({ color: 0x16a34a });
    const tendrilGroup = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const ox = (i - 2) * 0.22;
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.045, 0.85 + (i % 2) * 0.3, 5), tendrilMat);
      t.position.set(ox, 0.78, (i % 2 === 0 ? -0.1 : 0.1));
      t.rotation.z = -ox * 0.75;
      t.rotation.x = (i % 2 === 0 ? -0.25 : 0.2);
      tendrilGroup.add(t);
    }
    rig.headPivot.add(tendrilGroup);
    rig.tendrilGroup = tendrilGroup;

    return rig;
  }

  // 4. ĐĂNG KÝ ACID REFUGE VÀO ENGINE
  registerCharacter({
    id: 'acidrefuge',
    name: 'Acid Refuge',
    role: 'Toxic Zoner / Armor Melt',
    difficulty: '★★★★☆ (Khó - Giữ vũng Axit & Nổ 5 Tầng)',
    maxHp: 1160,
    speed: 12.6,
    hurtRadius: 1.24,
    m1Range: 5.4,
    m1Damages: [23, 25, 27, 39],
    m1Cooldown: 0.42,
    meterTitle: 'TARGET CORROSION (0/5 → +25% DMG / Meltdown)',
    lore: 'Ra đời từ thảm họa Acid Cup / Acid Rain, Acid Refuge là một thực thể đen kịt cao mảnh khảnh với 3 ngón vuốt nhọn, khuôn mặt rỉ ánh xanh lục độc và những tua dây mọc trên đỉnh đầu. Hắn rải các vũng axit ăn mòn giáp và gọi những cơn mưa axit thiêu rụi mọi kẻ thù.',
    passives: [
      { name: 'Melting Corrosion (0 → 5 Tầng)', desc: 'M1 Hit 4 & các Skill tích tầng Ăn Mòn lên địch (tối đa 5 tầng): mỗi tầng tăng +5% sát thương địch phải nhận (tối đa +25%)!' },
      { name: 'Acid Absorption (Đa Vũng Độc)', desc: 'Khi Acid Refuge đứng trên Vũng Axit hoặc dưới Mưa Axit của mình: tăng +18% tốc độ chạy và hồi +5 đến +8 HP/giây.' },
      { name: 'Toxic Carapace (Phản Đòn Khi Đỡ)', desc: 'Khi đang Block (F / Chuột Phải) mà bị địch đánh trúng, lớp vỏ axit bắn ngược gây 10 DMG & +1 tầng Corrosion!' }
    ],
    m1Desc: 'Elongated Acid Claws (4 Hit): Vung 2 tay dài 3 ngón (23 → 25 → 27 → 39 DMG), tầm xa 5.4m, Hit 4 tiêm +1 Corrosion & Bleed 2.5s.',
    skills: [
      { key: '1', name: 'Caustic Rail-Spit', cd: 7.5, desc: 'Phun tia Axit Xanh Lục dài 15m gây 68 DMG + 2 tầng Corrosion và tạo Vũng Axit ngay dưới chân mục tiêu!' },
      { key: '2', name: 'Toxic Geyser', cd: 9.5, desc: 'Gọi 2 Mạch Phun Tinh Thể Axit trồi từ đất (64 DMG + hất tung), để lại 2 Vũng Axit tồn tại 5.5s rút máu & làm chậm địch!' },
      { key: '3', name: 'Acid Rain', cd: 11.5, desc: 'Triệu hồi Đám Mây Bão Axit (9m) trút kim mưa liên tục trong 3.5s: gây 18×4 = 72 DMG, Slow 35% & hồi máu cho bản thân!' },
      { key: '4', name: 'Acidic Cataclysm', cd: 14.5, desc: 'Kích nổ toàn bộ Vũng Axit & rút cạn 5 tầng Corrosion: gây 88 DMG + 12/tầng (tối đa 148 DMG!) + Stun 0.75s & hồi +40 HP!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildAcidRefugeRig,
    slashColor: () => 0x22c55e,
    getSpeed: (f) => f.cfg.speed * (f.custom.onAcidBoost ? 1.18 : 1.0),
    getDmgMult: (att) => 1 + ((att.custom.corrStacks || 0) * 0.05),
    getMeterPercent: (f) => Math.round(((f.custom.corrStacks || 0) / 5) * 100),
    getMeterLabel: (f) => `CORROSION: ${f.custom.corrStacks || 0}/5 (+${(f.custom.corrStacks || 0) * 5}% DMG)`,

    getM1HitOpts: (att, step) => ({
      bleed: step === 4 ? 2.5 : 0,
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 8.5 : 2.0
    }),
    onM1Hit: (att, def, step, api) => {
      if (step === 4) addCorrosion(att, def, 1, api);
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.35;
      if (step === 1) spawnAcidSlash(api, att.pos, att.yaw, -0.2, 0.5, 1.05);
      else if (step === 2) spawnAcidSlash(api, att.pos, att.yaw, 0.2, -0.5, 1.05);
      else if (step === 3) {
        spawnAcidSlash(api, att.pos, att.yaw, 0.45, 0.65, 1.15);
        spawnAcidSlash(api, att.pos, att.yaw, -0.45, -0.65, 1.15);
      } else if (step === 4) {
        api.spawnRingVFX(att.pos, 0x22c55e, 0.4, 4.4, 0.3);
      }
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const mult = 1 + ((att.custom.corrStacks || 0) * 0.05);

      if (idx === 0) {
        // [1] Caustic Rail-Spit
        att.animAction = 'spit';
        att.animTimer = 0.44;
        att.custom.skillAnim = 'spit';
        att.custom.skillTime = 0;
        api.AudioFX.shotgun();
        spitStreamObj.group.position.set(att.pos.x, att.pos.y + 3.8, att.pos.z);
        spitStreamObj.group.rotation.y = att.yaw;
        spitStreamObj.group.visible = true;
        activeVFX.push({ type: 'spit', att, yaw: att.yaw, age: 0, dur: 0.40 });

        if (def && api.isHitInCone(att, def, 15.2, 0.45)) {
          api.applyHit(att, def, 68 * mult, { bleed: 2.5, kb: 6 }, 'Caustic Spit!');
          addCorrosion(att, def, 2, api);
          spawnAcidPuddle(api, def.pos, att, def, false);
          if (att.isLocal) api.sendCustomEvent({ type: 'AR_PUDDLE', pos: def.pos.toArray() });
        } else {
          const endPos = att.pos.clone().addScaledVector(fwd, 9.0);
          spawnAcidPuddle(api, endPos, att, def, false);
        }
      } else if (idx === 1) {
        // [2] Toxic Geyser (2 Mạch phun axit + 2 Vũng Axit tồn tại 5.5s!)
        att.animAction = 'geyser';
        att.animTimer = 0.48;
        att.custom.skillAnim = 'geyser';
        att.custom.skillTime = 0;
        api.AudioFX.ink();
        const p1 = att.pos.clone().addScaledVector(fwd, 3.8); p1.y = 0;
        const p2 = (def && att.pos.distanceTo(def.pos) <= 14.5)
          ? def.pos.clone() : att.pos.clone().addScaledVector(fwd, 8.2);
        p2.y = 0;

        [p1, p2].forEach((gp, k) => {
          geyserPool[k].group.position.set(gp.x, -3.8, gp.z);
          geyserPool[k].group.visible = true;
          activeVFX.push({ type: 'geyser', slotIdx: k, att, def, pos: gp, erupted: false, age: 0, dur: 0.85 });
        });
        if (att.isLocal) api.sendCustomEvent({ type: 'AR_GEYSER', p1: p1.toArray(), p2: p2.toArray() });
      } else if (idx === 2) {
        // [3] ACID RAIN (Đám mây mưa axit 3.5s)
        att.animAction = 'rain';
        att.animTimer = 0.55;
        att.custom.skillAnim = 'rain';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        const center = (def && att.pos.distanceTo(def.pos) <= 15)
          ? def.pos.clone() : att.pos.clone().addScaledVector(fwd, 6.0);
        center.y = 0;
        acidRainObj.group.position.copy(center);
        acidRainObj.group.visible = true;
        activeVFX.push({ type: 'acidrain', att, def, center, waveAcc: 0.6, age: 0, dur: 3.5 });
        api.addToast('ACID RAIN! Mưa axit ăn mòn (3.5s)!', '#22c55e');
        if (att.isLocal) api.sendCustomEvent({ type: 'AR_RAIN', pos: center.toArray() });
      } else if (idx === 3) {
        // [4] Corrosive Cataclysm (Kích nổ Vũng Axit + 5 tầng Corrosion -> Meltdown!)
        att.animAction = 'cataclysm';
        att.animTimer = 0.58;
        att.custom.skillAnim = 'cataclysm';
        att.custom.skillTime = 0;
        api.AudioFX.stomp();
        api.AudioFX.shotgun();

        const stacks = att.custom.corrStacks || 0;
        cataclysmObj.group.position.set(att.pos.x, 0, att.pos.z);
        cataclysmObj.group.visible = true;
        activeVFX.push({ type: 'cataclysm', age: 0, dur: 0.48 });
        api.spawnRingVFX(att.pos, 0x4ade80, 0.8, 8.5, 0.45);

        // Tiêu thụ các Vũng Axit đang bật để hồi máu & tăng sát thương nổ
        let puddleBonus = 0;
        puddlePool.forEach((p) => {
          if (p.active) {
            puddleBonus++;
            api.spawnRingVFX(p.pos, 0x22c55e, 0.5, 5.2, 0.35);
            p.active = false; p.group.visible = false;
          }
        });

        att.hp = Math.min(att.maxHp, att.hp + 35 + puddleBonus * 10);
        if (def && att.pos.distanceTo(def.pos) <= 8.2) {
          const totalDmg = 88 + stacks * 12; // Tối đa 148 DMG ở 5 tầng!
          api.applyHit(att, def, totalDmg, {
            stun: 0.75, kb: 12, bleed: 3.0, ignoreBlock: stacks >= 5
          }, stacks >= 5 ? 'CHEMICAL MELTDOWN (5/5)!' : 'Acidic Cataclysm!');
        }
        att.custom.corrStacks = 0;
        att.custom.notified5 = false;
        att.meter = 0;
      }
    },

    onTakeDamage: (def, att, dmg, api) => {
      // Passive Toxic Carapace: Khi Block mà bị áp sát đánh -> bắn axit ngược lại!
      if (def.blocking && att && def.pos.distanceTo(att.pos) <= 6.2) {
        att.hp = Math.max(1, att.hp - 10);
        addCorrosion(def, att, 1, api);
        api.spawnRingVFX(def.pos, 0x22c55e, 0.4, 2.8, 0.25, 1.8);
      }
    },

    onNetEvent: (f, other, payload, api) => {
      ensurePools(api);
      if (payload?.type === 'AR_PUDDLE' && payload.pos) {
        spawnAcidPuddle(api, new api.THREE.Vector3().fromArray(payload.pos), f, other, true);
      } else if (payload?.type === 'AR_GEYSER') {
        [payload.p1, payload.p2].forEach((arr, k) => {
          if (!arr) return;
          const gp = new api.THREE.Vector3().fromArray(arr);
          geyserPool[k].group.position.set(gp.x, -3.8, gp.z); geyserPool[k].group.visible = true;
          activeVFX.push({ type: 'geyser', slotIdx: k, att: f, def: other, pos: gp, erupted: false, visualOnly: true, age: 0, dur: 0.85 });
        });
      } else if (payload?.type === 'AR_RAIN' && payload.pos) {
        const c = new api.THREE.Vector3().fromArray(payload.pos);
        acidRainObj.group.position.copy(c); acidRainObj.group.visible = true;
        activeVFX.push({ type: 'acidrain', att: f, def: other, center: c, visualOnly: true, waveAcc: 0, age: 0, dur: 3.5 });
      }
    },

    // ANIMATION CONTROLLER (DÁNG CAO MẢNH KHẢNH, TUA RÂU RUNG, VUỐT 3 NGÓN)
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateAcidVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 2.22;
      rig.bodyPivot.position.y = baseH;

      // Tua râu đỉnh đầu rung rinh
      if (rig.tendrilGroup) {
        rig.tendrilGroup.rotation.z = Math.sin(timeNow * 7) * 0.08;
      }
      rig.headPivot.rotation.set(0, 0, -0.10 + Math.sin(timeNow * 4.5) * 0.06);

      if (f.blocking) {
        rig.armLPivot.rotation.x = -1.35; rig.armRPivot.rotation.x = -1.35;
        rig.armLPivot.rotation.z = -0.55; rig.armRPivot.rotation.z = 0.55;
        return;
      }

      // 1) M1 4 Hit bằng 2 tay dài 3 ngón
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const sw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;

        if (s === 1) {
          rig.bodyPivot.rotation.y = 0.6 * sw; rig.armLPivot.rotation.x = -1.6 * sw; rig.armLPivot.rotation.z = -0.7 * sw;
        } else if (s === 2) {
          rig.bodyPivot.rotation.y = -0.6 * sw; rig.armRPivot.rotation.x = -1.6 * sw; rig.armRPivot.rotation.z = 0.7 * sw;
        } else if (s === 3) {
          // Cắt kéo 2 tay chéo vào giữa
          rig.armLPivot.rotation.x = -1.4; rig.armRPivot.rotation.x = -1.4;
          rig.armLPivot.rotation.z = -0.9 + sw * 1.4; rig.armRPivot.rotation.z = 0.9 - sw * 1.4;
        } else if (s === 4) {
          rig.bodyPivot.rotation.x = -0.2 + sw * 0.75;
          rig.armLPivot.rotation.x = -2.4 + sw * 2.9;
          rig.armRPivot.rotation.x = -2.4 + sw * 2.9;
        }
        return;
      }

      // 2) Skill Animations
      if (f.animTimer > 0) {
        if (f.custom.skillAnim === 'spit') {
          rig.bodyPivot.rotation.x = 0.42; rig.headPivot.rotation.x = -0.35;
          rig.armLPivot.rotation.z = -0.45; rig.armRPivot.rotation.z = 0.45;
          return;
        }
        if (f.custom.skillAnim === 'geyser') {
          rig.bodyPivot.rotation.x = 0.65;
          rig.armLPivot.rotation.x = -0.3; rig.armRPivot.rotation.x = -0.3;
          return;
        }
        if (f.custom.skillAnim === 'rain') {
          rig.bodyPivot.rotation.x = -0.32; rig.headPivot.rotation.x = -0.65;
          rig.armLPivot.rotation.x = -2.7; rig.armRPivot.rotation.x = -2.7;
          return;
        }
        if (f.custom.skillAnim === 'cataclysm') {
          rig.bodyPivot.rotation.x = 0.35;
          rig.armLPivot.rotation.z = -1.2; rig.armRPivot.rotation.z = 1.2;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Idle / Run (Dáng cao ráo bước dài lả lướt)
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) rig.bodyPivot.rotation.x = 0.16;
        else rig.bodyPivot.rotation.x = 0.08 + Math.sin(timeNow * 2.2) * 0.03;
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 7.6 && bot.cds[3] <= 0 && (bot.custom.corrStacks >= 3 || bot.hp < bot.maxHp * 0.45)) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.5; return true; // Cataclysm
      }
      if (dist < 13.5 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.2; return true; // Acid Rain
      }
      if (dist < 13.5 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.1; return true; // Toxic Geyser
      }
      if (dist < 14.5 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Caustic Spit
      }
      return false;
    }
  });
})();