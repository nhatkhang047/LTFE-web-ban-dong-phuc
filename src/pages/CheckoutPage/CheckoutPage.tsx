import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { createVnpayPaymentUrl } from '@/api';
import { orderPaymentMethodLabels } from '@/features/orders/orderConstants';
import { useAuth } from '@/features/auth/AuthContext';
import { useCart } from '@/features/cart/CartContext';
import { useOrders } from '@/features/orders/OrdersContext';
import { formatShirtLogos } from '@/features/shirt-customization/shirtLogos';
import { PATHS } from '@/router/paths';
import type { ShippingAddress } from '@/types/address';
import type { Order, OrderPaymentMethod } from '@/types/order';
import { addressesStorageKey, formatShippingAddress, loadSavedAddresses } from '@/utils/addresses';
import { formatCartPrice } from '@/utils/cart';
import { parseCheckoutDraft } from '@/utils/checkout';
import '@/pages/ProductsPage/ProductsPage.scss';
import './CheckoutPage.scss';

type AddressState = {
    addresses: ShippingAddress[];
    error: string;
};

const paymentMethods: { value: OrderPaymentMethod; description: string; iconClass: string }[] = [
    {
        value: 'cod',
        description: 'Thanh toán cho nhân viên giao hàng khi nhận sản phẩm.',
        iconClass: 'fa-solid fa-money-bill-wave',
    },
    {
        value: 'bank_transfer',
        description: 'Chuyển khoản ngân hàng hoặc quét mã VietQR 24/7 tại trang thanh toán.',
        iconClass: 'fa-solid fa-building-columns',
    },
    {
        value: 'vnpay',
        description: 'Thanh toán trực tuyến qua cổng VNPay.',
        iconClass: 'fa-solid fa-credit-card',
    },
];

function readAddressState(): AddressState {
    try {
        return { addresses: loadSavedAddresses(), error: '' };
    } catch {
        return { addresses: [], error: 'Không thể tải địa chỉ giao hàng. Vui lòng thử lại hoặc kiểm tra sổ địa chỉ.' };
    }
}

