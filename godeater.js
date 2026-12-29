/* ============================================================
   GOD EATER — TUI WIKI & LORE ACCURATE (DEDICATED VOID CUTSCENE, ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và giữ:
   <script src="godeater.js"></script>
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT HÁ MIỆNG ĐEN KHỔNG LỒ (ẢNH MẪU) + MẶT DẠNG FINAL (WIKI)
  function createGodEaterFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#040406';
    ctx.fillRect(0, 0, 512, 512);

    const fg = ctx.createRadialGradient(256, 220, 40, 256, 256, 235);
    fg.addColorStop(0, '#52525b');
    fg.addColorStop(0.75, '#71717a');
    fg.addColorStop(1, '#18181b');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(128, 38);
    ctx.quadraticCurveTo(256, 18, 384, 38);
    ctx.quadraticCurveTo(445, 110, 438, 175);
    ctx.quadraticCurveTo(482, 235, 442, 315);
    ctx.quadraticCurveTo(375, 445, 256, 484);
    ctx.quadraticCurveTo(137, 445, 70, 315);
    ctx.quadraticCurveTo(30, 235, 74, 175);
    ctx.quadraticCurveTo(67, 110, 128, 38);
    ctx.closePath();
    ctx.fill();

    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.45)' : 'rgba(220,220,230,0.22)';
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 4, 4);
    }

    // Miệng đen khổng lồ nuốt trọn 3/4 khuôn mặt
    ctx.fillStyle = '#060608';
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(100, 165);
    ctx.quadraticCurveTo(256, 110, 412, 165);
    ctx.quadraticCurveTo(442, 325, 256, 456);
    ctx.quadraticCurveTo(70, 325, 100, 165);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Hai hốc mắt đen sâu nối thẳng vào khoang miệng
    ctx.fillStyle = '#050507';
    ctx.beginPath();
    ctx.ellipse(184, 106, 48, 42, -0.15, 0, Math.PI * 2);
    ctx.ellipse(328, 106, 48, 42, 0.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#d4d4d8';
    ctx.beginPath();
    ctx.ellipse(256, 146, 52, 26, 0, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(230, 132); ctx.quadraticCurveTo(256, 118, 282, 132);
    ctx.moveTo(238, 152); ctx.quadraticCurveTo(256, 165, 274, 152);
    ctx.stroke();

    for (let i = 0; i < 600; i++) {
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fillRect(110 + Math.random() * 290, 155 + Math.random() * 280, 3, 3);
    }

    return c;
  }

  function createFinalFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#08080b';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#27272e';
    ctx.beginPath(); ctx.ellipse(256, 256, 212, 205, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#030304';
    ctx.beginPath();
    ctx.moveTo(86, 220); ctx.quadraticCurveTo(256, 290, 426, 220);
    ctx.quadraticCurveTo(395, 455, 256, 462); ctx.quadraticCurveTo(117, 455, 86, 220);
    ctx.fill();

    ctx.fillStyle = '#f4f4f5';
    for (let i = 0; i < 7; i++) {
      const tx = 132 + i * 41;
      ctx.beginPath(); ctx.moveTo(tx - 14, 248); ctx.lineTo(tx, 320); ctx.lineTo(tx + 14, 248); ctx.fill();
      ctx.beginPath(); ctx.moveTo(tx - 14, 412); ctx.lineTo(tx, 342); ctx.lineTo(tx + 14, 412); ctx.fill();
    }

    // Mắt trái tối, mắt phải phát sáng trắng-hồng (Wiki God Eater:FINAL)
    ctx.fillStyle = '#040406';
    ctx.beginPath(); ctx.ellipse(178, 165, 42, 28, -0.1, 0, Math.PI * 2); ctx.fill();
    const eg = ctx.createRadialGradient(334, 165, 4, 334, 165, 58);
    eg.addColorStop(0, 'rgba(255, 255, 255, 1)');
    eg.addColorStop(0.4, 'rgba(244, 114, 182, 0.75)');
    eg.addColorStop(1, 'rgba(244, 114, 182, 0)');
    ctx.fillStyle = eg;
    ctx.beginPath(); ctx.arc(334, 165, 58, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(334, 165, 16, 0, Math.PI * 2); ctx.fill();

    return c;
  }

  function createLiquidVoidTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#050507';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? '#16161c' : '#0b0b10';
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.ellipse(Math.random() * 256, Math.random() * 256, 12 + Math.random() * 28, 6 + Math.random() * 18, Math.random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    return new THREE.CanvasTexture(c);
  }

  const faceCanvas = createGodEaterFaceCanvas();
  const finalFaceCanvas = createFinalFaceCanvas();
  const faceTexNormal = new THREE.CanvasTexture(faceCanvas);
  const faceTexFinal = new THREE.CanvasTexture(finalFaceCanvas);
  const liquidTex = createLiquidVoidTex();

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
          if (d[p] < 35 && d[p + 1] < 35 && d[p + 2] < 35) continue;
          d[p] = 4; d[p + 1] = 4; d[p + 2] = 6;
          const x = idx % 512, y = (idx / 512) | 0;
          if (x > 0) stack.push(idx - 1); if (x < 511) stack.push(idx + 1);
          if (y > 0) stack.push(idx - 512); if (y < 511) stack.push(idx + 512);
        }
        tctx.putImageData(im, 0, 0);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTexNormal.needsUpdate = true;
        const port = document.querySelector('#card-godeater img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'godeater_face.png';
  })();

  // 2. OBJECT POOLS + KHU VỰC CUTSCENE RIÊNG CỦA GOD EATER (SIÊU NHẸ, ZERO POINTLIGHT)
  let poolReady = false;
  const slashPool = [];
  const shardPool = [];
  const activeVFX = [];
  let godSlayerObj = null;
  let vacuumObj = null;
  let devourJawsObj = null;
  let geRealm = null; // Khu vực Cutscene riêng tại (220, 280, 0)
  let lastVfxTime = -1;

  function createVoidSlashTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(24, 24, 27, 0.92)';
    ctx.beginPath(); ctx.arc(64, 64, 60, -Math.PI * 0.72, Math.PI * 0.16);
    ctx.arc(64, 64, 34, Math.PI * 0.16, -Math.PI * 0.72, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(244, 114, 182, 0.85)';
    ctx.beginPath(); ctx.arc(62, 62, 57, -Math.PI * 0.65, Math.PI * 0.12);
    ctx.arc(62, 62, 49, Math.PI * 0.12, -Math.PI * 0.65, true); ctx.closePath(); ctx.fill();
    return new THREE.CanvasTexture(c);
  }
  const voidSlashTex = createVoidSlashTex();

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 6 Vệt chém Void/Pink-White
    const sGeo = new THREE.PlaneGeometry(5.0, 5.0);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: voidSlashTex, color: 0xffffff, transparent: true, opacity: 0,
        side: THREE.DoubleSide, depthWrite: false
      });
      const m = new THREE.Mesh(sGeo, mat);
      const holder = new THREE.Group();
      holder.add(m); holder.visible = false;
      api.scene.add(holder);
      slashPool.push({ holder, mesh: m, mat, busy: false });
    }

    // B) Pool 16 Gai Void Đen-Hồng
    const spGeo = new THREE.OctahedronGeometry(0.18, 0);
    spGeo.scale(0.6, 0.6, 3.2);
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x09090b : 0xf472b6, transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(spGeo, mat);
      m.visible = false;
      api.scene.add(m);
      shardPool.push({ mesh: m, mat, busy: false });
    }

    // C) [1] God Slayer: Đại Kiếm Đen-Trắng (7m)
    const gsGroup = new THREE.Group();
    const bladePivot = new THREE.Group();
    const blackBladeMat = new THREE.MeshBasicMaterial({ color: 0x050507 });
    const whiteEdgeMat = new THREE.MeshBasicMaterial({ color: 0xf472b6 });
    const gsBlade = new THREE.Mesh(new THREE.BoxGeometry(0.28, 7.2, 1.35), blackBladeMat);
    gsBlade.position.y = 3.8;
    const gsEdge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 7.3, 0.25), whiteEdgeMat);
    gsEdge.position.set(0, 3.8, 0.72);
    const gsGuard = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 2.4), whiteEdgeMat);
    gsGuard.position.y = 0.4;
    bladePivot.add(gsBlade, gsEdge, gsGuard);
    gsGroup.add(bladePivot);
    gsGroup.visible = false;
    api.scene.add(gsGroup);
    godSlayerObj = { group: gsGroup, pivot: bladePivot };

    // D) [3] Vacuum: Vòng Xoáy Hư Không Bát Giác
    const vGroup = new THREE.Group();
    const vMat1 = new THREE.MeshBasicMaterial({ color: 0x09090b, side: THREE.DoubleSide, transparent: true, opacity: 0.85, wireframe: true });
    const vMat2 = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.75, wireframe: true });
    const vRing1 = new THREE.Mesh(new THREE.RingGeometry(2.0, 12.5, 8), vMat1);
    vRing1.rotation.x = -Math.PI / 2; vRing1.position.y = 0.14;
    const vRing2 = new THREE.Mesh(new THREE.RingGeometry(1.0, 8.5, 8), vMat2);
    vRing2.rotation.x = -Math.PI / 2; vRing2.position.y = 0.18;
    vGroup.add(vRing1, vRing2);
    vGroup.visible = false;
    api.scene.add(vGroup);
    vacuumObj = { group: vGroup, r1: vRing1, r2: vRing2, m1: vMat1, m2: vMat2 };

    // E) [4] Devour: 2 Vòng Hàm Răng Nanh Khổng Lồ
    const dGroup = new THREE.Group();
    const fangMat = new THREE.MeshBasicMaterial({ color: 0xf4f4f5 });
    const ringBlackMat = new THREE.MeshBasicMaterial({ color: 0x050507, side: THREE.DoubleSide, transparent: true, opacity: 0.88 });
    const upperRing = new THREE.Group();
    const lowerRing = new THREE.Group();
    const uRim = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 0.5, 12, 1, true), ringBlackMat);
    const lRim = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 0.5, 12, 1, true), ringBlackMat);
    upperRing.add(uRim); lowerRing.add(lRim);
    const fangGeo = new THREE.ConeGeometry(0.45, 1.8, 4);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const uf = new THREE.Mesh(fangGeo, fangMat);
      uf.rotation.x = Math.PI; uf.position.set(Math.cos(a) * 5.4, -1.0, Math.sin(a) * 5.4);
      upperRing.add(uf);
      const lf = new THREE.Mesh(fangGeo, fangMat);
      lf.position.set(Math.cos(a) * 5.4, 1.0, Math.sin(a) * 5.4);
      lowerRing.add(lf);
    }
    dGroup.add(upperRing, lowerRing);
    dGroup.visible = false;
    api.scene.add(dGroup);
    devourJawsObj = { group: dGroup, upper: upperRing, lower: lowerRing };

    // F) KHU VỰC CUTSCENE RIÊNG CỦA GOD EATER (HƯ KHÔNG TẾ ĐÀN DEICIDE — KHÔNG DÙNG PHÒNG KÍNH HAPPINESS!)
    // Tọa độ riêng (220, 280, 0), dùng 100% MeshBasicMaterial chia sẻ geometry -> SIÊU NHẸ, ZERO LAG!
    const realmOrigin = new THREE.Vector3(220, 280, 0);
    const rg = new THREE.Group();
    rg.position.copy(realmOrigin);
    rg.userData._tuiPermanent = true; // Không bị Watchdog ẩn giữa cutscene!

    // Mặt nền Tế Đàn Đá Lỏng Đen Kịt & Vòng Ấn Hồng-Trắng (1 draw call)
    const daisMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(13.5, 14.5, 0.6, 12),
      new THREE.MeshBasicMaterial({ color: 0x08080c })
    );
    daisMesh.position.y = -0.3;
    const sealRing = new THREE.Mesh(
      new THREE.RingGeometry(4.2, 4.65, 12),
      new THREE.MeshBasicMaterial({ color: 0xf472b6, side: THREE.DoubleSide })
    );
    sealRing.rotation.x = -Math.PI / 2; sealRing.position.y = 0.04;
    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(11.8, 12.2, 12),
      new THREE.MeshBasicMaterial({ color: 0x3f3f46, side: THREE.DoubleSide })
    );
    outerRing.rotation.x = -Math.PI / 2; outerRing.position.y = 0.04;
    rg.add(daisMesh, sealRing, outerRing);

    // 8 Khối Gai Hắc Diện Thạch khổng lồ nghiêng vây quanh tế đàn (Dùng chung 1 Geometry & 2 Material!)
    const monoGeo = new THREE.ConeGeometry(1.1, 9.5, 4);
    const monoMat = new THREE.MeshBasicMaterial({ color: 0x0b0b11 });
    const monoWireMat = new THREE.MeshBasicMaterial({ color: 0x52525b, wireframe: true });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      const mx = Math.cos(a) * 10.5, mz = Math.sin(a) * 10.5;
      const m = new THREE.Mesh(monoGeo, monoMat);
      m.position.set(mx, 3.8, mz);
      m.lookAt(0, 1.5, 0);
      m.rotateX(Math.PI / 2.2);
      const mw = new THREE.Mesh(monoGeo, monoWireMat);
      mw.position.copy(m.position); mw.rotation.copy(m.rotation);
      rg.add(m, mw);
    }

    // Bệ thờ VOID Cup bị nứt (nguồn gốc của God Eater trên Wiki!)
    const altar = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 1.3, 1.4),
      new THREE.MeshBasicMaterial({ color: 0x18181f })
    );
    altar.position.set(0, 0.65, 2.5);
    const voidCup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.20, 0.55, 8),
      new THREE.MeshBasicMaterial({ color: 0x020203 })
    );
    voidCup.position.set(0, 1.58, 2.5);
    const cupRim = new THREE.Mesh(
      new THREE.RingGeometry(0.24, 0.34, 8),
      new THREE.MeshBasicMaterial({ color: 0xf472b6, side: THREE.DoubleSide })
    );
    cupRim.rotation.x = -Math.PI / 2; cupRim.position.set(0, 1.86, 2.5);
    rg.add(altar, voidCup, cupRim);

    // Ngôi Sao Tinh Hoa Thần Linh (Painful Star / God Essence - Không dùng cầu!)
    const essence = new THREE.Group();
    const eOuter = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.85, 0),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, wireframe: true })
    );
    const eInner = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshBasicMaterial({ color: 0xf43f5e })
    );
    essence.add(eOuter, eInner);
    rg.add(essence);

    // Vòng Hào Quang Bùng Nổ lúc chuyển sang FINAL
    const burstRingMat = new THREE.MeshBasicMaterial({ color: 0xf472b6, side: THREE.DoubleSide, transparent: true, opacity: 0 });
    const burstRing = new THREE.Mesh(new THREE.RingGeometry(0.8, 2.2, 16), burstRingMat);
    burstRing.rotation.x = -Math.PI / 2; burstRing.position.y = 0.2;
    rg.add(burstRing);

    // Pre-build Actor Rig ngay trong khu vực cutscene (0 giật lag khi kích hoạt!)
    const actorRig = buildGodEaterRig(api);
    rg.add(actorRig.root);

    rg.visible = false;
    api.scene.add(rg);
    geRealm = {
      group: rg, origin: realmOrigin, actor: actorRig,
      essence, sealRing, voidCup, cupRim, altar, burstRing, burstRingMat
    };
  }

  function spawnVoidSlash(api, pos, yaw, tiltX, tiltZ, color = 0xffffff, scale = 1.0) {
    ensurePools(api);
    const slot = slashPool.find(s => !s.busy) || slashPool[0];
    slot.busy = true;
    slot.mat.color.setHex(color);
    slot.mat.opacity = 0.95;
    slot.holder.position.set(pos.x + Math.sin(yaw) * 1.2, pos.y + 1.9, pos.z + Math.cos(yaw) * 1.2);
    slot.holder.rotation.set(0, yaw, 0);
    slot.holder.scale.setScalar(scale);
    slot.mesh.rotation.set(Math.PI / 2 + tiltX, tiltZ, 0);
    slot.holder.visible = true;
    activeVFX.push({ type: 'slash', slot, spin: (tiltZ >= 0 ? 1 : -1) * 7.2, age: 0, dur: 0.25 });
  }

  function spawnVoidShards(api, pos, count = 8) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const sp = shardPool.find(s => !s.busy);
      if (!sp) break;
      sp.busy = true; sp.mat.opacity = 0.95;
      const a = Math.random() * Math.PI * 2;
      sp.mesh.position.set(pos.x, pos.y + 1.6, pos.z);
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

  // 3. CUTSCENE 3D TẠI KHU VỰC HƯ KHÔNG RIÊNG CỦA GOD EATER (ZERO-LAG)
  function triggerFinalCutscene(f, api) {
    if (f.phase2Triggered) return;
    f.phase2Triggered = true;
    f.phase2 = true;

    f.maxHp += 110;
    f.hp = Math.min(f.maxHp, f.hp + 110);
    if (f.rig.backSpikes) f.rig.backSpikes.visible = true;
    if (f.rig.torsoCore) f.rig.torsoCore.visible = true;
    if (f.rig.leftBlade) f.rig.leftBlade.visible = true;
    if (f.rig.godAxe) f.rig.godAxe.visible = true;
    if (f.rig.headMesh && Array.isArray(f.rig.headMesh.material)) {
      f.rig.headMesh.material[4].map = faceTexFinal;
      f.rig.headMesh.material[4].needsUpdate = true;
    }

    if (f.isLocal) api.sendCustomEvent({ type: 'GE_FINAL' });

    ensurePools(api);
    const THREE = api.THREE;
    const r = geRealm;
    const o = r.origin;
    const actor = r.actor;
    let evolved = false;

    api.startCutscene(
      4.6,
      () => {
        api.AudioFX.cutscene();
        r.group.visible = true;

        // Reset actor về dạng thường ban đầu
        actor.root.position.set(0, 0, -1.2);
        actor.root.rotation.set(0, 0, 0);
        actor.bodyPivot.rotation.set(0, 0, 0);
        actor.headPivot.rotation.set(0, 0, 0);
        actor.armLPivot.rotation.set(0, 0, 0);
        actor.armRPivot.rotation.set(0, 0, 0);
        actor.backSpikes.visible = false;
        actor.torsoCore.visible = false;
        actor.leftBlade.visible = false;
        actor.godAxe.visible = false;
        if (actor.headMesh && Array.isArray(actor.headMesh.material)) {
          actor.headMesh.material[4].map = faceTexNormal;
          actor.headMesh.material[4].needsUpdate = true;
        }

        r.essence.visible = true;
        r.essence.position.set(0, 2.7, 2.5);
        r.essence.scale.setScalar(1);
        r.burstRingMat.opacity = 0;
        r.burstRing.scale.setScalar(1);
      },
      (t, dt, subEl) => {
        r.sealRing.rotation.z += dt * 1.4;
        r.essence.rotation.x += dt * 4;
        r.essence.rotation.y += dt * 6;

        if (t < 1.65) {
          // Cảnh 1: Đứng trong Tế Đàn Hư Không trước bệ thờ VOID Cup & Tinh Hoa Thần Linh
          subEl.textContent = '"Từ VOID Cup sinh ra... Ta sẽ nuốt chửng mọi vị Thần."';
          actor.armLPivot.rotation.x = -0.7;
          actor.armRPivot.rotation.x = -0.7;
          actor.headPivot.rotation.x = 0.08;
          api.camera.position.set(o.x - 3.0 + t * 0.8, o.y + 3.0, o.z + 7.2 - t * 0.8);
          api.camera.lookAt(o.x, o.y + 2.2, o.z + 0.8);
        } else if (t < 2.95) {
          // Cảnh 2: Há miệng khổng lồ hút Tinh Hoa Thần Linh từ bệ VOID Cup vào thẳng miệng!
          const p = (t - 1.65) / 1.3;
          subEl.textContent = 'GOD EATER HẤP THỤ TINH HOA THẦN LINH!';
          r.essence.position.lerpVectors(new THREE.Vector3(0, 2.7, 2.5), new THREE.Vector3(0, 3.05, -0.7), p);
          r.essence.scale.setScalar(Math.max(0.15, 1 - p * 0.85));
          actor.headPivot.rotation.x = -0.58;
          actor.bodyPivot.rotation.x = -0.22;
          actor.armLPivot.rotation.z = -0.55;
          actor.armRPivot.rotation.z = 0.55;
          api.camera.position.set(o.x + 2.4, o.y + 2.7, o.z + 4.8);
          api.camera.lookAt(o.x, o.y + 2.5, o.z);
        } else {
          // Cảnh 3: Bùng nổ thức tỉnh GOD EATER: FINAL!
          if (!evolved) {
            evolved = true;
            r.essence.visible = false;
            api.AudioFX.scream();
            api.AudioFX.stomp();
            actor.backSpikes.visible = true;
            actor.torsoCore.visible = true;
            actor.leftBlade.visible = true;
            actor.godAxe.visible = true;
            if (actor.headMesh && Array.isArray(actor.headMesh.material)) {
              actor.headMesh.material[4].map = faceTexFinal;
              actor.headMesh.material[4].needsUpdate = true;
            }
          }
          const p = (t - 2.95) / 1.65;
          subEl.textContent = 'GOD EATER: FINAL AWAKENED! (+110 HP, +15% DMG, -15% CD, Song Vũ Khí!)';
          r.burstRing.scale.setScalar(1 + p * 6.5);
          r.burstRingMat.opacity = 0.9 * (1 - p);
          actor.torsoCore.rotation.y += dt * 5;
          actor.bodyPivot.rotation.x = 0.18;
          actor.armLPivot.rotation.z = -0.75;
          actor.armRPivot.rotation.z = 0.75;
          actor.headPivot.rotation.x = 0;
          actor.headPivot.rotation.z = Math.sin(t * 18) * 0.07;
          api.camera.position.set(o.x + 0.6, o.y + 2.7, o.z + 4.4 + p * 1.1);
          api.camera.lookAt(o.x, o.y + 2.4, o.z - 0.6);
        }
      },
      () => {
        r.group.visible = false;
        api.addToast('GOD EATER: FINAL ĐÃ THỨC TỈNH!', '#f472b6');
      }
    );
  }

  function updateGEVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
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
      } else if (fx.type === 'godslayer') {
        const swing = Math.min(1, t * 2.2);
        godSlayerObj.pivot.rotation.x = -1.3 + swing * 2.85;
        if (!fx.struck && swing >= 0.72) {
          fx.struck = true;
          api.AudioFX.stomp();
          const hitCenter = fx.pos.clone().add(new api.THREE.Vector3(Math.sin(fx.yaw) * 3.8, 0, Math.cos(fx.yaw) * 3.8));
          api.spawnRingVFX(hitCenter, 0xf472b6, 0.5, 5.8, 0.35);
          spawnVoidShards(api, hitCenter, 10);
          if (!fx.visualOnly && fx.def && api.isHitInCone(fx.att, fx.def, 7.2, 0.2)) {
            const deicide = isGodEnemy(fx.def) ? 1.12 : 1.0;
            const p2 = fx.att.phase2 ? 1.15 : 1.0;
            api.applyHit(fx.att, fx.def, 78 * deicide * p2, { kb: 8.5, stun: 0.35 }, 'God Slayer!');
            feedDivinity(fx.att, 16, api);
          }
        }
        if (t >= 1) { godSlayerObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'vacuum') {
        vacuumObj.group.position.set(fx.att.pos.x, 0, fx.att.pos.z);
        vacuumObj.r1.rotation.z += dt * 7;
        vacuumObj.r2.rotation.z -= dt * 10;
        vacuumObj.r1.scale.setScalar(1.0 - (t * 0.45));
        vacuumObj.m1.opacity = 0.85 * (1 - t * 0.4);
        vacuumObj.m2.opacity = 0.75 * (1 - t * 0.4);

        if (!fx.visualOnly && fx.def && fx.def.hp > 0) {
          const toGE = fx.att.pos.clone().sub(fx.def.pos);
          toGE.y = 0;
          const d = toGE.length();
          if (d <= 14.2 && d > 2.4) {
            toGE.normalize();
            fx.def.pos.x += toGE.x * 16.5 * dt;
            fx.def.pos.z += toGE.z * 16.5 * dt;
          }
          if (!fx.dmgDone && t > 0.5 && d <= 14.2) {
            fx.dmgDone = true;
            const deicide = isGodEnemy(fx.def) ? 1.12 : 1.0;
            api.applyHit(fx.att, fx.def, 45 * deicide, { slow: 2.0, slowFactor: 0.35, kb: 0 }, 'Vacuum Pull!');
            if (fx.att.isLocal) api.sendCustomEvent({ type: 'GE_PULL', pos: fx.def.pos.toArray() });
          }
        }
        if (t >= 1) { vacuumObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'devour') {
        devourJawsObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 1.8, fx.att.pos.z);
        const snap = Math.sin(Math.min(1, t * 1.4) * Math.PI);
        devourJawsObj.upper.position.y = 2.6 - snap * 2.2;
        devourJawsObj.lower.position.y = -0.8 + snap * 1.8;
        devourJawsObj.group.rotation.y += dt * 4;
        if (t >= 1) { devourJawsObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  function isGodEnemy(def) {
    return def && def.cfg && /god/i.test(def.cfg.name);
  }

  function feedDivinity(f, amount, api) {
    if (f.phase2Triggered) return;
    f.meter = Math.min(100, f.meter + amount);
    if (f.meter >= 100) {
      triggerFinalCutscene(f, api);
    }
  }

  // 4. BUILD MODEL 3D CHUẨN ẢNH MẪU + DẠNG FINAL (WIKI)
  function buildGodEaterRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x050507,
      headColor: 0x060608,
      torsoW: 1.32, torsoH: 1.42, torsoD: 0.72,
      legW: 0.58, legH: 1.38,
      armW: 0.52, armH: 1.36,
      headSize: 1.12,
      neckHeight: 0.52,
      faceCanvas
    });

    const liqMat = new THREE.MeshStandardMaterial({ map: liquidTex, roughness: 0.55, metalness: 0.25 });
    rig.bodyPivot.traverse((o) => { if (o.isMesh && o.parent === rig.bodyPivot) o.material = liqMat; });
    rig.armLPivot.traverse((o) => { if (o.isMesh) o.material = liqMat; });
    rig.armRPivot.traverse((o) => { if (o.isMesh) o.material = liqMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = liqMat; });
    rig.legRPivot.traverse((o) => { if (o.isMesh) o.material = liqMat; });

    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) {
        rig.headMesh = o;
        o.material[4].map = faceTexNormal;
        o.material[4].needsUpdate = true;
      }
    });

    const godAxe = new THREE.Group();
    const axePoleMat = new THREE.MeshStandardMaterial({ color: 0x09090b });
    const axeBladeMat = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.8, roughness: 0.2 });
    const axeEdgeMat = new THREE.MeshBasicMaterial({ color: 0xe4e4e7 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 3.2, 8), axePoleMat);
    pole.position.y = 1.3;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.15, 0.88), axeBladeMat);
    head.position.set(0, 2.5, 0.42);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.2, 0.16), axeEdgeMat);
    edge.position.set(0, 2.5, 0.88);
    godAxe.add(pole, head, edge);
    godAxe.position.set(0, -rig.armH + 0.15, 0.25);
    godAxe.rotation.x = Math.PI / 2;
    godAxe.visible = false;
    rig.armLPivot.add(godAxe);

    const leftBlade = new THREE.Group();
    const lCore = new THREE.Mesh(new THREE.BoxGeometry(0.10, 2.5, 0.26), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    lCore.position.set(0, 1.25, 0);
    const lAura = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.6, 0.42), new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.65 }));
    lAura.position.set(0, 1.25, 0);
    leftBlade.add(lCore, lAura);
    leftBlade.position.set(0, -rig.armH + 0.1, 0.35);
    leftBlade.rotation.x = Math.PI / 2;
    leftBlade.visible = false;
    rig.armRPivot.add(leftBlade);

    const torsoCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshBasicMaterial({ color: 0xf472b6 })
    );
    torsoCore.position.set(0, rig.torsoH * 0.62, 0.38);
    torsoCore.visible = false;
    rig.bodyPivot.add(torsoCore);

    const backSpikes = new THREE.Group();
    const spMat = new THREE.MeshBasicMaterial({ color: 0x050507 });
    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const row = Math.floor(i / 2);
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.75, 4), spMat);
      sp.position.set(side * (0.45 + row * 0.12), rig.torsoH * (0.35 + row * 0.28), -0.55);
      sp.rotation.x = -Math.PI * 0.35;
      sp.rotation.z = -side * 0.45;
      backSpikes.add(sp);
    }
    backSpikes.visible = false;
    rig.bodyPivot.add(backSpikes);

    rig.godAxe = godAxe;
    rig.leftBlade = leftBlade;
    rig.torsoCore = torsoCore;
    rig.backSpikes = backSpikes;
    return rig;
  }

  // 5. ĐĂNG KÝ GOD EATER VÀO GAME
  registerCharacter({
    id: 'godeater',
    name: 'God Eater',
    role: 'Deicide Predator / FINAL Cutscene',
    difficulty: '★★★☆☆ (Trung bình - Hút địch & Kết liễu Devour)',
    maxHp: 1200,
    speed: 12.5,
    hurtRadius: 1.14,
    m1Range: 5.0,
    m1Damages: [25, 27, 29, 41],
    m1Cooldown: 0.43,
    meterTitle: 'DIVINITY FEAST (100% → Cutscene FINAL)',
    lore: 'Ra đời từ VOID Cup trong Dark Chest, God Eater mang thân thể chất lỏng đen kịt và khuôn mặt méo mó với chiếc miệng khổng lồ nối liền hai hốc mắt khóc thẳm. Hắn săn lùng và nuốt chửng mọi thực thể mang danh "Thần", tiến hóa thành God Eater: FINAL.',
    passives: [
      { name: 'Deicide (Khắc Tinh Thần Linh - Wiki)', desc: 'Gây thêm +12% sát thương lên mọi Trollge có chữ "God" trong tên (Solar God, Error God, God Eater).' },
      { name: 'Divinity Feast → Cutscene FINAL (Wiki)', desc: 'Đánh trúng M1 (+7%) & Skill (+16–24%) tích thanh Divinity Feast. Đạt 100% kích hoạt Cutscene 3D tại Tế Đàn Hư Không biến hình God Eater: FINAL (+110 HP, +15% DMG, -15% CD, Song Vũ Khí!).' },
      { name: 'Predator Instinct', desc: 'Chiêu [2] Rend gây sát thương tăng mạnh theo lượng HP đã mất của đối thủ; [4] Devour hồi thêm máu lớn khi cắn địch thấp máu.' }
    ],
    m1Desc: 'God Axe / Dual Final (4 Hit): Vung rìu thần đen (25 → 27 → 29 → 41 DMG). Ở dạng FINAL dùng cả Rìu & Kiếm Trắng-Hồng!',
    skills: [
      { key: '1', name: 'God Slayer', cd: 7.5, desc: 'Triệu hồi Đại Kiếm Đen-Trắng Khổng Lồ (7m) giáng sầm xuống trước mặt gây 78 DMG & đẩy lùi (Wiki).' },
      { key: '2', name: 'Rend', cd: 9, desc: 'Chém kết liễu theo máu đã mất của địch (48 → 103 DMG) + tăng 25% tốc chạy trong 3s (Wiki).' },
      { key: '3', name: 'Vacuum', cd: 11, desc: 'Mở vòng xoáy hư không 14m liên tục hút kéo kẻ địch lại sát bên mình trong 0.9s + gây 45 DMG & Slow 35% (Wiki).' },
      { key: '4', name: 'Devour', cd: 14, desc: 'Ngoạm 2 vòng Hàm Răng Khổng Lồ quanh người: gây 88 DMG & hồi +90 HP. Nếu địch ≤ 30% HP: gây 123 DMG + hồi +150 HP & +80 Max HP (Wiki)!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildGodEaterRig,
    slashColor: (att) => att.phase2 ? 0xf472b6 : 0xffffff,
    getDmgMult: (att) => att.phase2 ? 1.15 : 1.0,
    getCdMult: (att) => att.phase2 ? 0.85 : 1.0,
    getMeterPercent: (f) => f.phase2Triggered ? 100 : Math.round(f.meter),
    getMeterLabel: (f) => f.phase2Triggered ? 'GOD EATER: FINAL' : `${Math.round(f.meter)}% DIVINITY`,

    getM1HitOpts: (att, step) => ({
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 9.5 : 2.2
    }),
    onM1Hit: (att, def, step, api) => {
      if (isGodEnemy(def)) {
        const bonus = Math.round(att.cfg.m1Damages[step - 1] * 0.12);
        def.hp = Math.max(1, def.hp - bonus);
      }
      feedDivinity(att, step === 4 ? 10 : 7, api);
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.36;
      att.rig.godAxe.visible = true;
      clearTimeout(att.custom.axeT);
      att.custom.axeT = setTimeout(() => {
        if (!att.phase2 && att.rig.godAxe) att.rig.godAxe.visible = false;
      }, 450);

      const col = att.phase2 ? 0xf472b6 : 0xffffff;
      if (step === 1) spawnVoidSlash(api, att.pos, att.yaw, 0.1, 0.4, col, 1.05);
      else if (step === 2) spawnVoidSlash(api, att.pos, att.yaw, -0.15, -0.45, att.phase2 ? 0xffffff : 0x71717a, 1.05);
      else if (step === 3) spawnVoidSlash(api, att.pos, att.yaw, -0.5, 0.6, col, 1.18);
      else if (step === 4) {
        setTimeout(() => {
          if (att.hp <= 0) return;
          api.AudioFX.heavyHit();
          spawnVoidShards(api, att.pos, 8);
        }, 140);
      }
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const mult = (att.phase2 ? 1.15 : 1.0) * (isGodEnemy(def) ? 1.12 : 1.0);

      if (idx === 0) {
        att.animAction = 'gslayer';
        att.animTimer = 0.48;
        att.custom.skillAnim = 'gslayer';
        att.custom.skillTime = 0;
        api.AudioFX.slash();
        godSlayerObj.group.position.set(att.pos.x, att.pos.y + 1.5, att.pos.z);
        godSlayerObj.group.rotation.y = att.yaw;
        godSlayerObj.pivot.rotation.x = -1.3;
        godSlayerObj.group.visible = true;
        activeVFX.push({ type: 'godslayer', att, def, pos: att.pos.clone(), yaw: att.yaw, struck: false, age: 0, dur: 0.45 });
        if (att.isLocal) api.sendCustomEvent({ type: 'GE_SLAYER', pos: att.pos.toArray(), yaw: att.yaw });
      } else if (idx === 1) {
        att.animAction = 'rend';
        att.animTimer = 0.40;
        att.custom.skillAnim = 'rend';
        att.custom.skillTime = 0;
        att.vel.x = fwd.x * 24; att.vel.z = fwd.z * 24;
        att.speedBuffTimer = 3.0;
        api.AudioFX.slash();
        spawnVoidSlash(api, att.pos, att.yaw, 0.35, 0.7, 0xf472b6, 1.25);
        spawnVoidSlash(api, att.pos, att.yaw, -0.35, -0.7, 0xffffff, 1.25);
        if (def && api.isHitInCone(att, def, 6.2, -0.1)) {
          const missingPct = 1 - (def.hp / def.maxHp);
          const dmg = (48 + missingPct * 55) * mult;
          api.applyHit(att, def, dmg, { kb: 4, stun: 0.25 }, `Rend (+${Math.round(missingPct * 55)} Execute!)`);
          spawnVoidShards(api, def.pos, 9);
          feedDivinity(att, 16, api);
        }
      } else if (idx === 2) {
        att.animAction = 'vacuum';
        att.animTimer = 0.85;
        att.custom.skillAnim = 'vacuum';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        vacuumObj.group.position.set(att.pos.x, 0, att.pos.z);
        vacuumObj.group.visible = true;
        activeVFX.push({ type: 'vacuum', att, def, dmgDone: false, age: 0, dur: 0.90 });
        if (att.isLocal) api.sendCustomEvent({ type: 'GE_VACUUM' });
      } else if (idx === 3) {
        att.animAction = 'devour';
        att.animTimer = 0.55;
        att.custom.skillAnim = 'devour';
        att.custom.skillTime = 0;
        api.AudioFX.heavyHit();
        api.AudioFX.stomp();
        devourJawsObj.group.position.set(att.pos.x, att.pos.y + 1.8, att.pos.z);
        devourJawsObj.group.visible = true;
        activeVFX.push({ type: 'devour', att, age: 0, dur: 0.52 });

        if (def && att.pos.distanceTo(def.pos) <= 5.8) {
          const isLow = (def.hp / def.maxHp) <= 0.30;
          const dmg = (isLow ? 123 : 88) * mult;
          if (isLow) {
            att.maxHp += 80;
            att.hp = Math.min(att.maxHp, att.hp + 150);
            api.addToast('DEVOUR EXECUTE! +150 HP & +80 Max HP!', '#f472b6');
          } else {
            att.hp = Math.min(att.maxHp, att.hp + 90);
          }
          api.applyHit(att, def, dmg, { stun: 0.5, kb: 6, ignoreBlock: isLow }, isLow ? 'GODLY DEVOUR!' : 'Devour');
          spawnVoidShards(api, def.pos, 12);
          feedDivinity(att, 24, api);
        }
      }
    },

    onTakeDamage: (def, att, dmg, api) => {
      feedDivinity(def, 6, api);
    },

    onNetEvent: (f, other, payload, api) => {
      ensurePools(api);
      if (payload?.type === 'GE_FINAL' && !f.phase2Triggered) {
        triggerFinalCutscene(f, api);
      } else if (payload?.type === 'GE_SLAYER' && payload.pos) {
        godSlayerObj.group.position.fromArray(payload.pos);
        godSlayerObj.group.position.y += 1.5;
        godSlayerObj.group.rotation.y = payload.yaw || 0;
        godSlayerObj.group.visible = true;
        activeVFX.push({ type: 'godslayer', att: f, def: other, pos: godSlayerObj.group.position.clone(), yaw: payload.yaw || 0, struck: false, visualOnly: true, age: 0, dur: 0.45 });
      } else if (payload?.type === 'GE_VACUUM') {
        vacuumObj.group.position.set(f.pos.x, 0, f.pos.z);
        vacuumObj.group.visible = true;
        activeVFX.push({ type: 'vacuum', att: f, def: other, visualOnly: true, age: 0, dur: 0.90 });
      } else if (payload?.type === 'GE_PULL' && payload.pos && other) {
        other.pos.x = payload.pos[0]; other.pos.z = payload.pos[2];
      }
    },

    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateGEVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 1.38;
      rig.bodyPivot.position.y = baseH;

      if (f.phase2 && rig.torsoCore) {
        rig.torsoCore.rotation.y += dt * 4;
        rig.torsoCore.rotation.x += dt * 2;
      }

      if (f.blocking) {
        rig.armLPivot.rotation.x = -1.35; rig.armRPivot.rotation.x = -1.35;
        rig.armLPivot.rotation.z = -0.5; rig.armRPivot.rotation.z = 0.5;
        return;
      }

      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const sw = 1 - Math.pow(1 - p, 3);
        const s = f.custom.m1Step;

        if (s === 1) {
          rig.bodyPivot.rotation.y = 0.65 - sw * 1.35;
          rig.armLPivot.rotation.x = -1.4; rig.armLPivot.rotation.z = -1.1 + sw * 2.1;
        } else if (s === 2) {
          if (f.phase2) {
            rig.bodyPivot.rotation.y = -0.65 + sw * 1.35;
            rig.armRPivot.rotation.x = -1.4; rig.armRPivot.rotation.z = 1.1 - sw * 2.1;
          } else {
            rig.bodyPivot.rotation.y = -0.65 + sw * 1.35;
            rig.armLPivot.rotation.x = -1.4; rig.armLPivot.rotation.z = 1.1 - sw * 2.1;
          }
        } else if (s === 3) {
          rig.bodyPivot.rotation.y = p * Math.PI * 2;
          rig.armLPivot.rotation.z = -0.9; rig.armRPivot.rotation.z = 0.9;
        } else if (s === 4) {
          rig.bodyPivot.rotation.x = -0.2 + sw * 0.65;
          rig.armLPivot.rotation.x = -2.85 + sw * 3.35;
          rig.armRPivot.rotation.x = -2.85 + sw * 3.35;
        }
        return;
      }

      if (f.animTimer > 0) {
        if (f.custom.skillAnim === 'gslayer') {
          rig.armRPivot.rotation.x = -2.2; rig.bodyPivot.rotation.x = 0.25; return;
        }
        if (f.custom.skillAnim === 'rend') {
          rig.bodyPivot.rotation.x = 0.4;
          rig.armLPivot.rotation.z = -0.9; rig.armRPivot.rotation.z = 0.9;
          return;
        }
        if (f.custom.skillAnim === 'vacuum') {
          rig.headPivot.rotation.x = -0.45;
          rig.bodyPivot.rotation.x = -0.22;
          rig.armLPivot.rotation.z = -0.8; rig.armRPivot.rotation.z = 0.8;
          return;
        }
        if (f.custom.skillAnim === 'devour') {
          rig.headPivot.rotation.x = -0.5;
          rig.armLPivot.rotation.x = -1.5; rig.armRPivot.rotation.x = -1.5;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      rig.headPivot.rotation.set(0.08, 0, Math.sin(timeNow * 3.2) * 0.06);
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          rig.bodyPivot.rotation.x = 0.22;
        } else {
          rig.bodyPivot.rotation.x = 0.08;
          rig.armLPivot.rotation.x = -0.15 + Math.sin(timeNow * 2.2) * 0.06;
          rig.armRPivot.rotation.x = -0.15 - Math.sin(timeNow * 2.2) * 0.06;
        }
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 5.6 && bot.cds[3] <= 0 && (bot.hp < bot.maxHp * 0.8 || (target.hp / target.maxHp) <= 0.3)) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.2; return true;
      }
      if (dist > 6.5 && dist < 13.5 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.2; return true;
      }
      if (dist < 6.5 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 0.9; return true;
      }
      if (dist < 7.0 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 0.9; return true;
      }
      return false;
    }
  });
})();