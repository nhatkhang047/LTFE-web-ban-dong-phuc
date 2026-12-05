import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { useCart } from '@/features/cart/CartContext';
import ShirtPreview from '@/features/shirt-customization/ShirtPreview';
import LogoTextEditor from '@/features/shirt-customization/LogoTextEditor';
import {
  draftKey,
  firstColor,
  loadDraft,
  newDesign,
  shirtSizes,
} from '@/features/shirt-customization/designDraft';
import { findShirtModel, shirtModels } from '@/features/shirt-customization/shirtModels';
import {
  defaultLogoOffset,
  defaultLogoText,
  formatLogoMove,
  hasArtwork,
  logoList,
  logoMoveLimit,
  readLogo,
  type LogoOffset,
  type LogoText,
  type ShirtLogos,
  type ShirtLogoPosition,
} from '@/features/shirt-customization/shirtLogos';
import { formatCartPrice } from '@/utils/cart';
import { PATHS } from '@/router/paths';
import type { CartItem } from '@/types/cart';
import './DesignPage.scss';

const shirtColorOptions = [
  firstColor,
  '#f1eee4',
  '#343b3b',
  '#28364b',
  '#74856b',
  '#a75148',
  '#91b5cb',
];

export default function DesignPage() {
  const cartContext = useCart();
  const location = useLocation();
  const editItemId = location.state?.itemId;

  let editingItem: CartItem | undefined = undefined;
  for (let index = 0; index < cartContext.items.length; index++) {
    const currentItem = cartContext.items[index];
    if (currentItem.id === editItemId && findShirtModel(currentItem.productId)) {
      editingItem = currentItem;
      break;
    }
  }

  if (editItemId && !editingItem) {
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

  return <DesignEditor key={location.key} cartItem={editingItem} />;
}

interface DesignEditorProps {
  cartItem?: CartItem;
}

function DesignEditor(props: DesignEditorProps) {
  const cartItem = props.cartItem;
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const navigate = useNavigate();
  const cartContext = useCart();

  const isEditing = Boolean(cartItem);
  const [initialDesign] = useState(function () {
    if (cartItem) {
      return newDesign(cartItem);
    }
    return loadDraft();
  });

  const [selectedModel, setSelectedModel] = useState(initialDesign.model);
  const [shirtColor, setShirtColor] = useState(initialDesign.color);
  const [logoData, setLogoData] = useState<ShirtLogos>(initialDesign.logos);
  const [logoPosition, setLogoPosition] = useState<ShirtLogoPosition>('chest');
  const [sizeCounts, setSizeCounts] = useState(initialDesign.counts);
  const [isPreviewReady, setIsPreviewReady] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [hasDraftError, setHasDraftError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isAdded, setIsAdded] = useState(false);

  let sizeKey: 'chestSize' | 'backSize' = 'backSize';
  let offsetKey: 'chestOffset' | 'backOffset' = 'backOffset';
  let textKey: 'chestText' | 'backText' = 'backText';
  let turnKey: 'chestTurn' | 'backTurn' = 'backTurn';

  if (logoPosition === 'chest') {
    sizeKey = 'chestSize';
    offsetKey = 'chestOffset';
    textKey = 'chestText';
    turnKey = 'chestTurn';
  }

  const currentLogo = logoData[logoPosition];

  const savedText = logoData[textKey];
  let currentText: LogoText = defaultLogoText;
  if (savedText) {
    currentText = savedText;
  }

  const savedLogoSize = logoData[sizeKey];
  let currentLogoSize = 100;
  if (savedLogoSize !== undefined) {
    currentLogoSize = savedLogoSize;
  }

  const savedLogoOffset = logoData[offsetKey];
  let currentLogoOffset: LogoOffset = defaultLogoOffset;
  if (savedLogoOffset) {
    currentLogoOffset = savedLogoOffset;
  }

  const savedLogoTurn = logoData[turnKey];
  let currentLogoTurn = 0;
  if (savedLogoTurn !== undefined) {
    currentLogoTurn = savedLogoTurn;
  }

  const foundShirt = findShirtModel(selectedModel);
  const currentShirt = foundShirt ? foundShirt : shirtModels[0];

  const sizeRowList: { size: string; quantity: number }[] = [];
  let totalQuantity = 0;
  let hasValidEachSize = true;

  for (let index = 0; index < shirtSizes.length; index++) {
    const sizeName = shirtSizes[index];
    const quantityValue = Number(sizeCounts[sizeName]);
    sizeRowList.push({
      size: sizeName,
      quantity: quantityValue,
    });

    if (!Number.isSafeInteger(quantityValue) || quantityValue < 0) {
      hasValidEachSize = false;
    } else {
      totalQuantity = totalQuantity + quantityValue;
    }
  }

  const totalPrice = totalQuantity * currentShirt.priceValue;
  const isValidOrder =
    hasValidEachSize && totalQuantity > 0 && Number.isSafeInteger(totalPrice);

  useEffect(function () {
    document.title = 'Tự thiết kế | VERDE';
  }, []);

  useEffect(
    function () {
      setIsAdded(false);
      setErrorMessage('');
    },
    [selectedModel, shirtColor, logoData, sizeCounts]
  );

  useEffect(
    function () {
      if (isEditing) {
        return;
      }

      try {
        const draftPayload = {
          model: selectedModel,
          color: shirtColor,
          logos: logoData,
          counts: sizeCounts,
        };
        window.localStorage.setItem(draftKey, JSON.stringify(draftPayload));
        setHasDraftError(false);
      } catch {
        setHasDraftError(true);
      }
    },
    [isEditing, selectedModel, shirtColor, logoData, sizeCounts]
  );

  function handleResetDesign() {
    let defaultDesign = newDesign();
    if (cartItem) {
      defaultDesign = initialDesign;
    }

    if (selectedModel !== defaultDesign.model) {
      setIsPreviewReady(false);
    }

    setSelectedModel(defaultDesign.model);
    setShirtColor(defaultDesign.color);
    setLogoData(defaultDesign.logos);
    setLogoPosition('chest');
    setSizeCounts(defaultDesign.counts);
  }

  function handleSelectModel(modelId: typeof selectedModel) {
    if (selectedModel === modelId) {
      return;
    }
    setIsPreviewReady(false);
    setSelectedModel(modelId);
  }

  function handleSelectLogo(logoValue?: string) {
    const hasTextContent = currentText.content.trim().length > 0;
    const keepLayout = Boolean(logoValue) || hasTextContent;

    setLogoData(function (previousLogos) {
      const nextLogos: ShirtLogos = {
        ...previousLogos,
        [logoPosition]: logoValue,
      };

      if (!hasTextContent) {
        nextLogos[sizeKey] = undefined;
      }
      if (!keepLayout) {
        nextLogos[offsetKey] = undefined;
        nextLogos[turnKey] = undefined;
      }

      return nextLogos;
    });
  }

  function handleChangeText(nextText: LogoText) {
    setLogoData(function (previousLogos) {
      return {
        ...previousLogos,
        [textKey]: nextText,
      };
    });
  }

  function handleEditVerdeText() {
    setLogoData(function (previousLogos) {
      return {
        ...previousLogos,
        [logoPosition]: undefined,
        [textKey]: {
          ...defaultLogoText,
          content: 'VERDE',
        },
      };
    });
  }

  function handleMoveLogo(axis: keyof LogoOffset, nextValue: number) {
    setLogoData(function (previousLogos) {
      const oldOffset = previousLogos[offsetKey]
        ? previousLogos[offsetKey]
        : defaultLogoOffset;

      return {
        ...previousLogos,
        [offsetKey]: {
          ...defaultLogoOffset,
          ...oldOffset,
          [axis]: nextValue,
        },
      };
    });
  }

  function handleDragLogo(position: ShirtLogoPosition, nextOffset: LogoOffset) {
    let targetOffsetKey: 'chestOffset' | 'backOffset' = 'backOffset';
    if (position === 'chest') {
      targetOffsetKey = 'chestOffset';
    }

    setLogoData(function (previousLogos) {
      const savedOffset = previousLogos[targetOffsetKey];
      const lastOffset = savedOffset ? savedOffset : defaultLogoOffset;

      if (nextOffset.left === lastOffset.left && nextOffset.top === lastOffset.top) {
        return previousLogos;
      }

      return {
        ...previousLogos,
        [targetOffsetKey]: nextOffset,
      };
    });
  }

  function handleResetLogoPosition() {
    setLogoData(function (previousLogos) {
      return {
        ...previousLogos,
        [offsetKey]: undefined,
        [turnKey]: undefined,
      };
    });
  }

  async function handleUploadLogoFile(file: File) {
    setIsAdded(false);
    setIsUploading(true);

    try {
      const uploadedImage = await readLogo(file);
      handleSelectLogo(uploadedImage);
    } catch (error) {
      let message = 'Không đọc được ảnh.';
      if (error instanceof Error) {
        message = error.message;
      }
      setErrorMessage(message);
    } finally {
      setIsUploading(false);
    }
  }

  function handleChangeSizeQuantity(sizeName: string, inputValue: string) {
    setSizeCounts(function (previousCounts) {
      return {
        ...previousCounts,
        [sizeName]: inputValue,
      };
    });
  }

  function handleAddToCart() {
    if (!isPreviewReady || !isValidOrder || isUploading) {
      return;
    }

    if (!previewCanvasRef.current) {
      return;
    }

    try {
      const thumbnailCanvas = document.createElement('canvas');
      thumbnailCanvas.width = 180;
      thumbnailCanvas.height = 180;

      const context2d = thumbnailCanvas.getContext('2d');
      if (context2d) {
        context2d.drawImage(previewCanvasRef.current, 0, 0, 180, 180);
      }

      const customProduct = {
        ...currentShirt,
        name: currentShirt.name + ' tự thiết kế',
        image: thumbnailCanvas.toDataURL(),
      };

      const cartEntries = [];
      for (let index = 0; index < sizeRowList.length; index++) {
        const row = sizeRowList[index];
        if (row.quantity > 0) {
          cartEntries.push({
            product: customProduct,
            shirtLogos: logoData,
            color: shirtColor,
            size: row.size,
            quantity: row.quantity,
          });
        }
      }

      if (cartItem) {
        cartContext.replaceItem(cartItem.id, cartEntries);
        navigate(PATHS.CART);
        return;
      }

      cartContext.addItems(cartEntries);
      setErrorMessage('');
      setIsAdded(true);
    } catch (error) {
      let message = 'Không lưu được thiết kế.';
      if (error instanceof Error) {
        message = error.message;
      }
      setErrorMessage(message);
    }
  }

  const isLogoCentered =
    currentLogoOffset.left === 0 &&
    currentLogoOffset.top === 0 &&
    currentLogoTurn === 0;

  let pageHeading = 'Tự thiết kế đồng phục';
  let submitButtonLabel = 'Thêm vào giỏ hàng';
  if (isEditing) {
    pageHeading = 'Chỉnh sửa thiết kế trong giỏ';
    submitButtonLabel = 'Cập nhật giỏ hàng';
  }

  let draftStatusText = '';
  if (hasDraftError) {
    draftStatusText = 'Không thể lưu bản nháp trên trình duyệt này.';
  }

  return (
    <>
      <Header />
      <main className="design-page">
        <h1>{pageHeading}</h1>

        {isEditing ? (
          <Link to={PATHS.CART}>Quay lại giỏ hàng</Link>
        ) : (
          <p className="design-draft" role="status">
            {draftStatusText}
          </p>
        )}

        <div className="design-layout">
          <ShirtPreview
            canvas={previewCanvasRef}
            onReady={setIsPreviewReady}
            onSideChange={setLogoPosition}
            onDrag={handleDragLogo}
            model={selectedModel}
            color={shirtColor}
            logos={logoData}
            side={logoPosition}
          />

          <section className="design-options">
            <div className="design-row">
              <h2>Phom áo</h2>
              <button type="button" disabled={isUploading} onClick={handleResetDesign}>
                <i className="fa-solid fa-rotate-left"></i> Đặt lại
              </button>
            </div>

            <div className="design-row">
              {shirtModels.map(function (modelItem) {
                return (
                  <button
                    key={modelItem.id}
                    type="button"
                    disabled={isUploading}
                    aria-pressed={selectedModel === modelItem.id}
                    onClick={function () {
                      handleSelectModel(modelItem.id);
                    }}
                  >
                    {modelItem.name}
                  </button>
                );
              })}
            </div>

            <div>
              <h3>Màu áo · {shirtColor}</h3>
              <div className="design-row">
                {shirtColorOptions.map(function (colorHex) {
                  return (
                    <button
                      key={colorHex}
                      type="button"
                      className="shirt-color"
                      style={{ backgroundColor: colorHex }}
                      aria-label={'Màu ' + colorHex}
                      aria-pressed={shirtColor === colorHex}
                      onClick={function () {
                        setShirtColor(colorHex);
                      }}
                    />
                  );
                })}

                <label>
                  Màu khác{' '}
                  <input
                    type="color"
                    value={shirtColor}
                    onChange={function (event) {
                      setShirtColor(event.target.value);
                    }}
                  />
                </label>
              </div>
            </div>

            <fieldset disabled={isUploading}>
              <legend>Vị trí logo</legend>

              <div className="design-row">
                <button
                  type="button"
                  aria-pressed={logoPosition === 'chest'}
                  onClick={function () {
                    setLogoPosition('chest');
                  }}
                >
                  Ngực trái
                </button>
                <button
                  type="button"
                  aria-pressed={logoPosition === 'back'}
                  onClick={function () {
                    setLogoPosition('back');
                  }}
                >
                  Sau lưng
                </button>
              </div>

              <div className="design-row">
                {logoList.map(function (logoItem) {
                  return (
                    <button
                      key={logoItem.id}
                      type="button"
                      aria-pressed={currentLogo === logoItem.id}
                      onClick={function () {
                        handleSelectLogo(logoItem.id);
                      }}
                    >
                      {logoItem.name}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={!currentLogo}
                  onClick={function () {
                    handleSelectLogo(undefined);
                  }}
                >
                  Xóa logo
                </button>
              </div>

              <label className="design-file">
                <i className="fa-solid fa-upload"></i>{' '}
                {isUploading ? 'Đang đọc ảnh…' : 'Tải logo riêng · PNG, JPG, WebP đến 5 MB'}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={function (event) {
                    const selectedFile = event.target.files?.[0];
                    if (selectedFile) {
                      handleUploadLogoFile(selectedFile);
                    }
                    event.target.value = '';
                  }}
                />
              </label>

              {currentLogo === 'verde' && !currentText.content.trim() ? (
                <div>
                  <button type="button" onClick={handleEditVerdeText}>
                    Sửa chữ VERDE
                  </button>
                </div>
              ) : null}

              <LogoTextEditor text={currentText} onChange={handleChangeText} />

              {hasArtwork(logoData, logoPosition) ? (
                <>
                  <label>
                    Kích thước hình và chữ · {currentLogoSize}%
                    <input
                      type="range"
                      min="40"
                      max="100"
                      value={currentLogoSize}
                      onChange={function (event) {
                        setLogoData({
                          ...logoData,
                          [sizeKey]: Number(event.target.value),
                        });
                      }}
                    />
                  </label>

                  <label>
                    Ngang · {formatLogoMove(currentLogoOffset.left, 'Trái', 'Phải')}
                    <input
                      type="range"
                      min={-logoMoveLimit}
                      max={logoMoveLimit}
                      value={currentLogoOffset.left}
                      aria-label="Di chuyển logo theo chiều ngang"
                      aria-valuetext={formatLogoMove(currentLogoOffset.left, 'Trái', 'Phải')}
                      onChange={function (event) {
                        handleMoveLogo('left', event.target.valueAsNumber);
                      }}
                    />
                  </label>

                  <label>
                    Dọc · {formatLogoMove(currentLogoOffset.top, 'Lên', 'Xuống')}
                    <input
                      type="range"
                      min={-logoMoveLimit}
                      max={logoMoveLimit}
                      value={currentLogoOffset.top}
                      aria-label="Di chuyển logo theo chiều dọc"
                      aria-valuetext={formatLogoMove(currentLogoOffset.top, 'Lên', 'Xuống')}
                      onChange={function (event) {
                        handleMoveLogo('top', event.target.valueAsNumber);
                      }}
                    />
                  </label>

                  <label>
                    Xoay hình và chữ · {currentLogoTurn}°
                    <input
                      type="range"
                      min="-180"
                      max="180"
                      value={currentLogoTurn}
                      aria-label="Góc xoay logo"
                      onChange={function (event) {
                        setLogoData({
                          ...logoData,
                          [turnKey]: event.target.valueAsNumber,
                        });
                      }}
                    />
                  </label>

                  <div>
                    <button
                      type="button"
                      disabled={isLogoCentered}
                      onClick={handleResetLogoPosition}
                    >
                      Đặt lại vị trí logo
                    </button>
                  </div>
                </>
              ) : null}
            </fieldset>

            <fieldset>
              <legend>Số lượng theo kích cỡ</legend>
              <div className="design-size-list">
                {shirtSizes.map(function (sizeName) {
                  return (
                    <label key={sizeName}>
                      {sizeName}
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={sizeCounts[sizeName]}
                        aria-label={'Số lượng cỡ ' + sizeName}
                        onChange={function (event) {
                          handleChangeSizeQuantity(sizeName, event.target.value);
                        }}
                      />
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="design-row">
              <span>
                {isValidOrder
                  ? totalQuantity + ' áo'
                  : 'Nhập số lượng nguyên cho ít nhất một cỡ áo.'}
              </span>
              <strong>{isValidOrder ? formatCartPrice(totalPrice) : '—'}</strong>
            </div>

            <button
              type="button"
              className="design-add"
              disabled={!isPreviewReady || isUploading || !isValidOrder}
              onClick={handleAddToCart}
            >
              <i className="fa-solid fa-bag-shopping"></i> {submitButtonLabel}
            </button>

            {errorMessage ? <p role="alert">{errorMessage}</p> : null}
            {isAdded ? (
              <p role="status">
                Đã thêm áo. <Link to="/gio-hang">Xem giỏ hàng</Link>
              </p>
            ) : null}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
