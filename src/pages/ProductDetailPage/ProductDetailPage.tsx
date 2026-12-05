import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import ProductCard from '@/components/ProductCard';
import { useAuth } from '@/features/auth/AuthContext';
import { useCart } from '@/features/cart/CartContext';
import { getProductById, getRelatedProducts } from '@/api';
import { catalogProducts } from '@/mock/catalogProducts';
import { defaultProductReviews, type ProductReviewItem } from '@/mock/productReviews';
import { PATHS } from '@/router/paths';
import type { CatalogProduct } from '@/types/catalog';
import { formatCartPrice } from '@/utils/cart';
import './ProductDetailPage.scss';

const REVIEWS_STORAGE_PREFIX = 'verde_product_reviews_';

function loadProductReviews(productId: number): ProductReviewItem[] {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_PREFIX + productId);
    if (!raw) {
      return defaultProductReviews;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as ProductReviewItem[];
    }
    return defaultProductReviews;
  } catch {
    return defaultProductReviews;
  }
}

function saveProductReviews(productId: number, reviewList: ProductReviewItem[]) {
  try {
    window.localStorage.setItem(REVIEWS_STORAGE_PREFIX + productId, JSON.stringify(reviewList));
  } catch {
    return;
  }
}

function formatTodayDate() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = String(now.getFullYear());
  return day + '/' + month + '/' + year;
}

interface CartFeedback {
  type: 'success' | 'error';
  message: string;
  field?: 'size';
}

interface PriceTier {
  id: string;
  label: string;
  minQuantity: number;
  maxQuantity: number | null;
  discountPercent: number;
  unitPrice: number;
  note: string;
}

function getCategoryName(category: string) {
  if (category === 'polo') {
    return 'Áo Polo Đồng Phục';
  }
  if (category === 'tshirt') {
    return 'Áo Thun Đồng Phục';
  }
  if (category === 'shirt') {
    return 'Áo Sơ Mi Công Sở';
  }
  if (category === 'pants') {
    return 'Quần Đồng Phục';
  }
  if (category === 'jacket') {
    return 'Áo Khoác Đồng Phục';
  }
  if (category === 'apron') {
    return 'Tạp Dề Đồng Phục';
  }
  if (category === 'set') {
    return 'Bộ Đồng Phục';
  }
  return 'Đồng Phục VERDE';
}

function buildPriceTiers(basePrice: number): PriceTier[] {
  const tier2Price = Math.round((basePrice * 0.9) / 1000) * 1000;
  const tier3Price = Math.round((basePrice * 0.85) / 1000) * 1000;
  const tier4Price = Math.round((basePrice * 0.8) / 1000) * 1000;

  return [
    {
      id: 'retail',
      label: '1 – 19 áo',
      minQuantity: 1,
      maxQuantity: 19,
      discountPercent: 0,
      unitPrice: basePrice,
      note: 'Giá bán lẻ',
    },
    {
      id: 'small-team',
      label: '20 – 49 áo',
      minQuantity: 20,
      maxQuantity: 49,
      discountPercent: 10,
      unitPrice: tier2Price,
      note: 'Giảm 10%',
    },
    {
      id: 'medium-team',
      label: '50 – 99 áo',
      minQuantity: 50,
      maxQuantity: 99,
      discountPercent: 15,
      unitPrice: tier3Price,
      note: 'Giảm 15%',
    },
    {
      id: 'enterprise',
      label: '100+ áo',
      minQuantity: 100,
      maxQuantity: null,
      discountPercent: 20,
      unitPrice: tier4Price,
      note: 'Giá xưởng (-20%)',
    },
  ];
}

function createInitialSizeQuantities(sizeList: string[]): Record<string, number> {
  const result: Record<string, number> = {};
  for (let index = 0; index < sizeList.length; index++) {
    result[sizeList[index]] = 0;
  }
  return result;
}

