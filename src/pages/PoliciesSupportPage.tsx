import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { PATHS } from '@/router/paths';
import './PoliciesSupportPage.scss';

const policyGroups = [
    {
        id: 'ordering',
        number: '01',
        title: 'Chính sách đặt hàng',
        description: 'Quy trình đặt mua sản phẩm tại VERDE',
        icon: 'fa-bag-shopping',
        items: [
            {
                title: 'Làm thế nào để đặt hàng?',
                content:
                    'Bạn có thể lựa chọn sản phẩm tại trang Sản phẩm, chọn màu sắc, kích thước và thêm vào giỏ hàng. Sau đó tiến hành đặt hàng theo hướng dẫn trên màn hình.',
            },
            {
                title: 'Tôi có thể đặt đồng phục theo yêu cầu không?',
                content:
                    'VERDE hỗ trợ tư vấn đồng phục theo yêu cầu về kiểu dáng, màu sắc, chất liệu và in hoặc thêu logo. Vui lòng liên hệ với đội ngũ tư vấn để được hỗ trợ.',
            },
            {
                title: 'Làm thế nào để kiểm tra đơn hàng?',
                content:
                    'Bạn có thể đăng nhập tài khoản và truy cập mục Đơn hàng của tôi để theo dõi thông tin các đơn hàng đã đặt.',
            },
        ],
    },
    {
        id: 'payment',
        number: '02',
        title: 'Chính sách thanh toán',
        description: 'Các hình thức và quy trình thanh toán',
        icon: 'fa-credit-card',
        items: [
            {
                title: 'VERDE hỗ trợ những hình thức thanh toán nào?',
                content:
                    'Khách hàng có thể lựa chọn hình thức thanh toán được hiển thị tại bước thanh toán của đơn hàng. Với đơn hàng đồng phục doanh nghiệp, vui lòng liên hệ để được tư vấn phương án phù hợp.',
            },
            {
                title: 'Tôi có nhận được xác nhận sau khi đặt hàng không?',
                content:
                    'Sau khi hoàn tất đặt hàng, thông tin đơn hàng sẽ được hiển thị trong tài khoản để bạn tiện theo dõi.',
            },
        ],
    },
    {
        id: 'shipping',
        number: '03',
        title: 'Chính sách giao hàng',
        description: 'Thông tin vận chuyển và nhận hàng',
        icon: 'fa-truck-fast',
        items: [
            {
                title: 'VERDE giao hàng đến những khu vực nào?',
                content:
                    'VERDE hỗ trợ tiếp nhận đơn hàng và giao hàng theo địa chỉ khách hàng cung cấp. Phạm vi và phương án giao hàng sẽ được xác nhận khi tư vấn đơn hàng.',
            },
            {
                title: 'Thời gian giao hàng mất bao lâu?',
                content:
                    'Thời gian giao hàng phụ thuộc vào địa chỉ nhận hàng, tình trạng sản phẩm và số lượng đặt mua. Đối với đơn hàng đồng phục thiết kế hoặc sản xuất riêng, thời gian thực hiện sẽ được thông báo khi xác nhận đơn.',
            },
        ],
    },
    {
        id: 'returns',
        number: '04',
        title: 'Chính sách đổi trả',
        description: 'Hỗ trợ khi sản phẩm gặp vấn đề',
        icon: 'fa-rotate-left',
        items: [
            {
                title: 'Trường hợp nào được hỗ trợ đổi trả?',
                content:
                    'VERDE tiếp nhận yêu cầu hỗ trợ khi sản phẩm bị lỗi do nhà sản xuất, giao sai mẫu hoặc không đúng thông tin đã xác nhận. Khách hàng vui lòng cung cấp hình ảnh sản phẩm và thông tin đơn hàng.',
            },
            {
                title: 'Tôi cần làm gì khi nhận sản phẩm bị lỗi?',
                content:
                    'Bạn hãy giữ lại sản phẩm, chụp ảnh tình trạng lỗi và liên hệ với bộ phận chăm sóc khách hàng để được hướng dẫn xử lý.',
            },
            {
                title: 'Sản phẩm đặt may riêng có được đổi trả không?',
                content:
                    'Đối với sản phẩm được thiết kế hoặc sản xuất theo yêu cầu riêng, việc hỗ trợ sẽ căn cứ vào nội dung đã xác nhận giữa hai bên và tình trạng thực tế của sản phẩm.',
            },
        ],
    },
    {
        id: 'warranty',
        number: '05',
        title: 'Chính sách bảo hành',
        description: 'Cam kết chất lượng sản phẩm',
        icon: 'fa-shield-halved',
        items: [
            {
                title: 'Sản phẩm được bảo hành trong trường hợp nào?',
                content:
                    'VERDE tiếp nhận kiểm tra và hỗ trợ đối với các lỗi kỹ thuật phát sinh từ quá trình sản xuất. Tình trạng sản phẩm sẽ được kiểm tra trước khi xác nhận phương án xử lý.',
            },
            {
                title: 'Làm sao để yêu cầu bảo hành?',
                content:
                    'Bạn vui lòng cung cấp mã đơn hàng, hình ảnh sản phẩm và mô tả vấn đề gặp phải qua trang Liên hệ để được hỗ trợ.',
            },
        ],
    },
    {
        id: 'privacy',
        number: '06',
        title: 'Chính sách bảo mật',
        description: 'Bảo vệ thông tin khách hàng',
        icon: 'fa-lock',
        items: [
            {
                title: 'VERDE sử dụng thông tin khách hàng như thế nào?',
                content:
                    'Thông tin khách hàng được sử dụng để hỗ trợ tư vấn, xử lý đơn hàng, giao hàng và chăm sóc sau mua. VERDE hướng đến việc chỉ sử dụng thông tin phù hợp với mục đích cung cấp dịch vụ.',
            },
            {
                title: 'Thông tin cá nhân của tôi có được chia sẻ không?',
                content:
                    'Thông tin cá nhân không được tùy tiện chia sẻ. Việc cung cấp thông tin cho bên liên quan chỉ được thực hiện khi cần thiết để xử lý dịch vụ hoặc theo yêu cầu pháp luật.',
            },
        ],
    },
];

