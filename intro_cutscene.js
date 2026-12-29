/* ============================================================
   TROLLGE PVP — 1V1 MATCH INTRO CUTSCENE (2 SIDES 3D SHOWCASE)
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm:
   <script src="intro_cutscene.js"></script>
   ============================================================ */
(function () {
  if (typeof beginMatch !== 'function' || typeof TUI_API === 'undefined') {
    console.warn('[IntroCutscene] Không tìm thấy beginMatch hoặc TUI_API.');
    return;
  }

  // 1. TẠO GIAO DIỆN OVERLAY CHO INTRO 2 BÊN MÀN HÌNH + BIỂU TƯỢNG VS
  const style = document.createElement('style');
  style.textContent = `
    #tui-intro-overlay {
      position: fixed; inset: 0; z-index: 35; pointer-events: none;
      display: flex; flex-direction: column; justify-content: flex-end;
      padding: 0 3vw 13vh;
    }
    #tui-intro-overlay.hidden { display: none !important; }

    .intro-cards-row {
      display: flex; justify-content: space-between; align-items: flex-end;
      width: 100%; gap: 16px;
    }
    .intro-card {
      width: min(370px, 42vw);
      background: linear-gradient(135deg, rgba(10, 10, 16, 0.92), rgba(20, 10, 18, 0.85));
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px; padding: 12px 16px;
      box-shadow: 0 12px 35px rgba(0,0,0,0.85);
      backdrop-filter: blur(6px);
      transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.45s ease;
    }
    .intro-card.left {
      border-left: 5px solid #e11d48;
      transform: translateX(-60px); opacity: 0;
    }
    .intro-card.right {
      border-right: 5px solid #8b5cf6; text-align: right;
      transform: translateX(60px); opacity: 0;
    }
    .intro-card.show { transform: translateX(0); opacity: 1; }

    .intro-player-tag {
      font-size: 0.72rem; font-weight: 800; letter-spacing: 1.5px;
      text-transform: uppercase; color: #fda4af; margin-bottom: 2px;
    }
    .intro-card.right .intro-player-tag { color: #c4b5fd; }

    .intro-char-name {
      font-size: clamp(1.15rem, 2.5vw, 1.75rem);
      font-weight: 900; text-transform: uppercase; letter-spacing: 0.8px;
      color: #ffffff; text-shadow: 0 0 14px rgba(255,255,255,0.35);
      margin: 0 0 4px;
    }
    .intro-diff {
      font-size: clamp(0.74rem, 1.3vw, 0.88rem);
      font-weight: 700; color: #facc15; margin-bottom: 5px;
    }
    .intro-role-hp {
      font-size: 0.75rem; color: #cbd5e1; font-weight: 600;
    }

    #tui-intro-vs {
      position: fixed; top: 44%; left: 50%;
      transform: translate(-50%, -50%) scale(2.4);
      font-size: clamp(3rem, 7vw, 5.2rem);
      font-weight: 900; font-style: italic; letter-spacing: 4px;
      color: #ffffff;
      text-shadow: 0 0 22px #e11d48, 0 0 45px #e11d48, 4px 4px 0 #000;
      opacity: 0; pointer-events: none; z-index: 36;
      transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
    }
    #tui-intro-vs.slam {
      transform: translate(-50%, -50%) scale(1); opacity: 1;
    }

    #tui-intro-skip {
      position: fixed; bottom: 13vh; left: 50%; transform: translateX(-50%);
      z-index: 38; pointer-events: auto;
      background: rgba(15, 15, 22, 0.85); color: #e4e4e7;
      border: 1px solid rgba(255,255,255,0.28); border-radius: 99px;
      padding: 6px 16px; font-size: 0.78rem; font-weight: 700; cursor: pointer;
    }
    #tui-intro-skip:hover { border-color: #e11d48; color: #fff; }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement('div');
  overlay.id = 'tui-intro-overlay';
  overlay.className = 'hidden';
  overlay.innerHTML = `
    <div id="tui-intro-vs">VS</div>
    <div class="intro-cards-row">
      <div class="intro-card left" id="intro-card-p1">
        <div class="intro-player-tag" id="intro-tag-p1">PLAYER 1</div>
        <div class="intro-char-name" id="intro-name-p1">---</div>
        <div class="intro-diff" id="intro-diff-p1">Độ khó: ---</div>
        <div class="intro-role-hp" id="intro-meta-p1">---</div>
      </div>
      <div class="intro-card right" id="intro-card-p2">
        <div class="intro-player-tag" id="intro-tag-p2">PLAYER 2</div>
        <div class="intro-char-name" id="intro-name-p2">---</div>
        <div class="intro-diff" id="intro-diff-p2">Độ khó: ---</div>
        <div class="intro-role-hp" id="intro-meta-p2">---</div>
      </div>
    </div>
    <button id="tui-intro-skip" class="hidden">Bỏ qua Intro (Space)</button>
  `;
  document.body.appendChild(overlay);

  let isIntroActive = false;
  let skipRequested = false;

  document.getElementById('tui-intro-skip').addEventListener('click', () => {
    skipRequested = true;
  });

  // 2. CHẶN GÓI STATE GHI ĐÈ VỊ TRÍ ĐỐI THỦ TRONG LÚC ĐANG CHẠY CUTSCENE MỞ MÀN
  if (typeof handleNetMessage === 'function') {
    const origHandleNet = handleNetMessage;
    handleNetMessage = function (msg) {
      if (isIntroActive && msg && msg.type === 'STATE') return;
      return origHandleNet.call(this, msg);
    };
  }

  // 3. HOOK beginMatch ĐỂ CHẠY CUTSCENE GIỚI THIỆU 2 BÊN MỖI LẦN BẮT ĐẦU TRẬN
  const origBeginMatch = beginMatch;
  beginMatch = function (mode) {
    origBeginMatch.call(this, mode);
    if (!gameState.p1 || !gameState.p2) return;

    startMatchIntroCutscene(mode);
  };

  function startMatchIntroCutscene(mode) {
    const p1 = gameState.p1;
    const p2 = gameState.p2;
    const savedP1Pos = p1.pos.clone();
    const savedP1Yaw = p1.yaw;
    const savedP2Pos = p2.pos.clone();
    const savedP2Yaw = p2.yaw;

    isIntroActive = true;
    skipRequested = false;

    // Ẩn tạm HUD chiến đấu để Cutscene 2 bên trông sạch & điện ảnh nhất
    document.getElementById('hud').classList.add('hidden');

    // Điền thông tin Tên Trollge & Độ khó sử dụng cho cả 2 bên
    const isPvP = (mode === 'pvp');
    document.getElementById('intro-tag-p1').textContent = isPvP ? 'PLAYER 1 (BẠN)' : 'BẠN';
    document.getElementById('intro-name-p1').textContent = p1.cfg.name;
    document.getElementById('intro-diff-p1').textContent = 'Độ khó: ' + (p1.cfg.difficulty || 'Trung bình');
    document.getElementById('intro-meta-p1').textContent = `${p1.cfg.role} • ${p1.maxHp} HP`;

    document.getElementById('intro-tag-p2').textContent = isPvP ? 'PLAYER 2 (ĐỐI THỦ)' : 'AI BOT';
    document.getElementById('intro-name-p2').textContent = p2.cfg.name;
    document.getElementById('intro-diff-p2').textContent = 'Độ khó: ' + (p2.cfg.difficulty || 'Trung bình');
    document.getElementById('intro-meta-p2').textContent = `${p2.cfg.role} • ${p2.maxHp} HP`;

    const c1 = document.getElementById('intro-card-p1');
    const c2 = document.getElementById('intro-card-p2');
    const vsEl = document.getElementById('tui-intro-vs');
    const skipBtn = document.getElementById('tui-intro-skip');

    c1.classList.remove('show');
    c2.classList.remove('show');
    vsEl.classList.remove('slam');
    skipBtn.classList.toggle('hidden', isPvP); // PvP không cho skip lệch máy nhau
    overlay.classList.remove('hidden');

    let vsSlammed = false;
    let fightShouted = false;

    TUI_API.startCutscene(
      3.7,
      () => {
        TUI_API.AudioFX.cutscene?.();
        // Đặt 2 model ở 2 bên rìa sân để trượt vào khung hình
        p1.pos.set(-7.5, 0, 0);
        p2.pos.set(7.5, 0, 0);
        p1.yaw = 0.42;
        p2.yaw = -0.42;
        setTimeout(() => {
          c1.classList.add('show');
          c2.classList.add('show');
        }, 120);
      },
      (t, dt, subEl) => {
        if (skipRequested) {
          gameState.cutsceneTime = 999;
          return;
        }
        const timeNow = performance.now() / 1000;

        // Trượt 2 model vào 2 bên màn hình (Trái -3.5, Phải +3.5)
        const enterP = Math.min(1, t / 0.75);
        const ease = 1 - Math.pow(1 - enterP, 3);
        p1.pos.set(-7.5 + ease * 4.0, 0, 0);
        p2.pos.set(7.5 - ease * 4.0, 0, 0);
        p1.yaw = 0.42;
        p2.yaw = -0.42;

        // Giữ mô phỏng chuyển động bước đi lúc mới bước vào rồi chuyển sang tư thế Idle đặc trưng
        const isWalkingIn = enterP < 0.92;
        [p1, p2].forEach((f) => {
          const rig = f.rig;
          rig.root.position.copy(f.pos);
          rig.root.rotation.y = f.yaw;
          rig.armLPivot.rotation.set(0, 0, 0);
          rig.armRPivot.rotation.set(0, 0, 0);
          rig.legLPivot.rotation.set(0, 0, 0);
          rig.legRPivot.rotation.set(0, 0, 0);
          rig.bodyPivot.rotation.set(0, 0, 0);
          if (isWalkingIn) {
            const sw = Math.sin(timeNow * 12) * 0.65;
            rig.legLPivot.rotation.x = sw;
            rig.legRPivot.rotation.x = -sw;
          }
          // Giữ trạng thái sạch sẽ, không kích hoạt tàng hình sớm ở Aurora Woods
          f.custom.combatIdle = 0;
          f.custom.stealth = false;
          f.cfg.onUpdate?.(f, (f === p1 ? p2 : p1), dt, timeNow, TUI_API);
        });

        // Đập biểu tượng VS ở t = 0.65s
        if (!vsSlammed && t >= 0.65) {
          vsSlammed = true;
          vsEl.classList.add('slam');
          TUI_API.AudioFX.heavyHit?.();
          TUI_API.spawnRingVFX(new TUI_API.THREE.Vector3(0, 0, 0), 0xe11d48, 0.5, 6.5, 0.45);
        }

        if (t < 2.7) {
          subEl.textContent = isPvP ? 'TRẬN ĐẤU 1V1 SẮP BẮT ĐẦU...' : 'CHUẨN BỊ ĐỐI ĐẦU...';
        } else {
          if (!fightShouted) {
            fightShouted = true;
            TUI_API.AudioFX.stomp?.();
          }
          subEl.textContent = 'FIGHT!!';
        }

        // Căn góc Camera vừa vặn nhìn cả 2 model 2 bên (tự lùi xa hơn trên màn hình hẹp)
        const aspect = TUI_API.camera.aspect || 1.6;
        const dist = aspect < 1.15 ? 16.0 : 11.4;
        const camZ = dist - Math.min(1.4, t * 0.45);
        TUI_API.camera.position.set(0, 2.75, camZ);
        TUI_API.camera.lookAt(0, 2.25, 0);
      },
      () => {
        isIntroActive = false;
        overlay.classList.add('hidden');
        c1.classList.remove('show');
        c2.classList.remove('show');
        vsEl.classList.remove('slam');

        // Đưa 2 người chơi về đúng vị trí xuất phát ban đầu của trận đấu
        p1.pos.copy(savedP1Pos);
        p1.yaw = savedP1Yaw;
        p2.pos.copy(savedP2Pos);
        p2.yaw = savedP2Yaw;
        p1.rig.root.position.copy(p1.pos);
        p1.rig.root.rotation.y = p1.yaw;
        p2.rig.root.position.copy(p2.pos);
        p2.rig.root.rotation.y = p2.yaw;

        // Hiện lại HUD & bắt đầu đếm giờ chuẩn 03:00
        gameState.timer = 180;
        document.getElementById('hud').classList.remove('hidden');
        TUI_API.addToast(`${p1.cfg.name} VS ${p2.cfg.name} — CHIẾN ĐẤU!`, '#e11d48');
      }
    );
  }
})();