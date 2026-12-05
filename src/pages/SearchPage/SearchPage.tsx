import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import ProductCard from '@/components/ProductCard';
import { searchProducts } from '@/api';
import type { CatalogProduct } from '@/types/catalog';
import './SearchPage.scss';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get('q') || '';

  const [searchResults, setSearchResults] = useState<CatalogProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(
    function () {
      document.title = 'Tìm kiếm: ' + keyword + ' | VERDE';

      let isActive = true;
      setIsLoading(true);

      searchProducts(keyword).then(function (fetchedResults) {
        if (isActive) {
          setSearchResults(fetchedResults);
          setIsLoading(false);
        }
      });

      return function () {
        isActive = false;
      };
    },
    [keyword]
  );

  return (
    <div className="search-page">
      <Header />

      <main className="search-main">
        <nav className="search-breadcrumb" aria-label="Đường dẫn trang">
          <Link to="/">Trang chủ</Link>
          <span>/</span>
          <span>Tìm kiếm</span>
        </nav>

        <section className="search-heading">
          <p className="search-heading__subtitle">VERDE COLLECTION</p>
          <h1>Kết quả tìm kiếm</h1>
          <p>
            Từ khóa: <strong>{keyword}</strong>
          </p>
          <span>{searchResults.length} sản phẩm được tìm thấy</span>
        </section>

        {isLoading ? (
          <div className="search-empty" role="status">
            <i className="fa-solid fa-spinner fa-spin"></i>
            <p>Đang tìm kiếm sản phẩm...</p>
          </div>
        ) : searchResults.length > 0 ? (
          <div className="search-product-grid">
            {searchResults.map(function (product) {
              return (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  colors={product.colors}
                  sizes={product.sizes}
                  priceValue={product.priceValue}
                  category={product.category}
                  material={product.material}
                />
              );
            })}
          </div>
        ) : (
          <div className="search-empty">
            <div className="search-empty__icon">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>

            <h2>Không tìm thấy sản phẩm</h2>
            <p>
              Rất tiếc, chúng tôi không tìm thấy sản phẩm phù hợp với từ khóa &quot;{keyword}&quot;.
            </p>
            <Link to="/san-pham">Khám phá tất cả sản phẩm</Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
