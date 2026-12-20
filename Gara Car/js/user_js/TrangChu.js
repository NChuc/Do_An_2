


let danh_sach_dich_vu = [];
let ma_dich_vu_dang_mo = '';

function dinh_dang_tien_vnd(gia) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(gia) || 0);
}




function tai_danh_sach_dich_vu() {
    fetch('data/dichvu.json')
        .then(function kiem_tra_phan_hoi(phan_hoi_http) {
            if (!phan_hoi_http.ok) throw new Error('Không thể tải dữ liệu dịch vụ');
            return phan_hoi_http.json();
        })
        .then(function hien_thi_danh_sach(du_lieu_nhan_duoc) {
            danh_sach_dich_vu = du_lieu_nhan_duoc;
            const vung_danh_sach_dich_vu = document.getElementById('danh_sach_dich_vu');
            if (!vung_danh_sach_dich_vu) return;

            let noi_dung_html = '';
            for (let chi_so = 0; chi_so < du_lieu_nhan_duoc.length; chi_so++) {
                const dich_vu_dang_xu_ly = du_lieu_nhan_duoc[chi_so];
                if (dich_vu_dang_xu_ly.trangThai !== 'Đang hoạt động') continue;
                noi_dung_html += `
                    <div class="the_dich_vu">
                        <img src="${dich_vu_dang_xu_ly.hinhAnh}" alt="${dich_vu_dang_xu_ly.tenDV}" class="anh_bo_tron">
                        <div class="noi_dung_dich_vu">
                            <h3 class="ten_dich_vu">${dich_vu_dang_xu_ly.tenDV}</h3>
                            <p>${dich_vu_dang_xu_ly.tenGoi}</p>
                            <p class="mo_ta_dich_vu">${dich_vu_dang_xu_ly.moTa}</p>
                            <div class="chan_the_dich_vu">
                                <span class="gia_dich_vu" style="color: var(--primary-color); font-weight: bold; font-size: 18px;">
                                    ${dinh_dang_tien_vnd(dich_vu_dang_xu_ly.gia)}
                                </span>
                                <button type="button" class="nut_dat_nho" style="border: none; cursor: pointer;" onclick="mo_hop_thoai_dich_vu('${dich_vu_dang_xu_ly.maDV}')">
                                    Xem chi tiết
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }
            vung_danh_sach_dich_vu.innerHTML = noi_dung_html;
        })
        .catch(function bao_loi_tai_du_lieu(loi_tai_du_lieu) {
            console.error('Lỗi khi render dịch vụ:', loi_tai_du_lieu);
        });
}




function mo_hop_thoai_dich_vu(ma_dv) {
    let dich_vu_dang_xu_ly = null;
    for (let chi_so = 0; chi_so < danh_sach_dich_vu.length; chi_so++) {
        if (danh_sach_dich_vu[chi_so].maDV === ma_dv) {
            dich_vu_dang_xu_ly = danh_sach_dich_vu[chi_so];
            break;
        }
    }
    if (!dich_vu_dang_xu_ly) return;

    const hop_thoai_dang_mo = document.getElementById('hop_thoai_dich_vu');
    if (!hop_thoai_dang_mo) return;

    ma_dich_vu_dang_mo = dich_vu_dang_xu_ly.maCTDV;

    document.getElementById('anh_hop_thoai').src = dich_vu_dang_xu_ly.hinhAnh;
    document.getElementById('tieu_de_hop_thoai').textContent = dich_vu_dang_xu_ly.tenDV;
    document.getElementById('mo_ta_ngan_hop_thoai').textContent = dich_vu_dang_xu_ly.moTa;
    document.getElementById('ten_goi_hop_thoai').textContent = dich_vu_dang_xu_ly.tenGoi;
    document.getElementById('loai_xe_hop_thoai').textContent = `Phù hợp với: ${dich_vu_dang_xu_ly.loaiXe}`;
    document.getElementById('gia_hop_thoai').textContent = dinh_dang_tien_vnd(dich_vu_dang_xu_ly.gia);

    hop_thoai_dang_mo.style.display = 'flex';
}

function dong_hop_thoai_dich_vu() {
    const hop_thoai_dang_mo = document.getElementById('hop_thoai_dich_vu');
    if (hop_thoai_dang_mo) {
        hop_thoai_dang_mo.style.display = 'none';
    }
}



function dat_lich_tu_hop_thoai() {
    if (!ma_dich_vu_dang_mo) return;
    sessionStorage.setItem('selectedServiceId', ma_dich_vu_dang_mo);
    window.location.href = 'DatLichHen.html';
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

window.addEventListener('click', function xu_ly_nhan_ra_ngoai(su_kien_dom) {
    const hop_thoai_dang_mo = document.getElementById('hop_thoai_dich_vu');
    if (su_kien_dom.target === hop_thoai_dang_mo) {
        dong_hop_thoai_dich_vu();
    }
});

function khoi_tao_trang_chu() {
    tai_bo_cuc_trang();
    tai_danh_sach_dich_vu();
}

document.addEventListener('DOMContentLoaded', khoi_tao_trang_chu);
