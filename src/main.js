import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/* === Basic Setup === */
const container = document.getElementById("canvas-container");
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.35;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050608);
scene.fog = new THREE.Fog(0x050608, 18, 40);

/* === Camera & Controls === */
const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(5, 3, 9);
scene.add(camera);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1, 0);
controls.enabled = false;
controls.minPolarAngle = 0.15;
controls.maxPolarAngle = Math.PI / 2 - 0.05;
controls.minDistance = 5;
controls.maxDistance = 18;

/* === Studio Room === */
const roomGroup = new THREE.Group();
scene.add(roomGroup);

const roomMat = new THREE.MeshStandardMaterial({
  color: 0x080a12,
  metalness: 0.4,
  roughness: 0.9,
});

const backWall = new THREE.Mesh(new THREE.PlaneGeometry(26, 12), roomMat);
backWall.position.set(0, 6, -15);
roomGroup.add(backWall);

const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(26, 12), roomMat);
leftWall.rotation.y = Math.PI / 2;
leftWall.position.set(-13, 6, 0);
roomGroup.add(leftWall);

const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(26, 12), roomMat);
rightWall.rotation.y = -Math.PI / 2;
rightWall.position.set(13, 6, 0);
roomGroup.add(rightWall);

const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), roomMat);
ceiling.rotation.x = Math.PI / 2;
ceiling.position.set(0, 12, 0);
roomGroup.add(ceiling);

const stripMatRed = new THREE.MeshBasicMaterial({ color: 0xff2244 });
const stripMatWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });

const stripGeo = new THREE.PlaneGeometry(18, 0.35);
const stripTop = new THREE.Mesh(stripGeo, stripMatRed);
const stripMid = new THREE.Mesh(stripGeo, stripMatWhite);
const stripBottom = new THREE.Mesh(stripGeo, stripMatRed);
stripTop.position.set(0, 8, -14.9);
stripMid.position.set(0, 6.5, -14.9);
stripBottom.position.set(0, 5, -14.9);
roomGroup.add(stripTop, stripMid, stripBottom);

/* === Back Wall Quote Text (Below the strips) === */

// create canvas
/* === Back Wall Quote Text (Below the strips, centered) === */

// create canvas
const quoteCanvas = document.createElement("canvas");
quoteCanvas.width = 1024;
quoteCanvas.height = 256;

const ctx = quoteCanvas.getContext("2d");

// transparent background
ctx.clearRect(0, 0, quoteCanvas.width, quoteCanvas.height);

// common text styles
ctx.fillStyle = "#ffffff";
ctx.textAlign = "center";

// main quote
ctx.font = "700 46px Trebuchet MS";
ctx.fillText("LIFE IS A HIGHWAY ♾️", quoteCanvas.width / 2, 110);

// author
ctx.font = "900 42px Segoe UI";
ctx.globalAlpha = 0.7;
ctx.fillText("                                       — LEO 💕", quoteCanvas.width / 2, 160);

// texture + material
const quoteTexture = new THREE.CanvasTexture(quoteCanvas);
quoteTexture.encoding = THREE.sRGBEncoding;

const quoteMat = new THREE.MeshBasicMaterial({
  map: quoteTexture,
  transparent: true,
});

// geometry (wider, thin)
const quoteGeo = new THREE.PlaneGeometry(14, 3);

// mesh
const quoteMesh = new THREE.Mesh(quoteGeo, quoteMat);

// ✅ Position: centered (x = 0), just below strips (y ≈ 4)
quoteMesh.position.set(0, 2.5, -14.88);
quoteMesh.rotation.y = 0;

// add to room
roomGroup.add(quoteMesh);


const vStripGeo = new THREE.PlaneGeometry(0.3, 6);
const vLeft = new THREE.Mesh(vStripGeo, stripMatWhite);
const vRight = new THREE.Mesh(vStripGeo, stripMatWhite);
vLeft.position.set(-8.5, 6.5, -14.9);
vRight.position.set(8.5, 6.5, -14.9);
roomGroup.add(vLeft, vRight);

const panelGeo = new THREE.PlaneGeometry(3.2, 1);
function makePanel(x, z) {
  const p = new THREE.Mesh(panelGeo, stripMatWhite);
  p.position.set(x, 11.8, z);
  p.rotation.x = Math.PI / 2;
  return p;
}
roomGroup.add(
  makePanel(-4.5, -2),
  makePanel(4.5, -2),
  makePanel(-4.5, 2),
  makePanel(4.5, 2)
);

