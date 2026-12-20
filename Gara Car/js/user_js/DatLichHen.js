


const KHOA_LUU_TRU_LICH_HEN = 'autogara_lichhen';

const danh_sach_lich_hen_mac_dinh = [
    {
        maLich: 'LH001',
        hoTen: 'Nguyễn Minh Tuấn',
        sdt: '0912345678',
        email: 'tuan.nguyen@gmail.com',
        bienSo: '30H-482.19',
        dichVuChinh: 'Dán phim cách nhiệt 3M Crystalline',
        dichVuPhu: 'Rửa xe chi tiết (Detailing)',
        ngayHen: '2026-12-03',
        gioHen: '08:30',
        trangThai: 'Đang thực hiện',
        ghiChu: 'Khách yêu cầu dán gói kính lái chống chói.'
    },
    {
        maLich: 'LH002',
        hoTen: 'Trần Thu Hà',
        sdt: '0987654321',
        email: 'thuha.tran@gmail.com',
        bienSo: '29K-159.84',
        dichVuChinh: 'Rửa xe chi tiết (Detailing)',
        dichVuPhu: '',
        ngayHen: '2026-12-03',
        gioHen: '09:45',
        trangThai: 'Chờ xác nhận',
        ghiChu: 'Khách đặt qua website, chờ gọi xác nhận khung giờ.'
    },
    {
        maLich: 'LH003',
        hoTen: 'Lê Hoàng Nam',
        sdt: '0904556677',
        email: 'hoangnam.le@gmail.com',
        bienSo: '89A-204.67',
        dichVuChinh: 'Vệ sinh nội thất toàn diện',
        dichVuPhu: 'Vệ sinh khoang máy hơi nước nóng',
        ngayHen: '2026-12-03',
        gioHen: '11:00',
        trangThai: 'Hoàn tất',
        ghiChu: 'Đã nghiệm thu và bàn giao xe lúc 14:30.'
    },
    {
        maLich: 'LH004',
        hoTen: 'Phạm Quốc Bảo',
        sdt: '0936112233',
        email: 'quocbao.pham@gmail.com',
        bienSo: '30G-771.05',
        dichVuChinh: 'Tẩy ố mốc kính xe',
        dichVuPhu: '',
        ngayHen: '2026-12-04',
        gioHen: '14:00',
        trangThai: 'Chờ xác nhận',
        ghiChu: 'Kính lái bị ố nước mưa lâu ngày.'
    },
    {
        maLich: 'LH005',
        hoTen: 'Đỗ Lan Hương',
        sdt: '0978998877',
        email: 'lanhuong.do@gmail.com',
        bienSo: '15A-612.90',
        dichVuChinh: 'Độ cửa hít tự động',
        dichVuPhu: 'Phủ Ceramic Pro 9H',
        ngayHen: '2026-12-04',
        gioHen: '15:30',
        trangThai: 'Đang thực hiện',
        ghiChu: 'Đang lắp bộ cửa hít 4 cánh.'
    }
];




function lay_lich_hen_da_luu() {
    const du_lieu_da_luu = localStorage.getItem(KHOA_LUU_TRU_LICH_HEN);
    if (du_lieu_da_luu === null) {
        return sao_chep_mang(danh_sach_lich_hen_mac_dinh);
    }

    try {
        const du_lieu_da_phan_tich = JSON.parse(du_lieu_da_luu);
        if (Array.isArray(du_lieu_da_phan_tich)) {
            return du_lieu_da_phan_tich;
        }
        return sao_chep_mang(danh_sach_lich_hen_mac_dinh);
    } catch {
        return sao_chep_mang(danh_sach_lich_hen_mac_dinh);
    }
}

function sao_chep_mang(mang_can_sao_chep) {
    const mang_moi = [];
    for (let chi_so = 0; chi_so < mang_can_sao_chep.length; chi_so++) {
        mang_moi.push(mang_can_sao_chep[chi_so]);
    }
    return mang_moi;
}

