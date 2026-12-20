const KHOA_LUU_TRU_HOA_DON_DICH_VU = "autogara_hoadondichvu";
const KHOA_LUU_TRU_DICH_VU = "autogara_dichvu";
const KHOA_LUU_TRU_KHUYEN_MAI = "autogara_khuyenmai";

const danh_sach_dich_vu_mac_dinh = [
    { maDV: "DV01", maCTDV: "CTDV01", tenDV: "Rửa xe chi tiết (Detailing)", gia: 300000 },
    { maDV: "DV02", maCTDV: "CTDV02", tenDV: "Dán phim cách nhiệt 3M Crystalline", gia: 8500000 },
    { maDV: "DV03", maCTDV: "CTDV03", tenDV: "Vệ sinh nội thất toàn diện", gia: 1500000 },
    { maDV: "DV04", maCTDV: "CTDV04", tenDV: "Phủ Ceramic Pro 9H", gia: 6500000 },
    { maDV: "DV05", maCTDV: "CTDV05", tenDV: "Vệ sinh khoang máy hơi nước nóng", gia: 600000 },
    { maDV: "DV06", maCTDV: "CTDV06", tenDV: "Độ màn hình Android Zestech", gia: 12500000 },
    { maDV: "DV14", maCTDV: "CTDV14", tenDV: "Tẩy ố mốc kính xe", gia: 800000 },
    { maDV: "DV15", maCTDV: "CTDV15", tenDV: "Độ cửa hít tự động", gia: 14000000 }
];

const danh_sach_khuyen_mai_mac_dinh = [
    { MaKM: "KM-NEWBIE", TenKM: "Ưu đãi khách hàng lần đầu sử dụng dịch vụ", PhanTramGiam: 5, TrangThai: "Đang diễn ra" },
    { MaKM: "KM-T11", TenKM: "Chăm sóc xế yêu tháng 11", PhanTramGiam: 10, TrangThai: "Đang diễn ra" },
    { MaKM: "KM-BLACKFRIDAY", TenKM: "Black Friday - Giảm sốc Phủ Ceramic", PhanTramGiam: 25.5, TrangThai: "Đang diễn ra" }
];

const danh_sach_hoa_don_dich_vu_mac_dinh = [{
        MaHD_DV: "HD091",
        MaPhieu: "PTN045",
        MaNS_ThuNgan: "NS01",
        MaKM: "KM-T11",
        NgayLap: "2026-12-03",
        TongTien: 7920000,
        TrangThai: "Chờ thanh toán",
        ChiTiet: [
            { MaCTDV: "CTDV02", SoLuong: 1, Gia: 8500000, ThanhTien: 8500000 },
            { MaCTDV: "CTDV01", SoLuong: 1, Gia: 300000, ThanhTien: 300000 }
        ]
    },
    {
        MaHD_DV: "HD090",
        MaPhieu: "PTN044",
        MaNS_ThuNgan: "NS01",
        MaKM: null,
        NgayLap: "2026-12-03",
        TongTien: 2100000,
        TrangThai: "Đã thanh toán",
        ChiTiet: [
            { MaCTDV: "CTDV03", SoLuong: 1, Gia: 1500000, ThanhTien: 1500000 },
            { MaCTDV: "CTDV05", SoLuong: 1, Gia: 600000, ThanhTien: 600000 }
        ]
    },
    {
        MaHD_DV: "HD089",
        MaPhieu: "PTN043",
        MaNS_ThuNgan: "NS01",
        MaKM: "KM-NEWBIE",
        NgayLap: "2026-10-15",
        TongTien: 6175000,
        TrangThai: "Đã thanh toán",
        ChiTiet: [
            { MaCTDV: "CTDV04", SoLuong: 1, Gia: 6500000, ThanhTien: 6500000 }
        ]
    },
    {
        MaHD_DV: "HD045",
        MaPhieu: "PTN012",
        MaNS_ThuNgan: "NS01",
        MaKM: null,
        NgayLap: "2025-05-10",
        TongTien: 8500000,
        TrangThai: "Đã thanh toán",
        ChiTiet: [
            { MaCTDV: "CTDV02", SoLuong: 1, Gia: 8500000, ThanhTien: 8500000 }
        ]
    }
];

const BANG_LOP_TRANG_THAI = {
    "Đã thanh toán": "trang_thai_hoan_tat",
    "Chờ thanh toán": "trang_thai_cho",
    "Đã hủy": "trang_thai_da_huy"
};

let danh_sach_hoa_don_dich_vu = [];
let danh_sach_dich_vu = danh_sach_dich_vu_mac_dinh.slice();
let danh_sach_khuyen_mai = danh_sach_khuyen_mai_mac_dinh.slice();
let danh_sach_chi_tiet_tam = [];
let bo_loc_trang_thai_hien_tai = "all";
let ma_hoa_don_dang_xem = "";




function kiem_tra_dang_nhap_qt() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

function thoat_ky_tu_html(gia_tri_dang_xu_ly) {
    return String((gia_tri_dang_xu_ly !== null && gia_tri_dang_xu_ly !== undefined ? gia_tri_dang_xu_ly : ""))
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function dinh_dang_tien_vnd(so_tien) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND"
    }).format(Math.round(Number(so_tien) || 0));
}

function dinh_dang_ngay_vn(chuoi_ngay_iso) {
    if (!chuoi_ngay_iso || !chuoi_ngay_iso.includes("-")) return chuoi_ngay_iso || "-";
    const [year, month, day] = chuoi_ngay_iso.split("-");
    return `${day}/${month}/${year}`;
}

