/* ============================================================
   TROLLGE PVP — VFX CLEANER, MAP BRIGHTNESS & FULL 2P EFFECT SYNC
   Đặt cùng thư mục với index.html và giữ ở CUỐI CÙNG (sau mọi file .js khác):
   <script src="map_and_vfx_fix.js"></script>
   ============================================================ */
(function () {
  if (typeof scene === 'undefined' || typeof renderer === 'undefined') {
    console.warn('[MapAndVfxFix] Không tìm thấy scene/renderer.');
    return;
  }

  // ==========================================================
  // 1. LÀM MAP SÁNG HƠN ĐÔI CHÚT NHƯNG VẪN GIỮ KHÔNG KHÍ U TỐI TUI
  // ==========================================================
  const boostedMaterials = [];
  scene.traverse((obj) => {
    obj.userData._tuiPermanent = true;
    if (obj.isMesh && obj.material && obj.material.isMeshStandardMaterial && obj.material.color) {
      const inCutscene = (typeof cutsceneObj !== 'undefined' && obj.parent === cutsceneObj.group);
      if (!inCutscene) {
        const c = obj.material.color;
        if (c.r < 0.14 && c.g < 0.14 && c.b < 0.16) {
          boostedMaterials.push({ mat: obj.material, origR: c.r, origG: c.g, origB: c.b });
        }
      }
    }
  });

  let brightLevel = 1;
  function applyBrightness(lvl) {
    brightLevel = lvl;
    if (lvl === 0) {
      scene.background.setHex(0x030306);
      if (scene.fog) { scene.fog.color.setHex(0x030306); scene.fog.density = 0.0115; }
      if (typeof hemiLight !== 'undefined') { hemiLight.color.setHex(0x525266); hemiLight.groundColor.setHex(0x050508); hemiLight.intensity = 0.42; }
      if (typeof moonLight !== 'undefined') { moonLight.color.setHex(0x94a3b8); moonLight.intensity = 0.55; }
      boostedMaterials.forEach(b => b.mat.color.setRGB(b.origR, b.origG, b.origB));
    } else if (lvl === 1) {
      scene.background.setHex(0x0e111a);
      if (scene.fog) { scene.fog.color.setHex(0x0e111a); scene.fog.density = 0.0072; }
      if (typeof hemiLight !== 'undefined') { hemiLight.color.setHex(0x94a3b8); hemiLight.groundColor.setHex(0x282b38); hemiLight.intensity = 0.96; }
      if (typeof moonLight !== 'undefined') { moonLight.color.setHex(0xe2e8f0); moonLight.intensity = 1.05; }
      boostedMaterials.forEach(b => b.mat.color.setRGB(b.origR + 0.045, b.origG + 0.048, b.origB + 0.058));
    } else {
      scene.background.setHex(0x161b29);
      if (scene.fog) { scene.fog.color.setHex(0x161b29); scene.fog.density = 0.0052; }
      if (typeof hemiLight !== 'undefined') { hemiLight.color.setHex(0xcbd5e1); hemiLight.groundColor.setHex(0x3f4354); hemiLight.intensity = 1.32; }
      if (typeof moonLight !== 'undefined') { moonLight.color.setHex(0xf8fafc); moonLight.intensity = 1.25; }
      boostedMaterials.forEach(b => b.mat.color.setRGB(b.origR + 0.085, b.origG + 0.09, b.origB + 0.105));
    }

    const btn = document.getElementById('btn-map-bright');
    if (btn) {
      btn.textContent = lvl === 1 ? '💡 Sáng: Vừa' : (lvl === 2 ? '💡 Sáng: Rõ' : '💡 Sáng: Tối');
    }
  }

  function injectBrightButton() {
    const btn = document.createElement('button');
    btn.id = 'btn-map-bright';
    btn.className = 'opt-btn';
    btn.title = 'Đổi độ sáng bản đồ';
    btn.onclick = () => applyBrightness((brightLevel + 1) % 3);

    const optBar = document.getElementById('opt-bar');
    if (optBar) optBar.appendChild(btn);
    else {
      btn.style.cssText = 'position:fixed; top:10px; left:10px; z-index:25; background:#181824; color:#fff; border:1px solid rgba(255,255,255,0.2); border-radius:6px; padding:5px 9px; font-size:12px; font-weight:700; cursor:pointer;';
      document.body.appendChild(btn);
    }
    applyBrightness(1);
  }
  injectBrightButton();

  // ==========================================================
  // 2. ĐỒNG BỘ 100% SKILL EFFECT, M1, DASH & CHẠY BỘ CHO PVP 2 PLAYER
  // ==========================================================
  let isProcessingHitPacket = false;
  let isReplayingRemote = false;

  // Chống nhân đôi sát thương khi phát lại hiệu ứng Skill của đối thủ trên màn hình mình
  if (typeof applyHit === 'function') {
    const origApplyHit = applyHit;
    applyHit = function (att, def, rawDmg, opts, label) {
      if (typeof gameState !== 'undefined' && gameState.mode === 'pvp') {
        if (isReplayingRemote) return;
        // Trong PvP, chỉ người ra đòn thật (gameState.p1) hoặc gói HIT_EVENT từ mạng mới được trừ máu!
        if (att && att === gameState.p2 && !isProcessingHitPacket) return;
      }
      return origApplyHit.call(this, att, def, rawDmg, opts, label);
    };
  }

  // Gửi SYNC_M1 khi đánh thường ở PvP
  if (typeof tryM1 === 'function') {
    const origTryM1 = tryM1;
    tryM1 = function (att, def) {
      const prevTimer = att ? att.m1Timer : 0;
      origTryM1.call(this, att, def);
      if (
        typeof gameState !== 'undefined' && gameState.mode === 'pvp' &&
        att === gameState.p1 && att.m1Timer > prevTimer &&
        typeof conn !== 'undefined' && conn && conn.open
      ) {
        conn.send({
          type: 'SYNC_M1',
          step: att.m1Step,
          pos: att.pos.toArray(),
          yaw: att.yaw
        });
      }
    };
  }

  // Gửi SYNC_SKILL khi tung bất kỳ Skill nào (1-4 hoặc Recast) ở PvP
  if (typeof trySkill === 'function') {
    const origTrySkill = trySkill;
    trySkill = function (att, def, idx) {
      if (!att || att.stunTimer > 0 || att.grabbedTimer > 0 || att.blocking) return;
      const isRecast = !!att.cfg.canRecastSkill?.(att, def, idx);
      const canCast = isRecast || (att.cds[idx] <= 0);
      origTrySkill.call(this, att, def, idx);
      if (
        canCast && typeof gameState !== 'undefined' && gameState.mode === 'pvp' &&
        att === gameState.p1 && typeof conn !== 'undefined' && conn && conn.open
      ) {
        conn.send({
          type: 'SYNC_SKILL',
          idx,
          isRecast,
          pos: att.pos.toArray(),
          yaw: att.yaw
        });
      }
    };
  }

  // Gửi SYNC_DASH khi Dash ở PvP (hiện hạt dash + kích hoạt Glitch Decoy của Error God!)
  if (typeof tryDash === 'function') {
    const origTryDash = tryDash;
    tryDash = function (f) {
      const prevCd = f ? f.dashCd : 0;
      origTryDash.call(this, f);
      if (
        typeof gameState !== 'undefined' && gameState.mode === 'pvp' &&
        f === gameState.p1 && f.dashCd > prevCd &&
        typeof conn !== 'undefined' && conn && conn.open
      ) {
        conn.send({
          type: 'SYNC_DASH',
          pos: f.pos.toArray(),
          yaw: f.yaw
        });
      }
    };
  }

  // Danh sách các CHAR_EVENT cũ vốn chỉ dùng để vẽ hiệu ứng (nay SYNC_SKILL đã vẽ chuẩn hết -> chặn trùng!)
  const DUP_VISUAL_EVENTS = new Set([
    'INKWELL', 'BENDER_PORTAL', 'BENDER_SPIKES', 'MM_BOX',
    'GE_SLAYER', 'GE_VACUUM', 'AD_FLAME', 'AD_ORBITAL',
    'MOUT_WAVE', 'MOUT_POWER', 'AR_PUDDLE', 'AR_GEYSER',
    'AR_RAIN', 'DIV_HYPER', 'MOUTH_ROOM', 'TIMESTOP_FREEZE', 'FATAL_GRAB'
  ]);

  if (typeof handleNetMessage === 'function') {
    const origHandleNet = handleNetMessage;
    let lastRemotePos = null;
    let lastRemoteTime = 0;

    handleNetMessage = function (msg) {
      if (!msg || typeof gameState === 'undefined') {
        return origHandleNet.call(this, msg);
      }

      if (msg.type === 'HIT_EVENT') {
        isProcessingHitPacket = true;
        try { return origHandleNet.call(this, msg); }
        finally { isProcessingHitPacket = false; }
      }

      // Chặn phát trùng các hiệu ứng đã được SYNC_SKILL xử lý
      if (msg.type === 'CHAR_EVENT' && msg.payload && DUP_VISUAL_EVENTS.has(msg.payload.type)) {
        return;
      }

      // Nhận SYNC_M1 từ đối thủ -> Phát lại đúng animation & vệt chém 3D M1!
      if (msg.type === 'SYNC_M1' && gameState.p2) {
        const p2 = gameState.p2;
        if (msg.pos) p2.pos.fromArray(msg.pos);
        p2.yaw = msg.yaw;
        p2.m1Step = msg.step;
        p2.animAction = 'm1_' + msg.step;
        p2.animTimer = 0.28;
        p2._syncLockUntil = performance.now() + 260;

        isReplayingRemote = true;
        try {
          p2.cfg.onM1?.(p2, gameState.p1, msg.step, TUI_API);
          if (typeof AudioFX !== 'undefined') AudioFX.slash();
          const col = p2.cfg.slashColor ? p2.cfg.slashColor(p2) : 0xffffff;
          if (typeof spawnSlashArc === 'function') {
            spawnSlashArc(p2.pos, p2.yaw, col, p2.cfg.m1Range * 0.72);
          }
        } finally {
          isReplayingRemote = false;
        }
        return;
      }

      // Nhận SYNC_SKILL từ đối thủ -> Phát lại đầy đủ 100% animation + 3D Effect của skill đó!
      if (msg.type === 'SYNC_SKILL' && gameState.p2) {
        const p2 = gameState.p2;
        if (msg.pos) p2.pos.fromArray(msg.pos);
        p2.yaw = msg.yaw;
        p2._syncLockUntil = performance.now() + 360;

        isReplayingRemote = true;
        try {
          p2.cfg.castSkill?.(p2, gameState.p1, msg.idx, TUI_API, !!msg.isRecast);
        } finally {
          isReplayingRemote = false;
        }
        return;
      }

      // Nhận SYNC_DASH từ đối thủ
      if (msg.type === 'SYNC_DASH' && gameState.p2) {
        const p2 = gameState.p2;
        if (msg.pos) p2.pos.fromArray(msg.pos);
        p2.yaw = msg.yaw;
        p2.dashTimer = 0.22;
        if (typeof spawnParticles === 'function') spawnParticles(p2.pos, 0xffffff, 8, 5);
        if (typeof AudioFX !== 'undefined') AudioFX.slash();
        return;
      }

      // Giữ animTimer khi vừa nhận SYNC_M1/SYNC_SKILL & tính vận tốc chạy thật cho p2!
      if (msg.type === 'STATE' && gameState.p2) {
        const p2 = gameState.p2;
        const now = performance.now();
        const savedAnimTimer = p2.animTimer;
        const savedAnimAction = p2.animAction;

        origHandleNet.call(this, msg);

        if (p2._syncLockUntil && now < p2._syncLockUntil && savedAnimTimer > p2.animTimer) {
          p2.animTimer = savedAnimTimer;
          p2.animAction = savedAnimAction;
        }
        // Suy ra vận tốc chạy thật từ khoảng dịch chuyển giữa 2 gói STATE để chân tay vung đúng!
        if (lastRemotePos && now - lastRemoteTime > 0 && now - lastRemoteTime < 250) {
          const dtSec = (now - lastRemoteTime) / 1000;
          const vx = (p2.pos.x - lastRemotePos.x) / dtSec;
          const vz = (p2.pos.z - lastRemotePos.z) / dtSec;
          p2.vel.x = vx * 0.65;
          p2.vel.z = vz * 0.65;
        }
        lastRemotePos = p2.pos.clone();
        lastRemoteTime = now;
        return;
      }

      return origHandleNet.call(this, msg);
    };
  }

  // ==========================================================
  // 3. ĐẢM BẢO POOL VFX CỦA ĐỐI THỦ KHÁC TƯỚNG LUÔN ĐƯỢC UPDATE
  // ==========================================================
  Object.values(window.CHAR_REGISTRY || {}).forEach((cfg) => {
    if (!cfg || !cfg.onUpdate || cfg._vfxFixed) return;
    cfg._vfxFixed = true;
    const origOnUpdate = cfg.onUpdate;
    cfg.onUpdate = function (f, other, dt, timeNow, api) {
      if (!f.isLocal && typeof gameState !== 'undefined' && gameState.p1 && gameState.p1.charId !== f.charId) {
        f.isLocal = true;
        try {
          origOnUpdate(f, other, dt, timeNow, api);
        } finally {
          f.isLocal = false;
        }
      } else {
        origOnUpdate(f, other, dt, timeNow, api);
      }
    };
  });

  // ==========================================================
  // 4. WATCHDOG CHỐNG SÓT EFFECT TRÊN MAP (TTL 10.5s — KHÔNG CẮT SỚM CHIÊU DÀI!)
  // ==========================================================
  let inCreateFighter = false;
  let inRenderHook = false;

  if (typeof createFighter === 'function') {
    const origCreateFighter = createFighter;
    createFighter = function (...args) {
      inCreateFighter = true;
      let fighter;
      try {
        fighter = origCreateFighter.apply(this, args);
      } finally {
        inCreateFighter = false;
      }
      if (fighter && fighter.rig && fighter.rig.root) {
        fighter.rig.root.traverse((o) => { o.userData._tuiFighter = true; });
      }
      return fighter;
    };
  }

  const trackedTemp = new Set();
  const trackedPools = new Set();

  const origSceneAdd = scene.add.bind(scene);
  scene.add = function (...objs) {
    for (const obj of objs) {
      if (!obj || obj.userData._tuiPermanent || obj.userData._tuiFighter || inCreateFighter || inRenderHook) {
        if (obj && inRenderHook) obj.userData._tuiPermanent = true;
      } else if (obj.visible === false) {
        obj.userData._tuiPooled = true;
        trackedPools.add(obj);
      } else {
        obj.userData._tuiTempVFX = true;
        obj.userData._spawnAt = performance.now();
        trackedTemp.add(obj);
      }
    }
    return origSceneAdd(...objs);
  };

  function safeDisposeObj(obj) {
    obj.traverse((child) => {
      if (child.isMesh && child.material) {
        if (Array.isArray(child.material)) child.material.forEach(m => m.dispose?.());
        else child.material.dispose?.();
      }
    });
  }

  function sweepLeftoverVFX(forceAll = false) {
    const now = performance.now();

    for (const obj of Array.from(trackedTemp)) {
      if (obj.parent !== scene) {
        trackedTemp.delete(obj);
        continue;
      }
      const isInkLine = (typeof gameState !== 'undefined') &&
        ((gameState.p1 && gameState.p1.inkLineMesh === obj) || (gameState.p2 && gameState.p2.inkLineMesh === obj));
      if (isInkLine && !forceAll) continue;

      const ageMs = now - (obj.userData._spawnAt || now);
      if (forceAll || ageMs > 4000) {
        scene.remove(obj);
        safeDisposeObj(obj);
        trackedTemp.delete(obj);
      }
    }

    // Tăng ngưỡng Watchdog của Pool lên 10.5 giây để không cắt nhầm Vũng Axit (5.5s), Void Floor (4s) hay King Minion (9s)
    for (const poolObj of trackedPools) {
      if (!poolObj.visible) {
        poolObj.userData._visibleSince = 0;
      } else {
        if (!poolObj.userData._visibleSince) poolObj.userData._visibleSince = now;
        if (forceAll || (now - poolObj.userData._visibleSince > 10500)) {
          poolObj.visible = false;
          poolObj.userData._visibleSince = 0;
        }
      }
    }

    if (forceAll && typeof vfxList !== 'undefined') {
      vfxList.forEach(v => scene.remove(v.mesh));
      vfxList.length = 0;
    }
    if (forceAll && typeof projectiles !== 'undefined') {
      projectiles.forEach(p => scene.remove(p.mesh));
      projectiles.length = 0;
    }
  }

  if (typeof clearEntities === 'function') {
    const origClear = clearEntities;
    clearEntities = function () {
      origClear();
      sweepLeftoverVFX(true);
    };
  }
  if (typeof endMatch === 'function') {
    const origEnd = endMatch;
    endMatch = function (...args) {
      origEnd.apply(this, args);
      sweepLeftoverVFX(true);
    };
  }

  const origRender = renderer.render.bind(renderer);
  let lastSweep = performance.now();
  renderer.render = function (sc, cam) {
    inRenderHook = true;
    try {
      origRender(sc, cam);
    } finally {
      inRenderHook = false;
    }
    const now = performance.now();
    if (now - lastSweep >= 500) {
      lastSweep = now;
      const matchEnded = (typeof gameState !== 'undefined' && !gameState.running);
      sweepLeftoverVFX(matchEnded);
    }
  };
})();