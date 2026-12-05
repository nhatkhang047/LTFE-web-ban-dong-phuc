import { PATHS } from '@/router/paths';
import { useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useFavorites } from '@/features/favorites/FavoritesContext';
import { useCart } from '@/features/cart/CartContext';
import { formatCartPrice } from '@/utils/cart';
import { useAuth } from '@/features/auth/AuthContext';
import { catalogProducts } from '@/mock/catalogProducts';
import './Header.css';

function normalizeText(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export default function Header() {
  const favoritesContext = useFavorites();
  const cartContext = useCart();
  const authContext = useAuth();
  const navigate = useNavigate();

  const favoriteList = favoritesContext.favorites;
  const totalQuantity = cartContext.totalQuantity;
  const totalPrice = cartContext.totalPrice;
  const isLoggedIn = authContext.isAuthenticated;

  const [searchText, setSearchText] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cleanQuery = normalizeText(searchText);
  let suggestionList = catalogProducts.filter(function (product) {
    const productInfo = product.name + ' ' + product.category + ' ' + product.material;
    return normalizeText(productInfo).includes(cleanQuery);
  });

  if (cleanQuery === '') {
    suggestionList = [];
  } else {
    suggestionList = suggestionList.slice(0, 5);
  }

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const keyword = searchText.trim();
    if (keyword === '') {
      return;
    }

    setShowSuggestions(false);
    setIsMenuOpen(false);
    setSearchText('');
    navigate('/tim-kiem?q=' + encodeURIComponent(keyword));
  }

  function handleClickProduct(productId: number) {
    setShowSuggestions(false);
    setIsMenuOpen(false);
    setSearchText('');
    navigate('/san-pham/' + productId);
  }

  function handleSearchChange(event: React.ChangeEvent<HTMLInputElement>) {
    setSearchText(event.target.value);
    setShowSuggestions(true);
  }

  function handleOpenMenu() {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    } else {
      setIsMenuOpen(true);
    }
  }

  function handleCloseMenu() {
    setIsMenuOpen(false);
  }

  function handleLogout() {
    authContext.logout();
    setIsMenuOpen(false);
    navigate('/dang-nhap');
  }

  function getMenuLinkClass(linkInfo: { isActive: boolean }) {
    if (linkInfo.isActive) {
      return 'header-nav__link--active';
    }
    return '';
  }

  let navClassName = 'header-nav';
  if (isMenuOpen) {
    navClassName = 'header-nav header-nav--open';
  }

  let menuIconClass = 'fa-solid fa-bars';
  if (isMenuOpen) {
    menuIconClass = 'fa-solid fa-xmark';
  }

  return (
    <header className="header">
      <Link to="/" className="header-logo" aria-label="VERDE - về trang chủ" onClick={handleCloseMenu}>
        VERDE<span>.</span>
      </Link>

      <nav className={navClassName} aria-label="Điều hướng chính">
        <NavLink to="/" end className={getMenuLinkClass} onClick={handleCloseMenu}>
          Trang chủ
        </NavLink>
        <NavLink to="/san-pham" className={getMenuLinkClass} onClick={handleCloseMenu}>
          Sản phẩm
        </NavLink>
        <NavLink to={PATHS.DESIGN} className={getMenuLinkClass} onClick={handleCloseMenu}>Tự thiết kế</NavLink>
        <NavLink to="/huong-dan-size" className={getMenuLinkClass} onClick={handleCloseMenu}>
          Bảng size & Vải
        </NavLink>
        <NavLink to="/lien-he" className={getMenuLinkClass} onClick={handleCloseMenu}>
          Liên hệ
        </NavLink>
      </nav>

      <div className="header-utilities">
        <form className="header-search" role="search" onSubmit={handleSearchSubmit}>
          <button type="submit" aria-label="Tìm kiếm">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>

          <input
            type="search"
            name="query"
            placeholder="Tìm kiếm sản phẩm..."
            aria-label="Tìm kiếm sản phẩm"
            value={searchText}
            onChange={handleSearchChange}
            onFocus={function () {
              setShowSuggestions(true);
            }}
            onBlur={function () {
              setShowSuggestions(false);
            }}
            autoComplete="off"
          />

          {showSuggestions && searchText.trim() !== '' && (
            <div className="header-search__suggestions">
              {suggestionList.length > 0 ? (
                <div>
                  <p className="header-search__suggestion-title">
                    Sản phẩm phù hợp
                  </p>

                  {suggestionList.map(function (product) {
                    return (
                      <button
                        key={product.id}
                        type="button"
                        className="header-search__suggestion-item"
                        onMouseDown={function (event) {
                          event.preventDefault();
                        }}
                        onClick={function () {
                          handleClickProduct(product.id);
                        }}
                      >
                        <img src={product.image} alt={product.name} />

                        <span className="header-search__suggestion-info">
                          <span className="header-search__suggestion-name">
                            {product.name}
                          </span>
                          <span className="header-search__suggestion-price">
                            {product.price}
                          </span>
                        </span>
                      </button>
                    );
                  })}

                  <button
                    type="submit"
                    className="header-search__view-all"
                    onMouseDown={function (event) {
                      event.preventDefault();
                    }}
                  >
                    Xem tất cả kết quả tìm kiếm
                  </button>
                </div>
              ) : (
                <p className="header-search__no-result">
                  Không tìm thấy sản phẩm phù hợp
                </p>
              )}
            </div>
          )}
        </form>

        <div className="header-actions">
          <Link
            to={authContext.isAdmin ? PATHS.ADMIN_CHAT : PATHS.CHAT}
            className="header-icon"
            aria-label={authContext.isAdmin ? 'Quản trị chat khách hàng' : 'Chat hỗ trợ trực tuyến'}
            title={authContext.isAdmin ? 'Quản trị chat khách hàng' : 'Chat hỗ trợ trực tuyến'}
            onClick={handleCloseMenu}
          >
            <i className={authContext.isAdmin ? 'fa-solid fa-headset' : 'fa-regular fa-comments'}></i>
          </Link>

          <Link
            to="/yeu-thich"
            className="header-icon header-favorites"
            aria-label={`Sản phẩm yêu thích, ${favoriteList.length} sản phẩm`}
            onClick={handleCloseMenu}
          >
            <i className="fa-regular fa-heart"></i>
            <span className="header-favorites__count" aria-hidden="true">{favoriteList.length}</span>
          </Link>

          <Link
            to="/gio-hang"
            className="header-cart"
            aria-label={`Giỏ hàng, ${totalQuantity} sản phẩm, tổng ${formatCartPrice(totalPrice)}`}
            onClick={handleCloseMenu}
          >
            <span className="header-cart__bag">
              <i className="fa-solid fa-bag-shopping"></i>
              <span className="header-cart__count" aria-hidden="true">{totalQuantity}</span>
            </span>
            <span className="header-cart__total" aria-hidden="true">{formatCartPrice(totalPrice)}</span>
          </Link>

          {isLoggedIn ? (
            <>
              <Link
                to="/tai-khoan"
                className="header-icon"
                aria-label="Thông tin tài khoản"
                onClick={handleCloseMenu}
              >
                <i className="fa-regular fa-user"></i>
              </Link>

              <button
                type="button"
                className="header-logout"
                onClick={handleLogout}
              >
                Đăng xuất
              </button>
            </>
          ) : (
            <div className="header-auth">
              <Link to="/dang-nhap" className="header-auth__login" onClick={handleCloseMenu}>
                Đăng nhập
              </Link>

              <Link to="/dang-ky" className="header-auth__register" onClick={handleCloseMenu}>
                Đăng ký
              </Link>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        className="header-menu-button"
        aria-label="Mở menu điều hướng"
        aria-expanded={isMenuOpen}
        onClick={handleOpenMenu}
      >
        <i className={menuIconClass}></i>
      </button>
    </header>
  );
}
