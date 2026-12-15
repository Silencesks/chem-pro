/**
 * 3D Element Explorer - Three.js Atomic Model Visualizer
 * High-performance, scientifically educational 3D Atom simulation
 */

class AtomViewer3D {
    constructor(containerId, options = {}) {
        this.container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
        if (!this.container) {
            console.error('AtomViewer3D: container not found', containerId);
            return;
        }

        this.options = Object.assign({
            viewMode: 'bohr', // 'bohr', 'coplanar', 'cloud', 'nucleus'
            autoRotate: true,
            autoRotateSpeed: 1.0,
            showNucleus: true,
            showShells: true,
            showElectrons: true,
            showLabels: true,
            animationSpeed: 1.0,
            interactive: true,
            particleTrails: true,
            quality: 'high'
        }, options);

        this.currentElement = null;
        this.animationFrameId = null;
        this.clock = new THREE.Clock();
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();

        // 3D Objects
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.atomGroup = null;
        this.nucleusGroup = null;
        this.shellsGroup = null;
        this.electronsGroup = null;
        this.labelsGroup = null;
        this.cloudGroup = null;
        this.electronData = [];
        this.shellData = [];

        this.init();
    }

    init() {
        const width = this.container.clientWidth || 600;
        const height = this.container.clientHeight || 450;

        // Scene
        this.scene = new THREE.Scene();

        // Camera
        this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
        this.camera.position.set(0, 18, 38);

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;
        this.container.innerHTML = '';
        this.container.appendChild(this.renderer.domElement);

        // OrbitControls
        if (typeof THREE.OrbitControls !== 'undefined') {
            this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
            this.controls.enableDamping = true;
            this.controls.dampingFactor = 0.05;
            this.controls.minDistance = 5;
            this.controls.maxDistance = 120;
            this.controls.autoRotate = this.options.autoRotate;
            this.controls.autoRotateSpeed = this.options.autoRotateSpeed * 1.2;
        }

        // Lights
        this.setupLights();

        // Background Starfield / Particle Ambiance
        this.setupCosmicParticles();

        // Groups
        this.atomGroup = new THREE.Group();
        this.scene.add(this.atomGroup);

        this.nucleusGroup = new THREE.Group();
        this.shellsGroup = new THREE.Group();
        this.electronsGroup = new THREE.Group();
        this.labelsGroup = new THREE.Group();
        this.cloudGroup = new THREE.Group();

        this.atomGroup.add(this.nucleusGroup);
        this.atomGroup.add(this.shellsGroup);
        this.atomGroup.add(this.electronsGroup);
        this.atomGroup.add(this.labelsGroup);
        this.atomGroup.add(this.cloudGroup);

        // Resize Listener
        this.resizeObserver = new ResizeObserver(() => this.onWindowResize());
        this.resizeObserver.observe(this.container);

        // Interactive mouse hover
        if (this.options.interactive) {
            this.renderer.domElement.addEventListener('pointermove', (e) => this.onPointerMove(e));
        }

        // Start render loop
        this.animate = this.animate.bind(this);
        this.animate();
    }

    setupLights() {
        const ambient = new THREE.AmbientLight(0xddeeff, 0.7);
        this.scene.add(ambient);

        const dirLight1 = new THREE.DirectionalLight(0x00f0ff, 1.2);
        dirLight1.position.set(20, 30, 25);
        this.scene.add(dirLight1);

        const dirLight2 = new THREE.DirectionalLight(0xff0077, 0.8);
        dirLight2.position.set(-25, -20, -15);
        this.scene.add(dirLight2);

        // Central glow point light for nucleus
        this.coreLight = new THREE.PointLight(0xff6600, 2.5, 30);
        this.coreLight.position.set(0, 0, 0);
        this.scene.add(this.coreLight);
    }

    setupCosmicParticles() {
        const particleCount = 200;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
            const r = 25 + Math.random() * 50;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);