/* === Ground / Road === */

const baseFloor = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({
    color: 0x050608,
    metalness: 0.2,
    roughness: 0.95,
  })
);
baseFloor.rotation.x = -Math.PI / 2;
baseFloor.position.y = 0;
baseFloor.receiveShadow = true;
scene.add(baseFloor);

const road = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 7),
  new THREE.MeshStandardMaterial({
    color: 0x202228,
    metalness: 0.1,
    roughness: 0.95,
  })
);
road.rotation.x = -Math.PI / 2;
road.position.set(0, 0.01, 0);
road.receiveShadow = true;
scene.add(road);

// White line – fixed in the centre of road
const line = new THREE.Mesh(
  new THREE.PlaneGeometry(6, 0.25),
  new THREE.MeshStandardMaterial({
    color: 0xf5f5f5,
    metalness: 0.0,
    roughness: 0.9,
  })
);
line.rotation.x = -Math.PI / 2;
line.position.set(0, 0.02, 0);
scene.add(line);

/* === Lights === */

const hemi = new THREE.HemisphereLight(0xffffff, 0x1a1a22, 0.7);
scene.add(hemi);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
keyLight.position.set(8, 10, 6);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xffffff, 0.6);
fillLight.position.set(-6, 4, 10);
scene.add(fillLight);

const sideLightL = new THREE.SpotLight(0xffffff, 0.8, 30, Math.PI / 6, 0.3);
sideLightL.position.set(-12, 4, 2);
sideLightL.target.position.set(0, 1, 0);
scene.add(sideLightL);
scene.add(sideLightL.target);

const sideLightR = new THREE.SpotLight(0xffffff, 0.8, 30, Math.PI / 6, 0.3);
sideLightR.position.set(12, 4, 2);
sideLightR.target.position.set(0, 1, 0);
scene.add(sideLightR);
scene.add(sideLightR.target);

const rimLight = new THREE.DirectionalLight(0xffffff, 0.5);
rimLight.position.set(-6, 6, -8);
scene.add(rimLight);

/* === Multiple Cars & Movement === */

const loader = new GLTFLoader();

const carConfigs = [
  {
    file: "/models/muscle-car.glb",
    scale: 1.6,
    yOffset: 0,
    rotationY: Math.PI / 2,
    wheelAxis: "y",
  },
  {
    file: "/models/Audi000.glb",
    scale: 3.5,
    yOffset: 0,
    rotationY: Math.PI / 2,
    wheelAxis: "x",
  },
  {
    file: "/models/sedan.glb",
    scale: 1.3,
    yOffset: 0.02,
    rotationY: Math.PI / 2,
    wheelAxis: "x",
  },
];

// HUD car specs
const carSpecs = [
  {
    name: "Muscle GT",
    tag: "V8 Classic",
    maxSpeed: "320 km/h",
    accel: "3.6 s",
    drive: "RWD",
    power: "650 hp",
    gearbox: "6-Speed Manual",
    price: "$95,000",
  },
  {
    name: "Audi RS Performance",
    tag: "Quattro",
    maxSpeed: "305 km/h",
    accel: "3.3 s",
    drive: "AWD",
    power: "620 hp",
    gearbox: "8-Speed Tiptronic",
    price: "$120,000",
  },
  {
    name: "Sedan LX",
    tag: "Daily Comfort",
    maxSpeed: "240 km/h",
    accel: "7.5 s",
    drive: "FWD",
    power: "190 hp",
    gearbox: "CVT Automatic",
    price: "$32,000",
  },
];

const cars = [];
const carBodies = [];
const carGlass = [];
const carWheels = [];

let currentCarIndex = 0;

// positions
const CAR_Z = 0.4;
const CENTER_X = 0;
const OFF_RIGHT_X = 22;
const OFF_LEFT_X = -22;

/* === UI Elements === */
const bodyColorSelect = document.getElementById("bodyColor");
const shineInput = document.getElementById("shine");
const glassColorSelect = document.getElementById("glassColor");

const startBtn = document.getElementById("startConfig");
const controlsPanel = document.getElementById("controls");
const arrowLeft = document.getElementById("arrowLeft");
const arrowRight = document.getElementById("arrowRight");
const soundToggle = document.getElementById("soundToggle");
const rotateOverlay = document.getElementById("rotateOverlay");

