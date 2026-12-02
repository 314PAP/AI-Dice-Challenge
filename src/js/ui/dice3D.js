import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const PIP_LAYOUTS = {
    1: [[0.5, 0.5]],
    2: [[0.28, 0.28], [0.72, 0.72]],
    3: [[0.26, 0.26], [0.5, 0.5], [0.74, 0.74]],
    4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
    5: [[0.26, 0.26], [0.74, 0.26], [0.5, 0.5], [0.26, 0.74], [0.74, 0.74]],
    6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]]
};

const FACE_ROTATIONS = {
    1: { x: 0, y: 0 },
    2: { x: 0, y: -Math.PI / 2 },
    3: { x: Math.PI / 2, y: 0 },
    4: { x: -Math.PI / 2, y: 0 },
    5: { x: 0, y: Math.PI / 2 },
    6: { x: 0, y: Math.PI }
};

function createFaceTexture(num, bgHex, pipHex, edgeHex) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 256);

    // Svítící neonový rámeček přímo na textuře stěny
    ctx.strokeStyle = edgeHex;
    ctx.shadowColor = edgeHex;
    ctx.shadowBlur = 16;
    ctx.lineWidth = 8;
    ctx.strokeRect(12, 12, 232, 232);

    ctx.shadowColor = pipHex;
    ctx.shadowBlur = 22;
    ctx.fillStyle = pipHex;

    for (const [px, py] of PIP_LAYOUTS[num]) {
        ctx.beginPath();
        ctx.arc(px * 256, py * 256, 22, 0, Math.PI * 2);
        ctx.fill();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

export function createThreeDiceCanvas(value, selected = false, isSaved = false) {
    const size = 82;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 3.1);

    // 3D neonové nasvícení pro zaoblené hrany
    scene.add(new THREE.AmbientLight(0x162447, 2.2));
    const keyLight = new THREE.DirectionalLight(selected ? 0x39ff14 : isSaved ? 0xff00ff : 0x00f0ff, 3.2);
    keyLight.position.set(2.5, 3, 3.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff00ff, 1.4);
    rimLight.position.set(-2.5, -2, 1.5);
    scene.add(rimLight);

    const bgHex = selected ? '#0a2920' : isSaved ? '#230836' : '#081230';
    const pipHex = selected ? '#39ff14' : isSaved ? '#ff66ff' : '#39ff14';
    const edgeHex = selected ? '#39ff14' : isSaved ? '#ff00ff' : '#00f0ff';

    const faceNums = [2, 5, 4, 3, 1, 6];
    const materials = faceNums.map(n => {
        const tex = createFaceTexture(n, bgHex, pipHex, edgeHex);
        return new THREE.MeshStandardMaterial({
            map: tex,
            emissive: new THREE.Color(0xffffff),
            emissiveMap: tex,
            emissiveIntensity: 0.9,
            roughness: 0.22,
            metalness: 0.35
        });
    });

    const geo = new RoundedBoxGeometry(1, 1, 1, 4, 0.14);
    const cube = new THREE.Mesh(geo, materials);
    scene.add(cube);

    if (value === '?') {
        const animate = () => {
            if (!renderer.domElement.isConnected) {
                renderer.dispose();
                return;
            }
            cube.rotation.x += 0.14;
            cube.rotation.y += 0.18;
            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    } else {
        const rot = FACE_ROTATIONS[value] || FACE_ROTATIONS[1];
        cube.rotation.x = rot.x + 0.22;
        cube.rotation.y = rot.y - 0.24;
        renderer.render(scene, camera);
    }

    renderer.domElement.className = 'dice-3d-canvas';
    return renderer.domElement;
}
