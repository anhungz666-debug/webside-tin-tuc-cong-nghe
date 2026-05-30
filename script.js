document.addEventListener('DOMContentLoaded', () => {
    // --- 0. SLIDER FUNCTIONALITY ---
    const sliderTrack = document.getElementById('slider-track');
    const sliderDots = document.getElementById('slider-dots');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const slides = document.querySelectorAll('.slide');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoSlideInterval;

    // Create dots
    if (sliderDots && slides.length > 0) {
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            sliderDots.appendChild(dot);
        });
    }

    function updateSlider() {
        if (sliderTrack) {
            sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
        
        // Update dots
        document.querySelectorAll('.dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    function goToSlide(index) {
        currentSlide = (index + totalSlides) % totalSlides;
        updateSlider();
        resetAutoSlide();
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    // Event listeners for buttons
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Pause auto-slide on hover
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
    }

    // Start auto-slide
    startAutoSlide();

    // --- 1. XỬ LÝ MENU MOBILE (Kế thừa class .open từ CSS của bạn) ---
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
            // Hiệu ứng nhẹ cho nút toggle (nếu cần)
            navToggle.style.transform = mainNav.classList.contains('open') ? 'rotate(90deg)' : 'rotate(0)';
        });
    }

    // --- 2. LOGIC KIỂM TRA FORM (VALIDATION) ---
    const validateSearch = (e) => {
        const input = document.getElementById('searchInput');
        if (input.value.trim().length < 2) {
            e.preventDefault();
            alert("Vui lòng nhập ít nhất 2 ký tự để tìm kiếm!");
            input.focus();
        }
    };

    // Gán sự kiện cho các Form
    const searchForm = document.getElementById('searchForm');
    if (searchForm) searchForm.addEventListener('submit', validateSearch);

    const filterItems = document.querySelectorAll('.main-nav [data-filter]');
    const articleCards = Array.from(document.querySelectorAll('.news-card'));

    function applyFilter(filter) {
        articleCards.forEach(card => {
            const category = card.dataset.category;
            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });

        filterItems.forEach(item => {
            item.classList.toggle('active', item.dataset.filter === filter);
        });
    }

    filterItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const filter = item.dataset.filter;
            if (!filter) return;
            e.preventDefault();
            applyFilter(filter);

            const href = item.getAttribute('href');
            if (href && href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    applyFilter('all');

    const articleData = {
        "ai-music": {
            title: "AI và tương lai sản xuất âm nhạc",
            category: "Công nghệ",
            image: "images/AI-tuonglaiamnhac.jpg",
            summary: "Nền tảng AI giúp tạo giai điệu, phân tích xu hướng và đề xuất nội dung cho ngành giải trí.",
            detail: "Các công cụ AI hiện nay không chỉ hỗ trợ sản xuất âm nhạc mà còn phân tích hành vi người nghe, tối ưu hoá playlist và đề xuất sáng tạo cho nhạc sĩ. Ứng dụng này phù hợp với các hãng thu âm, streamer và nền tảng tin tức giải trí.",
            related: ["smartphone-review", "mobile-studio", "cloud-gaming"]
        },
        "smartphone-review": {
            title: "Smartphone mới: Thử nghiệm hiệu năng",
            category: "Review",
            image: "images/Reviewsmarphone.jpg",
            summary: "Đánh giá chi tiết về hiệu năng, camera và pin trên mẫu smartphone mới nhất.",
            detail: "Thiết bị mới nhất vượt trội trong hiệu năng đa nhân, khả năng xử lý nội dung trực tuyến, và giúp người dùng làm việc, sáng tạo nội dung và giải trí trơn tru hơn.",
            related: ["ai-music", "wireless-headphones", "seo-trends"]
        },
        "streaming-event": {
            title: "Livestream âm nhạc kết hợp công nghệ",
            category: "Sự kiện",
            image: "images/streaming-event.jpg",
            summary: "Sự kiện trực tuyến với trải nghiệm tương tác đa nền tảng dành cho người yêu âm nhạc.",
            detail: "Chuỗi livestream dùng camera 4K, âm thanh Spatial Audio và bình luận tương tác thời gian thực, mở rộng lựa chọn xem trên di động và desktop.",
            related: ["cloud-gaming", "mobile-studio", "data-security"]
        },
        "wireless-headphones": {
            title: "Chọn tai nghe không dây phù hợp",
            category: "Hướng dẫn",
            image: "images/wireless-headphones.jpg",
            summary: "So sánh chất lượng âm thanh, chống ồn và pin để chọn tai nghe tốt nhất.",
            detail: "Các mẫu tai nghe ANC hiện nay hỗ trợ nhiều codec, kết nối ổn định và thời lượng pin dài, phù hợp với nhu cầu nghe nhạc, họp trực tuyến hoặc sáng tạo nội dung.",
            related: ["smartphone-review", "mobile-studio", "ai-music"]
        },
        "cloud-gaming": {
            title: "Cloud gaming: Trải nghiệm chơi game mọi lúc",
            category: "Công nghệ",
            image: "images/cloud-gaming.jpg",
            summary: "Game đám mây giúp bạn chơi mượt mà trên mọi thiết bị mà không cần máy cấu hình cao.",
            detail: "Dịch vụ game trực tuyến loại bỏ rào cản phần cứng, cho phép trải nghiệm game chất lượng cao trên laptop, TV và cả thiết bị di động.",
            related: ["streaming-event", "smartphone-review", "data-security"]
        },
        "mobile-studio": {
            title: "Studio di động: Micro và phần mềm sáng tác",
            category: "Âm nhạc",
            image: "images/mobile-studio.jpg",
            summary: "Bộ công cụ thu âm và chỉnh sửa nhạc gọn nhẹ cho nhà sáng tạo trên đường đi.",
            detail: "Micro cầm tay, tai nghe, ứng dụng DAW và phần mềm chỉnh sửa giúp bạn sản xuất bài hát ngay khi cảm hứng đến, từ phòng thu di động đến studio cá nhân.",
            related: ["wireless-headphones", "ai-music", "seo-trends"]
        },
        "seo-trends": {
            title: "SEO cho website tin tức năm 2026",
            category: "Hướng dẫn",
            image: "images/seo-trends.jpg",
            summary: "Chiến lược nội dung và cấu trúc bài viết giúp tin tức tiếp cận độc giả chính xác hơn.",
            detail: "Tiêu đề chuẩn SEO, thẻ meta hấp dẫn và nội dung nhiều giá trị giúp trang tin tức gia tăng lượt truy cập tự nhiên và tăng thời gian xem bài viết.",
            related: ["smartphone-review", "mobile-studio", "data-security"]
        },
        "data-security": {
            title: "Bảo mật dữ liệu người dùng trong mạng xã hội",
            category: "Công nghệ",
            image: "images/data-security.jpg",
            summary: "Giải pháp bảo mật và quyền riêng tư khi sử dụng ứng dụng mạng xã hội.",
            detail: "Kiểm soát quyền truy cập, mã hoá dữ liệu và cách tiếp cận bảo mật hai lớp giúp người dùng an tâm hơn khi kết nối và chia sẻ trực tuyến.",
            related: ["streaming-event", "cloud-gaming", "seo-trends"]
        }
    };


    // --- 3. HIỆU ỨNG TƯƠNG TÁC THẺ TIN TỨC (INTERACTION) ---
    const newsCards = document.querySelectorAll('.news-card');
    newsCards.forEach(card => {
        // Hiệu ứng khi click (Active state)
        card.addEventListener('mousedown', () => {
            card.style.transform = "scale(0.97) translateY(0)";
        });
        
        card.addEventListener('mouseup', () => {
            card.style.transform = ""; // Trả về trạng thái hover của CSS
        });
    });

    // --- 4. TỐI ƯU HIỂN THỊ (RESPONSIVE LOGIC) ---
    // Tự động đóng menu khi người dùng xoay ngang màn hình hoặc phóng to trình duyệt
    window.addEventListener('resize', () => {
        if (window.innerWidth > 760) {
            mainNav.classList.remove('open');
            navToggle.style.transform = 'rotate(0)';
        }
    });

    // Cuộn trang mượt mà cho các liên kết nội bộ
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const newsModal = document.getElementById('newsModal');
    const modalBody = document.getElementById('modalBody');
    const modalCloseButtons = document.querySelectorAll('#newsModal .modal-close');

    const cards = document.querySelectorAll('.news-card');
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            const id = card.dataset.id;
            if (id) openModal(id);
        });
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const id = card.dataset.id;
                if (id) openModal(id);
            }
        });
    });

    function renderModalContent(articleId) {
        const article = articleData[articleId];
        if (!article) return;

        const imageHtml = article.image ? `<img class="card-image" src="${article.image}" alt="Ảnh ${article.title}">` : '';
        const relatedHtml = article.related.map(relatedId => {
            const relatedItem = articleData[relatedId];
            if (!relatedItem) return '';
            return `
                <article class="suggestion-card">
                  <span class="tag">${relatedItem.category}</span>
                  <h4>${relatedItem.title}</h4>
                  <p>${relatedItem.summary}</p>
                  <a href="#" class="read-more" data-id="${relatedId}">Xem tin liên quan</a>
                </article>
            `;
        }).join('');

        modalBody.innerHTML = `
            <span class="tag">${article.category}</span>
            ${imageHtml}
            <h2>${article.title}</h2>
            <p class="modal-summary">${article.summary}</p>
            <p>${article.detail}</p>
            <div class="suggestions-section">
              <h3>Các tin liên quan</h3>
              <div class="related-grid">${relatedHtml}</div>
            </div>
        `;
        bindRelatedLinks();
    }

    function openModal(articleId) {
        renderModalContent(articleId);
        if (newsModal) {
            newsModal.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal() {
        if (newsModal) {
            newsModal.classList.remove('open');
            document.body.style.overflow = '';
        }
    }

    function bindRelatedLinks() {
        document.querySelectorAll('.modal-body .read-more').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const id = link.dataset.id;
                if (id) openModal(id);
            });
        });
    }


    modalCloseButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            closeModal();
        });
    });

    if (newsModal) {
        newsModal.addEventListener('click', (e) => {
            if (e.target === newsModal) {
                closeModal();
            }
        });
    }

    // --- 5. AUTHENTICATION SYSTEM (Navigation Only) ---
    const signupBtn = document.getElementById('signupBtn');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const userStatus = document.getElementById('userStatus');
    const userName = document.getElementById('userName');

    // Initialize auth state on page load
    function initializeAuth() {
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
            showUserStatus(currentUser);
        } else {
            showAuthButtons();
        }
    }

    // Show auth buttons
    function showAuthButtons() {
        if (userStatus) userStatus.style.display = 'none';
        if (signupBtn) signupBtn.style.display = 'inline-block';
        if (loginBtn) loginBtn.style.display = 'inline-block';
    }

    // Show user status
    function showUserStatus(username) {
        if (signupBtn) signupBtn.style.display = 'none';
        if (loginBtn) loginBtn.style.display = 'none';
        if (userStatus) {
            userStatus.style.display = 'flex';
            userName.textContent = 'Chào, ' + username + '!';
        }
    }

    // Navigate to signup page
    if (signupBtn) {
        signupBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'signup.html';
        });
    }

    // Navigate to login page
    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'login.html';
        });
    }

    // Handle logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            alert('Bạn đã đăng xuất!');
            showAuthButtons();
        });
    }

    // Initialize auth on page load
    initializeAuth();
});