const supportQuestions = [
    {
        question: 'Tôi chưa biết chọn kích thước đồng phục phù hợp?',
        answer:
            'Bạn có thể tham khảo Bảng size & Vải để xem thông tin kích thước. Nếu cần tư vấn thêm, hãy liên hệ với VERDE để được hỗ trợ.',
    },
    {
        question: 'Tôi muốn đặt số lượng lớn cho doanh nghiệp?',
        answer:
            'VERDE hỗ trợ tư vấn các đơn hàng đồng phục doanh nghiệp. Bạn có thể gửi thông tin số lượng, mẫu thiết kế và yêu cầu qua trang Liên hệ.',
    },
    {
        question: 'Tôi muốn thay đổi thông tin đơn hàng?',
        answer:
            'Bạn nên liên hệ với bộ phận hỗ trợ sớm nhất có thể và cung cấp mã đơn hàng để được kiểm tra tình trạng xử lý.',
    },
    {
        question: 'Tôi không đăng nhập được tài khoản?',
        answer:
            'Bạn có thể sử dụng chức năng Quên mật khẩu tại trang đăng nhập. Nếu vẫn gặp vấn đề, hãy gửi yêu cầu hỗ trợ đến VERDE.',
    },
];

export default function PoliciesSupportPage() {
    const [activeQuestion, setActiveQuestion] = useState<string | null>(null);
    const [activeSupportQuestion, setActiveSupportQuestion] = useState<number | null>(0);

    useEffect(() => {
        document.title = 'Chính sách & Hỗ trợ khách hàng | VERDE';
    }, []);

    function toggleQuestion(id: string) {
        setActiveQuestion((current) => (current === id ? null : id));
    }

    return (
        <div className="policies-page">
            <Header />

            <main className="policies-container">
                <nav className="policies-breadcrumb">
                    <Link to={PATHS.HOME}>Trang chủ</Link>
                    <span>/</span>
                    <span>Chính sách & Hỗ trợ</span>
                </nav>

                <section className="policies-hero">
                    <div className="policies-hero-content">
            <span className="policies-eyebrow">
              <i className="fa-solid fa-headset"></i>
              VERDE CUSTOMER CARE
            </span>

                        <h1>Chính sách & Hỗ trợ khách hàng</h1>

                        <p>
                            Mọi thông tin bạn cần biết khi mua sắm tại VERDE.
                            Chúng tôi luôn sẵn sàng đồng hành và hỗ trợ bạn trong
                            suốt quá trình lựa chọn, đặt hàng và sử dụng sản phẩm.
                        </p>

                        <a href="#policy-list" className="policies-hero-button">
                            Khám phá chính sách
                            <i className="fa-solid fa-arrow-down"></i>
                        </a>
                    </div>

                    <div className="policies-hero-decoration">
                        <div className="decoration-circle">
                            <i className="fa-solid fa-handshake"></i>
                        </div>
                        <span>Đồng hành cùng bạn</span>
                    </div>
                </section>

                <section className="policies-quick-links">
                    <a href="#ordering" className="quick-link-card">
                        <i className="fa-solid fa-cart-shopping"></i>
                        <span>Mua hàng</span>
                    </a>

                    <a href="#shipping" className="quick-link-card">
                        <i className="fa-solid fa-truck"></i>
                        <span>Giao hàng</span>
                    </a>

                    <a href="#returns" className="quick-link-card">
                        <i className="fa-solid fa-rotate-left"></i>
                        <span>Đổi trả</span>
                    </a>

                    <a href="#warranty" className="quick-link-card">
                        <i className="fa-solid fa-shield-halved"></i>
                        <span>Bảo hành</span>
                    </a>

                    <a href="#privacy" className="quick-link-card">
                        <i className="fa-solid fa-lock"></i>
                        <span>Bảo mật</span>
                    </a>
                </section>

                <section className="policies-section" id="policy-list">
                    <div className="policies-section-heading">
                        <span className="policies-section-label">THÔNG TIN DỊCH VỤ</span>
                        <h2>Chính sách của VERDE</h2>
                        <p>
                            Tìm hiểu các quy định và thông tin hỗ trợ trong quá trình
                            mua sắm và sử dụng sản phẩm.
                        </p>
                    </div>

                    <div className="policies-list">
                        {policyGroups.map((group) => (
                            <article
                                className="policy-card"
                                id={group.id}
                                key={group.id}
                            >
                                <div className="policy-card-heading">
                                    <div className="policy-icon">
                                        <i className={`fa-solid ${group.icon}`}></i>
                                    </div>

                                    <div className="policy-heading-text">
                                        <span>CHÍNH SÁCH {group.number}</span>
                                        <h3>{group.title}</h3>
                                        <p>{group.description}</p>
                                    </div>
                                </div>

                                <div className="policy-questions">
                                    {group.items.map((item, index) => {
                                        const questionId = `${group.id}-${index}`;
                                        const isOpen = activeQuestion === questionId;

                                        return (
                                            <div className="policy-question" key={questionId}>
                                                <button
                                                    type="button"
                                                    className={`policy-question-button ${isOpen ? 'active' : ''}`}
                                                    onClick={() => toggleQuestion(questionId)}
                                                    aria-expanded={isOpen}
                                                >
                                                    <span>{item.title}</span>
                                                    <i className={`fa-solid ${isOpen ? 'fa-minus' : 'fa-plus'}`}></i>
                                                </button>

                                                {isOpen && (
                                                    <p className="policy-answer">{item.content}</p>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="support-faq-section">
                    <div className="support-faq-heading">
                        <span className="policies-section-label">WE ARE HERE TO HELP</span>
                        <h2>Câu hỏi thường gặp</h2>
                        <p>
                            Một số câu hỏi phổ biến mà khách hàng thường quan tâm.
                        </p>
                    </div>

                    <div className="support-faq-list">
                        {supportQuestions.map((item, index) => (
                            <div className="support-faq-item" key={index}>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setActiveSupportQuestion((current) =>
                                            current === index ? null : index
                                        )
                                    }
                                    aria-expanded={activeSupportQuestion === index}
                                >
                                    <span>{item.question}</span>
                                    <i
                                        className={`fa-solid ${
                                            activeSupportQuestion === index ? 'fa-chevron-up' : 'fa-chevron-down'
                                        }`}
                                    ></i>
                                </button>

                                {activeSupportQuestion === index && (
                                    <p>{item.answer}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                <section className="policies-contact-banner">
                    <div className="policies-contact-icon">
                        <i className="fa-solid fa-comments"></i>
                    </div>

                    <div className="policies-contact-content">
                        <span>BẠN CẦN HỖ TRỢ THÊM?</span>
                        <h2>VERDE luôn sẵn sàng lắng nghe bạn</h2>
                        <p>
                            Đội ngũ tư vấn sẽ hỗ trợ giải đáp thắc mắc và giúp bạn
                            lựa chọn giải pháp đồng phục phù hợp.
                        </p>
                    </div>

                    <Link to={PATHS.CONTACT} className="policies-contact-button">
                        Liên hệ ngay
                        <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                </section>

                <div className="policies-size-link">
                    <div>
                        <i className="fa-solid fa-ruler-combined"></i>
                        <span>Bạn cần hỗ trợ chọn kích thước?</span>
                    </div>

                    <Link to={PATHS.SIZE_GUIDE}>
                        Xem bảng size & vải
                        <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                </div>
            </main>

            <Footer />
        </div>
    );
}
