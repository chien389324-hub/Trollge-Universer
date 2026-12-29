/* ============================================================
   THE TALL GUY — ZERO-LAG & PVP BALANCED (TUI Wiki & Lore Accurate)
   Đặt cùng thư mục với Trollge.html và thêm:
   <script src="tallguy.js"></script>
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT CHUẨN ẢNH #2 (Đen kịt, KHÔNG mắt, chỉ có 2 hàng răng trắng)
  function createTallGuyFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#010102';
    ctx.fillRect(0, 0, 512, 512);

    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.ellipse(256, 256, 212, 212, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2 hàng răng trắng xám lởm chởm cong lệch đặc trưng
    const upperTeeth = [
      [100, 198, 28, 22], [134, 208, 34, 24], [174, 216, 36, 24],
      [216, 220, 34, 23], [256, 220, 32, 22], [294, 216, 34, 22],
      [334, 208, 30, 22], [370, 196, 24, 20]
    ];
    const lowerTeeth = [
      [114, 336, 26, 24], [146, 350, 34, 28], [186, 360, 34, 30],
      [226, 366, 34, 28], [266, 366, 32, 28], [304, 360, 30, 26],
      [340, 348, 28, 24], [374, 336, 20, 20]
    ];

    function drawToothRow(list) {
      for (const [x, y, w, h] of list) {
        const tg = ctx.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, w * 0.85);
        tg.addColorStop(0, '#f4f4f5');
        tg.addColorStop(0.65, '#9ca3af');
        tg.addColorStop(1, '#111115');
        ctx.fillStyle = tg;
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 5);
        ctx.fill();
      }
    }
    drawToothRow(upperTeeth);
    drawToothRow(lowerTeeth);

    return c;
  }

  const faceCanvas = createTallGuyFaceCanvas();

  // 2. HỆ THỐNG VFX POOL (TÁI SỬ DỤNG MESH — KHÔNG CẤP PHÁT BỘ NHỚ GÂY LAG)
  let poolReady = false;
  const slashPool = [];
  const screamPool = [];
  const shardPool = [];
  const activeEffects = [];
  let giantHandObj = null;

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // Pool vệt chém Colossal Axe (6 slot)
    const slashGeo = new THREE.RingGeometry(2.6, 4.4, 20, 1, -Math.PI * 0.45, Math.PI * 0.92);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xd4d4d8, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false
      });
      const arc = new THREE.Mesh(slashGeo, mat);
      const holder = new THREE.Group();
      holder.add(arc);
      holder.visible = false;
      api.scene.add(holder);
      slashPool.push({ holder, arc, mat, busy: false });
    }

    // Pool sóng âm Eldritch Scream (5 vòng)
    const screamGeo = new THREE.RingGeometry(0.85, 1.0, 24);
    for (let i = 0; i < 5; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x991b1b, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(screamGeo, mat);
      m.visible = false;
      api.scene.add(m);
      screamPool.push({ mesh: m, mat, busy: false });
    }

    // Pool gai địa chấn mực đen cho Blackwork Stomp & Ink Deluge (8 gai)
    const shardGeo = new THREE.ConeGeometry(0.45, 2.2, 5);
    const shardMat = new THREE.MeshStandardMaterial({ color: 0x050508, roughness: 0.7 });
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(shardGeo, shardMat);
      m.visible = false;
      api.scene.add(m);
      shardPool.push({ mesh: m, busy: false });
    }

    // Bàn tay Inkwell khổng lồ 5 ngón (tạo 1 lần dùng mãi)
    const handGroup = new THREE.Group();
    const inkMat = new THREE.MeshStandardMaterial({ color: 0x040407, roughness: 0.55 });
    const puddle = new THREE.Mesh(
      new THREE.CircleGeometry(2.5, 20),
      new THREE.MeshBasicMaterial({ color: 0x020204, transparent: true, opacity: 0.92 })
    );
    puddle.rotation.x = -Math.PI / 2; puddle.position.y = 0.04;
    handGroup.add(puddle);

    const handBody = new THREE.Group();
    const palm = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.6, 0.7), inkMat);
    palm.position.y = 0.8;
    handBody.add(palm);

    const fingers = [];
    for (let f = -2; f <= 2; f++) {
      const pivot = new THREE.Group();
      pivot.position.set(f * 0.27, 1.55, 0);
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.35, 0.22), inkMat);
      seg.position.y = 0.68;
      pivot.add(seg);
      handBody.add(pivot);
      fingers.push(pivot);
    }
    handGroup.add(handBody);
    handGroup.visible = false;
    api.scene.add(handGroup);
    giantHandObj = { group: handGroup, body: handBody, fingers };
  }

  function playAxeSlash(api, pos, yaw, tiltX, tiltZ, color = 0xa1a1aa, scale = 1.0) {
    ensurePools(api);
    const slot = slashPool.find(s => !s.busy) || slashPool[0];
    slot.busy = true;
    slot.mat.color.setHex(color);
    slot.mat.opacity = 0.88;
    slot.holder.position.set(pos.x, pos.y + 2.5, pos.z);
    slot.holder.rotation.set(0, yaw, 0);
    slot.holder.scale.setScalar(scale);
    slot.arc.rotation.set(Math.PI / 2 + tiltX, tiltZ, 0);
    slot.holder.visible = true;
    activeEffects.push({
      type: 'slash', slot, age: 0, dur: 0.28, spin: (tiltZ >= 0 ? 1 : -1) * 4.8
    });
  }

  function playScreamWaves(api, pos) {
    ensurePools(api);
    for (let i = 0; i < 4; i++) {
      const slot = screamPool[i];
      slot.busy = true;
      slot.mat.color.setHex(i % 2 === 0 ? 0x991b1b : 0x18181b);
      slot.mat.opacity = 0.85;
      slot.mesh.position.set(pos.x, pos.y + 4.4, pos.z);
      slot.mesh.rotation.x = Math.PI / 2;
      slot.mesh.scale.setScalar(0.8);
      slot.mesh.visible = true;
      activeEffects.push({
        type: 'scream', slot, age: -i * 0.09, dur: 0.55, maxScale: 13.5
      });
    }
  }

  function playGroundSpikes(api, pos, radius = 4.2) {
    ensurePools(api);
    for (let i = 0; i < shardPool.length; i++) {
      const s = shardPool[i];
      const ang = (i / shardPool.length) * Math.PI * 2 + 0.2;
      s.busy = true;
      s.mesh.position.set(pos.x + Math.cos(ang) * radius, -1.2, pos.z + Math.sin(ang) * radius);
      s.mesh.rotation.set((Math.random() - 0.5) * 0.35, ang, (Math.random() - 0.5) * 0.35);
      s.mesh.visible = true;
      activeEffects.push({ type: 'spike', slot: s, age: 0, dur: 0.65 });
    }
  }

  function playInkwellHand(api, pos) {
    ensurePools(api);
    giantHandObj.group.position.set(pos.x, 0, pos.z);
    giantHandObj.body.position.y = -2.0;
    giantHandObj.group.visible = true;
    activeEffects.push({ type: 'hand', age: 0, dur: 1.45 });
  }

  function updateTallGuyVFX(dt) {
    for (let i = activeEffects.length - 1; i >= 0; i--) {
      const fx = activeEffects[i];
      fx.age += dt;
      if (fx.age < 0) continue;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'slash') {
        fx.slot.arc.rotation.z += fx.spin * dt;
        fx.slot.mat.opacity = 0.88 * (1 - t);
        if (t >= 1) { fx.slot.holder.visible = false; fx.slot.busy = false; activeEffects.splice(i, 1); }
      } else if (fx.type === 'scream') {
        const sc = 0.8 + t * fx.maxScale;
        fx.slot.mesh.scale.setScalar(sc);
        fx.slot.mesh.position.y = 4.4 - t * 2.4;
        fx.slot.mat.opacity = 0.85 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeEffects.splice(i, 1); }
      } else if (fx.type === 'spike') {
        const lift = t < 0.25 ? (t / 0.25) : Math.max(0, 1 - (t - 0.25) / 0.75);
        fx.slot.mesh.position.y = -1.2 + lift * 2.1;
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeEffects.splice(i, 1); }
      } else if (fx.type === 'hand') {
        const emerge = t < 0.2 ? (t / 0.2) : (t > 0.8 ? (1 - t) / 0.2 : 1);
        giantHandObj.body.position.y = -2.2 + emerge * 2.5;
        const curl = emerge * 0.65;
        for (const fg of giantHandObj.fingers) fg.rotation.x = curl;
        if (t >= 1) { giantHandObj.group.visible = false; activeEffects.splice(i, 1); }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #4 (Cao kều mảnh khảnh, tay dài, cổ thon, rìu khổng lồ)
  function buildTallGuyRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x030304,
      headColor: 0x010102,
      torsoW: 1.12, torsoH: 2.15, torsoD: 0.56,
      legW: 0.44, legH: 2.30,
      armW: 0.36, armH: 2.58,
      headSize: 1.18,
      hasNeck: true,
      neckHeight: 0.72,
      faceCanvas
    });

    // Viền tối mờ ở vai giúp phân tách tay & thân trong map tối mà không tốn đèn
    const ribMat = new THREE.MeshStandardMaterial({ color: 0x0b0b10, roughness: 0.9 });
    const chestShade = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.22, 0.60), ribMat);
    chestShade.position.y = rig.torsoH - 0.14;
    rig.bodyPivot.add(chestShade);

    // Cổ tay phải gắn Colossal Axe
    const handPivotR = new THREE.Group();
    handPivotR.position.set(0, -rig.armH + 0.15, 0.15);
    rig.armRPivot.add(handPivotR);

    // Model Colossal Axe 3D (Rìu chiến khổng lồ đen-thép sắc bén)
    const axe = new THREE.Group();
    const shaftMat = new THREE.MeshStandardMaterial({ color: 0x111116, roughness: 0.85 });
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0x3f3f46, metalness: 0.75, roughness: 0.28 });
    const inkEdgeMat = new THREE.MeshStandardMaterial({ color: 0x9ca3af, metalness: 0.85, roughness: 0.2 });

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 4.9, 8), shaftMat);
    pole.position.y = 1.9;
    const headBase = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.7, 0.45), bladeMat);
    headBase.position.set(0, 3.7, 0.18);
    const mainBlade = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.55, 1.15), bladeMat);
    mainBlade.position.set(0, 3.7, 0.72);
    const sharpEdge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.60, 0.22), inkEdgeMat);
    sharpEdge.position.set(0, 3.7, 1.32);
    const backSpike = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.65, 4), bladeMat);
    backSpike.rotation.x = -Math.PI / 2;
    backSpike.position.set(0, 3.7, -0.35);

    axe.add(pole, headBase, mainBlade, sharpEdge, backSpike);
    axe.rotation.x = Math.PI / 2;
    axe.visible = false;
    handPivotR.add(axe);

    rig.handPivotR = handPivotR;
    rig.colossalAxe = axe;
    return rig;
  }

  // 4. ĐĂNG KÝ THE TALL GUY VÀO GAME ENGINE
  registerCharacter({
    id: 'tallguy',
    name: 'The Tall Guy',
    role: 'Colossal Tank / Ink Control',
    difficulty: '★★☆☆☆ (Trung bình - Trâu bò, tầm siêu xa)',
    maxHp: 1320,
    speed: 11.6,
    hurtRadius: 1.38,
    m1Range: 5.8,
    m1Damages: [28, 30, 33, 44],
    m1Cooldown: 0.50,
    immuneKnockback: true,
    meterTitle: 'HOLLOW ABYSS (-8% DMG, Miễn Đẩy Lùi)',
    lore: 'Thực thể đen kịt khổng lồ cao ngang tầng 3 bãi đỗ xe, khuôn mặt đen đặc chỉ còn 2 hàng răng trắng, đầu luôn nghiêng và rung lắc dữ dội. Chuyên nghiền nát nạn nhân bằng chiếc rìu Colossal Axe, tiếng thét làm tê liệt và những vũng mực đen vực thẳm.',
    passives: [
      { name: 'Colossal Stature (Wiki)', desc: 'Miễn nhiễm hoàn toàn hiệu ứng đẩy lùi (Immune to Knockback). Tầm đánh M1 & kỹ năng siêu rộng (5.8m).' },
      { name: 'Hollow Abyss (Wiki)', desc: 'Không thể hồi máu, bù lại sở hữu 1320 HP khởi điểm và giáp bóng tối giảm 8% mọi sát thương nhận vào.' },
      { name: 'Ink Mark (Wiki)', desc: 'Tartarus Ink Wave gắn sợi dây Mực Đen nối liền mục tiêu trong 6s, mở khóa kích hoạt Inkwell trói chân từ xa.' }
    ],
    m1Desc: 'Colossal Axe (4 Hit): Vung rìu khổng lồ 4 đòn nặng nề (28 → 30 → 33 → 44 DMG), hit 4 giáng rìu gây chấn động mặt đất.',
    skills: [
      { key: '1', name: 'Blackwork Stomp', cd: 9.5, desc: 'Giậm chân tạo địa chấn: 75 DMG + Stun 0.75s ở tâm, tỏa 3 vòng sóng mực đen (22 DMG mỗi đợt).' },
      { key: '2', name: 'Eldritch Scream', cd: 10.5, desc: 'Ngửa đầu gào thét sóng âm diện rộng gây 50 DMG & làm chậm 45% trong 3.5s (chậm 70% nếu địch ≤ 25% HP!).' },
      { key: '3', name: 'Tartarus Ink / Inkwell', cd: 11, desc: 'Lần 1: Phóng sóng mực đen (65 DMG) gắn dây Ink Mark. Lần 2 (bấm [3] trong 5.5s): Trồi bàn tay khổng lồ trói địch 1.3s + 58 DMG!' },
      { key: '4', name: 'Ink Deluge', cd: 14, desc: 'Cúi người tóm lấy kẻ địch phía trước, nhấc bổng lên ngang đầu khổng lồ rồi quật xuống đất gây 85 + 10% Max HP!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildTallGuyRig,
    slashColor: () => 0x71717a,
    modifyIncomingDmg: (def, rawDmg) => rawDmg * 0.92, // Hollow Abyss: -8% damage taken
    getMeterPercent: (f, other) => (f.inkRecastWindow > 0 && other?.inkMarkTimer > 0) ? 100 : 0,
    getMeterLabel: (f, other) => (f.inkRecastWindow > 0 && other?.inkMarkTimer > 0) ? 'INKWELL READY [3]!' : 'HOLLOW ABYSS ACTIVE',

    canRecastSkill: (att, def, idx) => idx === 2 && att.inkRecastWindow > 0 && def?.inkMarkTimer > 0,
    getRecastName: () => 'INKWELL [3]!',

    getM1HitOpts: (att, step) => ({
      stun: step === 4 ? 0.35 : 0.10,
      kb: step === 4 ? 10.5 : 3.2
    }),

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.42;
      att.rig.colossalAxe.visible = true;
      clearTimeout(att.custom.axeHideTimer);
      att.custom.axeHideTimer = setTimeout(() => {
        if (att.rig.colossalAxe) att.rig.colossalAxe.visible = false;
      }, 480);

      if (step === 1) playAxeSlash(api, att.pos, att.yaw, 0.08, 0.15, 0xa1a1aa, 1.15);
      else if (step === 2) playAxeSlash(api, att.pos, att.yaw, -0.1, -0.18, 0xa1a1aa, 1.15);
      else if (step === 3) playAxeSlash(api, att.pos, att.yaw, -0.55, 0.65, 0xd4d4d8, 1.2);
      else if (step === 4) {
        setTimeout(() => {
          if (att.hp <= 0) return;
          api.AudioFX.heavyHit();
          const impactPos = att.pos.clone().add(new api.THREE.Vector3(Math.sin(att.yaw) * 3.4, 0, Math.cos(att.yaw) * 3.4));
          api.spawnRingVFX(impactPos, 0x18181b, 0.5, 4.8, 0.35);
          playGroundSpikes(api, impactPos, 2.2);
        }, 160);
      }
    },

    castSkill: (att, def, idx, api, isRecast) => {
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));

      // Recast: INKWELL
      if (isRecast && idx === 2) {
        att.inkRecastWindow = 0;
        att.animAction = 'inkwell';
        att.animTimer = 0.48;
        att.custom.skillAnim = 'inkwell';
        att.custom.skillTime = 0;
        api.AudioFX.ink();
        playInkwellHand(api, def.pos);
        api.addToast('INKWELL! Bàn tay mực trói chân!', '#818cf8');
        api.applyHit(att, def, 58, { stun: 1.3, kb: 0 }, 'Inkwell');
        def.inkMarkTimer = 0;
        if (att.isLocal) api.sendCustomEvent({ type: 'INKWELL', pos: def.pos.toArray() });
        return;
      }

      if (idx === 0) {
        // [1] Blackwork Stomp
        att.animAction = 'stomp';
        att.animTimer = 0.55;
        att.custom.skillAnim = 'stomp';
        att.custom.skillTime = 0;
        setTimeout(() => {
          if (att.hp <= 0) return;
          api.AudioFX.stomp();
          api.spawnRingVFX(att.pos, 0x09090d, 0.6, 8.5, 0.42);
          playGroundSpikes(api, att.pos, 4.0);
          if (att.pos.distanceTo(def.pos) <= 6.2) {
            api.applyHit(att, def, 75, { stun: 0.75, kb: 5.5 }, 'Blackwork Stomp');
          }
        }, 140);

        [0.42, 0.72, 1.02].forEach((delay, w) => {
          setTimeout(() => {
            if (att.hp <= 0 || def.hp <= 0) return;
            const r = 6.5 + w * 3.2;
            api.spawnRingVFX(att.pos, w === 2 ? 0xe11d48 : 0x27272a, 1.0, r, 0.4);
            api.AudioFX.heavyHit();
            if (att.pos.distanceTo(def.pos) <= r && def.pos.y < 1.8) {
              api.applyHit(att, def, 22, { kb: 3.5 }, 'Stomp Shockwave');
            }
          }, delay * 1000);
        });
      } else if (idx === 1) {
        // [2] Eldritch Scream
        att.animAction = 'scream';
        att.animTimer = 0.72;
        att.custom.skillAnim = 'scream';
        att.custom.skillTime = 0;
        api.AudioFX.scream();
        playScreamWaves(api, att.pos);

        if (att.pos.distanceTo(def.pos) <= 13.0) {
          const lowHp = (def.hp / def.maxHp) <= 0.25;
          const slowAmt = lowHp ? 0.70 : 0.45;
          api.applyHit(att, def, 50, { slow: 3.5, slowFactor: slowAmt, kb: 6 },
            lowHp ? 'Eldritch Scream (70% Slow!)' : 'Eldritch Scream (45% Slow)');
        }
      } else if (idx === 2) {
        // [3] Tartarus Ink Wave (Projectile dùng chung mesh gọn nhẹ)
        att.animAction = 'wave';
        att.animTimer = 0.42;
        att.custom.skillAnim = 'wave';
        att.custom.skillTime = 0;
        api.AudioFX.ink();

        const waveGroup = new THREE.Group();
        const waveBody = new THREE.Mesh(
          new THREE.BoxGeometry(4.2, 1.4, 1.5),
          new THREE.MeshBasicMaterial({ color: 0x050508 })
        );
        const waveCrest = new THREE.Mesh(
          new THREE.BoxGeometry(4.3, 0.35, 1.6),
          new THREE.MeshBasicMaterial({ color: 0x4f46e5 })
        );
        waveCrest.position.y = 0.75;
        waveGroup.add(waveBody, waveCrest);
        waveGroup.position.copy(att.pos).add(new THREE.Vector3(0, 0.85, 0));
        waveGroup.rotation.y = att.yaw;
        api.scene.add(waveGroup);

        api.projectiles.push({
          mesh: waveGroup, owner: att, target: def,
          vel: fwd.clone().multiplyScalar(28),
          age: 0, maxAge: 1.45, radius: 2.9, hit: false,
          onHit: (pr) => {
            api.applyHit(pr.owner, pr.target, 65, {
              kb: 5, slow: 1.4, slowFactor: 0.3, inkMark: true
            }, 'Tartarus Ink Wave');
            pr.target.inkMarkTimer = 6.0;
            pr.owner.inkRecastWindow = 5.5;
            api.addToast('Đã gắn Ink Mark! Bấm [3] lần nữa kích hoạt INKWELL!', '#818cf8');
          }
        });
      } else if (idx === 3) {
        // [4] Ink Deluge (Cúi người tóm nhấc bổng lên đầu rồi quật sầm xuống đất)
        att.animAction = 'grab';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'deluge_lunge';
        att.custom.skillTime = 0;
        att.vel.x = fwd.x * 22; att.vel.z = fwd.z * 22;
        api.AudioFX.heavyHit();

        setTimeout(() => {
          if (att.hp <= 0 || !def || def.hp <= 0) return;
          if (att.pos.distanceTo(def.pos) <= 6.2) {
            def.grabbedTimer = 1.25;
            att.stunTimer = 1.05;
            att.custom.skillAnim = 'deluge_slam';
            att.custom.skillTime = 0;
            if (att.isLocal) api.sendCustomEvent({ type: 'DELUGE_GRAB' });
            api.addToast('INK DELUGE! Nhấc bổng & Quật nát!', '#6366f1');

            // Nhấc nạn nhân lên ngang đầu khổng lồ
            const holdPos = att.pos.clone().addScaledVector(fwd, 2.1);
            def.pos.set(holdPos.x, 4.6, holdPos.z);

            setTimeout(() => {
              if (!def || def.hp <= 0) return;
              const slamPos = att.pos.clone().addScaledVector(fwd, 3.2);
              def.pos.set(slamPos.x, 0, slamPos.z);
              api.AudioFX.stomp();
              api.spawnRingVFX(def.pos, 0x050508, 0.5, 7.8, 0.45);
              playGroundSpikes(api, def.pos, 2.8);
              const dmg = 85 + def.maxHp * 0.10;
              api.applyHit(att, def, dmg, { stun: 0.55, kb: 9.5, ignoreBlock: true }, 'Ink Deluge');
            }, 620);
          }
        }, 180);
      }
    },

    onNetEvent: (f, other, payload, api) => {
      if (payload?.type === 'INKWELL' && payload.pos) {
        playInkwellHand(api, new api.THREE.Vector3().fromArray(payload.pos));
      } else if (payload?.type === 'DELUGE_GRAB' && other) {
        other.grabbedTimer = 1.25;
        other.pos.y = 4.6;
        setTimeout(() => { if (other) other.pos.y = 0; }, 620);
      }
    },

    // ANIMATION CONTROLLER RIÊNG CHO THE TALL GUY (Đầu rung lắc nghiêng, rìu M1, chiêu thức)
    onUpdate: (f, other, dt, timeNow, api) => {
      if (f.isLocal) updateTallGuyVFX(dt);
      const rig = f.rig;
      const baseH = rig.legH || 2.30;
      rig.bodyPivot.position.y = baseH;
      rig.handPivotR.rotation.set(0, 0, 0);

      // Đặc trưng Lore: Đầu luôn nghiêng và rung lắc điên dại liên hồi
      rig.headPivot.rotation.set(
        Math.cos(timeNow * 29) * 0.06,
        Math.sin(timeNow * 19) * 0.04,
        0.20 + Math.sin(timeNow * 42) * 0.09
      );

      // 1) Animation thực thi Ink Deluge (Nhấc bổng rồi quật xuống)
      if (f.custom.skillAnim === 'deluge_slam') {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (st < 0.95) {
          if (st < 0.52) {
            // Giơ 2 tay cao nâng đối thủ lên trời
            const lift = Math.min(1, st / 0.25);
            rig.armLPivot.rotation.x = -2.8 * lift;
            rig.armRPivot.rotation.x = -2.8 * lift;
            rig.bodyPivot.rotation.x = -0.2 * lift;
          } else {
            // Quật mạnh xuống mặt đất!
            const slam = Math.min(1, (st - 0.52) / 0.16);
            rig.armLPivot.rotation.x = -2.8 + slam * 3.6;
            rig.armRPivot.rotation.x = -2.8 + slam * 3.6;
            rig.bodyPivot.rotation.x = -0.2 + slam * 0.85;
          }
          return;
        } else {
          f.custom.skillAnim = null;
        }
      }

      // 2) Animation 4 Hit M1 Colossal Axe
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const sw = 1 - Math.pow(1 - p, 3);
        const s = f.custom.m1Step;

        if (s === 1) {
          // Quét rìu ngang rộng từ phải qua trái
          rig.bodyPivot.rotation.y = -0.7 + sw * 1.45;
          rig.armRPivot.rotation.x = -1.35;
          rig.armRPivot.rotation.z = 1.2 - sw * 2.4;
          rig.armLPivot.rotation.x = -0.6;
        } else if (s === 2) {
          // Quét ngược trái qua phải
          rig.bodyPivot.rotation.y = 0.75 - sw * 1.5;
          rig.armRPivot.rotation.x = -1.35;
          rig.armRPivot.rotation.z = -1.2 + sw * 2.4;
          rig.armLPivot.rotation.z = -0.5;
        } else if (s === 3) {
          // Chém hất chéo từ dưới lên trên
          rig.bodyPivot.rotation.y = -0.35 + sw * 0.7;
          rig.armRPivot.rotation.x = 0.5 - sw * 2.7;
          rig.armRPivot.rotation.z = -0.45 + sw * 0.9;
        } else if (s === 4) {
          // Giáng rìu 2 tay từ trên đỉnh đầu sầm xuống đất
          rig.bodyPivot.rotation.x = -0.15 + sw * 0.55;
          rig.armRPivot.rotation.x = -2.9 + sw * 3.4;
          rig.armLPivot.rotation.x = -2.6 + sw * 3.0;
          rig.armLPivot.rotation.z = 0.35;
        }
        return;
      }

      // 3) Skill Animations (Stomp / Scream / Wave / Inkwell)
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'stomp') {
          const jump = Math.sin(Math.min(1, st / 0.45) * Math.PI);
          rig.bodyPivot.position.y = baseH + jump * 1.5;
          rig.legRPivot.rotation.x = -jump * 0.95;
          rig.armLPivot.rotation.x = -2.1 * jump;
          rig.armRPivot.rotation.x = -2.1 * jump;
          return;
        }
        if (f.custom.skillAnim === 'scream') {
          rig.headPivot.rotation.x = -0.85 + Math.sin(timeNow * 50) * 0.12;
          rig.bodyPivot.rotation.x = -0.22;
          rig.armLPivot.rotation.z = -1.05;
          rig.armRPivot.rotation.z = 1.05;
          rig.armLPivot.rotation.x = -0.4;
          rig.armRPivot.rotation.x = -0.4;
          return;
        }
        if (f.custom.skillAnim === 'wave') {
          rig.bodyPivot.rotation.x = 0.48;
          rig.armLPivot.rotation.x = -1.3;
          rig.armRPivot.rotation.x = -1.3;
          return;
        }
        if (f.custom.skillAnim === 'inkwell') {
          rig.armRPivot.rotation.x = -2.6;
          rig.bodyPivot.rotation.x = -0.15;
          return;
        }
        if (f.custom.skillAnim === 'deluge_lunge') {
          rig.bodyPivot.rotation.x = 0.55;
          rig.armLPivot.rotation.x = -1.65;
          rig.armRPivot.rotation.x = -1.65;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 4) Dáng đứng/đi rờn rợn tay dài thượt
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (!f.blocking && f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          rig.bodyPivot.rotation.x = 0.14;
          const sw = rig.legLPivot.rotation.x;
          rig.armLPivot.rotation.x = -sw * 0.85;
          rig.armRPivot.rotation.x = sw * 0.85;
        } else {
          // Đứng khom nhẹ rùng rợn, 2 cánh tay dài đung đưa như quả lắc
          rig.bodyPivot.rotation.x = 0.12 + Math.sin(timeNow * 1.8) * 0.03;
          rig.armLPivot.rotation.x = -0.08 + Math.sin(timeNow * 2.1) * 0.07;
          rig.armRPivot.rotation.x = -0.08 - Math.sin(timeNow * 2.1) * 0.07;
          rig.armLPivot.rotation.z = -0.08;
          rig.armRPivot.rotation.z = 0.08;
        }
      }
    },

    // AI BOT CHO THE TALL GUY
    updateAI: (bot, target, dist, dt, api) => {
      if (bot.inkRecastWindow > 0 && target.inkMarkTimer > 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.0; return true;
      }
      if (dist > 6.5 && dist < 24 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.0; return true;
      }
      if (dist < 6.0 && bot.cds[3] <= 0 && Math.random() < 0.45) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.6; return true;
      }
      if (dist < 7.2 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.2; return true;
      }
      if (dist < 11.5 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.0; return true;
      }
      return false;
    }
  });
})();