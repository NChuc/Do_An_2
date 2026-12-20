


let danh_sach_dich_vu = [];
let ma_dich_vu_dang_mo = '';

function dinh_dang_tien_vnd(gia) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(gia) || 0);
}




function hien_thi_dich_vu(cac_dich_vu_hien_thi) {
    const vung_danh_sach_dich_vu = document.getElementById('danh_sach_dich_vu');
    if (!vung_danh_sach_dich_vu) return;

    if (!cac_dich_vu_hien_thi || cac_dich_vu_hien_thi.length === 0) {
        vung_danh_sach_dich_vu.innerHTML = `<div class="thong_bao_trong_bo_loc">Không tìm thấy dịch vụ nào phù hợp với bộ lọc hiện tại.</div>`;
        return;
    }

    let noi_dung_html = '';
    for (let chi_so = 0; chi_so < cac_dich_vu_hien_thi.length; chi_so++) {
        const dich_vu_dang_xu_ly = cac_dich_vu_hien_thi[chi_so];
        noi_dung_html += `
            <div class="the_dich_vu">
            <img src="${dich_vu_dang_xu_ly.hinhAnh}" alt="${dich_vu_dang_xu_ly.tenDV}" class="anh_bo_tron">
            <div class="noi_dung_dich_vu">
                <h3 class="ten_dich_vu">${dich_vu_dang_xu_ly.tenDV}</h3>
                <p>${dich_vu_dang_xu_ly.tenGoi}</p>
                <p class="mo_ta_dich_vu">${dich_vu_dang_xu_ly.moTa}</p>
                <div class="chan_the_dich_vu gia_dich_vu" style="text-align: center;">
                    ${dinh_dang_tien_vnd(dich_vu_dang_xu_ly.gia)}
                </div>
                <div>
                    <button class="nut_dat_nho" style="border: none; cursor: pointer;" onclick="mo_hop_thoai_dich_vu('${dich_vu_dang_xu_ly.maDV}')">
                        Xem chi tiết
                    </button>
                </div>
            </div>
            </div>
        `;
    }
    vung_danh_sach_dich_vu.innerHTML = noi_dung_html;
}

function ap_dung_bo_loc_dich_vu(o_loc_ten, o_loc_gia) {
    let tu_khoa_dang_loc = '';
    if (o_loc_ten) {
        tu_khoa_dang_loc = o_loc_ten.value.trim().toLowerCase();
    }

    let khoang_gia = 'all';
    if (o_loc_gia) {
        khoang_gia = o_loc_gia.value;
    }

    const ket_qua_da_loc = [];
    for (let chi_so = 0; chi_so < danh_sach_dich_vu.length; chi_so++) {
        const dich_vu_dang_xu_ly = danh_sach_dich_vu[chi_so];
        if (dich_vu_dang_xu_ly.trangThai !== 'Đang hoạt động') continue;
        const khop_ten = !tu_khoa_dang_loc || (dich_vu_dang_xu_ly.tenDV && dich_vu_dang_xu_ly.tenDV.toLowerCase().includes(tu_khoa_dang_loc));

        const gia = Number(dich_vu_dang_xu_ly.gia) || 0;
        let khop_gia = true;
        if (khoang_gia === 'under-1m') khop_gia = gia < 1000000;
        else if (khoang_gia === '1m-5m') khop_gia = gia >= 1000000 && gia <= 5000000;
        else if (khoang_gia === '5m-10m') khop_gia = gia > 5000000 && gia <= 10000000;
        else if (khoang_gia === 'over-10m') khop_gia = gia > 10000000;

        if (khop_ten && khop_gia) {
            ket_qua_da_loc.push(dich_vu_dang_xu_ly);
        }
    }

    hien_thi_dich_vu(ket_qua_da_loc);
}

function tai_danh_sach_dich_vu() {
    fetch('data/dichvu.json')
        .then(function doc_phan_hoi(phan_hoi_http) { return phan_hoi_http.json(); })
        .then(function luu_va_hien_thi(du_lieu_nhan_duoc) {
            danh_sach_dich_vu = du_lieu_nhan_duoc;
            hien_thi_dich_vu(danh_sach_dich_vu);
        })
        .catch(function bao_loi_tai_du_lieu(loi_tai_du_lieu) {
            console.error('Lỗi khi tải dịch vụ:', loi_tai_du_lieu);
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

    ma_dich_vu_dang_mo = dich_vu_dang_xu_ly.maCTDV;

    document.getElementById('anh_hop_thoai').src = dich_vu_dang_xu_ly.hinhAnh;
    document.getElementById('tieu_de_hop_thoai').textContent = dich_vu_dang_xu_ly.tenDV;
    document.getElementById('mo_ta_ngan_hop_thoai').textContent = dich_vu_dang_xu_ly.moTa;
    document.getElementById('ten_goi_hop_thoai').textContent = dich_vu_dang_xu_ly.tenGoi;
    document.getElementById('loai_xe_hop_thoai').textContent = `Phù hợp với: ${dich_vu_dang_xu_ly.loaiXe}`;
    document.getElementById('gia_hop_thoai').textContent = dinh_dang_tien_vnd(dich_vu_dang_xu_ly.gia);

    document.getElementById('hop_thoai_dich_vu').style.display = 'flex';
}

function dong_hop_thoai_dich_vu() {
    document.getElementById('hop_thoai_dich_vu').style.display = 'none';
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

function khoi_tao_trang_dich_vu() {
    const o_loc_ten = document.getElementById('loc_ten_dich_vu');
    const o_loc_gia = document.getElementById('loc_gia_dich_vu');
    const nut_dat_lai_bo_loc = document.getElementById('nut_dat_lai_bo_loc');

    tai_bo_cuc_trang();
    tai_danh_sach_dich_vu();

    function khi_bo_loc_thay_doi() {
        ap_dung_bo_loc_dich_vu(o_loc_ten, o_loc_gia);
    }

    if (o_loc_ten) {
        o_loc_ten.addEventListener('input', khi_bo_loc_thay_doi);
    }
    if (o_loc_gia) {
        o_loc_gia.addEventListener('change', khi_bo_loc_thay_doi);
    }
    if (nut_dat_lai_bo_loc) {
        nut_dat_lai_bo_loc.addEventListener('click', function dat_lai_bo_loc() {
        if (o_loc_ten) o_loc_ten.value = '';
        if (o_loc_gia) o_loc_gia.value = 'all';
        hien_thi_dich_vu(danh_sach_dich_vu);
        });
    }
}

document.addEventListener('DOMContentLoaded', khoi_tao_trang_dich_vu);