// HUD elements
const carInfo = document.getElementById("carInfo");
const carName = document.getElementById("carName");
const carTag = document.getElementById("carTag");
const carMaxSpeed = document.getElementById("carMaxSpeed");
const carAccel = document.getElementById("carAccel");
const carDrive = document.getElementById("carDrive");
const carPower = document.getElementById("carPower");
const carGearbox = document.getElementById("carGearbox");
const carPrice = document.getElementById("carPrice");

/* === BG MUSIC === */

// use mp3/ogg files in /public/audio/
const bgTracks = [
  new Audio("/audio/lifeisahighway.mp3"),
  new Audio("/audio/lifeisahighway.mp3"),
  new Audio("/audio/lifeisahighway.mp3"),
];

bgTracks.forEach((a) => {
  a.loop = true;
  a.volume = 0.45;
});

let currentBgIndex = Math.floor(Math.random() * bgTracks.length);
let isMuted = false;

function playBgMusic() {
  if (isMuted) return;
  bgTracks.forEach((a, i) => {
    if (i !== currentBgIndex) {
      a.pause();
      a.currentTime = 0;
    }
  });
  const track = bgTracks[currentBgIndex];
  track
    .play()
    .catch(() => {
      // autoplay might be blocked until user interacts more; ignore
    });
}

function toggleMute() {
  isMuted = !isMuted;
  if (isMuted) {
    bgTracks.forEach((a) => a.pause());
    soundToggle.textContent = "🔇";
    soundToggle.dataset.state = "off";
  } else {
    soundToggle.textContent = "🔊";
    soundToggle.dataset.state = "on";
    playBgMusic();
  }
}

soundToggle.addEventListener("click", toggleMute);

/* === HUD update === */
function updateCarInfo(index) {
  const spec = carSpecs[index];
  if (!spec) return;

  carName.textContent = spec.name;
  carTag.textContent = spec.tag;
  carMaxSpeed.textContent = spec.maxSpeed;
  carAccel.textContent = spec.accel;
  carDrive.textContent = spec.drive;
  carPower.textContent = spec.power;
  carGearbox.textContent = spec.gearbox;
  carPrice.textContent = spec.price;

  carInfo.classList.add("show");
}

