


function tai_thong_tin_lien_he() {
    fetch('data/LienHe.json')
        .then(function doc_phan_hoi(phan_hoi_http) { return phan_hoi_http.json(); })
        .then(function hien_thi_lien_he(du_lieu_nhan_duoc) {
            const danh_sach_lien_he = document.getElementById('danh_sach_lien_he');
            let noi_dung_html = '';

            for (let chi_so = 0; chi_so < du_lieu_nhan_duoc.length; chi_so++) {
                const coso = du_lieu_nhan_duoc[chi_so];
                noi_dung_html += `
                    <div class="the_lien_he">
                        <div class="thong_tin_lien_he">
                            <h3>${coso.TenCoSo}</h3>
                            <p><i class="fas fa-map-marker-alt"></i> <strong>Địa chỉ:</strong>&nbsp; ${coso.DiaChi}</p>
                            
                            <p><i class="fas fa-phone"></i> <strong>Hotline:</strong>&nbsp; ${coso.DienThoai}</p>
                            <p><i class="fas fa-envelope"></i> <strong>Email:</strong>&nbsp; ${coso.Email}</p>
                        </div>
                        <div class="ban_do_lien_he">
                            <!-- Chèn link Google Maps trực tiếp vào iframe -->
                            <iframe 
                                src="${coso.BanDo}" 
                                allowfullscreen="" 
                                loading="lazy" 
                                referrerpolicy="no-referrer-when-downgrade">
                            </iframe>
                        </div>
                    </div>
                `;
            }

            danh_sach_lien_he.innerHTML = noi_dung_html;
        })
        .catch(function bao_loi_tai_du_lieu(loi_tai_du_lieu) {
            console.error('Lỗi khi tải thông tin liên hệ:', loi_tai_du_lieu);
        });
}




function lay_ten_tap_tin_hien_tai() {
    let ten_tap_tin = window.location.pathname.split('/').pop();
    if (ten_tap_tin === '') {
        ten_tap_tin = 'index.html';
    }
    return ten_tap_tin;
}

function danh_dau_lien_ket_dieu_huong() {
    const ten_tap_tin_hien_tai = lay_ten_tap_tin_hien_tai();
    const cac_lien_ket_dieu_huong = document.querySelectorAll('.dau_trang_chinh nav a');
    for (let chi_so = 0; chi_so < cac_lien_ket_dieu_huong.length; chi_so++) {
        const lien_ket_hien_tai = cac_lien_ket_dieu_huong[chi_so];
        if (lien_ket_hien_tai.getAttribute('href') === ten_tap_tin_hien_tai) {
            lien_ket_hien_tai.style.color = '#A31C1B';
            lien_ket_hien_tai.style.fontWeight = 'bold';
        }
    }
}

function tai_bo_cuc_trang() {
    fetch('includes/header.html')
        .then(function doc_dau_trang(phan_hoi_http) { return phan_hoi_http.text(); })
        .then(function chen_dau_trang(du_lieu_nhan_duoc) {
            document.getElementById('vung_dau_trang').innerHTML = du_lieu_nhan_duoc;

            danh_dau_lien_ket_dieu_huong();
        });

    fetch('includes/footer.html')
        .then(function doc_chan_trang(phan_hoi_http) { return phan_hoi_http.text(); })
        .then(function chen_chan_trang(du_lieu_nhan_duoc) {
            document.getElementById('vung_chan_trang').innerHTML = du_lieu_nhan_duoc;
        });
}

function khoi_tao_trang_lien_he() {
    tai_bo_cuc_trang();
    tai_thong_tin_lien_he();
}

document.addEventListener('DOMContentLoaded', khoi_tao_trang_lien_he);