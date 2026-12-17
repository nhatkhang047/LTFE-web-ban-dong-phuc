import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { useCart } from '@/features/cart/CartContext';
import ShirtPreview from '@/features/shirt-customization/ShirtPreview';
import LogoTextEditor from '@/features/shirt-customization/LogoTextEditor';
import { draftKey, firstColor, loadDraft, newDesign, shirtSizes } from '@/features/shirt-customization/designDraft';
import { findShirtModel, shirtModels } from '@/features/shirt-customization/shirtModels';
import {
  defaultLogoOffset, defaultLogoText, formatLogoMove, hasArtwork, logoList, logoMoveLimit, readLogo,
  type LogoOffset, type LogoText, type ShirtLogos, type ShirtLogoPosition,
} from '@/features/shirt-customization/shirtLogos';
import { formatCartPrice } from '@/utils/cart';
import { PATHS } from '@/router/paths';
import type { CartItem } from '@/types/cart';
import './DesignPage.scss';

const colors = [firstColor, '#f1eee4', '#343b3b', '#28364b', '#74856b', '#a75148', '#91b5cb'];

export default function DesignPage() {
  const { items } = useCart();
  const location = useLocation();
  const itemId = location.state?.itemId;
  const item = items.find(item => item.id === itemId && findShirtModel(item.productId));

  if (itemId && !item) {
    return (
      <>
        <Header />
        <main className="design-page">
          <h1>Thiết kế không còn trong giỏ</h1>
          <Link to={PATHS.CART}>Quay lại giỏ hàng</Link>
        </main>
        <Footer />
      </>
    );
  }
  return <DesignEditor key={location.key} item={item} />;
}