/* === Load cars === */
carConfigs.forEach((cfg, index) => {
  loader.load(
    cfg.file,
    (gltf) => {
      const car = gltf.scene;

      const s = cfg.scale ?? 1.6;
      car.scale.set(s, s, s);
      car.rotation.y = cfg.rotationY ?? Math.PI / 2;

      if (index === 0) {
        car.position.set(CENTER_X, cfg.yOffset ?? 0, CAR_Z);
      } else {
        car.position.set(OFF_RIGHT_X, cfg.yOffset ?? 0, CAR_Z);
      }

      const bodies = [];
      const glassParts = [];
      const wheels = [];

      const initialBodyColor = new THREE.Color(
        index === 2 ? "#ffffff" : bodyColorSelect.value
      );
      const initialRoughness = parseFloat(shineInput.value);
      const initialGlassColor = new THREE.Color(glassColorSelect.value);

      car.traverse((m) => {
        const name = (m.name || "").toLowerCase();
        const matName = (m.material?.name || "").toLowerCase();
        const combo = name + " " + matName;

        /* ============= WHEELS ============= */

        // muscle car
        if (index === 0 && m.isMesh && combo.includes("rim")) {
          wheels.push(m);
        }

        // audi
        if (
          index === 1 &&
          m.isMesh &&
          (name.startsWith("wheel_bl_mat") ||
            name.startsWith("wheel_br_mat") ||
            name.startsWith("wheel_fl_mat") ||
            name.startsWith("wheel_fr_mat"))
        ) {
          if (m.userData._wrappedPivot) return;

          const wheelMesh = m;
          const parent = wheelMesh.parent;

          const pivot = new THREE.Object3D();
          pivot.name = wheelMesh.name + "_PIVOT";

          parent.add(pivot);
          pivot.position.copy(wheelMesh.position);
          pivot.quaternion.copy(wheelMesh.quaternion);

          wheelMesh.position.set(0, 0, 0);
          wheelMesh.quaternion.identity();
          pivot.add(wheelMesh);

          wheelMesh.userData._wrappedPivot = true;

          wheels.push(pivot);
          return;
        }

        // sedan → bones + wheel meshes (no steering wheel)
        if (index === 2) {
          if (name.startsWith("def-wheel")) {
            wheels.push(m);
            return;
          }

          if (m.isMesh && name.includes("wheel")) {
            if (!name.includes("steer") && !name.includes("steering")) {
              wheels.push(m);
            }
          }
        }

        /* ========== BODY / GLASS ========== */
        if (!m.isMesh) return;

        const isBodyLike =
          combo.includes("body") ||
          combo.includes("paint") ||
          combo.includes("carpaint") ||
          combo.includes("chassis");

        let sedanLooksLikeWheel = false;
        if (index === 2) {
          sedanLooksLikeWheel =
            name.includes("generic-wheel") ||
            name.includes("generic_wheel") ||
            name.includes("generic-tire-low") ||
            name.includes("generic_tire_low") ||
            name.includes("wheel") ||
            combo.includes("tire");
        }

        let isSedanBody = false;
        if (index === 2) {
          const isGlassLike =
            combo.includes("glass") ||
            combo.includes("window") ||
            combo.includes("windshield") ||
            combo.includes("windscreen");

          if (!sedanLooksLikeWheel && !isGlassLike) {
            isSedanBody = true;
          }
        }

        if ((index !== 2 && isBodyLike) || isSedanBody) {
          bodies.push(m);
          if (m.material) {
            m.material.color.copy(initialBodyColor);
            if (typeof m.material.metalness !== "undefined") {
              m.material.metalness = 0.9;
            }
            if (typeof m.material.roughness !== "undefined") {
              m.material.roughness = initialRoughness;
            }
            m.material.needsUpdate = true;
          }
        }

        if (
          combo.includes("glass") ||
          combo.includes("window") ||
          combo.includes("windshield") ||
          combo.includes("windscreen")
        ) {
          if (index === 1) return; // no tint control for audi

          glassParts.push(m);
          if (m.material) {
            m.material.color.copy(initialGlassColor);
            m.material.transparent = true;
            m.material.opacity = 0.85;
            if (typeof m.material.metalness !== "undefined")
              m.material.metalness = 0;
            if (typeof m.material.roughness !== "undefined")
              m.material.roughness = 0.05;
            m.material.needsUpdate = true;
          }
        }
      });

      cars[index] = car;
      carBodies[index] = bodies;
      carGlass[index] = glassParts;
      carWheels[index] = wheels;

      scene.add(car);
    },
    undefined,
    (err) => {
      console.error("Failed to load car:", cfg.file, err);
    }
  );
});

/* === Helpers === */
function getActiveBodies() {
  return carBodies[currentCarIndex] || [];
}
function getActiveGlass() {
  return carGlass[currentCarIndex] || [];
}
function getWheelsFor(index) {
  return carWheels[index] || [];
}

function spinWheels(wheels, amount, axis = "y", carIndex = 0) {
  wheels.forEach((wheel) => {
    const nameLower = (wheel.name || "").toLowerCase();

    let ax = axis;
    if (carIndex === 1 && nameLower.startsWith("wheel_fr_mat")) {
      ax = "z";
    }

    if (ax === "x") wheel.rotation.x -= amount;
    else if (ax === "z") wheel.rotation.z -= amount;
    else wheel.rotation.y -= amount;
  });
}

/* === Config / State === */
let isConfigStarted = false;
let isSwitching = false;
let switchFrom = 0;
let switchTo = 0;

/* === Start Config === */
startBtn.onclick = () => {
  controlsPanel.classList.add("show");
  startBtn.style.display = "none";
  controls.enabled = true;
  isConfigStarted = true;

  arrowLeft.classList.remove("hidden");
  arrowRight.classList.remove("hidden");

  updateCarInfo(currentCarIndex);
  playBgMusic(); // start bg music after first interaction
};

/* === Config Handlers === */

bodyColorSelect.addEventListener("change", (e) => {
  const color = new THREE.Color(e.target.value);
  getActiveBodies().forEach((m) => {
    if (!m.material) return;
    m.material.color.copy(color);
    m.material.needsUpdate = true;
  });
});

shineInput.addEventListener("input", (e) => {
  const rough = parseFloat(e.target.value);
  getActiveBodies().forEach((m) => {
    if (!m.material || typeof m.material.roughness === "undefined") return;
    m.material.roughness = rough;
    if (typeof m.material.metalness !== "undefined") {
      m.material.metalness = 0.9;
    }
    m.material.needsUpdate = true;
  });
});

