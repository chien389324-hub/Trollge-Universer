/* ============================================================
   TROLLGE PVP — COMPACT & SLEEK CHARACTER MENU OVERHAUL
   Đặt cùng thư mục với index.html (hoặc Trollge.html) và thêm ở cuối:
   <script src="menu_compact.js"></script>
   ============================================================ */
(function () {
  if (typeof initRosterUI !== 'function' || typeof renderCharacterDetails !== 'function') {
    console.warn('[MenuCompact] Không tìm thấy hàm Menu của Trollge.html');
    return;
  }

  // 1. CSS LÀM GỌN & LÀM ĐẸP MENU THEO ĐÚNG TÔNG MÀU GAME
  const style = document.createElement('style');
  style.textContent = `
    .menu-container {
      width: min(1320px, 98vw) !important;
      grid-template-columns: 335px 1fr !important;
      gap: 14px !important;
    }
    .roster-panel {
      display: flex !important;
      flex-direction: column !important;
      gap: 10px !important;
      overflow: hidden !important;
      max-height: 92vh !important;
      padding: 14px 16px !important;
    }

    /* Thanh tiêu đề + ô tìm kiếm nhanh */
    .mc-roster-head {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      flex-shrink: 0;
    }
    .mc-search {
      width: 210px !important; padding: 5px 10px !important; font-size: 0.78rem !important;
      background: #09090f !important; border: 1px solid rgba(255,255,255,0.16) !important;
      border-radius: 7px !important; color: #f4f4f5 !important;
    }
    .mc-search:focus { border-color: #e11d48 !important; }

    /* Lưới chọn tướng siêu gọn (5-7 tướng / hàng) */
    .mc-grid {
      display: grid !important;
      grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)) !important;
      gap: 7px !important;
      max-height: 186px !important;
      overflow-y: auto !important;
      padding: 2px 4px 4px 2px !important;
      margin-bottom: 0 !important;
      flex-shrink: 0;
    }
    .mc-tile {
      position: relative;
      background: linear-gradient(180deg, rgba(255,255,255,0.035), rgba(0,0,0,0.45));
      border: 1.5px solid rgba(255,255,255,0.13);
      border-radius: 9px;
      padding: 6px 5px 5px;
      cursor: pointer;
      display: flex; flex-direction: column; align-items: center; text-align: center;
      transition: transform 0.13s ease, border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .mc-tile:hover {
      background: rgba(255,255,255,0.07);
      border-color: rgba(255,255,255,0.35);
      transform: translateY(-1px);
    }
    .mc-tile.selected {
      border-color: #e11d48;
      background: linear-gradient(180deg, rgba(225, 29, 72, 0.22), rgba(20, 8, 14, 0.85));
      box-shadow: 0 0 14px rgba(225, 29, 72, 0.35);
    }
    .mc-tile-top {
      width: 100%; display: flex; justify-content: space-between; align-items: center;
      font-size: 0.62rem; font-weight: 800; margin-bottom: 3px; padding: 0 2px;
    }
    .mc-tile-diff { color: #facc15; }
    .mc-tile-hp { color: #fda4af; }
    .mc-portrait {
      width: 44px; height: 44px; border-radius: 7px;
      background: #030305; border: 1px solid rgba(255,255,255,0.18);
      object-fit: contain; margin-bottom: 4px;
    }
    .mc-tile-name {
      font-size: 0.72rem; font-weight: 800; color: #f4f4f5;
      line-height: 1.15; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      width: 100%;
    }

    /* Bảng thông tin chi tiết gọn gàng (vẫn FULL Passives, M1, 4 Skills, Lore) */
    #char-detail-container.detail-box {
      flex: 1;
      overflow-y: auto;
      padding: 11px 13px !important;
      background: rgba(6, 6, 10, 0.72) !important;
      border-radius: 10px !important;
    }
    .mc-detail-top {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      border-bottom: 1px solid rgba(255,255,255,0.11);
      padding-bottom: 8px; margin-bottom: 9px; flex-wrap: wrap;
    }
    .mc-detail-id { display: flex; align-items: center; gap: 10px; }
    .mc-detail-avatar {
      width: 48px; height: 48px; border-radius: 9px;
      background: #000; border: 1.5px solid #e11d48; object-fit: contain;
    }
    .mc-detail-title { margin: 0; font-size: 1.12rem; font-weight: 900; letter-spacing: 0.4px; }
    .mc-detail-sub { font-size: 0.73rem; color: #facc15; font-weight: 600; margin-top: 1px; }
    .mc-role-chip {
      display: inline-block; background: rgba(225,29,72,0.18); color: #fda4af;
      border: 1px solid rgba(225,29,72,0.4); border-radius: 5px;
      padding: 1px 6px; font-size: 0.66rem; font-weight: 700; margin-left: 6px;
    }

    .mc-stats-row { display: flex; flex-wrap: wrap; gap: 5px; }
    .mc-stat {
      background: #12121b; border: 1px solid rgba(255,255,255,0.13);
      border-radius: 6px; padding: 3px 8px; font-size: 0.71rem; font-weight: 700; color: #e4e4e7;
    }
    .mc-stat b { color: #fff; }

    .mc-cols {
      display: grid; grid-template-columns: 1fr 1.15fr; gap: 10px; align-items: start;
    }
    .mc-col-title {
      font-size: 0.68rem; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase;
      color: #e11d48; margin: 0 0 6px;
    }
    .mc-col-title.blue { color: #38bdf8; }
    .mc-stack { display: flex; flex-direction: column; gap: 5px; }

    .mc-item {
      background: rgba(255,255,255,0.025);
      border-left: 3px solid #e11d48;
      border-radius: 0 6px 6px 0;
      padding: 5px 8px;
    }
    .mc-item.passive { border-left-color: #38bdf8; }
    .mc-item.m1 { border-left-color: #facc15; }
    .mc-item-head {
      display: flex; justify-content: space-between; align-items: center; gap: 6px;
      font-size: 0.77rem; font-weight: 800; color: #f4f4f5;
    }
    .mc-badge-p { font-size: 0.62rem; color: #38bdf8; font-weight: 800; }
    .mc-badge-m1 { font-size: 0.62rem; color: #facc15; font-weight: 800; }
    .mc-badge-cd {
      font-size: 0.66rem; color: #fda4af; background: rgba(225,29,72,0.16);
      padding: 1px 6px; border-radius: 4px; font-weight: 800;
    }
    .mc-item-desc {
      font-size: 0.71rem; color: #a1a1aa; line-height: 1.35; margin-top: 2px;
    }
    .mc-lore {
      margin-top: 8px; padding: 6px 9px; border-radius: 7px;
      background: rgba(225, 29, 72, 0.07); border: 1px solid rgba(225, 29, 72, 0.24);
      font-size: 0.71rem; color: #d4d4d8; line-height: 1.4; font-style: italic;
    }

    /* Thanh cuộn tối gọn gàng */
    .mc-grid::-webkit-scrollbar,
    #char-detail-container::-webkit-scrollbar { width: 6px; height: 6px; }
    .mc-grid::-webkit-scrollbar-track,
    #char-detail-container::-webkit-scrollbar-track { background: rgba(0,0,0,0.3); border-radius: 6px; }
    .mc-grid::-webkit-scrollbar-thumb,
    #char-detail-container::-webkit-scrollbar-thumb { background: rgba(225,29,72,0.45); border-radius: 6px; }

    @media (max-width: 920px) {
      .menu-container { grid-template-columns: 1fr !important; max-height: 96vh !important; overflow-y: auto !important; }
      .roster-panel { max-height: none !important; overflow: visible !important; }
      .mc-grid { grid-template-columns: repeat(auto-fill, minmax(86px, 1fr)) !important; max-height: 165px !important; }
      .mc-cols { grid-template-columns: 1fr !important; }
      .mc-search { width: 145px !important; }
    }
  `;
  document.head.appendChild(style);

  // 2. GẮN THANH TIÊU ĐỀ GỌN + TÌM KIẾM VÀO ROSTER PANEL
  let searchFilter = '';
  const rosterPanel = document.querySelector('.roster-panel');
  const gridEl = document.getElementById('char-grid');
  if (rosterPanel && gridEl) {
    gridEl.classList.add('mc-grid');
    const oldLabel = rosterPanel.querySelector('.section-label');
    const headBar = document.createElement('div');
    headBar.className = 'mc-roster-head';
    headBar.innerHTML = `
      <div class="section-label" style="margin:0;">Danh Sách Trollge (<span id="roster-count">0</span>)</div>
      <input type="text" id="mc-search-input" class="mc-search" placeholder="🔍 Tìm Trollge..." />
    `;
    if (oldLabel) oldLabel.replaceWith(headBar);
    else rosterPanel.prepend(headBar);

    document.getElementById('mc-search-input').addEventListener('input', (e) => {
      searchFilter = e.target.value.trim().toLowerCase();
      filterTiles();
    });
  }

  function countStars(diffStr) {
    const m = (diffStr || '').match(/★/g);
    return m ? m.length : 3;
  }

  function filterTiles() {
    Object.values(window.CHAR_REGISTRY || {}).forEach((c) => {
      const card = document.getElementById('card-' + c.id);
      if (!card) return;
      const match = !searchFilter ||
        c.name.toLowerCase().includes(searchFilter) ||
        (c.role || '').toLowerCase().includes(searchFilter);
      card.style.display = match ? 'flex' : 'none';
    });
  }

  // 3. GHI ĐÈ initRosterUI, selectCharacter, renderCharacterDetails ĐỂ HIỂN THỊ GỌN & ĐẦY ĐỦ
  initRosterUI = function () {
    const list = Object.values(window.CHAR_REGISTRY || {});
    const countEl = document.getElementById('roster-count');
    if (countEl) countEl.textContent = list.length;

    const grid = document.getElementById('char-grid');
    const botSelect = document.getElementById('bot-char-select');
    const detail = document.getElementById('char-detail-container');

    if (list.length === 0) {
      grid.innerHTML = '';
      botSelect.innerHTML = '<option value="">-- Chưa có nhân vật --</option>';
      detail.innerHTML = '<div class="empty-roster">Chưa nạp file nhân vật (.js) nào!</div>';
      selectedChar = null;
      updateStartButton();
      return;
    }

    botSelect.innerHTML = list.map(c => `<option value="${c.id}">${c.name} (${c.role})</option>`).join('');

    grid.innerHTML = list.map((c) => {
      const imgUrl = c.createFaceCanvas ? c.createFaceCanvas().toDataURL() : '';
      const stars = countStars(c.difficulty);
      return `
        <div class="mc-tile" id="card-${c.id}" onclick="selectCharacter('${c.id}')" title="${c.name} — ${c.role}">
          <div class="mc-tile-top">
            <span class="mc-tile-diff">★${stars}</span>
            <span class="mc-tile-hp">${c.maxHp}</span>
          </div>
          <img class="mc-portrait" src="${imgUrl}" alt="${c.name}" />
          <div class="mc-tile-name">${c.name}</div>
        </div>
      `;
    }).join('');

    if (!selectedChar || !window.CHAR_REGISTRY[selectedChar]) {
      selectedChar = list[0].id;
    }
    if (list.length > 1) {
      const alt = list.find(c => c.id !== selectedChar) || list[0];
      botSelect.value = alt.id;
    }
    filterTiles();
    selectCharacter(selectedChar);
    updateStartButton();
  };

  selectCharacter = function (cid) {
    if (!window.CHAR_REGISTRY[cid]) return;
    selectedChar = cid;
    Object.keys(window.CHAR_REGISTRY).forEach((id) => {
      document.getElementById('card-' + id)?.classList.toggle('selected', id === cid);
    });
    renderCharacterDetails(cid);
    if (typeof conn !== 'undefined' && conn && conn.open) {
      conn.send({ type: 'LOBBY_PICK', charId: cid });
    }
  };

  renderCharacterDetails = function (cid) {
    const c = window.CHAR_REGISTRY[cid];
    if (!c) return;
    const box = document.getElementById('char-detail-container');
    const cardImg = document.querySelector('#card-' + cid + ' img')?.src ||
      (c.createFaceCanvas ? c.createFaceCanvas().toDataURL() : '');
    const m1Total = (c.m1Damages || []).reduce((a, b) => a + b, 0);

    box.innerHTML = `
      <div class="mc-detail-top">
        <div class="mc-detail-id">
          <img class="mc-detail-avatar" src="${cardImg}" alt="${c.name}" />
          <div>
            <h2 class="mc-detail-title">${c.name}<span class="mc-role-chip">${c.role}</span></h2>
            <div class="mc-detail-sub">${c.difficulty || ''}</div>
          </div>
        </div>
        <div class="mc-stats-row">
          <span class="mc-stat">HP: <b>${c.maxHp}</b></span>
          <span class="mc-stat">Tốc: <b>${c.speed}</b></span>
          <span class="mc-stat">Tầm M1: <b>${c.m1Range}m</b></span>
          <span class="mc-stat">Tổng M1: <b>${m1Total}</b></span>
        </div>
      </div>

      <div class="mc-cols">
        <div>
          <div class="mc-col-title blue">Passives (${c.passives.length}) & Chuỗi M1 (4 Hit)</div>
          <div class="mc-stack">
            ${c.passives.map(p => `
              <div class="mc-item passive">
                <div class="mc-item-head"><span>${p.name}</span><span class="mc-badge-p">PASSIVE</span></div>
                <div class="mc-item-desc">${p.desc}</div>
              </div>
            `).join('')}
            <div class="mc-item m1">
              <div class="mc-item-head"><span>Chuỗi M1 (4 Hit)</span><span class="mc-badge-m1">LMB / J</span></div>
              <div class="mc-item-desc">${c.m1Desc}</div>
            </div>
          </div>
        </div>

        <div>
          <div class="mc-col-title">Bộ 4 Kỹ Năng Chiến Đấu</div>
          <div class="mc-stack">
            ${c.skills.map(s => `
              <div class="mc-item">
                <div class="mc-item-head">
                  <span>[${s.key}] ${s.name}</span>
                  <span class="mc-badge-cd">CD: ${s.cd}s</span>
                </div>
                <div class="mc-item-desc">${s.desc}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="mc-lore"><b>Lore TUI:</b> ${c.lore}</div>
    `;
  };

  // Nếu Menu đã render sẵn trước khi file này load thì tự cập nhật lại ngay
  if (Object.keys(window.CHAR_REGISTRY || {}).length > 0) {
    initRosterUI();
  }
})();