function tinh_tong_hoa_don(invoice) {
    const cac_muc_du_lieu = Array.isArray(invoice.chiTiet) ? invoice.chiTiet : [];
    const tong_tien_tam_tinh = cac_muc_du_lieu.reduce(
        (sum, muc_du_lieu_hien_tai) => sum + (Number(muc_du_lieu_hien_tai.SoLuong || muc_du_lieu_hien_tai.soLuong) || 0) * (Number(muc_du_lieu_hien_tai.Gia || muc_du_lieu_hien_tai.donGia) || 0),
        0
    );
    const ma_khuyen_mai = invoice.MaKM || invoice.maKM;
    const khuyen_mai = danh_sach_khuyen_mai.find(muc_du_lieu_hien_tai => (muc_du_lieu_hien_tai.MaKM || muc_du_lieu_hien_tai.maKM) === ma_khuyen_mai);
    const phan_tram_giam = Number(invoice.PhanTramGiam || invoice.phanTramGiam || (khuyen_mai ? khuyen_mai.PhanTramGiam : 0) || (khuyen_mai ? khuyen_mai.phanTramGiam : 0)) || 0;
    const ty_le_giam = Math.min(100, Math.max(0, phan_tram_giam));
    const so_tien_giam = Math.round((tong_tien_tam_tinh * ty_le_giam) / 100);
    const tong_tien = Math.max(0, tong_tien_tam_tinh - so_tien_giam);
    return { tamTinh: tong_tien_tam_tinh, phanTram: ty_le_giam, tienGiam: so_tien_giam, tongTien: tong_tien };
}

function luu_kho_hoa_don_thanh_toan() {
    localStorage.setItem(KHOA_LUU_TRU_HOA_DON_DICH_VU, JSON.stringify(danh_sach_hoa_don_dich_vu));
}

function khoi_tao_du_lieu_hoa_don() {
    const du_lieu_da_luu = localStorage.getItem(KHOA_LUU_TRU_HOA_DON_DICH_VU);
    if (du_lieu_da_luu === null) {
        danh_sach_hoa_don_dich_vu = danh_sach_hoa_don_dich_vu_mac_dinh.map(chuan_hoa_hoa_don);
        luu_kho_hoa_don_thanh_toan();
        return;
    }

    try {
        const du_lieu_da_phan_tich = JSON.parse(du_lieu_da_luu);
        danh_sach_hoa_don_dich_vu = Array.isArray(du_lieu_da_phan_tich) ?
            du_lieu_da_phan_tich.map(chuan_hoa_hoa_don) :
            danh_sach_hoa_don_dich_vu_mac_dinh.map(chuan_hoa_hoa_don);
    } catch {
        danh_sach_hoa_don_dich_vu = danh_sach_hoa_don_dich_vu_mac_dinh.map(chuan_hoa_hoa_don);
        luu_kho_hoa_don_thanh_toan();
    }
}

function chuan_hoa_hoa_don(hoa_don) {
    const ma_hoa_don = hoa_don.MaHD_DV || hoa_don.maHD || "";
    const ma_phieu = hoa_don.MaPhieu || hoa_don.maPhieu || `PTN-${ma_hoa_don}`;
    const ma_thu_ngan = hoa_don.MaNS_ThuNgan || hoa_don.maNS_ThuNgan || "NS01";
    const ma_khuyen_mai = hoa_don.MaKM || hoa_don.maKM || "";
    const ngay_lap = hoa_don.NgayLap || hoa_don.ngayLap || "";
    const trang_thai = hoa_don.TrangThai || hoa_don.trangThai || "Chờ thanh toán";
    const chi_tiet = (Array.isArray(hoa_don.chiTiet) ? hoa_don.chiTiet : hoa_don.ChiTiet || []).map(muc_du_lieu_hien_tai => {
        const ma_dv = muc_du_lieu_hien_tai.MaDV || muc_du_lieu_hien_tai.maDV || "";
        const ma_chi_tiet_dv = muc_du_lieu_hien_tai.MaCTDV || muc_du_lieu_hien_tai.maCTDV || "";
        const goi_dich_vu = danh_sach_dich_vu_mac_dinh.find(dich_vu =>
            dich_vu.maDV === ma_dv || dich_vu.maCTDV === ma_chi_tiet_dv
        );
        const so_luong = Number(muc_du_lieu_hien_tai.SoLuong || muc_du_lieu_hien_tai.soLuong) || 1;
        const gia = Number(muc_du_lieu_hien_tai.Gia || muc_du_lieu_hien_tai.donGia) || 0;
        const muc_da_chuan_hoa = Object.assign({}, muc_du_lieu_hien_tai, {
            maDV: ma_dv,
            maCTDV: ma_chi_tiet_dv || (goi_dich_vu ? goi_dich_vu.maCTDV : "") || "",
            tenDV: muc_du_lieu_hien_tai.TenGoi || muc_du_lieu_hien_tai.tenDV || (goi_dich_vu ? goi_dich_vu.tenDV : "") || "",
            soLuong: so_luong,
            donGia: gia,
            MaCTDV: ma_chi_tiet_dv || (goi_dich_vu ? goi_dich_vu.maCTDV : "") || "",
            SoLuong: so_luong,
            Gia: gia,
            ThanhTien: Number(muc_du_lieu_hien_tai.ThanhTien) || so_luong * gia
        });
        return muc_da_chuan_hoa;
    });
    const tong_tien = tinh_tong_hoa_don({ chiTiet: chi_tiet, phanTramGiam: hoa_don.PhanTramGiam || hoa_don.phanTramGiam }).tongTien;
    const hoa_don_da_chuan_hoa = Object.assign({}, hoa_don, {
        maHD: ma_hoa_don,
        maKM: ma_khuyen_mai,
        ngayLap: ngay_lap,
        trangThai: trang_thai,
        MaHD_DV: ma_hoa_don,
        MaPhieu: ma_phieu,
        MaNS_ThuNgan: ma_thu_ngan,
        MaKM: ma_khuyen_mai || null,
        NgayLap: ngay_lap,
        TongTien: Number(hoa_don.TongTien) || tong_tien,
        TrangThai: trang_thai,
        chiTiet: chi_tiet
    });
    return hoa_don_da_chuan_hoa;
}

