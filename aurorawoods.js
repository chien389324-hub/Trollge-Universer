/* ============================================================
   AURORA WOODS (WOT / TUI) — STEALTH STALKER & BOREALIS (ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="aurorawoods.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm ảnh 2 tên "aurorawoods_face.png"
    vào cùng thư mục để tự động cắt nền và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT ĐEN SƯƠNG MÙ, 2 MẮT TRẮNG MỜ & MIỆNG ĐEN (CHUẨN ẢNH #2)
  function createAuroraFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#040507';
    ctx.fillRect(0, 0, 512, 512);

    const fg = ctx.createRadialGradient(256, 220, 30, 256, 256, 235);
    fg.addColorStop(0, '#1e2229');
    fg.addColorStop(0.55, '#0b0d10');
    fg.addColorStop(1, '#030405');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(256, 256, 212, 202, 0, 0, Math.PI * 2);
    ctx.fill();

    // Đường nhăn trán & má mờ tối
    ctx.strokeStyle = '#020203';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(115, 118); ctx.quadraticCurveTo(256, 95, 395, 122);
    ctx.moveTo(246, 175); ctx.quadraticCurveTo(222, 222, 202, 235);
    ctx.quadraticCurveTo(242, 250, 276, 236);
    ctx.stroke();

    // Miệng đen kịt há rộng không răng
    ctx.fillStyle = '#020203';
    ctx.beginPath();
    ctx.moveTo(96, 240);
    ctx.quadraticCurveTo(256, 305, 416, 238);
    ctx.quadraticCurveTo(395, 428, 256, 438);
    ctx.quadraticCurveTo(116, 428, 96, 240);
    ctx.closePath();
    ctx.fill();

    // Hai mắt phát sáng trắng xanh mờ sương (Icy Misty White Eyes - Ảnh #2)
    function drawMistEye(cx, cy) {
      const eg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 52);
      eg.addColorStop(0, 'rgba(240, 249, 255, 0.96)');
      eg.addColorStop(0.32, 'rgba(186, 230, 253, 0.72)');
      eg.addColorStop(0.7, 'rgba(56, 189, 248, 0.22)');
      eg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = eg;
      ctx.beginPath(); ctx.ellipse(cx, cy, 52, 42, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath(); ctx.ellipse(cx, cy, 19, 15, 0, 0, Math.PI * 2); ctx.fill();
    }
    drawMistEye(182, 168);
    drawMistEye(328, 168);

    return c;
  }

  // Texture Đá Cẩm Thạch Xám Đen gân trắng (Chuẩn 100% Ảnh #1 & Wiki!)
  function createMarbleTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#24262b';
    ctx.fillRect(0, 0, 256, 256);

    // Các mảng đá tối & sáng xen kẽ
    for (let i = 0; i < 95; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(18,20,24,0.45)' : 'rgba(65,70,80,0.32)';
      ctx.beginPath();
      ctx.ellipse(Math.random() * 256, Math.random() * 256, 12 + Math.random() * 34, 8 + Math.random() * 26, Math.random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gân cẩm thạch trắng xám chạy ziczac
    ctx.lineCap = 'round';
    for (let v = 0; v < 22; v++) {
      ctx.strokeStyle = v % 3 === 0 ? 'rgba(161, 168, 179, 0.55)' : 'rgba(113, 118, 128, 0.42)';
      ctx.lineWidth = 1.5 + Math.random() * 2.5;
      let x = Math.random() * 256, y = Math.random() * 256;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let s = 0; s < 5; s++) {
        x += (Math.random() - 0.5) * 75;
        y += (Math.random() - 0.5) * 75;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    return new THREE.CanvasTexture(c);
  }

  const faceCanvas = createAuroraFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  const marbleTex = createMarbleTex();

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
          if (!isGreenBg && d[p] < 45 && d[p + 1] < 45 && d[p + 2] < 45) continue;
          if (isGreenBg || d[p] > 60) {
            d[p] = 4; d[p + 1] = 5; d[p + 2] = 7;
            const x = idx % 512, y = (idx / 512) | 0;
            if (x > 0) stack.push(idx - 1); if (x < 511) stack.push(idx + 1);
            if (y > 0) stack.push(idx - 512); if (y < 511) stack.push(idx + 512);
          }
        }
        tctx.putImageData(im, 0, 0);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-aurorawoods img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'aurorawoods_face.png';
  })();

  // 2. OBJECT POOLS CHO CỰC QUANG & TRỤ ĐÁ (ZERO-LAG, NO SPHERES, NO POINTLIGHT)
  let poolReady = false;
  const slashPool = [];
  const shardPool = [];
  const roarPool = [];
  const activeVFX = [];
  let stompObj = null;
  let headbuttObj = null;
  let lastVfxTime = -1;

  function createAuroraRibbonTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 128, 128);
    g.addColorStop(0, 'rgba(52, 211, 153, 0.92)');
    g.addColorStop(0.5, 'rgba(34, 211, 238, 0.95)');
    g.addColorStop(1, 'rgba(168, 85, 247, 0.88)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(64, 64, 60, -Math.PI * 0.72, Math.PI * 0.16);
    ctx.arc(64, 64, 34, Math.PI * 0.16, -Math.PI * 0.72, true); ctx.closePath(); ctx.fill();
    return new THREE.CanvasTexture(c);
  }
  const auroraSlashTex = createAuroraRibbonTex();

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 6 Lưỡi chém Cực Quang Xanh-Tím
    const sGeo = new THREE.PlaneGeometry(5.2, 5.2);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: auroraSlashTex, color: 0xffffff, transparent: true, opacity: 0,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(sGeo, mat);
      const holder = new THREE.Group();
      holder.add(m); holder.visible = false;
      api.scene.add(holder);
      slashPool.push({ holder, mesh: m, mat, busy: false });
    }

    // B) Pool 14 Mảnh Cẩm Thạch & Tinh Thể Cực Quang
    const shGeo = new THREE.OctahedronGeometry(0.20, 0);
    shGeo.scale(0.65, 0.65, 3.0);
    for (let i = 0; i < 14; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0x34d399 : (i % 3 === 1 ? 0x22d3ee : 0xa855f7),
        transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(shGeo, mat);
      m.visible = false;
      api.scene.add(m);
      shardPool.push({ mesh: m, mat, busy: false });
    }

    // C) [2] Borealis Roar: 3 Vòng Sóng Cực Quang Khổng Lồ
    const rGeo = new THREE.RingGeometry(0.85, 1.0, 24);
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0x34d399 : (i === 1 ? 0x22d3ee : 0xa855f7),
        side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(rGeo, mat);
      m.rotation.x = -Math.PI / 2; m.visible = false;
      api.scene.add(m);
      roarPool.push({ mesh: m, mat });
    }

    // D) [3] Marble Earth-Stomp: Vòng 6 Trụ Đá Cẩm Thạch + Vòng sáng cực quang
    const stGroup = new THREE.Group();
    const pMat = new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.7 });
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x34d399, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
    const circle = new THREE.Mesh(new THREE.RingGeometry(4.8, 6.2, 12), ringMat);
    circle.rotation.x = -Math.PI / 2; circle.position.y = 0.08;
    stGroup.add(circle);
    const pillars = [];
    const colGeo = new THREE.BoxGeometry(0.95, 3.8, 0.95);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const pm = new THREE.Mesh(colGeo, pMat);
      pm.position.set(Math.cos(a) * 5.2, -2.0, Math.sin(a) * 5.2);
      pm.rotation.y = a;
      stGroup.add(pm);
      pillars.push(pm);
    }
    stGroup.visible = false;
    api.scene.add(stGroup);
    stompObj = { group: stGroup, pillars, ringMat };

    // E) [4] APEX HEADBUTT: Nón Gió Cực Quang khi lao húc + Chữ Thập Nổ Đầu Đá
    const hbGroup = new THREE.Group();
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.9, 4.6, 8, 1, true), coneMat);
    cone.rotation.x = Math.PI / 2;
    hbGroup.add(cone);
    hbGroup.visible = false;
    api.scene.add(hbGroup);
    headbuttObj = { group: hbGroup, coneMat };
  }

  function spawnAuroraSlash(api, pos, yaw, tiltX, tiltZ, scale = 1.0) {
    ensurePools(api);
    const slot = slashPool.find(s => !s.busy) || slashPool[0];
    slot.busy = true;
    slot.mat.opacity = 0.95;
    slot.holder.position.set(pos.x + Math.sin(yaw) * 1.4, pos.y + 2.2, pos.z + Math.cos(yaw) * 1.4);
    slot.holder.rotation.set(0, yaw, 0);
    slot.holder.scale.setScalar(scale);
    slot.mesh.rotation.set(Math.PI / 2 + tiltX, tiltZ, 0);
    slot.holder.visible = true;
    activeVFX.push({ type: 'slash', slot, spin: (tiltZ >= 0 ? 1 : -1) * 7.2, age: 0, dur: 0.26 });
  }

  function spawnAuroraShards(api, pos, count = 8) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const sp = shardPool.find(s => !s.busy);
      if (!sp) break;
      sp.busy = true; sp.mat.opacity = 0.95;
      const a = Math.random() * Math.PI * 2;
      sp.mesh.position.set(pos.x, pos.y + 1.8, pos.z);
      sp.mesh.rotation.set(Math.random(), a, Math.random());
      sp.mesh.visible = true;
      activeVFX.push({
        type: 'shard', slot: sp,
        vx: Math.cos(a) * (12 + Math.random() * 8),
        vy: 2 + Math.random() * 5,
        vz: Math.sin(a) * (12 + Math.random() * 8),
        age: 0, dur: 0.34
      });
    }
  }

  function activateAuroraEclipse(f, api) {
    if (f.phase2Triggered) return;
    f.phase2Triggered = true;
    f.phase2 = true;
    f.maxHp += 85;
    f.hp = Math.min(f.maxHp, f.hp + 85);
    if (f.rig.skyAurora) f.rig.skyAurora.visible = true;
    api.AudioFX.scream();
    api.spawnRingVFX(f.pos, 0x34d399, 0.6, 8.0, 0.45);
    api.addToast('AURORA ECLIPSE! Cực Quang Thức Tỉnh (+85 HP & +15% DMG!)', '#34d399');
    if (f.isLocal) api.sendCustomEvent({ type: 'AW_ECLIPSE' });
  }

  function updateAuroraVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      if (fx.age < 0) continue;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'slash') {
        fx.slot.mesh.rotation.z += fx.spin * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.holder.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'shard') {
        fx.slot.mesh.position.x += fx.vx * dt;
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.position.z += fx.vz * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'roar') {
        roarPool.forEach((r, k) => {
          const lt = Math.max(0, Math.min(1, (fx.age - k * 0.08) / 0.45));
          r.mesh.position.set(fx.pos.x, 0.25 + k * 0.6, fx.pos.z);
          r.mesh.scale.setScalar(1.0 + lt * 9.5);
          r.mat.opacity = lt > 0 ? 0.88 * (1 - lt) : 0;
        });
        if (t >= 1) { roarPool.forEach(r => { r.mesh.visible = false; }); activeVFX.splice(i, 1); }
      } else if (fx.type === 'stomp') {
        const emerge = t < 0.25 ? (t / 0.25) : Math.max(0, 1 - (t - 0.25) / 0.75);
        stompObj.pillars.forEach((p) => { p.position.y = -2.0 + emerge * 3.6; });
        stompObj.ringMat.opacity = 0.85 * (1 - t);
        if (t >= 1) { stompObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'headbutt') {
        headbuttObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 2.4, fx.att.pos.z);
        headbuttObj.group.rotation.y = fx.att.yaw;
        headbuttObj.coneMat.opacity = 0.78 * (1 - t);

        if (!fx.hit && !fx.visualOnly && fx.def && fx.att.pos.distanceTo(fx.def.pos) <= 4.0) {
          fx.hit = true;
          const mult = (fx.att.phase2 ? 1.15 : 1.0) * (fx.ambush ? 1.18 : 1.0);
          api.AudioFX.heavyHit();
          api.AudioFX.stomp();
          fx.att.custom.shakeTimer = 0.35;
          spawnAuroraShards(api, fx.def.pos, 12);
          api.spawnRingVFX(fx.def.pos, 0x22d3ee, 0.5, 6.5, 0.4);
          api.applyHit(fx.att, fx.def, 112 * mult, {
            stun: 0.7, kb: 14, ignoreBlock: fx.ambush
          }, fx.ambush ? 'AMBUSH HEADBUTT!!' : 'APEX HEADBUTT!');
          if (!fx.att.phase2Triggered) {
            fx.att.meter = Math.min(100, fx.att.meter + 22);
            if (fx.att.meter >= 100) activateAuroraEclipse(fx.att, api);
          }
        }
        if (t >= 1 || fx.hit) { headbuttObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #1 (CAO, CẨM THẠCH XÁM ĐEN, ĐẦU CHÌM GIỮA VAI, DẢI CỰC QUANG TRÊN TRỜI)
  function buildAuroraRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x24262b,
      headColor: 0x040507,
      torsoW: 1.18, torsoH: 2.05, torsoD: 0.62,
      legW: 0.48, legH: 2.15,
      armW: 0.44, armH: 2.38,
      headSize: 1.14,
      neckHeight: 0.16, // Đầu thụt thấp giữa 2 bờ vai (không cổ cao - đúng Ảnh #1!)
      faceCanvas
    });

    const marbleMat = new THREE.MeshStandardMaterial({
      map: marbleTex, roughness: 0.68, metalness: 0.15, transparent: true, opacity: 1.0
    });
    rig.bodyPivot.traverse((o) => { if (o.isMesh && o.parent === rig.bodyPivot) o.material = marbleMat; });
    rig.armLPivot.traverse((o) => { if (o.isMesh) o.material = marbleMat; });
    rig.armRPivot.traverse((o) => { if (o.isMesh) o.material = marbleMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = marbleMat; });
    rig.legRPivot.traverse((o) => { if (o.isMesh) o.material = marbleMat; });

    // Đầu hơi chúi về phía trước giữa vai
    rig.headPivot.position.z = 0.20;
    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) {
        o.material[4].map = faceTex;
        o.material[4].needsUpdate = true;
      }
    });

    // Dải Lụa Cực Quang lơ lửng trên trời khi thức tỉnh Aurora Eclipse (không Sphere, siêu nhẹ)
    const skyAurora = new THREE.Group();
    const ribMat1 = new THREE.MeshBasicMaterial({
      color: 0x34d399, transparent: true, opacity: 0.48, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const ribMat2 = new THREE.MeshBasicMaterial({
      color: 0xa855f7, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    for (let i = 0; i < 3; i++) {
      const band = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.8), i % 2 === 0 ? ribMat1 : ribMat2);
      band.position.set((i - 1) * 3.5, 11.5 + i * 0.9, (i - 1) * 2.0);
      band.rotation.y = i * 0.8;
      skyAurora.add(band);
    }
    skyAurora.visible = false;
    rig.root.add(skyAurora);

    rig.marbleMat = marbleMat;
    rig.skyAurora = skyAurora;
    return rig;
  }

  // 4. ĐĂNG KÝ AURORA WOODS VÀO ENGINE
  registerCharacter({
    id: 'aurorawoods',
    name: 'Aurora Woods',
    role: 'Stealth Stalker / Marble Beast',
    difficulty: '★★★★☆ (Khó - Ẩn thân phục kích & Hất tung)',
    maxHp: 1190,
    speed: 12.8,
    hurtRadius: 1.24,
    m1Range: 5.5,
    m1Damages: [23, 25, 27, 40],
    m1Cooldown: 0.39,
    meterTitle: 'BOREALIS (100% / ≤50% HP → Aurora Eclipse)',
    lore: 'Từng được gọi là Forest Dweller, Aurora Woods là quái vật đá cẩm thạch cao lớn ẩn mình trong rừng cực quang. Đôi mắt sương mù trắng mờ và những đòn đánh tuy đơn giản nhưng chết người: gầm vang làm rung chuyển mặt đất, giậm hất tung và húc đầu hủy diệt.',
    passives: [
      { name: 'Woods Stalker (Tàng Hình Phục Kích)', desc: 'Ngừng giao tranh 2.2s hoặc sau [2] Roar sẽ vào Tàng Hình Sương Mù (mờ 34%, +22% tốc chạy). Đòn đánh tiếp theo gây Ambush +20% DMG!' },
      { name: 'Aurora Eclipse (Thức Tỉnh Cực Quang)', desc: 'Đạt 100% Borealis hoặc HP ≤ 50% triệu hồi Dải Cực Quang trên trời: hồi +85 HP & tăng +15% Sát thương suốt trận.' },
      { name: 'Apex Momentum', desc: 'Chiêu [4] Apex Headbutt xuyên Block nếu tung ra từ trạng thái Tàng Hình Woods Stalker!' }
    ],
    m1Desc: 'Marble Knuckle Claws (4 Hit): Quét tay đá dài sát đất (23 → 25 → 27 → 40 DMG), tầm 5.5m, có bonus +20% nếu đánh từ Tàng hình.',
    skills: [
      { key: '1', name: 'Aurora Slash', cd: 7, desc: 'Vung cánh tay đá dài chém ra Dải Cực Quang Xanh-Tím rộng 6.2m gây 72 DMG (86 DMG nếu Ambush) (Wiki).' },
      { key: '2', name: 'Borealis Roar', cd: 10, desc: 'Gầm vang trời tỏa 3 Sóng Cực Quang (9m) gây 78 DMG, làm rung màn hình và đưa bản thân vào Tàng Hình 2.8s (Wiki)!' },
      { key: '3', name: 'Marble Stomp', cd: 9, desc: 'Giậm chân gọi vòng 6 Trụ Đá Cẩm Thạch (6.2m) gây 68 DMG & hất tung đối thủ bay cao lên không trung (Wiki).' },
      { key: '4', name: 'APEX HEADBUTT', cd: 14, desc: 'Quỳ rạp 4 chân rồi lao húc đầu đá cực mạnh gây 112 DMG (132 DMG từ Tàng hình/Eclipse) + Stun 0.7s & Rung màn hình (Wiki)!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildAuroraRig,
    slashColor: () => 0x34d399,
    getSpeed: (f) => f.cfg.speed * (f.custom.stealth ? 1.22 : 1.0),
    getDmgMult: (att) => (att.phase2 ? 1.15 : 1.0) * (att.custom.ambushBuff ? 1.20 : 1.0),
    getMeterPercent: (f) => f.phase2Triggered ? 100 : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.stealth ? 'WOODS STALKER (STEALTH!)' : (f.phase2 ? 'AURORA ECLIPSE' : `${Math.round(f.meter)}% BOREALIS`),

    getM1HitOpts: (att, step) => ({
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 9.5 : 2.2
    }),
    onM1Hit: (att, def, step, api) => {
      if (!att.phase2Triggered) {
        att.meter = Math.min(100, att.meter + (step === 4 ? 12 : 7));
        if (att.meter >= 100) activateAuroraEclipse(att, api);
      }
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.35;
      att.custom.combatIdle = 0;
      if (att.custom.stealth) {
        att.custom.stealth = false;
        att.custom.ambushBuff = true;
        setTimeout(() => { att.custom.ambushBuff = false; }, 120);
      }
      if (step === 1) spawnAuroraSlash(api, att.pos, att.yaw, 0.25, 0.45, 1.15);
      else if (step === 2) spawnAuroraSlash(api, att.pos, att.yaw, -0.2, -0.5, 1.15);
      else if (step === 3) {
        spawnAuroraSlash(api, att.pos, att.yaw, 0.4, 0.7, 1.25);
        spawnAuroraSlash(api, att.pos, att.yaw, -0.4, -0.7, 1.25);
      } else if (step === 4) {
        spawnAuroraShards(api, att.pos, 7);
      }
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const wasStealth = !!att.custom.stealth;
      att.custom.combatIdle = 0;
      if (idx !== 1) att.custom.stealth = false; // Các chiêu tấn công ngắt tàng hình (trừ Roar)

      const mult = (att.phase2 ? 1.15 : 1.0) * (wasStealth ? 1.20 : 1.0);

      if (idx === 0) {
        // [1] Aurora Slash
        att.animAction = 'aslash';
        att.animTimer = 0.42;
        att.custom.skillAnim = 'aslash';
        att.custom.skillTime = 0;
        api.AudioFX.slash();
        spawnAuroraSlash(api, att.pos, att.yaw, 0.15, 0.55, 1.45);
        spawnAuroraShards(api, att.pos, 7);
        if (def && api.isHitInCone(att, def, 6.4, -0.15)) {
          api.applyHit(att, def, 72 * mult, { kb: 7, stun: 0.28 }, wasStealth ? 'Ambush Aurora Slash!' : 'Aurora Slash!');
          if (!att.phase2Triggered) { att.meter = Math.min(100, att.meter + 16); if (att.meter >= 100) activateAuroraEclipse(att, api); }
        }
      } else if (idx === 1) {
        // [2] Borealis Roar (Sóng Cực Quang + Rung màn hình + Tàng hình Woods Stalker!)
        att.animAction = 'aroar';
        att.animTimer = 0.60;
        att.custom.skillAnim = 'aroar';
        att.custom.skillTime = 0;
        att.custom.shakeTimer = 0.42;
        api.AudioFX.scream();
        roarPool.forEach(r => { r.mesh.visible = true; });
        activeVFX.push({ type: 'roar', pos: att.pos.clone(), age: 0, dur: 0.65 });

        if (def && att.pos.distanceTo(def.pos) <= 9.2) {
          api.applyHit(att, def, 78 * mult, { kb: 9.5, stun: 0.35 }, 'Borealis Roar!');
          if (!att.phase2Triggered) { att.meter = Math.min(100, att.meter + 18); if (att.meter >= 100) activateAuroraEclipse(att, api); }
        }
        // Kích hoạt Tàng Hình Phục Kích 2.8s!
        att.custom.stealth = true;
        att.custom.stealthTimer = 2.8;
        api.addToast('WOODS STALKER! Tàng hình Sương Mù (+22% Tốc)!', '#22d3ee');
        if (att.isLocal) api.sendCustomEvent({ type: 'AW_ROAR', pos: att.pos.toArray() });
      } else if (idx === 2) {
        // [3] Marble Earth-Stomp (6 Trụ đá + Hất tung lên cao)
        att.animAction = 'astomp';
        att.animTimer = 0.52;
        att.custom.skillAnim = 'astomp';
        att.custom.skillTime = 0;
        setTimeout(() => {
          if (att.hp <= 0) return;
          api.AudioFX.stomp();
          stompObj.group.position.set(att.pos.x, 0, att.pos.z);
          stompObj.group.visible = true;
          activeVFX.push({ type: 'stomp', age: 0, dur: 0.72 });
          if (def && att.pos.distanceTo(def.pos) <= 6.4) {
            api.applyHit(att, def, 68 * mult, { stun: 0.6, kb: 2 }, 'Marble Stomp (Hất Tung!)');
            def.vel.y = 14.5; // Hất tung cực cao lên không trung!
            if (!att.phase2Triggered) { att.meter = Math.min(100, att.meter + 16); if (att.meter >= 100) activateAuroraEclipse(att, api); }
          }
        }, 160);
      } else if (idx === 3) {
        // [4] APEX HEADBUTT (Cúi 4 chân rồi lao húc đầu đá!)
        att.animAction = 'aheadbutt';
        att.animTimer = 0.62;
        att.custom.skillAnim = 'aheadbutt';
        att.custom.skillTime = 0;
        api.AudioFX.heavyHit();
        setTimeout(() => {
          if (att.hp <= 0) return;
          api.AudioFX.shotgun();
          att.vel.x = fwd.x * 34; att.vel.z = fwd.z * 34;
          headbuttObj.group.visible = true;
          activeVFX.push({ type: 'headbutt', att, def, ambush: wasStealth || att.phase2, hit: false, age: 0, dur: 0.40 });
        }, 220);
      }
    },

    onTakeDamage: (def, att, dmg, api) => {
      def.custom.combatIdle = 0;
      def.custom.stealth = false;
      if (!def.phase2Triggered && def.hp > 0 && def.hp <= def.maxHp * 0.50) {
        activateAuroraEclipse(def, api);
      }
    },

    onNetEvent: (f, other, payload, api) => {
      ensurePools(api);
      if (payload?.type === 'AW_ECLIPSE' && !f.phase2Triggered) activateAuroraEclipse(f, api);
      else if (payload?.type === 'AW_ROAR' && payload.pos) {
        roarPool.forEach(r => { r.mesh.visible = true; });
        activeVFX.push({ type: 'roar', pos: new api.THREE.Vector3().fromArray(payload.pos), age: 0, dur: 0.65 });
      }
    },

    // ANIMATION WENDIGO / THÚ SĂN MỒI RỪNG ĐÊM + TÀNG HÌNH + RUNG MÀN HÌNH
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateAuroraVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 2.15;
      rig.bodyPivot.position.y = baseH;

      // Hiệu ứng rung nhẹ màn hình cho người chơi khi Roar / Headbutt
      if (f.isLocal && f.custom.shakeTimer > 0 && typeof gameState !== 'undefined') {
        f.custom.shakeTimer -= dt;
        gameState.camPitch = Math.max(-0.15, Math.min(0.92, gameState.camPitch + Math.sin(timeNow * 70) * 0.018));
      }

      // Passive Woods Stalker: tự ẩn mình nếu ngưng chiến 2.2s
      f.custom.combatIdle = (f.custom.combatIdle || 0) + dt;
      if (f.custom.stealthTimer > 0) {
        f.custom.stealthTimer -= dt;
        if (f.custom.stealthTimer <= 0 && f.custom.combatIdle < 2.2) f.custom.stealth = false;
      } else if (f.custom.combatIdle >= 2.2 && !f.custom.stealth) {
        f.custom.stealth = true;
      }
      if (rig.marbleMat) {
        rig.marbleMat.opacity = f.custom.stealth ? 0.34 : 1.0;
      }

      if (f.phase2 && rig.skyAurora) {
        rig.skyAurora.rotation.y += dt * 0.35;
      }

      // Đầu chìm giữa vai hơi chúi xuống nhìn chằm chằm
      rig.headPivot.rotation.set(0.14, 0, Math.sin(timeNow * 2.8) * 0.06);

      if (f.blocking) {
        rig.armLPivot.rotation.x = -1.3; rig.armRPivot.rotation.x = -1.3;
        rig.armLPivot.rotation.z = -0.5; rig.armRPivot.rotation.z = 0.5;
        return;
      }

      // 1) M1: Đòn vồ tay đá dài kiểu quái vật rừng đêm
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const pw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;

        if (s === 1) {
          rig.bodyPivot.rotation.y = 0.65 * pw; rig.armRPivot.rotation.x = -1.5 * pw; rig.armRPivot.rotation.z = 0.65 * pw;
        } else if (s === 2) {
          rig.bodyPivot.rotation.y = -0.65 * pw; rig.armLPivot.rotation.x = -1.5 * pw; rig.armLPivot.rotation.z = -0.65 * pw;
        } else if (s === 3) {
          rig.armLPivot.rotation.x = -1.4; rig.armRPivot.rotation.x = -1.4;
          rig.armLPivot.rotation.z = -0.9 + pw * 1.4; rig.armRPivot.rotation.z = 0.9 - pw * 1.4;
        } else if (s === 4) {
          rig.bodyPivot.rotation.x = 0.45 * pw;
          rig.armLPivot.rotation.x = -2.2 * pw; rig.armRPivot.rotation.x = -2.2 * pw;
        }
        return;
      }

      // 2) Skill Animations
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'aslash') {
          rig.bodyPivot.rotation.y = -0.7 + Math.min(1, st / 0.25) * 1.4;
          rig.armRPivot.rotation.x = -1.4; rig.armRPivot.rotation.z = 1.0;
          return;
        }
        if (f.custom.skillAnim === 'aroar') {
          rig.headPivot.rotation.x = -0.75; rig.bodyPivot.rotation.x = -0.28;
          rig.armLPivot.rotation.z = -1.0; rig.armRPivot.rotation.z = 1.0;
          return;
        }
        if (f.custom.skillAnim === 'astomp') {
          const lift = st < 0.16 ? (st / 0.16) * 1.2 : 0;
          rig.bodyPivot.position.y = baseH + lift;
          rig.legRPivot.rotation.x = st < 0.16 ? -1.1 : 0.2;
          return;
        }
        if (f.custom.skillAnim === 'aheadbutt') {
          // Quỳ rạp 4 chân (0.22s đầu) rồi lao húc đầu!
          if (st < 0.22) {
            rig.bodyPivot.position.y = baseH - 0.65;
            rig.bodyPivot.rotation.x = 0.85;
            rig.armLPivot.rotation.x = -0.8; rig.armRPivot.rotation.x = -0.8;
          } else {
            rig.bodyPivot.rotation.x = 0.95;
            rig.armLPivot.rotation.x = 0.7; rig.armRPivot.rotation.x = 0.7;
            rig.headPivot.rotation.x = -0.35;
          }
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Dáng đứng/chạy khom lưng đặc trưng quái vật Wendigo
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          rig.bodyPivot.rotation.x = 0.34;
          rig.armLPivot.rotation.x = -0.35; rig.armRPivot.rotation.x = -0.35;
        } else {
          rig.bodyPivot.rotation.x = 0.18 + Math.sin(timeNow * 2.0) * 0.04;
          rig.armLPivot.rotation.x = -0.15; rig.armRPivot.rotation.x = -0.15;
        }
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist > 5 && dist < 13 && bot.cds[3] <= 0 && Math.random() < 0.42) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.4; return true; // APEX HEADBUTT
      }
      if (dist < 6.0 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.0; return true; // Marble Stomp
      }
      if (dist < 8.5 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.1; return true; // Borealis Roar
      }
      if (dist < 6.2 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 0.9; return true; // Aurora Slash
      }
      return false;
    }
  });
})();