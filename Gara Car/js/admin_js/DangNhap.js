// =========================================
// INITIALIZATION & LOGIN HANDLER
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('bieu_mau_dang_nhap');
    const usernameInput = document.getElementById('ten_dang_nhap');
    const passwordInput = document.getElementById('mat_khau');
    const togglePassword = document.getElementById('nut_hien_mat_khau');
    const errorMessage = document.getElementById('thong_bao_loi_dang_nhap');

    togglePassword.addEventListener('click', () => {
        const isPassword = passwordInput.getAttribute('type') === 'password';
        passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
        togglePassword.classList.toggle('fa-eye');
        togglePassword.classList.toggle('fa-eye-slash');
    });

    [usernameInput, passwordInput].forEach(input => {
        input.addEventListener('input', () => {
            errorMessage.style.display = 'none';
        });
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (username === 'admin' && password === '123456') {
            localStorage.setItem('isAdminLoggedIn', 'true');
            localStorage.setItem('adminUsername', username);

            window.location.href = 'dashboard.html';
        } else {
            errorMessage.style.display = 'flex';
            passwordInput.value = '';
            passwordInput.focus();
        }
    });
});