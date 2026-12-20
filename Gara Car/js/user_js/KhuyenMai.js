


function tai_khuyen_mai() {
    fetch('data/KhuyenMai.json')
        .then(function doc_phan_hoi(phan_hoi_http) { return phan_hoi_http.json(); })
        .then(function hien_thi_khuyen_mai(du_lieu_nhan_duoc) {
            const danh_sach_khuyen_mai = document.getElementById('danh_sach_khuyen_mai');
            if (!Array.isArray(du_lieu_nhan_duoc)) {
                throw new Error('Dữ liệu khuyến mãi không đúng định dạng.');
            }

            function dinh_dang_ngay(ngay) {
                const ngay_can_dinh_dang = new Date(ngay);
                return ngay_can_dinh_dang.toLocaleDateString('vi-VN');
            }

            let noi_dung_khuyen_mai = '';
            for (let chi_so = 0; chi_so < du_lieu_nhan_duoc.length; chi_so++) {
                const khuyen_mai = du_lieu_nhan_duoc[chi_so];
                let trang_thai = "Chưa xác định";
                if (khuyen_mai.TrangThai) {
                    trang_thai = khuyen_mai.TrangThai;
                }
                let lop_nhan = "nhan_da_ket_thuc";
                if (trang_thai === "Đang diễn ra") {
                    lop_nhan = "nhan_dang_dien_ra";
                } else if (trang_thai === "Sắp diễn ra") {
                    lop_nhan = "nhan_sap_dien_ra";
                }
                const duoc_dat_lich = trang_thai === "Đang diễn ra" || trang_thai === "Sắp diễn ra";
                let nut_dat_lich = `<span class="nut_khuyen_mai nut_khuyen_mai_het_han" aria-disabled="true">${trang_thai}</span>`;
                if (duoc_dat_lich) {
                    nut_dat_lich = '<a href="DatLichHen.html" class="nut_khuyen_mai">Đặt lịch ngay</a>';
                }

                noi_dung_khuyen_mai += `
                    <div class="the_khuyen_mai">
                        <span class="nhan_khuyen_mai ${lop_nhan}">${trang_thai}</span>
                        <h3 class="tieu_de_khuyen_mai">${khuyen_mai.TenKM}</h3>
                        <div class="muc_giam_gia">GIẢM ${khuyen_mai.PhanTramGiam}%</div>
                        <div class="ngay_khuyen_mai">
                            <i class="far fa-clock"></i> ${dinh_dang_ngay(khuyen_mai.NgayBatDau)} - ${dinh_dang_ngay(khuyen_mai.NgayKetThuc)}
                        </div>
                        ${nut_dat_lich}
                    </div>
                `;
            }

            danh_sach_khuyen_mai.innerHTML = noi_dung_khuyen_mai;
        })
        .catch(function bao_loi_tai_du_lieu(loi_tai_du_lieu) {
            console.error('Lỗi khi tải khuyến mãi:', loi_tai_du_lieu);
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

function khoi_tao_trang_khuyen_mai() {
    tai_bo_cuc_trang();
    tai_khuyen_mai();
}

document.addEventListener('DOMContentLoaded', khoi_tao_trang_khuyen_mai);