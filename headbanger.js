/* ============================================================
   THE "HEAD BANGER" INCIDENT — TUI WIKI & LORE ACCURATE (ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="headbanger.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm Ảnh 2 tên "headbanger_faces.png"
    vào cùng thư mục để tự động cắt 3 mặt thật dán lên 3 đầu!)
   ============================================================ */
(function () {
  // 1. VẼ 3 KHUÔN MẶT RIÊNG BIỆT CHUẨN ẢNH #2 (TRÁI: MẮT | GIỮA: KHÂU CHÉO | PHẢI: RĂNG NANH)
  function createHeadCanvas(variant) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#040406';
    ctx.fillRect(0, 0, 512, 512);

    // Khối đầu Trollge đen xám nhẹ
    ctx.fillStyle = '#141418';
    ctx.beginPath();
    ctx.ellipse(256, 256, 212, 205, 0, 0, Math.PI * 2);
    ctx.fill();

    // Đường hốc mắt & sống mũi nét phấn trắng đặc trưng trên đỉnh trán của cả 3 mặt
    ctx.strokeStyle = '#f4f4f5';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(145, 118); ctx.quadraticCurveTo(210, 102, 235, 130);
    ctx.moveTo(275, 128); ctx.quadraticCurveTo(315, 102, 372, 116);
    ctx.moveTo(256, 118); ctx.lineTo(246, 175); ctx.lineTo(282, 185);
    ctx.stroke();

    if (variant === 'left') {
      // ĐẦU TRÁI: Con mắt khổng lồ nét phấn trắng chiếm nửa dưới mặt
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.ellipse(252, 318, 135, 76, 0.08, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.ellipse(252, 318, 52, 68, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (variant === 'center') {
      // ĐẦU GIỮA: Miệng cười rộng bị gạch khâu chằng chịt nét trắng dày
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(92, 245);
      ctx.quadraticCurveTo(256, 368, 420, 238);
      ctx.moveTo(106, 310);
      ctx.quadraticCurveTo(256, 430, 405, 300);
      ctx.stroke();
      // Các nét khâu X / dọc chằng chịt
      const slashes = [
        [120, 225, 165, 360], [175, 220, 145, 380], [210, 235, 245, 395],
        [275, 225, 250, 400], [315, 215, 345, 390], [375, 210, 340, 375],
        [395, 225, 420, 335]
      ];
      ctx.lineWidth = 15;
      for (const [x1, y1, x2, y2] of slashes) {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
    } else {
      // ĐẦU PHẢI: 2 hàng răng nanh nhọn xiên sắc lẹm
      ctx.lineWidth = 18;
      for (let i = 0; i < 6; i++) {
        const x = 138 + i * 48;
        // Răng trên xiên
        ctx.beginPath(); ctx.moveTo(x, 232); ctx.lineTo(x - 16, 315); ctx.stroke();
        // Răng dưới xiên
        ctx.beginPath(); ctx.moveTo(x - 10, 350); ctx.lineTo(x - 24, 412); ctx.stroke();
      }
    }
    return c;
  }

  // Tạo ảnh đại diện ghép cả 3 mặt cho Menu Card
  function createCompositePortrait(cL, cC, cR) {
    const p = document.createElement('canvas');
    p.width = 512; p.height = 512;
    const ctx = p.getContext('2d');
    ctx.fillStyle = '#060609';
    ctx.fillRect(0, 0, 512, 512);
    ctx.drawImage(cL, 12, 165, 165, 165);
    ctx.drawImage(cR, 335, 165, 165, 165);
    ctx.drawImage(cC, 162, 115, 188, 188);
    return p;
  }

  const canvasL = createHeadCanvas('left');
  const canvasC = createHeadCanvas('center');
  const canvasR = createHeadCanvas('right');
  const compositeCanvas = createCompositePortrait(canvasL, canvasC, canvasR);

  const texL = new THREE.CanvasTexture(canvasL);
  const texC = new THREE.CanvasTexture(canvasC);
  const texR = new THREE.CanvasTexture(canvasR);

  // Tuỳ chọn: nếu chạy Web/LiveServer & có ảnh "headbanger_faces.png" -> tự cắt 3 mặt dán thật!
  (function tryLoadReal3Faces() {
    if (location.protocol === 'file:') return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.width, h = img.height;
        function extractRegion(sx, sy, sw, sh, targetCanvas, targetTex) {
          const tmp = document.createElement('canvas');
          tmp.width = 512; tmp.height = 512;
          const tctx = tmp.getContext('2d');
          tctx.drawImage(img, sx, sy, sw, sh, 20, 20, 472, 472);
          const im = tctx.getImageData(0, 0, 512, 512);
          const d = im.data;
          // Xóa nền trắng ngoài viền đen của mặt
          const visited = new Uint8Array(512 * 512);
          const stack = [0, 511, 511 * 512, 512 * 512 - 1];
          while (stack.length > 0) {
            const idx = stack.pop();
            if (visited[idx]) continue;
            visited[idx] = 1;
            const p = idx * 4;
            const lum = (d[p] + d[p + 1] + d[p + 2]) / 3;
            if (lum < 45) continue;
            d[p] = 4; d[p + 1] = 4; d[p + 2] = 6;
            const x = idx % 512, y = (idx / 512) | 0;
            if (x > 0) stack.push(idx - 1);
            if (x < 511) stack.push(idx + 1);
            if (y > 0) stack.push(idx - 512);
            if (y < 511) stack.push(idx + 512);
          }
          tctx.putImageData(im, 0, 0);
          const outCtx = targetCanvas.getContext('2d');
          outCtx.clearRect(0, 0, 512, 512);
          outCtx.drawImage(tmp, 0, 0);
          targetTex.needsUpdate = true;
        }
        extractRegion(0, h * 0.25, w * 0.36, h * 0.55, canvasL, texL);
        extractRegion(w * 0.28, 0, w * 0.44, h * 0.55, canvasC, texC);
        extractRegion(w * 0.62, h * 0.25, w * 0.38, h * 0.55, canvasR, texR);
        const comp = createCompositePortrait(canvasL, canvasC, canvasR);
        const port = document.querySelector('#card-headbanger img');
        if (port) port.src = comp.toDataURL();
      } catch {}
    };
    img.src = 'headbanger_faces.png';
  })();

  // 2. OBJECT POOLS CHO TOÀN BỘ EFFECT SẮC LẸM (NO SPHERES, ZERO POINTLIGHT, ZERO LAG)
  let poolReady = false;
  const sawPool = [];
  const thrownHeadPool = [];
  const activeVFX = [];
  let laserGroupObj = null;
  let smashBurstObj = null;
  let lastVfxTime = -1;

  function createSawTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      ctx.save(); ctx.translate(64, 64); ctx.rotate((i * Math.PI) / 4);
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#e11d48';
      ctx.beginPath(); ctx.moveTo(28, -8); ctx.lineTo(62, 0); ctx.lineTo(28, 12); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(64, 64, 34, 0, Math.PI * 2); ctx.stroke();
    return new THREE.CanvasTexture(c);
  }
  const sawTex = createSawTex();

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 4 Đĩa Lưỡi Cưa cho M1 & [1] Head Spin
    const sawGeo = new THREE.PlaneGeometry(4.2, 4.2);
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: sawTex, color: 0xffffff, transparent: true, opacity: 0,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(sawGeo, mat);
      m.rotation.x = -Math.PI / 2;
      m.visible = false;
      api.scene.add(m);
      sawPool.push({ mesh: m, mat, busy: false });
    }

    // B) Pool 2 Đầu Ném 3D (Dùng cho [2] Head Throw — ném tối đa 2 đầu khi Rage!)
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.85 });
    for (let i = 0; i < 2; i++) {
      const hg = new THREE.Group();
      const fMat = new THREE.MeshBasicMaterial({ map: i === 0 ? texL : texR });
      const headBox = new THREE.Mesh(
        new THREE.BoxGeometry(1.05, 0.96, 0.88),
        [darkMat, darkMat, darkMat, darkMat, fMat, darkMat]
      );
      const trailMat = new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0.65, side: THREE.DoubleSide, depthWrite: false
      });
      const trail = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 2.8), trailMat);
      trail.rotation.x = -Math.PI / 2; trail.position.z = -1.4;
      hg.add(headBox, trail);
      hg.visible = false;
      api.scene.add(hg);
      thrownHeadPool.push({ group: hg, headBox, trailMat, busy: false });
    }

    // C) [3] Triple Head Laser (3 Tia Năng Lượng Trắng-Đen-Đỏ từ 3 đầu)
    const lg = new THREE.Group();
    const beamGeo = new THREE.CylinderGeometry(0.22, 0.30, 17, 6);
    beamGeo.translate(0, 8.5, 0); beamGeo.rotateX(Math.PI / 2);
    const beams = [];
    [-1.15, 0, 1.15].forEach((ox, idx) => {
      const b = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({
        color: idx === 1 ? 0xffffff : 0xd4d4d8, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending
      }));
      b.position.x = ox;
      lg.add(b);
      beams.push(b);
    });
    lg.visible = false;
    api.scene.add(lg);
    laserGroupObj = { group: lg, beams };

    // D) [4] Smash Burst Cross + Gai Đá Đen-Trắng (Cho Hit 4 & THE HEAD BANGER)
    const sb = new THREE.Group();
    const crossMat = new THREE.MeshBasicMaterial({
      color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false
    });
    const c1 = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 7.6), crossMat); c1.rotation.x = -Math.PI / 2; c1.position.y = 0.08;
    const c2 = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 1.1), crossMat); c2.rotation.x = -Math.PI / 2; c2.position.y = 0.09;
    const spikes = [];
    const spGeo = new THREE.ConeGeometry(0.38, 2.5, 4);
    const spMat = new THREE.MeshBasicMaterial({ color: 0x18181b, wireframe: false });
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Mesh(spGeo, spMat);
      const a = (i / 6) * Math.PI * 2;
      sp.position.set(Math.cos(a) * 2.8, 1.0, Math.sin(a) * 2.8);
      sp.rotation.z = (Math.random() - 0.5) * 0.4;
      sb.add(sp);
      spikes.push(sp);
    }
    sb.add(c1, c2);
    sb.visible = false;
    api.scene.add(sb);
    smashBurstObj = { group: sb, crossMat, spikes };
  }

  function spawnSawSpin(api, pos, yOffset = 2.0, scale = 1.0, color = 0xffffff, dur = 0.30) {
    ensurePools(api);
    const slot = sawPool.find(s => !s.busy) || sawPool[0];
    slot.busy = true;
    slot.mat.color.setHex(color);
    slot.mat.opacity = 0.92;
    slot.mesh.position.set(pos.x, pos.y + yOffset, pos.z);
    slot.mesh.scale.setScalar(scale);
    slot.mesh.visible = true;
    activeVFX.push({ type: 'saw', slot, age: 0, dur });
  }

  function spawnSmashCross(api, pos, color = 0xffffff) {
    ensurePools(api);
    smashBurstObj.group.position.set(pos.x, 0, pos.z);
    smashBurstObj.group.scale.setScalar(0.6);
    smashBurstObj.crossMat.color.setHex(color);
    smashBurstObj.crossMat.opacity = 0.95;
    smashBurstObj.group.visible = true;
    activeVFX.push({ type: 'smash', age: 0, dur: 0.42 });
  }

  function activateRageMode(f, api) {
    if (f.custom.rage) return;
    f.custom.rage = true;
    f.phase2 = true;
    f.maxHp += 90;
    f.hp = Math.min(f.maxHp, f.hp + 90);
    if (f.rig.rageHalos) f.rig.rageHalos.forEach(h => { h.visible = true; });
    api.AudioFX.scream();
    api.spawnRingVFX(f.pos, 0xe11d48, 0.6, 8.0, 0.45);
    api.addToast('TRIPLE RAGE MODE! (+90 HP, +12% DMG, -15% CD, Đầu Ném x2!)', '#e11d48');
    if (f.isLocal) api.sendCustomEvent({ type: 'HB_RAGE' });
  }

  function updateHBVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'saw') {
        fx.slot.mesh.rotation.z += dt * 22;
        fx.slot.mat.opacity = 0.92 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'smash') {
        smashBurstObj.group.scale.setScalar(0.6 + t * 0.9);
        smashBurstObj.crossMat.opacity = 0.95 * (1 - t);
        if (t >= 1) { smashBurstObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'thrownhead') {
        const s = fx.slot;
        s.group.position.x += fx.vx * dt;
        s.group.position.z += fx.vz * dt;
        s.headBox.rotation.y += dt * 18;
        s.headBox.rotation.x += dt * 10;

        if (!fx.hit && fx.def && s.group.position.distanceTo(fx.def.pos.clone().setY(2.2)) <= 2.2 + fx.def.cfg.hurtRadius) {
          fx.hit = true;
          const mult = fx.att.custom.rage ? 1.12 : 1.0;
          const dmg = fx.att.custom.rage ? 42 * mult : 68 * mult;
          api.AudioFX.heavyHit();
          api.applyHit(fx.att, fx.def, dmg, { stun: 0.65, kb: 9 }, 'Head Throw!');
          spawnSmashCross(api, fx.def.pos, 0xe11d48);
          if (!fx.att.custom.rage) {
            fx.att.meter = Math.min(100, fx.att.meter + 18);
            if (fx.att.meter >= 100) activateRageMode(fx.att, api);
          }
        }
        if (t >= 1 || fx.hit) {
          s.group.visible = false; s.busy = false;
          if (fx.att && fx.att.rig[fx.headKey]) fx.att.rig[fx.headKey].visible = true;
          activeVFX.splice(i, 1);
        }
      } else if (fx.type === 'laser') {
        laserGroupObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 4.3, fx.att.pos.z);
        laserGroupObj.group.rotation.y = fx.yaw;
        // 2 tia ngoài quét khép vào giữa (Triple Shot hội tụ)
        const sweep = 0.42 * (1 - Math.min(1, t * 1.4));
        laserGroupObj.beams[0].rotation.y = -sweep;
        laserGroupObj.beams[2].rotation.y = sweep;
        laserGroupObj.beams.forEach((b, bIdx) => {
          b.material.opacity = 0.92 * (1 - t);
          b.material.color.setHex(fx.att.custom.rage ? (bIdx === 1 ? 0xffffff : 0xe11d48) : (bIdx === 1 ? 0xffffff : 0xd4d4d8));
        });
        if (t >= 1) { laserGroupObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #1 (THÂN CHỮ T NGANG RỘNG, 2 CHÂN CAO KHÉP SÁT, 3 ĐẦU LƠ LỬNG)
  function buildHeadBangerRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x1b1b20,
      headColor: 0x040406,
      torsoW: 2.78, torsoH: 0.95, torsoD: 0.72,
      legW: 0.48, legH: 2.40,
      armW: 0.42, armH: 1.98,
      headSize: 0.95,
      neckHeight: 0.65,
      faceCanvas: compositeCanvas
    });

    // Kéo 2 chân sát vào chính giữa dưới thanh thân ngang chữ T (khớp 100% Ảnh #1!)
    rig.legLPivot.position.set(-0.30, rig.legH, 0);
    rig.legRPivot.position.set(0.30, rig.legH, 0);

    // Xóa hộp đầu đơn mặc định để gắn 3 CÁI ĐẦU TÁCH RỜI LƠ LỬNG!
    rig.headPivot.clear();
    rig.headPivot.position.y = rig.torsoH + 0.68;

    const darkMat = new THREE.MeshStandardMaterial({ color: 0x060608, roughness: 0.85 });
    const rageHalos = [];

    function makeFloatingHead(tex, offsetX) {
      const hg = new THREE.Group();
      hg.position.set(offsetX, 0, 0);
      const faceMat = new THREE.MeshBasicMaterial({ map: tex });
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(1.0, 0.94, 0.86),
        [darkMat, darkMat, darkMat, darkMat, faceMat, darkMat]
      );
      box.castShadow = true;

      // Viền hào quang Rage Mode (ẩn lúc thường, hiện rực đỏ-trắng khi thức tỉnh)
      const halo = new THREE.Mesh(
        new THREE.PlaneGeometry(1.32, 1.24),
        new THREE.MeshBasicMaterial({ color: 0xe11d48, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
      );
      halo.position.z = -0.46;
      halo.visible = false;
      rageHalos.push(halo);

      hg.add(box, halo);
      rig.headPivot.add(hg);
      return hg;
    }

    rig.headL = makeFloatingHead(texL, -1.04); // Đầu Trái (Mắt)
    rig.headC = makeFloatingHead(texC, 0);     // Đầu Giữa (Miệng khâu)
    rig.headR = makeFloatingHead(texR, 1.04);  // Đầu Phải (Răng nanh)
    rig.rageHalos = rageHalos;

    return rig;
  }

  // 4. ĐĂNG KÝ HEAD BANGER VÀO GAME
  registerCharacter({
    id: 'headbanger',
    name: 'Head Banger',
    role: 'Tri-Head Bruiser / Rage Awakening',
    difficulty: '★★★☆☆ (Trung bình - Căn ném đầu & Triple Slam)',
    maxHp: 1180,
    speed: 12.4,
    hurtRadius: 1.28,
    m1Range: 5.0,
    m1Damages: [24, 26, 28, 42],
    m1Cooldown: 0.42,
    meterTitle: 'CONCUSSION (100% / ≤45% HP → TRIPLE RAGE)',
    lore: 'Từng được gọi là Three-Headed Troll, Head Banger là một thực thể 3 đầu cao kều hình chữ T. Mỗi cái đầu mang một hình thái quái dị riêng (Mắt trắng, Miệng khâu, Răng nanh) có thể tách rời khỏi vai để ném đi, xoay như lưỡi cưa hoặc đập sầm xuống cùng lúc.',
    passives: [
      { name: 'Tri-Head Stance (M1 Độc Bản)', desc: 'Chiến đấu hoàn toàn bằng 3 cái đầu thay vì tay! Hit 1 (Đầu Trái húc), Hit 2 (Đầu Phải cắn), Hit 3 (Đầu Giữa xoay lưỡi cưa), Hit 4 (Cả 3 đầu đập sầm gây Stun!).' },
      { name: 'Detachable Skulls', desc: 'Khi dùng [2] Head Throw, đầu thật sự rời khỏi vai bay đi (model chỉ còn 2 đầu cho tới khi bay về!).' },
      { name: 'Triple Rage Awakening (Phase 2)', desc: 'Đạt 100% Concussion hoặc HP ≤ 45% sẽ thức tỉnh Rage Mode: hồi +90 HP, +12% Sát thương, -15% Hồi chiêu & Head Throw ném 2 đầu!' }
    ],
    m1Desc: 'Tri-Head Bang (4 Hit): Đầu Trái húc → Đầu Phải cắn → Đầu Giữa xoay cưa → Cả 3 đầu đập cùng lúc (24 → 26 → 28 → 42 DMG).',
    skills: [
      { key: '1', name: 'Head Spin', cd: 8, desc: 'Lao tới xoay tít cả 3 cái đầu như 3 lưỡi cưa đen-trắng chém 3 nhát liên tiếp (26 × 3 = 78 DMG) (Wiki).' },
      { key: '2', name: 'Head Throw', cd: 9.5, desc: 'Giật rời 1 cái đầu ném thẳng tới trước (17m), nổ xung kích chữ thập 68 DMG + Stun 0.65s (Rage Mode ném 2 đầu!) (Wiki).' },
      { key: '3', name: 'Triple Laser', cd: 11.5, desc: '3 cái đầu bắn đồng loạt 3 tia năng lượng Trắng-Đen quét hội tụ vào giữa, gây tối đa 90 DMG + Slow 30% (Wiki).' },
      { key: '4', name: 'THE HEAD BANGER', cd: 14.5, desc: 'Vồ giữ đối thủ rồi đập liên hoàn Đầu Trái → Phải → Giữa → CẢ 3 ĐẦU đập sầm gây 125 DMG (142 DMG khi Rage)!' }
    ],

    createFaceCanvas: () => compositeCanvas,
    buildRig: buildHeadBangerRig,
    slashColor: () => 0xffffff,
    getDmgMult: (att) => att.custom.rage ? 1.12 : 1.0,
    getCdMult: (att) => att.custom.rage ? 0.85 : 1.0,
    getMeterPercent: (f) => f.custom.rage ? 100 : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.rage ? 'TRIPLE RAGE MODE!' : `${Math.round(f.meter)}% CONCUSSION`,

    getM1HitOpts: (att, step) => ({
      stun: step === 4 ? 0.32 : 0.09,
      kb: step === 4 ? 10 : 2.2
    }),
    onM1Hit: (att, def, step, api) => {
      if (!att.custom.rage) {
        att.meter = Math.min(100, att.meter + (step === 4 ? 14 : 8));
        if (att.meter >= 100) activateRageMode(att, api);
      }
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.36;
      const col = att.custom.rage ? 0xe11d48 : 0xffffff;
      if (step === 3) {
        spawnSawSpin(api, att.pos, 3.8, 0.95, col, 0.28);
      } else if (step === 4) {
        setTimeout(() => {
          if (att.hp <= 0) return;
          api.AudioFX.heavyHit();
          const imp = att.pos.clone().add(new api.THREE.Vector3(Math.sin(att.yaw) * 2.5, 0, Math.cos(att.yaw) * 2.5));
          spawnSmashCross(api, imp, col);
        }, 140);
      }
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const mult = att.custom.rage ? 1.12 : 1.0;

      if (idx === 0) {
        // [1] Head Spin (3 lưỡi cưa xoay tít lao tới chém 3 hit)
        att.animAction = 'hspin';
        att.animTimer = 0.52;
        att.custom.skillAnim = 'hspin';
        att.custom.skillTime = 0;
        att.vel.x = fwd.x * 24; att.vel.z = fwd.z * 24;
        [0, 150, 300].forEach((ms, k) => {
          setTimeout(() => {
            if (att.hp <= 0) return;
            api.AudioFX.slash();
            spawnSawSpin(api, att.pos, 3.4, 1.3, att.custom.rage ? 0xe11d48 : 0xffffff, 0.24);
            if (api.isHitInCone(att, def, 5.6, -0.25)) {
              api.applyHit(att, def, 26 * mult, { kb: k === 2 ? 7 : 1.5, stun: 0.14 }, 'Head Spin');
              if (!att.custom.rage) { att.meter = Math.min(100, att.meter + 6); if (att.meter >= 100) activateRageMode(att, api); }
            }
          }, ms);
        });
      } else if (idx === 1) {
        // [2] Head Throw (Ném 1 đầu thật rời khỏi vai — Rage Mode ném 2 đầu!)
        att.animAction = 'hthrow';
        att.animTimer = 0.40;
        att.custom.skillAnim = 'hthrow';
        att.custom.skillTime = 0;
        api.AudioFX.slash();

        const throwCount = att.custom.rage ? 2 : 1;
        const headKeys = ['headL', 'headR'];
        for (let k = 0; k < throwCount; k++) {
          const slot = thrownHeadPool[k];
          if (slot.busy) continue;
          slot.busy = true;
          const hk = headKeys[k];
          if (att.rig[hk]) att.rig[hk].visible = false; // Ẩn đầu trên vai khi đang bay!

          const spread = throwCount === 2 ? (k === 0 ? -0.14 : 0.14) : 0;
          const ang = att.yaw + spread;
          slot.group.position.set(att.pos.x + Math.sin(ang) * 1.4, att.pos.y + 3.8, att.pos.z + Math.cos(ang) * 1.4);
          slot.group.rotation.y = ang;
          slot.group.visible = true;
          activeVFX.push({
            type: 'thrownhead', slot, att, def, headKey: hk,
            vx: Math.sin(ang) * 29, vz: Math.cos(ang) * 29,
            hit: false, age: 0, dur: 0.62
          });
        }
      } else if (idx === 2) {
        // [3] Triple Head Laser
        att.animAction = 'hlaser';
        att.animTimer = 0.55;
        att.custom.skillAnim = 'hlaser';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        laserGroupObj.group.position.set(att.pos.x, att.pos.y + 4.3, att.pos.z);
        laserGroupObj.group.rotation.y = att.yaw;
        laserGroupObj.group.visible = true;
        activeVFX.push({ type: 'laser', att, yaw: att.yaw, age: 0, dur: 0.52 });

        [100, 260, 420].forEach((ms) => {
          setTimeout(() => {
            if (att.hp <= 0 || !def || def.hp <= 0) return;
            if (api.isHitInCone(att, def, 16.5, 0.55)) {
              api.applyHit(att, def, 30 * mult, { slow: 2.0, slowFactor: 0.30, kb: 2 }, 'Triple Head Laser');
              if (!att.custom.rage) { att.meter = Math.min(100, att.meter + 6); if (att.meter >= 100) activateRageMode(att, api); }
            }
          }, ms);
        });
      } else if (idx === 3) {
        // [4] THE HEAD BANGER (Vồ giữ -> Đập lần lượt Đầu Trái -> Phải -> Giữa -> Cả 3 Đầu!)
        att.animAction = 'hb_lunge';
        att.animTimer = 0.45;
        att.vel.x = fwd.x * 24; att.vel.z = fwd.z * 24;
        api.AudioFX.slash();
        setTimeout(() => {
          if (att.hp <= 0 || !def || def.hp <= 0) return;
          if (att.pos.distanceTo(def.pos) <= 5.6) {
            def.grabbedTimer = 1.55;
            att.stunTimer = 1.4;
            att.custom.skillAnim = 'hb_exec';
            att.custom.skillTime = 0;
            api.addToast('THE HEAD BANGER! Đập liên hoàn 3 đầu!', '#ffffff');

            const dmgSteps = [22, 22, 26, att.custom.rage ? 72 : 55];
            [0.25, 0.55, 0.88, 1.25].forEach((delay, sIdx) => {
              setTimeout(() => {
                if (!def || def.hp <= 0) return;
                api.AudioFX.heavyHit();
                if (sIdx === 3) {
                  api.AudioFX.stomp();
                  spawnSmashCross(api, def.pos, 0xe11d48);
                } else {
                  spawnSawSpin(api, def.pos, 2.2, 0.7, 0xffffff, 0.2);
                }
                api.applyHit(att, def, dmgSteps[sIdx] * mult, {
                  kb: sIdx === 3 ? 13 : 0, stun: sIdx === 3 ? 0.4 : 0.2, ignoreBlock: true
                }, sIdx === 3 ? 'TRIPLE HEADBANG FINISHER!' : 'Head Smash');
              }, delay * 1000);
            });
          }
        }, 190);
      }
    },

    onTakeDamage: (def, att, dmg, api) => {
      if (!def.custom.rage && def.hp > 0 && def.hp <= def.maxHp * 0.45) {
        activateRageMode(def, api);
      }
    },

    onNetEvent: (f, other, payload, api) => {
      if (payload?.type === 'HB_RAGE') activateRageMode(f, api);
    },

    // ANIMATION CONTROLLER RIÊNG: ĐÁNH BẰNG 3 CÁI ĐẦU + THÂN CHỮ T ĐẬP LIÊN HOÀN
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateHBVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 2.40;
      rig.bodyPivot.position.y = baseH;

      // Reset vị trí/góc 3 đầu lơ lửng độc lập
      const rageShake = f.custom.rage ? 0.14 : 0.04;
      rig.headL.position.set(-1.04, Math.sin(timeNow * 4.2) * 0.08, 0);
      rig.headC.position.set(0, Math.sin(timeNow * 4.2 + 1.2) * 0.08, 0);
      rig.headR.position.set(1.04, Math.sin(timeNow * 4.2 + 2.4) * 0.08, 0);
      rig.headL.rotation.set(0, 0, Math.sin(timeNow * 22) * rageShake);
      rig.headC.rotation.set(0, 0, Math.cos(timeNow * 25) * rageShake);
      rig.headR.rotation.set(0, 0, Math.sin(timeNow * 20) * rageShake);

      if (f.blocking) {
        rig.armLPivot.rotation.x = -1.3; rig.armRPivot.rotation.x = -1.3;
        rig.armLPivot.rotation.z = -0.8; rig.armRPivot.rotation.z = 0.8;
        return;
      }

      // 1) Animation thực thi Ultimate THE HEAD BANGER (Đập từng đầu -> Đập 3 đầu)
      if (f.custom.skillAnim === 'hb_exec') {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (st < 1.38) {
          if (st < 0.35) {
            const p = Math.sin((st / 0.35) * Math.PI);
            rig.headL.position.z = p * 2.2; rig.headL.rotation.x = p * 0.9;
          } else if (st < 0.68) {
            const p = Math.sin(((st - 0.35) / 0.33) * Math.PI);
            rig.headR.position.z = p * 2.2; rig.headR.rotation.x = p * 0.9;
          } else if (st < 1.0) {
            const p = Math.sin(((st - 0.68) / 0.32) * Math.PI);
            rig.headC.position.z = p * 2.2; rig.headC.rotation.y = p * Math.PI * 3;
          } else {
            const p = Math.sin(((st - 1.0) / 0.38) * Math.PI);
            rig.bodyPivot.rotation.x = -0.35 + p * 1.15;
            rig.headL.position.z = p * 1.6; rig.headC.position.z = p * 1.6; rig.headR.position.z = p * 1.6;
          }
          return;
        } else {
          f.custom.skillAnim = null;
        }
      }

      // 2) Animation riêng của 4 Hit M1 (TRI-HEAD BANG — 3 ĐẦU ĐÁNH THAY TAY!)
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const pw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;

        if (s === 1) {
          // Đầu Trái lao thẳng tới húc!
          rig.bodyPivot.rotation.y = 0.25 * pw;
          rig.headL.position.z = 2.0 * pw;
          rig.headL.rotation.x = 0.65 * pw;
        } else if (s === 2) {
          // Đầu Phải lao tới cắn phập!
          rig.bodyPivot.rotation.y = -0.25 * pw;
          rig.headR.position.z = 2.0 * pw;
          rig.headR.rotation.x = 0.65 * pw;
        } else if (s === 3) {
          // Đầu Giữa xoay tít như lưỡi cưa chém xoáy!
          rig.headC.position.z = 1.8 * pw;
          rig.headC.rotation.y = p * Math.PI * 4;
        } else if (s === 4) {
          // Cả 3 đầu ngửa ra sau rồi đập sầm xuống cùng lúc!
          rig.bodyPivot.rotation.x = -0.3 + pw * 0.95;
          rig.headL.position.z = 1.5 * pw; rig.headC.position.z = 1.5 * pw; rig.headR.position.z = 1.5 * pw;
          rig.armLPivot.rotation.z = -0.5 * pw; rig.armRPivot.rotation.z = 0.5 * pw;
        }
        return;
      }

      // 3) Skill Animations (Head Spin / Head Throw / Triple Laser)
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'hspin') {
          rig.bodyPivot.rotation.x = 0.55;
          rig.headL.rotation.y = st * 28;
          rig.headC.rotation.y = -st * 30;
          rig.headR.rotation.y = st * 28;
          return;
        }
        if (f.custom.skillAnim === 'hthrow') {
          rig.bodyPivot.rotation.x = 0.35;
          rig.armLPivot.rotation.x = -1.4;
          return;
        }
        if (f.custom.skillAnim === 'hlaser') {
          rig.bodyPivot.rotation.x = -0.12;
          rig.headL.position.x = -1.25;
          rig.headR.position.x = 1.25;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 4) Idle / Run: Thân chữ T cao lêu nghêu lắc nhẹ 2 tay dài buông thõng, 3 đầu đập nhịp nhẹ
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          rig.bodyPivot.rotation.x = 0.12;
          rig.armLPivot.rotation.x = 0.25;
          rig.armRPivot.rotation.x = 0.25;
        } else {
          const bangBeat = Math.sin(timeNow * (f.custom.rage ? 9 : 4.5));
          rig.headL.rotation.x = bangBeat * 0.14;
          rig.headC.rotation.x = -bangBeat * 0.14;
          rig.headR.rotation.x = bangBeat * 0.14;
        }
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 5.5 && bot.cds[3] <= 0 && Math.random() < 0.45) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.6; return true; // THE HEAD BANGER
      }
      if (dist > 6.5 && dist < 16 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true; // Triple Laser
      }
      if (dist > 5 && dist < 16 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.0; return true; // Head Throw
      }
      if (dist < 7.2 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Head Spin
      }
      return false;
    }
  });
})();