export default function CheckoutPage() {
    const { items, totalQuantity, totalPrice, clearCart } = useCart();
    const { addOrder } = useOrders();
    const { currentUser } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [initialDraft] = useState(() => parseCheckoutDraft(location.state?.checkoutDraft));
    const [addressState, setAddressState] = useState(readAddressState);
    const [selectedAddressId, setSelectedAddressId] = useState(initialDraft.selectedAddressId);
    const [paymentMethod, setPaymentMethod] = useState<OrderPaymentMethod>(initialDraft.paymentMethod);
    const [note, setNote] = useState(initialDraft.note);
    const [formError, setFormError] = useState('');
    const [confirmError, setConfirmError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const reviewRef = useRef<HTMLDialogElement>(null);
    const selectedAddress = addressState.addresses.find((address) => address.id === selectedAddressId)
        ?? addressState.addresses.find((address) => address.isDefault)
        ?? addressState.addresses[0];
    const checkoutDraft = { selectedAddressId: selectedAddress?.id ?? null, paymentMethod, note };
    const addressLinkState = { returnToCheckout: true, checkoutDraft };

    let shippingFee = 30000;
    if (totalPrice >= 500000 || totalPrice === 0) {
        shippingFee = 0;
    }
    const finalTotalAmount = totalPrice + shippingFee;

    useEffect(() => {
        document.title = 'Thanh toán | VERDE';
    }, []);

    useEffect(() => {
        function refreshAddresses() {
            setAddressState(readAddressState());
            setFormError('');
            reviewRef.current?.close();
        }

        function handleStorageChange(event: StorageEvent) {
            if (event.key === addressesStorageKey || event.key === null) {
                refreshAddresses();
            }
        }

        window.addEventListener('focus', refreshAddresses);
        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('focus', refreshAddresses);
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    useEffect(() => {
        reviewRef.current?.close();
    }, [items]);

    function handleReview(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!selectedAddress || addressState.error) {
            setFormError('Vui lòng chọn địa chỉ giao hàng trước khi tiếp tục.');
            return;
        }

        if (items.length === 0 || !Number.isSafeInteger(totalPrice) || totalPrice < 0) {
            setFormError('Vui lòng kiểm tra lại sản phẩm và số lượng trong giỏ hàng.');
            return;
        }

        setFormError('');
        setConfirmError('');
        reviewRef.current?.showModal();
    }

    async function handleConfirmOrder() {
        if (!selectedAddress || items.length === 0) {
            setConfirmError('Thiếu thông tin địa chỉ hoặc sản phẩm trong giỏ hàng.');
            return;
        }

        const now = new Date();
        const nowIso = now.toISOString();
        const year = String(now.getFullYear());
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const randomCode = String(Math.floor(1000 + Math.random() * 9000));
        const orderId = 'order-' + Date.now();
        const orderCode = 'VD-' + year + month + day + '-' + randomCode;

        const orderItems = items.map(function (item, index) {
            return {
                id: orderId + '-item-' + (index + 1),
                productId: item.productId,
                name: item.name,
                image: item.image,
                unitPrice: item.unitPrice,
                color: item.color,
                size: item.size,
                quantity: item.quantity,
            };
        });

        let customerName = selectedAddress.name;
        let customerEmail = 'khachhang@verde.vn';
        if (currentUser) {
            customerName = currentUser.fullName || selectedAddress.name;
            customerEmail = currentUser.email || customerEmail;
        }

        const newOrder: Order = {
            id: orderId,
            code: orderCode,
            status: 'pending',
            createdAt: nowIso,
            updatedAt: nowIso,
            customer: {
                name: customerName,
                email: customerEmail,
            },
            recipient: {
                name: selectedAddress.name,
                phone: selectedAddress.phone,
                province: selectedAddress.province,
                district: selectedAddress.district || '',
                ward: selectedAddress.ward,
                detail: selectedAddress.detail,
                note: selectedAddress.note || '',
            },
            items: orderItems,
            currency: 'VND',
            subtotal: totalPrice,
            shippingFee: shippingFee,
            discountAmount: 0,
            totalAmount: finalTotalAmount,
            paymentMethod: paymentMethod,
            paymentStatus: 'unpaid',
            paidAt: null,
            statusHistory: [
                {
                    status: 'pending',
                    changedAt: nowIso,
                    note: 'Đơn hàng đã được tạo và chờ xác nhận.',
                },
            ],
            note: note.trim(),
            cancelledAt: null,
            cancellationReason: '',
        };

        if (paymentMethod === 'vnpay') {
            setIsSubmitting(true);
            setConfirmError('');
            try {
                const vnpayResult = await createVnpayPaymentUrl({
                    orderCode: orderCode,
                    amount: finalTotalAmount,
                    orderInfo: 'Thanh toan don hang ' + orderCode,
                });
                addOrder(newOrder);
                clearCart();
                reviewRef.current?.close();
                window.location.href = vnpayResult.paymentUrl;
            } catch (error) {
                let message = 'Không thể kết nối cổng thanh toán VNPay. Vui lòng thử lại.';
                if (error instanceof Error) {
                    message = error.message;
                }
                setConfirmError(message);
            } finally {
                setIsSubmitting(false);
            }
            return;
        }

        try {
            const savedOrder = addOrder(newOrder);
            clearCart();
            reviewRef.current?.close();

            if (paymentMethod === 'bank_transfer') {
                navigate(PATHS.PAYMENT, { state: { order: savedOrder } });
            } else {
                navigate('/don-hang/' + encodeURIComponent(savedOrder.id));
            }
        } catch (error) {
            let message = 'Không thể tạo đơn hàng. Vui lòng thử lại.';
            if (error instanceof Error) {
                message = error.message;
            }
            setConfirmError(message);
        }
    }

    return (
        <div className="catalog-page checkout-page">
            <Header />

            <main className="catalog-main">
                <nav className="catalog-breadcrumb" aria-label="Đường dẫn trang">
                    <ol>
                        <li><Link to="/">Trang chủ</Link></li>
                        <li><Link to="/gio-hang">Giỏ hàng</Link></li>
                        <li aria-current="page">Thanh toán</li>
                    </ol>
                </nav>

                <div className="checkout-container">
                    <div className="checkout-heading">
                        <div>
                            <p className="checkout-eyebrow">HOÀN TẤT LỰA CHỌN CỦA BẠN</p>
                            <h1>Thanh toán</h1>
                            <p>Chọn nơi nhận hàng và phương thức thanh toán phù hợp.</p>
                        </div>
                        <Link className="checkout-text-link" to="/gio-hang">Quay lại giỏ hàng</Link>
                    </div>

                    {items.length === 0 ? (
                        <section className="checkout-empty" aria-labelledby="checkout-empty-title">
                            <h2 id="checkout-empty-title">Giỏ hàng của bạn đang trống</h2>
                            <p>Thêm sản phẩm vào giỏ để tiếp tục thanh toán.</p>
                            <Link className="checkout-button" to="/san-pham">Khám phá sản phẩm</Link>
                        </section>
                    ) : (
                        <form className="checkout-layout" onSubmit={handleReview}>
                            <div className="checkout-sections">
                                <section className="checkout-panel" aria-labelledby="checkout-address-title">
                                    <div className="checkout-panel__heading">
                                        <h2 id="checkout-address-title">Địa chỉ giao hàng</h2>
                                        <Link
                                            className="checkout-text-link"
                                            to="/tai-khoan#dia-chi"
                                            state={{ ...addressLinkState, openAddressForm: true }}
                                        >Thêm địa chỉ mới</Link>
                                    </div>

                                    {addressState.error ? (
                                        <div className="checkout-feedback" role="alert">
                                            <p>{addressState.error}</p>
                                            <button type="button" className="checkout-text-link" onClick={() => setAddressState(readAddressState())}>Thử lại</button>
                                        </div>
                                    ) : addressState.addresses.length === 0 ? (
                                        <div className="checkout-address-empty">
                                            <p>Bạn chưa có địa chỉ giao hàng.</p>
                                            <p>Thêm tên người nhận, số điện thoại và địa chỉ để tiếp tục.</p>
                                        </div>
                                    ) : (
                                        <fieldset className="checkout-options" aria-labelledby="checkout-address-title">
                                            {addressState.addresses.map((address) => (
                                                <label className="checkout-choice checkout-address-choice" key={address.id}>
                                                    <input
                                                        type="radio"
                                                        name="shippingAddress"
                                                        value={address.id}
                                                        checked={selectedAddress?.id === address.id}
                                                        onChange={() => {
                                                            setSelectedAddressId(address.id);
                                                            setFormError('');
                                                        }}
                                                        required
                                                    />
                                                    <span className="checkout-choice__content">
                                                        <span className="checkout-address-choice__recipient">
                                                            <strong>{address.name}</strong>
                                                            <span>{address.phone}</span>
                                                            {address.isDefault && <span className="checkout-default-badge">Mặc định</span>}
                                                        </span>
                                                        <span>{formatShippingAddress(address)}</span>
                                                        {address.note && <span className="checkout-choice__note">Ghi chú: {address.note}</span>}
                                                    </span>
                                                </label>
                                            ))}
                                        </fieldset>
                                    )}

                                    <Link className="checkout-address-manage checkout-text-link" to="/tai-khoan#dia-chi" state={addressLinkState}>
                                        Quản lý địa chỉ giao nhận
                                    </Link>
                                </section>

                                <section className="checkout-panel" aria-labelledby="checkout-payment-title">
                                    <div className="checkout-panel__heading">
                                        <h2 id="checkout-payment-title">Phương thức thanh toán</h2>
                                    </div>
                                    <fieldset className="checkout-options" aria-labelledby="checkout-payment-title">
                                        {paymentMethods.map((method) => (
                                            <label className="checkout-choice checkout-payment-choice" key={method.value}>
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value={method.value}
                                                    checked={paymentMethod === method.value}
                                                    onChange={() => setPaymentMethod(method.value)}
                                                    required
                                                />
                                                <span className="checkout-payment-icon" aria-hidden="true">
                                                    <i className={method.iconClass}></i>
                                                </span>
                                                <span className="checkout-choice__content">
                                                    <strong>{orderPaymentMethodLabels[method.value]}{method.value === 'cod' && ' (COD)'}</strong>
                                                    <span>{method.description}</span>
                                                </span>
                                            </label>
                                        ))}
                                    </fieldset>
                                </section>

                                <section className="checkout-panel" aria-labelledby="checkout-note-title">
                                    <div className="checkout-panel__heading">
                                        <h2 id="checkout-note-title"><label htmlFor="checkout-note">Ghi chú đơn hàng</label></h2>
                                        <span className="checkout-optional">Không bắt buộc</span>
                                    </div>
                                    <textarea
                                        id="checkout-note"
                                        name="orderNote"
                                        rows={3}
                                        maxLength={500}
                                        placeholder="Lưu ý về thời gian hoặc hướng dẫn giao hàng..."
                                        value={note}
                                        onChange={(event) => setNote(event.target.value)}
                                    />
                                </section>
                            </div>

                            <aside className="checkout-summary" aria-labelledby="checkout-summary-title">
                                <div className="checkout-summary__heading">
                                    <h2 id="checkout-summary-title">Đơn hàng của bạn</h2>
                                    <span>{totalQuantity} sản phẩm</span>
                                </div>
                                <ul className="checkout-products">
                                    {items.map((item) => (
                                        <li className="checkout-product" key={item.id}>
                                            <img src={item.image} alt={item.name} width="62" height="78" />
                                            <div className="checkout-product__info">
                                                <h3>{item.name}</h3>
                                                <div className="checkout-product__variant">
                                                    {item.color && <span className="checkout-color" role="img" aria-label="Màu đã chọn" style={{ backgroundColor: item.color }} />}
                                                    {item.size && <span>Cỡ {item.size}</span>}
                                                    <span>SL: {item.quantity}</span>
                                                </div>
                                                <p>{formatCartPrice(item.unitPrice * item.quantity)}</p>
                                                {item.shirtLogos && <p>Thiết kế · {formatShirtLogos(item.shirtLogos)}</p>}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                <Link className="checkout-summary__edit checkout-text-link" to="/gio-hang">Chỉnh sửa giỏ hàng</Link>
                                <dl className="checkout-totals">
                                    <div><dt>Tiền sản phẩm</dt><dd>{formatCartPrice(totalPrice)}</dd></div>
                                    <div><dt>Phí vận chuyển</dt><dd>{shippingFee === 0 ? 'Miễn phí' : formatCartPrice(shippingFee)}</dd></div>
                                    <div className="checkout-totals__total"><dt>Tổng thanh toán</dt><dd aria-live="polite">{formatCartPrice(finalTotalAmount)}</dd></div>
                                </dl>
                                <p className="checkout-summary__shipping-note">Miễn phí vận chuyển cho đơn hàng từ 500.000đ.</p>
                                {formError && <p className="checkout-feedback" role="alert">{formError}</p>}
                                {!selectedAddress && <p className="checkout-summary__missing-address">Vui lòng thêm địa chỉ giao hàng để tiếp tục.</p>}
                                <button className="checkout-button" type="submit" disabled={!selectedAddress || Boolean(addressState.error)}>
                                    Tiếp tục xác nhận đơn hàng
                                </button>
                                <p className="checkout-summary__notice">Kiểm tra lại thông tin giao nhận và thanh toán ở bước xác nhận kế tiếp.</p>
                            </aside>
                        </form>
                    )}
                </div>
            </main>

            <Footer />

            <dialog className="checkout-review" ref={reviewRef} aria-labelledby="checkout-review-title" aria-describedby="checkout-review-notice">
                <div className="checkout-panel__heading">
                    <h2 id="checkout-review-title">Kiểm tra thông tin thanh toán</h2>
                    <button className="checkout-review__close" type="button" aria-label="Đóng bản xem lại" onClick={() => reviewRef.current?.close()}>×</button>
                </div>
                {selectedAddress && (
                    <section className="checkout-review__section" aria-labelledby="checkout-review-address-title">
                        <h3 id="checkout-review-address-title">Giao đến</h3>
                        <p><strong>{selectedAddress.name}</strong> · {selectedAddress.phone}</p>
                        <p>{formatShippingAddress(selectedAddress)}</p>
                        {selectedAddress.note && <p>Ghi chú giao hàng: {selectedAddress.note}</p>}
                    </section>
                )}
                <section className="checkout-review__section" aria-labelledby="checkout-review-payment-title">
                    <h3 id="checkout-review-payment-title">Phương thức thanh toán</h3>
                    <p>{orderPaymentMethodLabels[paymentMethod]}</p>
                </section>
                {note.trim() && <div className="checkout-review__section"><h3>Ghi chú đơn hàng</h3><p>{note.trim()}</p></div>}
                <dl className="checkout-totals">
                    <div><dt>Số lượng</dt><dd>{totalQuantity} sản phẩm</dd></div>
                    <div><dt>Phí vận chuyển</dt><dd>{shippingFee === 0 ? 'Miễn phí' : formatCartPrice(shippingFee)}</dd></div>
                    <div className="checkout-totals__total"><dt>Tổng thanh toán</dt><dd>{formatCartPrice(finalTotalAmount)}</dd></div>
                </dl>
                {confirmError && <p className="checkout-feedback" role="alert">{confirmError}</p>}
                <p id="checkout-review-notice" className="checkout-review__notice">
                    {paymentMethod === 'vnpay'
                        ? 'Sau khi xác nhận, server Node.js sẽ ký bảo mật HMAC SHA512 và chuyển bạn sang cổng thanh toán VNPay Sandbox.'
                        : paymentMethod === 'bank_transfer'
                            ? 'Sau khi xác nhận, hệ thống sẽ chuyển bạn đến trang chuyển khoản VietQR / MB Bank để hoàn tất thanh toán.'
                            : 'Sau khi xác nhận, đơn hàng sẽ được tạo ngay và lưu vào mục Đơn hàng của tôi.'}
                </p>
                <div className="checkout-review__actions">
                    <button
                        className="checkout-button checkout-button--secondary"
                        type="button"
                        disabled={isSubmitting}
                        onClick={function () {
                            reviewRef.current?.close();
                        }}
                    >
                        Chỉnh sửa lại
                    </button>
                    <button
                        className="checkout-button"
                        type="button"
                        disabled={isSubmitting}
                        onClick={handleConfirmOrder}
                    >
                        <i className={isSubmitting ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-circle-check'}></i>
                        <span>
                            {isSubmitting
                                ? 'Đang chuyển sang VNPay...'
                                : paymentMethod === 'vnpay'
                                    ? 'Thanh toán qua VNPay'
                                    : 'Xác nhận đặt hàng'}
                        </span>
                    </button>
                </div>
            </dialog>
        </div>
    );
}
