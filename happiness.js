/* ============================================================
   THE HAPPINESS — REWORKED EDITION (TUI Wiki & Lore Accurate)
   Đặt cùng thư mục với Trollge.html và thêm:
   <script src="happiness.js"></script>
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT CHUẨN ẢNH PHÁC THẢO #1
  function createHappinessFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#070709';
    ctx.fillRect(0, 0, 512, 512);

    const grad = ctx.createRadialGradient(256, 256, 36, 256, 256, 240);
    grad.addColorStop(0, '#24242b');
    grad.addColorStop(0.68, '#111115');
    grad.addColorStop(1, '#040405');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(256, 260, 215, 200, 0, 0, Math.PI * 2);
    ctx.fill();

    // Nếp nhăn trán & hốc mắt
    ctx.strokeStyle = '#020203';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(108, 154); ctx.quadraticCurveTo(175, 128, 226, 165);
    ctx.moveTo(276, 162); ctx.quadraticCurveTo(336, 124, 402, 148);
    ctx.stroke();

    ctx.fillStyle = '#030305';
    ctx.beginPath();
    ctx.ellipse(172, 185, 48, 24, -0.08, 0, Math.PI * 2);
    ctx.ellipse(332, 178, 50, 25, 0.08, 0, Math.PI * 2);
    ctx.fill();

    // Mũi khoằm & rãnh má Trollge
    ctx.strokeStyle = '#020203';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(245, 178);
    ctx.quadraticCurveTo(222, 238, 198, 252);
    ctx.quadraticCurveTo(232, 272, 262, 258);
    ctx.moveTo(286, 235);
    ctx.quadraticCurveTo(318, 242, 305, 265);
    ctx.moveTo(86, 245); ctx.quadraticCurveTo(118, 238, 145, 255);
    ctx.moveTo(395, 230); ctx.quadraticCurveTo(420, 242, 425, 265);
    ctx.stroke();

    // Miệng cười rộng quái dị
    ctx.fillStyle = '#040406';
    ctx.beginPath();
    ctx.moveTo(90, 284);
    ctx.quadraticCurveTo(260, 355, 424, 268);
    ctx.quadraticCurveTo(412, 422, 258, 426);
    ctx.quadraticCurveTo(104, 416, 90, 284);
    ctx.fill();
    ctx.lineWidth = 9;
    ctx.strokeStyle = '#010102';
    ctx.stroke();

    // 2 hàng răng xám đậm
    ctx.fillStyle = '#36363e';
    const teethCount = 9;
    for (let i = 0; i < teethCount; i++) {
      const t0 = i / teethCount;
      const t1 = (i + 0.85) / teethCount;
      const x0 = 108 + t0 * 296;
      const x1 = 108 + t1 * 296;
      const midY = 335 + Math.sin(t0 * Math.PI) * 28;
      ctx.fillRect(x0, midY - 34, x1 - x0, 28);
      ctx.fillRect(x0, midY + 4, x1 - x0, 28);
    }

    // Đôi mắt phát sáng trắng rực (Image 1)
    function drawGlowEye(cx, cy) {
      const eg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 48);
      eg.addColorStop(0, 'rgba(255,255,255,1)');
      eg.addColorStop(0.35, 'rgba(255,255,255,0.88)');
      eg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = eg;
      ctx.beginPath(); ctx.arc(cx, cy, 48, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(cx, cy, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#9ca3af';
      ctx.beginPath(); ctx.arc(cx, cy, 4.2, 0, Math.PI * 2); ctx.fill();
    }
    drawGlowEye(174, 185);
    drawGlowEye(332, 178);

    return c;
  }

  const faceCanvas = createHappinessFaceCanvas();

  // 2. HỆ THỐNG VFX 3D RIÊNG CỦA THE HAPPINESS (Dải chém nghiêng, bóng ma, tia shotgun...)
  const localVFX = [];

  function spawn3DSlash(api, pos, yaw, tiltX, tiltZ, radius, color, dur = 0.24) {
    const THREE = api.THREE;
    const mat = new THREE.MeshBasicMaterial({
      color, side: THREE.DoubleSide, transparent: true, opacity: 0.95, depthWrite: false
    });
    const arc = new THREE.Mesh(
      new THREE.RingGeometry(radius * 0.58, radius, 26, 1, -Math.PI * 0.42, Math.PI * 0.88),
      mat
    );
    const holder = new THREE.Group();
    holder.position.set(pos.x, pos.y + 1.5, pos.z);
    holder.rotation.y = yaw;
    arc.rotation.x = Math.PI / 2 + tiltX;
    arc.rotation.y = tiltZ;
    holder.add(arc);
    api.scene.add(holder);
    localVFX.push({ mesh: holder, mat, age: 0, dur, type: 'slash', spin: (tiltZ >= 0 ? 1 : -1) * 5.5, arc });
  }

  function spawnThrustCone(api, pos, yaw, color) {
    const THREE = api.THREE;
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false
    });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.95, 4.4, 16, 1, true), mat);
    cone.rotation.x = -Math.PI / 2;
    const holder = new THREE.Group();
    holder.position.set(pos.x + Math.sin(yaw) * 2.2, pos.y + 1.45, pos.z + Math.cos(yaw) * 2.2);
    holder.rotation.y = yaw;
    holder.add(cone);
    api.scene.add(holder);
    localVFX.push({ mesh: holder, mat, age: 0, dur: 0.26, type: 'thrust' });
  }

  function spawnAfterimage(api, pos, yaw, color = 0x0a0a0f) {
    const THREE = api.THREE;
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.52, depthWrite: false });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.38, 0.68), mat);
    torso.position.y = 2.05;
    const head = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.96, 0.86), mat);
    head.position.y = 3.25;
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.54, 1.35, 0.54), mat);
    legL.position.set(-0.32, 0.68, 0);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.54, 1.35, 0.54), mat);
    legR.position.set(0.32, 0.68, 0);
    g.add(torso, head, legL, legR);
    g.position.copy(pos);
    g.rotation.y = yaw;
    api.scene.add(g);
    localVFX.push({ mesh: g, mat, age: 0, dur: 0.38, type: 'fade' });
  }

  function spawnShotgunPellets(api, pos, yaw) {
    const THREE = api.THREE;
    const origin = new THREE.Vector3(pos.x + Math.sin(yaw) * 1.4, pos.y + 1.55, pos.z + Math.cos(yaw) * 1.4);
    for (let i = 0; i < 7; i++) {
      const spreadYaw = yaw + (Math.random() - 0.5) * 0.42;
      const spreadPitch = (Math.random() - 0.5) * 0.18;
      const len = 8 + Math.random() * 4;
      const mat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfef08a : 0xf97316, transparent: true, opacity: 0.92 });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, len), mat);
      beam.position.copy(origin).add(new THREE.Vector3(Math.sin(spreadYaw) * len * 0.5, spreadPitch * 2, Math.cos(spreadYaw) * len * 0.5));
      beam.rotation.y = spreadYaw;
      beam.rotation.x = -spreadPitch;
      api.scene.add(beam);
      localVFX.push({ mesh: beam, mat, age: 0, dur: 0.18, type: 'fade' });
    }
    // Shell casing particle
    const shellMat = new THREE.MeshBasicMaterial({ color: 0xdc2626, transparent: true, opacity: 1 });
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 8), shellMat);
    shell.position.copy(origin);
    api.scene.add(shell);
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    localVFX.push({ mesh: shell, mat: shellMat, age: 0, dur: 0.65, type: 'shell', vx: rx * 4.5, vy: 4.5, vz: rz * 4.5 });
  }

  function updateLocalVFX(dt, api) {
    for (let i = localVFX.length - 1; i >= 0; i--) {
      const v = localVFX[i];
      v.age += dt;
      const t = Math.min(1, v.age / v.dur);
      if (v.type === 'slash') {
        v.arc.rotation.z += v.spin * dt;
        v.mesh.scale.setScalar(1 + t * 0.35);
        v.mat.opacity = 0.95 * (1 - t);
      } else if (v.type === 'thrust') {
        v.mesh.scale.set(1 - t * 0.3, 1 - t * 0.3, 1 + t * 0.6);
        v.mat.opacity = 0.85 * (1 - t);
      } else if (v.type === 'shell') {
        v.mesh.position.x += v.vx * dt;
        v.mesh.position.y += v.vy * dt;
        v.mesh.position.z += v.vz * dt;
        v.vy -= 18 * dt;
        v.mesh.rotation.x += dt * 14;
        v.mesh.rotation.z += dt * 10;
        v.mat.opacity = 1 - t;
      } else {
        v.mat.opacity = 0.75 * (1 - t);
      }
      if (v.age >= v.dur) {
        api.scene.remove(v.mesh);
        localVFX.splice(i, 1);
      }
    }
  }

  // 3. BUILD MODEL 3D NÂNG CẤP (Giữ nguyên thiết kế Ảnh 1 & Ảnh 3)
  function buildHappinessRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x0d0d11,
      headColor: 0x070709,
      torsoW: 1.24, torsoH: 1.38, torsoD: 0.68,
      legW: 0.54, legH: 1.36,
      armW: 0.50, armH: 1.34,
      headSize: 1.04,
      neckHeight: 0.48,
      faceCanvas
    });

    // Chi tiết viền vai & cổ áo đen than giúp khối R6 có chiều sâu dưới ánh sáng
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x1a1a22, roughness: 0.65 });
    const collar = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.16, 0.74), trimMat);
    collar.position.y = rig.torsoH - 0.08;
    rig.bodyPivot.add(collar);

    const belt = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.15, 0.72), trimMat);
    belt.position.y = 0.12;
    rig.bodyPivot.add(belt);

    // Đôi mắt 3D phát sáng trắng nổi nhẹ trên mặt
    const eyeMatL = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
    const eyeMatR = eyeMatL.clone();
    const eyeGlowL = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), eyeMatL);
    eyeGlowL.position.set(-0.18, 0.13, 0.45);
    const eyeGlowR = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), eyeMatR);
    eyeGlowR.position.set(0.18, 0.14, 0.45);
    rig.headPivot.add(eyeGlowL, eyeGlowR);

    const eyeLight = new THREE.PointLight(0xffffff, 0.55, 6);
    eyeLight.position.set(0, 0.1, 0.7);
    rig.headPivot.add(eyeLight);

    // Khớp cổ tay phải để xoay & đảo chiều cầm dao
    const handPivotR = new THREE.Group();
    handPivotR.position.set(0, -rig.armH + 0.12, 0.12);
    rig.armRPivot.add(handPivotR);

    // Model Dao 3D sắc nét (Chuôi bọc + Chắn tay + Lưỡi dao bạc vát cạnh)
    const knife = new THREE.Group();
    const handleMat = new THREE.MeshStandardMaterial({ color: 0x16161b, roughness: 0.9 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.75, roughness: 0.25 });
    const edgeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, metalness: 0.85, roughness: 0.15, emissive: 0xffffff, emissiveIntensity: 0.12
    });

    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.34, 8), handleMat);
    const pommel = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 0.14), steelMat);
    pommel.position.y = -0.19;
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.07, 0.34), steelMat);
    guard.position.y = 0.18;
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.76, 0.11), steelMat);
    spine.position.set(0, 0.58, -0.02);
    const bladeEdge = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.72, 0.12), edgeMat);
    bladeEdge.position.set(0, 0.56, 0.06);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.26, 4), edgeMat);
    tip.position.set(0, 1.06, 0.02);
    tip.rotation.y = Math.PI / 4;

    knife.add(grip, pommel, guard, spine, bladeEdge, tip);
    knife.position.set(0, 0, 0.22);
    knife.rotation.x = Math.PI / 2;
    handPivotR.add(knife);

    // Model Pump Shotgun 3D (Skill 2)
    const shotgun = new THREE.Group();
    const gunMetal = new THREE.MeshStandardMaterial({ color: 0x27272f, metalness: 0.7, roughness: 0.3 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.8 });
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.35, 10), gunMetal);
    barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.06, 0.45);
    const magTube = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.05, 8), gunMetal);
    magTube.rotation.x = Math.PI / 2; magTube.position.set(0, -0.02, 0.35);
    const pump = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.42), woodMat);
    pump.position.set(0, -0.03, 0.52);
    const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.18, 0.46), gunMetal);
    receiver.position.set(0, 0.02, -0.15);
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.22, 0.52), woodMat);
    stock.position.set(0, -0.06, -0.56); stock.rotation.x = 0.2;
    shotgun.add(barrel, magTube, pump, receiver, stock);
    shotgun.position.set(0, -0.04, 0.32);
    shotgun.visible = false;
    handPivotR.add(shotgun);

    // Model Điện thoại 3D (Skill 3: Strange Call)
    const phone = new THREE.Group();
    const phoneBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.44, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
    );
    const phoneScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.2, 0.36),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    phoneScreen.position.z = 0.027;
    phone.add(phoneBody, phoneScreen);
    phone.position.set(0, -rig.armH + 0.12, 0.24);
    phone.visible = false;
    rig.armLPivot.add(phone);

    // Aura Phase 2 (Vòng hào quang & các mảnh vỡ đỏ-trắng bay quanh)
    const p2Group = new THREE.Group();
    const p2Ring = new THREE.Mesh(
      new THREE.RingGeometry(1.0, 1.32, 28),
      new THREE.MeshBasicMaterial({ color: 0xe11d48, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
    );
    p2Ring.rotation.x = -Math.PI / 2;
    p2Ring.position.y = 0.07;
    p2Group.add(p2Ring);

    const shards = [];
    const shardMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e });
    for (let i = 0; i < 6; i++) {
      const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), shardMat);
      p2Group.add(s);
      shards.push({ mesh: s, ang: (i / 6) * Math.PI * 2, h: 0.9 + (i % 3) * 0.65 });
    }
    p2Group.visible = false;
    rig.root.add(p2Group);

    rig.handPivotR = handPivotR;
    rig.knife = knife;
    rig.edgeMat = edgeMat;
    rig.shotgun = shotgun;
    rig.phone = phone;
    rig.eyeLight = eyeLight;
    rig.eyeMatL = eyeMatL;
    rig.eyeMatR = eyeMatR;
    rig.p2Group = p2Group;
    rig.p2Ring = p2Ring;
    rig.shards = shards;

    return rig;
  }

  // 4. REWORK FULL CUTSCENE PHASE 2 (6.6s — 5 CẢNH QUAY CHI TIẾT)
  function triggerPhase2Cutscene(f, api) {
    if (f.phase2Triggered) return;
    f.phase2Triggered = true;
    f.phase2 = true;

    // Buff Phase 2
    f.maxHp += 100;
    f.hp = Math.min(f.maxHp, f.hp + 150);
    if (f.rig.eyeLight) { f.rig.eyeLight.color.setHex(0xffe4e6); f.rig.eyeLight.intensity = 2.4; }
    if (f.rig.edgeMat) { f.rig.edgeMat.emissive.setHex(0xe11d48); f.rig.edgeMat.emissiveIntensity = 0.9; }
    if (f.rig.p2Group) f.rig.p2Group.visible = true;

    if (f.isLocal) api.sendCustomEvent({ type: 'PHASE2' });

    const THREE = api.THREE;
    const cg = api.cutsceneObj.group;
    const baseY = api.cutsceneObj.baseY;
    let victimRig, killerRig, bloodPool;
    const dustMotes = [];
    let slashFired = false;

    api.startCutscene(
      6.6,
      () => {
        api.AudioFX.cutscene();
        victimRig = buildHappinessRig(api);
        killerRig = buildHappinessRig(api);
        cg.add(victimRig.root, killerRig.root);

        // Hạt bụi vàng bay trong luồng nắng cửa sổ
        const moteMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.65 });
        for (let i = 0; i < 28; i++) {
          const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), moteMat);
          m.position.set(-1 + Math.random() * 7, 0.8 + Math.random() * 4.5, (Math.random() - 0.5) * 4);
          cg.add(m);
          dustMotes.push({ mesh: m, spd: 0.3 + Math.random() * 0.5, ph: Math.random() * 6 });
        }

        // Vũng máu dưới ghế (ẩn ban đầu, loang ra khi chém)
        bloodPool = new THREE.Mesh(
          new THREE.CircleGeometry(1.7, 24),
          new THREE.MeshBasicMaterial({ color: 0x7f1d1d, transparent: true, opacity: 0 })
        );
        bloodPool.rotation.x = -Math.PI / 2;
        bloodPool.position.set(0.2, 0.04, 0.2);
        cg.add(bloodPool);

        // Tư thế Victim ngồi trên ghế dưới ánh nắng
        victimRig.root.position.set(0, 0.32, 0);
        victimRig.root.rotation.set(0, Math.PI * 0.16, 0);
        victimRig.legLPivot.rotation.x = -Math.PI / 2;
        victimRig.legRPivot.rotation.x = -Math.PI / 2;
        victimRig.armLPivot.rotation.x = -0.55;
        victimRig.armRPivot.rotation.x = -0.55;
        victimRig.knife.visible = false;

        // Killer xuất phát từ góc tối mọc cỏ phía sau
        killerRig.root.position.set(-5.2, 0, -5.2);
        killerRig.root.rotation.set(0, Math.PI * 0.25, 0);
        killerRig.eyeLight.intensity = 2.6;
        api.cutsceneObj.slashFlash.material.opacity = 0;
      },
      (t, dt, subEl) => {
        // Bay bụi nắng
        for (const d of dustMotes) {
          d.mesh.position.y += Math.sin(t * 1.5 + d.ph) * 0.15 * dt;
          d.mesh.position.x += Math.cos(t + d.ph) * 0.1 * dt;
        }

        if (t < 1.8) {
          // CẢNH 1: Cận cảnh căn phòng kính u tối & Victim ngồi trên ghế dưới nắng
          const p = t / 1.8;
          subEl.textContent = 'Bước 11: Căn phòng kính mọc cỏ u tối... và kẻ ngồi trên chiếc ghế dưới ánh nắng.';
          api.camera.position.set(-2.6 + p * 1.2, baseY + 3.4 - p * 0.5, 6.2 - p * 1.4);
          api.camera.lookAt(0, baseY + 2.1, 0);
          victimRig.bodyPivot.rotation.x = 0.18 + Math.sin(t * 2.8) * 0.06;
          victimRig.headPivot.rotation.z = Math.sin(t * 7) * 0.08;
        } else if (t < 3.0) {
          // CẢNH 2: Killer bước từng bước tiến lại từ bóng tối cỏ dại
          const p = (t - 1.8) / 1.2;
          subEl.textContent = '"Cuối cùng... ta cũng tìm thấy Hạnh Phúc."';
          killerRig.root.position.lerpVectors(new THREE.Vector3(-5.2, 0, -5.2), new THREE.Vector3(-0.6, 0, 1.4), p);
          killerRig.root.lookAt(0, baseY + 1.5, 0);
          const walk = Math.sin(t * 14) * 0.65;
          killerRig.legLPivot.rotation.x = walk; killerRig.legRPivot.rotation.x = -walk;
          killerRig.armLPivot.rotation.x = -walk * 0.6;
          killerRig.armRPivot.rotation.x = -1.1 - p * 1.1; // Giơ dao lên chuẩn bị chém
          killerRig.bodyPivot.rotation.x = 0.25;
          api.camera.position.set(2.4, baseY + 2.7, 4.3);
          api.camera.lookAt(0, baseY + 2.1, 0);
        } else if (t < 3.85) {
          // CẢNH 3: Slow-motion lao lên chém hạ sát Victim!
          const p = (t - 3.0) / 0.85;
          if (!slashFired) {
            slashFired = true;
            api.AudioFX.slash();
            api.AudioFX.heavyHit();
            api.spawnParticles(new THREE.Vector3(0, baseY + 2.2, 0), 0xe11d48, 28, 11);
            spawn3DSlash(api, new THREE.Vector3(0, baseY + 0.6, 0), 0.3, 0.5, 0.6, 3.2, 0xe11d48, 0.55);
          }
          subEl.textContent = 'Một nhát dao đoạt mạng bản thể tương lai!';
          killerRig.root.position.set(-0.2, 0, 1.15);
          killerRig.armRPivot.rotation.x = -2.2 + Math.min(1, p * 2.5) * 3.1;
          killerRig.bodyPivot.rotation.y = -0.5 + Math.min(1, p * 2.5) * 1.1;
          killerRig.legLPivot.rotation.x = 0; killerRig.legRPivot.rotation.x = 0;

          // Victim ngã gục khỏi ghế xuống cỏ
          victimRig.root.position.y = Math.max(-0.45, 0.32 - p * 1.2);
          victimRig.root.position.z = -p * 1.1;
          victimRig.root.rotation.x = -p * 1.55;
          bloodPool.material.opacity = Math.min(0.82, p * 1.1);
          bloodPool.scale.setScalar(0.4 + p * 0.9);

          api.cutsceneObj.slashFlash.material.opacity = Math.max(0, 1 - p * 2);
          api.cutsceneObj.slashFlash.scale.setScalar(1 + p * 3.5);
          api.camera.position.set(2.8 - p * 0.6, baseY + 2.3, 3.2);
          api.camera.lookAt(0, baseY + 1.9, 0);
        } else if (t < 5.35) {
          // CẢNH 4: Killer lau/xoay dao rồi tự mình ngồi lên chiếc ghế trong ánh nắng
          const p = (t - 3.85) / 1.5;
          victimRig.root.visible = false;
          subEl.textContent = '"Hóa ra... kẻ ngồi trên chiếc ghế này từ đầu chính là ta."';
          if (p < 0.45) {
            const q = p / 0.45;
            killerRig.root.position.lerpVectors(new THREE.Vector3(-0.2, 0, 1.15), new THREE.Vector3(0, 0.1, 0.15), q);
            killerRig.root.rotation.y = Math.PI * (0.2 + q * 0.05);
            killerRig.handPivotR.rotation.z = q * Math.PI * 2;
            killerRig.armRPivot.rotation.x = -0.5;
          } else {
            const q = (p - 0.45) / 0.55;
            killerRig.root.position.set(0, 0.1 + q * 0.22, 0.15 - q * 0.15);
            killerRig.root.rotation.set(0, Math.PI * 0.16, 0);
            killerRig.legLPivot.rotation.x = -q * (Math.PI / 2);
            killerRig.legRPivot.rotation.x = -q * (Math.PI / 2);
            killerRig.armLPivot.rotation.x = -q * 0.5;
            killerRig.armRPivot.rotation.x = -q * 0.5;
            killerRig.bodyPivot.rotation.y = 0;
          }
          api.camera.position.set(1.3, baseY + 2.6, 4.4 - p * 0.9);
          api.camera.lookAt(0, baseY + 2.1, 0);
        } else {
          // CẢNH 5: Zoom cận cảnh đôi mắt bừng sáng -> Kết thúc Cutscene!
          const p = (t - 5.35) / 1.25;
          subEl.textContent = 'PHASE 2: THE SINNER AWAKENS! (+150 HP, +100 Max HP, +25% Sát thương, -20% CD)';
          killerRig.headPivot.rotation.z = Math.sin(t * 24) * 0.12;
          killerRig.eyeLight.intensity = 2.6 + p * 3.0;
          killerRig.p2Group.visible = true;
          killerRig.p2Ring.rotation.z += dt * 4;
          api.camera.position.set(0.45, baseY + 2.65, 3.2 - p * 1.15);
          api.camera.lookAt(0, baseY + 2.55, 0);
        }
      },
      () => {
        // Dọn dẹp sạch sẽ phòng cutscene
        if (victimRig) cg.remove(victimRig.root);
        if (killerRig) cg.remove(killerRig.root);
        if (bloodPool) cg.remove(bloodPool);
        dustMotes.forEach(d => cg.remove(d.mesh));
        api.addToast('THE HAPPINESS PHASE 2 ĐÃ THỨC TỈNH!', '#ffffff');
      }
    );
  }

  // 5. ĐĂNG KÝ NHÂN VẬT VỚI ENGINE
  registerCharacter({
    id: 'happiness',
    name: 'The Happiness',
    role: 'Rushdown / Assassin',
    difficulty: '★★★★☆ (Khó - Cần giữ nhịp combo)',
    maxHp: 1000,
    speed: 14.6,
    hurtRadius: 1.05,
    m1Range: 4.4,
    m1Damages: [22, 24, 26, 38],
    m1Cooldown: 0.34,
    meterTitle: 'HAPPINESS METER (Phase 2 @ 50% HP)',
    lore: 'Bước 4: Nhận một cuộc gọi kỳ lạ... Trollface đi tìm Hạnh Phúc qua những không gian vô định, cho tới căn phòng kính mọc cỏ lơ lửng giữa hư vô. Hắn hạ sát bản thể tương lai trên ghế dưới ánh nắng, rồi ngồi thế chỗ và thực hiện cuộc gọi cho quá khứ.',
    passives: [
      { name: 'Happiness Meter', desc: 'Tích % Happiness qua đòn M1 (+4%), Skill (+15%) và khi nhận sát thương (+5%). Tăng sát thương Shotgun.' },
      { name: 'Serrated Sanity', desc: 'M1 Hit 4 và Mania Slash gây Bleed (chảy máu 3s). Mỗi 10% Happiness tăng +1.5% tốc chạy.' },
      { name: 'Time Loop Paradox (Phase 2)', desc: 'Khi HP ≤ 50% (500 HP), kích hoạt Cutscene 3D tại phòng kính u tối: hồi +150 HP, +100 Max HP, +25% Sát thương & -20% Hồi chiêu!' }
    ],
    m1Desc: 'Happiness Knife (4 Hit): 4 động tác chém & đâm dao thực tế (22 → 24 → 26 → 38 DMG). Hit 4 xoay ngược chuôi đâm xuyên gây Bleed.',
    skills: [
      { key: '1', name: 'Mania Slash', cd: 6, desc: 'Lao xoáy để lại bóng ma, chém chữ X đỏ-trắng gây 85 DMG + Bleed và +15% Happiness.' },
      { key: '2', name: 'Shotgun', cd: 9, desc: 'Bắn đạn chùm Shotgun (Wiki TUI): 7 tia đạn gây 65–115 DMG tùy cự ly & % Happiness, đẩy lùi mạnh.' },
      { key: '3', name: 'Strange Call', cd: 13, desc: 'Nghe điện thoại từ tương lai: Hồi 95 HP (125 HP ở Phase 2), +20% Happiness và +25% tốc chạy trong 3s.' },
      { key: '4', name: 'Give Happiness', cd: 15, desc: 'Vồ khống chế đối thủ khụy gối run rẩy 1.6s (Wiki TUI) rồi đâm liên hoàn 3 nhát dao (135 DMG).' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildHappinessRig,
    slashColor: (att) => att.phase2 ? 0xe11d48 : 0xffffff,
    getDmgMult: (att) => att.phase2 ? 1.25 : 1.0,
    getCdMult: (att) => att.phase2 ? 0.80 : 1.0,
    getSpeed: (f) => f.cfg.speed * (1 + (f.meter / 100) * 0.15) * (f.phase2 ? 1.1 : 1.0),
    getMeterPercent: (f) => Math.round(f.meter),
    getMeterLabel: (f) => Math.round(f.meter) + '%',

    getM1HitOpts: (att, step) => ({
      bleed: step === 4 ? 3.0 : 0,
      stun: step === 4 ? 0.28 : 0.08,
      kb: step === 4 ? 9.5 : 2.2
    }),
    onM1Hit: (att, def, step) => {
      att.meter = Math.min(100, att.meter + 4);
    },

    // VFX & Timer riêng cho từng hit M1 (4 động tác riêng)
    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.30;
      const col = att.phase2 ? 0xe11d48 : 0xf4f4f5;
      if (step === 1) spawn3DSlash(api, att.pos, att.yaw, -0.45, 0.55, 3.2, col, 0.22);
      else if (step === 2) spawn3DSlash(api, att.pos, att.yaw, 0.35, -0.5, 3.3, col, 0.22);
      else if (step === 3) spawn3DSlash(api, att.pos, att.yaw, -0.75, 0.85, 3.6, 0xe11d48, 0.28);
      else if (step === 4) spawnThrustCone(api, att.pos, att.yaw, 0xe11d48);
    },

    // 4 SKILLS (Giữ nguyên cơ chế, nâng cấp toàn diện Animation & VFX)
    castSkill: (att, def, idx, api) => {
      const mult = att.phase2 ? 1.25 : 1.0;
      const fwd = new api.THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));

      if (idx === 0) {
        // [1] Mania Slash
        att.animAction = 'spin';
        att.animTimer = 0.48;
        att.custom.skillAnim = 'mania';
        att.custom.skillTime = 0;
        att.vel.x = fwd.x * 26; att.vel.z = fwd.z * 26;
        api.AudioFX.slash();
        [0, 120, 240].forEach((ms) => {
          setTimeout(() => {
            if (att.hp > 0) spawnAfterimage(api, att.pos, att.yaw, att.phase2 ? 0x4c0519 : 0x09090d);
          }, ms);
        });
        spawn3DSlash(api, att.pos, att.yaw, 0.55, 0.7, 4.0, 0xe11d48, 0.35);
        spawn3DSlash(api, att.pos, att.yaw, -0.55, -0.7, 4.0, 0xffffff, 0.35);
        if (api.isHitInCone(att, def, 6.0, -0.25)) {
          api.applyHit(att, def, 85 * mult, { bleed: 3.0, kb: 5, stun: 0.28 }, 'Mania Slash');
          att.meter = Math.min(100, att.meter + 15);
        }
      } else if (idx === 1) {
        // [2] Happiness Shotgun
        att.animAction = 'shotgun';
        att.animTimer = 0.44;
        att.custom.skillAnim = 'shotgun';
        att.custom.skillTime = 0;
        att.rig.shotgun.visible = true;
        att.rig.knife.visible = false;
        setTimeout(() => {
          if (att.rig.shotgun) att.rig.shotgun.visible = false;
          if (att.rig.knife) att.rig.knife.visible = true;
        }, 460);

        api.AudioFX.shotgun();
        spawnShotgunPellets(api, att.pos, att.yaw);
        api.spawnRingVFX(att.pos.clone().addScaledVector(fwd, 1.5), 0xfef08a, 0.2, 2.2, 0.24, 1.5);
        api.spawnParticles(att.pos.clone().addScaledVector(fwd, 1.6), 0xfacc15, 14, 10);

        if (api.isHitInCone(att, def, 13.0, 0.42)) {
          const dist = att.pos.distanceTo(def.pos);
          const closeFactor = Math.max(0.45, 1 - dist / 14.5);
          const meterBonus = 1 + (att.meter / 100) * 0.32;
          const dmg = 102 * closeFactor * meterBonus * mult;
          api.applyHit(att, def, dmg, { kb: 12.5, stun: 0.32 }, 'Happiness Shotgun');
          att.meter = Math.min(100, att.meter + 12);
        }
      } else if (idx === 2) {
        // [3] Strange Call
        att.animAction = 'phone';
        att.animTimer = 0.78;
        att.custom.skillAnim = 'phone';
        att.custom.skillTime = 0;
        att.rig.phone.visible = true;
        setTimeout(() => { if (att.rig.phone) att.rig.phone.visible = false; }, 800);

        api.AudioFX.phone();
        const heal = att.phase2 ? 125 : 95;
        att.hp = Math.min(att.maxHp, att.hp + heal);
        att.meter = Math.min(100, att.meter + 20);
        att.speedBuffTimer = 3.0;
        api.spawnRingVFX(att.pos, 0x38bdf8, 0.3, 4.2, 0.55, 1.8);
        setTimeout(() => api.spawnRingVFX(att.pos, 0xffffff, 0.3, 3.6, 0.45, 2.2), 180);
        api.spawnParticles(att.pos, 0x38bdf8, 14, 6);
        api.addToast(`Strange Call: +${heal} HP & +25% Tốc độ`, '#38bdf8');
      } else if (idx === 3) {
        // [4] Give Happiness (Vồ khụy gối + 3 nhát đâm có animation từng nhát)
        att.animAction = 'lunge';
        att.animTimer = 0.42;
        att.vel.x = fwd.x * 28; att.vel.z = fwd.z * 28;
        api.AudioFX.slash();
        spawnAfterimage(api, att.pos, att.yaw, 0xe11d48);

        setTimeout(() => {
          if (!def || def.hp <= 0) return;
          if (att.pos.distanceTo(def.pos) <= 5.2) {
            def.grabbedTimer = 1.65;
            att.stunTimer = 1.4;
            att.custom.skillAnim = 'give_exec';
            att.custom.skillTime = 0;
            api.addToast('GIVE HAPPINESS! Khống chế đối thủ!', '#e11d48');

            [0.32, 0.74, 1.18].forEach((delay, sIdx) => {
              setTimeout(() => {
                if (def.hp <= 0) return;
                api.AudioFX.slash();
                api.spawnParticles(def.pos, 0xe11d48, 14, 8);
                spawn3DSlash(api, def.pos, att.yaw, sIdx === 2 ? 0.8 : -0.4, sIdx % 2 === 0 ? 0.5 : -0.5, 2.5, 0xe11d48, 0.22);
                api.applyHit(att, def, 45 * mult, {
                  kb: sIdx === 2 ? 11 : 0, bleed: sIdx === 2 ? 3 : 0, ignoreBlock: true
                }, 'Give Happiness');
              }, delay * 1000);
            });
          }
        }, 210);
      }
    },

    onTakeDamage: (def, att, dmg, api) => {
      def.meter = Math.min(100, def.meter + 5);
      if (!def.phase2Triggered && def.hp > 0 && def.hp <= def.maxHp * 0.5) {
        triggerPhase2Cutscene(def, api);
      }
    },

    onNetEvent: (f, other, payload, api) => {
      if (payload?.type === 'PHASE2' && !f.phase2Triggered) {
        triggerPhase2Cutscene(f, api);
      }
    },

    // ANIMATION CONTROLLER CHUYÊN SÂU (Ghi đè chuyển động chung để cực kỳ mượt & thật)
    onUpdate: (f, other, dt, timeNow, api) => {
      if (f.isLocal) updateLocalVFX(dt, api);
      const rig = f.rig;
      const baseH = rig.legH || 1.36;

      // Reset khớp cổ tay & thân
      rig.handPivotR.rotation.set(0, 0, 0);
      rig.bodyPivot.position.y = baseH;
      rig.headPivot.rotation.set(0, 0, 0);

      // Phase 2 Aura & Eye Pulse
      const eyePulse = 0.78 + Math.sin(timeNow * (f.phase2 ? 14 : 4)) * 0.22;
      rig.eyeMatL.opacity = eyePulse; rig.eyeMatR.opacity = eyePulse;
      if (f.phase2 && rig.p2Group) {
        rig.p2Ring.rotation.z += dt * 3.5;
        for (const s of rig.shards) {
          s.ang += dt * 2.8;
          s.mesh.position.set(Math.cos(s.ang) * 1.35, s.h + Math.sin(timeNow * 4 + s.ang) * 0.25, Math.sin(s.ang) * 1.35);
          s.mesh.rotation.y += dt * 3;
        }
      }

      // 1) Animation thực thi Give Happiness (3 nhát đâm)
      if (f.custom.skillAnim === 'give_exec') {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (st < 1.45) {
          rig.bodyPivot.rotation.x = 0.38;
          rig.headPivot.rotation.x = 0.25;
          const phase = (st % 0.42) / 0.42;
          const plunge = Math.sin(phase * Math.PI);
          rig.armRPivot.rotation.x = -0.6 - plunge * 1.85;
          rig.armRPivot.rotation.z = 0.25 - plunge * 0.45;
          rig.handPivotR.rotation.x = Math.PI * 0.9; // Cầm ngược dao đâm xuống!
          rig.armLPivot.rotation.x = -1.2;
          return;
        } else {
          f.custom.skillAnim = null;
        }
      }

      // 2) Animation riêng của 4 Hit M1 (Knife)
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const swing = 1 - Math.pow(1 - p, 3); // EaseOutCubic
        const s = f.custom.m1Step;

        if (s === 1) {
          // Hit 1: Chém chéo thuận tay từ phải sang trái
          rig.bodyPivot.rotation.y = -0.55 + swing * 1.25;
          rig.bodyPivot.rotation.x = 0.16;
          rig.armRPivot.rotation.x = -2.1 + swing * 2.7;
          rig.armRPivot.rotation.z = 0.55 - swing * 1.2;
          rig.handPivotR.rotation.z = 0.35;
          rig.armLPivot.rotation.x = 0.4;
        } else if (s === 2) {
          // Hit 2: Quạt ngược tay trái -> phải
          rig.bodyPivot.rotation.y = 0.65 - swing * 1.3;
          rig.bodyPivot.rotation.x = 0.14;
          rig.armRPivot.rotation.x = -1.25;
          rig.armRPivot.rotation.z = -1.15 + swing * 2.25;
          rig.handPivotR.rotation.y = -0.5 + swing * 1.0;
          rig.armLPivot.rotation.z = -0.6;
        } else if (s === 3) {
          // Hit 3: Xoay 360 độ chém hất ngược lên
          rig.bodyPivot.position.y = baseH - Math.sin(p * Math.PI) * 0.22;
          rig.bodyPivot.rotation.y = swing * Math.PI * 2;
          rig.armRPivot.rotation.x = 0.4 - swing * 2.6;
          rig.armRPivot.rotation.z = 0.65;
          rig.armLPivot.rotation.z = -0.75;
        } else if (s === 4) {
          // Hit 4: Xoay cổ tay lao người đâm thẳng cực mạnh
          rig.bodyPivot.rotation.x = 0.38 * Math.sin(p * Math.PI * 0.85);
          rig.bodyPivot.rotation.y = -0.35 + swing * 0.35;
          rig.armRPivot.rotation.x = -1.55;
          rig.handPivotR.rotation.x = 0.25; // Chĩa thẳng mũi dao về trước
          rig.armLPivot.rotation.x = 0.7;
          rig.legLPivot.rotation.x = -0.45 * swing;
          rig.legRPivot.rotation.x = 0.55 * swing;
        }
        return;
      }

      // 3) Skill Animation riêng (Mania / Shotgun / Phone)
      if (f.animTimer > 0) {
        if (f.custom.skillAnim === 'shotgun') {
          f.custom.skillTime += dt;
          const recoil = Math.exp(-f.custom.skillTime * 11) * 0.55;
          rig.armRPivot.rotation.x = -1.58 - recoil;
          rig.armLPivot.rotation.x = -1.35 - recoil;
          rig.armLPivot.rotation.z = 0.55; // Tay trái đỡ ốp lót súng
          rig.bodyPivot.rotation.x = -recoil * 0.4;
          return;
        }
        if (f.custom.skillAnim === 'phone') {
          rig.headPivot.rotation.z = -0.22;
          rig.armLPivot.rotation.x = -2.35;
          rig.armLPivot.rotation.z = -0.55;
          rig.armRPivot.rotation.x = 0.2;
          rig.handPivotR.rotation.z = Math.sin(timeNow * 6) * 0.12;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 4) Idle / Run tinh chỉnh cho Assassin cầm dao
      const isMoving = f.vel.lengthSq() > 1.5 || (f.isLocal && (Math.abs(rig.legLPivot.rotation.x) > 0.08));
      if (!f.blocking && f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          rig.bodyPivot.rotation.x = 0.2;
          rig.armRPivot.rotation.x = 0.48; // Kéo tay cầm dao về sau khi chạy săn mồi
          rig.handPivotR.rotation.x = -0.35;
        } else {
          // Idle: Thở nhẹ, cổ giật nhẹ, cổ tay xoay dao sẵn sàng
          const breath = Math.sin(timeNow * 2.6);
          rig.bodyPivot.position.y = baseH + breath * 0.035;
          rig.headPivot.rotation.z = Math.sin(timeNow * (f.phase2 ? 12 : 3.2)) * (f.phase2 ? 0.13 : 0.05);
          rig.armRPivot.rotation.x = -0.18 + breath * 0.05;
          rig.armRPivot.rotation.z = 0.16;
          rig.handPivotR.rotation.z = Math.sin(timeNow * 2.2) * 0.15;
          rig.armLPivot.rotation.z = -0.12;
        }
      }
    },

    // AI BOT THÔNG MINH
    updateAI: (bot, target, dist, dt, api) => {
      if (bot.hp < bot.maxHp * 0.72 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.0; return true;
      }
      if (dist < 5.6 && bot.cds[3] <= 0 && Math.random() < 0.45) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.5; return true;
      }
      if (dist < 10.5 && bot.cds[1] <= 0 && Math.random() < 0.5) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.0; return true;
      }
      if (dist < 6.2 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 0.9; return true;
      }
      return false;
    }
  });
})();