glassColorSelect.addEventListener("change", (e) => {
  if (currentCarIndex === 1) {
    // Audi: keep original glass
    getActiveGlass().forEach((g) => {
      if (!g.material) return;
      g.material.transparent = false;
      g.material.opacity = 1;
      g.material.color.set(0xffffff);
      g.material.needsUpdate = true;
    });
    return;
  }

  const color = new THREE.Color(e.target.value);
  getActiveGlass().forEach((g) => {
    if (!g.material) return;
    g.material.color.copy(color);
    g.material.transparent = true;
    g.material.opacity = 0.85;
    g.material.needsUpdate = true;
  });
});

/* === Car Switching Logic === */

function startSwitch(direction) {
  if (isSwitching || cars.length < 2) return;

  const currentCar = cars[currentCarIndex];
  const nextIndex = (currentCarIndex + direction + cars.length) % cars.length;
  const nextCar = cars[nextIndex];

  if (!currentCar || !nextCar) return;

  const exitX = direction === 1 ? OFF_RIGHT_X : OFF_LEFT_X;
  const enterStartX = direction === 1 ? OFF_LEFT_X : OFF_RIGHT_X;

  nextCar.position.set(enterStartX, 0, CAR_Z);
  nextCar.rotation.y = Math.PI / 2;

  currentCar.userData.targetX = exitX;
  nextCar.userData.targetX = CENTER_X;

  switchFrom = currentCarIndex;
  switchTo = nextIndex;
  isSwitching = true;
}

arrowRight.onclick = () => startSwitch(1);
arrowLeft.onclick = () => startSwitch(-1);

/* === Animation Loop === */
const clock = new THREE.Clock();
const MOVE_SPEED = 6;
const WHEEL_ROT_FACTOR = 1.2;

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();

  if (isSwitching) {
    // ✅ define currentCar & nextCar BEFORE using them
    const currentCar = cars[switchFrom];
    const nextCar = cars[switchTo];

    if (currentCar && nextCar) {
      [currentCar, nextCar].forEach((carObj) => {
        const targetX = carObj.userData.targetX;
        const dir = Math.sign(targetX - carObj.position.x);

        if (Math.abs(targetX - carObj.position.x) > 0.05) {
          const moveStep = dir * MOVE_SPEED * delta;
          carObj.position.x += moveStep;

          const carIndex = carObj === currentCar ? switchFrom : switchTo;
          const wheels = getWheelsFor(carIndex);
          const cfg = carConfigs[carIndex] || {};
          const axis = cfg.wheelAxis || "y";

          let spinAmount = moveStep * WHEEL_ROT_FACTOR;
          if (carIndex === 1 || carIndex === 2) {
            spinAmount = -spinAmount;
          }

          spinWheels(wheels, spinAmount, axis, carIndex);
        }
      });

      // snapping & finalize switch
      if (
        Math.abs(currentCar.position.x - currentCar.userData.targetX) < 0.1 &&
        Math.abs(nextCar.position.x - nextCar.userData.targetX) < 0.1
      ) {
        currentCar.position.x = currentCar.userData.targetX;
        nextCar.position.x = nextCar.userData.targetX;
        currentCarIndex = switchTo;
        isSwitching = false;

        if (currentCarIndex === 1) {
          getActiveGlass().forEach((g) => {
            if (!g.material) return;
            g.material.transparent = false;
            g.material.opacity = 1;
            g.material.color.set(0xffffff);
            g.material.needsUpdate = true;
          });
        }

        if (isConfigStarted) {
          updateCarInfo(currentCarIndex);
        }
      }
    }
  }

  line.position.set(0, 0.02, 0);

  if (camera.position.y < 0.3) {
    camera.position.y = 0.3;
  }

  controls.update();
  renderer.render(scene, camera);
}
animate();

/* === Resize + Orientation overlay === */

function checkOrientation() {
  const isPortrait = window.innerHeight > window.innerWidth;
  const isSmall = window.innerWidth < 900;
  if (isPortrait && isSmall) {
    rotateOverlay.classList.add("show");
  } else {
    rotateOverlay.classList.remove("show");
  }
}

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  checkOrientation();
});

window.addEventListener("orientationchange", checkOrientation);

// initial check
checkOrientation();
