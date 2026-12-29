/* ============================================================
   TROLLGE PVP — PER-CHARACTER CUSTOM COMBAT UI & MENU CARD THEMES
   Custom riêng cho cả:
   1) Toàn bộ UI nút Skill, M1, Đỡ, Dash (PC & Mobile) + Thanh Passive/%
   2) Từng ô chọn nhân vật & Bảng thông tin chi tiết ở Menu chọn Trollge!
   Đặt ở cuối index.html (sau menu_compact.js):
   <script src="custom_combat_ui.js"></script>
   ============================================================ */
(function () {
  if (typeof buildSkillHotbar !== 'function' || typeof updateHUD !== 'function') {
    console.warn('[CustomCombatUI] Không tìm thấy buildSkillHotbar/updateHUD.');
    return;
  }

  // 1. BỘ ICON SVG VECTOR SẮC NÉT
  const ICONS = {
    blade: '<path d="M19 3L9 13l-2-2-4 4 2 2-2 2 2 2 2-2 2 2 4-4-2-2L21 5z"/>',
    gun: '<path d="M2 10h15l3-2h2v4h-3l-2 2H9l-1 4H5l1-4H2z"/>',
    phone: '<path d="M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2zm5 16a1.5 1.5 0 100 3 1.5 1.5 0 000-3z"/>',
    claw: '<path d="M4 20L10 4l2 8 4-9 1 9 4-6-3 14z"/>',
    stomp: '<path d="M7 3h6v9l3 3v3H6v-4l1-2V3zm-4 17h18v2H3z"/>',
    scream: '<path d="M12 3a6 6 0 00-6 6c0 4 2 11 6 11s6-7 6-11a6 6 0 00-6-6zm0 9c-1.7 0-3-1.3-3-3h6c0 1.7-1.3 3-3 3z"/>',
    ink: '<path d="M12 2c-2 5-7 8-7 13a7 7 0 0014 0c0-5-5-8-7-13z"/>',
    fist: '<path d="M6 10V6a2 2 0 014 0v2h1V5a2 2 0 014 0v3h1V6a2 2 0 014 0v7c0 4-3 7-7 7h-2c-3 0-5-2-5-5v-5z"/>',
    sun: '<path d="M12 2l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z"/>',
    whip: '<path d="M4 19c4-1 6-6 10-8s6-4 6-7-4-2-5 1 2 4-2 7-5 5-9 7z"/>',
    vortex: '<path d="M12 4a8 8 0 108 8h-3a5 5 0 11-5-5V4zm0 4a4 4 0 104 4h-2a2 2 0 11-2-2V8z"/>',
    beams: '<path d="M3 5l18 7-18 7 4-7-4-7z"/>',
    cube: '<path d="M12 2l9 5v10l-9 5-9-5V7l9-5zm0 2.3L5.5 8 12 11.7 18.5 8 12 4.3z"/>',
    clock: '<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 5h-2v6l5 3 1-1.7-4-2.3V7z"/>',
    jaws: '<path d="M4 6l3 5 3-5 2 5 2-5 3 5 3-5v4l-8 3-8-3V6zm0 12l3-5 3 5 2-5 2 5 3-5 3 5v-4l-8-3-8 3v4z"/>',
    skull: '<path d="M12 2a8 8 0 00-8 8c0 3 1.5 5 3 6v4h10v-4c1.5-1 3-3 3-6a8 8 0 00-8-8zm-3 9a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm6 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"/>',
    portal: '<path d="M12 2C7 2 4 6.5 4 12s3 10 8 10 8-4.5 8-10S17 2 12 2zm0 4c3 0 5 2.7 5 6s-2 6-5 6-5-2.7-5-6 2-6 5-6z"/>',
    spikes: '<path d="M3 20L7 6l4 14H3zm6 0l4-16 4 16H9zm6 0l3-11 3 11h-6z"/>',
    wings: '<path d="M2 7c5 0 8 3 10 6 2-3 5-6 10-6-1 5-4 8-8 9l-2 4-2-4c-4-1-7-4-8-9z"/>',
    box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4V7zm7-1h4v2h-4V6z"/>',
    sword: '<path d="M18 3l3 3-9 9 2 2-2 2-3-3-4 4-2-2 4-4-3-3 2-2 2 2 9-9z"/>',
    flame: '<path d="M12 2c1 4-2 6-2 10 0 2 1.5 3.5 3 3.5s3-1.5 3-4c3 2 4 5 4 7.5a8 8 0 11-16 0c0-4 3-7.5 8-17z"/>',
    rocket: '<path d="M14 2c4 0 8 4 8 8l-6 6-3-1-4 4-2-2 4-4-1-3 6-6zM5 17l2 2-4 2 2-4z"/>',
    rain: '<path d="M6 14a4 4 0 01-.5-8A6 6 0 0117 7a4 4 0 011 7H6zm2 3l-2 4m6-4l-2 4m6-4l-2 4" stroke="currentColor" stroke-width="2" fill="none"/>',
    eye: '<path d="M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7zm0 11a4 4 0 110-8 4 4 0 010 8z"/>',
    wall: '<path d="M3 4h8v7H3V4zm10 0h8v7h-8V4zM3 13h18v7H3v-7z"/>',
    tower: '<path d="M7 2h10v20H7V2zm2 3v3h2V5H9zm4 0v3h2V5h-2zm-4 5v3h2v-3H9zm4 0v3h2v-3h-2z"/>',
    meteor: '<path d="M19 3l-7 7-3-1-6 6c-1 2 0 5 2 6s4 1 6-1l6-6-1-3 7-7-4-1z"/>',
    tree: '<path d="M12 2l5 7h-3l4 6h-4v5h-4v-5H6l4-6H7l5-7z"/>',
    music: '<path d="M9 18a3 3 0 11-2-2.8V5l11-2v11.2a3 3 0 11-2-2.8V6.5l-7 1.3V18z"/>',
    worm: '<path d="M4 17c2-5 5-9 9-9 4 0 6 3 6 7 0 2-1 4-3 4s-3-2-3-4 1-3-1-3-4 2-5 5H4z"/>'
  };

  function getSvg(key, cls = 'tui-sk-svg') {
    const body = ICONS[key] || ICONS.sun;
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor">${body}</svg>`;
  }

  // 2. THEME RIÊNG CHO TỪNG TROLLGE (CẢ TRONG TRẬN LẪN Ô MENU)
  window.TUI_UI_THEMES = {
    happiness: {
      primary: '#e11d48', secondary: '#ffffff', bg: 'rgba(18, 6, 10, 0.90)',
      shape: 'knife', badge: 'SINNER KNIFE', segments: 5,
      cardTag: 'DAO / PHASE 2', cardPattern: 'knife', cardIcon: 'blade',
      icons: ['blade', 'gun', 'phone', 'claw']
    },
    tallguy: {
      primary: '#6366f1', secondary: '#e4e4e7', bg: 'rgba(6, 6, 14, 0.92)',
      shape: 'pillar', badge: 'HOLLOW ABYSS', segments: 0,
      cardTag: 'MỰC KHỔNG LỒ', cardPattern: 'void', cardIcon: 'ink',
      icons: ['stomp', 'scream', 'ink', 'fist']
    },
    solargod: {
      primary: '#facc15', secondary: '#f97316', bg: 'rgba(22, 10, 3, 0.90)',
      shape: 'hex', badge: 'SOLAR CORE', segments: 4,
      cardTag: 'THẦN MẶT TRỜI', cardPattern: 'solar', cardIcon: 'sun',
      icons: ['rocket', 'whip', 'vortex', 'beams']
    },
    errorgod: {
      primary: '#ef4444', secondary: '#06b6d4', bg: 'rgba(10, 6, 12, 0.92)',
      shape: 'glitch', badge: 'CURSED ORB', segments: 4,
      cardTag: 'ERROR :C', cardPattern: 'glitch', cardIcon: 'clock',
      icons: ['sun', 'wall', 'cube', 'clock']
    },
    venus: {
      primary: '#991b1b', secondary: '#d6b88a', bg: 'rgba(18, 5, 5, 0.90)',
      shape: 'jagged', badge: 'FLESH MIMIC', segments: 4,
      cardTag: 'MIMIC / RESET', cardPattern: 'flesh', cardIcon: 'jaws',
      icons: ['jaws', 'whip', 'flame', 'wall']
    },
    headbanger: {
      primary: '#f4f4f5', secondary: '#e11d48', bg: 'rgba(12, 12, 15, 0.92)',
      shape: 'sharp', badge: '3-HEAD RAGE', segments: 3,
      cardTag: '3 ĐẦU RAGE', cardPattern: 'noir', cardIcon: 'skull',
      icons: ['vortex', 'skull', 'beams', 'fist']
    },
    bender: {
      primary: '#ec4899', secondary: '#06b6d4', bg: 'rgba(16, 6, 16, 0.90)',
      shape: 'hex', badge: 'QUAD REALITY', segments: 4,
      cardTag: '4 TAY CỔNG', cardPattern: 'solar', cardIcon: 'portal',
      icons: ['portal', 'vortex', 'spikes', 'cube']
    },
    mysteryman: {
      primary: '#dc2626', secondary: '#facc15', bg: 'rgba(14, 14, 16, 0.92)',
      shape: 'sharp', badge: 'ROULETTE BOX', segments: 3,
      cardTag: 'HỘP BÍ ẨN', cardPattern: 'knife', cardIcon: 'box',
      icons: ['claw', 'wings', 'fist', 'box']
    },
    godeater: {
      primary: '#f472b6', secondary: '#e4e4e7', bg: 'rgba(8, 6, 10, 0.92)',
      shape: 'jagged', badge: 'DEICIDE FEAST', segments: 5,
      cardTag: 'NUỐT THẦN', cardPattern: 'void', cardIcon: 'sword',
      icons: ['sword', 'blade', 'vortex', 'jaws']
    },
    artificial: {
      primary: '#f97316', secondary: '#ef4444', bg: 'rgba(16, 16, 20, 0.94)',
      shape: 'plate', badge: 'FURNACE PSI', segments: 4,
      cardTag: 'CỖ MÁY PSI', cardPattern: 'mech', cardIcon: 'rocket',
      icons: ['beams', 'flame', 'rocket', 'spikes']
    },
    mout: {
      primary: '#facc15', secondary: '#fef08a', bg: 'rgba(16, 14, 6, 0.90)',
      shape: 'hex', badge: 'STARLIGHT', segments: 4,
      cardTag: 'SONG TRỤ VÀNG', cardPattern: 'solar', cardIcon: 'stomp',
      icons: ['stomp', 'beams', 'rocket', 'sun']
    },
    acidrefuge: {
      primary: '#22c55e', secondary: '#bbf7d0', bg: 'rgba(4, 16, 8, 0.92)',
      shape: 'hex', badge: 'CORROSION 0/5', segments: 5,
      cardTag: 'AXIT 5 TẦNG', cardPattern: 'toxic', cardIcon: 'rain',
      icons: ['ink', 'spikes', 'rain', 'vortex']
    },
    diverser: {
      primary: '#38bdf8', secondary: '#2563eb', bg: 'rgba(6, 12, 26, 0.90)',
      shape: 'pill', badge: 'STAR-MARKED', segments: 5,
      cardTag: 'ẤN NGÔI SAO', cardPattern: 'cosmic', cardIcon: 'sun',
      icons: ['beams', 'rocket', 'sun', 'vortex']
    },
    themaw: {
      primary: '#dc2626', secondary: '#fca5a5', bg: 'rgba(22, 4, 4, 0.92)',
      shape: 'jagged', badge: 'BIOMASS WORM', segments: 4,
      cardTag: 'GIUN KÝ SINH', cardPattern: 'flesh', cardIcon: 'worm',
      icons: ['worm', 'claw', 'spikes', 'jaws']
    },
    theroofs: {
      primary: '#e2e8f0', secondary: '#64748b', bg: 'rgba(12, 13, 18, 0.94)',
      shape: 'pillar', badge: 'PANOPTICON', segments: 4,
      cardTag: 'NHÃN CẦU VEST', cardPattern: 'noir', cardIcon: 'eye',
      icons: ['eye', 'wall', 'vortex', 'tower']
    },
    boilingstar: {
      primary: '#22d3ee', secondary: '#ecfeff', bg: 'rgba(3, 16, 24, 0.92)',
      shape: 'hex', badge: 'BOIL PLASMA', segments: 5,
      cardTag: 'SIÊU SAO XANH', cardPattern: 'cosmic', cardIcon: 'meteor',
      icons: ['beams', 'meteor', 'portal', 'sun']
    },
    eternalchorus: {
      primary: '#d4d4d8', secondary: '#71717a', bg: 'rgba(12, 12, 14, 0.92)',
      shape: 'pillar', badge: 'FOREST CHOIR', segments: 3,
      cardTag: '6 TAY HỢP XƯỚNG', cardPattern: 'noir', cardIcon: 'music',
      icons: ['music', 'tree', 'claw', 'scream']
    }
  };

  function getCharTheme(charObj) {
    if (!charObj) {
      return {
        primary: '#e11d48', secondary: '#ffffff', bg: 'rgba(12,12,18,0.9)',
        shape: 'sharp', badge: 'PASSIVE', cardTag: 'TROLLGE', cardPattern: 'knife', cardIcon: 'sun',
        segments: 4, icons: ['sun', 'flame', 'blade', 'vortex']
      };
    }
    const base = charObj.uiTheme || window.TUI_UI_THEMES[charObj.id] || {};
    return {
      primary: base.primary || '#e11d48',
      secondary: base.secondary || '#facc15',
      bg: base.bg || 'rgba(12,12,18,0.9)',
      shape: base.shape || 'sharp',
      badge: base.badge || (charObj.role || 'TROLLGE').split('/')[0].trim(),
      cardTag: base.cardTag || base.badge || (charObj.role || 'TROLLGE').split('/')[0].trim(),
      cardPattern: base.cardPattern || base.shape || 'void',
      cardIcon: base.cardIcon || (base.icons && base.icons[0]) || 'sun',
      segments: base.segments ?? 4,
      icons: base.icons || ['blade', 'beams', 'vortex', 'sun']
    };
  }

  // 3. CSS CUSTOM HOÀN TOÀN CHO CẢ MENU CHỌN TƯỚNG LẪN UI TRONG TRẬN
  const style = document.createElement('style');
  style.textContent = `
    /* ===== A. CUSTOM Ô CHỌN NHÂN VẬT Ở MENU ===== */
    .mc-tile.tui-themed-card {
      --c-p: #e11d48;
      --c-s: #ffffff;
      --c-bg: rgba(14, 14, 20, 0.9);
      position: relative !important;
      overflow: hidden !important;
      border-color: color-mix(in srgb, var(--c-p) 42%, rgba(255,255,255,0.12)) !important;
      background: var(--c-bg) !important;
      padding: 6px 5px 6px !important;
    }
    .mc-tile.tui-themed-card:hover {
      border-color: var(--c-p) !important;
      box-shadow: 0 0 14px color-mix(in srgb, var(--c-p) 42%, transparent) !important;
    }
    .mc-tile.tui-themed-card.selected {
      border-color: var(--c-s) !important;
      box-shadow: 0 0 18px color-mix(in srgb, var(--c-p) 68%, transparent), inset 0 0 14px color-mix(in srgb, var(--c-p) 28%, transparent) !important;
      transform: translateY(-2px) !important;
    }

    /* Các họa tiết nền riêng cho từng ô Trollge */
    .tui-pat-knife::before {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background: linear-gradient(135deg, color-mix(in srgb, var(--c-p) 22%, transparent) 0%, transparent 48%, color-mix(in srgb, var(--c-s) 10%, transparent) 100%);
    }
    .tui-pat-solar::before {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background: radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--c-p) 28%, transparent), transparent 72%);
    }
    .tui-pat-cosmic::before {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background: radial-gradient(circle at 25% 20%, color-mix(in srgb, var(--c-s) 26%, transparent), transparent 55%),
                  radial-gradient(circle at 80% 80%, color-mix(in srgb, var(--c-p) 30%, transparent), transparent 60%);
    }
    .tui-pat-glitch {
      box-shadow: -2px 0 0 rgba(239,68,68,0.45), 2px 0 0 rgba(6,182,212,0.45) !important;
    }
    .tui-pat-glitch::before {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background: repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 6px);
    }
    .tui-pat-toxic::before {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background: repeating-linear-gradient(-45deg, color-mix(in srgb, var(--c-p) 12%, transparent) 0 6px, transparent 6px 14px);
    }
    .tui-pat-mech::before {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background: repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 10px),
                  repeating-linear-gradient(-45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 10px);
    }
    .tui-pat-flesh::before {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background: radial-gradient(ellipse at 50% 90%, color-mix(in srgb, var(--c-p) 36%, transparent), transparent 72%);
    }
    .tui-pat-void::before {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background: linear-gradient(180deg, transparent 35%, color-mix(in srgb, var(--c-p) 25%, transparent) 100%);
    }
    .tui-pat-noir::before {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background: linear-gradient(90deg, rgba(255,255,255,0.06) 50%, rgba(0,0,0,0.35) 50%);
    }

    /* Hình dáng khung thẻ Menu khớp với shape của từng con */
    .tui-card-shape-knife { clip-path: polygon(8% 0, 100% 0, 100% 90%, 92% 100%, 0 100%, 0 10%); border-radius: 0 !important; }
    .tui-card-shape-hex { clip-path: polygon(10% 0, 90% 0, 100% 18%, 100% 82%, 90% 100%, 10% 100%, 0 82%, 0 18%); border-radius: 0 !important; }
    .tui-card-shape-jagged { clip-path: polygon(0 4%, 24% 0, 78% 0, 100% 5%, 97% 95%, 74% 100%, 24% 100%, 3% 94%); }
    .tui-card-shape-plate { border-style: double !important; border-width: 3px !important; border-radius: 4px !important; }
    .tui-card-shape-pillar { border-top-width: 3px !important; border-bottom-width: 3px !important; border-radius: 4px !important; }
    .tui-card-shape-pill { border-radius: 16px !important; }

    .tui-card-wm {
      position: absolute; right: -4px; bottom: 14px;
      width: 38px; height: 38px;
      color: var(--c-p); opacity: 0.22; pointer-events: none;
      transform: rotate(-10deg); transition: 0.2s;
    }
    .mc-tile.tui-themed-card.selected .tui-card-wm { opacity: 0.42; transform: rotate(0deg) scale(1.1); }
    .mc-tile.tui-themed-card .mc-portrait {
      position: relative; z-index: 1;
      border-color: color-mix(in srgb, var(--c-p) 75%, #fff) !important;
      box-shadow: 0 0 8px color-mix(in srgb, var(--c-p) 30%, transparent);
    }
    .mc-tile.tui-themed-card .mc-tile-top,
    .mc-tile.tui-themed-card .mc-tile-name { position: relative; z-index: 1; }
    .mc-tile.tui-themed-card .mc-tile-hp { color: var(--c-s) !important; }

    .tui-card-tag {
      position: relative; z-index: 1;
      margin-top: 3px; font-size: 0.56rem; font-weight: 900; letter-spacing: 0.5px;
      color: var(--c-s);
      background: color-mix(in srgb, var(--c-p) 26%, #000);
      border: 1px solid color-mix(in srgb, var(--c-p) 55%, transparent);
      border-radius: 4px; padding: 1px 5px;
      max-width: 96%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      text-transform: uppercase;
    }

    /* Bảng thông tin chi tiết bên dưới đồng bộ màu của Trollge đang chọn */
    #char-detail-container.tui-themed-detail {
      --d-p: #e11d48;
      --d-s: #ffffff;
      border-color: color-mix(in srgb, var(--d-p) 55%, rgba(255,255,255,0.15)) !important;
      box-shadow: inset 0 0 24px color-mix(in srgb, var(--d-p) 10%, transparent) !important;
    }
    #char-detail-container.tui-themed-detail .mc-detail-avatar {
      border-color: var(--d-p) !important;
      box-shadow: 0 0 12px color-mix(in srgb, var(--d-p) 45%, transparent);
    }
    #char-detail-container.tui-themed-detail .mc-role-chip {
      background: color-mix(in srgb, var(--d-p) 22%, #000) !important;
      border-color: color-mix(in srgb, var(--d-p) 55%, transparent) !important;
      color: var(--d-s) !important;
    }
    #char-detail-container.tui-themed-detail .mc-item:not(.passive):not(.m1) {
      border-left-color: var(--d-p) !important;
    }
    #char-detail-container.tui-themed-detail .mc-badge-cd {
      background: color-mix(in srgb, var(--d-p) 24%, #000) !important;
      color: var(--d-s) !important;
    }
    #char-detail-container.tui-themed-detail .mc-lore {
      border-color: color-mix(in srgb, var(--d-p) 35%, transparent) !important;
      background: color-mix(in srgb, var(--d-p) 10%, rgba(0,0,0,0.4)) !important;
    }
    .tui-detail-sk-title { display: inline-flex; align-items: center; gap: 5px; }
    .tui-detail-sk-svg { width: 14px; height: 14px; color: var(--d-p); flex-shrink: 0; }

    /* ===== B. CUSTOM UI TRONG TRẬN (PC & MOBILE) ===== */
    #hud { --tui-p: #e11d48; --tui-s: #ffffff; --tui-bg: rgba(12, 12, 18, 0.90); }
    .hp-card {
      background: linear-gradient(180deg, rgba(12,12,18,0.92), rgba(6,6,10,0.92)) !important;
      border: 1.5px solid rgba(255,255,255,0.18) !important;
      box-shadow: 0 8px 25px rgba(0,0,0,0.65) !important;
    }
    #hud-p1-bar { background: linear-gradient(90deg, var(--tui-p), var(--tui-s)) !important; }
    #hud-p2-bar { background: linear-gradient(90deg, var(--p2-p, #7c3aed), var(--p2-s, #c084fc)) !important; }

    #pc-hud-bottom .meter-wrap {
      width: 380px !important;
      background: var(--tui-bg) !important;
      border: 1.5px solid var(--tui-p) !important;
      box-shadow: 0 0 18px color-mix(in srgb, var(--tui-p) 35%, transparent) !important;
      border-radius: 10px !important; padding: 7px 12px !important;
    }
    .tui-meter-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; gap: 8px; }
    .tui-passive-pill {
      font-size: 0.62rem; font-weight: 900; letter-spacing: 1px; padding: 2px 7px; border-radius: 4px;
      background: color-mix(in srgb, var(--tui-p) 25%, #000); color: var(--tui-s);
      border: 1px solid color-mix(in srgb, var(--tui-p) 65%, transparent); text-transform: uppercase;
    }
    #hud-meter-title { font-size: 0.68rem !important; color: #e4e4e7 !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #hud-meter-val { font-size: 0.74rem !important; font-weight: 900 !important; color: var(--tui-s) !important; }

    .meter-bg {
      height: 10px !important; position: relative !important;
      background: rgba(0,0,0,0.65) !important; border: 1px solid rgba(255,255,255,0.16) !important; border-radius: 6px !important;
    }
    #hud-meter-bar, #mob-meter-bar {
      background: linear-gradient(90deg, var(--tui-p), var(--tui-s)) !important;
      box-shadow: 0 0 12px var(--tui-p);
    }
    .tui-meter-ticks { position: absolute; inset: 0; display: flex; pointer-events: none; }
    .tui-meter-ticks span { flex: 1; border-right: 1.5px solid rgba(0,0,0,0.75); }
    .tui-meter-ticks span:last-child { border-right: none; }

    #hud-skills.skill-bar { gap: 11px !important; }
    .tui-sk-slot {
      width: 92px !important; height: 90px !important; background: var(--tui-bg) !important;
      border: 2px solid color-mix(in srgb, var(--tui-p) 45%, rgba(255,255,255,0.15)) !important;
      transition: transform 0.14s ease, border-color 0.16s ease, box-shadow 0.16s ease;
      padding: 6px 5px !important; display: flex !important; flex-direction: column; align-items: center; justify-content: space-between;
    }
    .tui-sk-slot.ready {
      border-color: var(--tui-p) !important;
      box-shadow: 0 0 14px color-mix(in srgb, var(--tui-p) 38%, transparent), inset 0 0 12px color-mix(in srgb, var(--tui-p) 15%, transparent) !important;
    }
    .tui-sk-slot.recast { border-color: var(--tui-s) !important; box-shadow: 0 0 22px var(--tui-s) !important; animation: tuiPulse 0.7s infinite alternate; }
    @keyframes tuiPulse { from { transform: translateY(0); } to { transform: translateY(-3px) scale(1.04); } }

    .tui-shape-knife .tui-sk-slot { clip-path: polygon(10% 0, 100% 0, 100% 85%, 90% 100%, 0 100%, 0 15%); border-radius: 0 !important; }
    .tui-shape-hex .tui-sk-slot { clip-path: polygon(14% 0, 86% 0, 100% 25%, 100% 75%, 86% 100%, 14% 100%, 0 75%, 0 25%); border-radius: 0 !important; }
    .tui-shape-jagged .tui-sk-slot { clip-path: polygon(0 6%, 20% 0, 80% 0, 100% 8%, 96% 94%, 75% 100%, 22% 100%, 4% 92%); border-radius: 2px !important; }
    .tui-shape-pillar .tui-sk-slot { border-radius: 3px !important; border-top-width: 4px !important; border-bottom-width: 4px !important; }
    .tui-shape-plate .tui-sk-slot { border-radius: 4px !important; border-style: double !important; border-width: 3px !important; }
    .tui-shape-pill .tui-sk-slot { border-radius: 22px !important; }
    .tui-shape-glitch .tui-sk-slot { border-radius: 4px !important; box-shadow: -3px 0 0 rgba(239,68,68,0.65), 3px 0 0 rgba(6,182,212,0.65) !important; }

    .tui-sk-key {
      position: absolute; top: 4px; left: 6px; font-size: 0.72rem; font-weight: 900; color: var(--tui-s);
      background: rgba(0,0,0,0.7); padding: 0 5px; border-radius: 4px; border: 1px solid color-mix(in srgb, var(--tui-p) 60%, transparent);
    }
    .tui-sk-svg { width: 28px; height: 28px; margin-top: 10px; color: var(--tui-s); filter: drop-shadow(0 0 6px var(--tui-p)); }
    .tui-sk-name { font-size: 0.65rem; font-weight: 800; line-height: 1.12; color: #f4f4f5; text-align: center; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .tui-sk-cd { position: absolute; inset: 0; background: rgba(4, 4, 8, 0.82); display: flex; align-items: center; justify-content: center; font-size: 1.18rem; font-weight: 900; color: #fff; border-top: 2px solid var(--tui-p); }

    #hud.tui-awakened #pc-hud-bottom .meter-wrap,
    #hud.tui-awakened .tui-sk-slot.ready { box-shadow: 0 0 22px var(--tui-p), 0 0 8px var(--tui-s) !important; }
    .action-hints { border-color: color-mix(in srgb, var(--tui-p) 45%, transparent) !important; background: var(--tui-bg) !important; }
    #hud-m1-combo { color: var(--tui-s) !important; }

    #mob-meter-bar-wrap { background: var(--tui-bg) !important; border: 1.5px solid var(--tui-p) !important; box-shadow: 0 0 12px color-mix(in srgb, var(--tui-p) 35%, transparent); }
    #mob-joy-knob { background: var(--tui-p) !important; border-color: var(--tui-s) !important; box-shadow: 0 0 14px var(--tui-p); }
    .mob-btn { background: var(--tui-bg) !important; border: 2px solid color-mix(in srgb, var(--tui-p) 65%, rgba(255,255,255,0.25)) !important; box-shadow: 0 4px 12px rgba(0,0,0,0.65); }
    .mob-btn.m1 { border-color: var(--tui-s) !important; background: radial-gradient(circle, color-mix(in srgb, var(--tui-p) 48%, #000), rgba(8,8,14,0.92)) !important; box-shadow: 0 0 18px color-mix(in srgb, var(--tui-p) 55%, transparent); }
    .mob-btn.skill .tui-sk-svg { width: 20px; height: 20px; margin-top: 0; }
    .mob-btn.skill span { font-size: 0.56rem; line-height: 1; margin-top: 2px; max-width: 48px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  `;
  document.head.appendChild(style);

  // 4. ÁP DỤNG THEME CHO TỪNG Ô NHÂN VẬT & BẢNG CHI TIẾT Ở MENU
  function applyMenuCardsCustomUI() {
    Object.values(window.CHAR_REGISTRY || {}).forEach((c) => {
      const card = document.getElementById('card-' + c.id);
      if (!card) return;
      const th = getCharTheme(c);

      card.classList.add('tui-themed-card', 'tui-pat-' + th.cardPattern, 'tui-card-shape-' + th.shape);
      card.style.setProperty('--c-p', th.primary);
      card.style.setProperty('--c-s', th.secondary);
      card.style.setProperty('--c-bg', th.bg);

      if (!card.querySelector('.tui-card-wm')) {
        card.insertAdjacentHTML('beforeend', getSvg(th.cardIcon, 'tui-card-wm'));
      }
      if (!card.querySelector('.tui-card-tag')) {
        const tagEl = document.createElement('div');
        tagEl.className = 'tui-card-tag';
        tagEl.textContent = th.cardTag;
        card.appendChild(tagEl);
      }
    });
  }

  function applyDetailPanelTheme(cid) {
    const c = window.CHAR_REGISTRY?.[cid];
    const box = document.getElementById('char-detail-container');
    if (!c || !box) return;
    const th = getCharTheme(c);
    box.classList.add('tui-themed-detail');
    box.style.setProperty('--d-p', th.primary);
    box.style.setProperty('--d-s', th.secondary);

    // Gắn Icon SVG nhỏ ngay cạnh tên 4 Skill trong bảng chi tiết!
    const skillHeads = box.querySelectorAll('.mc-item:not(.passive):not(.m1) .mc-item-head > span:first-child');
    skillHeads.forEach((span, idx) => {
      if (!span.querySelector('.tui-detail-sk-svg')) {
        span.classList.add('tui-detail-sk-title');
        span.insertAdjacentHTML('afterbegin', getSvg(th.icons[idx], 'tui-detail-sk-svg'));
      }
    });
  }

  if (typeof initRosterUI === 'function') {
    const origInitRoster = initRosterUI;
    initRosterUI = function () {
      origInitRoster.call(this);
      applyMenuCardsCustomUI();
      if (typeof selectedChar !== 'undefined' && selectedChar) applyDetailPanelTheme(selectedChar);
    };
  }

  if (typeof renderCharacterDetails === 'function') {
    const origRenderDetail = renderCharacterDetails;
    renderCharacterDetails = function (cid) {
      origRenderDetail.call(this, cid);
      applyDetailPanelTheme(cid);
    };
  }

  // Nếu Menu đã dựng từ trước khi load file này -> áp dụng ngay!
  if (Object.keys(window.CHAR_REGISTRY || {}).length > 0) {
    applyMenuCardsCustomUI();
    if (typeof selectedChar !== 'undefined' && selectedChar) applyDetailPanelTheme(selectedChar);
  }

  // 5. CUSTOM HUD TRONG TRẬN (buildSkillHotbar & updateHUD)
  const origBuildHotbar = buildSkillHotbar;
  buildSkillHotbar = function () {
    origBuildHotbar.call(this);
    const p1 = gameState.p1;
    const p2 = gameState.p2;
    if (!p1) return;

    const theme = getCharTheme(p1.cfg);
    const theme2 = getCharTheme(p2?.cfg);
    const hud = document.getElementById('hud');

    hud.style.setProperty('--tui-p', theme.primary);
    hud.style.setProperty('--tui-s', theme.secondary);
    hud.style.setProperty('--tui-bg', theme.bg);
    hud.style.setProperty('--p2-p', theme2.primary);
    hud.style.setProperty('--p2-s', theme2.secondary);

    hud.className = hud.classList.contains('hidden') ? 'hidden' : '';
    hud.classList.add('tui-shape-' + (theme.shape || 'sharp'));

    const meterWrap = document.querySelector('#pc-hud-bottom .meter-wrap');
    if (meterWrap) {
      const mTitle = p1.cfg.meterTitle || 'PASSIVE METER';
      const segCount = theme.segments || 0;
      const ticksHtml = segCount > 1 ? `<div class="tui-meter-ticks">${'<span></span>'.repeat(segCount)}</div>` : '';
      meterWrap.innerHTML = `
        <div class="tui-meter-top">
          <span class="tui-passive-pill">${theme.badge || p1.cfg.name}</span>
          <span id="hud-meter-title">${mTitle}</span>
          <span id="hud-meter-val">0%</span>
        </div>
        <div class="meter-bg">
          <div class="meter-fill" id="hud-meter-bar"></div>
          ${ticksHtml}
        </div>
      `;
    }

    const icons = theme.icons || ['blade', 'beams', 'vortex', 'sun'];
    const bar = document.getElementById('hud-skills');
    if (bar) {
      bar.innerHTML = p1.cfg.skills.map((s, i) => `
        <div class="skill-slot tui-sk-slot ready" id="slot-skill-${i}">
          <span class="skill-key">${s.key}</span>
          ${getSvg(icons[i])}
          <span class="skill-name tui-sk-name" id="slot-name-${i}">${s.name}</span>
          <div class="skill-cd-overlay tui-sk-cd hidden" id="slot-cd-${i}">0</div>
        </div>
      `).join('');
    }

    p1.cfg.skills.forEach((s, i) => {
      const mobBtn = document.getElementById('mob-skill-' + i);
      if (mobBtn) {
        const shortName = s.name.split(' ')[0];
        mobBtn.innerHTML = `
          ${getSvg(icons[i])}
          <span>${shortName}</span>
          <div class="mob-cd hidden" id="mob-cd-${i}"></div>
        `;
      }
    });

    const m1Btn = document.querySelector('#mobile-controls .mob-btn.m1');
    if (m1Btn) {
      m1Btn.innerHTML = `${getSvg(icons[0]).replace('tui-sk-svg', 'tui-sk-svg" style="width:24px;height:24px;margin:0')}<span>M1</span>`;
    }
  };

  const origUpdateHUD = updateHUD;
  updateHUD = function () {
    origUpdateHUD.call(this);
    const hud = document.getElementById('hud');
    const p1 = gameState.p1;
    if (hud && p1) {
      hud.classList.toggle('tui-awakened', !!p1.phase2);
    }
  };
})();