/* ============================================================
   THE "MYSTERY MAN" INCIDENT — TUI WIKI & LORE ACCURATE (ZERO-LAG)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="mysteryman.js"></script>
   (Tuỳ chọn: nếu chạy qua Web/Live Server, đặt thêm Ảnh 2 tên "mysteryman_face.png"
    vào cùng thư mục để tự động cắt nền và dán mặt thật!)
   ============================================================ */
(function () {
  // 1. VẼ KHUÔN MẶT XÁM NỨT NẺ, HỐC MẮT ĐEN & VỆT MÁU ĐỎ (CHUẨN ẢNH #2)
  function createMysteryFaceCanvas() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#050507';
    ctx.fillRect(0, 0, 512, 512);

    // Khối mặt xám tro hơi nghiêng theo góc ẢNH #2
    ctx.save();
    ctx.translate(256, 256);
    ctx.rotate(0.14);
    ctx.translate(-256, -256);

    const fg = ctx.createRadialGradient(256, 230, 30, 256, 256, 230);
    fg.addColorStop(0, '#b5b5bd');
    fg.addColorStop(0.65, '#7e7e86');
    fg.addColorStop(1, '#3f3f46');
    ctx.fillStyle = fg;
    ctx.strokeStyle = '#040406';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(130, 48);
    ctx.quadraticCurveTo(256, 30, 386, 56);
    ctx.quadraticCurveTo(438, 125, 424, 188);
    ctx.quadraticCurveTo(458, 232, 434, 285);
    ctx.quadraticCurveTo(385, 395, 295, 460);
    ctx.quadraticCurveTo(245, 485, 195, 455);
    ctx.quadraticCurveTo(105, 380, 74, 265);
    ctx.quadraticCurveTo(58, 200, 92, 148);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Đường nứt vỡ chằng chịt khắp khuôn mặt (Wiki: "Mystery Man's face is cracked")
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    const cracks = [
      [[240, 42], [225, 115], [250, 180], [210, 240]],
      [[102, 130], [160, 165], [140, 230]],
      [[385, 92], [335, 145], [378, 205], [420, 245]],
      [[120, 325], [185, 360], [175, 425]],
      [[350, 310], [315, 385], [340, 435]],
      [[235, 195], [268, 212], [242, 230]]
    ];
    for (const path of cracks) {
      ctx.beginPath();
      ctx.moveTo(path[0][0], path[0][1]);
      for (let i = 1; i < path.length; i++) ctx.lineTo(path[i][0], path[i][1]);
      ctx.stroke();
    }

    // Hai hốc mắt đen sâu & 2 vệt máu đỏ chảy xuống (Ảnh #2 + Wiki)
    function drawBleedingEye(cx, cy, r) {
      // Vệt máu đỏ dưới mắt
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(cx - 10, cy + 12, 20, 56);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(cx - 5, cy + 16, 10, 44);

      // Hốc mắt đen
      ctx.fillStyle = '#030304';
      ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 1.15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#52525b';
      ctx.beginPath(); ctx.arc(cx + 3, cy - 3, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    drawBleedingEye(178, 168, 30);
    drawBleedingEye(318, 162, 34);

    // Miệng đen khổng lồ há rộng
    ctx.fillStyle = '#020203';
    ctx.beginPath();
    ctx.moveTo(95, 222);
    ctx.quadraticCurveTo(235, 295, 404, 215);
    ctx.quadraticCurveTo(368, 432, 230, 438);
    ctx.quadraticCurveTo(116, 415, 95, 222);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
    return c;
  }

  // Texture đá cuội đen nứt vỡ xám tro (Wiki: "black, gooey cobblestone body" + Ảnh #1)
  function createCobblestoneTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    // Vữa xám hạt nhiễu
    ctx.fillStyle = '#3a3a40';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 650; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? '#52525b' : '#27272a';
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 3, 3);
    }
    // Các khối đá đen bo góc tách rời nhau
    const stones = [
      [[10, 10], [110, 18], [95, 95], [14, 110]],
      [[125, 8], [244, 12], [238, 105], [115, 98]],
      [[14, 124], [108, 115], [125, 238], [10, 244]],
      [[125, 115], [242, 120], [244, 244], [142, 236]]
    ];
    ctx.fillStyle = '#050507';
    for (const poly of stones) {
      ctx.beginPath();
      ctx.moveTo(poly[0][0], poly[0][1]);
      for (let i = 1; i < poly.length; i++) ctx.lineTo(poly[i][0], poly[i][1]);
      ctx.closePath();
      ctx.fill();
    }
    return new THREE.CanvasTexture(c);
  }

  const faceCanvas = createMysteryFaceCanvas();
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  const cobbleTex = createCobblestoneTex();

  // Tự nạp mysteryman_face.png nếu chạy Web/LiveServer (cắt nền đen/xanh ngoài đầu)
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
          if (d[p] > 35 || d[p + 1] > 35 || d[p + 2] > 35) continue;
          d[p] = 5; d[p + 1] = 5; d[p + 2] = 7;
          const x = idx % 512, y = (idx / 512) | 0;
          if (x > 0) stack.push(idx - 1); if (x < 511) stack.push(idx + 1);
          if (y > 0) stack.push(idx - 512); if (y < 511) stack.push(idx + 512);
        }
        tctx.putImageData(im, 0, 0);
        faceCanvas.getContext('2d').drawImage(tmp, 0, 0);
        faceTex.needsUpdate = true;
        const port = document.querySelector('#card-mysteryman img');
        if (port) port.src = faceCanvas.toDataURL();
      } catch {}
    };
    img.src = 'mysteryman_face.png';
  })();

  // 2. OBJECT POOLS CHO TOÀN BỘ EFFECT & ĐỆ TỬ (ZERO-LAG, NO SPHERES)
  let poolReady = false;
  const sparkPool = [];
  const activeVFX = [];
  let wingTrailObj = null;
  let boxPropObj = null;
  let bangStarObj = null;
  let minionObj = null;
  let lastVfxTime = -1;

  function ensurePools(api) {
    if (poolReady) return;
    poolReady = true;
    const THREE = api.THREE;

    // A) Pool 18 Tia lấp lánh đỏ của Axe Blood & Bloody Fingers
    const spGeo = new THREE.OctahedronGeometry(0.14, 0);
    for (let i = 0; i < 18; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xdc2626 : 0xffffff, transparent: true, opacity: 0, depthWrite: false
      });
      const m = new THREE.Mesh(spGeo, mat);
      m.visible = false;
      api.scene.add(m);
      sparkPool.push({ mesh: m, mat, busy: false });
    }

    // B) [2] From The Back: Dải xích cánh đỏ-đen dẫn tới nạn nhân
    const wtMat = new THREE.MeshBasicMaterial({ color: 0x991b1b, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
    const wt = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.25, 1), wtMat);
    wt.visible = false;
    api.scene.add(wt);
    wingTrailObj = { mesh: wt, mat: wtMat };

    // C) [4] Mystery Box 3D (Cái hộp có khe bài trên đỉnh + Lá bài bật ra!)
    const bxGroup = new THREE.Group();
    const boxBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 1.1, 1.1),
      new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6 })
    );
    const boxSlot = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.12, 0.18),
      new THREE.MeshBasicMaterial({ color: 0x000000 })
    );
    boxSlot.position.y = 0.56;
    const cardMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide });
    const card = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.85, 0.06), cardMat);
    card.position.y = 0.6;
    bxGroup.add(boxBody, boxSlot, card);
    bxGroup.visible = false;
    api.scene.add(bxGroup);
    boxPropObj = { group: bxGroup, card, cardMat };

    // D) Card 1 — Make a Bang (Vụ nổ sao TUI đen-đỏ sắc nhọn)
    const bg = new THREE.Group();
    const bMat = new THREE.MeshBasicMaterial({ color: 0xdc2626, side: THREE.DoubleSide, transparent: true, opacity: 0, wireframe: true });
    const bDarkMat = new THREE.MeshBasicMaterial({ color: 0x050507, side: THREE.DoubleSide, transparent: true, opacity: 0 });
    for (let i = 0; i < 4; i++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.2, 6.8, 4), i % 2 === 0 ? bMat : bDarkMat);
      cone.rotation.z = (i * Math.PI) / 4;
      cone.rotation.x = Math.PI / 2;
      bg.add(cone);
    }
    bg.visible = false;
    api.scene.add(bg);
    bangStarObj = { group: bg, redMat: bMat, darkMat: bDarkMat };

    // E) Card 3 — Summon a Minion (Đệ tử Trollge King đội vương miện đỏ!)
    const mg = new THREE.Group();
    const mBlack = new THREE.MeshStandardMaterial({ color: 0x070709, roughness: 0.8 });
    const mRed = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
    const mTorso = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.0, 0.48), mBlack); mTorso.position.y = 1.4;
    const mHead = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.65, 0.6), mBlack); mHead.position.y = 2.25;
    const mCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.35, 5), mRed); mCrown.position.y = 2.75;
    const mLegL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.9, 0.36), mBlack); mLegL.position.set(-0.22, 0.45, 0);
    const mLegR = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.9, 0.36), mBlack); mLegR.position.set(0.22, 0.45, 0);
    const mArmR = new THREE.Group(); mArmR.position.set(0.56, 1.75, 0);
    const mArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.9, 0.3), mBlack); mArmMesh.position.y = -0.35;
    const mBlade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.16), mRed); mBlade.position.set(0, -0.8, 0.35); mBlade.rotation.x = Math.PI / 2;
    mArmR.add(mArmMesh, mBlade);
    mg.add(mTorso, mHead, mCrown, mLegL, mLegR, mArmR);
    mg.visible = false;
    api.scene.add(mg);
    minionObj = { group: mg, armR: mArmR, legL: mLegL, legR: mLegR };
  }

  function spawnBloodSparkles(api, pos, count = 7) {
    ensurePools(api);
    for (let i = 0; i < count; i++) {
      const sp = sparkPool.find(s => !s.busy);
      if (!sp) break;
      sp.busy = true; sp.mat.opacity = 0.95;
      const a = Math.random() * Math.PI * 2;
      sp.mesh.position.set(pos.x, pos.y + 1.5, pos.z);
      sp.mesh.rotation.set(Math.random(), a, Math.random());
      sp.mesh.visible = true;
      activeVFX.push({
        type: 'spark', slot: sp,
        vx: Math.cos(a) * (7 + Math.random() * 6),
        vy: 3 + Math.random() * 5,
        vz: Math.sin(a) * (7 + Math.random() * 6),
        age: 0, dur: 0.36
      });
    }
  }

  function nextMysteryCard(f) {
    if (!f.custom.deck || f.custom.deck.length === 0) {
      f.custom.deck = ['bang', 'heal', 'minion'].sort(() => Math.random() - 0.5);
    }
    return f.custom.deck.pop();
  }

  function updateMysteryVFX(dt, api) {
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const fx = activeVFX[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.dur);

      if (fx.type === 'spark') {
        fx.slot.mesh.position.x += fx.vx * dt;
        fx.slot.mesh.position.y += fx.vy * dt;
        fx.slot.mesh.position.z += fx.vz * dt;
        fx.vy -= 14 * dt;
        fx.slot.mesh.rotation.y += dt * 12;
        fx.slot.mat.opacity = 0.95 * (1 - t);
        if (t >= 1) { fx.slot.mesh.visible = false; fx.slot.busy = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'wingtrail') {
        if (fx.att && fx.def) {
          const p1 = fx.att.pos.clone().setY(2.2);
          const p2 = fx.def.pos.clone().setY(1.6);
          const dist = p1.distanceTo(p2);
          wingTrailObj.mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
          wingTrailObj.mesh.lookAt(p2);
          wingTrailObj.mesh.scale.set(1, 1, Math.max(0.2, dist));
          wingTrailObj.mat.opacity = 0.9 * (1 - t);
        }
        if (t >= 1) { wingTrailObj.mesh.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'boxpop') {
        boxPropObj.group.position.set(fx.att.pos.x, fx.att.pos.y + 3.8, fx.att.pos.z);
        boxPropObj.group.rotation.y += dt * 5;
        boxPropObj.card.position.y = 0.6 + Math.sin(t * Math.PI) * 1.1;
        if (t >= 1) { boxPropObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'bang') {
        bangStarObj.group.position.set(fx.pos.x, 1.6, fx.pos.z);
        bangStarObj.group.rotation.y += dt * 10;
        bangStarObj.group.scale.setScalar(0.8 + t * 0.9);
        bangStarObj.redMat.opacity = 0.9 * (1 - t * 0.7);
        bangStarObj.darkMat.opacity = 0.85 * (1 - t * 0.7);
        fx.tickAcc += dt;
        if (!fx.visualOnly && fx.tickAcc >= 0.24) {
          fx.tickAcc = 0;
          if (fx.def && fx.pos.distanceTo(fx.def.pos) <= 7.5) {
            api.applyHit(fx.att, fx.def, 14, { kb: 2.5 }, 'Mystery Bang!');
          }
        }
        if (t >= 1) { bangStarObj.group.visible = false; activeVFX.splice(i, 1); }
      } else if (fx.type === 'minion') {
        // Đệ tử Trollge King đuổi theo chém đối thủ suốt 9s!
        if (!fx.def || fx.def.hp <= 0 || fx.att.hp <= 0) {
          minionObj.group.visible = false; activeVFX.splice(i, 1); continue;
        }
        const mPos = minionObj.group.position;
        const toDef = fx.def.pos.clone().sub(mPos);
        toDef.y = 0;
        const dist = toDef.length();
        minionObj.group.rotation.y = Math.atan2(toDef.x, toDef.z);

        if (dist > 2.4) {
          toDef.normalize();
          mPos.x += toDef.x * 10.8 * dt;
          mPos.z += toDef.z * 10.8 * dt;
          const sw = Math.sin(fx.age * 14) * 0.7;
          minionObj.legL.rotation.x = sw; minionObj.legR.rotation.x = -sw;
        } else {
          minionObj.legL.rotation.x = 0; minionObj.legR.rotation.x = 0;
        }

        fx.atkAcc += dt;
        if (fx.atkAcc >= 1.1 && dist <= 3.3) {
          fx.atkAcc = 0;
          fx.swingT = 0.25;
          if (!fx.visualOnly) {
            api.AudioFX.slash();
            api.applyHit(fx.att, fx.def, 18, { kb: 2.2 }, 'King Minion');
          }
        }
        if (fx.swingT > 0) {
          fx.swingT -= dt;
          minionObj.armR.rotation.x = -1.8 + (1 - fx.swingT / 0.25) * 2.2;
        } else {
          minionObj.armR.rotation.x = -0.3;
        }

        if (t >= 1) {
          spawnBloodSparkles(api, mPos, 6);
          minionObj.group.visible = false; activeVFX.splice(i, 1);
        }
      }
    }
  }

  // 3. BUILD MODEL 3D CHUẨN ẢNH #1 & WIKI (ĐÁ CUỘI ĐEN NỨT + AXE BLOOD + CÁNH + TAY NGỰC)
  function buildMysteryManRig(api) {
    const THREE = api.THREE;
    const rig = api.createR6BaseRig({
      bodyColor: 0x09090b,
      headColor: 0x050507,
      torsoW: 1.28, torsoH: 1.38, torsoD: 0.70,
      legW: 0.56, legH: 1.36,
      armW: 0.52, armH: 1.34,
      headSize: 1.06,
      neckHeight: 0.52,
      faceCanvas
    });

    const cobbleMat = new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.88, metalness: 0.08 });
    rig.bodyPivot.traverse((o) => { if (o.isMesh && o.parent === rig.bodyPivot) o.material = cobbleMat; });
    rig.armLPivot.traverse((o) => { if (o.isMesh) o.material = cobbleMat; });
    rig.armRPivot.traverse((o) => { if (o.isMesh) o.material = cobbleMat; });
    rig.legLPivot.traverse((o) => { if (o.isMesh) o.material = cobbleMat; });
    rig.legRPivot.traverse((o) => { if (o.isMesh) o.material = cobbleMat; });

    rig.headPivot.traverse((o) => {
      if (o.isMesh && Array.isArray(o.material)) {
        o.material[4].map = faceTex;
        o.material[4].needsUpdate = true;
      }
    });

    // Vũ khí Wiki: Axe Blood (Rìu đá máu đỏ lấp lánh gắn tay phải armLPivot)
    const axe = new THREE.Group();
    const handleMat = new THREE.MeshStandardMaterial({ color: 0x18181b });
    const bloodIronMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, metalness: 0.6, roughness: 0.3 });
    const redEdgeMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.7, 8), handleMat);
    pole.position.y = 1.1;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.95, 0.72), bloodIronMat);
    head.position.set(0, 2.1, 0.35);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.0, 0.14), redEdgeMat);
    edge.position.set(0, 2.1, 0.74);
    axe.add(pole, head, edge);
    axe.position.set(0, -rig.armH + 0.14, 0.25);
    axe.rotation.x = Math.PI / 2;
    rig.armLPivot.add(axe);

    // Móng vuốt Bloody Fingers (hiện khi dùng Skill [1])
    const claws = new THREE.Group();
    const clawMat = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
    for (let i = -1; i <= 1; i++) {
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.95, 4), clawMat);
      c.rotation.x = Math.PI; c.position.set(i * 0.14, -rig.armH - 0.35, 0.15);
      claws.add(c);
    }
    claws.visible = false;
    rig.armRPivot.add(claws);

    // Đôi Cánh Đen-Đỏ (hiện khi dùng Skill [2] From The Back!)
    const wings = new THREE.Group();
    const wMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.7 });
    const wTipMat = new THREE.MeshBasicMaterial({ color: 0x991b1b });
    [-1, 1].forEach((side) => {
      const wg = new THREE.Group();
      wg.position.set(side * 0.45, rig.torsoH * 0.75, -0.38);
      const mainW = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.55, 0.12), wMat);
      mainW.position.set(side * 0.95, 0.3, 0); mainW.rotation.z = side * 0.45;
      const tipW = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.4, 4), wTipMat);
      tipW.position.set(side * 1.95, 0.7, 0); tipW.rotation.z = -side * 1.1;
      wg.add(mainW, tipW);
      wings.add(wg);
    });
    wings.visible = false;
    rig.bodyPivot.add(wings);

    // Cánh Tay Khổng Lồ Mọc Từ Ngực (dùng cho Skill [3] Front Punch!)
    const torsoArm = new THREE.Group();
    torsoArm.position.set(0, rig.torsoH * 0.55, 0.3);
    const tArmShaft = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 3.8), cobbleMat);
    tArmShaft.position.z = 1.9;
    const tFist = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.85), new THREE.MeshStandardMaterial({ color: 0x7f1d1d }));
    tFist.position.z = 3.9;
    torsoArm.add(tArmShaft, tFist);
    torsoArm.visible = false;
    rig.bodyPivot.add(torsoArm);

    rig.axe = axe;
    rig.claws = claws;
    rig.wings = wings;
    rig.torsoArm = torsoArm;
    return rig;
  }

  // 4. ĐĂNG KÝ MYSTERY MAN VÀO GAME
  registerCharacter({
    id: 'mysteryman',
    name: 'Mystery Man',
    role: 'Cobblestone Stalker / Roulette',
    difficulty: '★★★☆☆ (Trung bình - Kéo cánh & Rút bài Box)',
    maxHp: 1100,
    speed: 13.2,
    hurtRadius: 1.08,
    m1Range: 4.8,
    m1Damages: [24, 24, 26, 40],
    m1Cooldown: 0.36,
    meterTitle: 'FROM THE BACK WINGS | MYSTERY BOX',
    lore: 'Xuất hiện từ Blood Cup (và có 1/2 cơ hội tiến hóa thành Weeping God khi uống Radioactive Cup), Mystery Man mang cơ thể đá cuội đen đặc nứt vỡ, khuôn mặt nứt chằng chịt rỉ máu từ hốc mắt, chiến đấu bằng rìu máu, đôi cánh kéo địch, cú đấm từ ngực và chiếc Hộp Bí Ẩn.',
    passives: [
      { name: 'Black Cobblestone Flesh', desc: 'Cơ thể đá cuội đen kiên cố (1100 HP), giảm 20% sát thương nhận vào từ hiệu ứng Chảy Máu (Bleed).' },
      { name: 'Wing Tether (From The Back)', desc: 'Mỗi lần dùng [2] From The Back, đôi cánh mọc trên lưng tồn tại thêm 4s và tăng +15% tốc độ chạy để áp sát.' },
      { name: 'Mystery Box Variable CD (Wiki)', desc: 'Chiêu [4] Mystery Box rút ngẫu nhiên 1 trong 3 lá bài không trùng lặp liên tiếp với hồi chiêu riêng: Bang (6s) | Heal (10s) | Minion (15s).' }
    ],
    m1Desc: 'Axe Blood (4 Hit - Wiki): Chém rìu đá máu lấp lánh tia đỏ (24 → 24 → 26 → 40 DMG), hit 4 bổ mạnh từ trên xuống.',
    skills: [
      { key: '1', name: 'Bloody Fingers', cd: 7.5, desc: 'Vươn tay mọc móng vuốt máu tóm giữ đối thủ (0.65s Stun), gây 68 DMG + Bleed 2.5s (Wiki).' },
      { key: '2', name: 'From The Back', cd: 10, desc: 'Gồng người mọc đôi cánh đen-đỏ, phóng dải xích gây 55 DMG + Slow 45% và kéo đối thủ lại gần + tăng tốc 4s (Wiki).' },
      { key: '3', name: 'Front Punch', cd: 9.5, desc: 'Mọc ra 1 cánh tay khổng lồ thẳng từ giữa ngực đấm lao tới trước (8.5m), gây 92 DMG & đẩy văng cực mạnh (Wiki).' },
      { key: '4', name: 'Mystery Box', cd: 10, desc: 'Mở Hộp Bí Ẩn rút 1 trong 3 lá: [Bang] Nổ 70 DMG (CD 6s) | [Heal] Hồi +115 HP (CD 10s) | [Minion] Triệu hồi Đệ Tử Trollge King (CD 15s) (Wiki)!' }
    ],

    createFaceCanvas: () => faceCanvas,
    buildRig: buildMysteryManRig,
    slashColor: () => 0xdc2626,
    getSpeed: (f) => f.cfg.speed * ((f.custom.wingBuffTimer > 0) ? 1.15 : 1.0),
    getMeterPercent: (f) => f.custom.wingBuffTimer > 0 ? Math.round((f.custom.wingBuffTimer / 4) * 100) : 100,
    getMeterLabel: (f) => f.custom.wingBuffTimer > 0
      ? `WINGS ACTIVE (${f.custom.wingBuffTimer.toFixed(1)}s)`
      : `BOX LAST: ${(f.custom.lastCard || 'READY').toUpperCase()}`,

    getM1HitOpts: (att, step) => ({
      stun: step === 4 ? 0.30 : 0.08,
      kb: step === 4 ? 9.5 : 2.2
    }),

    onM1: (att, def, step, api) => {
      att.custom.m1Step = step;
      att.custom.m1AnimTime = 0;
      att.custom.m1Dur = 0.32;
      const hitPos = att.pos.clone().add(new api.THREE.Vector3(Math.sin(att.yaw) * 2.2, 0, Math.cos(att.yaw) * 2.2));
      spawnBloodSparkles(api, hitPos, step === 4 ? 10 : 5);
    },

    castSkill: (att, def, idx, api) => {
      ensurePools(api);
      const THREE = api.THREE;
      const fwd = new THREE.Vector3(Math.sin(att.yaw), 0, Math.cos(att.yaw));

      if (idx === 0) {
        // [1] Bloody Fingers
        att.animAction = 'bfingers';
        att.animTimer = 0.45;
        att.custom.skillAnim = 'bfingers';
        att.custom.skillTime = 0;
        att.rig.claws.visible = true;
        setTimeout(() => { if (att.rig.claws) att.rig.claws.visible = false; }, 480);
        att.vel.x = fwd.x * 18; att.vel.z = fwd.z * 18;
        api.AudioFX.slash();
        setTimeout(() => {
          if (att.hp <= 0 || !def || def.hp <= 0) return;
          if (api.isHitInCone(att, def, 5.6, 0.15)) {
            api.applyHit(att, def, 68, { stun: 0.65, bleed: 2.5, kb: 2 }, 'Bloody Fingers');
            spawnBloodSparkles(api, def.pos, 9);
          }
        }, 160);
      } else if (idx === 1) {
        // [2] From The Back (Softlock nhẹ -> mọc cánh -> gây DMG + kéo địch lại gần!)
        att.animAction = 'wings';
        att.animTimer = 0.48;
        att.custom.skillAnim = 'wings';
        att.custom.skillTime = 0;
        att.custom.wingBuffTimer = 4.0;
        att.rig.wings.visible = true;
        api.AudioFX.scream();

        setTimeout(() => {
          if (att.hp <= 0 || !def || def.hp <= 0) return;
          if (att.pos.distanceTo(def.pos) <= 14.5) {
            wingTrailObj.mesh.visible = true;
            activeVFX.push({ type: 'wingtrail', att, def, age: 0, dur: 0.55 });
            api.applyHit(att, def, 55, { slow: 2.5, slowFactor: 0.45, kb: 0 }, 'From The Back');
            // Kéo đối thủ lại gần Mystery Man
            const pullVec = att.pos.clone().sub(def.pos); pullVec.y = 0;
            const d = pullVec.length();
            if (d > 3.5) {
              pullVec.normalize();
              const pullDist = Math.min(d - 3.0, 6.5);
              def.pos.x += pullVec.x * pullDist;
              def.pos.z += pullVec.z * pullDist;
              if (att.isLocal) api.sendCustomEvent({ type: 'MM_PULL', pos: def.pos.toArray() });
            }
          }
        }, 220);
      } else if (idx === 2) {
        // [3] Front Punch (Mọc cánh tay khổng lồ thẳng từ ngực đấm tới!)
        att.animAction = 'fpunch';
        att.animTimer = 0.46;
        att.custom.skillAnim = 'fpunch';
        att.custom.skillTime = 0;
        att.rig.torsoArm.visible = true;
        att.rig.torsoArm.scale.z = 0.2;
        setTimeout(() => { if (att.rig.torsoArm) att.rig.torsoArm.visible = false; }, 450);
        api.AudioFX.heavyHit();
        setTimeout(() => {
          if (att.hp <= 0 || !def || def.hp <= 0) return;
          if (api.isHitInCone(att, def, 8.5, 0.35)) {
            api.applyHit(att, def, 92, { kb: 13.5, stun: 0.35 }, 'Front Punch!');
            spawnBloodSparkles(api, def.pos, 12);
          }
        }, 150);
      } else if (idx === 3) {
        // [4] Mystery Box (1 trong 3 lá bài với Cooldown biến thiên chuẩn Wiki: 6s / 10s / 15s!)
        att.animAction = 'mbox';
        att.animTimer = 0.55;
        att.custom.skillAnim = 'mbox';
        att.custom.skillTime = 0;
        const card = nextMysteryCard(att);
        att.custom.lastCard = card;

        boxPropObj.group.position.set(att.pos.x, att.pos.y + 3.8, att.pos.z);
        boxPropObj.cardMat.color.setHex(card === 'bang' ? 0xef4444 : (card === 'heal' ? 0x22c55e : 0xfacc15));
        boxPropObj.group.visible = true;
        activeVFX.push({ type: 'boxpop', att, age: 0, dur: 0.65 });

        if (card === 'bang') {
          att.cds[3] = 6.0 * (att.cfg.getCdMult ? att.cfg.getCdMult(att) : 1);
          api.AudioFX.shotgun();
          const bPos = att.pos.clone().addScaledVector(fwd, 2.5);
          bangStarObj.group.position.set(bPos.x, 1.6, bPos.z);
          bangStarObj.group.visible = true;
          activeVFX.push({ type: 'bang', att, def, pos: bPos, tickAcc: 0.2, age: 0, dur: 1.25 });
          api.addToast('MYSTERY BOX: [MAKE A BANG!] (CD 6s)', '#ef4444');
          if (att.isLocal) api.sendCustomEvent({ type: 'MM_BOX', card: 'bang', pos: bPos.toArray() });
        } else if (card === 'heal') {
          att.cds[3] = 10.0 * (att.cfg.getCdMult ? att.cfg.getCdMult(att) : 1);
          api.AudioFX.phone();
          att.hp = Math.min(att.maxHp, att.hp + 115);
          att.bleedTimer = 0; att.slowTimer = 0;
          api.spawnRingVFX(att.pos, 0x22c55e, 0.4, 3.6, 0.45);
          api.addToast('MYSTERY BOX: [HEAL SELF +115 HP!] (CD 10s)', '#4ade80');
        } else {
          att.cds[3] = 15.0 * (att.cfg.getCdMult ? att.cfg.getCdMult(att) : 1);
          api.AudioFX.stomp();
          const spawnPos = att.pos.clone().addScaledVector(fwd, 2.6);
          minionObj.group.position.set(spawnPos.x, 0, spawnPos.z);
          minionObj.group.visible = true;
          activeVFX.push({ type: 'minion', att, def, atkAcc: 0.6, swingT: 0, age: 0, dur: 9.0 });
          api.addToast('MYSTERY BOX: [SUMMON KING MINION!] (CD 15s)', '#facc15');
          if (att.isLocal) api.sendCustomEvent({ type: 'MM_BOX', card: 'minion', pos: spawnPos.toArray() });
        }
      }
    },

    onTakeDamage: (def) => {
      // Passive Cobblestone: giảm 20% thời gian Bleed
      if (def.bleedTimer > 0) def.bleedTimer *= 0.80;
    },

    onNetEvent: (f, other, payload, api) => {
      ensurePools(api);
      if (payload?.type === 'MM_PULL' && payload.pos && other) {
        other.pos.x = payload.pos[0]; other.pos.z = payload.pos[2];
      } else if (payload?.type === 'MM_BOX' && payload.pos) {
        const p = new api.THREE.Vector3().fromArray(payload.pos);
        if (payload.card === 'bang') {
          bangStarObj.group.position.set(p.x, 1.6, p.z); bangStarObj.group.visible = true;
          activeVFX.push({ type: 'bang', att: f, def: other, pos: p, tickAcc: 0, visualOnly: true, age: 0, dur: 1.25 });
        } else if (payload.card === 'minion') {
          minionObj.group.position.set(p.x, 0, p.z); minionObj.group.visible = true;
          activeVFX.push({ type: 'minion', att: f, def: other, atkAcc: 0, swingT: 0, visualOnly: true, age: 0, dur: 9.0 });
        }
      }
    },

    // ANIMATION CONTROLLER RIÊNG
    onUpdate: (f, other, dt, timeNow, api) => {
      if (lastVfxTime !== timeNow) {
        lastVfxTime = timeNow;
        updateMysteryVFX(dt, api);
      }

      const rig = f.rig;
      const baseH = rig.legH || 1.36;
      rig.bodyPivot.position.y = baseH;

      // Quản lý đôi cánh trên lưng
      if (f.custom.wingBuffTimer > 0) {
        f.custom.wingBuffTimer -= dt;
        rig.wings.visible = true;
        rig.wings.children.forEach((w, k) => {
          w.rotation.y = (k === 0 ? 1 : -1) * (0.25 + Math.sin(timeNow * 7) * 0.16);
        });
        if (f.custom.wingBuffTimer <= 0) rig.wings.visible = false;
      }

      // Đầu nứt hơi nghiêng qua phải rùng rợn giống Ảnh #1 & #2
      rig.headPivot.rotation.set(0, 0, -0.16 + Math.sin(timeNow * 3.8) * 0.04);

      if (f.blocking) {
        rig.armLPivot.rotation.x = -1.35; rig.armLPivot.rotation.z = -0.55;
        return;
      }

      // 1) M1 4 Hit (Axe Blood)
      if (f.custom.m1AnimTime !== undefined && f.custom.m1AnimTime < f.custom.m1Dur) {
        f.custom.m1AnimTime += dt;
        const p = Math.min(1, f.custom.m1AnimTime / f.custom.m1Dur);
        const sw = 1 - Math.pow(1 - p, 3);
        const s = f.custom.m1Step;

        if (s === 1) {
          rig.bodyPivot.rotation.y = 0.6 - sw * 1.3;
          rig.armLPivot.rotation.x = -1.3; rig.armLPivot.rotation.z = -1.0 + sw * 2.0;
        } else if (s === 2) {
          rig.bodyPivot.rotation.y = -0.6 + sw * 1.3;
          rig.armLPivot.rotation.x = -1.3; rig.armLPivot.rotation.z = 1.0 - sw * 2.0;
        } else if (s === 3) {
          rig.armLPivot.rotation.x = 0.4 - sw * 2.5;
          rig.bodyPivot.rotation.y = 0.35 * sw;
        } else if (s === 4) {
          rig.bodyPivot.rotation.x = -0.18 + sw * 0.58;
          rig.armLPivot.rotation.x = -2.7 + sw * 3.2;
          rig.armRPivot.rotation.x = -1.2 + sw * 1.6;
        }
        return;
      }

      // 2) Skill Animations
      if (f.animTimer > 0) {
        f.custom.skillTime += dt;
        const st = f.custom.skillTime;
        if (f.custom.skillAnim === 'bfingers') {
          rig.armRPivot.rotation.x = -1.65;
          rig.bodyPivot.rotation.y = 0.35;
          return;
        }
        if (f.custom.skillAnim === 'wings') {
          rig.bodyPivot.rotation.x = -0.28;
          rig.armLPivot.rotation.z = -0.85; rig.armRPivot.rotation.z = 0.85;
          return;
        }
        if (f.custom.skillAnim === 'fpunch') {
          // Đấm tay khổng lồ phóng thẳng ra từ ngực!
          const ext = Math.sin(Math.min(1, st / 0.42) * Math.PI);
          rig.torsoArm.scale.z = 0.15 + ext * 1.35;
          rig.bodyPivot.rotation.x = -0.15;
          rig.armLPivot.rotation.x = 0.5; rig.armRPivot.rotation.x = 0.5;
          return;
        }
        if (f.custom.skillAnim === 'mbox') {
          rig.armRPivot.rotation.x = -2.5;
          rig.armLPivot.rotation.x = -2.2;
          return;
        }
      } else {
        f.custom.skillAnim = null;
      }

      // 3) Idle / Run
      const isMoving = f.vel.lengthSq() > 1.2 || Math.abs(rig.legLPivot.rotation.x) > 0.08;
      if (f.grabbedTimer <= 0 && f.animTimer <= 0) {
        if (isMoving) {
          rig.bodyPivot.rotation.x = 0.20;
        } else {
          rig.armLPivot.rotation.x = -0.25 + Math.sin(timeNow * 2.4) * 0.06;
        }
      }
    },

    updateAI: (bot, target, dist) => {
      if (bot.cds[3] <= 0 && (bot.hp < bot.maxHp * 0.75 || dist < 8)) {
        trySkill(bot, target, 3); bot.aiCooldown = 1.2; return true; // Mystery Box
      }
      if (dist > 6.5 && dist < 13.5 && bot.cds[1] <= 0) {
        trySkill(bot, target, 1); bot.aiCooldown = 1.1; return true; // From The Back kéo địch
      }
      if (dist < 8.2 && bot.cds[2] <= 0) {
        trySkill(bot, target, 2); bot.aiCooldown = 1.1; return true; // Front Punch
      }
      if (dist < 5.5 && bot.cds[0] <= 0) {
        trySkill(bot, target, 0); bot.aiCooldown = 1.0; return true; // Bloody Fingers
      }
      return false;
    }
  });
})();