document.addEventListener('DOMContentLoaded', () => {
    // --- PASSWORD STRENGTH INDICATOR ---
    const passwordInput = document.getElementById('signupPassword');
    const passwordStrengthFill = document.getElementById('passwordStrengthFill');
    const passwordStrengthText = document.getElementById('passwordStrengthText');

    function calculatePasswordStrength(password) {
        let strength = 0;
        
        if (password.length >= 6) strength++;
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;

        if (strength === 0) return { level: 'none', text: 'Chưa đủ mạnh' };
        if (strength <= 2) return { level: 'weak', text: 'Yếu' };
        if (strength <= 3) return { level: 'fair', text: 'Trung bình' };
        return { level: 'strong', text: 'Mạnh' };
    }

    if (passwordInput) {
        passwordInput.addEventListener('input', () => {
            const password = passwordInput.value;
            const strength = calculatePasswordStrength(password);
            
            if (passwordStrengthFill) {
                passwordStrengthFill.className = 'strength-fill ' + strength.level;
            }
            
            if (passwordStrengthText) {
                passwordStrengthText.className = 'strength-text ' + strength.level;
                passwordStrengthText.textContent = strength.text;
            }
        });
    }

    // --- HANDLE SIGNUP FORM ---
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const fullName = document.getElementById('signupFullName').value.trim();
            const username = document.getElementById('signupUsername').value.trim();
            const phone = document.getElementById('signupPhone').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            const termsCheckbox = document.getElementById('signupTerms').checked;
            const newsletterCheckbox = document.getElementById('signupNewsletter').checked;

            // Validation
            if (!fullName || fullName.length < 3) {
                alert('Vui lòng nhập họ tên (ít nhất 3 ký tự)!');
                return;
            }

            if (username.length < 3 || username.length > 20) {
                alert('Tên đăng nhập phải có 3-20 ký tự!');
                return;
            }

            // Username validation - only letters, numbers, underscore
            const usernameRegex = /^[a-zA-Z0-9_]+$/;
            if (!usernameRegex.test(username)) {
                alert('Tên đăng nhập chỉ được chứa chữ, số và gạch dưới!');
                return;
            }

            // Phone validation
            const phoneRegex = /^[\d\s\-\+\(\)]{9,}$/;
            if (!phoneRegex.test(phone)) {
                alert('Vui lòng nhập số điện thoại hợp lệ!');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Vui lòng nhập email hợp lệ!');
                return;
            }

            if (password.length < 6) {
                alert('Mật khẩu phải có ít nhất 6 ký tự!');
                return;
            }

            if (password !== confirmPassword) {
                alert('Mật khẩu xác nhận không khớp!');
                return;
            }

            if (!termsCheckbox) {
                alert('Vui lòng đồng ý với Điều khoản sử dụng!');
                return;
            }

            // Check if username already exists
            const users = JSON.parse(localStorage.getItem('users')) || {};
            if (users[username]) {
                alert('Tên đăng nhập đã tồn tại! Vui lòng chọn tên khác.');
                return;
            }

            // Check if email already exists
            const emailExists = Object.values(users).some(user => user.email === email);
            if (emailExists) {
                alert('Email này đã được đăng ký! Vui lòng sử dụng email khác.');
                return;
            }

            // Save user with complete information
            users[username] = {
                fullName: fullName,
                username: username,
                password: password,
                email: email,
                phone: phone,
                newsletter: newsletterCheckbox,
                createdAt: new Date().toISOString()
            };
            localStorage.setItem('users', JSON.stringify(users));

            // Login user
            localStorage.setItem('currentUser', username);
            alert('Đăng ký thành công! Chào mừng ' + fullName + '!');
            
            // Redirect to home page
            window.location.href = 'index.html';
        });
    }

    // --- HANDLE LOGIN FORM ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = document.getElementById('loginUsername').value.trim();
            const password = document.getElementById('loginPassword').value;

            // Get users from storage
            const users = JSON.parse(localStorage.getItem('users')) || {};

            // Check credentials
            if (!users[username]) {
                alert('Tên đăng nhập không tồn tại!');
                return;
            }

            if (users[username].password !== password) {
                alert('Mật khẩu không chính xác!');
                return;
            }

            // Login user
            localStorage.setItem('currentUser', username);
            alert('Đăng nhập thành công! Chào mừng ' + username + '!');
            
            // Redirect to home page
            window.location.href = 'index.html';
        });
    }
});