function tai_danh_muc_dich_vu() {
    const du_lieu_da_luu = localStorage.getItem(KHOA_LUU_TRU_DICH_VU);
    if (du_lieu_da_luu) {
        try {
            const du_lieu_da_phan_tich = JSON.parse(du_lieu_da_luu);
            if (Array.isArray(du_lieu_da_phan_tich) && du_lieu_da_phan_tich.length > 0) {
                danh_sach_dich_vu = du_lieu_da_phan_tich.map(s => {
                    const dich_vu_mac_dinh = danh_sach_dich_vu_mac_dinh.find(dich_vu =>
                        dich_vu.maDV === (s.MaDV || s.maDV)
                    );
                    return {
                        maDV: s.MaDV || s.maDV || (dich_vu_mac_dinh ? dich_vu_mac_dinh.maDV : "") || "",
                        maCTDV: s.MaCTDV || s.maCTDV || (dich_vu_mac_dinh ? dich_vu_mac_dinh.maCTDV : "") || "",
                        tenDV: s.TenDV || s.tenDV || (dich_vu_mac_dinh ? dich_vu_mac_dinh.tenDV : "") || "",
                        gia: Number(s.Gia || s.gia) || (dich_vu_mac_dinh ? dich_vu_mac_dinh.gia : 0) || 0
                    };
                });
                do_danh_sach_chon_dich_vu();
                return Promise.resolve();
            }
        } catch {

        }
    }

    return fetch("../data/dichvu.json")
        .then(ket_qua_http => (ket_qua_http.ok ? ket_qua_http.json() : Promise.reject()))
        .then(du_lieu_nhan_duoc => {
            if (Array.isArray(du_lieu_nhan_duoc) && du_lieu_nhan_duoc.length > 0) {
                danh_sach_dich_vu = du_lieu_nhan_duoc.map(s => ({
                    maDV: s.maDV,
                    maCTDV: s.maCTDV,
                    tenDV: s.tenDV,
                    gia: Number(s.gia) || 0
                }));
            }
        })
        .catch(() => {
            danh_sach_dich_vu = danh_sach_dich_vu_mac_dinh.slice();
        })
        .finally(() => {
            do_danh_sach_chon_dich_vu();
        });
}

function tai_danh_muc_khuyen_mai() {
    const du_lieu_da_luu = localStorage.getItem(KHOA_LUU_TRU_KHUYEN_MAI);
    if (du_lieu_da_luu) {
        try {
            const du_lieu_da_phan_tich = JSON.parse(du_lieu_da_luu);
            if (Array.isArray(du_lieu_da_phan_tich) && du_lieu_da_phan_tich.length > 0) {
                danh_sach_khuyen_mai = du_lieu_da_phan_tich;
                do_danh_sach_khuyen_mai();
                return Promise.resolve();
            }
        } catch {

        }
    }

    return fetch("../data/KhuyenMai.json")
        .then(ket_qua_http => (ket_qua_http.ok ? ket_qua_http.json() : Promise.reject()))
        .then(du_lieu_nhan_duoc => {
            if (Array.isArray(du_lieu_nhan_duoc) && du_lieu_nhan_duoc.length > 0) {
                danh_sach_khuyen_mai = du_lieu_nhan_duoc;
            }
        })
        .catch(() => {
            danh_sach_khuyen_mai = danh_sach_khuyen_mai_mac_dinh.slice();
        })
        .finally(() => {
            do_danh_sach_khuyen_mai();
        });
}

function do_danh_sach_chon_dich_vu() {
    const select = document.getElementById("chon_dich_vu_hoa_don");
    if (!select) return;

    select.innerHTML = danh_sach_dich_vu
        .map(s => `<option value="${thoat_ky_tu_html(s.maDV)}">${thoat_ky_tu_html(s.tenDV)} (${thoat_ky_tu_html(dinh_dang_tien_vnd(s.gia))})</option>`)
        .join("");
}

function do_danh_sach_khuyen_mai(selectedCode = "") {
    const select = document.getElementById("hd_ma_km");
    if (!select) return;

    const cac_lua_chon = danh_sach_khuyen_mai
        .filter(p => p.TrangThai !== "Đã kết thúc" || p.MaKM === selectedCode)
        .map(p => `<option value="${thoat_ky_tu_html(p.MaKM)}" data-discount="${Number(p.PhanTramGiam) || 0}">${thoat_ky_tu_html(p.MaKM)} - Giảm ${thoat_ky_tu_html(p.PhanTramGiam)}% (${thoat_ky_tu_html(p.TenKM)})</option>`)
        .join("");

    select.innerHTML = `<option value="" data-discount="0">-- Không áp dụng --</option>${cac_lua_chon}`;
    select.value = selectedCode;
}

