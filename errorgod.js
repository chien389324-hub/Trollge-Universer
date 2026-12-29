/* ============================================================
   THE "ERROR GOD" INCIDENT — FULL REWORK (FACE, MODEL, WIKI KIT & ANIMS)
   Đặt cùng thư mục với Trollge.html (thay thế hoàn toàn file errorgod.js cũ)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT HẠT NHIỄU ĐEN TRẮNG MẮT TRỪNG (SÁT ẢNH BẠN GỬI NHẤT)
  function createErrorGodFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#020203';
    ctx.fillRect(0, 0, 512, 512);

    // Tạo vùng hạt nhiễu trắng kiểu ảnh scan kinh dị (stipple grain)
    function stippleEllipse(cx, cy, rx, ry, density, color) {
      ctx.fillStyle = color;
      for (let i = 0; i < density; i++) {
        const ang = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random());
        const x = cx + Math.cos(ang) * rx * r;
        const y = cy + Math.sin(ang) * ry * r;
        const sz = 2 + Math.random() * 4.5;
        ctx.fillRect(x, y, sz, sz);
      }
    }

    function stippleArc(cx, cy, rx, ry, a0, a1, thickness, count, color) {
      ctx.fillStyle = color;
      for (let i = 0; i < count; i++) {
        const a = a0 + Math.random() * (a1 - a0);
        const off = (Math.random() - 0.5) * thickness;
        const x = cx + Math.cos(a) * (rx + off);
        const y = cy + Math.sin(a) * (ry + off);
        ctx.fillRect(x, y, 3 + Math.random() * 4, 3 + Math.random() * 4);
      }
    }

    // Viền đầu sọ Trollge hạt trắng & nếp nhăn trán
    stippleArc(256, 252, 212, 205, 0, Math.PI * 2, 16, 1600, '#f4f4f5');
    stippleEllipse(256, 98, 128, 36, 750, '#e4e4e7');
    stippleEllipse(256, 118, 96, 16, 400, '#050507');

    // Hốc mắt đen sâu thẳm
    ctx.fillStyle = '#020203';
    ctx.beginPath();
    ctx.ellipse(172, 185, 62, 52, 0, 0, Math.PI * 2);
    ctx.ellipse(340, 185, 62, 52, 0, 0, Math.PI * 2);
    ctx.fill();

    // Đôi mắt mở to trừng trừng (Hyper-realistic staring eyes)
    function drawStaringEye(cx, cy) {
      ctx.fillStyle = '#f4f4f5';
      ctx.beginPath(); ctx.ellipse(cx, cy, 42, 32, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#71717a';
      ctx.beginPath(); ctx.ellipse(cx, cy, 42, 32, 0, 0, Math.PI * 2); ctx.lineWidth = 4; ctx.stroke();

      // Đồng tử đen đặc to & 2 đốm sáng trắng li ti
      ctx.fillStyle = '#030304';
      ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(cx - 7, cy - 7, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 8, cy - 6, 2.4, 0, Math.PI * 2); ctx.fill();
    }
    drawStaringEye(174, 180);
    drawStaringEye(338, 180);

    // Sống mũi & gò má hạt trắng
    stippleEllipse(256, 224, 24, 38, 420, '#f4f4f5');
    stippleEllipse(256, 256, 42, 15, 320, '#e4e4e7');
    stippleArc(256, 232, 165, 115, 2.6, 3.5, 20, 480, '#f4f4f5');
    stippleArc(256, 232, 165, 115, -0.35, 0.55, 20, 480, '#f4f4f5');

    // Khoang miệng đen rộng ngoác & viền cằm hạt trắng
    ctx.fillStyle = '#020203';
    ctx.beginPath();
    ctx.moveTo(86, 275);
    ctx.quadraticCurveTo(256, 338, 426, 275);
    ctx.quadraticCurveTo(400, 442, 256, 445);
    ctx.quadraticCurveTo(112, 442, 86, 275);
    ctx.fill();

    // Hai hàng răng dọc lởm chởm hạt trắng (đặc trưng ảnh bạn gửi)
    for (let i = 0; i < 12; i++) {
      const t = i / 11;
      const tx = 118 + t * 276;
      const curve = Math.sin(t * Math.PI) * 26;
      stippleEllipse(tx, 314 + curve * 0.7, 8, 22, 110, '#f4f4f5');
      stippleEllipse(tx, 384 + curve * 0.85, 8, 22, 110, '#e4e4e7');
    }
    stippleArc(256, 305, 160, 145, 0.35, Math.PI - 0.35, 16, 700, '#f4f4f5');

    return c;
  }

  // Mặt Duality cho dạng biến hình Error God:C (Nửa trái Sáng Trắng, nửa phải Đen Kịt)
  function createDualityFaceCanvas(baseCanvas) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.drawImage(baseCanvas, 0, 0);
    // Đảo màu nửa trái sang trắng sáng (Essence of Duality)
    const img = ctx.getImageData(0, 0, 256, 512);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      d[i] = 255 - d[i];
      d[i + 1] = 255 - d[i + 1];
      d[i + 2] = 255 - d[i + 2];
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  // 2. VÂN THỊT/KIM LOẠI RỈ SÉT CHO TAY PHẢI & CHÂN PHẢI (WIKI)
  function createRustTex() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#571911';
    ctx.fillRect(0, 0, 256, 256);
    const tones = ['#7c2d12', '#45120b', '#9a3412', '#5c4033', '#2d110c', '#881337'];
    for (let i = 0; i < 220; i++) {
      ctx.fillStyle = tones[Math.floor(Math.random() * tones.length)];
      ctx.globalAlpha = 0.35 + Math.random() * 0.5;
      ctx.fillRect(Math.random() * 244, Math.random() * 244, 6 + Math.random() * 26, 6 + Math.random() * 22);
    }
    ctx.globalAlpha = 1;
    return new THREE.CanvasTexture(c);
  }

  function createAxeSlashTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(220, 38, 38, 0.9)';
    ctx.beginPath();
    ctx.arc(64, 64, 60, -Math.PI * 0.72, Math.PI * 0.16);
    ctx.arc(64, 64, 34, Math.PI * 0.16, -Math.PI * 0.72, true);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.arc(64, 64, 56, -Math.PI * 0.65, Math.PI * 0.1);
    ctx.arc(64, 64, 48, Math.PI * 0.1, -Math.PI * 0.65, true);
    ctx.closePath(); ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  const faceCanvas = createErrorGodFaceCanvas();
  const dualityCanvas = createDualityFaceCanvas(faceCanvas);
  const faceTexNormal = new THREE.CanvasTexture(faceCanvas);
  const faceTexDuality = new THREE.CanvasTexture(dualityCanvas);
  const rustTex = createRustTex();
  const axeSlashTex = createAxeSlashTex();

  // 3. OBJECT POOLS CHO TOÀN BỘ SKILL CHUẨN WIKI (ZERO-LAG, NO SPHERES)
  let poolReady = false;
  const slashPool = [];
  const shardPool = [];
  const activeVFX = [];
  let voidBangObj = null;
  let voidFloorObj = null;
  let errorClapObj = null;
  let timeStopObj = null;
  let lastVfxTime = -1;

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 6 Lưỡi chém Error Axe
    const slashGeo = new THREE.PlaneGeometry(5.2, 5.2);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: axeSlashTex, color: 0xffffff, transparent: true, opacity: 0,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const m = new THREE.Mesh(slashGeo, mat);
      const holder = new THREE.Group();
      holder.add(m); holder.visible = false;
      api.scene.add(holder);
      slashPool.push({ holder, mesh: m, mat, busy: false });
    }

    // B) Pool 20 Mảnh Glitch sắc nhọn
    const gGeo = new THREE.BoxGeometry(0.18, 0.18, 0.85);
    for (let i = 0; i < 20; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xef4444 : (i % 3 === 1 ? 0xffffff : 0x18181b),
        transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(gGeo, mat);
      m.visible = false;
      api.scene.add(m);
      shardPool.push({ mesh: m, mat, busy: false });
    }

    // C) [1] Void Bang (Vụ nổ Hư Không Đen-Đỏ sắc nhọn hình sao)
    const vbGroup = new THREE.Group();
    const vbDarkMat = new THREE.MeshBasicMaterial({
      color: 0x050508, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false
    });
    const vbRedMat = new THREE.MeshBasicMaterial({
      color: 0xdc2626, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false, wireframe: true
    });
    for (let i = 0; i < 4; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(1.1, 6.2, 4), i % 2 === 0 ? vbDarkMat : vbRedMat);
      spike.rotation.z = (i * Math.PI) / 4;
      spike.rotation.x = Math.PI / 2;
      vbGroup.add(spike);
    }
    const vbCross1 = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 1.1), vbDarkMat);
    const vbCross2 = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 7.2), vbRedMat);
    vbCross1.rotation.x = -Math.PI / 2; vbCross2.rotation.x = -Math.PI / 2;
    vbGroup.add(vbCross1, vbCross2);
    vbGroup.visible = false;
    api.scene.add(vbGroup);
    voidBangObj = { group: vbGroup, darkMat: vbDarkMat, redMat: vbRedMat };

    // D) [2] Void Floor (Mặt sàn đen kịt lan rộng ra ngoài gây sát thương mỗi giây — chuẩn Wiki!)
    const vfGroup = new THREE.Group();
    const vfMat = new THREE.MeshBasicMaterial({
      color: 0x040406, side: THREE.DoubleSide, transparent: true, opacity: 0.9
    });
    const vfBorderMat = new THREE.MeshBasicMaterial({
      color: 0xdc2626, side: THREE.DoubleSide, transparent: true, opacity: 0.85, wireframe: true
    });
    const platform = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 7.5, 0.14, 8), vfMat);
    platform.position.y = 0.08;
    const border = new THREE.Mesh(new THREE.CylinderGeometry(7.6, 7.6, 0.22, 8), vfBorderMat);
    border.position.y = 0.12;
    vfGroup.add(platform, border);
    vfGroup.visible = false;
    api.scene.add(vfGroup);
    voidFloorObj = { group: vfGroup, mat: vfMat, bMat: vfBorderMat };

    // E) [3] Error Clap (Khối lập phương trong suốt in mặt Error God + khối lõi rơi vỡ tung thành 8 mảnh — chuẩn Wiki!)
    const ecGroup = new THREE.Group();
    const outerCubeMat = new THREE.MeshBasicMaterial({
      map: faceTexNormal, color: 0xffffff, transparent: true, opacity: 0.42, depthWrite: false
    });
    const outerCube = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.4, 3.4), outerCubeMat);
    outerCube.position.y = 2.0;
    const wireCube = new THREE.Mesh(
      new THREE.BoxGeometry(3.45, 3.45, 3.45),
      new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true })
    );
    wireCube.position.y = 2.0;

    const innerCube = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 1.4, 1.4),
      new THREE.MeshBasicMaterial({ map: faceTexNormal, color: 0xffffff })
    );
    innerCube.position.y = 2.0;

    const miniCubes = [];
    const miniGeo = new THREE.BoxGeometry(0.65, 0.65, 0.65);
    const miniMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.9 });
    for (let i = 0; i < 8; i++) {
      const mc = new THREE.Mesh(miniGeo, miniMat);
      mc.visible = false;
      ecGroup.add(mc);
      miniCubes.push({ mesh: mc, ang: (i / 8) * Math.PI * 2 });
    }
    ecGroup.add(outerCube, wireCube, innerCube);
    ecGroup.visible = false;
    api.scene.add(ecGroup);
    errorClapObj = { group: ecGroup, outerCube, wireCube, innerCube, outerMat: outerCubeMat, miniCubes, miniMat };

    // F) [4] Time Stop (Vùng ngưng đọng thời gian lập phương trắng-đen + Nhát chém Duality)
    const tsGroup = new THREE.Group();
    const tsRingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.85, wireframe: true
    });
    const tsZone = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 7.5, 5.5, 12, 1, true), tsRingMat);
    tsZone.position.y = 2.75;
    const tsCrossMat = new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0 });
    const tsC1 = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 7.8), tsCrossMat); tsC1.rotation.z = 0.78; tsC1.position.y = 2.2;
    const tsC2 = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 7.8), tsCrossMat); tsC2.rotation.z = -0.78; tsC2.position.y = 2.2;
    tsGroup.add(tsZone, tsC1, tsC2);
    tsGroup.visible = false;
    api.scene.add(tsGroup);
    timeStopObj = { group: tsGroup, zone: tsZone, ringMat: tsRingMat, crossMat: tsCrossMat, c1: tsC1, c2: tsC2 };
  }

  function spawnAxeSlash(api, pos, yaw, tiltX, tiltZ, color = 0xffffff, scale = 1.0) {
    ensurePools(api);
    const slot = slashPool.find(s => !s.busy) || slashPool[0];
    slot.busy = true;
    slot.mat.color.setHex(color);
    slot.mat.opacity = 0.92;
    slot.holder.position.set(pos.x + Math.sin(yaw) * 1.2, pos.y + 2.1, pos.z + Math.cos(yaw) * 1.2);
    slot.holder.rotation.set(0, yaw, 0);
    slot.holder.scale.setScalar(scale);
    slot.mesh.rotation.set(Math.PI / 2 + tiltX, tiltZ, 0);
    slot.holder.visible = true;
    activeVFX.push({ type: 'slash', slot, spin: (tiltZ >= 0 ? 1 : -1) * 6.8, age: 0, dur: 0.26 });
  }

  function spawnGlitchParticles(api, pos, yaw, count = 7) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const sp = shardPool.find(s => !s.busy);
      if (!sp) break;
      sp.busy = true;
      sp.mat.opacity = 0.95;
      const a = yaw + (Math.random() - 0.5) * 2.2;
      sp.mesh.position.set(pos.x, pos.y + 1.8, pos.z);
      sp.mesh.rotation.set(Math.random(), a, Math.random());
      sp.mesh.visible = true;
      activeVFX.push({
        type: 'shard', slot: sp,
        vx: Math.sin(a) * (12 + Math.random() * 9),
        vy: 2 + Math.random() * 5,
        vz: Math.cos(a) * (12 + Math.random() * 9),
        age: 0, dur: 0.34
      });
    }
  }

  function transformToDualityC(f, api) {
    if (f.custom.duality) return;
    f.custom.duality = true;
    f.phase2 = true;
    f.maxHp += 110;
    f.hp = Math.min(f.maxHp, f.hp + 110);

    // Đổi màu model đúng chuẩn Wiki Error God:C (Thân & chân đen tuyền, 2 tay trắng rực, mặt Duality)
    const rig = f.rig;
    const blackMat = new api.THREE.MeshStandardMaterial({ color: 0x040406, roughness: 0.85 });
    const whiteMat = new api.THREE.MeshStandardMaterial({ color: 0xf4f4f5, emissive: 0xffffff, emissiveIntensity: 0.35 });
    rig.bodyPivot.traverse((o) => { if (o.isMesh && o.parent !== rig.headPivot) o.material = blackMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = blackMat; });
    rig.legRPivot.traverse((o) => { if (o.isMesh) o.material = blackMat; });
    rig.armLPivot.traverse((o) => { if (o.isMesh && !rig.axeGroup?.children.includes(o)) o.material = whiteMat; });
    rig.armRPivot.traverse((o) => { if (o.isMesh && !rig.axeGroup?.children.includes(o)) o.material = whiteMat; });

    if (rig.headMesh && Array.isArray(rig.headMesh.material)) {
      rig.headMesh.material[4].map = faceTexDuality;
      rig.headMesh.material[4].needsUpdate = true;
    }

    api.AudioFX.scream();
    api.spawnRingVFX(f.pos, 0xffffff, 0.5, 7.5, 0.45);
    api.addToast('ERROR GOD:C THỨC TỈNH! (Duality Mode: +110 HP & +15% DMG!)', '#ffffff');
    if (f.isLocal) api.sendCustomEvent({ type: 'DUALITY_C' });
  }

  function updateErrorVFX(dt, api) {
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
        fx.slot.mesh.rotation.x += dt * 12;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'voidbang') {
        voidBangObj.group.scale.setScalar(0.6 + t * 1.45);
        voidBangObj.group.rotation.y += dt * 7;
        voidBangObj.darkMat.opacity = 0.95 * (1 - t);
        voidBangObj.redMat.opacity = 0.95 * (1 - t);
        if (t >= 1) { voidBangObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'voidfloor') {
        const expand = Math.min(1, t * 4.5);
        voidFloorObj.group.scale.setScalar(expand);
        voidFloorObj.mat.opacity = t > 0.85 ? (1 - t) / 0.15 * 0.9 : 0.9;
        voidFloorObj.bMat.opacity = voidFloorObj.mat.opacity;
        // Gây sát thương mỗi giây khi địch đứng trên Void Floor (chuẩn Wiki!)
        fx.tickAcc += dt;
        if (fx.tickAcc >= 0.95) {
          fx.tickAcc = 0;
          if (fx.def && fx.center.distanceTo(fx.def.pos) <= 7.6 && fx.def.pos.y < 1.5) {
            const mult = fx.att.custom.duality ? 1.15 : 1.0;
            api.applyHit(fx.att, fx.def, 20 * mult, { slow: 1.0, slowFactor: 0.30, kb: 0 }, 'Void Floor');
          }
        }
        if (t >= 1) { voidFloorObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'errorclap') {
        if (t < 0.40) {
          // Khối lập phương trong suốt xuất hiện chờ đợi
          errorClapObj.outerCube.visible = true; errorClapObj.wireCube.visible = true; errorClapObj.innerCube.visible = true;
          errorClapObj.innerCube.position.y = 2.0;
          errorClapObj.outerCube.rotation.y += dt * 2.5;
          errorClapObj.innerCube.rotation.y -= dt * 6;
          errorClapObj.miniCubes.forEach(mc => mc.mesh.visible = false);
        } else {
          // Khối lõi rơi xuống & vỡ tung thành 8 khối con đẩy văng địch (chuẩn Wiki Error Clap!)
          const bt = (t - 0.40) / 0.60;
          if (!fx.burst) {
            fx.burst = true;
            api.AudioFX.heavyHit();
            api.spawnRingVFX(fx.center, 0xef4444, 0.5, 6.2, 0.35);
            if (fx.def && fx.center.distanceTo(fx.def.pos) <= 6.0) {
              const mult = fx.att.custom.duality ? 1.15 : 1.0;
              api.applyHit(fx.att, fx.def, 72 * mult, { kb: 12.5, stun: 0.45 }, 'Error Clap!');
              spawnGlitchParticles(api, fx.def.pos, 0, 10);
              if (!fx.att.custom.duality) fx.att.meter = Math.min(100, fx.att.meter + 18);
            }
          }
          errorClapObj.outerCube.visible = false; errorClapObj.wireCube.visible = false; errorClapObj.innerCube.visible = false;
          errorClapObj.miniMat.opacity = 0.9 * (1 - bt);
          errorClapObj.miniCubes.forEach((mc) => {
            mc.mesh.visible = true;
            const r = 0.6 + bt * 5.2;
            mc.mesh.position.set(Math.cos(mc.ang) * r, 0.5 + Math.sin(bt * Math.PI) * 1.6, Math.sin(mc.ang) * r);
            mc.mesh.rotation.x += dt * 10; mc.mesh.rotation.y += dt * 8;
          });
        }
        if (t >= 1) { errorClapObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'timestop') {
        timeStopObj.group.position.set(fx.att.pos.x, 0, fx.att.pos.z);
        if (t < 0.72) {
          timeStopObj.zone.visible = true;
          timeStopObj.zone.rotation.y += dt * 3;
          timeStopObj.ringMat.opacity = 0.85;
          timeStopObj.crossMat.opacity = 0;
        } else {
          const ct = (t - 0.72) / 0.28;
          if (!fx.slashed) {
            fx.slashed = true;
            api.AudioFX.slash();
            api.AudioFX.heavyHit();
            if (fx.frozenTarget && fx.def && fx.def.hp > 0) {
              const dmg = fx.att.custom.duality ? 125 : 105;
              api.applyHit(fx.att, fx.def, dmg, { kb: 12, stun: 0.4, ignoreBlock: true }, 'Time Stop: Duality Cleave!');
              spawnGlitchParticles(api, fx.def.pos, 0, 12);
            }
          }
          timeStopObj.zone.visible = false;
          timeStopObj.crossMat.opacity = 0.95 * (1 - ct);
          if (fx.def) {
            timeStopObj.c1.position.set(fx.def.pos.x - fx.att.pos.x, 2.2, fx.def.pos.z - fx.att.pos.z);
            timeStopObj.c2.position.copy(timeStopObj.c1.position);
          }
        }
        if (t >= 1) { timeStopObj.group.visible = false; activeVFX.splice(i, 1); }
      }
    }
  }

  // 4. BUILD MODEL 3D CHUẨN ẢNH + WIKI (CAO, TAY PHẢI & CHÂN PHẢI RỈ SÉT, ERROR AXE CÁN ĐỎ NEON)
  function buildErrorGodRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x040406,
      headColor: 0x020203,
      torsoW: 1.48, torsoH: 1.72, torsoD: 0.80,
      legW: 0.66, legH: 1.70,
      armW: 0.58, armH: 1.66,
      headSize: 1.24,
      neckHeight: 0.58,
      faceCanvas
    });

    // Tìm headMesh để sau này đổi sang Duality Face khi hóa Error God:C
    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) rig.headMesh = o;
    });

    // Tay phải & Chân phải rỉ sét (trong model nhìn đối diện mặt +Z là bên trái màn hình = X âm = legLPivot & armLPivot!)
    const rustMat = new THREE.MeshStandardMaterial({ map: rustTex, roughness: 0.82, metalness: 0.15 });
    rig.armLPivot.traverse((o) => { if (o.isMesh) o.material = rustMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = rustMat; });

    // VŨ KHÍ WIKI: ERROR AXE (Cán ĐỎ NEON + Đầu rìu RỈ SÉT!) gắn vào tay phải rỉ sét (armLPivot)
    const axeGroup = new THREE.Group();
    const neonRedHandleMat = new THREE.MeshBasicMaterial({ color: 0xff1e1e });
    const rustedHeadMat = new THREE.MeshStandardMaterial({ map: rustTex, roughness: 0.78, metalness: 0.35 });
    const rustedEdgeMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, metalness: 0.6, roughness: 0.3 });

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 4.4, 8), neonRedHandleMat);
    shaft.position.y = 1.6;
    const axeSocket = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.62, 0.42), rustedHeadMat);
    axeSocket.position.set(0, 3.25, 0.12);
    const axeBlade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.45, 1.05), rustedHeadMat);
    axeBlade.position.set(0, 3.25, 0.66);
    const axeEdge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.50, 0.22), rustedEdgeMat);
    axeEdge.position.set(0, 3.25, 1.18);

    axeGroup.add(shaft, axeSocket, axeBlade, axeEdge);
    axeGroup.position.set(0, -rig.armH + 0.16, 0.25);
    axeGroup.rotation.x = Math.PI / 2;
    rig.armLPivot.add(axeGroup);

    rig.axeGroup = axeGroup;
    return rig;
  }

  // 5. ĐĂNG KÝ THE ERROR GOD REWORKED VÀO GAME
  registerCharacter({
    id: 'errorgod',
    name: 'The Error God',
    role: 'Corrupted Bruiser / Reality Freeze',
    difficulty: '★★★☆☆ (Trung bình-Khó - Kiểm soát sàn & Time Stop)',
    maxHp: 1140,
    speed: 12.6,
    hurtRadius: 1.24,
    m1Range: 5.0,
    m1Damages: [26, 28, 30, 42],
    m1Cooldown: 0.44,
    meterTitle: 'CURSED ORB (100% / ≤45% HP → Error God:C)',
    lore: 'Được tạo ra từ Acid Cup, Error God là một thực thể cao lớn luôn nhìn thẳng về phía trước với khuôn mặt hạt nhiễu trừng mắt, tay phải và chân phải rỉ sét cầm chiếc Error Axe cán đỏ neon. Khi dùng Cursed Orb, hắn hóa thành Error God:C — tinh hoa của Nhị Nguyên (Duality).',
    passives: [
      { name: 'Always Faces Forwards (Wiki)', desc: 'Thân và cái đầu trừng mắt luôn khóa thẳng về phía trước đầy quái dị khi di chuyển; M1 bằng Error Axe văng các mảnh Glitch sắc nhọn.' },
      { name: 'Cursed Orb → Error God:C (Wiki)', desc: 'Đánh trúng tích Cursed Energy. Đạt 100% hoặc HP ≤ 45% sẽ biến hình thành Error God:C (tay hóa trắng rực, mặt Duality), hồi +110 HP & +15% Sát thương!' },
      { name: 'Broken Axe Anomaly', desc: 'Hit 4 của Error Axe tạo chấn động Glitch gây Bleed (2.5s) và hất lùi mạnh.' }
    ],
    m1Desc: 'Error Axe (4 Hit - Wiki): Vung rìu cán đỏ neon & đầu rỉ sét (26 → 28 → 30 → 42 DMG), Hit 4 giáng rìu vỡ glitch mặt đất.',
    skills: [
      { key: '1', name: 'Void Bang', cd: 8, desc: 'Giải phóng vụ nổ Hư Không đen-đỏ hình sao ngay trước mặt, gây 82 DMG & đẩy văng đối thủ (Wiki).' },
      { key: '2', name: 'Void Floor', cd: 11, desc: 'Trải mặt sàn đen kịt lan rộng 7.5m trong 4s, gây 20 DMG mỗi giây & làm chậm 30% kẻ đứng trên (Wiki).' },
      { key: '3', name: 'Error Clap', cd: 9.5, desc: 'Vỗ tay tạo khối lập phương trong suốt in mặt Error God; sau 0.35s khối lõi rơi vỡ tung thành 8 mảnh gây 72 DMG & hất văng (Wiki).' },
      { key: '4', name: 'Time Stop', cd: 14.5, desc: 'Đóng băng thời gian quanh bản thân 7.5m (Stun 1.75s toàn bộ đối thủ trong vùng) rồi tung nhát chém chữ X 105 DMG (125 DMG ở dạng :C)!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildErrorGodRig,
    slashColor: () => 0xdc2626,
    getDmgMult: (att) => att.custom.duality ? 1.15 : 1.0,
    getMeterPercent: (f) => f.custom.duality ? 100 : Math.round(f.meter),
    getMeterLabel: (f) => f.custom.duality ? 'ERROR GOD:C (DUALITY)' : `${Math.round(f.meter)}% CURSED ORB`,

    getM1HitOpts: (att, step) => ({
      bleed: step === 4 ? 2.5 : 0,
      stun: step === 4 ? 0.32 : 0.09,
      kb: step === 4 ? 9.5 : 2.5
    }),
    onM1Hit: (att, def, step, api) => {
      if (!att.custom.duality) {
        att.meter = Math.min(100, att.meter + (step === 4 ? 14 : 8));
        if (att.meter >= 100) transformToDualityC(att, api);
      }
    },

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.38;
      if (step === 1) spawnAxeSlash(api, att.pos, att.yaw, 0.1, 0.25, 0xef4444, 1.05);
      else if (step === 2) spawnAxeSlash(api, att.pos, att.yaw, -0.1, -0.25, 0xffffff, 1.05);
      else if (step === 3) spawnAxeSlash(api, att.pos, att.yaw, -0.6, 0.7, 0xef4444, 1.18);
      else if (step === 4) {
        spawnGlitchParticles(api, att.pos, att.yaw, 9);
        api.spawnRingVFX(att.pos, 0xef4444, 0.4, 4.4, 0.3);
      }
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));
      const mult = att.custom.duality ? 1.15 : 1.0;

      if (idx === 0) {
        // [1] Void Bang (Wiki: A black bang)
        att.animAction = 'vbang';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'vbang';
        att.custom.skillTime = 0;
        const hitCenter = att.pos.clone().addScaledVector(fwd, 3.6);
        hitCenter.y = 1.8;
        api.AudioFX.shotgun();
        voidBangObj.group.position.copy(hitCenter);
        voidBangObj.group.visible = true;
        activeVFX.push({ type: 'voidbang', age: 0, dur: 0.42 });
        spawnGlitchParticles(api, hitCenter, att.yaw, 10);
        if (hitCenter.distanceTo(def.pos.clone().setY(1.8)) <= 5.6) {
          api.applyHit(att, def, 82 * mult, { kb: 12, stun: 0.35 }, 'Void Bang');
          if (!att.custom.duality) {
            att.meter = Math.min(100, att.meter + 18);
            if (att.meter >= 100) transformToDualityC(att, api);
          }
        }
      } else if (idx === 1) {
        // [2] Void Floor (Wiki: Spreads a black platform dealing dmg every second)
        att.animAction = 'vfloor';
        att.animTimer = 0.50;
        att.custom.skillAnim = 'vfloor';
        att.custom.skillTime = 0;
        api.AudioFX.stomp();
        const center = att.pos.clone();
        center.y = 0;
        voidFloorObj.group.position.copy(center);
        voidFloorObj.group.visible = true;
        activeVFX.push({ type: 'voidfloor', att, def, center, tickAcc: 0.6, age: 0, dur: 4.0 });
        api.addToast('Void Floor: Mặt sàn hư không (4s)!', '#ef4444');
      } else if (idx === 2) {
        // [3] Error Clap (Wiki: Translucent cube with glitched trollge face -> inner cube falls & spreads out)
        att.animAction = 'eclap';
        att.animTimer = 0.48;
        att.custom.skillAnim = 'eclap';
        att.custom.skillTime = 0;
        api.AudioFX.block();
        const center = att.pos.clone().addScaledVector(fwd, 4.2);
        center.y = 0;
        errorClapObj.group.position.copy(center);
        errorClapObj.group.visible = true;
        activeVFX.push({ type: 'errorclap', att, def, center, burst: false, age: 0, dur: 0.92 });
      } else if (idx === 3) {
        // [4] Time Stop (Wiki Abilities:C)
        att.animAction = 'tstop';
        att.animTimer = 1.1;
        att.custom.skillAnim = 'tstop';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        timeStopObj.group.position.set(att.pos.x, 0, att.pos.z);
        timeStopObj.group.visible = true;
        const inRange = def && att.pos.distanceTo(def.pos) <= 7.8;
        if (inRange) {
          def.stunTimer = Math.max(def.stunTimer, 1.75);
          api.addToast('TIME STOP! Đối thủ bị đóng băng thời gian!', '#ffffff');
          if (att.isLocal) api.sendCustomEvent({ type: 'TIMESTOP_FREEZE' });
        }
        activeVFX.push({ type: 'timestop', att, def, frozenTarget: inRange, slashed: false, age: 0, dur: 1.55 });
      }
    },

    onTakeDamage: (def, att, dmg, api) => {
      if (!def.custom.duality && def.hp > 0 && def.hp <= def.maxHp * 0.45) {
        transformToDualityC(def, api);
      }
    },

    onNetEvent: (f, other, payload, api) => {
      if (payload?.type === 'DUALITY_C') transformToDualityC(f, api);
      else if (payload?.type === 'TIMESTOP_FREEZE' && other) {
        other.stunTimer = Math.max(other.stunTimer, 1.75);
        ensurePools(api);
        timeStopObj.group.position.set(f.pos.x, 0, f.pos.z);
        timeStopObj.group.visible = true;
        activeVFX.push({ type: 'timestop', att: f, def: other, frozenTarget: false, slashed: true, age: 0, dur: 1.55 });
      }
    },

    // ANIMATION CONTROLLER HOÀN TOÀN MỚI (CHUẨN LORE "ALWAYS FACES FORWARDS")
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateErrorVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 1.70;
      rig.bodyPivot.position.y = baseH;
      rig.headPivot.rotation.set(0, 0, 0);

      // Tư thế đầu ám ảnh: Luôn nhìn thẳng chằm chằm về phía trước, thỉnh thoảng nghiêng nhẹ 1 góc lạnh người
      const eerieTilt = Math.sin(timeNow * 1.4) > 0.75 ? 0.22 : 0;
      rig.headPivot.rotation.z = eerieTilt;

      // Đỡ đòn: Giơ rìu cán đỏ neon chắn ngay trước mặt
      if (f.blocking) {
        rig.armLPivot.rotation.x = -1.4;
        rig.armLPivot.rotation.z = -0.65;
        rig.armRPivot.rotation.x = -1.1;
        return;
      }

      // 1) Animation 4 Hit M1 (Error Axe)
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const sw = 1 - Math.pow(1 - p, 3);
        const s = f.custom.m1Step;

        if (s === 1) {
          // Chém ngang từ tay phải rỉ sét
          rig.bodyPivot.rotation.y = 0.65 - sw * 1.35;
          rig.armLPivot.rotation.x = -1.35;
          rig.armLPivot.rotation.z = -1.15 + sw * 2.2;
          rig.armRPivot.rotation.x = 0.35;
        } else if (s === 2) {
          // Quét ngược sắc lẹm
          rig.bodyPivot.rotation.y = -0.7 + sw * 1.4;
          rig.armLPivot.rotation.x = -1.35;
          rig.armLPivot.rotation.z = 1.15 - sw * 2.2;
        } else if (s === 3) {
          // Hất chéo ngược từ dưới lên
          rig.bodyPivot.rotation.y = 0.3 - sw * 0.6;
          rig.armLPivot.rotation.x = 0.5 - sw * 2.8;
          rig.armLPivot.rotation.z = -0.45;
        } else if (s === 4) {
          // Giáng rìu Error Axe từ trên xuống đất
          rig.bodyPivot.rotation.x = -0.18 + sw * 0.62;
          rig.armLPivot.rotation.x = -2.85 + sw * 3.35;
          rig.armRPivot.rotation.x = -1.4 + sw * 1.8;
        }
        return;
      }

      // 2) Animation riêng từng Skill
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;

        if (f.custom.skillAnim === 'vbang') {
          // Đẩy tay trái đen thẳng tới trước giải phóng Void Bang
          rig.armRPivot.rotation.x = -1.65;
          rig.bodyPivot.rotation.y = -0.45;
          rig.armLPivot.rotation.x = 0.45;
          return;
        }
        if (f.custom.skillAnim === 'vfloor') {
          // Cúi gập người đập rìu ngang xuống mặt đất trải Void Floor
          rig.bodyPivot.rotation.x = 0.68;
          rig.armLPivot.rotation.x = -0.4;
          rig.armRPivot.rotation.x = -0.5;
          return;
        }
        if (f.custom.skillAnim === 'eclap') {
          // VỖ 2 TAY LẠI NHAU (Chuẩn tên Error Clap!)
          const clap = Math.min(1, st / 0.25);
          rig.armLPivot.rotation.x = -1.45;
          rig.armRPivot.rotation.x = -1.45;
          rig.armLPivot.rotation.z = -1.1 + clap * 1.45;
          rig.armRPivot.rotation.z = 1.1 - clap * 1.45;
          return;
        }
        if (f.custom.skillAnim === 'tstop') {
          // Giơ rìu lên trời đóng băng thời gian rồi chém xuống
          if (st < 0.72) {
            rig.armLPivot.rotation.x = -2.8;
            rig.armRPivot.rotation.x = -2.2;
            rig.bodyPivot.rotation.x = -0.25;
          } else {
            rig.armLPivot.rotation.x = 0.6;
            rig.armRPivot.rotation.x = 0.6;
            rig.bodyPivot.rotation.x = 0.5;
          }
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Dáng Chạy & Đứng: Luôn mặt thẳng về trước, tay trái buông cứng, tay phải kéo lê rìu đỏ neon!
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          // Chạy dị dạng: Thân giữ thẳng hơi ngả, 2 chân bước dài cứng đơ, tay KHÔNG vung như người
          rig.bodyPivot.rotation.x = -0.06;
          rig.armRPivot.rotation.x = 0.08;
          rig.armRPivot.rotation.z = 0.14;
          rig.armLPivot.rotation.x = 0.42; // Kéo lê rìu cán đỏ phía sau
          rig.armLPivot.rotation.z = -0.22;
        } else {
          // Đứng im nhìn chằm chằm: Rìu Error Axe cầm vắt chéo thấp trước thân
          rig.bodyPivot.rotation.x = 0.04;
          rig.armLPivot.rotation.x = -0.35;
          rig.armLPivot.rotation.z = -0.18;
          rig.armRPivot.rotation.x = 0.05;
          rig.armRPivot.rotation.z = 0.10;
        }
      }
    },

    updateAI: (bot, target, dist) => {
      if (dist < 7.2 && bot.cds[3] <= 0 && Math.random() < 0.42) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.6; return true; // Time Stop
      }
      if (dist < 6.5 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.1; return true; // Void Floor
      }
      if (dist < 7.0 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true; // Error Clap
      }
      if (dist < 6.5 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Void Bang
      }
      return false;
    }
  });
})();