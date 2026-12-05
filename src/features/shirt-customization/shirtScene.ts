import {
  CanvasTexture, DirectionalLight, DoubleSide,
  Euler, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PerspectiveCamera, Plane, Raycaster, Scene, SRGBColorSpace, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { createTorso, createSleeve, createSeam, connectRings, createFrontDetails } from './shirtShape';
import type { ShirtModel } from './shirtModels';
import {
  defaultLogoOffset, logoFonts, logoMoveLimit,
  type LogoOffset, type LogoText, type ShirtLogo, type ShirtLogoPosition, type ShirtLogos,
} from './shirtLogos';

// Kích thước logo và khoảng di chuyển cho từng mặt, theo đơn vị của mô hình.
const frontAreas = {
  'custom-tshirt': { x: 0.28, y: 0.42, z: 0.23, logoWidth: 0.26, moveAcross: 0.12, moveUp: 0.14, moveDown: 0.24 },
  'custom-polo': { x: 0.33, y: 0.42, z: 0.23, logoWidth: 0.24, moveAcross: 0.09, moveUp: 0.09, moveDown: 0.24 },
  'custom-jacket': { x: 0.34, y: 0.37, z: 0.23, logoWidth: 0.23, moveAcross: 0.09, moveUp: 0.15, moveDown: 0.32 },
};

const backAreas = {
  'custom-tshirt': { x: 0, y: 0.45, z: -0.24, logoWidth: 0.61, moveAcross: 0.15, moveUp: 0.09, moveDown: 0.27 },
  'custom-polo': { x: 0, y: 0.40, z: -0.24, logoWidth: 0.54, moveAcross: 0.16, moveUp: 0.15, moveDown: 0.28 },
  'custom-jacket': { x: 0, y: 0.36, z: -0.24, logoWidth: 0.66, moveAcross: 0.12, moveUp: 0.13, moveDown: 0.30 },
};

function drawLogo(context: CanvasRenderingContext2D, logo: string) {
  if (logo === 'verde') {
    context.font = 'bold 54px system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText('VERDE', 128, 128, 224);
    return;
  }

  context.beginPath();
  if (logo === 'leaf') {
    context.moveTo(53, 203);
    context.bezierCurveTo(34, 91, 118, 46, 209, 47);
    context.bezierCurveTo(213, 140, 156, 207, 76, 197);
    context.quadraticCurveTo(105, 151, 159, 100);
    context.quadraticCurveTo(91, 137, 53, 203);
  } else {
    for (let index = 0; index < 10; index++) {
      const angle = index * Math.PI / 5 - Math.PI / 2;
      const radius = index % 2 === 0 ? 99 : 43;
      context.lineTo(128 + radius * Math.cos(angle), 128 + radius * Math.sin(angle));
    }
  }
  context.closePath();
  context.fill();
}

function drawText(context: CanvasRenderingContext2D, text: LogoText, hasLogo: boolean) {
  const content = text.content.trim();
  const weight = text.bold ? 'bold' : 'normal';
  const family = logoFonts[text.font].family;
  let fontSize = 54 * text.size / 100;
  context.font = weight + ' ' + fontSize + 'px ' + family;

  // Giảm cả chiều cao và chiều rộng để tên dài vẫn giữ tỉ lệ của chữ.
  const textWidth = context.measureText(content).width;
  if (textWidth > 244) {
    fontSize *= 244 / textWidth;
    context.font = weight + ' ' + fontSize + 'px ' + family;
  }
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = text.color;
  context.fillText(content, 128, hasLogo ? 208 : 128);
}

export function createShirtScene(canvas: HTMLCanvasElement, model: ShirtModel) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.1, 20);
  const cameraDistance = model === 'custom-jacket' ? 4.8 : 4.45;
  camera.position.set(0.45, 0.20, cameraDistance);
  const logoAreas = { chest: frontAreas[model], back: backAreas[model] };

  // Cho phép kéo xoay, giữ áo trong khung nhìn.
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, -0.08, 0);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minPolarAngle = Math.PI * 0.31;
  controls.maxPolarAngle = Math.PI * 0.62;
  controls.rotateSpeed = 0.75;
  controls.update();

  scene.add(new HemisphereLight(0xfff9eb, 0x777f77, 1.8));
  const keyLight = new DirectionalLight(0xfffaf2, 2);
  keyLight.position.set(-3, 4, 5);
  scene.add(keyLight);
  const backLight = new DirectionalLight(0xe7efff, 1.55);
  backLight.position.set(3, 3, -5);
  scene.add(backLight);

  // Thân áo, cổ, gấu và hai tay dùng chung màu vải.
  const fabric = new MeshStandardMaterial({ roughness: 0.95, side: DoubleSide });
  const trim = new MeshStandardMaterial({ roughness: 0.92, side: DoubleSide });
  const torsoRings = createTorso(model);
  const torso = new Mesh(connectRings(torsoRings), fabric);
  const hem = createSeam(torsoRings[0], 0.012, trim);
  const collar = createSeam(torsoRings[torsoRings.length - 1], model === 'custom-jacket' ? 0.045 : 0.026, trim);
  scene.add(torso, hem, collar);
  for (const side of [-1, 1]) {
    const sleeveRings = createSleeve(side, model);
    scene.add(new Mesh(connectRings(sleeveRings, side === 1), fabric));
    scene.add(createSeam(sleeveRings[sleeveRings.length - 1], model === 'custom-tshirt' ? 0.014 : 0.027, trim));
  }
  for (const detail of createFrontDetails(model, trim)) scene.add(detail);

  // Chiếu cả vùng in lên áo. Khi di chuyển logo, chỉ cần vẽ lại ảnh trong vùng đó.
  function createLogoMesh(position: ShirtLogoPosition, turn: number) {
    const area = logoAreas[position];
    const width = area.logoWidth + 2 * area.moveAcross;
    const height = area.logoWidth + area.moveUp + area.moveDown;
    const center = new Vector3(area.x, area.y + (area.moveUp - area.moveDown) / 2, area.z);
    return new Mesh(
      new DecalGeometry(torso, center, new Euler(0, turn, 0), new Vector3(width, height, 0.30)),
      new MeshBasicMaterial({ transparent: true, alphaTest: 0.04, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }),
    );
  }

  const decals = {
    chest: createLogoMesh('chest', 0),
    back: createLogoMesh('back', Math.PI),
  };
  scene.add(decals.chest, decals.back);

  function render() {
    renderer.render(scene, camera);
  }

  const currentImage: Partial<Record<ShirtLogoPosition, HTMLImageElement>> = {};

  function verticalMove(position: ShirtLogoPosition, offset: number) {
    const area = logoAreas[position];
    return offset / logoMoveLimit * (offset < 0 ? area.moveUp : area.moveDown);
  }

  function setLogo(position: ShirtLogoPosition, logo: ShirtLogo | undefined, size: number, ink: string, offset: LogoOffset, turn: number, text?: LogoText) {
    const decal = decals[position];
    decal.material.map?.dispose();
    decal.material.map = null;
    decal.visible = false;
    const printedText = text?.content.trim() ? text : undefined;
    if (!logo && !printedText) {
      delete currentImage[position];
      return;
    }

    const artwork = document.createElement('canvas');
    artwork.width = 512;
    artwork.height = 512;
    const context = artwork.getContext('2d');
    if (!context) return;

    const area = logoAreas[position];
    const width = area.logoWidth + 2 * area.moveAcross;
    const height = area.logoWidth + area.moveUp + area.moveDown;
    const logoWidth = area.logoWidth * size / 100;
    const moveX = offset.left / logoMoveLimit * area.moveAcross;
    const moveY = verticalMove(position, offset.top);
    const left = width / 2 + moveX - logoWidth / 2;
    const top = area.logoWidth / 2 + area.moveUp + moveY - logoWidth / 2;

    // Đổi từ tọa độ trên áo sang pixel của ảnh.
    context.translate(left * artwork.width / width, top * artwork.height / height);
    context.scale(logoWidth * artwork.width / width / 256, logoWidth * artwork.height / height / 256);
    if (turn) {
      const angle = turn * Math.PI / 180;
      // Giữ hình đã xoay trong vùng in ở cả biên của thanh trượt.
      const scale = 1 / (Math.abs(Math.cos(angle)) + Math.abs(Math.sin(angle)));
      context.translate(128, 128);
      context.rotate(angle);
      context.scale(scale, scale);
      context.translate(-128, -128);
    }

    function showLogo() {
      if (context && printedText) drawText(context, printedText, Boolean(logo));
      const texture = new CanvasTexture(artwork);
      texture.colorSpace = SRGBColorSpace;
      decal.material.map = texture;
      decal.material.needsUpdate = true;
      decal.visible = true;
      render();
    }

    // Giữ phần trên cho hình khi có dòng chữ ở bên dưới.
    const imageSize = printedText ? 162 : 256;
    const imageLeft = (256 - imageSize) / 2;
    if (logo?.startsWith('data:image/')) {
      let image = currentImage[position];
      if (!image || image.src !== logo) {
        image = new Image();
        currentImage[position] = image;
        image.src = logo;
      }
      const logoImage = image;
      function drawImage() {
        if (!context || currentImage[position] !== logoImage) return;
        context.drawImage(logoImage, imageLeft, 0, imageSize, imageSize);
        showLogo();
      }
      if (logoImage.complete && logoImage.naturalWidth > 0) {
        drawImage();
      } else {
        logoImage.onload = drawImage;
      }
    } else {
      delete currentImage[position];
      if (logo) {
        context.save();
        context.translate(imageLeft, 0);
        context.scale(imageSize / 256, imageSize / 256);
        context.fillStyle = ink;
        drawLogo(context, logo);
        context.restore();
      }
      showLogo();
    }
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (clientWidth && clientHeight) {
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      render();
    }
  }

  controls.addEventListener('change', render);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  function startDrag(position: ShirtLogoPosition, x: number, y: number, offset: LogoOffset, size: number) {
    const area = logoAreas[position];
    const plane = new Plane(new Vector3(0, 0, 1), -area.z);
    const ray = new Raycaster();
    const direction = position === 'back' ? -1 : 1;

    function pointOnShirt(x: number, y: number) {
      const rect = canvas.getBoundingClientRect();
      const pointer = new Vector2(2 * (x - rect.left) / rect.width - 1, 1 - 2 * (y - rect.top) / rect.height);
      ray.setFromCamera(pointer, camera);
      return ray.ray.intersectPlane(plane, new Vector3());
    }

    const start = pointOnShirt(x, y);
    const logoX = offset.left / logoMoveLimit * area.moveAcross;
    const logoY = verticalMove(position, offset.top);
    const radius = area.logoWidth * size / 200 + 0.05;
    if (!start || Math.abs((start.x - area.x) * direction - logoX) > radius
      || Math.abs(area.y - start.y - logoY) > radius) return;

    function limit(value: number) {
      return Math.round(Math.max(-logoMoveLimit, Math.min(logoMoveLimit, value)));
    }

    return (x: number, y: number) => {
      const point = pointOnShirt(x, y);
      if (!point) return;
      const left = logoX + (point.x - start.x) * direction;
      const top = logoY + start.y - point.y;
      const travel = top < 0 ? area.moveUp : area.moveDown;
      return { left: limit(left / area.moveAcross * logoMoveLimit), top: limit(top / travel * logoMoveLimit) };
    };
  }

  function saveBothSides() {
    const output = document.createElement('canvas');
    const size = canvas.height;
    const labelHeight = Math.round(size * 0.09);
    output.width = size * 2;
    output.height = size + labelHeight;
    const context = output.getContext('2d');
    if (!context) throw new Error('Không thể tạo ảnh thiết kế.');
    context.fillStyle = '#f2f5f1';
    context.fillRect(0, 0, output.width, output.height);

    const exportCamera = camera.clone();
    try {
      for (const index of [0, 1]) {
        const direction = index === 0 ? 1 : -1;
        exportCamera.position.set(0, 0.08, cameraDistance * direction);
        exportCamera.lookAt(controls.target);
        renderer.render(scene, exportCamera);
        context.drawImage(canvas, index * size, 0, size, size);
      }
    } finally {
      render();
    }
    context.font = '600 ' + Math.round(labelHeight * 0.46) + 'px Arial, sans-serif';
    context.textAlign = 'center';
    context.fillStyle = '#263b32';
    context.fillText('Mặt trước', size / 2, size + labelHeight * 0.46);
    context.fillText('Mặt sau', size * 1.5, size + labelHeight * 0.46);
    return output.toDataURL('image/png');
  }

  return {
    update(color: string, logos: ShirtLogos) {
      fabric.color.set(color || '#f1eee4');
      trim.color.copy(fabric.color).multiplyScalar(0.80);
      const { r, g, b } = fabric.color;
      const ink = 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.30 ? '#213b32' : '#fff7e6';
      setLogo('chest', logos.chest, logos.chestSize ?? 100, ink, logos.chestOffset ?? defaultLogoOffset, logos.chestTurn ?? 0, logos.chestText);
      setLogo('back', logos.back, logos.backSize ?? 100, ink, logos.backOffset ?? defaultLogoOffset, logos.backTurn ?? 0, logos.backText);
      render();
    },
    show(position: ShirtLogoPosition) {
      camera.position.set(0, 0.08, position === 'back' ? -cameraDistance : cameraDistance);
      controls.update();
    },
    rotate(angle: number) {
      controls.rotateLeft(angle);
    },
    setMoveMode(enabled: boolean) {
      controls.enabled = !enabled;
    },
    startDrag,
    saveBothSides,
    async waitForImages() {
      const images = Object.values(currentImage);
      await Promise.all(images.map(image => image.decode()));
    },
    saveImage() {
      render();
      return canvas.toDataURL('image/png');
    },
    dispose() {
      delete currentImage.chest;
      delete currentImage.back;
      observer.disconnect();
      controls.removeEventListener('change', render);
      controls.dispose();
      scene.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
        }
      });
      fabric.dispose();
      trim.dispose();
      decals.chest.material.dispose();
      decals.back.material.dispose();
      decals.chest.material.map?.dispose();
      decals.back.material.map?.dispose();
      renderer.dispose();
    },
  };
}
