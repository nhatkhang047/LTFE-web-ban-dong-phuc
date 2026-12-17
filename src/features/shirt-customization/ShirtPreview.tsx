import { useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react';
import type { createShirtScene } from './shirtScene';
import { defaultLogoOffset, hasArtwork, type LogoOffset, type ShirtLogos, type ShirtLogoPosition } from './shirtLogos';
import type { ShirtModel } from './shirtModels';

type ShirtScene = ReturnType<typeof createShirtScene>;
type LogoDrag = NonNullable<ReturnType<ShirtScene['startDrag']>>;

type Props = {
  canvas: RefObject<HTMLCanvasElement>;
  onReady: (ready: boolean) => void;
  onSideChange: (side: ShirtLogoPosition) => void;
  onDrag: (side: ShirtLogoPosition, offset: LogoOffset) => void;
  model: ShirtModel;
  color: string;
  logos: ShirtLogos;
  side: ShirtLogoPosition;
};

export default function ShirtPreview({ canvas, model, color, logos, side, onReady, onSideChange, onDrag }: Props) {
  const scene = useRef<ShirtScene | null>(null);
  const drag = useRef<{ pointerId: number; move: LogoDrag }>();
  const [sceneState, setSceneState] = useState({ model, status: 'loading' });
  const status = sceneState.model === model ? sceneState.status : 'loading';
  const [moveMode, setMoveMode] = useState(false);
  const [exportError, setExportError] = useState('');
  const canMove = moveMode && hasArtwork(logos, side);

  // Chỉ tải Three.js khi mở trang thiết kế.
  useEffect(() => {
    let closed = false;
    const element = canvas.current;
    function lost() {
      setSceneState({ model, status: 'error' });
    }
    function restored() {
      if (scene.current) setSceneState({ model, status: 'ready' });
    }
    element?.addEventListener('webglcontextlost', lost);
    element?.addEventListener('webglcontextrestored', restored);

    async function start() {
      try {
        const { createShirtScene } = await import('./shirtScene');
        if (closed || !canvas.current) return;
        scene.current = createShirtScene(canvas.current, model);
        setSceneState({ model, status: 'ready' });
      } catch {
        if (!closed) setSceneState({ model, status: 'error' });
      }
    }

    start();
    return () => {
      closed = true;
      element?.removeEventListener('webglcontextlost', lost);
      element?.removeEventListener('webglcontextrestored', restored);
      scene.current?.dispose();
      scene.current = null;
      drag.current = undefined;
    };
  }, [canvas, model]);

  useEffect(() => {
    if (status === 'ready') scene.current?.update(color, logos);
  }, [color, logos, sceneState, status]);

  useEffect(() => {
    drag.current = undefined;
    if (status === 'ready') {
      scene.current?.show(side);
      scene.current?.setMoveMode(canMove);
    }
    onReady(status === 'ready');
  }, [side, status, sceneState, onReady, canMove]);

  function changeView(position: ShirtLogoPosition) {
    onSideChange(position);
    scene.current?.show(position);
  }

  function startDrag(event: PointerEvent<HTMLCanvasElement>) {
    if (!canMove || !event.isPrimary || event.button !== 0) return;
    const offset = side === 'chest' ? logos.chestOffset : logos.backOffset;
    const size = side === 'chest' ? logos.chestSize : logos.backSize;
    const move = scene.current?.startDrag(side, event.clientX, event.clientY, offset ?? defaultLogoOffset, size ?? 100);
    if (!move) return;
    drag.current = { pointerId: event.pointerId, move };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLCanvasElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;
    const offset = drag.current.move(event.clientX, event.clientY);
    if (offset) onDrag(side, offset);
  }

  function stopDrag(event: PointerEvent<HTMLCanvasElement>) {
    if (drag.current?.pointerId === event.pointerId) drag.current = undefined;
  }

  async function download(bothSides: boolean) {
    const currentScene = scene.current;
    if (!currentScene) return;
    setExportError('');
    try {
      await currentScene.waitForImages();
      if (scene.current !== currentScene) return;
      currentScene.update(color, logos);
      const link = document.createElement('a');
      link.href = bothSides ? currentScene.saveBothSides() : currentScene.saveImage();
      link.download = bothSides ? 'verde-hai-mat.png' : 'verde.png';
      link.click();
    } catch {
      setExportError('Không thể tải ảnh thiết kế. Vui lòng thử lại.');
    }
  }

  return (
    <section className="shirt-view" aria-label="Xem trước áo">
      <div className="shirt-stage">
        <canvas
          ref={canvas}
          tabIndex={0}
          className={canMove ? 'shirt-drag-canvas' : undefined}
          aria-label="Áo 3D, dùng phím trái hoặc phải để xoay"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onLostPointerCapture={stopDrag}
          onPointerCancel={stopDrag}
          onPointerLeave={event => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) stopDrag(event);
          }}
          onPointerUp={stopDrag}
          onKeyDown={event => {
            if (canMove) return;
            if (event.key === 'ArrowLeft') scene.current?.rotate(-0.25);
            if (event.key === 'ArrowRight') scene.current?.rotate(0.25);
          }}
        />
        {status === 'loading' && <p role="status">Đang tải áo 3D…</p>}
        {status === 'error' && <p role="alert">Không thể xem áo 3D. Hãy thử trình duyệt hỗ trợ WebGL 2.</p>}
      </div>
      <div className="design-row">
        <button onClick={() => changeView('chest')}>Mặt trước</button>
        <button onClick={() => changeView('back')}>Mặt sau</button>
        <button onClick={() => setMoveMode(!moveMode)} aria-pressed={canMove}
          disabled={status !== 'ready' || !hasArtwork(logos, side)}>Kéo logo</button>
        <button onClick={() => download(false)} disabled={status !== 'ready'}>Tải góc hiện tại</button>
        <button onClick={() => download(true)} disabled={status !== 'ready'}>Tải ảnh hai mặt</button>
      </div>
      <p>{canMove ? 'Kéo hình hoặc chữ ngay trên áo. Bấm Kéo logo lần nữa để xoay áo.' : 'Kéo để xoay áo.'}</p>
      {exportError && <p role="alert">{exportError}</p>}
    </section>
  );
}
