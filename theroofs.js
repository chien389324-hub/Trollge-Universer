/* ============================================================
   THE ROOFS — TUI MONOCHROME SURVEILLANCE & SKYSCRAPER (ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="theroofs.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm ảnh 2 tên "theroofs_face.png"
    vào cùng thư mục để tự động cắt nền và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT HÀM DÀI ĐƠN SẮC, MẮT PHẢI 1 TRÒNG, MẮT TRÁI 3 TRÒNG (ẢNH #2)
  function createRoofsFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 680;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#090a0d';
    ctx.fillRect(0, 0, 512, 680);

    // Khối mặt Trollge hàm kéo dài trắng xám kiểu truyện tranh nét đậm (Ảnh #2)
    const fg = ctx.createLinearGradient(80, 40, 430, 620);
    fg.addColorStop(0, '#cbd5e1');
    fg.addColorStop(0.5, '#e2e8f0');
    fg.addColorStop(1, '#94a3b8');
    ctx.fillStyle = fg;
    ctx.strokeStyle = '#020203';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(118, 42);
    ctx.quadraticCurveTo(256, 22, 394, 42);
    ctx.quadraticCurveTo(455, 118, 432, 185);
    ctx.quadraticCurveTo(476, 240, 430, 325);
    ctx.quadraticCurveTo(380, 540, 260, 646);
    ctx.quadraticCurveTo(135, 540, 82, 325);
    ctx.quadraticCurveTo(36, 240, 80, 185);
    ctx.quadraticCurveTo(57, 118, 118, 42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Nếp nhăn trán, má & mũi khoằm nét mực
    ctx.strokeStyle = '#050507';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(115, 78); ctx.quadraticCurveTo(256, 56, 395, 78);
    ctx.moveTo(246, 175); ctx.quadraticCurveTo(215, 225, 195, 236);
    ctx.quadraticCurveTo(240, 254, 282, 236);
    ctx.moveTo(85, 235); ctx.quadraticCurveTo(105, 255, 92, 288);
    ctx.moveTo(426, 235); ctx.quadraticCurveTo(405, 255, 418, 288);
    ctx.stroke();

    // Mắt Phải (bên trái ảnh): 1 tròng mắt vòng tròn trắng trong hốc đen
    function drawEyeRing(cx, cy, r) {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = '#020203';
    ctx.beginPath(); ctx.ellipse(174, 152, 48, 36, -0.1, 0, Math.PI * 2); ctx.fill();
    drawEyeRing(174, 152, 28);

    // Mắt Trái (bên phải ảnh): Hốc đen chứa 3-4 TRÒNG MẮT CHEN CHÚC (Ảnh #2!)
    ctx.fillStyle = '#020203';
    ctx.beginPath(); ctx.ellipse(336, 150, 56, 44, 0.1, 0, Math.PI * 2); ctx.fill();
    drawEyeRing(312, 136, 18);
    drawEyeRing(354, 138, 17);
    drawEyeRing(334, 168, 20);

    // Khoang miệng khổng lồ kéo dài xuống tận cằm + Răng dọc xám trắng
    ctx.fillStyle = '#030305';
    ctx.beginPath();
    ctx.moveTo(96, 248);
    ctx.quadraticCurveTo(256, 315, 416, 248);
    ctx.quadraticCurveTo(368, 530, 260, 596);
    ctx.quadraticCurveTo(148, 530, 96, 248);
    ctx.closePath();
    ctx.fill();

    // 2 hàng răng dài dọc kiểu truyện tranh
    const tGrad = ctx.createLinearGradient(0, 280, 0, 570);
    tGrad.addColorStop(0, '#09090b');
    tGrad.addColorStop(0.25, '#cbd5e1');
    tGrad.addColorStop(0.48, '#09090b');
    tGrad.addColorStop(0.55, '#e2e8f0');
    tGrad.addColorStop(0.85, '#94a3b8');
    tGrad.addColorStop(1, '#09090b');
    ctx.fillStyle = tGrad;
    for (let i = 0; i < 12; i++) {
      const x = 148 + i * 19;
      ctx.fillRect(x, 295, 13, 275);
    }

    return c;
  }

  // Texture Tòa Nhà Chung Cư Bê Tông Xám Cửa Sổ (Ảnh #1!)
  function createBuildingTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#3f424a';
    ctx.fillRect(0, 0, 256, 512);
    // Đường chia tầng panel bê tông
    ctx.strokeStyle = '#27292e'; ctx.lineWidth = 4;
    for (let y = 0; y < 512; y += 64) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
    }
    // Hàng cửa sổ sáng/tối
    for (let r = 0; r < 8; r++) {
      for (let col = 0; col < 4; col++) {
        const lit = ((r * 3 + col * 5) % 4 === 0);
        ctx.fillStyle = lit ? '#e2e8f0' : '#18191e';
        ctx.fillRect(18 + col * 58, 14 + r * 64, 38, 36);
        ctx.strokeStyle = '#090a0d'; ctx.lineWidth = 3;
        ctx.strokeRect(18 + col * 58, 14 + r * 64, 38, 36);
      }
    }
    return new THREE.CanvasTexture(c);
  }

  // Texture Nhãn Cầu Phát Sáng (Ảnh #1 — không cần Sphere!)
  function createEyeballTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 18, 64, 64, 62);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.7, '#e2e8f0');
    g.addColorStop(0.92, '#64748b');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(64, 64, 62, 0, Math.PI * 2); ctx.fill();
    // Con ngươi trừng nhìn
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.arc(64, 64, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#09090b';
    ctx.beginPath(); ctx.arc(64, 64, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(57, 57, 5, 0, Math.PI * 2); ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  const faceCanvas = createRoofsFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  const buildingTex = createBuildingTex();
  const eyeballTex = createEyeballTex();

  (function tryLoadRealFace() {
    if (location.protocol === 'file:') return;
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const tmp = document.createElement('canvas'); tmp.width = 512; tmp.height = 680;
        const tctx = tmp.getContext('2d'); tctx.drawImage(img, 0, 0, 512, 680);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-theroofs img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'theroofs_face.png';
  })();

  // 2. OBJECT POOLS CHO TÒA NHÀ ÉP, NHÃN CẦU BOOMERANG, TIA NHÌN & MẢNH BÊ TÔNG (ZERO-LAG, NO SPHERE!)
  let poolReady = false;
  const inkSlashPool = [];
  const rubblePool = [];
  const activeVFX = [];
  let eyeBeamObj = null;
  let panelWallsObj = null;
  let watcherSwarmPool = [];
  let rooftopDropObj = null;
  let lastVfxTime = -1;

  function createInkSlashTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(226, 232, 240, 0.94)';
    ctx.beginPath(); ctx.arc(64, 64, 60, -Math.PI * 0.72, Math.PI * 0.16);
    ctx.arc(64, 64, 34, Math.PI * 0.16, -Math.PI * 0.72, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.beginPath(); ctx.arc(60, 60, 52, -Math.PI * 0.65, Math.PI * 0.1);
    ctx.arc(60, 60, 44, Math.PI * 0.1, -Math.PI * 0.65, true); ctx.closePath(); ctx.fill();
    return new THREE.CanvasTexture(c);
  }
  const inkSlashTex = createInkSlashTex();

  function makeEyeSprite(api, size = 1.25) {
    const mat = new api.THREE.MeshBasicMaterial({
      map: eyeballTex, transparent: true, side: api.THREE.DoubleSide, depthWrite: false
    });
    const p1 = new api.THREE.Mesh(new api.THREE.PlaneGeometry(size, size), mat);
    const p2 = new api.THREE.Mesh(new api.THREE.PlaneGeometry(size, size), mat);
    p2.rotation.y = Math.PI / 2;
    const g = new api.THREE.Group();
    g.add(p1, p2);
    return g;
  }

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 6 Lưỡi chém Truyện Tranh Đơn Sắc (Monochrome Ink)
    const sGeo = new THREE.PlaneGeometry(5.2, 5.2);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: inkSlashTex, color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false
      });
      const m = new THREE.Mesh(sGeo, mat);
      const holder = new THREE.Group();
      holder.add(m); holder.visible = false;
      api.scene.add(holder);
      inkSlashPool.push({ holder, mesh: m, mat, busy: false });
    }

    // B) Pool 14 Mảnh Bê Tông Vỡ Đơn Sắc
    const rbGeo = new THREE.BoxGeometry(0.45, 0.38, 0.55);
    const rbMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 });
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(rbGeo, rbMat);
      m.visible = false;
      api.scene.add(m);
      rubblePool.push({ mesh: m, busy: false });
    }

    // C) [1] Ocular Ray: 3 Tia Nhìn Hội Tụ Trắng-Đen
    const ebGroup = new THREE.Group();
    const bGeo = new THREE.CylinderGeometry(0.18, 0.28, 16, 6);
    bGeo.translate(0, 8, 0); bGeo.rotateX(Math.PI / 2);
    const rays = [];
    [[-1.1, 0, -0.07], [1.1, 0, 0.07], [0, 1.3, 0]].forEach(([ox, oy, rotY]) => {
      const m = new THREE.Mesh(bGeo, new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.92 }));
      m.position.set(ox, oy, 0);
      m.rotation.y = rotY;
      ebGroup.add(m);
      rays.push(m);
    });
    ebGroup.visible = false;
    api.scene.add(ebGroup);
    eyeBeamObj = { group: ebGroup, rays };

    // D) [2] Panel Wall Crush: 2 TƯỜNG CHUNG CƯ BÊ TÔNG ÉP SẬP TỪ 2 BÊN!
    const pwGroup = new THREE.Group();
    const wallMat = new THREE.MeshStandardMaterial({ map: buildingTex, roughness: 0.85 });
    const wGeo = new THREE.BoxGeometry(1.6, 10.5, 8.0);
    const wallL = new THREE.Mesh(wGeo, wallMat); wallL.position.set(-7.5, -10.5, 0);
    const wallR = new THREE.Mesh(wGeo, wallMat); wallR.position.set(7.5, -10.5, 0);
    pwGroup.add(wallL, wallR);
    pwGroup.visible = false;
    api.scene.add(pwGroup);
    panelWallsObj = { group: pwGroup, wallL, wallR };

    // E) [3] Watcher Swarm: 6 Nhãn Cầu Bay Boomerang
    for (let i = 0; i < 6; i++) {
      const eg = makeEyeSprite(api, 1.45);
      eg.visible = false;
      api.scene.add(eg);
      watcherSwarmPool.push({ group: eg, ang: (i / 6) * Math.PI * 2 });
    }

    // F) [4] SKYLINE COLLAPSE: NGUYÊN TÒA CHUNG CƯ RƠI TỪ TRÊN TRỜI XUỐNG ĐÈ SẬP!
    const rdGroup = new THREE.Group();
    const tower = new THREE.Mesh(new THREE.BoxGeometry(6.5, 16.0, 6.5), wallMat);
    tower.position.y = 8.0;
    const slamRingMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, side: THREE.DoubleSide, transparent: true, opacity: 0 });
    const slamRing = new THREE.Mesh(new THREE.RingGeometry(1.5, 9.0, 8), slamRingMat);
    slamRing.rotation.x = -Math.PI / 2; slamRing.position.y = 0.14;
    rdGroup.add(tower, slamRing);
    rdGroup.visible = false;
    api.scene.add(rdGroup);
    rooftopDropObj = { group: rdGroup, tower, slamRing, slamRingMat };
  }

  function spawnInkSlash(api, pos, yaw, tiltX, tiltZ, scale = 1.1) {
    ensurePools(api);
    const slot = inkSlashPool.find(s => !s.busy) || inkSlashPool[0];
    slot.busy = true; slot.mat.opacity = 0.95;
    slot.holder.position.set(pos.x + Math.sin(yaw) * 1.4, pos.y + 2.2, pos.z + Math.cos(yaw) * 1.4);
    slot.holder.rotation.set(0, yaw, 0);
    slot.holder.scale.setScalar(scale);
    slot.mesh.rotation.set(Math.PI / 2 + tiltX, tiltZ, 0);
    slot.holder.visible = true;
    activeVFX.push({ type: 'slash', slot, spin: (tiltZ >= 0 ? 1 : -1) * 7.0, age: 0, dur: 0.25 });
  }

  function spawnRubble(api, pos, count = 8) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const rb = rubblePool.find(r => !r.busy);
      if (!rb) break;
      rb.busy = true;
      const a = Math.random() * Math.PI * 2;
      rb.mesh.position.set(pos.x + (Math.random() - 0.5) * 2, 0.8, pos.z + (Math.random() - 0.5) * 2);
      rb.mesh.visible = true;
      activeVFX.push({
        type: 'rubble', slot: rb,
        vx: Math.cos(a) * (8 + Math.random() * 8),
        vy: 5 + Math.random() * 6,
        vz: Math.sin(a) * (8 + Math.random() * 8),
        age: 0, dur: 0.65
      });
    }
  }

  function addGaze(f, amt, api) {
    if (f.custom.panopticon) return;
    f.meter = Math.min(100, f.meter + amt);
    if (f.meter >= 100) {
      f.custom.panopticon = true;
      f.custom.panoTimer = 8.0;
      f.phase2 = true;
      if (f.rig.extraEyes) f.rig.extraEyes.forEach(e => { e.visible = true; });
      api.AudioFX.scream();
      api.spawnRingVFX(f.pos, 0xf8fafc, 0.6, 8.0, 0.45);
      api.addToast('PANOPTICON (8s)! 4 Nhãn Cầu +15% DMG & -15% CD!', '#f8fafc');
      if (f.isLocal) api.sendCustomEvent({ type: 'TR_PANOPTICON' });
    }
  }

  function updateRoofsVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'slash') {
        fx.slot.mesh.rotation.z += fx.spin * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.holder.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'rubble') {
        fx.slot.mesh.position.x += fx.vx * dt;
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.position.z += fx.vz * dt;
        fx.vy -= 18 * dt;
        fx.slot.mesh.rotation.x += dt * 8;
        if (t >= 1 || fx.slot.mesh.position.y < 0) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'eyebeam') {
        eyeBeamObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 2.8, fx.att.pos.z);
        eyeBeamObj.group.rotation.y = fx.yaw;
        const sc = t < 0.2 ? (t / 0.2) : (1 - (t - 0.2) / 0.8);
        eyeBeamObj.rays.forEach(r => r.scale.set(sc, sc, 1));
        if (t >= 1) { eyeBeamObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'panelwalls') {
        if (t < 0.35) {
          // 2 Bức tường chung cư trồi lên từ mặt đất 2 bên mục tiêu
          const rise = t / 0.35;
          panelWallsObj.wallL.position.set(-7.2, -10.5 + rise * 10.5, 0);
          panelWallsObj.wallR.position.set(7.2, -10.5 + rise * 10.5, 0);
        } else if (t < 0.62) {
          // ÉP MẠNH HAI TƯỜNG BÊ TÔNG VÀO NHAU!
          const slam = (t - 0.35) / 0.27;
          panelWallsObj.wallL.position.set(-7.2 + slam * 5.8, 0, 0);
          panelWallsObj.wallR.position.set(7.2 - slam * 5.8, 0, 0);
          if (!fx.crushed && slam >= 0.85) {
            fx.crushed = true;
            api.AudioFX.stomp();
            api.AudioFX.heavyHit();
            spawnRubble(api, fx.center, 12);
            if (!fx.visualOnly && fx.def && fx.center.distanceTo(fx.def.pos) <= 5.5) {
              const mult = fx.att.custom.panopticon ? 1.15 : 1.0;
              api.applyHit(fx.att, fx.def, 82 * mult, { stun: 0.65, kb: 0 }, 'Panel Wall Crush!');
              addGaze(fx.att, 18, api);
            }
          }
        } else {
          // 2 tường sụp xuống lại
          const sink = (t - 0.62) / 0.38;
          panelWallsObj.wallL.position.y = -sink * 11;
          panelWallsObj.wallR.position.y = -sink * 11;
        }
        if (t >= 1) { panelWallsObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'swarm') {
        const rad = Math.sin(t * Math.PI) * 7.8;
        const spinAng = t * Math.PI * 3.5;
        watcherSwarmPool.forEach((w) => {
          const a = w.ang + spinAng;
          w.group.position.set(fx.att.pos.x + Math.cos(a) * rad, fx.att.pos.y + 2.1, fx.att.pos.z + Math.sin(a) * rad);
          w.group.lookAt(api.camera.position);
        });
        if (!fx.outHit && t >= 0.32) {
          fx.outHit = true;
          if (!fx.visualOnly && fx.def && fx.att.pos.distanceTo(fx.def.pos) <= 7.8) {
            const mult = fx.att.custom.panopticon ? 1.15 : 1.0;
            api.applyHit(fx.att, fx.def, 38 * mult, { kb: 4 }, 'Watcher Swarm (Out)');
            addGaze(fx.att, 12, api);
          }
        }
        if (!fx.inHit && t >= 0.78) {
          fx.inHit = true;
          if (!fx.visualOnly && fx.def && fx.att.pos.distanceTo(fx.def.pos) <= 6.5) {
            const mult = fx.att.custom.panopticon ? 1.15 : 1.0;
            api.applyHit(fx.att, fx.def, 42 * mult, { kb: -5, stun: 0.25 }, 'Watcher Swarm (Return)');
            addGaze(fx.att, 13, api);
          }
        }
        if (t >= 1) { watcherSwarmPool.forEach(w => { w.group.visible = false; }); activeVFX.splice(i, 1); }
      } else if (fx.type === 'skyline') {
        if (t < 0.48) {
          // Tòa nhà chung cư rơi từ độ cao 26m xuống mặt đất!
          const drop = (t / 0.48);
          rooftopDropObj.tower.position.y = 26 - Math.pow(drop, 2) * 18.0; // Rơi gia tốc!
          rooftopDropObj.slamRingMat.opacity = 0;
        } else {
          const bt = (t - 0.48) / 0.52;
          if (!fx.impacted) {
            fx.impacted = true;
            rooftopDropObj.tower.position.y = 8.0;
            api.AudioFX.stomp();
            api.AudioFX.shotgun();
            spawnRubble(api, fx.pos, 14);
            if (!fx.visualOnly && fx.def && fx.pos.distanceTo(fx.def.pos) <= 7.2) {
              const dmg = fx.att.custom.panopticon ? 138 : 118;
              api.applyHit(fx.att, fx.def, dmg, {
                stun: 0.75, kb: 12, ignoreBlock: !!fx.att.custom.panopticon
              }, 'SKYLINE COLLAPSE!');
            }
          }
          rooftopDropObj.tower.position.y = 8.0 - bt * 17.5;
          rooftopDropObj.slamRing.scale.setScalar(0.5 + bt * 1.1);
          rooftopDropObj.slamRingMat.opacity = 0.9 * (1 - bt);
        }
        if (t >= 1) { rooftopDropObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #1 & #2 (VEST ĐEN CÓ VE ÁO, VUỐT 4 NGÓN, ĐẦU HÀM DÀI, NHÃN CẦU BAY)
  function buildTheRoofsRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x1b1c21,
      headColor: 0x090a0d,
      torsoW: 1.32, torsoH: 1.72, torsoD: 0.72,
      legW: 0.50, legH: 1.82,
      armW: 0.40, armH: 1.86,
      headSize: 1.18,
      neckHeight: 0.78,
      faceCanvas
    });

    const suitMat = new THREE.MeshStandardMaterial({ color: 0x1c1d22, roughness: 0.85 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.7 });
    const tieMat = new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.8 });

    rig.bodyPivot.traverse((o) => { if (o.isMesh && o.parent === rig.bodyPivot) o.material = suitMat; });
    rig.armLPivot.traverse((o) => { if (o.isMesh) o.material = suitMat; });
    rig.armRPivot.traverse((o) => { if (o.isMesh) o.material = suitMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = suitMat; });
    rig.legRPivot.traverse((o) => { if (o.isMesh) o.material = suitMat; });

    // Ve áo Vest & Áo sơ mi trắng xám + Cà vạt đen (Ảnh #1 & #2!)
    const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.85, 0.08), shirtMat);
    shirt.position.set(0, rig.torsoH - 0.42, 0.35);
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.10), tieMat);
    tie.position.set(0, rig.torsoH - 0.48, 0.37);
    const lapelL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.92, 0.10), new THREE.MeshStandardMaterial({ color: 0x111216 }));
    lapelL.position.set(-0.26, rig.torsoH - 0.44, 0.36); lapelL.rotation.z = -0.22;
    const lapelR = lapelL.clone();
    lapelR.position.x = 0.26; lapelR.rotation.z = 0.22;
    rig.bodyPivot.add(shirt, tie, lapelL, lapelR);

    // KÉO DÀI HỘP ĐẦU THEO CHIỀU DỌC CHO KHỚP HÀM DÀI ẢNH #2!
    rig.headPivot.clear();
    const darkHeadMat = new THREE.MeshStandardMaterial({ color: 0x090a0d, roughness: 0.85 });
    const faceMat = new THREE.MeshBasicMaterial({ map: faceTex });
    const headBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 1.56, 0.92),
      [darkHeadMat, darkHeadMat, darkHeadMat, darkHeadMat, faceMat, darkHeadMat]
    );
    headBox.castShadow = true;
    rig.headPivot.add(headBox);

    // Bàn tay 4 móng vuốt nhọn trắng-xám chuyển đen (Ảnh #1!)
    const clawGreyMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.6 });
    const clawTipMat = new THREE.MeshBasicMaterial({ color: 0x040406 });
    function attachClawedHand(armPivot) {
      const hg = new THREE.Group();
      hg.position.set(0, -rig.armH + 0.05, 0.1);
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.26), clawGreyMat);
      hg.add(palm);
      for (let f = 0; f < 4; f++) {
        const fx = (f - 1.5) * 0.13;
        const baseF = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.09), clawGreyMat);
        baseF.position.set(fx, -0.35, 0.04);
        const tipF = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.35, 4), clawTipMat);
        tipF.rotation.x = Math.PI;
        tipF.position.set(fx, -0.70, 0.08);
        hg.add(baseF, tipF);
      }
      armPivot.add(hg);
    }
    attachClawedHand(rig.armLPivot);
    attachClawedHand(rig.armRPivot);

    // 2 Nhãn Cầu Lơ Lửng mặc định + 2 Nhãn Cầu phụ khi Panopticon
    const eyeOrbs = [];
    for (let i = 0; i < 4; i++) {
      const orb = makeEyeSprite(api, i < 2 ? 1.35 : 1.05);
      if (i >= 2) orb.visible = false;
      rig.root.add(orb);
      eyeOrbs.push(orb);
    }
    rig.eyeOrbs = eyeOrbs;
    rig.extraEyes = [eyeOrbs[2], eyeOrbs[3]];

    return rig;
  }

  // 4. ĐĂNG KÝ THE ROOFS VÀO GAME
  registerCharacter({
    id: 'theroofs',
    name: 'The Roofs',
    role: 'Surveillance Zoner / Skyscraper',
    difficulty: '★★★☆☆ (Trung bình - Ép tường & Mưa tòa nhà)',
    maxHp: 1180,
    speed: 12.6,
    hurtRadius: 1.22,
    m1Range: 5.2,
    m1Damages: [24, 26, 28, 40],
    m1Cooldown: 0.41,
    meterTitle: 'GAZE (100% → Panopticon 4 Nhãn Cầu 8s)',
    lore: 'Thực thể đơn sắc mặc bộ vest đen sẫm đứng sừng sững giữa các tòa chung cư cao tầng. Với chiếc hàm kéo dài bất thường, hốc mắt chứa nhiều tròng mắt chen chúc và các nhãn cầu bay lơ lửng, hắn theo dõi mọi chuyển động trước khi thả cả tòa nhà đè nát con mồi.',
    passives: [
      { name: 'All-Seeing Surveillance → Panopticon (8s)', desc: '2 Nhãn Cầu bay quanh luôn nhìn chằm chằm vào đối thủ. Đạt 100% Gaze kích hoạt Panopticon 8s: gọi thêm 2 Nhãn Cầu (4 con), +15% DMG, -15% CD & M1 Hit 4 bắn tia phụ (+14 DMG)!' },
      { name: 'Brutalist Dominion', desc: 'Khi đứng gần các Tường Bê Tông Chung Cư từ [2] hoặc [4] (trong 6m), giảm 12% sát thương nhận vào.' },
      { name: 'Monochrome Poise', desc: 'Phong thái lơ lửng lạnh lùng giúp giảm 25% lực đẩy lùi.' }
    ],
    m1Desc: 'Monochrome Claws (4 Hit): Vuốt trái → Vuốt phải → Phóng 2 Nhãn Cầu húc chéo → Há to hàm kéo dài & Xé 2 tay (24 → 26 → 28 → 40 DMG).',
    skills: [
      { key: '1', name: 'Ocular Ray', cd: 7.5, desc: 'Mắt 3 tròng & 2 Nhãn Cầu xếp tam giác bắn 3 Tia Nhìn Trắng-Đen hội tụ (16m) gây 72 DMG + Slow 35%!' },
      { key: '2', name: 'Panel Wall Crush', cd: 10, desc: 'Triệu hồi 2 Bức Tường Chung Cư Bê Tông trồi lên 2 bên rồi ÉP SẬP VÀO NHAU nghiền nát địch (82 DMG + Stun 0.65s)!' },
      { key: '3', name: 'Watcher Swarm', cd: 11, desc: 'Phóng 6 Nhãn Cầu Bay Boomerang quét rộng 7.5m (38 DMG đi + 42 DMG giật ngược về kéo địch lại gần)!' },
      { key: '4', name: 'Skyline Collapse', cd: 15, desc: 'Triệu hồi NGUYÊN 1 TÒA CHUNG CƯ CAO TẦNG rơi thẳng từ trên trời xuống đè sập vị trí địch (118 DMG / 138 DMG khi Panopticon) + Stun 0.75s!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildTheRoofsRig,
    slashColor: () => 0xe2e8f0,
    getDmgMult: (att) => att.custom.panopticon ? 1.15 : 1.0,
    getCdMult: (att) => att.custom.panopticon ? 0.85 : 1.0,
    modifyIncomingDmg: (def, rawDmg) => def.custom.nearConcrete ? rawDmg * 0.88 : rawDmg,
    getMeterPercent: (f) => f.custom.panopticon ? Math.round((f.custom.panoTimer / 8) * 100) : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.panopticon ? `PANOPTICON (${f.custom.panoTimer.toFixed(1)}s)` : `${Math.round(f.meter)}% GAZE`,

    getM1HitOpts: (att, step) => ({
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 9.5 : 2.2
    }),
    onM1Hit: (att, def, step, api) => {
      if (step === 4 && att.custom.panopticon) {
        def.hp = Math.max(1, def.hp - 14);
        api.spawnRingVFX(def.pos, 0xf8fafc, 0.4, 3.2, 0.25, 1.8);
      }
      addGaze(att, step === 4 ? 14 : 9, api);
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.35;
      if (step === 1) spawnInkSlash(api, att.pos, att.yaw, -0.25, 0.55, 1.05);
      else if (step === 2) spawnInkSlash(api, att.pos, att.yaw, 0.25, -0.55, 1.05);
      else if (step === 3) spawnInkSlash(api, att.pos, att.yaw, 0, 0.85, 1.15);
      else if (step === 4) spawnRubble(api, att.pos.clone().add(new api.THREE.Vector3(Math.sin(att.yaw) * 2.4, 0, Math.cos(att.yaw) * 2.4)), 6);
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const mult = att.custom.panopticon ? 1.15 : 1.0;

      if (idx === 0) {
        // [1] Ocular Ray
        att.animAction = 'oray';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'oray';
        att.custom.skillTime = 0;
        api.AudioFX.shotgun();
        eyeBeamObj.group.position.set(att.pos.x, att.pos.y + 2.8, att.pos.z);
        eyeBeamObj.group.rotation.y = att.yaw;
        eyeBeamObj.group.visible = true;
        activeVFX.push({ type: 'eyebeam', att, yaw: att.yaw, age: 0, dur: 0.42 });

        if (def && api.isHitInCone(att, def, 16.5, 0.48)) {
          api.applyHit(att, def, 72 * mult, { slow: 2.2, slowFactor: 0.35, kb: 6 }, 'Ocular Ray!');
          addGaze(att, 18, api);
        }
      } else if (idx === 1) {
        // [2] Panel Wall Crush (2 Tường Chung Cư Ép Sập!)
        att.animAction = 'pwall';
        att.animTimer = 0.55;
        att.custom.skillAnim = 'pwall';
        att.custom.skillTime = 0;
        api.AudioFX.heavyHit();
        const center = (def && att.pos.distanceTo(def.pos) <= 14.5)
          ? def.pos.clone() : att.pos.clone().addScaledVector(fwd, 6.5);
        center.y = 0;
        panelWallsObj.group.position.copy(center);
        panelWallsObj.group.rotation.y = att.yaw;
        panelWallsObj.group.visible = true;
        activeVFX.push({ type: 'panelwalls', att, def, center, crushed: false, age: 0, dur: 1.05 });
      } else if (idx === 2) {
        // [3] Watcher Swarm (6 Nhãn Cầu Boomerang)
        att.animAction = 'swarm';
        att.animTimer = 0.65;
        att.custom.skillAnim = 'swarm';
        att.custom.skillTime = 0;
        api.AudioFX.slash();
        watcherSwarmPool.forEach(w => { w.group.visible = true; });
        activeVFX.push({ type: 'swarm', att, def, outHit: false, inHit: false, age: 0, dur: 0.95 });
      } else if (idx === 3) {
        // [4] SKYLINE COLLAPSE (Nguyên Tòa Nhà Chung Cư Rơi Từ Trời Xuống!)
        att.animAction = 'skyline';
        att.animTimer = 0.85;
        att.custom.skillAnim = 'skyline';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        const targetPos = (def && att.pos.distanceTo(def.pos) <= 14.5)
          ? def.pos.clone() : att.pos.clone().addScaledVector(fwd, 7.0);
        targetPos.y = 0;
        rooftopDropObj.group.position.copy(targetPos);
        rooftopDropObj.group.rotation.y = att.yaw;
        rooftopDropObj.tower.position.y = 26;
        rooftopDropObj.group.visible = true;
        activeVFX.push({ type: 'skyline', att, def, pos: targetPos, impacted: false, age: 0, dur: 1.0 });
      }
    },

    onTakeDamage: (def) => {
      def.vel.x *= 0.75;
      def.vel.z *= 0.75;
    },

    onNetEvent: (f, other, payload, api) => {
      if (payload?.type === 'TR_PANOPTICON') {
        f.custom.panopticon = true; f.custom.panoTimer = 8.0; f.phase2 = true;
        if (f.rig.extraEyes) f.rig.extraEyes.forEach(e => { e.visible = true; });
      }
    },

    // ANIMATION CONTROLLER: ĐẶC TRƯNG VEST LƠ LỬNG, NHÃN CẦU XOAY NHÌN, ÉP TƯỜNG & HÀM DÀI
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateRoofsVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 1.82;
      rig.bodyPivot.position.y = baseH;

      // Kiểm tra đứng gần Tòa nhà bê tông [2] hoặc [4] để kích hoạt Passive Brutalist Dominion
      let nearWall = false;
      if (panelWallsObj?.group.visible && f.pos.distanceTo(panelWallsObj.group.position) <= 6.5) nearWall = true;
      if (rooftopDropObj?.group.visible && f.pos.distanceTo(rooftopDropObj.group.position) <= 6.5) nearWall = true;
      f.custom.nearConcrete = nearWall;

      if (f.custom.panopticon) {
        f.custom.panoTimer -= dt;
        f.meter = Math.max(0, (f.custom.panoTimer / 8) * 100);
        if (f.custom.panoTimer <= 0) {
          f.custom.panopticon = false; f.phase2 = false; f.meter = 0;
          if (rig.extraEyes) rig.extraEyes.forEach(e => { e.visible = false; });
          api.addToast('Panopticon kết thúc.', '#cbd5e1');
        }
      }

      // 2-4 Nhãn Cầu Lơ Lửng bay quanh người & nhìn theo góc camera/đối thủ
      rig.eyeOrbs.forEach((orb, idx) => {
        if (!orb.visible) return;
        const baseAng = (idx < 2 ? (idx === 0 ? -1.45 : 1.45) : (idx === 2 ? -2.3 : 2.3)) + Math.sin(timeNow * 1.5 + idx) * 0.25;
        const dist = idx < 2 ? 2.15 : 2.75;
        orb.position.set(
          Math.sin(baseAng) * dist,
          2.1 + Math.sin(timeNow * 3 + idx * 1.4) * 0.35 + (idx >= 2 ? 1.1 : 0),
          Math.cos(baseAng) * 0.65 + 0.5
        );
        orb.lookAt(api.camera.position);
      });

      rig.headPivot.rotation.set(0, 0, Math.sin(timeNow * 2.2) * 0.06);

      if (f.blocking) {
        rig.armLPivot.rotation.set(-1.3, 0, -0.55);
        rig.armRPivot.rotation.set(-1.3, 0, 0.55);
        return;
      }

      // 1) M1: Vuốt trái -> Vuốt phải -> Nhãn cầu húc -> Há hàm dài cào kép!
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const pw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;

        if (s === 1) {
          rig.bodyPivot.rotation.y = 0.6 * pw; rig.armLPivot.rotation.x = -1.6 * pw; rig.armLPivot.rotation.z = -0.6 * pw;
        } else if (s === 2) {
          rig.bodyPivot.rotation.y = -0.6 * pw; rig.armRPivot.rotation.x = -1.6 * pw; rig.armRPivot.rotation.z = 0.6 * pw;
        } else if (s === 3) {
          // Đẩy 2 Nhãn Cầu lao tới húc chéo phía trước!
          rig.eyeOrbs[0].position.set(-0.5 * (1 - pw), 2.3, 2.8 * pw);
          rig.eyeOrbs[1].position.set(0.5 * (1 - pw), 2.3, 2.8 * pw);
          rig.armLPivot.rotation.z = -0.8 * pw; rig.armRPivot.rotation.z = 0.8 * pw;
        } else if (s === 4) {
          rig.headPivot.rotation.x = -0.35 * pw;
          rig.bodyPivot.rotation.x = 0.38 * pw;
          rig.armLPivot.rotation.x = -1.8 * pw; rig.armRPivot.rotation.x = -1.8 * pw;
        }
        return;
      }

      // 2) Skill Animations
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'oray') {
          rig.headPivot.rotation.x = -0.25;
          rig.eyeOrbs[0].position.set(-1.1, 2.8, 1.2);
          rig.eyeOrbs[1].position.set(1.1, 2.8, 1.2);
          return;
        }
        if (f.custom.skillAnim === 'pwall') {
          // Đóng 2 tay ép mạnh vào giữa như đang ép 2 tòa chung cư!
          const clap = Math.min(1, Math.max(0, (st - 0.25) / 0.25));
          rig.armLPivot.rotation.x = -1.45; rig.armRPivot.rotation.x = -1.45;
          rig.armLPivot.rotation.z = -1.1 + clap * 1.4;
          rig.armRPivot.rotation.z = 1.1 - clap * 1.4;
          return;
        }
        if (f.custom.skillAnim === 'swarm') {
          rig.bodyPivot.rotation.y = st * 8;
          rig.armLPivot.rotation.z = -1.1; rig.armRPivot.rotation.z = 1.1;
          return;
        }
        if (f.custom.skillAnim === 'skyline') {
          rig.bodyPivot.position.y = baseH + 1.2;
          rig.armLPivot.rotation.x = -2.6; rig.armRPivot.rotation.x = -2.6;
          rig.headPivot.rotation.x = -0.45;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Idle / Run: Lơ lửng nhẹ đầy uy nghi trong bộ Vest (Ảnh #1!)
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          rig.bodyPivot.rotation.x = 0.22;
          rig.armLPivot.rotation.z = -0.25; rig.armRPivot.rotation.z = 0.25;
        } else {
          rig.bodyPivot.position.y = baseH + Math.sin(timeNow * 2.4) * 0.12;
          rig.armLPivot.rotation.z = -0.35; rig.armRPivot.rotation.z = 0.35;
          rig.armLPivot.rotation.x = -0.25; rig.armRPivot.rotation.x = -0.25;
        }
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 13.5 && bot.cds[3] <= 0 && Math.random() < 0.42) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.5; return true; // Skyline Collapse
      }
      if (dist < 13.5 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.1; return true; // Panel Wall Crush
      }
      if (dist < 7.2 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true; // Watcher Swarm
      }
      if (dist < 15 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Ocular Ray
      }
      return false;
    }
  });
})();