import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '@/features/favorites/FavoritesContext';
import { useCart } from '@/features/cart/CartContext';
import { catalogProducts } from '@/mock/catalogProducts';
import type { FavoriteProduct } from '@/types/favorites';
import { formatCartPrice, getProductPrice } from '@/utils/cart';
import './ProductCard.scss';

interface ProductCardProps extends FavoriteProduct {
  category?: string;
  material?: string;
}

function getCategoryLabel(category: string) {
  if (category === 'polo') {
    return 'Áo Polo';
  }
  if (category === 'tshirt') {
    return 'Áo Thun';
  }
  if (category === 'shirt') {
    return 'Áo Sơ Mi';
  }
  if (category === 'pants') {
    return 'Quần Đồng Phục';
  }
  if (category === 'jacket') {
    return 'Áo Khoác';
  }
  if (category === 'apron') {
    return 'Tạp Dề';
  }
  if (category === 'set') {
    return 'Bộ Đồng Phục';
  }
  return 'Đồng Phục';
}

function getMaterialLabel(material: string) {
  if (material === 'cotton') {
    return 'Cotton thoáng mát';
  }
  if (material === 'kate') {
    return 'Kate chống nhăn';
  }
  if (material === 'kaki') {
    return 'Kaki đứng phom';
  }
  if (material === 'jean') {
    return 'Jean bền bỉ';
  }
  if (material === 'polyester') {
    return 'Poly chống gió';
  }
  if (material === 'canvas') {
    return 'Canvas dày dặn';
  }
  return 'Vải cao cấp';
}

function ProductCard(props: ProductCardProps) {
  const favoritesContext = useFavorites();
  const cartContext = useCart();
  const liked = favoritesContext.isFavorite(props.id);

  let initialSize = '';
  if (props.sizes && props.sizes.length > 0) {
    initialSize = props.sizes[0];
  }

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(initialSize);
  const [hasAddedToCart, setHasAddedToCart] = useState(false);

  const sizeSelectId = useId();
  const productPrice = getProductPrice(props.price, props.priceValue);

  const catalogMatch = catalogProducts.find(function (item) {
    return item.id === Number(props.id);
  });

  let categoryKey = '';
  if (props.category) {
    categoryKey = props.category;
  } else if (catalogMatch) {
    categoryKey = catalogMatch.category;
  }

  let materialKey = '';
  if (props.material) {
    materialKey = props.material;
  } else if (catalogMatch) {
    materialKey = catalogMatch.material;
  }

  const categoryLabel = getCategoryLabel(categoryKey);
  const materialLabel = getMaterialLabel(materialKey);

  let wholesalePrice = 0;
  if (productPrice !== null && productPrice > 0) {
    wholesalePrice = Math.round((productPrice * 0.8) / 1000) * 1000;
  }

  const defaultColors = ['#c8c3bc', '#9d8067', '#5f696d', '#22252a'];
  let colors = defaultColors;
  if (props.colors) {
    colors = props.colors;
  }

  function handleLike() {
    favoritesContext.toggleFavorite({
      id: props.id,
      image: props.image,
      name: props.name,
      price: props.price,
      colors: colors,
      sizes: props.sizes,
      priceValue: props.priceValue,
    });
  }

  function handleSelectColor(index: number) {
    setSelectedColor(index);
    setHasAddedToCart(false);
  }

  function handleAddToCart() {
    if (productPrice === null) {
      return;
    }

    cartContext.addItem(
      {
        id: props.id,
        image: props.image,
        name: props.name,
        priceValue: productPrice,
      },
      colors[selectedColor] ?? '',
      selectedSize
    );
    setHasAddedToCart(true);
  }

  let heartButtonClass = 'heart-btn';
  let heartIconClass = 'fa-regular fa-heart';
  let heartAriaLabel = 'Yêu thích ' + props.name;
  if (liked === true) {
    heartButtonClass = 'heart-btn active';
    heartIconClass = 'fa-solid fa-heart';
    heartAriaLabel = 'Bỏ yêu thích ' + props.name;
  }

  return (
    <div className="product-card">
      <div className="image-box">
        <Link to={`/san-pham/${props.id}`} className="product-image-link" aria-label={`Xem chi tiết ${props.name}`}>
          <img src={props.image} alt={props.name} loading="lazy" width="360" height="480" />
        </Link>

        <span className="product-card__badge">
          <i className="fa-solid fa-shirt"></i>
          <span>In/Thêu logo</span>
        </span>

        <button
          className={heartButtonClass}
          type="button"
          onClick={handleLike}
          aria-label={heartAriaLabel}
          aria-pressed={liked}
        >
          <i className={heartIconClass}></i>
        </button>
      </div>

      <div className="info-box">
        <div className="product-card__meta">
          <span>{categoryLabel}</span>
          <span className="product-card__meta-dot">·</span>
          <span>{materialLabel}</span>
        </div>

        <Link to={`/san-pham/${props.id}`} className="product-info-link">
          <h3 className="product-name">{props.name}</h3>
          <div className="product-card__price-row">
            <p className="product-price">{props.price}</p>
            {wholesalePrice > 0 && (
              <span className="product-card__wholesale">
                Sỉ từ {formatCartPrice(wholesalePrice)}
              </span>
            )}
          </div>
        </Link>

        <div className="product-card__options">
          <div className="color-list">
            {colors.map(function (color, index) {
              let dotClass = 'color-dot';
              if (selectedColor === index) {
                dotClass = 'color-dot active';
              }

              return (
                <button
                  key={index}
                  className={dotClass}
                  style={{ backgroundColor: color }}
                  type="button"
                  aria-label={`Chọn màu ${index + 1} cho ${props.name}`}
                  aria-pressed={selectedColor === index}
                  onClick={function () {
                    handleSelectColor(index);
                  }}
                />
              );
            })}
          </div>

          {props.sizes && props.sizes.length > 0 && (
            <label className="product-card__size" htmlFor={sizeSelectId}>
              Cỡ
              <select
                id={sizeSelectId}
                value={selectedSize}
                aria-label={`Kích cỡ cho ${props.name}`}
                onChange={function (event) {
                  setSelectedSize(event.target.value);
                  setHasAddedToCart(false);
                }}
              >
                {props.sizes.map(function (size) {
                  return (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  );
                })}
              </select>
            </label>
          )}
        </div>

        <button
          className="product-card__add-to-cart"
          type="button"
          disabled={productPrice === null}
          onClick={handleAddToCart}
          aria-label={`Thêm ${props.name} vào giỏ hàng`}
        >
          <i className="fa-solid fa-bag-shopping"></i>
          <span>Thêm vào giỏ</span>
        </button>

        <p className="product-card__cart-feedback" role="status">
          {hasAddedToCart ? 'Đã thêm vào giỏ hàng' : ''}
        </p>
      </div>
    </div>
  );
}

export default ProductCard;
