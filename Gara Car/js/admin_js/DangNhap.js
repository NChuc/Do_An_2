


document.addEventListener('DOMContentLoaded', () => {
    const bieu_mau_dang_nhap = document.getElementById('bieu_mau_dang_nhap');
    const o_nhap_ten_dang_nhap = document.getElementById('ten_dang_nhap');
    const o_nhap_mat_khau = document.getElementById('mat_khau');
    const nut_hien_an_mat_khau = document.getElementById('nut_hien_mat_khau');
    const thong_bao_loi = document.getElementById('thong_bao_loi_dang_nhap');

    nut_hien_an_mat_khau.addEventListener('click', function() {
        const dang_hien_mat_khau = o_nhap_mat_khau.getAttribute('type') === 'password';
        o_nhap_mat_khau.setAttribute('type', dang_hien_mat_khau ? 'text' : 'password');
        nut_hien_an_mat_khau.classList.toggle('fa-eye');
        nut_hien_an_mat_khau.classList.toggle('fa-eye-slash');
    });

    o_nhap_ten_dang_nhap.addEventListener('input', function() {
        thong_bao_loi.style.display = 'none';
    });
    o_nhap_mat_khau.addEventListener('input', function() {
        thong_bao_loi.style.display = 'none';
    });

    bieu_mau_dang_nhap.addEventListener('submit', function(su_kien_ngan) {
        su_kien_ngan.preventDefault();

        const ten_dang_nhap_nhap = o_nhap_ten_dang_nhap.value.trim();
        const mat_khau_nhap = o_nhap_mat_khau.value.trim();

        if (ten_dang_nhap_nhap === 'admin' && mat_khau_nhap === '123456') {
            localStorage.setItem('isAdminLoggedIn', 'true');
            localStorage.setItem('adminUsername', ten_dang_nhap_nhap);

            window.location.href = 'dashboard.html';
        } else {
            thong_bao_loi.style.display = 'flex';
            o_nhap_mat_khau.value = '';
            o_nhap_mat_khau.focus();
        }
    });
});