            // Subtle cyan / violet / gold particles
            const colorType = Math.random();
            if (colorType < 0.5) {
                colors[i * 3] = 0.1; colors[i * 3 + 1] = 0.8; colors[i * 3 + 2] = 1.0; // Cyan
            } else if (colorType < 0.8) {
                colors[i * 3] = 0.7; colors[i * 3 + 1] = 0.2; colors[i * 3 + 2] = 0.9; // Purple
            } else {
                colors[i * 3] = 1.0; colors[i * 3 + 1] = 0.7; colors[i * 3 + 2] = 0.2; // Gold
            }
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.35,
            vertexColors: true,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });

        this.dustParticles = new THREE.Points(geometry, material);
        this.scene.add(this.dustParticles);
    }

    setElement(element) {
        if (!element) return;
        this.currentElement = element;
        this.buildAtomModel(element);
    }

    clearGroup(group) {
        while (group.children.length > 0) {
            const obj = group.children[0];
            group.remove(obj);
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
                if (Array.isArray(obj.material)) {
                    obj.material.forEach(m => m.dispose());
                } else {
                    obj.material.dispose();
                }
            }
        }
    }

    buildAtomModel(el) {
        // Clear previous components
        this.clearGroup(this.nucleusGroup);
        this.clearGroup(this.shellsGroup);
        this.clearGroup(this.electronsGroup);
        this.clearGroup(this.labelsGroup);
        this.clearGroup(this.cloudGroup);
        this.electronData = [];
        this.shellData = [];

        const protons = el.protons || el.number;
        const neutrons = el.neutrons || Math.max(0, Math.round(el.atomicMass) - protons);
        const shells = el.shells && el.shells.length > 0 ? el.shells : [el.number];

        // 1. Build Nucleus
        this.buildNucleus(protons, neutrons, el);

        // 2. Build Shells & Orbiting Electrons
        this.buildShellsAndElectrons(shells, el);

        // 3. Build Quantum Electron Cloud
        this.buildQuantumCloud(shells, el);

        // 4. Update Visibility
        this.updateVisibility();

        // 5. Adjust Camera Distance based on number of shells
        const maxShellRadius = 4 + shells.length * 3.4;
        const targetCamDist = Math.max(28, maxShellRadius * 2.3);
        this.animateCameraTo(targetCamDist);
    }

    buildNucleus(protons, neutrons, el) {
        const totalNucleons = protons + neutrons;
        // Limit individual rendered nucleon spheres for performance (max 90 spheres)
        const displayCount = Math.min(totalNucleons, 90);
        const protonRatio = protons / Math.max(1, totalNucleons);
        const displayProtons = Math.round(displayCount * protonRatio);
        const displayNeutrons = displayCount - displayProtons;

        const sphereRadius = Math.max(0.35, 1.1 - Math.min(displayCount, 80) * 0.008);
        const nucleonGeom = new THREE.SphereGeometry(sphereRadius, 16, 16);

        // Materials: Proton (Ruby Red/Magenta with glow), Neutron (Slate/Metallic Steel Blue)
        const protonMat = new THREE.MeshStandardMaterial({
            color: 0xff1744,
            emissive: 0x990022,
            emissiveIntensity: 0.4,
            roughness: 0.25,
            metalness: 0.3
        });

        const neutronMat = new THREE.MeshStandardMaterial({
            color: 0x4fc3f7,
            emissive: 0x01579b,
            emissiveIntensity: 0.3,
            roughness: 0.3,
            metalness: 0.4
        });

        // Pack nucleons using Fibonacci spherical distribution
        const nucleons = [];
        for (let i = 0; i < displayProtons; i++) nucleons.push({ type: 'proton', mat: protonMat });
        for (let i = 0; i < displayNeutrons; i++) nucleons.push({ type: 'neutron', mat: neutronMat });

        // Shuffle nucleons for authentic blended cluster
        for (let i = nucleons.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [nucleons[i], nucleons[j]] = [nucleons[j], nucleons[i]];
        }

        const clusterRadius = Math.pow(displayCount, 1 / 3) * (sphereRadius * 1.05);

        nucleons.forEach((nuc, i) => {
            const phi = Math.acos(-1 + (2 * i) / Math.max(1, nucleons.length));
            const theta = Math.sqrt(nucleons.length * Math.PI) * phi;
            // Radial dispersion with slight jitter
            const r = Math.pow(Math.random(), 0.5) * clusterRadius;

            const mesh = new THREE.Mesh(nucleonGeom, nuc.mat);
            mesh.position.set(
                r * Math.sin(phi) * Math.cos(theta),
                r * Math.sin(phi) * Math.sin(theta),
                r * Math.cos(phi)
            );
            mesh.userData = {
                type: nuc.type,
                initialPos: mesh.position.clone(),
                vibeFreq: 1.5 + Math.random() * 2
            };
            this.nucleusGroup.add(mesh);
        });

        // Glowing Core Sprite / Aura
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');
        const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
        grad.addColorStop(0, 'rgba(255, 100, 50, 0.9)');
        grad.addColorStop(0.3, 'rgba(255, 30, 100, 0.4)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 128, 128);

        const auraTexture = new THREE.CanvasTexture(canvas);
        const auraMat = new THREE.SpriteMaterial({
            map: auraTexture,
            transparent: true,
            blending: THREE.AdditiveBlending,
            opacity: 0.75
        });
        const auraSprite = new THREE.Sprite(auraMat);
        const auraScale = Math.max(3.5, clusterRadius * 2.8);
        auraSprite.scale.set(auraScale, auraScale, 1);
        this.nucleusGroup.add(auraSprite);

        // Core light color match
        if (this.coreLight) {
            this.coreLight.intensity = Math.min(3.5, 1.2 + displayCount * 0.03);
        }
    }

    buildShellsAndElectrons(shells, el) {
        const shellNames = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
        const baseRadius = 4.2;
        const radiusStep = 3.2;

        const electronGeom = new THREE.SphereGeometry(0.32, 16, 16);
        const electronMat = new THREE.MeshStandardMaterial({
            color: 0x00f0ff,
            emissive: 0x00b0ff,
            emissiveIntensity: 0.9,
            roughness: 0.1,
            metalness: 0.8
        });

        shells.forEach((electronCount, shellIdx) => {
            const shellNum = shellIdx + 1;
            const shellRadius = baseRadius + shellIdx * radiusStep;
            const shellName = shellNames[shellIdx] || `Shell ${shellNum}`;

            // Create Ring / Orbit Track
            const ringGeom = new THREE.RingGeometry(shellRadius - 0.03, shellRadius + 0.03, 96);
            const ringMat = new THREE.MeshBasicMaterial({
                color: 0x38bdf8,
                transparent: true,
                opacity: 0.35,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending
            });

            // Gyroscopic inclination angles for 3D Bohr effect
            let tiltX = 0;
            let tiltY = 0;
            let tiltZ = 0;

            if (this.options.viewMode === 'bohr') {
                tiltX = (shellIdx * 0.55) % Math.PI;
                tiltY = (shellIdx * 0.75) % Math.PI;
                tiltZ = (shellIdx * 0.35) % Math.PI;
            }

            const shellMesh = new THREE.Mesh(ringGeom, ringMat);
            shellMesh.rotation.set(Math.PI / 2 + tiltX, tiltY, tiltZ);
            shellMesh.userData = {
                shellIndex: shellIdx,
                shellNum: shellNum,
                shellName: shellName,
                electrons: electronCount,
                radius: shellRadius,
                tiltX: tiltX,
                tiltY: tiltY,
                tiltZ: tiltZ
            };

            this.shellsGroup.add(shellMesh);
            this.shellData.push(shellMesh);

            // Orbit velocity: inner shells faster, outer shells slower (Keplerian-inspired)
            const orbitSpeed = (1.4 / Math.sqrt(shellNum)) * 0.7;

            // Generate Electrons on this Shell
            for (let eIdx = 0; eIdx < electronCount; eIdx++) {
                const angleOffset = (eIdx / electronCount) * Math.PI * 2;
                const electronMesh = new THREE.Mesh(electronGeom, electronMat);

                // Small glow sprite on each electron
                const eSprite = this.createElectronGlowSprite();
                electronMesh.add(eSprite);

                this.electronsGroup.add(electronMesh);

                this.electronData.push({
                    mesh: electronMesh,
                    shellIndex: shellIdx,
                    shellRadius: shellRadius,
                    tiltX: tiltX,
                    tiltY: tiltY,
                    tiltZ: tiltZ,
                    angle: angleOffset,
                    speed: orbitSpeed,
                    shellName: shellName
                });
            }

            // Create Shell Label (K: 2e-, L: 8e-...)
            this.createShellLabel(shellName, shellNum, electronCount, shellRadius, tiltX, tiltY, tiltZ);
        });
    }

    createElectronGlowSprite() {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(0, 240, 255, 0.9)');
        grad.addColorStop(0.35, 'rgba(0, 180, 255, 0.4)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);

        const tex = new THREE.CanvasTexture(canvas);
        const mat = new THREE.SpriteMaterial({
            map: tex,
            transparent: true,
            blending: THREE.AdditiveBlending,
            opacity: 0.8
        });
        const sprite = new THREE.Sprite(mat);
        sprite.scale.set(1.4, 1.4, 1);
        return sprite;
    }

    createShellLabel(name, n, count, radius, tiltX, tiltY, tiltZ) {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 80;
        const ctx = canvas.getContext('2d');

        // High-contrast clean scientific label
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.beginPath();
        ctx.roundRect(10, 10, 236, 60, 12);
        ctx.fill();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${name}-Shell (n=${n}): ${count}e⁻`, 128, 40);

        const tex = new THREE.CanvasTexture(canvas);
        const mat = new THREE.SpriteMaterial({
            map: tex,
            transparent: true,
            opacity: 0.9
        });
        const sprite = new THREE.Sprite(mat);
        sprite.scale.set(4.2, 1.3, 1);

        // Place label at ring circumference
        const baseVec = new THREE.Vector3(radius * 1.04, 0, 0);
        const rotEuler = new THREE.Euler(Math.PI / 2 + tiltX, tiltY, tiltZ);
        baseVec.applyEuler(rotEuler);
        sprite.position.copy(baseVec);

        this.labelsGroup.add(sprite);
    }

    buildQuantumCloud(shells, el) {
        // Probability density cloud representing quantum mechanical orbital probability
        const totalElectrons = el.number;
        const particleCount = Math.min(1800, Math.max(300, totalElectrons * 60));
        const geom = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        const baseRadius = 4.2;
        const radiusStep = 3.2;

        for (let i = 0; i < particleCount; i++) {
            // Pick a shell according to electron distribution
            const shellIdx = Math.floor(Math.random() * shells.length);
            const meanRadius = baseRadius + shellIdx * radiusStep;

            // Box-Muller Gaussian jitter around shell mean radius
            const u1 = Math.random();
            const u2 = Math.random();
            const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
            const r = Math.max(0.8, meanRadius + z0 * 0.95);

            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);

            // Cloud color gradient from Cyan to Violet
            const frac = shellIdx / Math.max(1, shells.length - 1);
            colors[i * 3] = 0.1 + frac * 0.5;      // R
            colors[i * 3 + 1] = 0.9 - frac * 0.4;  // G
            colors[i * 3 + 2] = 1.0;               // B
        }

        geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const mat = new THREE.PointsMaterial({
            size: 0.4,
            vertexColors: true,
            transparent: true,
            opacity: 0.45,
            blending: THREE.AdditiveBlending
        });

        const cloudMesh = new THREE.Points(geom, mat);
        this.cloudGroup.add(cloudMesh);
    }

    setViewMode(mode) {
        if (this.options.viewMode === mode) return;
        this.options.viewMode = mode;

        if (mode === 'nucleus') {
            this.animateCameraTo(8, new THREE.Vector3(0, 0, 0));
        } else if (this.currentElement) {
            this.buildAtomModel(this.currentElement);
        }
    }

    animateCameraTo(targetDistance, targetLookAt = new THREE.Vector3(0, 0, 0)) {
        if (!this.camera || !this.controls) return;

        const startDist = this.camera.position.length();
        const startTime = performance.now();
        const duration = 800; // ms

        const animateCam = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(1, elapsed / duration);
            const ease = 0.5 - Math.cos(progress * Math.PI) / 2;

            const currentDist = startDist + (targetDistance - startDist) * ease;
            const dir = this.camera.position.clone().normalize();
            this.camera.position.copy(dir.multiplyScalar(currentDist));
            this.controls.target.lerp(targetLookAt, 0.1);
            this.controls.update();

            if (progress < 1) {
                requestAnimationFrame(animateCam);
            }
        };

        requestAnimationFrame(animateCam);
    }

    resetCamera() {
        if (!this.camera || !this.controls) return;
        this.controls.target.set(0, 0, 0);
        const maxShells = this.currentElement ? (this.currentElement.shells || [1]).length : 2;
        const targetDist = Math.max(28, (4 + maxShells * 3.4) * 2.3);
        this.camera.position.set(0, targetDist * 0.4, targetDist * 0.9);
        this.controls.update();
    }

    toggleAutoRotate(enabled = null) {
        this.options.autoRotate = enabled !== null ? enabled : !this.options.autoRotate;
        if (this.controls) {
            this.controls.autoRotate = this.options.autoRotate;
        }
        return this.options.autoRotate;
    }

    setAnimationSpeed(speed) {
        this.options.animationSpeed = Math.max(0, Math.min(5, speed));
    }

    updateVisibility() {
        this.nucleusGroup.visible = this.options.showNucleus;
        this.shellsGroup.visible = this.options.showShells && this.options.viewMode !== 'cloud';
        this.electronsGroup.visible = this.options.showElectrons && this.options.viewMode !== 'cloud';
        this.labelsGroup.visible = this.options.showLabels && this.options.viewMode !== 'cloud';
        this.cloudGroup.visible = this.options.viewMode === 'cloud';
    }

    toggleNucleus(show) {
        this.options.showNucleus = show !== undefined ? show : !this.options.showNucleus;
        this.updateVisibility();
        return this.options.showNucleus;
    }

    toggleShells(show) {
        this.options.showShells = show !== undefined ? show : !this.options.showShells;
        this.updateVisibility();
        return this.options.showShells;
    }

    toggleElectrons(show) {
        this.options.showElectrons = show !== undefined ? show : !this.options.showElectrons;
        this.updateVisibility();
        return this.options.showElectrons;
    }

    toggleLabels(show) {
        this.options.showLabels = show !== undefined ? show : !this.options.showLabels;
        this.updateVisibility();
        return this.options.showLabels;
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            if (this.container.requestFullscreen) {
                this.container.requestFullscreen();
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    }

    onPointerMove(event) {
        const rect = this.renderer.domElement.getBoundingClientRect();
        this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }

    onWindowResize() {
        if (!this.container || !this.renderer || !this.camera) return;
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        if (width === 0 || height === 0) return;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    animate() {
        this.animationFrameId = requestAnimationFrame(this.animate);

        const delta = this.clock.getDelta();
        const elapsed = this.clock.getElapsedTime();
        const speed = this.options.animationSpeed;

        // 1. OrbitControls update
        if (this.controls) {
            this.controls.update();
        }

        // 2. Animate Electrons around their Shell Orbits
        if (this.options.showElectrons && this.options.viewMode !== 'cloud') {
            for (let i = 0; i < this.electronData.length; i++) {
                const ed = this.electronData[i];
                ed.angle += ed.speed * delta * speed * 2.2;

                // Base 2D position in orbital plane
                const x = Math.cos(ed.angle) * ed.shellRadius;
                const z = Math.sin(ed.angle) * ed.shellRadius;
                const pos = new THREE.Vector3(x, 0, z);

                if (this.options.viewMode === 'bohr') {
                    // Apply gyroscopic rotation
                    const rot = new THREE.Euler(Math.PI / 2 + ed.tiltX, ed.tiltY, ed.tiltZ);
                    pos.applyEuler(rot);
                }

                ed.mesh.position.copy(pos);
            }
        }

        // 3. Gentle Nucleon vibration inside Nucleus (Brownian / strong force thermal motion)
        if (this.options.showNucleus && this.nucleusGroup) {
            for (let i = 0; i < this.nucleusGroup.children.length; i++) {
                const child = this.nucleusGroup.children[i];
                if (child.userData && child.userData.initialPos) {
                    const freq = child.userData.vibeFreq;
                    const amp = 0.04;
                    child.position.x = child.userData.initialPos.x + Math.sin(elapsed * freq * speed * 3) * amp;
                    child.position.y = child.userData.initialPos.y + Math.cos(elapsed * freq * speed * 2.5) * amp;
                    child.position.z = child.userData.initialPos.z + Math.sin(elapsed * freq * speed * 3.2) * amp;
                }
            }
        }

        // 4. Rotate Cosmic Ambiance Dust
        if (this.dustParticles) {
            this.dustParticles.rotation.y = elapsed * 0.03;
        }

        // 5. Quantum Cloud gentle pulsation
        if (this.cloudGroup && this.cloudGroup.visible) {
            this.cloudGroup.rotation.y = elapsed * 0.15 * speed;
            this.cloudGroup.rotation.z = Math.sin(elapsed * 0.2) * 0.08;
        }

        // Render Scene
        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }

    destroy() {
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
        }
        if (this.renderer && this.renderer.domElement && this.renderer.domElement.parentNode) {
            this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
        }
        if (this.renderer) {
            this.renderer.dispose();
        }
    }
}

if (typeof window !== 'undefined') {
    window.AtomViewer3D = AtomViewer3D;
}
