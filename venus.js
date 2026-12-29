/* ============================================================
   THE "VENUS" INCIDENT — TUI WIKI & LORE ACCURATE (ZERO-LAG)
   Đặt cùng thư mục với Trollge.html và thêm:
   <script src="venus.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm ảnh "venus_face.png"
    vào cùng thư mục — code sẽ tự cắt nền tường đá và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ MẶT ĐỐI XỨNG CHUẨN ẢNH #2 (ĐÃ CẮT SẠCH NỀN ĐÁ) + TỰ ĐỘNG NẠP venus_face.png NẾU CÓ
  function createVenusFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    // Nền đen khớp hộp đầu (cắt bỏ hoàn toàn tường đá nâu)
    ctx.fillStyle = '#070709';
    ctx.fillRect(0, 0, 512, 512);

    // Hình khối đầu Trollface xám sáng viền đen dày
    ctx.fillStyle = '#cfc9c4';
    ctx.strokeStyle = '#040406';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(118, 44);
    ctx.quadraticCurveTo(256, 28, 394, 44);
    ctx.quadraticCurveTo(445, 110, 442, 162);
    ctx.quadraticCurveTo(482, 210, 466, 268);
    ctx.quadraticCurveTo(426, 378, 336, 448);
    ctx.quadraticCurveTo(256, 488, 176, 448);
    ctx.quadraticCurveTo(86, 378, 46, 268);
    ctx.quadraticCurveTo(30, 210, 70, 162);
    ctx.quadraticCurveTo(67, 110, 118, 44);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Nếp nhăn trán & gò má đối xứng hai bên
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    function drawSideWrinkles(dir) {
      const cx = 256;
      ctx.beginPath();
      ctx.moveTo(cx + dir * 20, 74); ctx.quadraticCurveTo(cx + dir * 100, 68, cx + dir * 140, 102);
      ctx.moveTo(cx + dir * 28, 96); ctx.quadraticCurveTo(cx + dir * 95, 92, cx + dir * 130, 118);
      ctx.moveTo(cx + dir * 155, 165); ctx.quadraticCurveTo(cx + dir * 195, 185, cx + dir * 185, 232);
      ctx.moveTo(cx + dir * 100, 325); ctx.quadraticCurveTo(cx + dir * 145, 345, cx + dir * 175, 315);
      ctx.moveTo(cx + dir * 70, 375); ctx.quadraticCurveTo(cx + dir * 120, 388, cx + dir * 145, 355);
      ctx.stroke();
    }
    drawSideWrinkles(-1);
    drawSideWrinkles(1);

    // Hai hốc mắt đen sâu nhỏ giọt mực dọc xuống
    function drawMeltingEye(cx, eyeOffsetX) {
      ctx.fillStyle = '#040406';
      ctx.beginPath();
      ctx.ellipse(cx, 188, 56, 70, 0, 0, Math.PI * 2);
      ctx.fill();

      // Vệt mực nhỏ giọt từ dưới mắt
      for (let i = -3; i <= 3; i++) {
        const dx = cx + i * 14;
        const len = 34 + (Math.abs(i) % 2) * 28 + (i === 0 ? 22 : 0);
        ctx.fillRect(dx - 4, 240, 8, len);
      }

      // Tròng trắng liếc vào trong (cross-eyed như Ảnh 2)
      ctx.fillStyle = '#ebe6e1';
      ctx.beginPath();
      ctx.arc(cx + eyeOffsetX * 8, 164, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#040406';
      ctx.beginPath();
      ctx.arc(cx - eyeOffsetX * 12, 164, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    drawMeltingEye(178, -1);
    drawMeltingEye(334, 1);

    // Miệng đen rộng kéo dài sang 2 má + cằm đen
    ctx.fillStyle = '#040406';
    ctx.beginPath();
    ctx.moveTo(68, 250);
    ctx.quadraticCurveTo(256, 330, 444, 250);
    ctx.lineTo(432, 290);
    ctx.quadraticCurveTo(375, 325, 342, 438);
    ctx.lineTo(170, 438);
    ctx.quadraticCurveTo(137, 325, 80, 290);
    ctx.closePath();
    ctx.fill();

    // 2 hàng răng chữ nhật dài thẳng đứng ở chính giữa (đặc trưng Ảnh 2 & Wiki)
    ctx.fillStyle = '#d4cec8';
    for (let i = 0; i < 6; i++) {
      const rx = 202 + i * 19;
      if (i === 3) continue; // Khe trục chia dọc giữa mặt
      ctx.fillRect(rx - 6, 304, 13, 54);
      ctx.fillRect(rx - 6, 366, 13, 54);
    }

    // Đường chia dọc đen đậm ngay chính giữa khuôn mặt (Ảnh 2)
    ctx.fillStyle = '#020203';
    ctx.fillRect(249, 30, 14, 445);

    return c;
  }

  const faceCanvas = createVenusFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);

  // Thử nạp venus_face.png nếu người dùng đặt ảnh thật cạnh file & chạy qua Web/LiveServer (tự cắt nền tường đá!)
  (function tryLoadRealFacePNG() {
    if (location.protocol === 'file:') return; // Tránh lỗi CORS tainted canvas khi mở offline file://
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const tmp = document.createElement('canvas');
        tmp.width = 512; tmp.height = 512;
        const tctx = tmp.getContext('2d');
        tctx.drawImage(img, 0, 0, 512, 512);
        const im = tctx.getImageData(0, 0, 512, 512);
        const d = im.data;
        // Flood-fill từ 4 góc để cắt sạch nền tường đá nâu bên ngoài đường viền đen của mặt!
        const visited = new Uint8Array(512 * 512);
        const stack = [0, 511, 511 * 512, 512 * 512 - 1];
        while (stack.length > 0) {
          const idx = stack.pop();
          if (visited[idx]) continue;
          visited[idx] = 1;
          const p = idx * 4;
          const lum = (d[p] + d[p + 1] + d[p + 2]) / 3;
          if (lum < 38) continue; // Gặp đường viền đen của mặt thì dừng cắt!
          d[p] = 7; d[p + 1] = 7; d[p + 2] = 9; // Biến nền ngoài thành đen trùng hộp đầu
          const x = idx % 512, y = (idx / 512) | 0;
          if (x > 0) stack.push(idx - 1);
          if (x < 511) stack.push(idx + 1);
          if (y > 0) stack.push(idx - 512);
          if (y < 511) stack.push(idx + 512);
        }
        tctx.putImageData(im, 0, 0);
        const fctx = faceCanvas.getContext('2d');
        fctx.clearRect(0, 0, 512, 512);
        fctx.drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const portrait = document.querySelector('#card-venus img');
        if (portrait) portrait.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'venus_face.png';
  })();

  // 2. TEXTURE DA MỰC ĐEN RÁCH LỘ THỊT ĐỎ & XƯƠNG (CHUẨN ẢNH #1)
  function createTornFleshSkinTex(withRibs = false) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#070607';
    ctx.fillRect(0, 0, 256, 256);

    // Các mảng vết rách lộ thịt hồng-đỏ & xương trắng ngà
    const tears = withRibs
      ? [[48, 155, 38, 28], [190, 165, 42, 34]]
      : [[70, 65, 36, 44], [175, 130, 40, 38], [95, 195, 38, 34]];

    for (const [tx, ty, rx, ry] of tears) {
      const g = ctx.createRadialGradient(tx, ty, 4, tx, ty, rx);
      g.addColorStop(0, '#450a0a');
      g.addColorStop(0.55, '#991b1b');
      g.addColorStop(0.88, '#7f1d1d');
      g.addColorStop(1, 'rgba(7,6,7,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(tx, ty, rx, ry, 0.3, 0, Math.PI * 2); ctx.fill();

      // Mảnh xương lộ bên trong vết rách
      ctx.fillStyle = '#c8ab80';
      ctx.fillRect(tx - rx * 0.35, ty - 6, rx * 0.7, 11);
    }

    if (withRibs) {
      // Hốc ngực khoét sâu lộ xương sườn ở giữa thân (Ảnh 1)
      const cg = ctx.createRadialGradient(128, 84, 8, 128, 84, 60);
      cg.addColorStop(0, '#3f0808');
      cg.addColorStop(0.7, '#7f1d1d');
      cg.addColorStop(1, '#070607');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.ellipse(128, 86, 52, 58, 0, 0, Math.PI * 2); ctx.fill();

      // Xương ức & xương sườn 2 bên
      ctx.fillStyle = '#cfb284';
      ctx.fillRect(122, 36, 12, 92);
      for (let r = 0; r < 5; r++) {
        const ry = 44 + r * 17;
        ctx.fillRect(88, ry, 34, 8);
        ctx.fillRect(134, ry, 34, 8);
      }
    }
    return new THREE.CanvasTexture(c);
  }

  const limbFleshTex = createTornFleshSkinTex(false);
  const torsoRibsTex = createTornFleshSkinTex(true);

  // 3. OBJECT POOLS CHO CÁC SKILL ĐỘC LẠ (ZERO-LAG, NO SPHERES)
  let poolReady = false;
  const activeVFX = [];
  const bonePool = [];
  let jawTrapObj = null;
  let tentacleObj = null;
  let mouthRoomObj = null;
  let resetExplodeObj = null;
  let lastVfxTime = -1;

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 16 gai xương trắng ngà & mảnh thịt đỏ
    const boneGeo = new THREE.ConeGeometry(0.16, 1.15, 4);
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xd6b88a : 0x991b1b, transparent: true, opacity: 0
      });
      const m = new THREE.Mesh(boneGeo, mat);
      m.visible = false;
      api.scene.add(m);
      bonePool.push({ mesh: m, mat, busy: false });
    }

    // B) [1] Flesh Bite / Paralyze: Hàm Răng Đen-Trắng Khổng Lồ đớp sập!
    const jGroup = new THREE.Group();
    const jawBlackMat = new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.8 });
    const toothMat = new THREE.MeshBasicMaterial({ color: 0xe7e5e4 });
    const upperJaw = new THREE.Group();
    const lowerJaw = new THREE.Group();
    const uBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.45, 2.2), jawBlackMat);
    const lBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.45, 2.2), jawBlackMat);
    upperJaw.add(uBase); lowerJaw.add(lBase);
    for (let t = -2; t <= 2; t++) {
      const ut = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.75, 4), toothMat);
      ut.rotation.x = Math.PI; ut.position.set(t * 0.48, -0.5, 0.85);
      upperJaw.add(ut);
      const lt = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.75, 4), toothMat);
      lt.position.set(t * 0.48, 0.5, 0.85);
      lowerJaw.add(lt);
    }
    upperJaw.position.y = 3.2; lowerJaw.position.y = 0.4;
    jGroup.add(upperJaw, lowerJaw);
    jGroup.visible = false;
    api.scene.add(jGroup);
    jawTrapObj = { group: jGroup, upper: upperJaw, lower: lowerJaw };

    // C) [2] Clone Tool: Xúc tu Mực-Thịt vươn ra chạm sao chép đối thủ
    const tGroup = new THREE.Group();
    const tCore = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.28, 1),
      new THREE.MeshBasicMaterial({ color: 0x7f1d1d })
    );
    const tTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 1.1, 4),
      new THREE.MeshBasicMaterial({ color: 0xd6b88a })
    );
    tTip.rotation.x = Math.PI / 2;
    tGroup.add(tCore, tTip);
    tGroup.visible = false;
    api.scene.add(tGroup);
    tentacleObj = { group: tGroup, core: tCore, tip: tTip };

    // D) [4] Mouth Room + Mouth Teeth Ultimate (4 bức tường hàm răng bao vây + Hàm Răng Khổng Lồ từ trên trời giáng xuống!)
    const mrGroup = new THREE.Group();
    const wallMat = new THREE.MeshBasicMaterial({
      color: 0x050507, transparent: true, opacity: 0.82, side: THREE.DoubleSide
    });
    const wallFrameMat = new THREE.MeshBasicMaterial({ color: 0x991b1b, wireframe: true });
    const roomBox = new THREE.Group();
    const wallPositions = [[0, -4.2, 0], [0, 4.2, 0], [-4.2, 0, Math.PI / 2], [4.2, 0, Math.PI / 2]];
    wallPositions.forEach(([wx, wz, rotY]) => {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 5.2), wallMat);
      w.position.set(wx, 2.6, wz); w.rotation.y = rotY;
      const wf = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 5.2), wallFrameMat);
      wf.position.copy(w.position); wf.rotation.y = rotY;
      // Răng chữ nhật trắng gắn dọc tường Mouth Room
      for (let r = -3; r <= 3; r++) {
        const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.5, 0.2), toothMat);
        tooth.position.set(wx + (rotY === 0 ? r * 1.1 : 0), 0.75, wz + (rotY !== 0 ? r * 1.1 : 0));
        tooth.rotation.y = rotY;
        roomBox.add(tooth);
      }
      roomBox.add(w, wf);
    });

    // Hàm răng khổng lồ giáng từ trên trời xuống giữa Mouth Room
    const skyMouth = new THREE.Group();
    const smJaw = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.4, 5.6), jawBlackMat);
    skyMouth.add(smJaw);
    for (let x = -2; x <= 2; x++) {
      for (let z = -2; z <= 2; z++) {
        if (Math.abs(x) < 2 && Math.abs(z) < 2) continue;
        const t = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.6, 4), toothMat);
        t.rotation.x = Math.PI; t.position.set(x * 1.1, -1.35, z * 1.1);
        skyMouth.add(t);
      }
    }
    skyMouth.position.y = 14;
    mrGroup.add(roomBox, skyMouth);
    mrGroup.visible = false;
    api.scene.add(mrGroup);
    mouthRoomObj = { group: mrGroup, roomBox, skyMouth, wallMat };

    // E) [3] RESET Explode Burst (Vụ nổ xương thịt khi dùng RESET lần 4)
    const reGroup = new THREE.Group();
    const reMat = new THREE.MeshBasicMaterial({ color: 0x991b1b, side: THREE.DoubleSide, transparent: true, opacity: 0, wireframe: true });
    const reShell = new THREE.Mesh(new THREE.OctahedronGeometry(1.0, 0), reMat);
    reGroup.add(reShell);
    reGroup.visible = false;
    api.scene.add(reGroup);
    resetExplodeObj = { group: reGroup, mat: reMat };
  }

  function spawnBoneShards(api, pos, count = 7) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const b = bonePool.find(s => !s.busy);
      if (!b) break;
      b.busy = true;
      b.mat.opacity = 0.95;
      const a = Math.random() * Math.PI * 2;
      b.mesh.position.set(pos.x, pos.y + 1.5, pos.z);
      b.mesh.rotation.set(Math.random(), a, Math.random());
      b.mesh.visible = true;
      activeVFX.push({
        type: 'bone', slot: b,
        vx: Math.cos(a) * (7 + Math.random() * 6),
        vy: 4 + Math.random() * 6,
        vz: Math.sin(a) * (7 + Math.random() * 6),
        age: 0, dur: 0.45
      });
    }
  }

  function updateVenusVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'bone') {
        fx.slot.mesh.position.x += fx.vx * dt;
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.position.z += fx.vz * dt;
        fx.vy -= 18 * dt;
        fx.slot.mesh.rotation.x += dt * 10;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'jaw') {
        const snap = Math.sin(Math.min(1, t * 1.5) * Math.PI);
        jawTrapObj.upper.position.y = 3.2 - snap * 1.3;
        jawTrapObj.lower.position.y = 0.4 + snap * 1.1;
        if (t >= 1) { jawTrapObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'tentacle') {
        const reach = 12.5;
        const distNow = fx.hit ? reach * (1 - t) : reach * Math.min(1, t * 2.2);
        const startPos = new api.THREE.Vector3(fx.att.pos.x, fx.att.pos.y + 1.8, fx.att.pos.z);
        const tipPos = startPos.clone().add(new api.THREE.Vector3(Math.sin(fx.yaw) * distNow, 0, Math.cos(fx.yaw) * distNow));
        tentacleObj.tip.position.copy(tipPos);
        tentacleObj.tip.rotation.y = fx.yaw;
        const mid = startPos.clone().add(tipPos).multiplyScalar(0.5);
        tentacleObj.core.position.copy(mid);
        tentacleObj.core.rotation.set(0, fx.yaw, 0);
        tentacleObj.core.scale.set(1, 1, Math.max(0.2, distNow));

        if (!fx.hit && fx.def && tipPos.distanceTo(fx.def.pos.clone().setY(1.8)) <= 2.4 + fx.def.cfg.hurtRadius) {
          fx.hit = true;
          gainToolStack(fx.att, fx.def, api);
          const bonus = fx.att.custom.assimilated ? 35 : 0;
          const mimicName = getMimicName(fx.def.charId);
          api.applyHit(fx.att, fx.def, 48 + bonus, {
            kb: 5, slow: 1.5, slowFactor: 0.25, bleed: fx.def.charId === 'happiness' ? 2.5 : 0
          }, `Clone Tool: ${mimicName}`);
          spawnBoneShards(api, fx.def.pos, 6);
        }
        if (t >= 1) { tentacleObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'mouthroom') {
        if (t < 0.65) {
          // Giai đoạn nhốt trong Mouth Room & hàm răng trên trời chuẩn bị rơi
          const dropWarn = t / 0.65;
          mouthRoomObj.wallMat.opacity = 0.82;
          mouthRoomObj.skyMouth.position.y = 14 - dropWarn * 2.5;
          // Giữ nạn nhân ở trong phạm vi Mouth Room (tường răng cưa)
          if (fx.def && fx.center.distanceTo(fx.def.pos) > 3.6 && fx.center.distanceTo(fx.def.pos) < 6.5) {
            const back = fx.def.pos.clone().sub(fx.center).normalize().multiplyScalar(3.5);
            fx.def.pos.x = fx.center.x + back.x;
            fx.def.pos.z = fx.center.z + back.z;
          }
        } else {
          // Hàm răng khổng lồ giáng sầm xuống nghiền nát!
          const slamT = (t - 0.65) / 0.35;
          mouthRoomObj.skyMouth.position.y = Math.max(1.4, 11.5 - Math.min(1, slamT * 3.0) * 10.1);
          if (!fx.crushed && slamT >= 0.32) {
            fx.crushed = true;
            api.AudioFX.stomp();
            api.spawnRingVFX(fx.center, 0x991b1b, 0.8, 7.2, 0.45);
            spawnBoneShards(api, fx.center, 12);
            if (fx.def && fx.center.distanceTo(fx.def.pos) <= 5.8) {
              const mult = fx.att.custom.assimilated ? 1.12 : 1.0;
              api.applyHit(fx.att, fx.def, 115 * mult, {
                stun: 0.6, bleed: 3.0, kb: 8, ignoreBlock: true
              }, 'Mouth Room: Abyssal Jaw!');
            }
          }
          mouthRoomObj.wallMat.opacity = 0.82 * (1 - slamT);
        }
        if (t >= 1) { mouthRoomObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'resetboom') {
        resetExplodeObj.group.scale.setScalar(1 + t * 7.5);
        resetExplodeObj.group.rotation.y += dt * 9;
        resetExplodeObj.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { resetExplodeObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  function getMimicName(enemyId) {
    if (enemyId === 'happiness') return 'Borrowed Knife';
    if (enemyId === 'tallguy') return 'Copied Ink Tendril';
    if (enemyId === 'solargod') return 'Stolen Solar Flare';
    if (enemyId === 'errorgod') return 'Glitch Assimilation';
    return 'Cannibal Bite';
  }

  function gainToolStack(f, other, api) {
    if (f.custom.assimilated) return;
    f.custom.tools = Math.min(5, (f.custom.tools || 0) + 1);
    f.meter = (f.custom.tools / 5) * 100;
    if (f.custom.tools >= 5) {
      f.custom.assimilated = true;
      f.phase2 = true;
      f.maxHp += 120;
      f.hp = Math.min(f.maxHp, f.hp + 120);
      api.AudioFX.scream();
      api.spawnRingVFX(f.pos, 0x991b1b, 0.5, 6.8, 0.45);
      api.addToast('ASSIMILATED (5/5 TOOLS)! +120 Max HP & +12% Sát thương!', '#f43f5e');
      if (f.isLocal) api.sendCustomEvent({ type: 'VENUS_ASSIMILATE' });
    }
  }

  // 4. BUILD MODEL 3D CHUẨN ẢNH #1 (MỰC ĐEN RÁCH LỘ THỊT XƯƠNG + LỒNG NGỰC SƯỜN + CỤT TAY PHẢI)
  function buildVenusRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x070607,
      headColor: 0x070709,
      torsoW: 1.28, torsoH: 1.38, torsoD: 0.70,
      legW: 0.56, legH: 1.36,
      armW: 0.52, armH: 1.34,
      headSize: 1.06,
      neckHeight: 0.48,
      faceCanvas
    });

    const torsoMat = new THREE.MeshStandardMaterial({ map: torsoRibsTex, roughness: 0.85 });
    const limbMat = new THREE.MeshStandardMaterial({ map: limbFleshTex, roughness: 0.85 });

    // Áp vật liệu lồng ngực xương sườn lên thân
    rig.bodyPivot.traverse((o) => {
      if (o.isMesh && o.parent === rig.bodyPivot) o.material = torsoMat;
    });
    // Áp vật liệu rách lộ thịt xương lên tay nguyên & 2 chân
    rig.armLPivot.traverse((o) => { if (o.isMesh) o.material = limbMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = limbMat; });
    rig.legRPivot.traverse((o) => { if (o.isMesh) o.material = limbMat; });

    // CẮT CỤT CÁNH TAY PHẢI (Bên phải màn hình = +X = armRPivot trong R6BaseRig, đúng Ảnh #1!)
    rig.armRPivot.clear();
    const stumpMat = new THREE.MeshStandardMaterial({ map: limbFleshTex, roughness: 0.85 });
    const stump = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.58, 0.52), stumpMat);
    stump.position.y = -0.24;
    stump.castShadow = true;
    const rawMeat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.16, 0.14, 6),
      new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.7 })
    );
    rawMeat.position.y = -0.55;
    const boneTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.09, 0.34, 5),
      new THREE.MeshStandardMaterial({ color: 0xd6b88a, roughness: 0.5 })
    );
    boneTip.rotation.x = Math.PI;
    boneTip.position.y = -0.68;
    rig.armRPivot.add(stump, rawMeat, boneTip);

    // Đổi texture đầu sang faceTex để hỗ trợ tự động cập nhật nếu nạp venus_face.png
    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) {
        o.material[4].map = faceTex;
        o.material[4].needsUpdate = true;
      }
    });

    return rig;
  }

  // 5. ĐĂNG KÝ NHÂN VẬT VENUS VÀO ENGINE
  registerCharacter({
    id: 'venus',
    name: 'Venus',
    role: 'Mimic Horror / Risk-Heal',
    difficulty: '★★★★☆ (Khó - Sao chép & Căn nổ RESET)',
    maxHp: 1060,
    speed: 13.5,
    hurtRadius: 1.08,
    m1Range: 4.5,
    m1Damages: [23, 25, 28, 38],
    m1Cooldown: 0.37,
    meterTitle: 'CLONED TOOLS (0/5) | RESET INSTABILITY',
    lore: 'Được tạo ra từ Acid Cup, Venus là một thực thể kinh dị mang thân xác mực đen bị xé nát lộ cả xương sườn và mất một cánh tay. Hắn sao chép vũ khí và năng lực của nạn nhân để hoàn thiện cơ thể, đồng thời có thể "RESET" cơ thể bằng cách co giật dữ dội — nhưng lạm dụng quá mức sẽ phát nổ.',
    passives: [
      { name: 'Clone Their Tool (Wiki)', desc: 'Dùng [2] hoặc trúng đủ 4 hit M1 để tích Tool Stacks (tối đa 5). Đạt 5/5 kích hoạt Assimilated Form: +120 Max HP, +120 HP & +12% Sát thương!' },
      { name: 'Unstable RESET (Wiki)', desc: 'Mỗi lần dùng [3] RESET hồi +110 HP và tăng +25% Instability. Dùng ở 100% Instability (lần 4) sẽ PHÁT NỔ gây 140 DMG lên bản thân & 160 DMG diện rộng!' },
      { name: 'Severed Anatomy', desc: 'Chiến đấu với 1 tay lành lặn & hàm răng chữ nhật; cú cắn M1 Hit 3 hút nhẹ +8 HP và Hit 4 bắn gai xương gây Bleed.' }
    ],
    m1Desc: 'Ruptured Flesh & Bite (4 Hit): Cào tay trái → Vả xương → Cắn hút +8 HP → Húc lồng ngực xương sườn (23 → 25 → 28 → 38 DMG).',
    skills: [
      { key: '1', name: 'Flesh Bite', cd: 8, desc: 'Gồng cứng rồi lao đớp bằng Hàm Răng Khổng Lồ 3D: gây 78 DMG, Paralyze 0.85s và hồi +25 HP (Wiki).' },
      { key: '2', name: 'Clone Tool', cd: 9.5, desc: 'Phóng xúc tu thịt-mực sao chép chiêu của đối thủ (+1 Tool Stack), gây 48 DMG (83 DMG khi Assimilated) & hiệu ứng theo phe địch (Wiki).' },
      { key: '3', name: 'RESET', cd: 11, desc: 'Co giật "tweaking" hồi +110 HP (+25% Instability). Ở lần 4 (100%) sẽ PHÁT NỔ 160 DMG xung quanh (tự mất 140 HP) (Wiki)!' },
      { key: '4', name: 'Mouth Room', cd: 15, desc: 'Nhốt địch vào Khối Phòng Răng Cưa 4 mặt (Mouth Room) rồi giáng Hàm Răng Từ Trên Trời xuống nghiền nát 115 DMG + Bleed (Wiki)!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildVenusRig,
    slashColor: () => 0x991b1b,
    getDmgMult: (att) => att.custom.assimilated ? 1.12 : 1.0,
    getMeterPercent: (f) => Math.round(f.custom.instability || 0),
    getMeterLabel: (f) => `Tools: ${f.custom.tools || 0}/5 | Nổ: ${f.custom.instability || 0}%`,

    getM1HitOpts: (att, step) => ({
      bleed: step === 4 ? 2.5 : 0,
      stun: step === 4 ? 0.28 : 0.08,
      kb: step === 4 ? 8.5 : 2.0
    }),
    onM1Hit: (att, def, step, api) => {
      if (step === 3) att.hp = Math.min(att.maxHp, att.hp + 8);
      if (step === 4) gainToolStack(att, def, api);
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.34;
      if (step === 4) spawnBoneShards(api, att.pos, 6);
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const mult = att.custom.assimilated ? 1.12 : 1.0;

      if (idx === 0) {
        // [1] Flesh Bite / Paralyze
        att.animAction = 'bite';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'bite';
        att.custom.skillTime = 0;
        att.vel.x = fwd.x * 20; att.vel.z = fwd.z * 20;
        setTimeout(() => {
          if (att.hp <= 0) return;
          const bitePos = att.pos.clone().addScaledVector(fwd, 2.4);
          jawTrapObj.group.position.set(bitePos.x, 0, bitePos.z);
          jawTrapObj.group.rotation.y = att.yaw;
          jawTrapObj.group.visible = true;
          activeVFX.push({ type: 'jaw', age: 0, dur: 0.42 });
          api.AudioFX.heavyHit();
          if (def && bitePos.distanceTo(def.pos) <= 4.4) {
            api.applyHit(att, def, 78 * mult, { stun: 0.85, kb: 4 }, 'Flesh Bite (Paralyze!)');
            att.hp = Math.min(att.maxHp, att.hp + 25);
            spawnBoneShards(api, def.pos, 6);
          }
        }, 160);
      } else if (idx === 1) {
        // [2] Clone Tool (Xúc tu sao chép)
        att.animAction = 'clone';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'clone';
        att.custom.skillTime = 0;
        api.AudioFX.ink();
        tentacleObj.group.visible = true;
        activeVFX.push({ type: 'tentacle', att, def, yaw: att.yaw, hit: false, age: 0, dur: 0.48 });
      } else if (idx === 2) {
        // [3] RESET (Tweaking Heal + Nổ ở 100% Instability)
        att.animAction = 'reset';
        att.animTimer = 0.72;
        att.custom.skillAnim = 'reset';
        att.custom.skillTime = 0;
        att.custom.instability = (att.custom.instability || 0) + 25;

        if (att.custom.instability >= 100) {
          att.custom.instability = 0;
          api.AudioFX.stomp();
          api.AudioFX.scream();
          resetExplodeObj.group.position.set(att.pos.x, 1.5, att.pos.z);
          resetExplodeObj.group.visible = true;
          activeVFX.push({ type: 'resetboom', age: 0, dur: 0.48 });
          spawnBoneShards(api, att.pos, 14);
          api.spawnRingVFX(att.pos, 0x991b1b, 0.5, 8.2, 0.45);

          // Tự gây 140 DMG (giữ tối thiểu 1 HP) & nổ 160 DMG diện rộng!
          att.hp = Math.max(1, att.hp - 140);
          api.addToast('RESET OVERLOAD! PHÁT NỔ XƯƠNG THỊT!', '#ef4444');
          if (def && att.pos.distanceTo(def.pos) <= 7.8) {
            api.applyHit(att, def, 160, { kb: 14, stun: 0.65, bleed: 3.0, ignoreBlock: true }, 'RESET EXPLOSION!');
          }
        } else {
          api.AudioFX.phone();
          att.hp = Math.min(att.maxHp, att.hp + 110);
          api.spawnRingVFX(att.pos, 0xd6b88a, 0.3, 3.2, 0.4);
          api.addToast(`RESET: +110 HP (Instability: ${att.custom.instability}%)`, '#facc15');
        }
      } else if (idx === 3) {
        // [4] Mouth Room + Mouth Teeth Ultimate
        att.animAction = 'mroom';
        att.animTimer = 0.60;
        att.custom.skillAnim = 'mroom';
        att.custom.skillTime = 0;
        api.AudioFX.stomp();
        const center = (def && att.pos.distanceTo(def.pos) <= 13)
          ? def.pos.clone()
          : att.pos.clone().addScaledVector(fwd, 5.5);
        center.y = 0;
        mouthRoomObj.group.position.copy(center);
        mouthRoomObj.group.visible = true;
        activeVFX.push({ type: 'mouthroom', att, def, center, crushed: false, age: 0, dur: 1.55 });
        api.addToast('MOUTH ROOM! Hàm răng từ trên trời sắp giáng xuống!', '#f43f5e');
        if (att.isLocal) api.sendCustomEvent({ type: 'MOUTH_ROOM', pos: center.toArray() });
      }
    },

    onTakeDamage: (def, att, dmg, api) => {
      // Nếu mất máu dưới 40% lần đầu tự kích hoạt cảnh báo Tweaking
      if (!def.custom.lowWarn && def.hp > 0 && def.hp <= def.maxHp * 0.40) {
        def.custom.lowWarn = true;
        api.addToast('Venus HP thấp! Dùng [3] RESET để hồi máu!', '#facc15');
      }
    },

    onNetEvent: (f, other, payload, api) => {
      if (payload?.type === 'VENUS_ASSIMILATE' && !f.custom.assimilated) {
        f.custom.assimilated = true; f.phase2 = true; f.maxHp += 120; f.hp = Math.min(f.maxHp, f.hp + 120);
      } else if (payload?.type === 'MOUTH_ROOM' && payload.pos) {
        ensurePools(api);
        const center = new api.THREE.Vector3().fromArray(payload.pos);
        mouthRoomObj.group.position.copy(center);
        mouthRoomObj.group.visible = true;
        activeVFX.push({ type: 'mouthroom', att: f, def: other, center, crushed: true, age: 0, dur: 1.55 });
      }
    },

    // ANIMATION CONTROLLER RIÊNG (Cụt 1 tay, đầu lắc giật Tweaking, Cắn & Húc xương sườn)
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateVenusVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 1.36;
      rig.bodyPivot.position.y = baseH;

      // Mỏm tay cụt luôn giật nhẹ đau đớn
      rig.armRPivot.rotation.z = 0.25 + Math.sin(timeNow * 8) * 0.08;

      if (f.blocking) {
        rig.armLPivot.rotation.x = -1.35;
        rig.armLPivot.rotation.z = -0.5;
        return;
      }

      // 1) Animation 4 Hit M1 (1 tay trái + Cắn + Húc lồng ngực xương sườn)
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const sw = Math.sin(p * Math.PI);
        const s = f.custom.m1Step;

        if (s === 1) {
          rig.bodyPivot.rotation.y = -0.6 * sw;
          rig.armLPivot.rotation.x = -1.6 * sw;
          rig.armLPivot.rotation.z = -0.6 * sw;
        } else if (s === 2) {
          rig.bodyPivot.rotation.y = 0.7 * sw;
          rig.armLPivot.rotation.x = -1.3;
          rig.armLPivot.rotation.z = 0.8 * sw;
        } else if (s === 3) {
          // Chúi đầu & thân tới trước CẮN!
          rig.bodyPivot.rotation.x = 0.52 * sw;
          rig.headPivot.rotation.x = 0.35 * sw;
          rig.armLPivot.rotation.x = 0.4;
        } else if (s === 4) {
          // Húc mạnh lồng ngực xương sườn về phía trước
          rig.bodyPivot.rotation.x = -0.25 + 0.7 * sw;
          rig.armLPivot.rotation.x = 0.6;
        }
        return;
      }

      // 2) Animation 4 Skill
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'bite') {
          rig.bodyPivot.rotation.x = 0.58;
          rig.headPivot.rotation.x = -0.25 + Math.sin(st * 30) * 0.25;
          return;
        }
        if (f.custom.skillAnim === 'clone') {
          rig.armLPivot.rotation.x = -1.65;
          rig.bodyPivot.rotation.y = -0.4;
          return;
        }
        if (f.custom.skillAnim === 'reset') {
          // "Tweaking": Toàn thân & đầu co giật điên cuồng!
          rig.bodyPivot.rotation.z = Math.sin(timeNow * 55) * 0.22;
          rig.headPivot.rotation.z = Math.cos(timeNow * 68) * 0.38;
          rig.headPivot.rotation.y = Math.sin(timeNow * 45) * 0.32;
          rig.armLPivot.rotation.x = -2.1 + Math.sin(timeNow * 40) * 0.5;
          return;
        }
        if (f.custom.skillAnim === 'mroom') {
          rig.armLPivot.rotation.x = -2.6;
          rig.bodyPivot.rotation.x = -0.2;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Idle / Run quái dị (đầu nghiêng & rung nhẹ kiểu xác sống mực đen)
      rig.headPivot.rotation.z = Math.sin(timeNow * 7.5) * 0.08;
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          rig.bodyPivot.rotation.x = 0.26;
          rig.armLPivot.rotation.x = -0.4;
        } else {
          rig.bodyPivot.rotation.x = 0.10;
          rig.armLPivot.rotation.x = -0.15 + Math.sin(timeNow * 2.5) * 0.08;
        }
      }
    },

    updateAI: (bot, target, dist) => {
      if (bot.hp < bot.maxHp * 0.58 && (bot.custom.instability || 0) < 75 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true; // RESET hồi máu
      }
      if (dist < 11 && bot.cds[3] <= 0 && Math.random() < 0.42) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.5; return true; // Mouth Room
      }
      if (dist < 11 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.0; return true; // Clone Tool
      }
      if (dist < 6.0 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Flesh Bite
      }
      return false;
    }
  });
})();