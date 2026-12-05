import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import ProductFilters from '@/components/ProductFilters/ProductFilters';
import ProductCard from '@/components/ProductCard';
import ProductPagination from '@/components/ProductPagination/ProductPagination';
import { getProductList } from '@/api';
import { productCategories } from '@/mock/catalogFilters';
import { catalogProducts } from '@/mock/catalogProducts';
import { getCatalogProducts } from '@/utils/catalog';
import type { CatalogFilters, CatalogProduct } from '@/types/catalog';
import './ProductsPage.scss';

export default function ProductsPage() {
  const productsPerPage = 8;
  const productsSectionRef = useRef<HTMLElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [productList, setProductList] = useState<CatalogProduct[]>(catalogProducts);
  const [gridColumns, setGridColumns] = useState<2 | 4>(4);

  const selectedCategoryId = searchParams.get('category') || 'all';
  const rawPage = Number(searchParams.get('page'));
  let currentPage = 1;
  if (Number.isInteger(rawPage) && rawPage >= 1) {
    currentPage = rawPage;
  }

  const filters: CatalogFilters = {
    color: searchParams.get('color') || '',
    material: searchParams.get('material') || '',
    price: searchParams.get('price') || '',
    size: searchParams.get('size') || '',
    sortOrder: searchParams.get('sort') || 'featured',
    gridColumns: gridColumns,
  };

  useEffect(function () {
    document.title = 'Cửa hàng | VERDE';

    let isActive = true;
    getProductList().then(function (fetchedProducts) {
      if (isActive && fetchedProducts.length > 0) {
        setProductList(fetchedProducts);
      }
    });

    return function () {
      isActive = false;
    };
  }, []);

  let selectedCategory = productCategories[0];
  for (let index = 0; index < productCategories.length; index++) {
    if (productCategories[index].id === selectedCategoryId) {
      selectedCategory = productCategories[index];
      break;
    }
  }

  const visibleProducts = getCatalogProducts(productList, filters, selectedCategoryId);
  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / productsPerPage));

  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  const firstProductIndex = (currentPage - 1) * productsPerPage;
  const productsOnCurrentPage = visibleProducts.slice(
    firstProductIndex,
    firstProductIndex + productsPerPage
  );

  function updateQueryParams(nextValues: Record<string, string>) {
    const nextParams = new URLSearchParams(searchParams);

    const keys = Object.keys(nextValues);
    for (let index = 0; index < keys.length; index++) {
      const key = keys[index];
      const value = nextValues[key];

      if (value === '' || (key === 'category' && value === 'all') || (key === 'sort' && value === 'featured') || (key === 'page' && value === '1')) {
        nextParams.delete(key);
      } else {
        nextParams.set(key, value);
      }
    }

    setSearchParams(nextParams);
  }

  function handleCategoryChange(categoryId: string) {
    updateQueryParams({
      category: categoryId,
      page: '1',
    });
  }

  function handleFiltersChange(nextFilters: CatalogFilters) {
    setGridColumns(nextFilters.gridColumns);

    const isFilterChanged =
      nextFilters.color !== filters.color ||
      nextFilters.material !== filters.material ||
      nextFilters.price !== filters.price ||
      nextFilters.size !== filters.size ||
      nextFilters.sortOrder !== filters.sortOrder;

    if (isFilterChanged) {
      updateQueryParams({
        color: nextFilters.color,
        material: nextFilters.material,
        price: nextFilters.price,
        size: nextFilters.size,
        sort: nextFilters.sortOrder,
        page: '1',
      });
    }
  }

  function handlePageChange(page: number) {
    if (page < 1 || page > totalPages || page === currentPage) {
      return;
    }

    updateQueryParams({
      page: String(page),
    });

    if (productsSectionRef.current) {
      productsSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="catalog-page">
      <Header />

      <main className="catalog-main">
        <nav className="catalog-breadcrumb" aria-label="Đường dẫn trang">
          <ol>
            <li>
              <Link to="/">Trang chủ</Link>
            </li>
            <li>
              <Link to="/san-pham">Cửa hàng</Link>
            </li>
            <li aria-current="page">
              <h1>
                {selectedCategoryId === 'all'
                  ? 'Tất cả sản phẩm tuyển chọn'
                  : selectedCategory.name}{' '}
                ({visibleProducts.length} mẫu)
              </h1>
            </li>
          </ol>
        </nav>

        <div className="catalog-categories" role="group" aria-label="Danh mục sản phẩm">
          {productCategories.map(function (category) {
            return (
              <button
                className="catalog-category"
                key={category.id}
                type="button"
                aria-pressed={selectedCategoryId === category.id}
                onClick={function () {
                  handleCategoryChange(category.id);
                }}
              >
                {category.name}
                <span>({category.count})</span>
              </button>
            );
          })}
        </div>

        <ProductFilters filters={filters} onChange={handleFiltersChange} />

        <section
          className="catalog-products"
          ref={productsSectionRef}
          aria-label="Danh sách sản phẩm"
        >
          {visibleProducts.length > 0 ? (
            <>
              <div
                className={`catalog-product-grid catalog-product-grid--${filters.gridColumns}-columns`}
              >
                {productsOnCurrentPage.map(function (product) {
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

              <ProductPagination
                currentPage={currentPage}
                totalItems={visibleProducts.length}
                itemsPerPage={productsPerPage}
                onPageChange={handlePageChange}
              />
            </>
          ) : (
            <div className="catalog-products__empty" role="status">
              <h2>Không tìm thấy sản phẩm phù hợp</h2>
              <p>Bạn hãy thay đổi hoặc bỏ bớt bộ lọc để xem thêm sản phẩm.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
