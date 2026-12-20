


function tra_cuu_bao_hanh() {
    const gia_tri_nhap = document.getElementById('o_nhap_tra_cuu').value.trim();
    const vung_ket_qua = document.getElementById('ket_qua_bao_hanh');

    if (!gia_tri_nhap) {
        alert('Vui lòng nhập mã bảo hành hoặc mã hóa đơn dịch vụ!');
        return;
    }
    fetch('data/BaoHanh.json')
        .then(function doc_phan_hoi(ket_qua_http) { return ket_qua_http.json(); })
        .then(function tim_va_hien_thi(du_lieu_nhan_duoc) {
            const tu_khoa_tim = gia_tri_nhap.toUpperCase();
            let bao_hanh = null;
            for (let chi_so = 0; chi_so < du_lieu_nhan_duoc.length; chi_so++) {
                const muc_du_lieu_hien_tai = du_lieu_nhan_duoc[chi_so];
                let ma_bao_hanh = '';
                let ma_hoa_don = '';
                if (muc_du_lieu_hien_tai.MaBH) ma_bao_hanh = muc_du_lieu_hien_tai.MaBH;
                if (muc_du_lieu_hien_tai.MaHD_DV) ma_hoa_don = muc_du_lieu_hien_tai.MaHD_DV;

                if (String(ma_bao_hanh).toUpperCase() === tu_khoa_tim ||
                    String(ma_hoa_don).toUpperCase() === tu_khoa_tim) {
                    bao_hanh = muc_du_lieu_hien_tai;
                    break;
                }
            }

            if (bao_hanh) {
                hien_thi_ket_qua_bao_hanh(bao_hanh);
            } else {
                
                vung_ket_qua.style.display = 'block';
                vung_ket_qua.innerHTML = `
                    <div style="text-align:center; padding: 30px; color: #A31C1B;">
                        <i class="fas fa-exclamation-circle" style="font-size: 50px; margin-bottom: 15px;"></i>
                        <h3>Không tìm thấy thông tin bảo hành: ${gia_tri_nhap}</h3>
                        <p style="color: #666; margin-top: 10px;">Vui lòng kiểm tra mã bảo hành hoặc mã hóa đơn dịch vụ.</p>
                    </div>`;
            }
        })
        .catch(function bao_loi_tai_du_lieu(loi_phat_sinh) {
            console.error('Lỗi tải dữ liệu bảo hành:', loi_phat_sinh);
        });
}

function hien_thi_ket_qua_bao_hanh(bao_hanh) {
    const vung_ket_qua = document.getElementById('ket_qua_bao_hanh');
    vung_ket_qua.style.display = 'block';

    
    function dinh_dang_ngay(chuoi_ngay) {
        const ngay_can_dinh_dang = new Date(chuoi_ngay);
        return ngay_can_dinh_dang.toLocaleDateString('vi-VN');
    }

    const lop_trang_thai_hien_thi = bao_hanh.TrangThai === 'Đang kích hoạt' ? 'trang_thai_hieu_luc' : 'trang_thai_het_han';

    let noi_dung_lich_su_html = '';
    if (bao_hanh.ChiTietBaoHanh && bao_hanh.ChiTietBaoHanh.length > 0) {
        let cac_dong_du_lieu = '';
        for (let chi_so = 0; chi_so < bao_hanh.ChiTietBaoHanh.length; chi_so++) {
            const ct = bao_hanh.ChiTietBaoHanh[chi_so];
            cac_dong_du_lieu += `
                <tr>
                <td style="text-align: center; font-weight: bold;">${ct.LanSuDung}</td>
                <td>${dinh_dang_ngay(ct.NgaySuDung)}</td>
                <td>${ct.ChiTietLoi}</td>
                </tr>
            `;
        }
        
        noi_dung_lich_su_html = `
            <table class="bang_lich_su">
                <thead>
                    <tr>
                        <th style="width: 10%; text-align: center;">Lần</th>
                        <th style="width: 25%;">Ngày xử lý</th>
                        <th>Chi tiết lỗi & Khắc phục</th>
                    </tr>
                </thead>
                <tbody>${cac_dong_du_lieu}</tbody>
            </table>
        `;
    } else {
        noi_dung_lich_su_html = `<p style="color: #666; font-style: italic; margin-top: 15px; padding: 15px; background: #f9f9f9; border-radius: 10px;">Chưa phát sinh lịch sử sử dụng bảo hành nào.</p>`;
    }

    vung_ket_qua.innerHTML = `
        <div class="dau_ket_qua">
            <h3>Mã bảo hành: ${bao_hanh.MaBH}</h3>
            <span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${bao_hanh.TrangThai}</span>
        </div>

        <div class="luoi_thong_tin">
            <div class="muc_thong_tin">
                <label>Loại bảo hành</label>
                <span>${bao_hanh.LoaiBH}</span>
            </div>
            <div class="muc_thong_tin">
                <label>Mã hóa đơn gốc</label>
                <span>${bao_hanh.MaHD_DV}</span>
            </div>
            <div class="muc_thong_tin">
                <label>Ngày kích hoạt</label>
                <span>${dinh_dang_ngay(bao_hanh.NgayKichHoat)}</span>
            </div>
            <div class="muc_thong_tin">
                <label>Ngày hết hạn</label>
                <span>${dinh_dang_ngay(bao_hanh.NgayHetHan)}</span>
            </div>
        </div>

        <div class="khu_vuc_lich_su">
            <h4 style="color: #333; border-left: 4px solid #A31C1B; padding-left: 10px; font-size: 18px;">Lịch sử sử dụng</h4>
            ${noi_dung_lich_su_html}
        </div>
    `;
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

function khoi_tao_trang_bao_hanh() {
    tai_bo_cuc_trang();
    document.getElementById('nut_tra_cuu').addEventListener('click', tra_cuu_bao_hanh);
}

document.addEventListener('DOMContentLoaded', khoi_tao_trang_bao_hanh);