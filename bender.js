/* ============================================================
   BENDER OF REALITY — TUI WIKI & LORE ACCURATE (4 ARMS, ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="bender.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm Ảnh 2 tên "bender_face.png"
    vào cùng thư mục để tự động cắt nền và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT NHIỄU SẮC HỒNG-CYAN, MẮT ĐỎ & MIỆNG ĐEN HÁ TO (ẢNH #2)
  function createBenderFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#070609';
    ctx.fillRect(0, 0, 512, 512);

    // Khối mặt nền xám sáng phủ gradient nhiễu sắc (hồng tím trên trán, xanh cyan ở má)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(122, 46);
    ctx.quadraticCurveTo(256, 26, 390, 48);
    ctx.quadraticCurveTo(445, 115, 438, 175);
    ctx.quadraticCurveTo(476, 220, 452, 275);
    ctx.quadraticCurveTo(408, 395, 315, 462);
    ctx.quadraticCurveTo(256, 492, 185, 460);
    ctx.quadraticCurveTo(95, 385, 58, 265);
    ctx.quadraticCurveTo(42, 200, 78, 152);
    ctx.closePath();
    ctx.clip();

    const baseGrad = ctx.createLinearGradient(80, 40, 430, 450);
    baseGrad.addColorStop(0, '#be185d');
    baseGrad.addColorStop(0.28, '#9333ea');
    baseGrad.addColorStop(0.55, '#0891b2');
    baseGrad.addColorStop(0.82, '#64748b');
    baseGrad.addColorStop(1, '#991b1b');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Vệt loang màu cầu vồng glitch & nhiễu ngang
    const cols = ['#ec4899', '#06b6d4', '#e11d48', '#d4d4d8', '#14b8a6', '#4c1d95'];
    for (let i = 0; i < 140; i++) {
      ctx.fillStyle = cols[Math.floor(Math.random() * cols.length)];
      ctx.globalAlpha = 0.25 + Math.random() * 0.4;
      ctx.fillRect(Math.random() * 460, Math.random() * 480, 18 + Math.random() * 90, 3 + Math.random() * 12);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // Đường viền đầu & sống mũi tối
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(245, 165); ctx.quadraticCurveTo(222, 212, 202, 224);
    ctx.quadraticCurveTo(240, 238, 272, 225);
    ctx.stroke();

    // Hai hốc mắt đen kịt với đồng tử ĐỎ RỰC
    function drawRedEye(cx, cy, rx, ry) {
      ctx.fillStyle = '#020203';
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      const rg = ctx.createRadialGradient(cx, cy, 2, cx, cy, 18);
      rg.addColorStop(0, '#ff4d4d');
      rg.addColorStop(0.5, '#dc2626');
      rg.addColorStop(1, 'rgba(220,38,38,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ff1a1a';
      ctx.beginPath();
      ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
      ctx.fill();
    }
    drawRedEye(174, 152, 34, 42);
    drawRedEye(322, 152, 38, 46);

    // Chiếc miệng đen kịt HÁ TO KHỔNG LỒ không có răng (đặc trưng Ảnh #2!)
    ctx.fillStyle = '#010102';
    ctx.beginPath();
    ctx.moveTo(86, 215);
    ctx.quadraticCurveTo(235, 295, 422, 210);
    ctx.quadraticCurveTo(380, 445, 225, 452);
    ctx.quadraticCurveTo(105, 430, 86, 215);
    ctx.closePath();
    ctx.fill();

    return c;
  }

  // Vân máu đỏ sẫm rỉ sét cho thân, 2 chân & 4 cánh tay (Ảnh #1)
  function createBloodRustTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#470808';
    ctx.fillRect(0, 0, 256, 256);
    const tones = ['#6b0f0f', '#2e0505', '#7f1d1d', '#3b0909', '#521b0c', '#1a0404'];
    for (let i = 0; i < 200; i++) {
      ctx.fillStyle = tones[Math.floor(Math.random() * tones.length)];
      ctx.globalAlpha = 0.35 + Math.random() * 0.5;
      ctx.beginPath();
      ctx.ellipse(Math.random() * 256, Math.random() * 256, 8 + Math.random() * 24, 6 + Math.random() * 22, Math.random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    return new THREE.CanvasTexture(c);
  }

  const faceCanvas = createBenderFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  const bloodRustTex = createBloodRustTex();

  // Tự nạp bender_face.png nếu có khi chạy qua Web/LiveServer (cắt nền ngoài viền đen)
  (function tryLoadRealFace() {
    if (location.protocol === 'file:') return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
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
          const isBorderDark = (d[p] < 25 && d[p + 1] < 25 && d[p + 2] < 25);
          if (isBorderDark) continue;
          // Lọc màu nền xanh-xám tối ngoài đầu
          if (d[p] < 60 && d[p + 1] < 75 && d[p + 2] < 95) {
            d[p] = 7; d[p + 1] = 6; d[p + 2] = 9;
            const x = idx % 512, y = (idx / 512) | 0;
            if (x > 0) stack.push(idx - 1); if (x < 511) stack.push(idx + 1);
            if (y > 0) stack.push(idx - 512); if (y < 511) stack.push(idx + 512);
          }
        }
        tctx.putImageData(im, 0, 0);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-bender img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'bender_face.png';
  })();

  // 2. OBJECT POOLS CHO TOÀN BỘ EFFECT KHÔNG GIAN (ZERO-LAG, NO SPHERES)
  let poolReady = false;
  const slashPool = [];
  const shardPool = [];
  const portalPool = [];
  const activeVFX = [];
  let spikesRingObj = null;
  let collapseObj = null;
  let lastVfxTime = -1;

  function createRiftSlashTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(225, 29, 72, 0.92)';
    ctx.beginPath(); ctx.arc(64, 64, 60, -Math.PI * 0.72, Math.PI * 0.16);
    ctx.arc(64, 64, 34, Math.PI * 0.16, -Math.PI * 0.72, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(6, 182, 212, 0.78)';
    ctx.beginPath(); ctx.arc(60, 62, 56, -Math.PI * 0.65, Math.PI * 0.1);
    ctx.arc(60, 62, 46, Math.PI * 0.1, -Math.PI * 0.65, true); ctx.closePath(); ctx.fill();
    return new THREE.CanvasTexture(c);
  }
  const riftSlashTex = createRiftSlashTex();

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 8 Vết Rách Không Gian Đỏ-Cyan
    const slashGeo = new THREE.PlaneGeometry(5.0, 5.0);
    for (let i = 0; i < 8; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: riftSlashTex, color: 0xffffff, transparent: true, opacity: 0,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(slashGeo, mat);
      const holder = new THREE.Group();
      holder.add(m); holder.visible = false;
      api.scene.add(holder);
      slashPool.push({ holder, mesh: m, mat, busy: false });
    }

    // B) Pool 18 Gai Tinh Thể Không Gian Đỏ
    const shardGeo = new THREE.OctahedronGeometry(0.18, 0);
    shardGeo.scale(0.6, 0.6, 3.2);
    for (let i = 0; i < 18; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xe11d48 : (i % 3 === 1 ? 0x06b6d4 : 0x7f1d1d),
        transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(shardGeo, mat);
      m.visible = false;
      api.scene.add(m);
      shardPool.push({ mesh: m, mat, busy: false });
    }

    // C) Pool 2 Cánh Cổng Thực Tại Đỏ-Đen ([1] Red Portal & [2] Reality Swap)
    for (let i = 0; i < 2; i++) {
      const pg = new THREE.Group();
      const baseMat = new THREE.MeshBasicMaterial({ color: 0x090204, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xe11d48, side: THREE.DoubleSide, transparent: true, opacity: 0.95, wireframe: true });
      const pillarMat = new THREE.MeshBasicMaterial({
        color: 0xe11d48, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const disc = new THREE.Mesh(new THREE.CircleGeometry(3.8, 8), baseMat);
      disc.rotation.x = -Math.PI / 2; disc.position.y = 0.06;
      const runeRing = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.9, 8), ringMat);
      runeRing.rotation.x = -Math.PI / 2; runeRing.position.y = 0.09;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.4, 11, 8, 1, true), pillarMat);
      pillar.position.y = 5.5;
      pg.add(disc, runeRing, pillar);
      pg.visible = false;
      api.scene.add(pg);
      portalPool.push({ group: pg, runeRing, pillar, baseMat, ringMat, pillarMat, busy: false });
    }

    // D) [3] Reality Spikes: Vòng 8 Gai Pha Lê Đỏ Khổng Lồ nghiêng chĩa vào tâm
    const srGroup = new THREE.Group();
    const spMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, emissive: 0x991b1b, emissiveIntensity: 0.45, roughness: 0.4 });
    const spWire = new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true, transparent: true, opacity: 0.7 });
    const spikes = [];
    const spGeo = new THREE.ConeGeometry(0.65, 5.2, 5);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const sg = new THREE.Group();
      const sMesh = new THREE.Mesh(spGeo, spMat);
      const sWireMesh = new THREE.Mesh(spGeo, spWire);
      sMesh.position.y = 2.0; sWireMesh.position.y = 2.0;
      sg.add(sMesh, sWireMesh);
      sg.position.set(Math.cos(a) * 5.2, 0, Math.sin(a) * 5.2);
      sg.lookAt(0, 1.5, 0);
      sg.rotateX(Math.PI / 2.6);
      srGroup.add(sg);
      spikes.push({ group: sg, ang: a });
    }
    srGroup.visible = false;
    api.scene.add(srGroup);
    spikesRingObj = { group: srGroup, spikes, spMat };

    // E) [4] Reality Collapse: Lập phương méo thực tại xoay nghịch + 8 Tia Cắt Đỏ-Cyan
    const rcGroup = new THREE.Group();
    const cubeMat = new THREE.MeshBasicMaterial({ color: 0xe11d48, wireframe: true, transparent: true, opacity: 0 });
    const cube1 = new THREE.Mesh(new THREE.BoxGeometry(4.5, 4.5, 4.5), cubeMat); cube1.position.y = 2.4;
    const cube2 = new THREE.Mesh(new THREE.BoxGeometry(6.5, 6.5, 6.5), new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true, transparent: true, opacity: 0 }));
    cube2.position.y = 2.4;
    const rayMat = new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false });
    const rays = [];
    for (let i = 0; i < 8; i++) {
      const r = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 16), rayMat);
      r.rotation.x = -Math.PI / 2; r.rotation.z = (i * Math.PI) / 8; r.position.y = 0.12;
      rcGroup.add(r);
      rays.push(r);
    }
    rcGroup.add(cube1, cube2);
    rcGroup.visible = false;
    api.scene.add(rcGroup);
    collapseObj = { group: rcGroup, cube1, cube2, cubeMat, cube2Mat: cube2.material, rayMat };
  }

  function spawnRiftSlash(api, pos, yaw, tiltX, tiltZ, color = 0xffffff, scale = 1.0) {
    ensurePools(api);
    const slot = slashPool.find(s => !s.busy) || slashPool[0];
    slot.busy = true;
    slot.mat.color.setHex(color);
    slot.mat.opacity = 0.92;
    slot.holder.position.set(pos.x + Math.sin(yaw) * 1.2, pos.y + 1.85, pos.z + Math.cos(yaw) * 1.2);
    slot.holder.rotation.set(0, yaw, 0);
    slot.holder.scale.setScalar(scale);
    slot.mesh.rotation.set(Math.PI / 2 + tiltX, tiltZ, 0);
    slot.holder.visible = true;
    activeVFX.push({ type: 'slash', slot, spin: (tiltZ >= 0 ? 1 : -1) * 7.2, age: 0, dur: 0.25 });
  }

  function spawnSpatialShards(api, pos, yaw, count = 7) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const sp = shardPool.find(s => !s.busy);
      if (!sp) break;
      sp.busy = true; sp.mat.opacity = 0.95;
      const a = yaw + (Math.random() - 0.5) * 2.4;
      sp.mesh.position.set(pos.x, pos.y + 1.6, pos.z);
      sp.mesh.rotation.set(Math.random(), a, Math.random());
      sp.mesh.visible = true;
      activeVFX.push({
        type: 'shard', slot: sp,
        vx: Math.sin(a) * (13 + Math.random() * 9),
        vy: 1.5 + Math.random() * 5,
        vz: Math.cos(a) * (13 + Math.random() * 9),
        age: 0, dur: 0.32
      });
    }
  }

  function triggerRealityBend(f, api) {
    if (f.meter >= 100 && !f.custom.bending) {
      f.custom.bending = true;
      f.custom.bendTimer = 8.0;
      f.phase2 = true;
      api.AudioFX.scream();
      api.spawnRingVFX(f.pos, 0xe11d48, 0.5, 7.2, 0.45);
      api.spawnRingVFX(f.pos, 0x06b6d4, 0.3, 5.8, 0.35);
      api.addToast('REALITY BEND (8s)! +15% DMG, -15% CD & Dư Chấn Không Gian!', '#e11d48');
      if (f.isLocal) api.sendCustomEvent({ type: 'REALITY_BEND' });
    }
  }

  function updateBenderVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'slash') {
        fx.slot.mesh.rotation.z += fx.spin * dt;
        fx.slot.mat.opacity = 0.92 * (1 - t);
        if (t >= 1) { fx.slot.holder.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'shard') {
        fx.slot.mesh.position.x += fx.vx * dt;
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.position.z += fx.vz * dt;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'redportal') {
        const s = fx.slot;
        s.runeRing.rotation.z += dt * 8;
        if (t < 0.50) {
          // Cổng xoáy dưới chân đối thủ (cảnh báo 0.42s)
          const warn = t / 0.50;
          s.group.scale.setScalar(0.35 + warn * 0.65);
          s.pillar.visible = false;
          s.baseMat.opacity = 0.92; s.ringMat.opacity = 0.95;
        } else {
          // Cổng bùng nổ cột năng lượng đỏ từ dưới đất!
          const bt = (t - 0.50) / 0.50;
          if (!fx.erupted) {
            fx.erupted = true;
            api.AudioFX.stomp();
            spawnSpatialShards(api, fx.pos, 0, 10);
            if (!fx.visualOnly && fx.def && fx.pos.distanceTo(fx.def.pos) <= 4.3) {
              const mult = fx.att.custom.bending ? 1.15 : 1.0;
              api.applyHit(fx.att, fx.def, 82 * mult, { stun: 0.45, kb: 6 }, 'Red Portal!');
              fx.def.vel.y = 8.5;
              if (!fx.att.custom.bending) {
                fx.att.meter = Math.min(100, fx.att.meter + 18);
                triggerRealityBend(fx.att, api);
              }
            }
          }
          s.pillar.visible = true;
          s.pillarMat.opacity = 0.88 * (1 - bt);
          s.pillar.scale.set(1 - bt * 0.3, 1 + bt * 0.5, 1 - bt * 0.3);
          s.baseMat.opacity = 0.92 * (1 - bt); s.ringMat.opacity = 0.95 * (1 - bt);
        }
        if (t >= 1) { s.group.visible = false; s.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'swapportal') {
        const s = fx.slot;
        s.runeRing.rotation.z -= dt * 10;
        s.group.scale.setScalar(1.0 - t * 0.7);
        s.baseMat.opacity = 0.8 * (1 - t); s.ringMat.opacity = 0.9 * (1 - t);
        if (t >= 1) { s.group.visible = false; s.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'spikes') {
        if (t < 0.45) {
          // 8 gai pha lê đỏ trồi lên xung quanh mục tiêu và khép vào tâm
          const p = t / 0.45;
          spikesRingObj.spikes.forEach((sp) => {
            const r = 5.4 - p * 3.1;
            sp.group.position.set(Math.cos(sp.ang) * r, -1.8 + p * 2.1, Math.sin(sp.ang) * r);
          });
          if (!fx.struck && p > 0.78) {
            fx.struck = true;
            api.AudioFX.heavyHit();
            spawnSpatialShards(api, fx.center, 0, 10);
            if (!fx.visualOnly && fx.def && fx.center.distanceTo(fx.def.pos) <= 5.2) {
              const mult = fx.att.custom.bending ? 1.15 : 1.0;
              api.applyHit(fx.att, fx.def, 88 * mult, {
                slow: 2.0, slowFactor: 0.40, stun: 0.35, kb: 0
              }, 'Reality Spikes!');
              if (!fx.att.custom.bending) {
                fx.att.meter = Math.min(100, fx.att.meter + 18);
                triggerRealityBend(fx.att, api);
              }
            }
          }
        } else {
          const fade = (t - 0.45) / 0.55;
          spikesRingObj.spikes.forEach((sp) => {
            sp.group.position.y = 0.3 - fade * 3.5;
          });
        }
        if (t >= 1) { spikesRingObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'collapse') {
        collapseObj.cube1.rotation.x += dt * 7; collapseObj.cube1.rotation.y += dt * 9;
        collapseObj.cube2.rotation.x -= dt * 6; collapseObj.cube2.rotation.z += dt * 8;
        collapseObj.group.scale.setScalar(0.5 + t * 1.1);
        collapseObj.cubeMat.opacity = 0.9 * (1 - t);
        collapseObj.cube2Mat.opacity = 0.85 * (1 - t);
        collapseObj.rayMat.opacity = 0.9 * (1 - t);
        if (t >= 1) { collapseObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #1 (THÂN MÀU MÁU RỈ SÉT + 4 TAY CÓ KHUỶU GẬP + ĐẦU LƠ LỬNG)
  function buildBenderRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x540909,
      headColor: 0x070609,
      torsoW: 1.38, torsoH: 1.48, torsoD: 0.76,
      legW: 0.64, legH: 1.44,
      armW: 0.44, armH: 1.0,
      headSize: 1.12,
      neckHeight: 0.62,
      faceCanvas
    });

    const bloodMat = new THREE.MeshStandardMaterial({ map: bloodRustTex, roughness: 0.82, metalness: 0.1 });
    rig.bodyPivot.traverse((o) => { if (o.isMesh && o.parent === rig.bodyPivot) o.material = bloodMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = bloodMat; });
    rig.legRPivot.traverse((o) => { if (o.isMesh) o.material = bloodMat; });

    // Đổi texture mặt để hỗ trợ nạp ảnh thật nếu chạy Web
    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) {
        o.material[4].map = faceTex;
        o.material[4].needsUpdate = true;
      }
    });

    // Giữ armLPivot & armRPivot ẩn đi để Trollge.html không lỗi, thay bằng 4 CÁNH TAY GẬP KHỚP ĐỘC LẬP!
    rig.armLPivot.clear();
    rig.armRPivot.clear();

    function createBentArm(sideX, heightY, restAngles) {
      const shoulder = new THREE.Group();
      shoulder.position.set(sideX * 0.72, heightY, 0);

      // Cánh tay trên (từ vai vươn ra ngoài)
      const upper = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 0.42), bloodMat);
      upper.position.x = sideX * 0.56;
      upper.castShadow = true;

      // Khớp khuỷu tay gập khúc (Elbow Pivot)
      const elbow = new THREE.Group();
      elbow.position.set(sideX * 1.12, 0, 0);

      // Cẳng tay ngoài (gập vươn ra trước/lên như Ảnh #1)
      const fore = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.40, 0.40), bloodMat);
      fore.position.x = sideX * 0.55;
      fore.castShadow = true;

      elbow.add(fore);
      shoulder.add(upper, elbow);
      shoulder.rotation.set(restAngles.sx, restAngles.sy, restAngles.sz);
      elbow.rotation.set(restAngles.ex, restAngles.ey, restAngles.ez);
      rig.bodyPivot.add(shoulder);

      return { shoulder, elbow, rest: restAngles, side: sideX };
    }

    // 4 cánh tay gập khớp đúng dáng Ảnh #1!
    rig.quadArms = [
      createBentArm(-1, rig.torsoH - 0.18, { sx: 0, sy: 0.25, sz: -0.32, ex: 0, ey: 0.35, ez: -0.45 }), // Trên Trái
      createBentArm(1, rig.torsoH - 0.18,  { sx: 0, sy: -0.25, sz: 0.42, ex: 0, ey: -0.35, ez: -0.38 }), // Trên Phải
      createBentArm(-1, rig.torsoH * 0.52, { sx: 0.1, sy: 0.35, sz: 0.28, ex: 0, ey: 0.45, ez: -0.52 }), // Dưới Trái
      createBentArm(1, rig.torsoH * 0.52,  { sx: 0.1, sy: -0.35, sz: -0.35, ex: 0, ey: -0.45, ez: 0.42 }) // Dưới Phải
    ];

    return rig;
  }

  // 4. ĐĂNG KÝ BENDER OF REALITY VÀO ENGINE
  registerCharacter({
    id: 'bender',
    name: 'Bender of Reality',
    role: 'Spatial Controller / Quad-Arm',
    difficulty: '★★★★☆ (Khó - Khóa cổng & Swap áp sát)',
    maxHp: 1160,
    speed: 13.0,
    hurtRadius: 1.15,
    m1Range: 4.8,
    m1Damages: [23, 25, 28, 39],
    m1Cooldown: 0.39,
    meterTitle: 'REALITY WARP (100% → Reality Bend 8s)',
    lore: 'Ra đời từ Reality Cup trong Rương Thực Tại, Bender of Reality là thực thể 4 tay gập khúc màu máu rỉ sét với chiếc đầu cầu vồng lơ lửng không cổ, mắt đỏ rực và chiếc miệng đen kịt há to. Hắn bẻ cong không gian bằng cổng dịch chuyển, gai thực tại và vụ nổ sụp đổ chiều không gian.',
    passives: [
      { name: 'Quad-Arm Weave (4 Tay Độc Bản)', desc: '4 cánh tay có khớp khuỷu gập riêng biệt: Hit 1 (2 tay trên chém X), Hit 2 (2 tay dưới quét), Hit 3 (Xoay 4 tay 360°), Hit 4 (4 tay đâm xé không gian!).' },
      { name: 'Reality Bend (100% Warp)', desc: 'Đánh trúng tích thanh Reality Warp. Đạt 100% kích hoạt Reality Bend (8s): +15% Sát thương, -15% Hồi chiêu và hiệu ứng khuếch đại!' },
      { name: 'Abyssal Maw (Đầu Lơ Lửng)', desc: 'Kháng nhẹ 25% thời gian bị khống chế Stun nhờ cơ thể bất ổn không gian.' }
    ],
    m1Desc: 'Quad-Arm Rip (4 Hit): 2 tay trên chém X → 2 tay dưới quét ngược → Xoay 4 tay 360° → 4 tay đâm xé thực tại (23 → 25 → 28 → 39 DMG).',
    skills: [
      { key: '1', name: 'Red Portal', cd: 8.5, desc: 'Mở Cổng Thực Tại Đỏ ngay dưới chân đối thủ (16m), sau 0.42s bùng cột năng lượng 82 DMG + hất tung Stun 0.45s (Wiki).' },
      { key: '2', name: 'Reality Swap', cd: 10, desc: 'Mở 2 cổng không gian dịch chuyển tức thời ra sau lưng đối thủ (22m) và dùng 4 tay xé không gian 58 DMG + Slow 35% (Wiki).' },
      { key: '3', name: 'Reality Spikes', cd: 11.5, desc: 'Triệu hồi 8 Gai Pha Lê Đỏ khổng lồ vây quanh mục tiêu rồi siết sập vào tâm gây 88 DMG + Slow 40% (Wiki).' },
      { key: '4', name: 'Reality Collapse', cd: 15, desc: 'Dang 4 tay kích nổ Sụp Đổ Thực Tại diện rộng 8.5m (lập phương méo & 8 tia cắt không gian) gây 118 DMG (138 DMG khi Bend) + Bleed!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildBenderRig,
    slashColor: () => 0xe11d48,
    getDmgMult: (att) => att.custom.bending ? 1.15 : 1.0,
    getCdMult: (att) => att.custom.bending ? 0.85 : 1.0,
    getMeterPercent: (f) => f.custom.bending ? Math.round((f.custom.bendTimer / 8) * 100) : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.bending ? `REALITY BEND (${f.custom.bendTimer.toFixed(1)}s)` : `${Math.round(f.meter)}% WARP`,

    getM1HitOpts: (att, step) => ({
      bleed: step === 4 ? 2.2 : 0,
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 9.0 : 2.2
    }),
    onM1Hit: (att, def, step, api) => {
      if (!att.custom.bending) {
        att.meter = Math.min(100, att.meter + (step === 4 ? 12 : 7));
        triggerRealityBend(att, api);
      }
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.35;
      if (step === 1) spawnRiftSlash(api, att.pos, att.yaw, -0.35, 0.65, 0xe11d48, 1.0);
      else if (step === 2) spawnRiftSlash(api, att.pos, att.yaw, 0.35, -0.65, 0x06b6d4, 1.05);
      else if (step === 3) {
        spawnRiftSlash(api, att.pos, att.yaw, 0.1, 0.75, 0xe11d48, 1.2);
        spawnRiftSlash(api, att.pos, att.yaw, -0.1, -0.75, 0xffffff, 1.2);
      } else if (step === 4) {
        spawnSpatialShards(api, att.pos, att.yaw, 8);
      }
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const mult = att.custom.bending ? 1.15 : 1.0;

      if (idx === 0) {
        // [1] Red Portal (Mở dưới chân mục tiêu!)
        att.animAction = 'portal';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'portal';
        att.custom.skillTime = 0;
        api.AudioFX.ink();
        const targetPos = (def && att.pos.distanceTo(def.pos) <= 16.5)
          ? def.pos.clone()
          : att.pos.clone().addScaledVector(fwd, 7.5);
        targetPos.y = 0;
        const slot = portalPool.find(p => !p.busy) || portalPool[0];
        slot.busy = true;
        slot.group.position.copy(targetPos);
        slot.pillar.visible = false;
        slot.group.visible = true;
        activeVFX.push({ type: 'redportal', slot, att, def, pos: targetPos, erupted: false, age: 0, dur: 0.84 });
        if (att.isLocal) api.sendCustomEvent({ type: 'BENDER_PORTAL', pos: targetPos.toArray() });
      } else if (idx === 1) {
        // [2] Reality Swap / Teleport (Mở cổng dịch chuyển ra sau lưng địch!)
        att.animAction = 'swap';
        att.animTimer = 0.42;
        att.custom.skillAnim = 'swap';
        att.custom.skillTime = 0;
        api.AudioFX.slash();

        const oldPos = att.pos.clone(); oldPos.y = 0;
        let destPos = att.pos.clone().addScaledVector(fwd, 12);
        if (def && att.pos.distanceTo(def.pos) <= 22.5) {
          const defFwd = new THREE.Vector3(Math.sin(def.yaw), 0, Math.cos(def.yaw));
          destPos = def.pos.clone().addScaledVector(defFwd, -3.2);
          // Quay mặt lại nhìn thẳng lưng địch
          const look = def.pos.clone().sub(destPos);
          att.yaw = Math.atan2(look.x, look.z);
        }
        destPos.y = 0;
        att.pos.x = destPos.x; att.pos.z = destPos.z;

        [oldPos, destPos].forEach((p, k) => {
          const slot = portalPool[k];
          if (slot && !slot.busy) {
            slot.busy = true; slot.group.position.copy(p); slot.pillar.visible = false; slot.group.visible = true;
            activeVFX.push({ type: 'swapportal', slot, age: 0, dur: 0.45 });
          }
        });
        spawnRiftSlash(api, destPos, att.yaw, 0.3, 0.6, 0x06b6d4, 1.25);
        spawnRiftSlash(api, destPos, att.yaw, -0.3, -0.6, 0xe11d48, 1.25);

        if (def && destPos.distanceTo(def.pos) <= 5.8) {
          api.applyHit(att, def, 58 * mult, { slow: 2.2, slowFactor: 0.35, kb: 4, stun: 0.2 }, 'Reality Swap!');
          if (!att.custom.bending) { att.meter = Math.min(100, att.meter + 15); triggerRealityBend(att, api); }
        }
      } else if (idx === 2) {
        // [3] Reality Spikes (8 Gai đỏ vây quanh mục tiêu siết vào giữa)
        att.animAction = 'spikes';
        att.animTimer = 0.50;
        att.custom.skillAnim = 'spikes';
        att.custom.skillTime = 0;
        api.AudioFX.stomp();
        const center = (def && att.pos.distanceTo(def.pos) <= 16.5)
          ? def.pos.clone()
          : att.pos.clone().addScaledVector(fwd, 7.0);
        center.y = 0;
        spikesRingObj.group.position.copy(center);
        spikesRingObj.group.visible = true;
        activeVFX.push({ type: 'spikes', att, def, center, struck: false, age: 0, dur: 0.95 });
        if (att.isLocal) api.sendCustomEvent({ type: 'BENDER_SPIKES', pos: center.toArray() });
      } else if (idx === 3) {
        // [4] Reality Collapse (Red Explosion diện rộng 8.5m)
        att.animAction = 'collapse';
        att.animTimer = 0.68;
        att.custom.skillAnim = 'collapse';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        setTimeout(() => {
          if (att.hp <= 0) return;
          api.AudioFX.shotgun();
          api.AudioFX.stomp();
          collapseObj.group.position.set(att.pos.x, 0, att.pos.z);
          collapseObj.group.visible = true;
          activeVFX.push({ type: 'collapse', age: 0, dur: 0.55 });
          api.spawnRingVFX(att.pos, 0xe11d48, 0.8, 9.0, 0.45);
          spawnSpatialShards(api, att.pos, 0, 14);
          if (def && att.pos.distanceTo(def.pos) <= 8.5) {
            const dmg = att.custom.bending ? 138 : 118;
            api.applyHit(att, def, dmg, { kb: 13.5, stun: 0.55, bleed: 3.0, ignoreBlock: !!att.custom.bending }, 'REALITY COLLAPSE!');
          }
        }, 260);
      }
    },

    onTakeDamage: (def) => {
      if (def.stunTimer > 0) def.stunTimer *= 0.75; // Abyssal Maw kháng 25% thời gian stun
    },

    onNetEvent: (f, other, payload, api) => {
      ensurePools(api);
      if (payload?.type === 'REALITY_BEND') {
        f.custom.bending = true; f.custom.bendTimer = 8.0; f.phase2 = true;
      } else if (payload?.type === 'BENDER_PORTAL' && payload.pos) {
        const slot = portalPool.find(p => !p.busy) || portalPool[0];
        slot.busy = true; slot.group.position.fromArray(payload.pos); slot.pillar.visible = false; slot.group.visible = true;
        activeVFX.push({ type: 'redportal', slot, att: f, def: other, pos: slot.group.position.clone(), erupted: false, visualOnly: true, age: 0, dur: 0.84 });
      } else if (payload?.type === 'BENDER_SPIKES' && payload.pos) {
        const center = new api.THREE.Vector3().fromArray(payload.pos);
        spikesRingObj.group.position.copy(center); spikesRingObj.group.visible = true;
        activeVFX.push({ type: 'spikes', att: f, def: other, center, struck: false, visualOnly: true, age: 0, dur: 0.95 });
      }
    },

    // ANIMATION CONTROLLER 4 CÁNH TAY GẬP KHỚP ĐỘC BẢN
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateBenderVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 1.44;
      rig.bodyPivot.position.y = baseH;
      const qa = rig.quadArms; // [TrênTrái, TrênPhải, DướiTrái, DướiPhải]

      // Quản lý Reality Bend 8s
      if (f.custom.bending) {
        f.custom.bendTimer -= dt;
        f.meter = Math.max(0, (f.custom.bendTimer / 8) * 100);
        if (f.custom.bendTimer <= 0) {
          f.custom.bending = false; f.phase2 = false; f.meter = 0;
          api.addToast('Reality Bend kết thúc.', '#e11d48');
        }
      }

      // Reset 4 tay về góc gập chuẩn Ảnh #1
      qa.forEach((a) => {
        a.shoulder.rotation.set(a.rest.sx, a.rest.sy, a.rest.sz);
        a.elbow.rotation.set(a.rest.ex, a.rest.ey, a.rest.ez);
      });

      // Đầu lơ lửng không cổ: nhấp nhô nhẹ & nghiêng bất ổn
      rig.headPivot.position.y = rig.torsoH + 0.62 + Math.sin(timeNow * 3.5) * 0.08;
      rig.headPivot.rotation.z = Math.sin(timeNow * (f.custom.bending ? 16 : 4.2)) * (f.custom.bending ? 0.14 : 0.06);

      if (f.blocking) {
        // Đan 4 cánh tay bắt chéo bảo vệ trước mặt!
        qa[0].shoulder.rotation.set(0, -0.9, -0.4); qa[1].shoulder.rotation.set(0, 0.9, 0.4);
        qa[2].shoulder.rotation.set(0, -1.0, 0.2); qa[3].shoulder.rotation.set(0, 1.0, -0.2);
        return;
      }

      // 1) Animation 4 Hit M1 bằng 4 TAY GẬP KHỚP
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const sw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;

        if (s === 1) {
          // Hit 1: 2 tay TRÊN vung chém chéo từ trên xuống
          qa[0].shoulder.rotation.y = 0.25 - sw * 1.45;
          qa[1].shoulder.rotation.y = -0.25 + sw * 1.45;
          qa[0].shoulder.rotation.z = 0.6 - sw * 1.2;
          qa[1].shoulder.rotation.z = -0.6 + sw * 1.2;
        } else if (s === 2) {
          // Hit 2: 2 tay DƯỚI quét ngang rộng từ dưới hất lên
          qa[2].shoulder.rotation.y = 0.35 - sw * 1.55;
          qa[3].shoulder.rotation.y = -0.35 + sw * 1.55;
          qa[2].elbow.rotation.y = 0; qa[3].elbow.rotation.y = 0;
        } else if (s === 3) {
          // Hit 3: Xoay 360 độ bung cả 4 tay chém xoáy!
          rig.bodyPivot.rotation.y = p * Math.PI * 2;
          qa.forEach(a => { a.elbow.rotation.set(0, 0, 0); });
        } else if (s === 4) {
          // Hit 4: Cả 4 tay cùng đâm thẳng về phía trước!
          rig.bodyPivot.rotation.x = 0.35 * sw;
          qa.forEach((a) => {
            a.shoulder.rotation.y = a.side * (-1.35 * sw);
            a.elbow.rotation.set(0, a.side * (0.3 * sw), 0);
          });
        }
        return;
      }

      // 2) Skill Animations
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'portal') {
          qa[0].shoulder.rotation.z = -1.2; qa[1].shoulder.rotation.z = 1.2;
          rig.bodyPivot.rotation.x = -0.15;
          return;
        }
        if (f.custom.skillAnim === 'spikes') {
          const slam = Math.min(1, st / 0.25);
          qa.forEach((a) => { a.shoulder.rotation.z = a.side * (1.1 - slam * 1.6); });
          rig.bodyPivot.rotation.x = 0.35 * slam;
          return;
        }
        if (f.custom.skillAnim === 'collapse') {
          // Dang rộng 4 tay gồng rồi bùng nổ
          const charge = st < 0.26;
          qa.forEach((a) => {
            a.shoulder.rotation.y = charge ? a.side * 0.45 : a.side * -0.9;
            a.elbow.rotation.set(0, 0, 0);
          });
          rig.bodyPivot.rotation.x = charge ? -0.35 : 0.25;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Idle / Run: 4 cánh tay vẫy lệch nhịp kỳ dị như sinh vật đa chiều
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        const spd = isMoving ? 8.5 : 2.6;
        qa.forEach((a, idx) => {
          const wave = Math.sin(timeNow * spd + idx * 1.4);
          a.shoulder.rotation.y = a.rest.sy + wave * 0.22;
          a.shoulder.rotation.z = a.rest.sz + Math.cos(timeNow * spd + idx) * 0.14;
          a.elbow.rotation.y = a.rest.ey + wave * 0.18;
        });
        if (isMoving) rig.bodyPivot.rotation.x = 0.20;
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 7.8 && bot.cds[3] <= 0 && Math.random() < 0.42) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.5; return true; // Reality Collapse
      }
      if (dist > 8 && dist < 21 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.0; return true; // Reality Swap
      }
      if (dist < 15 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true; // Reality Spikes
      }
      if (dist < 15 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Red Portal
      }
      return false;
    }
  });
})();