function DesignEditor({ item }: { item?: CartItem }) {
  const preview = useRef<HTMLCanvasElement>(null);
  const navigate = useNavigate();
  const { addItems, replaceItem } = useCart();
  const editing = Boolean(item);
  const [initialDesign] = useState(() => item ? newDesign(item) : loadDraft());
  const [model, setModel] = useState(initialDesign.model);
  const [color, setColor] = useState(initialDesign.color);
  const [logos, setLogos] = useState<ShirtLogos>(initialDesign.logos);
  const [side, setSide] = useState<ShirtLogoPosition>('chest');
  const [counts, setCounts] = useState(initialDesign.counts);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [draftError, setDraftError] = useState(false);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  const logo = logos[side];
  const sizeKey = side === 'chest' ? 'chestSize' : 'backSize';
  const offsetKey = side === 'chest' ? 'chestOffset' : 'backOffset';
  const textKey = side === 'chest' ? 'chestText' : 'backText';
  const turnKey = side === 'chest' ? 'chestTurn' : 'backTurn';
  const text = logos[textKey] ?? defaultLogoText;
  const logoSize = logos[sizeKey] ?? 100;
  const logoOffset = logos[offsetKey] ?? defaultLogoOffset;
  const logoTurn = logos[turnKey] ?? 0;
  const shirt = findShirtModel(model) ?? shirtModels[0];
  const sizes = shirtSizes.map(size => ({ size, quantity: Number(counts[size]) }));
  const count = sizes.reduce((sum, row) => sum + row.quantity, 0);
  const total = count * shirt.priceValue;
  const validCount = sizes.every(row => Number.isSafeInteger(row.quantity) && row.quantity >= 0)
    && count > 0 && Number.isSafeInteger(total);

  useEffect(() => {
    document.title = 'Tự thiết kế | VERDE';
  }, []);

  useEffect(() => {
    setAdded(false);
    setError('');
  }, [model, color, logos, counts]);

  useEffect(() => {
    if (editing) return;
    try {
      window.localStorage.setItem(draftKey, JSON.stringify({ model, color, logos, counts }));
      setDraftError(false);
    } catch {
      setDraftError(true);
    }
  }, [editing, model, color, logos, counts]);

  function reset() {
    const design = item ? initialDesign : newDesign();
    if (model !== design.model) setReady(false);
    setModel(design.model);
    setColor(design.color);
    setLogos(design.logos);
    setSide('chest');
    setCounts(design.counts);
  }

  function chooseLogo(value?: string) {
    const keepLayout = value || text.content.trim();
    setLogos(current => ({
      ...current,
      [side]: value,
      [sizeKey]: text.content.trim() ? current[sizeKey] : undefined,
      [offsetKey]: keepLayout ? current[offsetKey] : undefined,
      [turnKey]: keepLayout ? current[turnKey] : undefined,
    }));
  }

  function changeText(nextText: LogoText) {
    setLogos(current => ({ ...current, [textKey]: nextText }));
  }

  function editVerde() {
    setLogos(current => ({ ...current, [side]: undefined, [textKey]: { ...defaultLogoText, content: 'VERDE' } }));
  }

  function moveLogo(axis: keyof LogoOffset, value: number) {
    setLogos(current => ({
      ...current,
      [offsetKey]: { ...defaultLogoOffset, ...current[offsetKey], [axis]: value },
    }));
  }

  function dragLogo(position: ShirtLogoPosition, offset: LogoOffset) {
    const key = position === 'chest' ? 'chestOffset' : 'backOffset';
    setLogos(current => {
      const last = current[key] ?? defaultLogoOffset;
      if (offset.left === last.left && offset.top === last.top) return current;
      return { ...current, [key]: offset };
    });
  }

  async function upload(file: File) {
    setAdded(false);
    setBusy(true);
    try {
      const image = await readLogo(file);
      chooseLogo(image);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Không đọc được ảnh.');
    } finally {
      setBusy(false);
    }
  }

  function addToCart() {
    if (!ready || !validCount || busy) return;
    try {
      // Lưu ảnh nhỏ của góc đang xem để hiển thị trong giỏ hàng.
      const canvas = document.createElement('canvas');
      canvas.width = 180;
      canvas.height = 180;
      if (!preview.current) return;
      canvas.getContext('2d')?.drawImage(preview.current, 0, 0, 180, 180);
      const product = { ...shirt, name: shirt.name + ' tự thiết kế', image: canvas.toDataURL() };
      const entries = sizes.filter(row => row.quantity > 0).map(row => ({
        product, shirtLogos: logos, color, size: row.size, quantity: row.quantity,
      }));
      if (item) {
        replaceItem(item.id, entries);
        navigate(PATHS.CART);
        return;
      }
      addItems(entries);
      setError('');
      setAdded(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Không lưu được thiết kế.');
    }
  }

  return (
    <>
      <Header />
      <main className="design-page">
        <h1>{editing ? 'Chỉnh sửa thiết kế trong giỏ' : 'Tự thiết kế đồng phục'}</h1>
        {editing ? <Link to={PATHS.CART}>Quay lại giỏ hàng</Link>
          : <p className="design-draft" role="status">{draftError ? 'Không thể lưu bản nháp trên trình duyệt này.' : 'Bản nháp được lưu trên thiết bị này.'}</p>}
        <div className="design-layout">
          <ShirtPreview canvas={preview} onReady={setReady} onSideChange={setSide} onDrag={dragLogo}
            model={model} color={color} logos={logos} side={side} />
          <section className="design-options">
            <div className="design-row">
              <h2>Phom áo</h2>
              <button disabled={busy} onClick={reset}>Đặt lại</button>
            </div>
            <div className="design-row">
              {shirtModels.map(shirt => (
                <button key={shirt.id} disabled={busy} aria-pressed={model === shirt.id} onClick={() => {
                  if (model === shirt.id) return;
                  setReady(false);
                  setModel(shirt.id);
                }}>{shirt.name}</button>
              ))}
            </div>
            <div>
              <h3>Màu áo · {color}</h3>
              <div className="design-row">
                {colors.map(item => (
                  <button key={item} className="shirt-color" style={{ backgroundColor: item }}
                    aria-label={'Màu ' + item} aria-pressed={color === item} onClick={() => setColor(item)} />
                ))}
                <label>Màu khác <input type="color" value={color} onChange={event => setColor(event.target.value)} /></label>
              </div>
            </div>
            <fieldset disabled={busy}>
              <legend>Vị trí logo</legend>
              <div className="design-row">
                <button aria-pressed={side === 'chest'} onClick={() => setSide('chest')}>Ngực trái</button>
                <button aria-pressed={side === 'back'} onClick={() => setSide('back')}>Sau lưng</button>
              </div>
              <div className="design-row">
                {logoList.map(item => (
                  <button key={item.id} aria-pressed={logo === item.id} onClick={() => chooseLogo(item.id)}>{item.name}</button>
                ))}
                <button disabled={!logo} onClick={() => chooseLogo()}>Xóa logo</button>
              </div>
              <label className="design-file">
                {busy ? 'Đang đọc ảnh…' : 'Tải logo riêng · PNG, JPG, WebP đến 5 MB'}
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={event => {
                  const file = event.target.files?.[0];
                  if (file) upload(file);
                  event.target.value = '';
                }} />
              </label>
              {logo === 'verde' && !text.content.trim() && (
                <div><button onClick={editVerde}>Sửa chữ VERDE</button></div>
              )}
              <LogoTextEditor text={text} onChange={changeText} />
              {hasArtwork(logos, side) && (
                <>
                  <label>Kích thước hình và chữ · {logoSize}%
                    <input type="range" min="40" max="100" value={logoSize}
                      onChange={event => setLogos({ ...logos, [sizeKey]: Number(event.target.value) })} />
                  </label>
                  <label>
                    Ngang · {formatLogoMove(logoOffset.left, 'Trái', 'Phải')}
                    <input type="range" min={-logoMoveLimit} max={logoMoveLimit} value={logoOffset.left}
                      aria-label="Di chuyển logo theo chiều ngang"
                      aria-valuetext={formatLogoMove(logoOffset.left, 'Trái', 'Phải')}
                      onChange={event => moveLogo('left', event.target.valueAsNumber)} />
                  </label>
                  <label>
                    Dọc · {formatLogoMove(logoOffset.top, 'Lên', 'Xuống')}
                    <input type="range" min={-logoMoveLimit} max={logoMoveLimit} value={logoOffset.top}
                      aria-label="Di chuyển logo theo chiều dọc"
                      aria-valuetext={formatLogoMove(logoOffset.top, 'Lên', 'Xuống')}
                      onChange={event => moveLogo('top', event.target.valueAsNumber)} />
                  </label>
                  <label>
                    Xoay hình và chữ · {logoTurn}°
                    <input type="range" min="-180" max="180" value={logoTurn} aria-label="Góc xoay logo"
                      onChange={event => setLogos({ ...logos, [turnKey]: event.target.valueAsNumber })} />
                  </label>
                  <div>
                    <button disabled={logoOffset.left === 0 && logoOffset.top === 0 && logoTurn === 0}
                      onClick={() => setLogos(current => ({ ...current, [offsetKey]: undefined, [turnKey]: undefined }))}>
                      Đặt lại vị trí logo
                    </button>
                  </div>
                </>
              )}
            </fieldset>
            <fieldset>
              <legend>Số lượng theo kích cỡ</legend>
              <div className="design-size-list">
                {shirtSizes.map(size => (
                  <label key={size}>
                    {size}
                    <input type="number" min="0" step="1" value={counts[size]} aria-label={'Số lượng cỡ ' + size}
                      onChange={event => setCounts({ ...counts, [size]: event.target.value })} />
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="design-row">
              <span>{validCount ? count + ' áo' : 'Nhập số lượng nguyên cho ít nhất một cỡ áo.'}</span>
              <strong>{validCount ? formatCartPrice(total) : '—'}</strong>
            </div>
            <button className="design-add" disabled={!ready || busy || !validCount} onClick={addToCart}>
              {editing ? 'Cập nhật giỏ hàng' : 'Thêm vào giỏ hàng'}
            </button>
            {error && <p role="alert">{error}</p>}
            {added && <p role="status">Đã thêm áo. <Link to="/gio-hang">Xem giỏ hàng</Link></p>}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
