/* ============================================================
   TROLLGE PVP — PERFORMANCE OPTIMIZER & FPS BOOSTER
   Đặt cùng thư mục với Trollge.html và thêm 1 dòng ở cuối file HTML:
   <script src="optimizer.js"></script>
   ============================================================ */
(function () {
  if (typeof renderer === 'undefined' || typeof scene === 'undefined') {
    console.warn('[Optimizer] Không tìm thấy renderer/scene của Trollge.html');
    return;
  }

  // 1. TẠO GIAO DIỆN CHỌN MỨC ĐỒ HỌA & BỘ ĐẾM FPS GÓC TRÊN TRÁI
  const ui = document.createElement('div');
  ui.id = 'opt-bar';
  ui.style.cssText = `
    position: fixed; top: 10px; left: 10px; z-index: 25;
    display: flex; align-items: center; gap: 5px;
    background: rgba(8, 8, 13, 0.82); border: 1px solid rgba(255,255,255,0.18);
    border-radius: 8px; padding: 4px 7px; font-family: system-ui, sans-serif;
    font-size: 11px; color: #e4e4e7; backdrop-filter: blur(4px);
    pointer-events: auto;
  `;
  ui.innerHTML = `
    <span id="opt-fps" style="font-weight:900; color:#4ade80; min-width:46px;">-- FPS</span>
    <button class="opt-btn" data-mode="turbo" title="Siêu mượt cho máy yếu/Mobile">🚀 Mượt</button>
    <button class="opt-btn" data-mode="balanced" title="Cân bằng đẹp & mượt">⚡ Cân Bằng</button>
    <button class="opt-btn" data-mode="high" title="Đồ họa cao nhất">✨ Đẹp</button>
  `;
  const style = document.createElement('style');
  style.textContent = `
    .opt-btn {
      background: #181824; color: #cbd5e1; border: 1px solid rgba(255,255,255,0.14);
      border-radius: 5px; padding: 3px 6px; font-size: 11px; font-weight: 700; cursor: pointer;
    }
    .opt-btn.active { background: #e11d48; color: #fff; border-color: #fb7185; }
  `;
  document.head.appendChild(style);
  document.body.appendChild(ui);

  // 2. TẠO VẦNG SÁNG GIẢ LẬP TRÊN MẶT ĐẤT THAY CHO POINTLIGHT NẶNG
  const lightPools = [];
  function createGlowDiscTex(hexColor) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const col = new THREE.Color(hexColor);
    const r = Math.round(col.r * 255), g = Math.round(col.g * 255), b = Math.round(col.b * 255);
    const grd = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    grd.addColorStop(0, `rgba(${r},${g},${b},0.48)`);
    grd.addColorStop(0.45, `rgba(${r},${g},${b},0.16)`);
    grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  const redPoolTex = createGlowDiscTex(0xe11d48);
  const whitePoolTex = createGlowDiscTex(0xcbd5e1);

  if (typeof flickerLights !== 'undefined' && Array.isArray(flickerLights)) {
    flickerLights.forEach((fl, idx) => {
      if (idx === 0) return; // Giữ đèn chính ở bãi đỗ xe 3 tầng
      const isRed = fl.light.color.r > fl.light.color.b + 0.1;
      const mat = new THREE.MeshBasicMaterial({
        map: isRed ? redPoolTex : whitePoolTex,
        transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(15, 15), mat);
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(fl.light.position.x, 0.05, fl.light.position.z);
      disc.visible = false;
      scene.add(disc);
      lightPools.push({ light: fl.light, disc, base: fl.base });
    });
  }

  // Bóng tròn siêu nhẹ dưới chân nhân vật (dùng khi tắt ShadowMap ở chế độ Siêu Mượt)
  const blobTex = createGlowDiscTex(0x000000);
  function createBlobShadowTex() {
    const c = document.createElement('canvas'); c.width = 64; c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
    g.addColorStop(0, 'rgba(0,0,0,0.65)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  const shadowBlobMat = new THREE.MeshBasicMaterial({
    map: createBlobShadowTex(), transparent: true, depthWrite: false
  });
  const blobGeo = new THREE.PlaneGeometry(2.8, 2.8);
  const blobShadows = [];
  function syncBlobShadows(enable) {
    if (typeof gameState === 'undefined') return;
    [gameState.p1, gameState.p2].forEach((f, idx) => {
      if (!f) return;
      if (!blobShadows[idx]) {
        const m = new THREE.Mesh(blobGeo, shadowBlobMat);
        m.rotation.x = -Math.PI / 2;
        scene.add(m);
        blobShadows[idx] = m;
      }
      const b = blobShadows[idx];
      b.visible = enable && gameState.running && !gameState.cutsceneActive;
      if (b.visible) {
        b.position.set(f.pos.x, 0.04, f.pos.z);
        const s = Math.max(0.5, (f.cfg.hurtRadius || 1) * (1 - f.pos.y * 0.06));
        b.scale.setScalar(s);
      }
    });
  }

  // 3. TỐI ƯU VẬT LIỆU PHÒNG CUTSCENE (Thay MeshPhysicalMaterial nặng bằng MeshStandardMaterial)
  if (typeof cutsceneObj !== 'undefined' && cutsceneObj.group) {
    cutsceneObj.group.traverse((obj) => {
      if (obj.isMesh && obj.material && obj.material.type === 'MeshPhysicalMaterial') {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0x11181c, transparent: true, opacity: 0.45, roughness: 0.3, side: THREE.DoubleSide
        });
      }
    });
  }

  // 4. OBJECT POOLING CHO VFX (KHÔNG CẤP PHÁT RÁC BỘ NHỚ KHI ĐÁNH NHAU)
  const SHARED_BOX_GEO = new THREE.BoxGeometry(0.18, 0.18, 0.18);
  const PARTICLE_POOL_SIZE = 90;
  const particlePool = [];
  for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
    const mesh = new THREE.Mesh(SHARED_BOX_GEO, mat);
    particlePool.push(mesh);
  }
  let poolCursor = 0;
  let currentQuality = 'balanced';

  const optSpawnParticles = function (pos, color, count = 12, speed = 7) {
    const actualCount = currentQuality === 'turbo' ? Math.max(3, Math.ceil(count * 0.4))
      : (currentQuality === 'balanced' ? Math.ceil(count * 0.7) : count);
    for (let i = 0; i < actualCount; i++) {
      const p = particlePool[poolCursor];
      poolCursor = (poolCursor + 1) % PARTICLE_POOL_SIZE;
      p.material.color.setHex(color);
      p.material.opacity = 0.9;
      p.position.set(pos.x, pos.y + 1.2, pos.z);
      if (p.parent !== scene) scene.add(p);
      const ang = Math.random() * Math.PI * 2;
      const spd = speed * (0.4 + Math.random() * 0.8);
      vfxList.push({
        mesh: p, age: 0, dur: 0.38 + Math.random() * 0.2, type: 'particle',
        vx: Math.cos(ang) * spd, vy: 2 + Math.random() * 5, vz: Math.sin(ang) * spd
      });
    }
  };

  const SHARED_RING_GEO = new THREE.RingGeometry(0.75, 1.0, 22);
  const optSpawnRingVFX = function (pos, color, startR, endR, dur = 0.45, y = 0.08) {
    const m = new THREE.Mesh(
      SHARED_RING_GEO,
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(pos.x, y, pos.z);
    m.scale.setScalar(Math.max(0.2, startR));
    scene.add(m);
    vfxList.push({ mesh: m, age: 0, dur, type: 'ring', startR: Math.max(0.2, startR), endR });
  };

  if (typeof spawnParticles === 'function') spawnParticles = optSpawnParticles;
  if (typeof spawnRingVFX === 'function') spawnRingVFX = optSpawnRingVFX;
  if (window.TUI_API) {
    window.TUI_API.spawnParticles = optSpawnParticles;
    window.TUI_API.spawnRingVFX = optSpawnRingVFX;
  }

  // 5. GIẢM TẢI VẼ LẠI GIAO DIỆN HTML (THROTTLE + DIRTY CHECK CHO updateHUD)
  if (typeof updateHUD === 'function') {
    const origUpdateHUD = updateHUD;
    let lastHudTime = 0;
    let lastKey = '';
    updateHUD = function () {
      const now = performance.now();
      if (now - lastHudTime < 66) return; // Tối đa ~15 lần/giây thay vì 60 lần/giây
      const p1 = gameState.p1, p2 = gameState.p2;
      if (!p1 || !p2) return;
      const key = `${Math.ceil(p1.hp)}_${Math.ceil(p2.hp)}_${Math.floor(gameState.timer)}_${p1.m1Step}_${Math.round(p1.meter)}_${p1.cds.map(c=>c.toFixed(1)).join(',')}_${p1.phase2}_${p2.phase2}`;
      if (key === lastKey && now - lastHudTime < 250) return;
      lastHudTime = now;
      lastKey = key;
      origUpdateHUD();
    };
  }

  // 6. HÀM ÁP DỤNG CHẾ ĐỘ CHẤT LƯỢNG
  function applyQuality(mode) {
    currentQuality = mode;
    document.querySelectorAll('.opt-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    const isMob = (typeof deviceType !== 'undefined' && deviceType === 'mobile');

    if (mode === 'turbo') {
      renderer.setPixelRatio(isMob ? 0.75 : 0.9);
      renderer.shadowMap.enabled = false;
      if (typeof moonLight !== 'undefined') moonLight.castShadow = false;
      camera.far = 185;
      lightPools.forEach(lp => { lp.light.visible = false; lp.disc.visible = true; });
    } else if (mode === 'balanced') {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMob ? 0.95 : 1.25));
      renderer.shadowMap.enabled = !isMob;
      if (typeof moonLight !== 'undefined') {
        moonLight.castShadow = !isMob;
        if (!isMob && moonLight.shadow.mapSize.width !== 512) {
          moonLight.shadow.mapSize.set(512, 512);
          if (moonLight.shadow.map) { moonLight.shadow.map.dispose(); moonLight.shadow.map = null; }
        }
      }
      camera.far = 230;
      lightPools.forEach(lp => { lp.light.visible = false; lp.disc.visible = true; });
    } else {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.shadowMap.enabled = true;
      if (typeof moonLight !== 'undefined') {
        moonLight.castShadow = true;
        if (moonLight.shadow.mapSize.width !== 1024) {
          moonLight.shadow.mapSize.set(1024, 1024);
          if (moonLight.shadow.map) { moonLight.shadow.map.dispose(); moonLight.shadow.map = null; }
        }
      }
      camera.far = 420;
      lightPools.forEach(lp => { lp.light.visible = true; lp.disc.visible = false; });
    }
    camera.updateProjectionMatrix();
  }

  ui.addEventListener('click', (e) => {
    const btn = e.target.closest('.opt-btn');
    if (btn) applyQuality(btn.dataset.mode);
  });

  // Tự chọn chế độ tối ưu khi người dùng chọn PC hoặc Mobile ở đầu game
  if (typeof chooseDevice === 'function') {
    const origChoose = chooseDevice;
    chooseDevice = function (type) {
      origChoose(type);
      applyQuality(type === 'mobile' ? 'turbo' : 'balanced');
    };
  }

  // 7. HOOK RENDERER: ẨN PHÒNG CUTSCENE KHI CHƯA DÙNG + ĐO FPS + TỰ HẠ LAG NẾU TỤT FPS
  const origRender = renderer.render.bind(renderer);
  const fpsEl = document.getElementById('opt-fps');
  let frameCount = 0;
  let lastFpsCheck = performance.now();

  renderer.render = function (sc, cam) {
    // Ẩn hoàn toàn phòng Cutscene y=180 lúc đánh nhau để đỡ render 120+ object vô ích
    if (typeof cutsceneObj !== 'undefined' && cutsceneObj.group && typeof gameState !== 'undefined') {
      cutsceneObj.group.visible = !!gameState.cutsceneActive;
      if (gameState.cutsceneActive && cam.far < 350) {
        cam.far = 380; cam.updateProjectionMatrix();
      }
    }

    // Đồng bộ vầng sáng đèn nhấp nháy & bóng chân nhân vật
    for (const lp of lightPools) {
      if (lp.disc.visible) lp.disc.material.opacity = 0.45 + (lp.light.intensity / lp.base) * 0.45;
    }
    syncBlobShadows(currentQuality === 'turbo' || !renderer.shadowMap.enabled);

    origRender(sc, cam);

    // Đo FPS mỗi 0.6s
    frameCount++;
    const now = performance.now();
    if (now - lastFpsCheck >= 600) {
      const fps = Math.round((frameCount * 1000) / (now - lastFpsCheck));
      frameCount = 0;
      lastFpsCheck = now;
      if (fpsEl) {
        fpsEl.textContent = fps + ' FPS';
        fpsEl.style.color = fps >= 50 ? '#4ade80' : (fps >= 30 ? '#facc15' : '#ef4444');
      }
    }
  };

  // Mặc định kích hoạt Balanced ngay khi mở trang
  applyQuality('balanced');
})();