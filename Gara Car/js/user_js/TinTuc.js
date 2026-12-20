


function tai_tin_tuc() {
    fetch('data/TinTuc.json')
        .then(function doc_phan_hoi(phan_hoi_http) { return phan_hoi_http.json(); })
        .then(function hien_thi_tin_tuc(du_lieu_nhan_duoc) {
            const danh_sach_tin_tuc = document.getElementById('danh_sach_tin_tuc');
            let noi_dung_html = '';

            function dinh_dang_ngay(chuoi_ngay) {
                const ngay_can_dinh_dang = new Date(chuoi_ngay);
                return ngay_can_dinh_dang.toLocaleDateString('vi-VN');
            }

            for (let chi_so = 0; chi_so < du_lieu_nhan_duoc.length; chi_so++) {
                const tin_tuc_duoc_hien_thi = du_lieu_nhan_duoc[chi_so];
                noi_dung_html += `
                    <div class="the_tin_tuc">
                        <div class="khung_anh_tin_tuc">
                            <img src="${tin_tuc_duoc_hien_thi.HinhAnh}" alt="${tin_tuc_duoc_hien_thi.TieuDe}" class="anh_tin_tuc" onerror="this.src='images/banner.jpg'">
                        </div>
                        <div class="noi_dung_tin_tuc">
                            <div class="thong_tin_tin_tuc">
                                <span><i class="far fa-calendar-alt"></i> ${dinh_dang_ngay(tin_tuc_duoc_hien_thi.NgayDang)}</span>
                                <span><i class="far fa-eye"></i> ${tin_tuc_duoc_hien_thi.LuotXem}</span>
                            </div>
                            <a href="#" class="tieu_de_tin_tuc"><h3>${tin_tuc_duoc_hien_thi.TieuDe}</h3></a>
                            <p class="tom_tat_tin_tuc">${tin_tuc_duoc_hien_thi.TomTat}</p>
                            <a href="#" class="nut_xem_them" onclick="alert('Tính năng xem chi tiết sẽ được xây dựng sau!')">Đọc tiếp <i class="fas fa-arrow-right" style="margin-left: 5px;"></i></a>
                        </div>
                    </div>
                `;
            }

            danh_sach_tin_tuc.innerHTML = noi_dung_html;
        })
        .catch(function bao_loi_tai_du_lieu(loi_tai_du_lieu) {
            console.error('Lỗi khi tải tin tức:', loi_tai_du_lieu);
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

function khoi_tao_trang_tin_tuc() {
    tai_bo_cuc_trang();
    tai_tin_tuc();
}

document.addEventListener('DOMContentLoaded', khoi_tao_trang_tin_tuc);