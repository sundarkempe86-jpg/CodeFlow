// --- CODEFLOW 3D DATA STRUCTURE VISUALIZER ENGINE ---
class DataStructureVisualizer3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.animationId = null;
    this.objects = [];
    this.initialized = false;
  }

  init() {
    if (!this.container) return;
    this.container.innerHTML = '';

    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 300;

    // 1. Three.js Scene Setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x020617); // Dark Slate slate-950

    // 2. Camera Setup
    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    this.camera.position.set(0, 5, 12);
    this.camera.lookAt(0, 0, 0);

    // 3. Renderer Setup
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.container.appendChild(this.renderer.domElement);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x6366f1, 1.2);
    dirLight.position.set(5, 10, 7);
    this.scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xa855f7, 1.5, 50);
    pointLight.position.set(-5, 5, 5);
    this.scene.add(pointLight);

    // 5. Grid Floor
    const gridHelper = new THREE.GridHelper(20, 20, 0x4f46e5, 0x1e293b);
    gridHelper.position.y = -2;
    this.scene.add(gridHelper);

    this.initialized = true;
    this.animate();

    window.addEventListener('resize', () => this.onResize());
  }

  animate() {
    this.animationId = requestAnimationFrame(() => this.animate());

    // Slow subtle rotation for objects
    this.objects.forEach(obj => {
      if (obj.userData.rotates) {
        obj.rotation.y += 0.005;
      }
    });

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  clearScene() {
    this.objects.forEach(obj => this.scene.remove(obj));
    this.objects = [];
  }

  onResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  // --- 3D VISUALIZER: ARRAY & TWO POINTERS ---
  render3DArray(arr, leftIdx = 0, rightIdx = arr.length - 1) {
    if (!this.initialized) this.init();
    this.clearScene();

    const startX = -((arr.length - 1) * 1.6) / 2;

    arr.forEach((val, idx) => {
      const isLeft = idx === leftIdx;
      const isRight = idx === rightIdx;

      // Box Geometry for Array Element
      const geometry = new THREE.BoxGeometry(1.2, 1.2, 1.2);
      let color = 0x334155; // Default Slate
      if (isLeft && isRight) color = 0xa855f7; // Purple overlay
      else if (isLeft) color = 0x10b981; // Emerald Left Pointer
      else if (isRight) color = 0xf59e0b; // Amber Right Pointer

      const material = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.3,
        metalness: 0.2,
        emissive: isLeft || isRight ? color : 0x000000,
        emissiveIntensity: 0.3
      });

      const cube = new THREE.Mesh(geometry, material);
      cube.position.set(startX + idx * 1.6, 0, 0);
      this.scene.add(cube);
      this.objects.push(cube);

      // Pointer Beams
      if (isLeft) {
        const beamGeo = new THREE.CylinderGeometry(0.05, 0.2, 2, 16);
        const beamMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
        const beam = new THREE.Mesh(beamGeo, beamMat);
        beam.position.set(startX + idx * 1.6, 1.8, 0);
        this.scene.add(beam);
        this.objects.push(beam);
      }
      if (isRight && rightIdx !== leftIdx) {
        const beamGeo = new THREE.CylinderGeometry(0.05, 0.2, 2, 16);
        const beamMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
        const beam = new THREE.Mesh(beamGeo, beamMat);
        beam.position.set(startX + idx * 1.6, 1.8, 0);
        this.scene.add(beam);
        this.objects.push(beam);
      }
    });

    this.camera.position.set(0, 4, 10);
    this.camera.lookAt(0, 0, 0);
  }

  // --- 3D VISUALIZER: BINARY TREE ---
  render3DTree(rootArray = [4, 2, 7, 1, 3, 6, 9]) {
    if (!this.initialized) this.init();
    this.clearScene();

    if (!rootArray || rootArray.length === 0) return;

    const buildNodes = (index, x, y, z, offset) => {
      if (index >= rootArray.length || rootArray[index] === null) return;

      const val = rootArray[index];
      const sphereGeo = new THREE.SphereGeometry(0.6, 32, 32);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: 0x6366f1,
        metalness: 0.4,
        roughness: 0.2,
        emissive: 0x312e81,
        emissiveIntensity: 0.4
      });

      const sphere = new THREE.Mesh(sphereGeo, sphereMat);
      sphere.position.set(x, y, z);
      this.scene.add(sphere);
      this.objects.push(sphere);

      // Left Child
      const leftIdx = 2 * index + 1;
      if (leftIdx < rootArray.length && rootArray[leftIdx] !== null) {
        const lx = x - offset;
        const ly = y - 1.8;
        this.draw3DConnection(x, y, z, lx, ly, z);
        buildNodes(leftIdx, lx, ly, z, offset / 1.8);
      }

      // Right Child
      const rightIdx = 2 * index + 2;
      if (rightIdx < rootArray.length && rootArray[rightIdx] !== null) {
        const rx = x + offset;
        const ry = y - 1.8;
        this.draw3DConnection(x, y, z, rx, ry, z);
        buildNodes(rightIdx, rx, ry, z, offset / 1.8);
      }
    };

    buildNodes(0, 0, 2.5, 0, 2.8);

    this.camera.position.set(0, 1, 9);
    this.camera.lookAt(0, -0.5, 0);
  }

  // --- 3D VISUALIZER: LINKED LIST ---
  render3DLinkedList(listArr = [1, 2, 3, 4, 5]) {
    if (!this.initialized) this.init();
    this.clearScene();

    const startX = -((listArr.length - 1) * 2.2) / 2;

    listArr.forEach((val, idx) => {
      const geo = new THREE.CylinderGeometry(0.7, 0.7, 0.8, 32);
      const mat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.3 });
      const cyl = new THREE.Mesh(geo, mat);
      cyl.position.set(startX + idx * 2.2, 0, 0);
      cyl.rotation.x = Math.PI / 2;
      this.scene.add(cyl);
      this.objects.push(cyl);

      // Arrow connector to next
      if (idx < listArr.length - 1) {
        const arrowGeo = new THREE.ConeGeometry(0.2, 0.6, 16);
        const arrowMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
        const arrow = new THREE.Mesh(arrowGeo, arrowMat);
        arrow.position.set(startX + idx * 2.2 + 1.1, 0, 0);
        arrow.rotation.z = -Math.PI / 2;
        this.scene.add(arrow);
        this.objects.push(arrow);
      }
    });

    this.camera.position.set(0, 3, 8);
    this.camera.lookAt(0, 0, 0);
  }

  draw3DConnection(x1, y1, z1, x2, y2, z2) {
    const points = [new THREE.Vector3(x1, y1, z1), new THREE.Vector3(x2, y2, z2)];
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ color: 0x818cf8, linewidth: 2 });
    const line = new THREE.Line(geometry, material);
    this.scene.add(line);
    this.objects.push(line);
  }
}
