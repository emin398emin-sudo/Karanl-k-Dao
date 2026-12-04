/* =========================================================================
   FAZ 2 — 3D KARAKTER, Qİ AURASI & KOZMETİK VİTRİNİ (THREE.JS + FALLBACK)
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
  let cloakMesh = null;
  let ringMesh = null;
  let haloMesh = null;
  let swordGroup = null;
  let particlePoints = null;
  let slashWaveMesh = null;

  let rotY = 0.4;
  let autoSpin = true;
  let dragging = false;
  let lastX = 0;
  let pulseEnergy = 0;
  let time = 0;

  function getVisualState() {
    let robeHex = '#f59e0b';
    let auraHex = '#2dd4bf';
    let slashHex = '#fde047';
    let robeName = 'Sade Gezgin Cüppesi';
    let auraName = 'Saf Yeşim Aurası';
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
          if (c.robe) { robeHex = c.robe.border || robeHex; robeName = c.robe.name; }
          if (c.aura) { auraHex = c.aura.color || auraHex; auraName = c.aura.name; }
          if (c.slash) { slashHex = c.slash.color || slashHex; }
        }
      }
    } catch (_) {}

    const swordCount = Math.max(1, Math.min(7, 1 + Math.floor(realmIdx / 3)));
    return { robeHex, auraHex, slashHex, robeName, auraName, realmIdx, realmName, charName, swordCount };
  }

  function buildThreeScene() {
    const w = container.clientWidth || 420;
    const h = container.clientHeight || 280;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(0, 1.85, 5.4);
    camera.lookAt(0, 1.0, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const amb = new THREE.AmbientLight(0xdbeafe, 0.75);
    scene.add(amb);
    const keyLight = new THREE.PointLight(0xfde68a, 1.6, 15);
    keyLight.position.set(3, 4.5, 4);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x2dd4bf, 1.8, 12);
    rimLight.position.set(-3, 2.5, -2.5);
    rimLight.name = 'rimLight';
    scene.add(rimLight);

    rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Floating Jade Altar Base
    const altarGeo = new THREE.CylinderGeometry(1.55, 1.15, 0.28, 8);
    const altarMat = new THREE.MeshStandardMaterial({ color: 0x162230, metalness: 0.45, roughness: 0.4 });
    const altar = new THREE.Mesh(altarGeo, altarMat);
    altar.position.y = -0.14;
    rootGroup.add(altar);

    // Rotating Dao Formation Ring
    const ringGeo = new THREE.TorusGeometry(1.78, 0.035, 12, 48);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.85 });
    ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = 0.04;
    rootGroup.add(ringMesh);

    // Stylized Xianxia Cultivator Figure (Robe, Cloak, Head, Crown)
    const robeGeo = new THREE.ConeGeometry(0.62, 1.75, 12);
    const robeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: 0x332200, emissiveIntensity: 0.35, roughness: 0.45, metalness: 0.35 });
    robeMesh = new THREE.Mesh(robeGeo, robeMat);
    robeMesh.position.y = 0.9;
    rootGroup.add(robeMesh);

    const cloakGeo = new THREE.CylinderGeometry(0.24, 0.56, 1.1, 10, 1, true);
    const cloakMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, side: THREE.DoubleSide, transparent: true, opacity: 0.72, metalness: 0.5, roughness: 0.3 });
    cloakMesh = new THREE.Mesh(cloakGeo, cloakMat);
    cloakMesh.position.y = 1.05;
    rootGroup.add(cloakMesh);

    const headGeo = new THREE.SphereGeometry(0.24, 16, 16);
    const headMat = new THREE.MeshStandardMaterial({ color: 0xf1d5b9, roughness: 0.6 });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 1.98;
    rootGroup.add(head);

    const crownGeo = new THREE.TorusGeometry(0.14, 0.03, 8, 16);
    const crownMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.8, roughness: 0.2 });
    const crown = new THREE.Mesh(crownGeo, crownMat);
    crown.rotation.x = Math.PI / 2;
    crown.position.y = 2.24;
    rootGroup.add(crown);

    // Back Immortal Halo
    const haloGeo = new THREE.TorusGeometry(0.75, 0.025, 10, 40);
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.65 });
    haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.set(0, 1.65, -0.35);
    rootGroup.add(haloMesh);

    // Orbiting Flying Spirit Swords
    swordGroup = new THREE.Group();
    swordGroup.position.y = 1.25;
    rootGroup.add(swordGroup);

    // Swirling 3D Qi Particles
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
    const pMat = new THREE.PointsMaterial({ color: 0x2dd4bf, size: 0.075, transparent: true, opacity: 0.85 });
    particlePoints = new THREE.Points(pGeo, pMat);
    rootGroup.add(particlePoints);

    // Breakthrough / Slash Shockwave Ring
    const swGeo = new THREE.TorusGeometry(1.1, 0.06, 10, 40);
    const swMat = new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0 });
    slashWaveMesh = new THREE.Mesh(swGeo, swMat);
    slashWaveMesh.rotation.x = Math.PI / 2;
    slashWaveMesh.position.y = 1.1;
    rootGroup.add(slashWaveMesh);

    syncVisuals();
  }

  function rebuildSwords(count, slashHex) {
    if (!swordGroup || typeof THREE === 'undefined') return;
    while (swordGroup.children.length > 0) swordGroup.remove(swordGroup.children[0]);
    const bladeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(slashHex) });
    const hiltMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.8, roughness: 0.2 });

    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2;
      const sword = new THREE.Group();
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.85, 0.02), bladeMat);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.045, 0.05), hiltMat);
      guard.position.y = -0.32;
      sword.add(blade, guard);
      sword.position.set(Math.cos(ang) * 1.35, Math.sin(i * 1.7) * 0.28, Math.sin(ang) * 1.35);
      sword.rotation.z = 0.18;
      swordGroup.add(sword);
    }
  }

  function syncVisuals() {
    const st = getVisualState();
    const infoEl = document.getElementById('showcase3d-meta');
    if (infoEl) {
      infoEl.textContent = `${st.charName} · ${st.realmName} · ${st.robeName} · ${st.auraName} · ${st.swordCount} Uçan Kılıç`;
    }
    if (isFallback2D || typeof THREE === 'undefined' || !scene) return;

    if (cloakMesh) cloakMesh.material.color.set(st.robeHex);
    if (robeMesh) robeMesh.material.emissive.set(st.robeHex);
    if (ringMesh) ringMesh.material.color.set(st.auraHex);
    if (haloMesh) {
      haloMesh.material.color.set(st.auraHex);
      haloMesh.visible = st.realmIdx >= 5;
    }
    if (particlePoints) particlePoints.material.color.set(st.auraHex);
    if (slashWaveMesh) slashWaveMesh.material.color.set(st.slashHex);
    const rim = scene.getObjectByName('rimLight');
    if (rim) rim.color.set(st.auraHex);

    rebuildSwords(st.swordCount, st.slashHex);
  }

  function drawFallback2D() {
    if (!fallbackCanvas || !fallbackCtx) return;
    const st = getVisualState();
    const w = fallbackCanvas.width;
    const h = fallbackCanvas.height;
    const ctx = fallbackCtx;
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.58;

    // Aura glow
    const g = ctx.createRadialGradient(cx, cy - 20, 10, cx, cy - 20, 120);
    g.addColorStop(0, st.auraHex + '55');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Dao Ring
    ctx.save();
    ctx.translate(cx, cy + 48);
    ctx.scale(1, 0.3);
    ctx.rotate(time);
    ctx.beginPath();
    ctx.arc(0, 0, 88, 0, Math.PI * 2);
    ctx.strokeStyle = st.auraHex;
    ctx.lineWidth = 4;
    ctx.setLineDash([12, 8]);
    ctx.stroke();
    ctx.restore();

    // Stylized silhouette
    ctx.beginPath();
    ctx.moveTo(cx, cy - 62);
    ctx.lineTo(cx + 36, cy + 48);
    ctx.lineTo(cx - 36, cy + 48);
    ctx.closePath();
    ctx.fillStyle = st.robeHex;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy - 72, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#f1d5b9';
    ctx.fill();

    // Orbiting swords
    for (let i = 0; i < st.swordCount; i++) {
      const ang = time * 1.4 + (i / st.swordCount) * Math.PI * 2;
      const sx = cx + Math.cos(ang) * 78;
      const sy = cy - 15 + Math.sin(ang) * 24;
      ctx.fillStyle = st.slashHex;
      ctx.fillRect(sx - 2, sy - 18, 4, 36);
    }
  }

  function animate() {
    rafId = requestAnimationFrame(animate);
    const modal = document.getElementById('modal-showcase-3d');
    if (modal && modal.classList.contains('hidden')) return;

    time += 0.02;
    if (autoSpin && !dragging) rotY += 0.01;

    if (isFallback2D) {
      drawFallback2D();
      return;
    }

    if (renderer && scene && camera && rootGroup) {
      rootGroup.rotation.y = rotY;
      if (ringMesh) ringMesh.rotation.z = time * 0.8;
      if (haloMesh) haloMesh.rotation.z = -time * 0.6;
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
        try {
          buildThreeScene();
        } catch (_) {
          isFallback2D = true;
        }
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
      const h = container.clientHeight || 280;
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
