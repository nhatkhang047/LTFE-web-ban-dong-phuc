import ReactPaginate from 'react-paginate';
import './ProductPagination.scss';

interface ProductPaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
  navigationLabel?: string;
}

export default function ProductPagination(props: ProductPaginationProps) {
  const currentPage = props.currentPage;
  const totalItems = props.totalItems;
  const itemsPerPage = props.itemsPerPage;
  const itemLabel = props.itemLabel ? props.itemLabel : 'sản phẩm';
  const navigationLabel = props.navigationLabel ? props.navigationLabel : 'Chuyển trang sản phẩm';

  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const firstItem = (currentPage - 1) * itemsPerPage + 1;
  const lastItem = Math.min(currentPage * itemsPerPage, totalItems);

  if (totalItems === 0) {
    return null;
  }

  function handlePageClick(selectedItem: { selected: number }) {
    const nextPage = selectedItem.selected + 1;
    props.onPageChange(nextPage);
  }

  return (
    <div className="product-pagination">
      <p className="product-pagination__summary" role="status">
        Hiển thị {firstItem}–{lastItem} trong {totalItems} {itemLabel}
      </p>

      <div
        className="product-pagination__progress"
        role="progressbar"
        aria-label={`Số ${itemLabel} đã xem đến`}
        aria-valuemin={0}
        aria-valuemax={totalItems}
        aria-valuenow={lastItem}
      >
        <span style={{ width: `${(lastItem / totalItems) * 100}%` }} />
      </div>

      <nav aria-label={navigationLabel}>
        <ReactPaginate
          pageCount={totalPages}
          forcePage={currentPage - 1}
          onPageChange={handlePageClick}
          pageRangeDisplayed={3}
          marginPagesDisplayed={1}
          previousLabel={<i className="fa-solid fa-chevron-left"></i>}
          nextLabel={<i className="fa-solid fa-chevron-right"></i>}
          breakLabel="..."
          containerClassName="product-pagination__controls"
          pageClassName="product-pagination__item"
          pageLinkClassName="product-pagination__number"
          activeLinkClassName="product-pagination__number--active"
          previousClassName="product-pagination__item"
          previousLinkClassName="product-pagination__arrow"
          nextClassName="product-pagination__item"
          nextLinkClassName="product-pagination__arrow"
          breakClassName="product-pagination__item"
          breakLinkClassName="product-pagination__break"
          disabledClassName="product-pagination__item--disabled"
          previousAriaLabel="Trang trước"
          nextAriaLabel="Trang sau"
          renderOnZeroPageCount={null}
        />
      </nav>
    </div>
  );
}