function getDefaultActiveSize(sizeList: string[]): string {
  if (sizeList.includes('M')) {
    return 'M';
  }
  if (sizeList.length > 0) {
    return sizeList[0];
  }
  return '';
}

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const navigate = useNavigate();
  const cartContext = useCart();
  const { currentUser } = useAuth();
  const sizesRef = useRef<HTMLDivElement>(null);
  const reviewsSectionRef = useRef<HTMLElement>(null);

  const productId = Number(params.id);
  const initialProduct = catalogProducts.find(function (item) {
    return item.id === productId;
  }) || null;

  const [product, setProduct] = useState<CatalogProduct | null>(initialProduct);
  const [relatedProducts, setRelatedProducts] = useState<CatalogProduct[]>([]);
  const [selectedColor, setSelectedColor] = useState(initialProduct ? initialProduct.colors[0] || '' : '');
  const [activeSize, setActiveSize] = useState(function () {
    return initialProduct ? getDefaultActiveSize(initialProduct.sizes) : '';
  });
  const [sizeQuantities, setSizeQuantities] = useState<Record<string, number>>(function () {
    return initialProduct ? createInitialSizeQuantities(initialProduct.sizes) : {};
  });
  const [singleQuantity, setSingleQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(initialProduct ? initialProduct.images[0] || initialProduct.image : '');
  const [cartFeedback, setCartFeedback] = useState<CartFeedback | null>(null);
  const [reviews, setReviews] = useState<ProductReviewItem[]>(function () {
    return loadProductReviews(productId);
  });
  const [selectedStarFilter, setSelectedStarFilter] = useState<number>(0);
  const [reviewName, setReviewName] = useState<string>(currentUser ? currentUser.fullName : '');
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewComment, setReviewComment] = useState<string>('');
  const [reviewError, setReviewError] = useState<string>('');
  const [reviewSuccess, setReviewSuccess] = useState<string>('');

  useEffect(
    function () {
      let isActive = true;

      getProductById(productId).then(function (fetchedProduct) {
        if (!isActive) {
          return;
        }

        setProduct(fetchedProduct);
        if (fetchedProduct) {
          setSelectedColor(fetchedProduct.colors[0] || '');
          setActiveSize(getDefaultActiveSize(fetchedProduct.sizes));
          setSizeQuantities(createInitialSizeQuantities(fetchedProduct.sizes));
          setSingleQuantity(1);
          setSelectedImage(fetchedProduct.images[0] || fetchedProduct.image);
          setCartFeedback(null);
          setReviews(loadProductReviews(productId));
          setSelectedStarFilter(0);
          setReviewError('');
          setReviewSuccess('');

          getRelatedProducts(fetchedProduct.category, fetchedProduct.id).then(function (fetchedRelated) {
            if (isActive) {
              setRelatedProducts(fetchedRelated);
            }
          });
        } else {
          setRelatedProducts([]);
        }
      });

      return function () {
        isActive = false;
      };
    },
    [productId]
  );

  useEffect(
    function () {
      if (product) {
        document.title = product.name + ' | VERDE';
      }
    },
    [product]
  );

  if (!product) {
    return (
      <div className="product-detail-page">
        <Header />

        <main className="product-detail-not-found">
          <h1>Không tìm thấy sản phẩm</h1>
          <p>Sản phẩm bạn đang tìm kiếm không tồn tại.</p>
          <Link to="/san-pham">Quay lại cửa hàng</Link>
        </main>

        <Footer />
      </div>
    );
  }

  let productImages = [product.image];
  if (product.images.length > 0) {
    productImages = product.images;
  }

  let totalQuantity = singleQuantity;
  let selectedSizeCount = 0;

  if (product.sizes.length > 0) {
    totalQuantity = 0;
    for (let index = 0; index < product.sizes.length; index++) {
      const sizeName = product.sizes[index];
      const sizeQty = sizeQuantities[sizeName] || 0;
      if (sizeQty > 0) {
        totalQuantity = totalQuantity + sizeQty;
        selectedSizeCount = selectedSizeCount + 1;
      }
    }
  }

  const priceTierList = buildPriceTiers(product.priceValue);
  let activeTier = priceTierList[0];
  for (let index = 0; index < priceTierList.length; index++) {
    const tier = priceTierList[index];
    if (totalQuantity >= tier.minQuantity) {
      activeTier = tier;
    }
  }

  const currentUnitPrice = activeTier.unitPrice;
  const totalEstimatedPrice = currentUnitPrice * totalQuantity;
  const categoryName = getCategoryName(product.category);

  function addSelectedProductToCart() {
    if (!product) {
      return false;
    }

    if (product.colors.length > 0 && !product.colors.includes(selectedColor)) {
      setCartFeedback({
        type: 'error',
        message: 'Vui lòng chọn màu sắc sản phẩm.',
      });
      return false;
    }

    const cartProduct = {
      id: product.id,
      name: product.name,
      image: product.image,
      priceValue: currentUnitPrice,
    };

    const entriesToAdd = [];

    if (product.sizes.length > 0) {
      for (let index = 0; index < product.sizes.length; index++) {
        const sizeName = product.sizes[index];
        const sizeQty = sizeQuantities[sizeName] || 0;
        if (sizeQty > 0) {
          entriesToAdd.push({
            product: cartProduct,
            color: selectedColor,
            size: sizeName,
            quantity: sizeQty,
          });
        }
      }

      if (entriesToAdd.length === 0) {
        setCartFeedback({
          type: 'error',
          field: 'size',
          message: 'Vui lòng nhập số lượng cho ít nhất 1 kích thước sản phẩm.',
        });
        sizesRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
        return false;
      }
    } else {
      entriesToAdd.push({
        product: cartProduct,
        color: selectedColor,
        size: '',
        quantity: singleQuantity,
      });
    }

    try {
      cartContext.addItems(entriesToAdd);
      let successText = 'Đã thêm ' + totalQuantity + ' sản phẩm vào giỏ hàng.';
      if (entriesToAdd.length > 1) {
        successText =
          'Đã thêm ' +
          totalQuantity +
          ' sản phẩm (' +
          entriesToAdd.length +
          ' cỡ áo) vào giỏ hàng.';
      }
      setCartFeedback({
        type: 'success',
        message: successText,
      });
      return true;
    } catch (error) {
      let errorText = 'Không thể thêm vào giỏ hàng. Vui lòng thử lại.';
      if (error instanceof Error) {
        errorText = error.message;
      }
      setCartFeedback({ type: 'error', message: errorText });
      return false;
    }
  }

  function handleAddToCart() {
    addSelectedProductToCart();
  }

  function handleBuyNow() {
    if (addSelectedProductToCart()) {
      navigate('/thanh-toan');
    }
  }

  function handleColorChange(color: string) {
    setSelectedColor(color);
    setCartFeedback(null);
  }

  function handleSizeQuantityChange(sizeName: string, nextQuantity: number) {
    let safeQuantity = Math.floor(nextQuantity);
    if (!Number.isFinite(safeQuantity) || safeQuantity < 0) {
      safeQuantity = 0;
    }

    setActiveSize(sizeName);
    setSizeQuantities(function (previousMap) {
      return {
        ...previousMap,
        [sizeName]: safeQuantity,
      };
    });
    setCartFeedback(null);
  }

  function handleQuickAddToActiveSize(amountToAdd: number) {
    if (product && product.sizes.length > 0) {
      const targetSize = activeSize || getDefaultActiveSize(product.sizes);
      const currentQty = sizeQuantities[targetSize] || 0;
      handleSizeQuantityChange(targetSize, currentQty + amountToAdd);
      return;
    }

    setSingleQuantity(function (previousQty) {
      return previousQty + amountToAdd;
    });
    setCartFeedback(null);
  }

  function handleResetQuantities() {
    if (!product) {
      return;
    }
    setSizeQuantities(createInitialSizeQuantities(product.sizes));
    setSingleQuantity(1);
    setCartFeedback(null);
  }

  function handleSelectTier(minQuantity: number) {
    if (!product) {
      return;
    }

    if (product.sizes.length === 0) {
      setSingleQuantity(minQuantity);
      setCartFeedback(null);
      return;
    }

    const targetSize = activeSize || getDefaultActiveSize(product.sizes);
    const otherSizesTotal = totalQuantity - (sizeQuantities[targetSize] || 0);
    let nextQtyForActive = minQuantity - otherSizesTotal;
    if (nextQtyForActive < 1) {
      nextQtyForActive = minQuantity;
    }

    handleSizeQuantityChange(targetSize, nextQtyForActive);
  }

  function handleScrollToReviews() {
    reviewsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleSubmitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!product) {
      return;
    }

    const cleanName = reviewName.trim();
    const cleanComment = reviewComment.trim();

    if (!cleanName) {
      setReviewError('Vui lòng nhập tên của bạn để gửi đánh giá.');
      setReviewSuccess('');
      return;
    }

    if (cleanComment.length < 5) {
      setReviewError('Vui lòng nhập nội dung đánh giá ít nhất 5 ký tự.');
      setReviewSuccess('');
      return;
    }

    const newReview: ProductReviewItem = {
      id: 'review-' + Date.now(),
      name: cleanName,
      rating: reviewRating,
      date: formatTodayDate(),
      comment: cleanComment,
    };

    const nextReviews = [newReview, ...reviews];
    setReviews(nextReviews);
    saveProductReviews(product.id, nextReviews);
    setReviewComment('');
    setReviewRating(5);
    setReviewError('');
    setReviewSuccess('Cảm ơn bạn đã gửi đánh giá cho sản phẩm!');
  }

  let totalStars = 0;
  for (let index = 0; index < reviews.length; index++) {
    totalStars += reviews[index].rating;
  }
  const averageRating = reviews.length > 0 ? totalStars / reviews.length : product.rating;

  let filteredReviews = reviews;
  if (selectedStarFilter > 0) {
    filteredReviews = reviews.filter(function (item) {
      return item.rating === selectedStarFilter;
    });
  }

  return (
    <div className="product-detail-page">
      <Header />

      <main className="product-detail-main">
        <nav className="product-detail-breadcrumb">
          <Link to="/">Trang chủ</Link>
          <span>/</span>
          <Link to="/san-pham">Cửa hàng</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <section className="product-detail-content">
          <div className="product-detail-gallery">
            <div className="product-detail-gallery__main">
              <img src={selectedImage || product.image} alt={product.name} />
            </div>

            <div className="product-detail-gallery__thumbnails">
              {productImages.map(function (image, index) {
                let thumbClass = '';
                if (selectedImage === image) {
                  thumbClass = 'active';
                }

                return (
                  <button
                    key={index}
                    type="button"
                    className={thumbClass}
                    onClick={function () {
                      setSelectedImage(image);
                    }}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} />
                  </button>
                );
              })}
            </div>

            <div className="product-detail-trust-grid">
              <div className="trust-item">
                <i className="fa-solid fa-pen-ruler"></i>
                <span>Thiết kế mẫu 3D miễn phí</span>
              </div>
              <div className="trust-item">
                <i className="fa-solid fa-shield-halved"></i>
                <span>Bảo hành đường may 12 tháng</span>
              </div>
              <div className="trust-item">
                <i className="fa-solid fa-truck-fast"></i>
                <span>Giao hàng toàn quốc đúng hẹn</span>
              </div>
            </div>
          </div>

          <div className="product-detail-info">
            <div className="product-detail-badges">
              <span className="detail-badge detail-badge--category">{categoryName}</span>
              <span className="detail-badge detail-badge--b2b">
                <i className="fa-solid fa-check"></i>
                Nhận đặt may & in thêu logo
              </span>
            </div>

            <h1>{product.name}</h1>

            <div className="product-detail-info__rating">
              <span className="stars">
                {[1, 2, 3, 4, 5].map(function (starNumber) {
                  let starClass = 'fa-regular fa-star';
                  if (starNumber <= Math.round(averageRating)) {
                    starClass = 'fa-solid fa-star';
                  }
                  return <i key={starNumber} className={starClass}></i>;
                })}
              </span>
              <strong>{averageRating.toFixed(1)}/5</strong>
              <button
                type="button"
                className="rating-scroll-link"
                onClick={handleScrollToReviews}
              >
                ({reviews.length} đánh giá)
              </button>
            </div>

            <p className="product-detail-info__description">{product.description}</p>

            <div className="product-detail-price-box">
              <div className="price-current-row">
                <p className="product-detail-info__price">{formatCartPrice(currentUnitPrice)}</p>
                <span className="price-unit">/ sản phẩm</span>
                {activeTier.discountPercent > 0 && (
                  <span className="price-discount-tag">Tiết kiệm {activeTier.discountPercent}%</span>
                )}
              </div>

              <div className="price-tiers-section">
                <span className="price-tiers-title">
                  <i className="fa-solid fa-tags"></i>
                  Bảng giá ưu đãi đặt đồng phục theo số lượng (nhấn để chọn nhanh):
                </span>

                <div className="price-tiers-grid">
                  {priceTierList.map(function (tier) {
                    let tierClass = 'price-tier-card';
                    if (activeTier.id === tier.id) {
                      tierClass = 'price-tier-card active';
                    }

                    return (
                      <button
                        key={tier.id}
                        type="button"
                        className={tierClass}
                        onClick={function () {
                          handleSelectTier(tier.minQuantity);
                        }}
                      >
                        <span className="tier-range">{tier.label}</span>
                        <strong className="tier-price">{formatCartPrice(tier.unitPrice)}</strong>
                        <span className="tier-note">{tier.note}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="product-detail-option">
              <h3>
                Màu sắc:
                <span>{selectedColor}</span>
              </h3>

              <div className="product-detail-colors">
                {product.colors.map(function (color) {
                  let colorButtonClass = '';
                  if (selectedColor === color) {
                    colorButtonClass = 'active';
                  }

                  return (
                    <button
                      key={color}
                      type="button"
                      className={colorButtonClass}
                      style={{ backgroundColor: color }}
                      onClick={function () {
                        handleColorChange(color);
                      }}
                      aria-pressed={selectedColor === color}
                      aria-label={`Chọn màu ${color}`}
                      title={color}
                    />
                  );
                })}
              </div>
            </div>

            <div className="product-detail-option">
              <div className="product-size-header">
                <h3 id="product-size-label">Kích thước & Số lượng:</h3>
                <Link to={PATHS.SIZE_GUIDE} className="size-guide-link">
                  <i className="fa-solid fa-ruler-horizontal"></i>
                  <span>Bảng quy đổi kích cỡ & Chất liệu</span>
                </Link>
              </div>

              {product.sizes.length > 0 ? (
                <>
                  <div
                    className="compact-size-pills"
                    ref={sizesRef}
                    role="group"
                    aria-labelledby="product-size-label"
                    aria-describedby={cartFeedback?.field === 'size' ? 'product-cart-feedback' : undefined}
                  >
                    {product.sizes.map(function (sizeName) {
                      const sizeQty = sizeQuantities[sizeName] || 0;
                      let pillClass = 'size-pill-btn';
                      if (activeSize === sizeName) {
                        pillClass = 'size-pill-btn active';
                      } else if (sizeQty > 0) {
                        pillClass = 'size-pill-btn has-qty';
                      }

                      return (
                        <button
                          key={sizeName}
                          type="button"
                          className={pillClass}
                          aria-pressed={activeSize === sizeName}
                          onClick={function () {
                            setActiveSize(sizeName);
                            setCartFeedback(null);
                          }}
                        >
                          <span>{sizeName}</span>
                          {sizeQty > 0 ? (
                            <em className="size-pill-badge">{sizeQty}</em>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>

                  <div className="compact-qty-row">
                    <span className="compact-qty-label">SL cỡ {activeSize}:</span>
                    <div className="product-detail-quantity">
                      <button
                        type="button"
                        aria-label={'Giảm số lượng cỡ ' + activeSize}
                        disabled={(sizeQuantities[activeSize] || 0) <= 0}
                        onClick={function () {
                          handleSizeQuantityChange(activeSize, (sizeQuantities[activeSize] || 0) - 1);
                        }}
                      >
                        <i className="fa-solid fa-minus"></i>
                      </button>

                      <input
                        type="number"
                        className="compact-qty-input"
                        min={0}
                        step={1}
                        value={sizeQuantities[activeSize] || 0}
                        aria-label={'Số lượng cỡ ' + activeSize}
                        onChange={function (event) {
                          handleSizeQuantityChange(activeSize, Number(event.target.value));
                        }}
                      />

                      <button
                        type="button"
                        aria-label={'Tăng số lượng cỡ ' + activeSize}
                        onClick={function () {
                          handleSizeQuantityChange(activeSize, (sizeQuantities[activeSize] || 0) + 1);
                        }}
                      >
                        <i className="fa-solid fa-plus"></i>
                      </button>
                    </div>

                    <div className="quick-quantity-buttons">
                      <button
                        type="button"
                        onClick={function () {
                          handleQuickAddToActiveSize(10);
                        }}
                      >
                        +10
                      </button>
                      <button
                        type="button"
                        onClick={function () {
                          handleQuickAddToActiveSize(20);
                        }}
                      >
                        +20
                      </button>
                      <button
                        type="button"
                        onClick={function () {
                          handleQuickAddToActiveSize(50);
                        }}
                      >
                        +50
                      </button>
                    </div>
                  </div>

                  {selectedSizeCount > 0 ? (
                    <div className="selected-size-chips">
                      {product.sizes.map(function (sizeName) {
                        const qty = sizeQuantities[sizeName] || 0;
                        if (qty <= 0) {
                          return null;
                        }
                        return (
                          <span key={sizeName} className="selected-size-chip">
                            <button
                              type="button"
                              className="chip-select"
                              onClick={function () {
                                setActiveSize(sizeName);
                              }}
                            >
                              {sizeName} × {qty}
                            </button>
                            <button
                              type="button"
                              className="chip-remove"
                              aria-label={'Bỏ cỡ ' + sizeName}
                              onClick={function () {
                                handleSizeQuantityChange(sizeName, 0);
                              }}
                            >
                              <i className="fa-solid fa-xmark"></i>
                            </button>
                          </span>
                        );
                      })}
                      <button
                        type="button"
                        className="chip-clear-all"
                        onClick={handleResetQuantities}
                      >
                        Đặt lại
                      </button>
                    </div>
                  ) : null}
                </>
              ) : (
                <div className="compact-qty-row">
                  <div className="product-detail-quantity">
                    <button
                      type="button"
                      aria-label="Giảm số lượng"
                      disabled={singleQuantity <= 1}
                      onClick={function () {
                        setSingleQuantity(singleQuantity - 1);
                      }}
                    >
                      <i className="fa-solid fa-minus"></i>
                    </button>

                    <span aria-live="polite">{singleQuantity}</span>

                    <button
                      type="button"
                      aria-label="Tăng số lượng"
                      onClick={function () {
                        setSingleQuantity(singleQuantity + 1);
                      }}
                    >
                      <i className="fa-solid fa-plus"></i>
                    </button>
                  </div>
                </div>
              )}

              <div className="quantity-summary-bar">
                <span>
                  Tổng: <strong>{totalQuantity} áo</strong>
                  {selectedSizeCount > 1 ? ' (' + selectedSizeCount + ' cỡ)' : ''}
                </span>
                <span className="quantity-subtotal">
                  Tạm tính: <strong>{formatCartPrice(totalEstimatedPrice)}</strong>
                </span>
              </div>
            </div>

            <div className="product-detail-actions">
              <button
                type="button"
                className="product-detail-actions__add"
                onClick={handleAddToCart}
              >
                <i className="fa-solid fa-bag-shopping"></i>
                <span>Thêm vào giỏ hàng</span>
              </button>

              <button
                type="button"
                className="product-detail-actions__buy"
                onClick={handleBuyNow}
              >
                <i className="fa-solid fa-bolt"></i>
                <span>Mua ngay</span>
              </button>
            </div>

            <div className="product-detail-b2b-actions">
              <Link to={PATHS.DESIGN} className="btn-custom-design">
                <i className="fa-solid fa-wand-magic-sparkles"></i>
                <span>Tự thiết kế trên mẫu này</span>
              </Link>

              <Link to={PATHS.CONTACT} className="btn-request-quote">
                <i className="fa-solid fa-headset"></i>
                <span>Nhận báo giá sỉ B2B</span>
              </Link>
            </div>

            {cartFeedback && (
              <div
                id="product-cart-feedback"
                className={`product-detail-feedback product-detail-feedback--${cartFeedback.type}`}
                role={cartFeedback.type === 'error' ? 'alert' : 'status'}
              >
                <p>{cartFeedback.message}</p>
                {cartFeedback.type === 'success' && <Link to="/gio-hang">Xem giỏ hàng</Link>}
              </div>
            )}

            <div className="product-detail-policy">
              <p>
                <i className="fa-solid fa-circle-check"></i>
                <span>Chất liệu dệt may cao cấp, kiểm tra KCS 4 lớp trước khi xuất xưởng</span>
              </p>
              <p>
                <i className="fa-solid fa-circle-check"></i>
                <span>Hỗ trợ in/thêu logo theo nhận diện thương hiệu doanh nghiệp</span>
              </p>
              <p>
                <i className="fa-solid fa-circle-check"></i>
                <span>Xuất hóa đơn VAT đầy đủ, ký hợp đồng may đo minh bạch</span>
              </p>
            </div>
          </div>
        </section>

        <section className="product-reviews" ref={reviewsSectionRef}>
          <div className="product-section-heading">
            <h2>Đánh giá khách hàng</h2>
            <p>Những chia sẻ thực tế từ khách hàng đã trải nghiệm sản phẩm</p>
          </div>

          <div className="product-reviews__summary">
            <div className="product-reviews__left">
              <div className="product-reviews__average">
                <strong>{averageRating.toFixed(1)}</strong>
                <span className="stars">
                  {[1, 2, 3, 4, 5].map(function (starNumber) {
                    let starClass = 'fa-regular fa-star';
                    if (starNumber <= Math.round(averageRating)) {
                      starClass = 'fa-solid fa-star';
                    }
                    return <i key={starNumber} className={starClass}></i>;
                  })}
                </span>
                <p>{reviews.length} đánh giá</p>
              </div>

              <form className="product-review-form" onSubmit={handleSubmitReview}>
                <h3>Viết đánh giá của bạn</h3>

                <div className="review-star-picker">
                  <span>Chọn số sao:</span>
                  <div className="review-star-buttons">
                    {[1, 2, 3, 4, 5].map(function (starValue) {
                      const activeStar = hoverRating > 0 ? hoverRating : reviewRating;
                      const isFilled = starValue <= activeStar;
                      return (
                        <button
                          key={starValue}
                          type="button"
                          className={isFilled ? 'star-btn active' : 'star-btn'}
                          aria-label={'Đánh giá ' + starValue + ' sao'}
                          onMouseEnter={function () {
                            setHoverRating(starValue);
                          }}
                          onMouseLeave={function () {
                            setHoverRating(0);
                          }}
                          onClick={function () {
                            setReviewRating(starValue);
                          }}
                        >
                          <i className={isFilled ? 'fa-solid fa-star' : 'fa-regular fa-star'}></i>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="review-form-field">
                  <label htmlFor="review-author-name">Họ và tên</label>
                  <input
                    id="review-author-name"
                    type="text"
                    placeholder="Nhập tên của bạn..."
                    value={reviewName}
                    onChange={function (event) {
                      setReviewName(event.target.value);
                    }}
                  />
                </div>

                <div className="review-form-field">
                  <label htmlFor="review-comment-text">Nhận xét của bạn</label>
                  <textarea
                    id="review-comment-text"
                    rows={3}
                    placeholder="Chia sẻ cảm nhận về chất vải, form áo, đường may..."
                    value={reviewComment}
                    onChange={function (event) {
                      setReviewComment(event.target.value);
                    }}
                  />
                </div>

                {reviewError ? (
                  <p className="review-feedback review-feedback--error" role="alert">
                    <i className="fa-solid fa-circle-exclamation"></i>
                    <span>{reviewError}</span>
                  </p>
                ) : null}

                {reviewSuccess ? (
                  <p className="review-feedback review-feedback--success" role="status">
                    <i className="fa-solid fa-circle-check"></i>
                    <span>{reviewSuccess}</span>
                  </p>
                ) : null}

                <button type="submit" className="review-submit-btn">
                  <i className="fa-solid fa-paper-plane"></i>
                  <span>Gửi đánh giá</span>
                </button>
              </form>
            </div>

            <div className="product-reviews__right">
              <div className="review-filter-bar">
                {[0, 5, 4, 3, 2, 1].map(function (starFilter) {
                  const isActive = selectedStarFilter === starFilter;
                  const label = starFilter === 0 ? 'Tất cả (' + reviews.length + ')' : starFilter + ' sao';
                  return (
                    <button
                      key={starFilter}
                      type="button"
                      className={isActive ? 'review-filter-btn active' : 'review-filter-btn'}
                      onClick={function () {
                        setSelectedStarFilter(starFilter);
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="product-reviews__list">
                {filteredReviews.length === 0 ? (
                  <div className="review-empty-box">
                    <i className="fa-regular fa-comment-dots"></i>
                    <p>Chưa có đánh giá nào ở mức {selectedStarFilter} sao.</p>
                  </div>
                ) : (
                  filteredReviews.map(function (review) {
                    return (
                      <div className="product-review-item" key={review.id}>
                        <div className="product-review-item__top">
                          <div>
                            <h3>{review.name}</h3>
                            <span>{review.date}</span>
                          </div>

                          <span className="stars">
                            {[1, 2, 3, 4, 5].map(function (starNumber) {
                              let starClass = 'fa-regular fa-star';
                              if (starNumber <= review.rating) {
                                starClass = 'fa-solid fa-star';
                              }
                              return <i key={starNumber} className={starClass}></i>;
                            })}
                          </span>
                        </div>
                        <p>{review.comment}</p>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="related-products">
            <div className="product-section-heading">
              <h2>Sản phẩm liên quan</h2>
              <p>Khám phá thêm những sản phẩm cùng danh mục</p>
            </div>

            <div className="related-products__grid">
              {relatedProducts.map(function (item) {
                return (
                  <ProductCard
                    key={item.id}
                    id={item.id}
                    image={item.image}
                    name={item.name}
                    price={item.price}
                    colors={item.colors}
                    sizes={item.sizes}
                    priceValue={item.priceValue}
                    category={item.category}
                    material={item.material}
                  />
                );
              })}
            </div>

            <div className="related-products__more">
              <Link to="/san-pham">Xem tất cả sản phẩm</Link>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