function tao_ma_lich_hen_moi(cac_lich_hen) {
    let so_ma_lon_nhat = 0;
    for (let chi_so = 0; chi_so < cac_lich_hen.length; chi_so++) {
        const lich_hien_tai = cac_lich_hen[chi_so];
        let ma_lich_hien_tai = '';
        if (lich_hien_tai.maLich) {
            ma_lich_hien_tai = lich_hien_tai.maLich;
        }
        const so_hien_tai = parseInt(String(ma_lich_hien_tai).replace(/\D/g, ''), 10);
        if (!Number.isNaN(so_hien_tai) && so_hien_tai > so_ma_lon_nhat) {
            so_ma_lon_nhat = so_hien_tai;
        }
    }
    return `LH${String(so_ma_lon_nhat + 1).padStart(3, '0')}`;
}

function lay_ten_dich_vu_da_chon(o_chon) {
    if (!o_chon || !o_chon.value) return '';
    const lua_chon = o_chon.options[o_chon.selectedIndex];
    return lua_chon ? lua_chon.textContent.trim() : '';
}

function lay_gia_tri_o_nhap(ma_o_nhap) {
    const o_nhap = document.getElementById(ma_o_nhap);
    if (!o_nhap) return '';
    return o_nhap.value;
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

function khoi_tao_trang_dat_lich() {
    tai_bo_cuc_trang();
    
    fetch('data/dichvu.json')
        .then(function doc_phan_hoi(phan_hoi_http) { return phan_hoi_http.json(); })
        .then(function tao_tuy_chon_dich_vu(du_lieu_nhan_duoc) {
            const cac_o_chon_dich_vu = document.querySelectorAll('.service-select');
            const ma_dv_duoc_chon_truoc = sessionStorage.getItem('selectedServiceId');

            for (let chi_so_o_chon = 0; chi_so_o_chon < cac_o_chon_dich_vu.length; chi_so_o_chon++) {
                const o_chon_hien_tai = cac_o_chon_dich_vu[chi_so_o_chon];
                for (let chi_so_dich_vu = 0; chi_so_dich_vu < du_lieu_nhan_duoc.length; chi_so_dich_vu++) {
                    const dich_vu_hien_tai = du_lieu_nhan_duoc[chi_so_dich_vu];
                    if (dich_vu_hien_tai.trangThai !== 'Đang hoạt động') continue;

                    const lua_chon = document.createElement('option');
                    lua_chon.value = dich_vu_hien_tai.maCTDV;
                    lua_chon.textContent = `${dich_vu_hien_tai.tenDV} - ${dich_vu_hien_tai.tenGoi}`;
                    o_chon_hien_tai.appendChild(lua_chon);
                }
            }

            const o_chon_dich_vu_chinh = document.getElementById('dich_vu_chinh');
            if (o_chon_dich_vu_chinh && ma_dv_duoc_chon_truoc) {
                o_chon_dich_vu_chinh.value = ma_dv_duoc_chon_truoc;
                sessionStorage.removeItem('selectedServiceId');
            }
        })
        .catch(function bao_loi_tai_du_lieu(loi_tai_du_lieu) {
            console.error('Lỗi khi tải dịch vụ:', loi_tai_du_lieu);
        });

    
    const o_nhap_so_dien_thoai = document.getElementById('so_dien_thoai');
    const bieu_mau_dat_lich = document.getElementById('bieu_mau_dat_lich') || document.querySelector('form');

    if (o_nhap_so_dien_thoai) {
        o_nhap_so_dien_thoai.addEventListener('input', function xu_ly_nhap_so_dien_thoai() {
            o_nhap_so_dien_thoai.value = o_nhap_so_dien_thoai.value.replace(/\D/g, '');
        });
    }

    if (bieu_mau_dat_lich) {
        bieu_mau_dat_lich.addEventListener('submit', function xu_ly_dat_lich(su_kien_ngan) {
            su_kien_ngan.preventDefault();

            if (o_nhap_so_dien_thoai) {
                const so_dien_thoai_nhap = o_nhap_so_dien_thoai.value.trim();
                const mau_so_dien_thoai = /^0\d{9,10}$/;

                if (!mau_so_dien_thoai.test(so_dien_thoai_nhap)) {
                    alert('Vui lòng nhập số điện thoại hợp lệ (10 - 11 chữ số, bắt đầu bằng số 0).');
                    o_nhap_so_dien_thoai.focus();
                    return;
                }
            }

            const o_chon_dich_vu_chinh = document.getElementById('dich_vu_chinh');
            const ten_dich_vu_chinh = lay_ten_dich_vu_da_chon(o_chon_dich_vu_chinh);
            if (!ten_dich_vu_chinh) {
                alert('Vui lòng chọn dịch vụ muốn đặt lịch.');
                if (o_chon_dich_vu_chinh) {
                    o_chon_dich_vu_chinh.focus();
                }
                return;
            }

            const danh_sach_dich_vu_phu = [
                lay_ten_dich_vu_da_chon(document.getElementById('dich_vu_phu_1')),
                lay_ten_dich_vu_da_chon(document.getElementById('dich_vu_phu_2'))
            ].filter(Boolean);

            const danh_sach_lich_hen_hien_co = lay_lich_hen_da_luu();
            const ma_lich_hen = tao_ma_lich_hen_moi(danh_sach_lich_hen_hien_co);
            let gia_tri_so_dien_thoai = '';
            if (o_nhap_so_dien_thoai) {
                gia_tri_so_dien_thoai = o_nhap_so_dien_thoai.value;
            }

            const ho_ten_kh = lay_gia_tri_o_nhap('ho_ten').trim();
            const so_dien_thoai_nhap = gia_tri_so_dien_thoai.trim();
            const gmail_nhap = lay_gia_tri_o_nhap('hop_thu_dien_tu').trim();
            const bien_so_nhap = lay_gia_tri_o_nhap('bien_so_xe').trim().toUpperCase() || 'Chưa cung cấp';
            const ngay_hen_nhap = lay_gia_tri_o_nhap('ngay_hen');
            const gio_hen_nhap = lay_gia_tri_o_nhap('gio_hen');
            const ghi_chu_nhap = lay_gia_tri_o_nhap('ghi_chu').trim();

            const lich_hen_moi = {
                MaLH: ma_lich_hen,
                HoTenKH: ho_ten_kh,
                SDT: so_dien_thoai_nhap,
                Gmail: gmail_nhap,
                BienSo: bien_so_nhap,
                NgayHen: ngay_hen_nhap,
                GioHen: gio_hen_nhap,
                TrangThai: 'Chờ xác nhận',
                GhiChu: ghi_chu_nhap,
                maLich: ma_lich_hen,
                hoTen: ho_ten_kh,
                sdt: so_dien_thoai_nhap,
                email: gmail_nhap,
                bienSo: bien_so_nhap,
                dichVuChinh: ten_dich_vu_chinh,
                dichVuPhu: danh_sach_dich_vu_phu.join(', '),
                ngayHen: ngay_hen_nhap,
                gioHen: gio_hen_nhap,
                trangThai: 'Chờ xác nhận',
                ghiChu: ghi_chu_nhap
            };

            danh_sach_lich_hen_hien_co.unshift(lich_hen_moi);
            localStorage.setItem(KHOA_LUU_TRU_LICH_HEN, JSON.stringify(danh_sach_lich_hen_hien_co));

            alert(`Đặt lịch thành công! Mã lịch hẹn của bạn là ${lich_hen_moi.maLich}. Chúng tôi sẽ liên hệ lại với bạn sớm nhất.`);
            bieu_mau_dat_lich.reset();
        });
    }
}

document.addEventListener('DOMContentLoaded', khoi_tao_trang_dat_lich);