function tao_ma_hoa_don_moi() {
    let so_ma_lon_nhat = 0;
    danh_sach_hoa_don_dich_vu.forEach(muc_du_lieu_hien_tai => {
        const so_hien_tai = parseInt(String(muc_du_lieu_hien_tai.maHD || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(so_hien_tai) && so_hien_tai > so_ma_lon_nhat) so_ma_lon_nhat = so_hien_tai;
    });
    return `HD${String(so_ma_lon_nhat + 1).padStart(3, "0")}`;
}




function cap_nhat_chi_so_hoa_don() {
    const tong_gia_tri = danh_sach_hoa_don_dich_vu.length;
    const danh_sach_da_thanh_toan = danh_sach_hoa_don_dich_vu.filter(inv => inv.trangThai === "Đã thanh toán");
    const so_hoa_don_chua_thanh_toan = danh_sach_hoa_don_dich_vu.filter(inv => inv.trangThai === "Chờ thanh toán").length;
    const doanh_thu_ghi_nhan = danh_sach_da_thanh_toan.reduce((sum, inv) => sum + tinh_tong_hoa_don(inv).tongTien, 0);

    document.getElementById("chi_so_tong_hoa_don").textContent = String(tong_gia_tri);
    document.getElementById("chi_so_hoa_don_da_thu").textContent = String(danh_sach_da_thanh_toan.length);
    document.getElementById("chi_so_hoa_don_chua_thu").textContent = String(so_hoa_don_chua_thanh_toan);
    document.getElementById("chi_so_tong_doanh_thu").textContent = dinh_dang_tien_vnd(doanh_thu_ghi_nhan);
}

function hien_thi_bang_hoa_don() {
    const than_bang_hien_tai = document.getElementById("than_bang_hoa_don");
    if (!than_bang_hien_tai) return;

    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    let tu_khoa_dang_loc = "";
    if (o_tim_kiem) tu_khoa_dang_loc = o_tim_kiem.value.trim().toLowerCase();

    const ket_qua_da_loc = danh_sach_hoa_don_dich_vu.filter(inv => {
        const khop_trang_thai = bo_loc_trang_thai_hien_tai === "all" || inv.trangThai === bo_loc_trang_thai_hien_tai;
        const ten_cac_dich_vu = (inv.chiTiet || []).map(dich_vu => dich_vu.tenDV).join(" ").toLowerCase();
        const khop_tu_khoa = !tu_khoa_dang_loc ||
            (inv.MaHD_DV || inv.maHD || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (inv.MaPhieu || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (inv.MaNS_ThuNgan || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (inv.MaKM || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            ten_cac_dich_vu.includes(tu_khoa_dang_loc);

        return khop_trang_thai && khop_tu_khoa;
    });

    if (ket_qua_da_loc.length === 0) {
        than_bang_hien_tai.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy hóa đơn dịch vụ phù hợp.
                </td>
            </tr>
        `;
        cap_nhat_chi_so_hoa_don();
        return;
    }

    than_bang_hien_tai.innerHTML = ket_qua_da_loc
        .map(inv => {
            const tong_ket_hoa_don = tinh_tong_hoa_don(inv);
            const cac_muc_du_lieu = Array.isArray(inv.chiTiet) ? inv.chiTiet : [];
            const lop_trang_thai_hien_thi = BANG_LOP_TRANG_THAI[inv.trangThai] || "trang_thai_cho";
            const nut_xac_nhan_da_thanh_toan = inv.trangThai === "Chờ thanh toán" ?
                `<button type="button" class="nut_bieu_tuong_tron xac_nhan" title="Xác nhận đã thanh toán" onclick="danh_dau_da_thanh_toan('${thoat_ky_tu_html(inv.maHD)}')">
                        <i class="fas fa-check"></i>
                   </button>` :
                "";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(inv.MaHD_DV || inv.maHD)}</strong></td>
                    <td>${thoat_ky_tu_html(inv.MaPhieu || "-")}</td>
                    <td>${thoat_ky_tu_html(inv.MaNS_ThuNgan || "-")}</td>
                    <td>${thoat_ky_tu_html(inv.MaKM || "-")}</td>
                    <td>${thoat_ky_tu_html(dinh_dang_ngay_vn(inv.NgayLap || inv.ngayLap))}</td>
                    <td><span class="chu_so_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(inv.TongTien || tong_ket_hoa_don.tongTien))}</span></td>
                    <td><span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${thoat_ky_tu_html(inv.trangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem chi tiết hóa đơn" onclick="xem_chi_tiet_hoa_don('${thoat_ky_tu_html(inv.MaHD_DV || inv.maHD)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${nut_xac_nhan_da_thanh_toan}
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa hóa đơn" onclick="sua_hoa_don('${thoat_ky_tu_html(inv.MaHD_DV || inv.maHD)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa hóa đơn" onclick="xoa_hoa_don('${thoat_ky_tu_html(inv.MaHD_DV || inv.maHD)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_chi_so_hoa_don();
}


function hien_thi_dong_tam() {
    const than_bang_hien_tai = document.getElementById("than_bang_dong_hoa_don");
    if (!than_bang_hien_tai) return;

    if (danh_sach_chi_tiet_tam.length === 0) {
        than_bang_hien_tai.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;color:#666;padding:16px;">
                    Chưa có dịch vụ nào. Hãy chọn dịch vụ ở phía trên và bấm "Thêm dịch vụ".
                </td>
            </tr>
        `;
        cap_nhat_tong_ket_hop_thoai();
        return;
    }

    than_bang_hien_tai.innerHTML = danh_sach_chi_tiet_tam
        .map((muc_du_lieu_hien_tai, vi_tri) => {
            const thanh_tien_dong = (Number(muc_du_lieu_hien_tai.soLuong) || 0) * (Number(muc_du_lieu_hien_tai.donGia) || 0);
            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(muc_du_lieu_hien_tai.MaCTDV || muc_du_lieu_hien_tai.maCTDV)} - ${thoat_ky_tu_html(muc_du_lieu_hien_tai.tenDV)}</strong></td>
                    <td>
                        <input type="number" class="o_nhap_dong" min="1" value="${Number(muc_du_lieu_hien_tai.soLuong) || 1}" onchange="cap_nhat_so_luong_dong_tam(${vi_tri}, this.value)">
                    </td>
                    <td>
                        <input type="number" class="o_nhap_dong" min="0" step="50000" value="${Number(muc_du_lieu_hien_tai.donGia) || 0}" onchange="cap_nhat_don_gia_dong_tam(${vi_tri}, this.value)">
                    </td>
                    <td><strong class="chu_so_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(thanh_tien_dong))}</strong></td>
                    <td>
                        <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa dòng" onclick="xoa_dong_tam(${vi_tri})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_tong_ket_hop_thoai();
}

function lay_phan_tram_giam_khuyen_mai() {
    const select = document.getElementById("hd_ma_km");
    if (!select) return 0;
    const opt = select.options[select.selectedIndex];
    if (!opt) return 0;
    return Number(opt.dataset.discount) || 0;
}

function cap_nhat_tong_ket_hop_thoai() {
    const ty_le_giam = lay_phan_tram_giam_khuyen_mai();
    const tong_ket_hoa_don = tinh_tong_hoa_don({ chiTiet: danh_sach_chi_tiet_tam, phanTramGiam: ty_le_giam });

    document.getElementById("tam_tinh_hoa_don").textContent = dinh_dang_tien_vnd(tong_ket_hoa_don.tamTinh);
    document.getElementById("phan_tram_giam_hoa_don").textContent = String(tong_ket_hoa_don.phanTram);
    document.getElementById("so_tien_giam_hoa_don").textContent = `- ${dinh_dang_tien_vnd(tong_ket_hoa_don.tienGiam)}`;
    document.getElementById("tong_thanh_toan_hoa_don").textContent = dinh_dang_tien_vnd(tong_ket_hoa_don.tongTien);
}

window.cap_nhat_so_luong_dong_tam = function(vi_tri, gia_tri_dang_xu_ly) {
    if (!danh_sach_chi_tiet_tam[vi_tri]) return;
    danh_sach_chi_tiet_tam[vi_tri].soLuong = Math.max(1, parseInt(gia_tri_dang_xu_ly, 10) || 1);
    hien_thi_dong_tam();
};

window.cap_nhat_don_gia_dong_tam = function(vi_tri, gia_tri_dang_xu_ly) {
    if (!danh_sach_chi_tiet_tam[vi_tri]) return;
    danh_sach_chi_tiet_tam[vi_tri].donGia = Math.max(0, Number(gia_tri_dang_xu_ly) || 0);
    hien_thi_dong_tam();
};

window.xoa_dong_tam = function(vi_tri) {
    danh_sach_chi_tiet_tam.splice(vi_tri, 1);
    hien_thi_dong_tam();
};

function mo_hop_thoai_hoa_don(invoice = null) {
    const ngay_hien_tai_iso = new Date().toISOString().split("T")[0];
    document.getElementById("tieu_de_hop_thoai_hoa_don").textContent = invoice ?
        `Cập nhật hóa đơn ${invoice.maHD}` :
        "Lập hóa đơn dịch vụ mới";
    document.getElementById("dang_sua_ma_hd").value = invoice ? invoice.maHD : "";

    const o_nhap_ma = document.getElementById("hd_ma_hd");
    o_nhap_ma.value = invoice ? invoice.maHD : tao_ma_hoa_don_moi();
    o_nhap_ma.readOnly = Boolean(invoice);

    document.getElementById("hd_ngay_lap").value = invoice ? invoice.NgayLap || invoice.ngayLap : ngay_hien_tai_iso;
    document.getElementById("hd_ma_phieu").value = invoice ? invoice.MaPhieu : "";
    document.getElementById("hd_ma_ns_thu_ngan").value = invoice ? invoice.MaNS_ThuNgan : "";
    document.getElementById("hd_trang_thai").value = invoice ? invoice.trangThai : "Chờ thanh toán";

    do_danh_sach_khuyen_mai(invoice ? invoice.maKM || "" : "");
    danh_sach_chi_tiet_tam = invoice && Array.isArray(invoice.chiTiet) ?
        invoice.chiTiet.map(muc_du_lieu_hien_tai => Object.assign({}, muc_du_lieu_hien_tai)) :
        (danh_sach_dich_vu[0] ? [{
            maDV: danh_sach_dich_vu[0].maDV,
            maCTDV: danh_sach_dich_vu[0].maCTDV,
            tenDV: danh_sach_dich_vu[0].tenDV,
            soLuong: 1,
            donGia: danh_sach_dich_vu[0].gia
        }] : []);

    hien_thi_dong_tam();
    const hop_thoai = document.getElementById("hop_thoai_hoa_don");
    if (hop_thoai) hop_thoai.classList.add("dang_mo");
}

function dong_hop_thoai_hoa_don() {
    const hop_thoai = document.getElementById("hop_thoai_hoa_don");
    if (hop_thoai) hop_thoai.classList.remove("dang_mo");
}

function dong_hop_thoai_chi_tiet_hoa_don() {
    const hop_thoai = document.getElementById("hop_thoai_chi_tiet_hoa_don");
    if (hop_thoai) hop_thoai.classList.remove("dang_mo");
}

window.xem_chi_tiet_hoa_don = function(ma_hd) {
        const inv = danh_sach_hoa_don_dich_vu.find(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.maHD === ma_hd);
        if (!inv) return;

        ma_hoa_don_dang_xem = inv.maHD;
        const tong_ket_hoa_don = tinh_tong_hoa_don(inv);
        const lop_trang_thai_hien_thi = BANG_LOP_TRANG_THAI[inv.TrangThai || inv.trangThai] || "trang_thai_cho";
        const cac_muc_du_lieu = Array.isArray(inv.chiTiet) ? inv.chiTiet : [];

        document.getElementById("tieu_de_chi_tiet_hoa_don").textContent = `Hóa đơn dịch vụ ${inv.MaHD_DV || inv.maHD}`;
        document.getElementById("noi_dung_chi_tiet_hoa_don").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mã phiếu tiếp nhận</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(inv.MaPhieu || "-")}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mã nhân sự thu ngân</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(inv.MaNS_ThuNgan || "-")}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mã khuyến mãi</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(inv.MaKM || "-")}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Ngày lập</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(inv.NgayLap || inv.ngayLap))}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Trạng thái</span>
                <div><span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${thoat_ky_tu_html(inv.TrangThai || inv.trangThai)}</span></div>
            </div>
        </div>

        <div class="khung_bang_chi_tiet">
            <table class="bang_chi_tiet_dong">
                <thead>
                    <tr>
                        <th>Mã chi tiết DV / Dịch vụ</th>
                        <th>SL</th>
                        <th>Đơn giá</th>
                        <th>Thành tiền</th>
                    </tr>
                </thead>
                <tbody>
                    ${cac_muc_du_lieu.map(it => `
                        <tr>
                            <td><strong>${thoat_ky_tu_html(it.MaCTDV || it.maCTDV || it.maDV)} - ${thoat_ky_tu_html(it.tenDV)}</strong></td>
                            <td>${Number(it.SoLuong || it.soLuong) || 1}</td>
                            <td>${thoat_ky_tu_html(dinh_dang_tien_vnd(it.Gia || it.donGia))}</td>
                            <td><strong>${thoat_ky_tu_html(dinh_dang_tien_vnd(it.ThanhTien || (Number(it.SoLuong || it.soLuong) || 1) * (Number(it.Gia || it.donGia) || 0)))}</strong></td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>

        <div class="hop_tong_ket_hoa_don">
            <div class="dong_tong_ket">
                <span>Tạm tính:</span>
                <strong>${thoat_ky_tu_html(dinh_dang_tien_vnd(tong_ket_hoa_don.tamTinh))}</strong>
            </div>
            <div class="dong_tong_ket">
                <span>Giảm giá (${tong_ket_hoa_don.phanTram}%${inv.maKM ? ` - ${thoat_ky_tu_html(inv.maKM)}` : ""}):</span>
                <strong>- ${thoat_ky_tu_html(dinh_dang_tien_vnd(tong_ket_hoa_don.tienGiam))}</strong>
            </div>
            <div class="dong_tong_ket tong_cong">
                <span>Tổng tiền:</span>
                <strong>${thoat_ky_tu_html(dinh_dang_tien_vnd(inv.TongTien || tong_ket_hoa_don.tongTien))}</strong>
            </div>
        </div>

    `;

    const nut_xac_nhan_thanh_toan = document.getElementById("nut_thu_tien_tu_chi_tiet");
    if (nut_xac_nhan_thanh_toan) {
        nut_xac_nhan_thanh_toan.style.display = (inv.TrangThai || inv.trangThai) === "Chờ thanh toán" ? "inline-flex" : "none";
    }

    const hop_thoai = document.getElementById("hop_thoai_chi_tiet_hoa_don");
    if (hop_thoai) hop_thoai.classList.add("dang_mo");
};

window.danh_dau_da_thanh_toan = function (ma_hd) {
    const ban_ghi_tim_thay = danh_sach_hoa_don_dich_vu.find(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.maHD === ma_hd);
    if (!ban_ghi_tim_thay) return;

    ban_ghi_tim_thay.trangThai = "Đã thanh toán";
    ban_ghi_tim_thay.TrangThai = "Đã thanh toán";
    luu_kho_hoa_don_thanh_toan();
    hien_thi_bang_hoa_don();
};

window.sua_hoa_don = function (ma_hd) {
    const ban_ghi_tim_thay = danh_sach_hoa_don_dich_vu.find(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.maHD === ma_hd);
    if (ban_ghi_tim_thay) mo_hop_thoai_hoa_don(ban_ghi_tim_thay);
};

window.xoa_hoa_don = function (ma_hd) {
    if (!confirm(`Xóa hóa đơn ${ma_hd}?`)) return;
    danh_sach_hoa_don_dich_vu = danh_sach_hoa_don_dich_vu.filter(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.maHD !== ma_hd);
    luu_kho_hoa_don_thanh_toan();
    hien_thi_bang_hoa_don();
};







function khoi_tao_dau_trang_qt() {
    const vung_tai_noi_dung = document.getElementById("vung_dau_trang");
    const khung_noi_dung_chinh = document.getElementById("khung_chinh_qt");
    const thanh_ben = document.getElementById("thanh_ben_qt");
    let thanh_tren = null;
    if (vung_tai_noi_dung) thanh_tren = vung_tai_noi_dung.querySelector(".thanh_tren_qt");

    if (vung_tai_noi_dung && khung_noi_dung_chinh && thanh_tren) {
        khung_noi_dung_chinh.insertBefore(thanh_tren, khung_noi_dung_chinh.firstChild);
        vung_tai_noi_dung.replaceWith(thanh_ben);
    }

    const trang_hien_tai = window.location.pathname.split("/").pop() || "QL_HoaDonThanhToan.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(lien_ket_tai_tep => {
        lien_ket_tai_tep.classList.toggle("dang_chon", lien_ket_tai_tep.dataset.page === trang_hien_tai);
    });

    const nut_mo_thanh_ben = document.getElementById("nut_mo_thanh_ben");
    const nut_dong_thanh_ben = document.getElementById("nut_dong_thanh_ben");
    const nut_dang_xuat = document.getElementById("nut_dang_xuat");
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const vung_ten_quan_tri = document.getElementById("ten_hien_thi_qt");

    if (o_tim_kiem) {
        o_tim_kiem.placeholder = "Tìm mã HĐ, khách hàng, SĐT, biển số, dịch vụ...";
        o_tim_kiem.addEventListener("input", hien_thi_bang_hoa_don);
    }

    const ten_quan_tri_da_luu = localStorage.getItem("adminUsername");
    if (vung_ten_quan_tri && ten_quan_tri_da_luu) {
        vung_ten_quan_tri.textContent = ten_quan_tri_da_luu;
    }

    if (nut_mo_thanh_ben) {
        nut_mo_thanh_ben.addEventListener("click", function(su_kien_ngan) {
            su_kien_ngan.stopPropagation();
            const thanh_ben = document.getElementById("thanh_ben_qt");
            if (thanh_ben) thanh_ben.classList.add("dang_mo");
        });
    }
    if (nut_dong_thanh_ben) {
        nut_dong_thanh_ben.addEventListener("click", function() {
            const thanh_ben = document.getElementById("thanh_ben_qt");
            if (thanh_ben) thanh_ben.classList.remove("dang_mo");
        });
    }
    if (nut_dang_xuat) {
        nut_dang_xuat.addEventListener("click", function() {
            localStorage.removeItem("isAdminLoggedIn");
            localStorage.removeItem("adminUsername");
            window.location.href = "DangNhap.html";
        });
    }
}






document.addEventListener("DOMContentLoaded", () => {
    kiem_tra_dang_nhap_qt();
    khoi_tao_du_lieu_hoa_don();
    Promise.all([tai_danh_muc_dich_vu(), tai_danh_muc_khuyen_mai()]).then(() => {
        hien_thi_bang_hoa_don();
    });

    const nut_mo_them = document.getElementById("nut_mo_them_hoa_don");
    if (nut_mo_them) nut_mo_them.addEventListener("click", function() { mo_hop_thoai_hoa_don(); });
    const nut_dong = document.getElementById("nut_dong_hop_thoai_hoa_don");
    if (nut_dong) nut_dong.addEventListener("click", dong_hop_thoai_hoa_don);
    const nut_huy = document.getElementById("nut_huy_hop_thoai_hoa_don");
    if (nut_huy) nut_huy.addEventListener("click", dong_hop_thoai_hoa_don);
    const nut_dong_chi_tiet = document.getElementById("nut_dong_chi_tiet_hoa_don");
    if (nut_dong_chi_tiet) nut_dong_chi_tiet.addEventListener("click", dong_hop_thoai_chi_tiet_hoa_don);
    const nut_dong_chan = document.getElementById("nut_dong_chan_chi_tiet_hd");
    if (nut_dong_chan) nut_dong_chan.addEventListener("click", dong_hop_thoai_chi_tiet_hoa_don);
    const nut_in = document.getElementById("nut_in_hoa_don");
    if (nut_in) {
        nut_in.addEventListener("click", function () {
            alert(
                "Thông báo: Hóa đơn dịch vụ " + ma_hoa_don_dang_xem +
                " đã được in thành công (mô phỏng). Không gửi lệnh đến máy in."
            );
        });
    }
    const nut_thu_tien = document.getElementById("nut_thu_tien_tu_chi_tiet");
    if (nut_thu_tien) nut_thu_tien.addEventListener("click", function() {
        if (ma_hoa_don_dang_xem) {
            window.danh_dau_da_thanh_toan(ma_hoa_don_dang_xem);
            window.xem_chi_tiet_hoa_don(ma_hoa_don_dang_xem);
        }
    });

    const hop_thoai = document.getElementById("hop_thoai_hoa_don");
    if (hop_thoai) hop_thoai.addEventListener("click", function(su_kien_ngan) {
        if (su_kien_ngan.target.id === "hop_thoai_hoa_don") dong_hop_thoai_hoa_don();
    });
    const hop_thoai_chi_tiet = document.getElementById("hop_thoai_chi_tiet_hoa_don");
    if (hop_thoai_chi_tiet) hop_thoai_chi_tiet.addEventListener("click", function(su_kien_ngan) {
        if (su_kien_ngan.target.id === "hop_thoai_chi_tiet_hoa_don") dong_hop_thoai_chi_tiet_hoa_don();
    });

    const o_khuyen_mai = document.getElementById("hd_ma_km");
    if (o_khuyen_mai) o_khuyen_mai.addEventListener("change", cap_nhat_tong_ket_hop_thoai);

    const nut_them_dong = document.getElementById("nut_them_dong_dich_vu");
    if (nut_them_dong) nut_them_dong.addEventListener("click", function() {
        const o_chon_du_lieu = document.getElementById("chon_dich_vu_hoa_don");
        let ma_dv = "";
        if (o_chon_du_lieu) ma_dv = o_chon_du_lieu.value;
        const dich_vu_dang_xu_ly = danh_sach_dich_vu.find(s => s.maDV === ma_dv);
        if (!dich_vu_dang_xu_ly) return;

        const ban_ghi_da_co = danh_sach_chi_tiet_tam.find(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.maDV === dich_vu_dang_xu_ly.maDV);
        if (ban_ghi_da_co) {
            ban_ghi_da_co.soLuong = (Number(ban_ghi_da_co.soLuong) || 1) + 1;
        } else {
            danh_sach_chi_tiet_tam.push({
                maDV: dich_vu_dang_xu_ly.maDV,
                maCTDV: dich_vu_dang_xu_ly.maCTDV,
                tenDV: dich_vu_dang_xu_ly.tenDV,
                soLuong: 1,
                donGia: Number(dich_vu_dang_xu_ly.gia) || 0
            });
        }
        hien_thi_dong_tam();
    });

    document.querySelectorAll("#loc_trang_thai_hoa_don .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#loc_trang_thai_hoa_don .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            bo_loc_trang_thai_hien_tai = btn.dataset.status || "all";
            hien_thi_bang_hoa_don();
        });
    });

    const bieu_mau_hoa_don = document.getElementById("bieu_mau_hoa_don");
    if (bieu_mau_hoa_don) bieu_mau_hoa_don.addEventListener("submit", function(su_kien_ngan) {
        su_kien_ngan.preventDefault();

        if (danh_sach_chi_tiet_tam.length === 0) {
            alert("Vui lòng thêm ít nhất 1 dịch vụ vào hóa đơn.");
            return;
        }

        const ma_hoa_don_dang_sua = document.getElementById("dang_sua_ma_hd").value;
        const ma_hd = document.getElementById("hd_ma_hd").value.trim().toUpperCase();
        if (!ma_hoa_don_dang_sua && danh_sach_hoa_don_dich_vu.some(inv => inv.maHD === ma_hd)) {
            alert(`Mã hóa đơn ${ma_hd} đã tồn tại.`);
            return;
        }

        const ma_km = document.getElementById("hd_ma_km").value;
        const ty_le_giam_gia = lay_phan_tram_giam_khuyen_mai();
        const tong_tien = tinh_tong_hoa_don({ chiTiet: danh_sach_chi_tiet_tam, phanTramGiam: ty_le_giam_gia }).tongTien;
        const ma_phieu = document.getElementById("hd_ma_phieu").value.trim().toUpperCase();
        const ma_ns_thu_ngan = document.getElementById("hd_ma_ns_thu_ngan").value.trim().toUpperCase();
        const ngay_lap = document.getElementById("hd_ngay_lap").value;
        const trang_thai = document.getElementById("hd_trang_thai").value;

        const du_lieu_gui_di = {
            maHD: ma_hd,
            MaHD_DV: ma_hd,
            MaPhieu: ma_phieu,
            MaNS_ThuNgan: ma_ns_thu_ngan,
            MaKM: ma_km || null,
            NgayLap: ngay_lap,
            TongTien: tong_tien,
            TrangThai: trang_thai,
            ngayLap: ngay_lap,
            maKM: ma_km,
            phanTramGiam: ty_le_giam_gia,
            trangThai: trang_thai,
            chiTiet: danh_sach_chi_tiet_tam.map(it => {
                const so_luong = Number(it.SoLuong || it.soLuong) || 1;
                const gia = Number(it.Gia || it.donGia) || 0;
                let ma_ctdv = it.MaCTDV || it.maCTDV || "";
                if (!ma_ctdv) {
                    for (let i = 0; i < danh_sach_dich_vu.length; i++) {
                        if (danh_sach_dich_vu[i].maDV === it.maDV) {
                            ma_ctdv = danh_sach_dich_vu[i].maCTDV || "";
                            break;
                        }
                    }
                }
                return Object.assign({}, it, {
                    MaCTDV: ma_ctdv,
                    SoLuong: so_luong,
                    Gia: gia,
                    ThanhTien: so_luong * gia
                });
            })
        };

        if (ma_hoa_don_dang_sua) {
            danh_sach_hoa_don_dich_vu = danh_sach_hoa_don_dich_vu.map(function(hoa_don) {
                if (hoa_don.maHD === ma_hoa_don_dang_sua) return du_lieu_gui_di;
                return hoa_don;
            });
        } else {
            danh_sach_hoa_don_dich_vu.unshift(du_lieu_gui_di);
        }

        luu_kho_hoa_don_thanh_toan();
        hien_thi_bang_hoa_don();
        dong_hop_thoai_hoa_don();
    });

    document.addEventListener("click", (su_kien_ngan) => {
        const thanh_ben = document.getElementById("thanh_ben_qt");
        const nut_mo = document.getElementById("nut_mo_thanh_ben");
        if (thanh_ben && thanh_ben.classList.contains("dang_mo")) {
            let da_nhan_nut_mo = false;
            if (nut_mo) da_nhan_nut_mo = nut_mo.contains(su_kien_ngan.target);
            if (!thanh_ben.contains(su_kien_ngan.target) && !da_nhan_nut_mo) {
                thanh_ben.classList.remove("dang_mo");
            }
        }
    });
});

function tai_dau_trang_qt() {
    const vung_tai_noi_dung = document.getElementById("vung_dau_trang");
    if (!vung_tai_noi_dung) {
        khoi_tao_dau_trang_qt();
        return Promise.resolve();
    }

    return fetch("../includes/header_adm.html")
        .then(ket_qua_http => {
            if (!ket_qua_http.ok) throw new Error("Không thể tải ../includes/header_adm.html");
            return ket_qua_http.text();
        })
        .then(html => {
            vung_tai_noi_dung.innerHTML = html;
            khoi_tao_dau_trang_qt();
        })
        .catch(loi_phat_sinh => {
            console.error("Lỗi tải header quản trị:", loi_phat_sinh);
            khoi_tao_dau_trang_qt();
        });
}

document.addEventListener("DOMContentLoaded", tai_dau_trang_qt);