/* =========================================================================
   FAZ 2 + GARDIROP — 3D KARAKTER, Qİ AURASI & KIYAFET VİTRİNİ (THREE.JS)
   Saç, Göz, Alın Mührü, Cüppe/Zırh, Pelerin, Taç, Kanat/Hale & Silah Desteği
   ========================================================================= */

const Showcase3DEngine = (() => {
  let container = null;
  let renderer = null;
  let scene = null;
  let camera = null;
  let rafId = null;
  let isFallback2D = false;
  let fallbackCanvas = null;
  let fallbackCtx = null;

  let rootGroup = null;
  let robeMesh = null;
  let sashMesh = null;
  let cloakMesh = null;
  let hairCapMesh = null;
  let hairBackMesh = null;
  let eyeLMesh = null;
  let eyeRMesh = null;
  let crownMesh = null;
  let ringMesh = null;
  let haloMesh = null;
  let wingsGroup = null;
  let swordGroup = null;
  let particlePoints = null;
  let slashWaveMesh = null;

  let rotY = 0.35;
  let autoSpin = true;
  let dragging = false;
  let lastX = 0;
  let pulseEnergy = 0;
  let time = 0;

  function getVisualState() {
    let robeHex = '#263042';
    let accentHex = '#f59e0b';
    let sashHex = '#92400e';
    let cloakHex = '#1e293b';
    let hasCloak = true;
    let hairHex = '#161925';
    let eyeHex = '#f59e0b';
    let crownHex = '#2dd4bf';
    let backType = 'qi_mist';
    let backHex = '#2dd4bf';
    let weaponShape = 'sword';
    let weaponHex = '#2dd4bf';
    let auraHex = '#2dd4bf';
    let slashHex = '#fde047';
    let robeName = 'Gezgin Cüppesi';
    let weaponName = 'Yeşim Ruh Kılıcı';
    let realmIdx = 0;
    let realmName = 'Ölümlü';
    let charName = 'Gelişimci';

    try {
      if (typeof G !== 'undefined' && G) {
        realmIdx = G.realmIdx || 0;
        charName = G.name || 'Gelişimci';
        if (typeof getRealmObj === 'function') {
          const r = getRealmObj(realmIdx);
          if (r) realmName = r.name;
        }
        if (typeof getActiveCosmeticColors === 'function') {
          const c = getActiveCosmeticColors();
          if (c.aura) auraHex = c.aura.color || auraHex;
          if (c.slash) slashHex = c.slash.color || slashHex;
        }
      }
      if (typeof WardrobeEngine !== 'undefined' && WardrobeEngine.getResolved) {
        const w = WardrobeEngine.getResolved();
        robeHex = w.outfit.primary;
        accentHex = w.outfit.accent;
        sashHex = w.outfit.sash;
        robeName = w.outfit.name;
        hasCloak = w.cloak.id !== 'none';
        cloakHex = hasCloak ? w.cloak.hex : '#1e293b';
        hairHex = w.hairColor.hex;
        eyeHex = w.eyeColor.hex;
        crownHex = w.headpiece.hex;
        backType = w.backEffect.id;
        backHex = w.backEffect.hex === 'transparent' ? auraHex : w.backEffect.hex;
        weaponShape = w.weapon.shape;
        weaponHex = w.weapon.hex;
        weaponName = w.weapon.name;
      }
    } catch (_) {}

    const swordCount = Math.max(1, Math.min(7, 1 + Math.floor(realmIdx / 3)));
    return {
      robeHex, accentHex, sashHex, cloakHex, hasCloak, hairHex, eyeHex, crownHex,
      backType, backHex, weaponShape, weaponHex, auraHex, slashHex,
      robeName, weaponName, realmIdx, realmName, charName, swordCount
    };
  }

  function buildThreeScene() {
    const w = container.clientWidth || 420;
    const h = container.clientHeight || 290;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(0, 1.85, 5.4);
    camera.lookAt(0, 1.05, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.8));
    const keyLight = new THREE.PointLight(0xfde68a, 1.7, 16);
    keyLight.position.set(3, 4.5, 4);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x2dd4bf, 1.9, 14);
    rimLight.position.set(-3, 2.5, -2.5);
    rimLight.name = 'rimLight';
    scene.add(rimLight);

    rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Floating Jade Altar
    const altar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 1.15, 0.28, 8),
      new THREE.MeshStandardMaterial({ color: 0x162230, metalness: 0.45, roughness: 0.4 })
    );
    altar.position.y = -0.14;
    rootGroup.add(altar);

    // Dao Ring
    ringMesh = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.035, 12, 48),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.85 })
    );
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = 0.04;
    rootGroup.add(ringMesh);

    // Robe / Armor Body
    robeMesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.62, 1.75, 14),
      new THREE.MeshStandardMaterial({ color: 0x263042, emissive: 0x111827, emissiveIntensity: 0.25, roughness: 0.45, metalness: 0.35 })
    );
    robeMesh.position.y = 0.9;
    rootGroup.add(robeMesh);

    // Waist Sash
    sashMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.38, 0.06, 8, 24),
      new THREE.MeshStandardMaterial({ color: 0x92400e, metalness: 0.4, roughness: 0.4 })
    );
    sashMesh.rotation.x = Math.PI / 2;
    sashMesh.position.y = 1.05;
    rootGroup.add(sashMesh);

    // Flowing Cloak (Back half-cylinder)
    cloakMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.68, 1.5, 12, 1, true, Math.PI * 0.55, Math.PI * 0.9),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, side: THREE.DoubleSide, transparent: true, opacity: 0.9, roughness: 0.5 })
    );
    cloakMesh.position.set(0, 0.96, -0.08);
    rootGroup.add(cloakMesh);

    // Head
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0xf1d5b9, roughness: 0.6 })
    );
    head.position.y = 1.98;
    rootGroup.add(head);

    // 3D Hair Cap + Flowing Back Hair
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x161925, roughness: 0.5 });
    hairCapMesh = new THREE.Mesh(new THREE.SphereGeometry(0.255, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
    hairCapMesh.position.y = 2.0;
    rootGroup.add(hairCapMesh);

    hairBackMesh = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.95, 10), hairMat);
    hairBackMesh.position.set(0, 1.56, -0.2);
    hairBackMesh.rotation.x = 0.14;
    rootGroup.add(hairBackMesh);

    // Glowing Eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    eyeLMesh = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), eyeMat);
    eyeLMesh.position.set(-0.085, 2.0, 0.215);
    eyeRMesh = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), eyeMat);
    eyeRMesh.position.set(0.085, 2.0, 0.215);
    rootGroup.add(eyeLMesh, eyeRMesh);

    // Crown / Headpiece
    crownMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.14, 0.032, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0x2dd4bf, metalness: 0.8, roughness: 0.2 })
    );
    crownMesh.rotation.x = Math.PI / 2;
    crownMesh.position.y = 2.26;
    rootGroup.add(crownMesh);

    // Back Immortal Halo
    haloMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.028, 10, 40),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.75 })
    );
    haloMesh.position.set(0, 1.65, -0.35);
    rootGroup.add(haloMesh);

    // 3D Wings Group (Phoenix / Shadow Wings)
    wingsGroup = new THREE.Group();
    wingsGroup.position.set(0, 1.45, -0.28);
    const wingMat = new THREE.MeshBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.65, side: THREE.DoubleSide });
    const wGeo = new THREE.ConeGeometry(0.45, 1.35, 4);
    const leftW = new THREE.Mesh(wGeo, wingMat);
    leftW.position.set(-0.68, 0.15, 0);
    leftW.rotation.z = 0.85;
    const rightW = new THREE.Mesh(wGeo, wingMat);
    rightW.position.set(0.68, 0.15, 0);
    rightW.rotation.z = -0.85;
    wingsGroup.add(leftW, rightW);
    rootGroup.add(wingsGroup);

    // Orbiting Weapons Group
    swordGroup = new THREE.Group();
    swordGroup.position.y = 1.25;
    rootGroup.add(swordGroup);

    // Qi Particles
    const count = 160;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = 0.65 + Math.random() * 1.45;
      pos[i * 3] = Math.cos(ang) * rad;
      pos[i * 3 + 1] = Math.random() * 2.5;
      pos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    particlePoints = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0x2dd4bf, size: 0.075, transparent: true, opacity: 0.85 })
    );
    rootGroup.add(particlePoints);

    // Shockwave Ring
    slashWaveMesh = new THREE.Mesh(
      new THREE.TorusGeometry(1.1, 0.06, 10, 40),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0 })
    );
    slashWaveMesh.rotation.x = Math.PI / 2;
    slashWaveMesh.position.y = 1.1;
    rootGroup.add(slashWaveMesh);

    syncVisuals();
  }

  function rebuildWeapons(count, shape, hex) {
    if (!swordGroup || typeof THREE === 'undefined') return;
    while (swordGroup.children.length > 0) swordGroup.remove(swordGroup.children[0]);
    const bladeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex) });
    const hiltMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.8, roughness: 0.2 });

    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2;
      const wp = new THREE.Group();
      if (shape === 'spear') {
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.25, 6), hiltMat);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.28, 4), bladeMat);
        tip.position.y = 0.72;
        wp.add(shaft, tip);
      } else if (shape === 'fan') {
        const fan = new THREE.Mesh(new THREE.CircleGeometry(0.34, 12, 0, Math.PI * 0.75), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex), side: THREE.DoubleSide }));
        wp.add(fan);
      } else {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.88, 0.02), bladeMat);
        const guard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.045, 0.05), hiltMat);
        guard.position.y = -0.34;
        wp.add(blade, guard);
      }
      wp.position.set(Math.cos(ang) * 1.38, Math.sin(i * 1.7) * 0.25, Math.sin(ang) * 1.38);
      wp.rotation.z = 0.16;
      swordGroup.add(wp);
    }
  }

  function syncVisuals() {
    const st = getVisualState();
    const infoEl = document.getElementById('showcase3d-meta');
    if (infoEl) {
      infoEl.textContent = `${st.charName} · ${st.realmName} · ${st.robeName} · ${st.weaponName} (×${st.swordCount})`;
    }
    if (isFallback2D || typeof THREE === 'undefined' || !scene) return;

    if (robeMesh) {
      robeMesh.material.color.set(st.robeHex);
      robeMesh.material.emissive.set(st.accentHex);
      robeMesh.material.emissiveIntensity = 0.18;
    }
    if (sashMesh) sashMesh.material.color.set(st.sashHex);
    if (cloakMesh) {
      cloakMesh.visible = st.hasCloak;
      cloakMesh.material.color.set(st.cloakHex);
    }
    if (hairCapMesh) hairCapMesh.material.color.set(st.hairHex);
    if (eyeLMesh) eyeLMesh.material.color.set(st.eyeHex);
    if (crownMesh) crownMesh.material.color.set(st.crownHex);
    if (ringMesh) ringMesh.material.color.set(st.auraHex);
    if (particlePoints) particlePoints.material.color.set(st.auraHex);
    if (slashWaveMesh) slashWaveMesh.material.color.set(st.slashHex);

    if (haloMesh) {
      haloMesh.visible = st.backType === 'dao_halo' || st.backType === 'star_ring';
      haloMesh.material.color.set(st.backHex);
    }
    if (wingsGroup) {
      const showWings = st.backType === 'phoenix_wings' || st.backType === 'shadow_wings';
      wingsGroup.visible = showWings;
      wingsGroup.children.forEach(m => m.material.color.set(st.backHex));
    }

    const rim = scene.getObjectByName('rimLight');
    if (rim) rim.color.set(st.auraHex);

    rebuildWeapons(st.swordCount, st.weaponShape, st.weaponHex);
  }

  function drawFallback2D() {
    if (!fallbackCanvas || !fallbackCtx) return;
    if (typeof WardrobeEngine !== 'undefined' && WardrobeEngine.renderSvgPortrait) {
      // Static fallback message if WebGL unavailable
      const ctx = fallbackCtx;
      ctx.clearRect(0, 0, fallbackCanvas.width, fallbackCanvas.height);
      ctx.fillStyle = '#090d18';
      ctx.fillRect(0, 0, fallbackCanvas.width, fallbackCanvas.height);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Çevrimdışı modda Gardırop SVG önizlemesi aktiftir.', fallbackCanvas.width / 2, fallbackCanvas.height / 2);
    }
  }

  function animate() {
    rafId = requestAnimationFrame(animate);
    const modal = document.getElementById('modal-showcase-3d');
    if (modal && modal.classList.contains('hidden')) return;

    time += 0.02;
    if (autoSpin && !dragging) rotY += 0.01;

    if (isFallback2D) { drawFallback2D(); return; }

    if (renderer && scene && camera && rootGroup) {
      rootGroup.rotation.y = rotY;
      if (ringMesh) ringMesh.rotation.z = time * 0.8;
      if (haloMesh && haloMesh.visible) haloMesh.rotation.z = -time * 0.6;
      if (wingsGroup && wingsGroup.visible) {
        wingsGroup.children[0].rotation.y = Math.sin(time * 2.5) * 0.22;
        wingsGroup.children[1].rotation.y = -Math.sin(time * 2.5) * 0.22;
      }
      if (swordGroup) {
        swordGroup.rotation.y = time * 1.3;
        swordGroup.position.y = 1.25 + Math.sin(time * 2.2) * 0.09;
      }
      if (particlePoints) {
        particlePoints.rotation.y = -time * 0.45;
        const posAttr = particlePoints.geometry.attributes.position;
        for (let i = 0; i < posAttr.count; i++) {
          let py = posAttr.getY(i) + 0.015;
          if (py > 2.6) py = 0.05;
          posAttr.setY(i, py);
        }
        posAttr.needsUpdate = true;
      }
      if (slashWaveMesh && pulseEnergy > 0) {
        pulseEnergy = Math.max(0, pulseEnergy - 0.028);
        const s = 1 + (1 - pulseEnergy) * 2.1;
        slashWaveMesh.scale.set(s, s, s);
        slashWaveMesh.material.opacity = pulseEnergy * 0.9;
      }
      renderer.render(scene, camera);
    }
  }

  function triggerPulse() {
    pulseEnergy = 1.0;
    if (typeof SoundFX !== 'undefined' && SoundFX.breakthrough) SoundFX.breakthrough();
    if (navigator.vibrate) navigator.vibrate([30, 40, 60]);
  }

  function open() {
    const modal = document.getElementById('modal-showcase-3d');
    if (!modal) return;
    modal.classList.remove('hidden');
    container = document.getElementById('showcase3d-canvas-host');
    if (!container) return;

    if (!renderer && !isFallback2D) {
      if (typeof THREE !== 'undefined') {
        try { buildThreeScene(); } catch (_) { isFallback2D = true; }
      } else {
        isFallback2D = true;
      }
      if (isFallback2D) {
        container.innerHTML = '';
        fallbackCanvas = document.createElement('canvas');
        fallbackCanvas.width = 480;
        fallbackCanvas.height = 300;
        fallbackCanvas.className = 'w-full h-full block';
        container.appendChild(fallbackCanvas);
        fallbackCtx = fallbackCanvas.getContext('2d');
      }
    } else if (renderer) {
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 290;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    syncVisuals();
    if (!rafId) animate();
  }

  function init() {
    document.getElementById('btn-open-3d-showcase')?.addEventListener('click', open);
    document.getElementById('btn-cosmetic-open-3d')?.addEventListener('click', () => {
      document.getElementById('modal-cosmetics')?.classList.add('hidden');
      open();
    });
    document.getElementById('btn-close-showcase-3d')?.addEventListener('click', () => {
      document.getElementById('modal-showcase-3d')?.classList.add('hidden');
    });
    document.getElementById('btn-showcase3d-pulse')?.addEventListener('click', triggerPulse);
    document.getElementById('btn-showcase3d-spin')?.addEventListener('click', (e) => {
      autoSpin = !autoSpin;
      e.currentTarget.textContent = autoSpin ? 'Dönüş: Açık' : 'Dönüş: Durduruldu';
    });

    const host = document.getElementById('showcase3d-canvas-host');
    if (host) {
      host.addEventListener('mousedown', e => { dragging = true; lastX = e.clientX; });
      window.addEventListener('mousemove', e => {
        if (!dragging) return;
        rotY += (e.clientX - lastX) * 0.012;
        lastX = e.clientX;
      });
      window.addEventListener('mouseup', () => { dragging = false; });
      host.addEventListener('touchstart', e => {
        if (e.touches.length === 1) { dragging = true; lastX = e.touches[0].clientX; }
      }, { passive: true });
      host.addEventListener('touchmove', e => {
        if (dragging && e.touches.length === 1) {
          rotY += (e.touches[0].clientX - lastX) * 0.014;
          lastX = e.touches[0].clientX;
        }
      }, { passive: true });
      host.addEventListener('touchend', () => { dragging = false; });
    }
  }

  return { init, open, syncVisuals, triggerPulse };
})();

window.addEventListener('DOMContentLoaded', () => {
  Showcase3DEngine.init();
});
