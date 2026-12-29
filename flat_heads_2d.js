/* ============================================================
   TROLLGE PVP — 2D FLAT HEADS & NO-3D-NECK CONVERTER (ALL CHARACTERS)
   Biến đầu khối hộp 3D của tất cả Trollge thành Mặt Phẳng 2D dẹp lép,
   cắt bỏ 4 góc vuông thừa VÀ xóa luôn phần cổ trụ 3D dưới đầu!
   Đặt ở CUỐI CÙNG trong index.html (sau tất cả các file .js khác):
   <script src="flat_heads_2d.js"></script>
   ============================================================ */
(function () {
  // 1. CHẶN TẠO KHỐI CỔ TRỤ 3D NGAY TỪ HÀM DỰNG R6 GỐC
  function wrapBaseRigFn(fn) {
    return function (opts = {}) {
      const cleanOpts = Object.assign({}, opts, { hasNeck: false });
      return fn.call(this, cleanOpts);
    };
  }
  if (typeof createR6BaseRig === 'function') {
    createR6BaseRig = wrapBaseRigFn(createR6BaseRig);
  }
  if (window.TUI_API && typeof window.TUI_API.createR6BaseRig === 'function') {
    window.TUI_API.createR6BaseRig = wrapBaseRigFn(window.TUI_API.createR6BaseRig);
  }

  // 2. CẮT BỎ 4 GÓC VUÔNG BÊN NGOÀI ĐƯỜNG NÉT KHUÔN MẶT TROLLGE TRÊN CANVAS
  function cutoutTrollfaceTexture(tex) {
    if (!tex || !tex.image || tex.image._tuiFlatCutout) return;
    const canvas = tex.image;
    if (typeof canvas.getContext !== 'function') return;

    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas._tuiFlatCutout = true;
    ctx.save();
    ctx.globalCompositeOperation = 'destination-in';
    ctx.fillStyle = '#ffffff';

    ctx.beginPath();
    ctx.moveTo(w * 0.24, h * 0.06);
    ctx.quadraticCurveTo(w * 0.50, h * 0.02, w * 0.77, h * 0.06);
    ctx.quadraticCurveTo(w * 0.89, h * 0.20, w * 0.88, h * 0.32);
    ctx.quadraticCurveTo(w * 0.96, h * 0.43, w * 0.90, h * 0.58);
    ctx.quadraticCurveTo(w * 0.78, h * 0.82, w * 0.52, h * 0.95);
    ctx.quadraticCurveTo(w * 0.24, h * 0.86, w * 0.11, h * 0.58);
    ctx.quadraticCurveTo(w * 0.04, h * 0.41, w * 0.12, h * 0.28);
    ctx.quadraticCurveTo(w * 0.12, h * 0.16, w * 0.24, h * 0.06);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    tex.needsUpdate = true;
  }

  // 3. ÉP DẸP ĐẦU 3D THÀNH MẶT PHẲNG 2D & XÓA MỌI CỔ TRỤ 3D CÒN SÓT DƯỚI ĐẦU
  function flattenRigHeads(rig, charId, api) {
    if (!rig || !rig.headPivot || charId === 'themaw') return;
    const THREE = api.THREE;
    const hiddenSideMat = new THREE.MeshBasicMaterial({ visible: false });

    rig.headPivot.traverse((obj) => {
      if (!obj.isMesh) return;

      // Xóa cổ trụ 3D nằm ngay dưới đầu (position.y < 0), giữ nguyên tua râu ở đỉnh đầu (position.y > 0)
      if (obj.geometry && obj.geometry.type === 'CylinderGeometry' && obj.position.y < 0) {
        obj.visible = false;
        return;
      }

      if (Array.isArray(obj.material) && obj.material.length === 6) {
        obj.scale.z = 0.035;
        obj.castShadow = false;

        const faceMat = obj.material[4];
        if (faceMat) {
          faceMat.transparent = true;
          faceMat.alphaTest = 0.12;
          faceMat.side = THREE.DoubleSide;
          cutoutTrollfaceTexture(faceMat.map);
        }
        obj.material[0] = hiddenSideMat;
        obj.material[1] = hiddenSideMat;
        obj.material[2] = hiddenSideMat;
        obj.material[3] = hiddenSideMat;
        obj.material[5] = hiddenSideMat;
        obj.material.needsUpdate = true;
      } else if (obj.geometry && obj.geometry.type === 'SphereGeometry') {
        obj.scale.z = 0.06;
        obj.position.z = 0.03;
      }
    });
  }

  function refreshFaceCutouts(rig) {
    if (!rig || !rig.headPivot) return;
    rig.headPivot.traverse((obj) => {
      if (obj.isMesh && Array.isArray(obj.material) && obj.material[4]?.map) {
        cutoutTrollfaceTexture(obj.material[4].map);
      }
    });
  }

  function patchCharacter(cfg) {
    if (!cfg || cfg._flatHeadPatched) return;
    cfg._flatHeadPatched = true;

    if (cfg.buildRig) {
      const origBuild = cfg.buildRig;
      cfg.buildRig = function (api) {
        const rig = origBuild.call(this, api);
        flattenRigHeads(rig, cfg.id, api);
        return rig;
      };
    }

    if (cfg.onUpdate) {
      const origUpdate = cfg.onUpdate;
      cfg.onUpdate = function (f, other, dt, timeNow, api) {
        origUpdate.call(this, f, other, dt, timeNow, api);
        if (f && f.rig && cfg.id !== 'themaw') {
          refreshFaceCutouts(f.rig);
        }
      };
    }
  }

  Object.values(window.CHAR_REGISTRY || {}).forEach(patchCharacter);

  if (typeof window.registerCharacter === 'function') {
    const origReg = window.registerCharacter;
    window.registerCharacter = function (charObj) {
      origReg(charObj);
      patchCharacter(charObj);
    };
  }
})();