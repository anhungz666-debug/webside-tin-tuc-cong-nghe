$(document).ready(function() {
    // ========== 1. FILTERING FUNCTIONALITY ==========
    const allArticles = [
        { category: 'tech', tag: 'AI', title: 'AI và tương lai sản xuất âm nhạc', description: 'Hệ thống CMS hỗ trợ biên tập nội dung, giúp phân loại tin tức công nghệ và tin giải trí âm nhạc chuẩn hóa.', image: 'https://images.unsplash.com/photo-1677442d019cecf8d11fa683818a1a26ff90222b5?auto=format&fit=crop&w=400&q=80' },
        { category: 'tech', tag: 'Web', title: 'Kỷ nguyên mới của Web Development với WebGPU', description: 'WebGPU mở ra khả năng đồ họa cao cấp ngay trên trình duyệt.', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80' },
        { category: 'tech', tag: 'Cloud', title: 'Hạ tầng cloud hiện đại: Kubernetes & Beyond', description: 'Tối ưu triển khai, autoscaling và quản trị hạ tầng đám mây.', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80' },
        { category: 'tech', tag: 'Security', title: 'Bảo mật ứng dụng: OWASP & best practices', description: 'Những lỗ hổng phổ biến và cách khắc phục hiệu quả.', image: 'https://images.unsplash.com/photo-1555066932-6c9b2d2b6b68?auto=format&fit=crop&w=400&q=80' },
        { category: 'tech', tag: 'IoT', title: 'Internet of Things: Kết nối thiết bị thông minh', description: 'IoT trong nhà thông minh và các chuẩn kết nối mới.', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80' },
        { category: 'review', tag: 'Review', title: 'Smartphone mới: Thử nghiệm hiệu năng', description: 'Thiết kế layout chuẩn, duy trì lưới grid đồng bộ giữa các module để hiển thị tin tức rõ ràng, sắc nét.', image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=400&q=80' },
        { category: 'event', tag: 'Sự kiện', title: 'Livestream âm nhạc kết hợp công nghệ', description: 'Sự kiện trực tuyến với trải nghiệm đa nền tảng và hệ thống điều hướng thân thiện cho người dùng.', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80' },
        { category: 'music', tag: 'Âm nhạc', title: 'Album mới: Âm nhạc điện tử thịnh hành 2026', description: 'Bản phối mới và review về album điện tử hot nhất mùa hè.', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80' },
        { category: 'guide', tag: 'Hướng dẫn', title: 'Chọn tai nghe không dây phù hợp', description: 'Quy tắc định dạng tiêu đề và thẻ bài viết giúp tối ưu SEO và đồng bộ phong cách nội dung.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80' },
        { category: 'tech', tag: 'DevOps', title: 'CI/CD: Tối ưu pipeline với GitHub Actions', description: 'Tự động hoá build, test và deploy nhanh chóng.', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80' },
        { category: 'tech', tag: 'AI', title: 'Lập trình mô hình nhỏ: TinyML trên thiết bị biên', description: 'Chạy mô hình ML nhẹ trên microcontrollers.', image: 'https://images.unsplash.com/photo-1581091012184-7f14a7d3a6c6?auto=format&fit=crop&w=400&q=80' },
        { category: 'tech', tag: 'Cloud', title: 'Serverless: Khi nào nên dùng?', description: 'Lợi ích và giới hạn của kiến trúc serverless.', image: 'https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&w=400&q=80' },
        { category: 'tech', tag: 'Security', title: 'Zero Trust: Kiến trúc bảo mật hiện đại', description: 'Thiết kế hệ thống không còn tin tưởng mặc định.', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=80' },
        { category: 'review', tag: 'Review', title: 'Laptop gaming: Hiệu suất và giá', description: 'So sánh chi tiết các mẫu laptop gaming hàng đầu năm 2026.', image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRbecdDMXF8L6utjy4gsa7j005KUHC1FKz5YATqS672aGkxNd-MD7ASk6mWtQ5Oq1fi7E9Mtn7fECYMJqzNBtaCFBt6k7YQ5c8EDVmge-QPHoR6cH0OREvELASK58vI44-c6ghyTqq1qg&usqp=CAc' },
        { category: 'tech', tag: 'Web', title: 'Progressive Web Apps: Hướng dẫn cơ bản', description: 'PWAs làm web app hoạt động offline và nhanh hơn.', image: 'https://images.unsplash.com/photo-1526378728034-3e2e6e66a3d1?auto=format&fit=crop&w=400&q=80' }
    ];

    // Filter button functionality
    function applyFilter(selectedFilter) {
        $('.filter-btn').removeClass('active');
        $('.filter-btn[data-filter="' + selectedFilter + '"]').addClass('active');

        $('.news-card').fadeOut(300, function() {
            if (selectedFilter === 'all') {
                $('.news-card').fadeIn(300);
            } else {
                $('.news-card[data-category="' + selectedFilter + '"]').fadeIn(300);
                $('.news-card[data-category!="' + selectedFilter + '"]').hide();
            }
        });
    }

    $('.filter-btn').on('click', function() {
        const selectedFilter = $(this).data('filter');
        applyFilter(selectedFilter);
    });

    // Navigation links trigger filtering as well
    $(document).on('click', 'a.nav-filter', function(e) {
        e.preventDefault();
        const selectedFilter = $(this).data('filter');

        if (selectedFilter) {
            applyFilter(selectedFilter);
        }

        const target = $(this).attr('href');
        if (target && $(target).length) {
            $('html, body').animate({ scrollTop: $(target).offset().top - 80 }, 800);
        }
    });

    // ========== 2. INFINITE SCROLL FUNCTIONALITY ==========
    let articlesLoaded = 0;
    let isLoading = false; // Cờ để tránh tải nhiều lần cùng lúc
    let hasMoreArticles = true; // Cờ để kiểm tra còn bài viết hay không

    // Hàm tải thêm bài viết
    function loadMoreArticles() {
        if (isLoading || !hasMoreArticles) return;

        const $loader = $('#loader');
        const $grid = $('#articleGrid');

        isLoading = true;
        $loader.show();

        // Simulate AJAX delay
        setTimeout(function() {
            const newArticles = allArticles.slice(articlesLoaded, articlesLoaded + 3);
            
            if (newArticles.length > 0) {
                newArticles.forEach(function(article) {
                    const $card = createArticleCard(article);
                    $grid.append($card);
                    $card.hide().fadeIn(500);
                });
                articlesLoaded += newArticles.length;
                
                if (articlesLoaded >= allArticles.length) {
                    hasMoreArticles = false;
                    // Hiển thị thông báo khi hết bài viết
                    setTimeout(function() {
                        $loader.hide().after(
                            '<div style="text-align: center; padding: 20px; color: #888;">Không còn bài viết nào</div>'
                        );
                    }, 500);
                }
            }

            // Hide loader
            $loader.hide();
            isLoading = false;
            checkAutoLoad();
        }, 1000);
    }

    function checkAutoLoad() {
        if (isLoading || !hasMoreArticles) return;

        const scrollTop = $(window).scrollTop();
        const windowHeight = $(window).height();
        const documentHeight = $(document).height();

        // Nếu còn ở gần cuối trang hoặc nội dung chưa đủ cao để cuộn
        if (scrollTop + windowHeight >= documentHeight - 500 || documentHeight <= windowHeight + 100) {
            loadMoreArticles();
        }
    }

    // Phát hiện cuộn đến gần cuối trang
    $(window).on('scroll', function() {
        checkAutoLoad();
    });

    $(window).on('resize', function() {
        checkAutoLoad();
    });

    // ========== 3. CREATE ARTICLE CARD ==========
    function createArticleCard(article) {
        return $(`
            <article class="news-card" data-category="${article.category}" tabindex="0">
                <img src="${article.image}" alt="${article.title}" class="card-image lazy-image" data-src="${article.image}">
                <span class="tag">${article.tag}</span>
                <h3>${article.title}</h3>
                <p>${article.description}</p>
                <a href="#" class="read-more open-modal" data-title="${article.title}">Đọc thêm</a>
            </article>
        `);
    }

    // Render initial articles from the allArticles array (replace static placeholders)
    (function renderInitialArticles() {
        const $grid = $('#articleGrid');
        $grid.empty();
        const initialCount = Math.min(6, allArticles.length);
        for (let i = 0; i < initialCount; i++) {
            const $card = createArticleCard(allArticles[i]);
            $grid.append($card);
        }
        articlesLoaded = initialCount;
        $(document).trigger('contentUpdated');
        checkAutoLoad();
    })();

    // ========== 4. LAZY LOADING IMAGES ==========
    function lazyLoadImages() {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = $(entry.target);
                    const src = img.data('src');
                    
                    if (src) {
                        img.attr('src', src).removeAttr('data-src');
                        img.addClass('loaded');
                        observer.unobserve(entry.target);
                    }
                }
            });
        }, {
            threshold: 0.1
        });

        $('.lazy-image').each(function() {
            imageObserver.observe(this);
        });
    }

    // ========== 5. MODAL POPUP ==========
    const $modal = $('#newsModal');
    const $modalBody = $('#modalBody');

    $(document).on('click', '.open-modal', function(e) {
        e.preventDefault();
        const title = $(this).data('title');
        
        $modalBody.html(`
            <h2>${title}</h2>
            <p>Đây là nội dung chi tiết của bài viết: <strong>${title}</strong></p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <img src="https://images.unsplash.com/photo-1633356122544-f134324ef6db?auto=format&fit=crop&w=600&q=80" alt="Modal image" style="width: 100%; border-radius: 8px; margin: 20px 0;">
            <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        `);
        $modal.fadeIn(300).addClass('show');
    });

    $('.modal-close').on('click', function() {
        $modal.fadeOut(300).removeClass('show');
    });

    $(window).on('click', function(event) {
        if ($(event.target).is($modal)) {
            $modal.fadeOut(300).removeClass('show');
        }
    });

    // ========== 6. SMOOTH ANIMATIONS & SCROLL EFFECTS ==========
    // Smooth scroll animation
    $(document).on('click', 'a[href^="#"]', function(e) {
        const target = $(this).attr('href');
        if ($(target).length) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: $(target).offset().top - 80
            }, 800);
        }
    });

    // Card hover animation
    $(document).on('mouseenter', '.news-card', function() {
        $(this).stop().animate({
            transform: 'translateY(-5px)'
        }, 200);
    });

    $(document).on('mouseleave', '.news-card', function() {
        $(this).stop().animate({
            transform: 'translateY(0)'
        }, 200);
    });

    // ========== 7. SCROLL REVEAL ANIMATION ==========
    function scrollReveal() {
        $.fn.isInViewport = function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();
            return elementBottom > viewportTop && elementTop < viewportBottom;
        };

        $(window).on('scroll', function() {
            $('.news-card:not(.revealed)').each(function() {
                if ($(this).isInViewport()) {
                    $(this).addClass('revealed');
                    $(this).delay(Math.random() * 200).fadeIn(500);
                }
            });
        });
    }

    // ========== 8. SEARCH FUNCTIONALITY ==========
    $('#searchForm').on('submit', function(e) {
        e.preventDefault();
        const query = $('#searchInput').val().toLowerCase().trim();
        
        if (query.length < 2) {
            alert('Vui lòng nhập ít nhất 2 ký tự để tìm kiếm!');
            return;
        }

        // Filter cards based on search query
        $('.news-card').fadeOut(300, function() {
            $(this).each(function() {
                const cardText = $(this).text().toLowerCase();
                if (cardText.includes(query)) {
                    $(this).fadeIn(300);
                } else {
                    $(this).hide();
                }
            });
        });

        $('#searchInput').val('');
    });

    // ========== 9. AUTH (SIGNUP / LOGIN) FUNCTIONALITY ==========
    // Append auth modal already present in DOM; wire up buttons
    const $signupBtn = $('#signupBtn');
    const $loginBtn = $('#loginBtn');
    const $authModal = $('#authModal');
    const $signupForm = $('#authSignupForm');
    const $loginForm = $('#authLoginForm');
    const $userStatus = $('#userStatus');

    function showUser(email) {
        $('#userName').text(email);
        $userStatus.show();
        $signupBtn.hide();
        $loginBtn.hide();
        localStorage.setItem('tn_current_user', email);
    }

    function hideUser() {
        $('#userName').text('');
        $userStatus.hide();
        $signupBtn.show();
        $loginBtn.show();
        localStorage.removeItem('tn_current_user');
    }

    // Restore session if exists
    const currentUser = localStorage.getItem('tn_current_user');
    if (currentUser) showUser(currentUser);

    $signupBtn.on('click', function() {
        $signupForm.show();
        $loginForm.hide();
        $authModal.fadeIn(180);
    });

    $loginBtn.on('click', function() {
        $signupForm.hide();
        $loginForm.show();
        $authModal.fadeIn(180);
    });

    $(document).on('click', '.auth-close', function() {
        $authModal.fadeOut(180);
    });

    $('#switchToLogin').on('click', function(e) {
        e.preventDefault();
        $signupForm.hide();
        $loginForm.show();
    });

    $('#switchToSignup').on('click', function(e) {
        e.preventDefault();
        $signupForm.show();
        $loginForm.hide();
    });

    // Simple client-side storage for demo purposes
    function getUsers() {
        return JSON.parse(localStorage.getItem('tn_users') || '[]');
    }

    function saveUsers(users) {
        localStorage.setItem('tn_users', JSON.stringify(users));
    }

    $signupForm.on('submit', function(e) {
        e.preventDefault();
        const email = $('#regEmail').val().trim().toLowerCase();
        const pwd = $('#regPassword').val();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            alert('Email không hợp lệ');
            return;
        }

        if (pwd.length < 6) {
            alert('Mật khẩu phải có ít nhất 6 ký tự');
            return;
        }

        const users = getUsers();
        if (users.find(u => u.email === email)) {
            alert('Email này đã được đăng ký');
            return;
        }

        users.push({ email: email, password: btoa(pwd) });
        saveUsers(users);
        showUser(email);
        $authModal.fadeOut(180);
        alert('Đăng ký thành công — tài khoản đã được lưu (demo local)');
    });

    $loginForm.on('submit', function(e) {
        e.preventDefault();
        const email = $('#loginEmail').val().trim().toLowerCase();
        const pwd = $('#loginPassword').val();

        const users = getUsers();
        const found = users.find(u => u.email === email && atob(u.password) === pwd);
        if (!found) {
            alert('Thông tin đăng nhập không đúng');
            return;
        }

        showUser(email);
        $authModal.fadeOut(180);
        alert('Đăng nhập thành công');
    });

    $('#logoutBtn').on('click', function() {
        hideUser();
    });

    // ========== 10. INITIALIZE ==========
    scrollReveal();
    lazyLoadImages();

    // Reinitialize lazy loading when new images are added
    $(document).on('contentUpdated', function() {
        lazyLoadImages();
    });
});
