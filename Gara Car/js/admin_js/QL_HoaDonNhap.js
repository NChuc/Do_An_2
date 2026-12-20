


const KHOA_LUU_TRU_HOA_DON_NHAP = "autogara_hoadonnhap";
const KHOA_LUU_TRU_VAT_TU = "autogara_vattu";

const danh_sach_vat_tu_mac_dinh = [
    { maVT: "VT01", tenVT: "Cuộn phim cách nhiệt 3M Crystalline", donGiaNhap: 18500000 },
    { maVT: "VT02", tenVT: "Dung dịch rửa xe Sonax", donGiaNhap: 420000 },
    { maVT: "VT03", tenVT: "Dung dịch phủ Ceramic Pro 9H", donGiaNhap: 2400000 },
    { maVT: "VT04", tenVT: "Màn hình Android Zestech Z800+", donGiaNhap: 8200000 },
    { maVT: "VT05", tenVT: "Sơn phủ gầm cao su non Wurth", donGiaNhap: 320000 },
    { maVT: "VT06", tenVT: "Cặp bi LED X-Light V30", donGiaNhap: 3900000 },
    { maVT: "VT07", tenVT: "Camera hành trình Vietmap M1", donGiaNhap: 2800000 },
    { maVT: "VT08", tenVT: "Cuộn màng bảo vệ sơn PPF TPU", donGiaNhap: 16500000 },
    { maVT: "VT09", tenVT: "Bộ ngàm khóa cửa hít tự động", donGiaNhap: 8900000 },
    { maVT: "VT10", tenVT: "Bộ thảm da lót sàn 6D", donGiaNhap: 850000 }
];

const danh_sach_hoa_don_nhap_mac_dinh = [
    {
        MaHDN: "HDN004",
        MaNPP: "NPP03",
        MaNS_Kho: "NS02",
        MaNS_ThuNgan: "NS03",
        NgayNhap: "2026-12-03",
        TongTien: 38600000,
        TrangThai: "Chờ duyệt",
        ChiTiet: [
            { MaVT: "VT04", SoLuong: 3, GiaNhap: 8200000, ThanhTien: 24600000 },
            { MaVT: "VT07", SoLuong: 5, GiaNhap: 2800000, ThanhTien: 14000000 }
        ]
    },
    {
        MaHDN: "HDN003",
        MaNPP: "NPP01",
        MaNS_Kho: "NS02",
        MaNS_ThuNgan: "NS03",
        NgayNhap: "2026-12-01",
        TongTien: 37000000,
        TrangThai: "Đã nhập kho",
        ChiTiet: [
            { MaVT: "VT01", SoLuong: 2, GiaNhap: 18500000, ThanhTien: 37000000 }
        ]
    },
    {
        MaHDN: "HDN002",
        MaNPP: "NPP04",
        MaNS_Kho: "NS02",
        MaNS_ThuNgan: "NS03",
        NgayNhap: "2026-11-26",
        TongTien: 24000000,
        TrangThai: "Đã nhập kho",
        ChiTiet: [
            { MaVT: "VT05", SoLuong: 30, GiaNhap: 320000, ThanhTien: 9600000 },
            { MaVT: "VT03", SoLuong: 6, GiaNhap: 2400000, ThanhTien: 14400000 }
        ]
    },
    {
        MaHDN: "HDN001",
        MaNPP: "NPP02",
        MaNS_Kho: "NS02",
        MaNS_ThuNgan: "NS03",
        NgayNhap: "2026-11-18",
        TongTien: 8400000,
        TrangThai: "Đã nhập kho",
        ChiTiet: [
            { MaVT: "VT02", SoLuong: 20, GiaNhap: 420000, ThanhTien: 8400000 }
        ]
    }
];

const BANG_LOP_TRANG_THAI = {
    "Đã nhập kho": "trang_thai_hoan_tat",
    "Chờ duyệt": "trang_thai_cho",
    "Đã hủy": "trang_thai_da_huy"
};

let danh_sach_hoa_don_nhap = [];
let danh_sach_vat_tu = danh_sach_vat_tu_mac_dinh.slice();
let danh_sach_chi_tiet_tam = [];
let bo_loc_trang_thai_hien_tai = "all";
let ma_hoa_don_nhap_dang_xem = "";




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

function tinh_tong_phieu_nhap(phieu_nhap_hang) {
    const cac_muc_du_lieu = Array.isArray(phieu_nhap_hang.chiTiet) ? phieu_nhap_hang.chiTiet : [];
    return cac_muc_du_lieu.reduce(
        (sum, muc_du_lieu_hien_tai) => sum + (Number(muc_du_lieu_hien_tai.SoLuong || muc_du_lieu_hien_tai.soLuong) || 0) * (Number(muc_du_lieu_hien_tai.GiaNhap || muc_du_lieu_hien_tai.donGiaNhap) || 0),
        0
    );
}

function luu_kho_hoa_don_nhap() {
    localStorage.setItem(KHOA_LUU_TRU_HOA_DON_NHAP, JSON.stringify(danh_sach_hoa_don_nhap));
}

function khoi_tao_du_lieu_hoa_don_nhap() {
    const du_lieu_da_luu = localStorage.getItem(KHOA_LUU_TRU_HOA_DON_NHAP);
    if (du_lieu_da_luu === null) {
        danh_sach_hoa_don_nhap = danh_sach_hoa_don_nhap_mac_dinh.map(chuan_hoa_phieu_nhap);
        luu_kho_hoa_don_nhap();
        return;
    }

    try {
        const du_lieu_da_phan_tich = JSON.parse(du_lieu_da_luu);
        if (Array.isArray(du_lieu_da_phan_tich) && du_lieu_da_phan_tich.length > 0) {
            danh_sach_hoa_don_nhap = du_lieu_da_phan_tich.map(chuan_hoa_phieu_nhap);
        } else {
            danh_sach_hoa_don_nhap = danh_sach_hoa_don_nhap_mac_dinh.map(chuan_hoa_phieu_nhap);
            luu_kho_hoa_don_nhap();
        }
    } catch {
        danh_sach_hoa_don_nhap = danh_sach_hoa_don_nhap_mac_dinh.map(chuan_hoa_phieu_nhap);
        luu_kho_hoa_don_nhap();
    }
}

function chuan_hoa_phieu_nhap(phieu) {
    const ma_hoa_don = phieu.MaHDN || phieu.maHDN || "";
    const chi_tiet = (Array.isArray(phieu.chiTiet) ? phieu.chiTiet : phieu.ChiTiet || []).map(muc_du_lieu_hien_tai => {
        const ma_vat_tu = muc_du_lieu_hien_tai.MaVT || muc_du_lieu_hien_tai.maVT || "";
        const so_luong = Number(muc_du_lieu_hien_tai.SoLuong || muc_du_lieu_hien_tai.soLuong) || 0;
        const gia_nhap = Number(muc_du_lieu_hien_tai.GiaNhap || muc_du_lieu_hien_tai.donGiaNhap) || 0;
        return {
            MaVT: ma_vat_tu,
            SoLuong: so_luong,
            GiaNhap: gia_nhap,
            ThanhTien: Number(muc_du_lieu_hien_tai.ThanhTien) || so_luong * gia_nhap
        };
    });
    const ngay_nhap = phieu.NgayNhap || phieu.ngayNhap || "";
    const trang_thai = phieu.TrangThai || phieu.trangThai || "Chờ duyệt";

    const phieu_da_chuan_hoa = Object.assign({}, phieu, {
        maHDN: ma_hoa_don,
        ngayNhap: ngay_nhap,
        trangThai: trang_thai,
        chiTiet: chi_tiet,
        MaHDN: ma_hoa_don,
        MaNPP: phieu.MaNPP || phieu.maNPP || "",
        MaNS_Kho: phieu.MaNS_Kho || phieu.maNS_Kho || "",
        MaNS_ThuNgan: phieu.MaNS_ThuNgan || phieu.maNS_ThuNgan || null,
        NgayNhap: ngay_nhap,
        TongTien: Number(phieu.TongTien) || chi_tiet.reduce((sum, muc_du_lieu_hien_tai) => sum + muc_du_lieu_hien_tai.ThanhTien, 0),
        TrangThai: trang_thai
    });
    return phieu_da_chuan_hoa;
}

function lay_ten_vat_tu(ma_vt) {
    for (let i = 0; i < danh_sach_vat_tu.length; i++) {
        if (danh_sach_vat_tu[i].maVT === ma_vt) {
            return danh_sach_vat_tu[i].tenVT || "";
        }
    }
    return "";
}

function lay_gia_vat_tu_mac_dinh(ma_vt) {
    for (let i = 0; i < danh_sach_vat_tu_mac_dinh.length; i++) {
        if (danh_sach_vat_tu_mac_dinh[i].maVT === ma_vt) {
            return danh_sach_vat_tu_mac_dinh[i].donGiaNhap;
        }
    }
    return 0;
}

function tai_danh_muc_vat_tu() {
    const du_lieu_da_luu = localStorage.getItem(KHOA_LUU_TRU_VAT_TU);
    if (du_lieu_da_luu) {
        try {
            const du_lieu_da_phan_tich = JSON.parse(du_lieu_da_luu);
            if (Array.isArray(du_lieu_da_phan_tich) && du_lieu_da_phan_tich.length > 0) {
                danh_sach_vat_tu = du_lieu_da_phan_tich.map(muc_du_lieu_hien_tai => ({
                    maVT: muc_du_lieu_hien_tai.MaVT || muc_du_lieu_hien_tai.maVT || "",
                    tenVT: muc_du_lieu_hien_tai.TenVT || muc_du_lieu_hien_tai.tenVT || "",
                    donGiaNhap: Number(muc_du_lieu_hien_tai.GiaNhap || muc_du_lieu_hien_tai.donGiaNhap) ||
                        lay_gia_vat_tu_mac_dinh(muc_du_lieu_hien_tai.MaVT || muc_du_lieu_hien_tai.maVT)
                })).filter(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.tenVT);
            }
        } catch {
            danh_sach_vat_tu = danh_sach_vat_tu_mac_dinh.slice();
        }
    }
    do_danh_sach_chon_vat_tu();
}

function do_danh_sach_chon_vat_tu() {
    const select = document.getElementById("chon_vat_tu_nhap");
    if (!select) return;

    select.innerHTML = danh_sach_vat_tu
        .map((s, vi_tri) => `<option value="${vi_tri}">${thoat_ky_tu_html(s.maVT)} - ${thoat_ky_tu_html(s.tenVT)} (${thoat_ky_tu_html(dinh_dang_tien_vnd(s.donGiaNhap))})</option>`)
        .join("");
}

function tao_ma_hoa_don_nhap_moi() {
    let so_ma_lon_nhat = 0;
    danh_sach_hoa_don_nhap.forEach(muc_du_lieu_hien_tai => {
        const so_hien_tai = parseInt(String(muc_du_lieu_hien_tai.maHDN || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(so_hien_tai) && so_hien_tai > so_ma_lon_nhat) so_ma_lon_nhat = so_hien_tai;
    });
    return `HDN${String(so_ma_lon_nhat + 1).padStart(3, "0")}`;
}




function cap_nhat_chi_so_hoa_don_nhap() {
    const tong_gia_tri = danh_sach_hoa_don_nhap.length;
    const cac_muc_hoan_tat = danh_sach_hoa_don_nhap.filter(p => (p.TrangThai || p.trangThai) === "Đã nhập kho");
    const so_luong_cho_duyet = danh_sach_hoa_don_nhap.filter(p => (p.TrangThai || p.trangThai) === "Chờ duyệt").length;
    const tong_chi_phi_tinh_toan = cac_muc_hoan_tat.reduce((sum, p) => sum + tinh_tong_phieu_nhap(p), 0);

    document.getElementById("chi_so_tong_phieu_nhap").textContent = String(tong_gia_tri);
    document.getElementById("chi_so_phieu_nhap_da_nhap").textContent = String(cac_muc_hoan_tat.length);
    document.getElementById("chi_so_phieu_nhap_cho_duyet").textContent = String(so_luong_cho_duyet);
    document.getElementById("chi_so_tong_chi_nhap_hang").textContent = dinh_dang_tien_vnd(tong_chi_phi_tinh_toan);
}

function hien_thi_bang_hoa_don_nhap() {
    const than_bang_hien_tai = document.getElementById("than_bang_hoa_don_nhap");
    if (!than_bang_hien_tai) return;

    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    let tu_khoa_dang_loc = "";
    if (o_tim_kiem) tu_khoa_dang_loc = o_tim_kiem.value.trim().toLowerCase();

    const ket_qua_da_loc = danh_sach_hoa_don_nhap.filter(p => {
        const khop_trang_thai = bo_loc_trang_thai_hien_tai === "all" || (p.TrangThai || p.trangThai) === bo_loc_trang_thai_hien_tai;
        const ten_cac_vat_tu = (p.chiTiet || []).map(c => lay_ten_vat_tu(c.MaVT || c.maVT)).join(" ").toLowerCase();
        const khop_tu_khoa =
            !tu_khoa_dang_loc ||
            (p.MaHDN || p.maHDN || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (p.MaNPP || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (p.MaNS_Kho || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (p.MaNS_ThuNgan || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (p.nhaCungCap || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            ten_cac_vat_tu.includes(tu_khoa_dang_loc);

        return khop_trang_thai && khop_tu_khoa;
    });

    if (ket_qua_da_loc.length === 0) {
        than_bang_hien_tai.innerHTML = `
            <tr>
                <td colspan="9" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy hóa đơn nhập phù hợp.
                </td>
            </tr>
        `;
        cap_nhat_chi_so_hoa_don_nhap();
        return;
    }

    than_bang_hien_tai.innerHTML = ket_qua_da_loc
        .map(p => {
            const tong_chi_phi_tinh_toan = tinh_tong_phieu_nhap(p);
            const cac_muc_du_lieu = Array.isArray(p.chiTiet) ? p.chiTiet : [];
            const vat_tu_dau_tien = cac_muc_du_lieu[0] ? `${cac_muc_du_lieu[0].MaVT} - ${lay_ten_vat_tu(cac_muc_du_lieu[0].MaVT)}` : "Chưa có vật tư";
            const tong_so_luong = cac_muc_du_lieu.reduce((sum, it) => sum + (Number(it.SoLuong || it.soLuong) || 0), 0);
            const noi_dung_them = cac_muc_du_lieu.length > 1 ? `+ ${cac_muc_du_lieu.length - 1} mặt hàng khác • ` : "";
            const trang_thai = p.TrangThai || p.trangThai;
            const lop_trang_thai_hien_thi = BANG_LOP_TRANG_THAI[trang_thai] || "trang_thai_cho";
            const nut_duyet_phieu = trang_thai === "Chờ duyệt"
                ? `<button type="button" class="nut_bieu_tuong_tron xac_nhan" title="Duyệt nhập kho" onclick="duyet_hoa_don_nhap('${thoat_ky_tu_html(p.maHDN)}')">
                        <i class="fas fa-check"></i>
                   </button>`
                : "";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(p.maHDN)}</strong></td>
                    <td>${thoat_ky_tu_html(p.MaNPP || "-")}</td>
                    <td>${thoat_ky_tu_html(p.MaNS_Kho || "-")}</td>
                    <td>${thoat_ky_tu_html(p.MaNS_ThuNgan || "-")}</td>
                    <td>
                        <div class="o_xep_chong">
                            <span>${thoat_ky_tu_html(vat_tu_dau_tien)}</span>
                            <span class="thong_tin_phu">${noi_dung_them}Tổng SL: ${tong_so_luong}</span>
                        </div>
                    </td>
                    <td>${thoat_ky_tu_html(dinh_dang_ngay_vn(p.NgayNhap || p.ngayNhap))}</td>
                    <td><span class="chu_so_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(tong_chi_phi_tinh_toan))}</span></td>
                    <td><span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${thoat_ky_tu_html(trang_thai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem chi tiết phiếu nhập" onclick="xem_chi_tiet_hoa_don_nhap('${thoat_ky_tu_html(p.maHDN)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${nut_duyet_phieu}
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa phiếu nhập" onclick="sua_hoa_don_nhap('${thoat_ky_tu_html(p.maHDN)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa phiếu nhập" onclick="xoa_hoa_don_nhap('${thoat_ky_tu_html(p.maHDN)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_chi_so_hoa_don_nhap();
}




function hien_thi_dong_tam() {
    const than_bang_hien_tai = document.getElementById("than_bang_dong_nhap");
    if (!than_bang_hien_tai) return;

    if (danh_sach_chi_tiet_tam.length === 0) {
        than_bang_hien_tai.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;color:#666;padding:16px;">
                    Chưa có vật tư nào. Hãy chọn vật tư ở phía trên và bấm "Thêm vật tư".
                </td>
            </tr>
        `;
        cap_nhat_tong_ket_hop_thoai();
        return;
    }

    than_bang_hien_tai.innerHTML = danh_sach_chi_tiet_tam
        .map((muc_du_lieu_hien_tai, vi_tri) => {
            const thanh_tien_dong = (Number(muc_du_lieu_hien_tai.SoLuong || muc_du_lieu_hien_tai.soLuong) || 0) * (Number(muc_du_lieu_hien_tai.GiaNhap || muc_du_lieu_hien_tai.donGiaNhap) || 0);
            return `
                <tr>
                    <td>
                        <strong>${thoat_ky_tu_html(muc_du_lieu_hien_tai.MaVT || muc_du_lieu_hien_tai.maVT)}</strong>
                        <span class="thong_tin_phu">${thoat_ky_tu_html(muc_du_lieu_hien_tai.tenVT || lay_ten_vat_tu(muc_du_lieu_hien_tai.MaVT || muc_du_lieu_hien_tai.maVT))}</span>
                    </td>
                    <td>
                        <input type="number" class="o_nhap_dong" min="1" value="${Number(muc_du_lieu_hien_tai.SoLuong || muc_du_lieu_hien_tai.soLuong) || 1}" onchange="cap_nhat_truong_dong_tam(${vi_tri}, 'soLuong', this.value)">
                    </td>
                    <td>
                        <input type="number" class="o_nhap_dong" min="0" step="10000" value="${Number(muc_du_lieu_hien_tai.GiaNhap || muc_du_lieu_hien_tai.donGiaNhap) || 0}" onchange="cap_nhat_truong_dong_tam(${vi_tri}, 'donGiaNhap', this.value)">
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

function cap_nhat_tong_ket_hop_thoai() {
    const tong_so_luong = danh_sach_chi_tiet_tam.reduce((sum, it) => sum + (Number(it.SoLuong || it.soLuong) || 0), 0);
    const tong_chi_phi_tinh_toan = tinh_tong_phieu_nhap({ chiTiet: danh_sach_chi_tiet_tam });

    document.getElementById("tong_so_mat_hang").textContent = String(danh_sach_chi_tiet_tam.length);
    document.getElementById("tong_tien_phieu_nhap").textContent = dinh_dang_tien_vnd(tong_chi_phi_tinh_toan);
}

window.cap_nhat_truong_dong_tam = function (vi_tri, ten_truong_du_lieu, gia_tri_dang_xu_ly) {
    if (!danh_sach_chi_tiet_tam[vi_tri]) return;
    if (ten_truong_du_lieu === "soLuong") {
        const so_luong = Math.max(1, parseInt(gia_tri_dang_xu_ly, 10) || 1);
        danh_sach_chi_tiet_tam[vi_tri].soLuong = so_luong;
        danh_sach_chi_tiet_tam[vi_tri].SoLuong = so_luong;
    } else if (ten_truong_du_lieu === "donGiaNhap") {
        const gia_nhap = Math.max(0, Number(gia_tri_dang_xu_ly) || 0);
        danh_sach_chi_tiet_tam[vi_tri].donGiaNhap = gia_nhap;
        danh_sach_chi_tiet_tam[vi_tri].GiaNhap = gia_nhap;
    }
    hien_thi_dong_tam();
};

window.xoa_dong_tam = function (vi_tri) {
    danh_sach_chi_tiet_tam.splice(vi_tri, 1);
    hien_thi_dong_tam();
};

function mo_hop_thoai_hoa_don_nhap(phieu_nhap_hang = null) {
    const ngay_hien_tai_iso = new Date().toISOString().split("T")[0];

    document.getElementById("tieu_de_hop_thoai_nhap").textContent = phieu_nhap_hang
        ? `Cập nhật phiếu nhập ${phieu_nhap_hang.maHDN}`
        : "Tạo phiếu nhập mới";
    document.getElementById("dang_sua_ma_hdn").value = phieu_nhap_hang ? phieu_nhap_hang.maHDN : "";

    const o_nhap_ma = document.getElementById("hdn_ma_hdn");
    o_nhap_ma.value = phieu_nhap_hang ? phieu_nhap_hang.maHDN : tao_ma_hoa_don_nhap_moi();
    o_nhap_ma.readOnly = Boolean(phieu_nhap_hang);

    document.getElementById("hdn_ngay_nhap").value = phieu_nhap_hang ? phieu_nhap_hang.NgayNhap || phieu_nhap_hang.ngayNhap : ngay_hien_tai_iso;
    document.getElementById("hdn_ma_npp").value = phieu_nhap_hang ? phieu_nhap_hang.MaNPP : "";
    document.getElementById("hdn_ma_ns_kho").value = phieu_nhap_hang ? phieu_nhap_hang.MaNS_Kho : "";
    document.getElementById("hdn_ma_ns_thu_ngan").value = phieu_nhap_hang ? phieu_nhap_hang.MaNS_ThuNgan || "" : "";
    document.getElementById("hdn_trang_thai").value = phieu_nhap_hang ? phieu_nhap_hang.TrangThai || phieu_nhap_hang.trangThai : "Chờ duyệt";

    danh_sach_chi_tiet_tam = phieu_nhap_hang && Array.isArray(phieu_nhap_hang.chiTiet)
        ? phieu_nhap_hang.chiTiet.map(muc_du_lieu_hien_tai => (Object.assign({}, muc_du_lieu_hien_tai, {
            maVT: muc_du_lieu_hien_tai.MaVT || muc_du_lieu_hien_tai.maVT,
            tenVT: lay_ten_vat_tu(muc_du_lieu_hien_tai.MaVT || muc_du_lieu_hien_tai.maVT),
            soLuong: Number(muc_du_lieu_hien_tai.SoLuong || muc_du_lieu_hien_tai.soLuong) || 1,
            donGiaNhap: Number(muc_du_lieu_hien_tai.GiaNhap || muc_du_lieu_hien_tai.donGiaNhap) || 0
        })))
        : (danh_sach_vat_tu[0]
            ? [Object.assign({}, danh_sach_vat_tu[0], { soLuong: 1 })]
            : []);

    hien_thi_dong_tam();
    const hop_thoai = document.getElementById("hop_thoai_hoa_don_nhap");
    if (hop_thoai) hop_thoai.classList.add("dang_mo");
}

function dong_hop_thoai_hoa_don_nhap() {
    const hop_thoai = document.getElementById("hop_thoai_hoa_don_nhap");
    if (hop_thoai) hop_thoai.classList.remove("dang_mo");
}

function dong_hop_thoai_chi_tiet_nhap() {
    const hop_thoai = document.getElementById("hop_thoai_chi_tiet_nhap");
    if (hop_thoai) hop_thoai.classList.remove("dang_mo");
}

window.xem_chi_tiet_hoa_don_nhap = function (ma_hdn) {
    const p = danh_sach_hoa_don_nhap.find(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.maHDN === ma_hdn);
    if (!p) return;

    ma_hoa_don_nhap_dang_xem = p.maHDN;
    const tong_chi_phi_tinh_toan = tinh_tong_phieu_nhap(p);
    const trang_thai = p.TrangThai || p.trangThai;
    const lop_trang_thai_hien_thi = BANG_LOP_TRANG_THAI[trang_thai] || "trang_thai_cho";
    const cac_muc_du_lieu = Array.isArray(p.chiTiet) ? p.chiTiet : [];

    document.getElementById("tieu_de_chi_tiet_nhap").textContent = `Chi tiết hóa đơn nhập ${p.maHDN}`;
    document.getElementById("noi_dung_chi_tiet_nhap").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mã nhà phân phối</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(p.MaNPP)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mã nhân sự kho</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(p.MaNS_Kho)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mã nhân sự thu ngân</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(p.MaNS_ThuNgan || "-")}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Ngày nhập</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(p.NgayNhap || p.ngayNhap))}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Trạng thái</span>
                <div><span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${thoat_ky_tu_html(trang_thai)}</span></div>
            </div>
        </div>

        <div class="khung_bang_chi_tiet">
            <table class="bang_chi_tiet_dong">
                <thead>
                    <tr>
                        <th>Mã vật tư</th>
                        <th>Số lượng</th>
                        <th>Giá nhập</th>
                        <th>Thành tiền</th>
                    </tr>
                </thead>
                <tbody>
                    ${cac_muc_du_lieu.map(it => `
                        <tr>
                            <td><strong>${thoat_ky_tu_html(it.MaVT || it.maVT)}</strong></td>
                            <td>${Number(it.SoLuong || it.soLuong) || 1}</td>
                            <td>${thoat_ky_tu_html(dinh_dang_tien_vnd(it.GiaNhap || it.donGiaNhap))}</td>
                            <td><strong>${thoat_ky_tu_html(dinh_dang_tien_vnd(it.ThanhTien || (Number(it.SoLuong || it.soLuong) || 1) * (Number(it.GiaNhap || it.donGiaNhap) || 0)))}</strong></td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>

        <div class="hop_tong_ket_nhap_hang">
            <div class="dong_tong_ket tong_cong" style="border-top:none;padding-top:0;">
                <span>Tổng giá trị hóa đơn nhập:</span>
                <strong>${thoat_ky_tu_html(dinh_dang_tien_vnd(tong_chi_phi_tinh_toan))}</strong>
            </div>
        </div>
    `;

    const nut_duyet_phieu = document.getElementById("nut_duyet_nhap_tu_chi_tiet");
    if (nut_duyet_phieu) {
        nut_duyet_phieu.style.display = trang_thai === "Chờ duyệt" ? "inline-flex" : "none";
    }

    const hop_thoai = document.getElementById("hop_thoai_chi_tiet_nhap");
    if (hop_thoai) hop_thoai.classList.add("dang_mo");
};

window.duyet_hoa_don_nhap = function (ma_hdn) {
    const ban_ghi_tim_thay = danh_sach_hoa_don_nhap.find(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.maHDN === ma_hdn);
    if (!ban_ghi_tim_thay) return;

    ban_ghi_tim_thay.trangThai = "Đã nhập kho";
    ban_ghi_tim_thay.TrangThai = "Đã nhập kho";
    luu_kho_hoa_don_nhap();
    hien_thi_bang_hoa_don_nhap();
};

window.sua_hoa_don_nhap = function (ma_hdn) {
    const ban_ghi_tim_thay = danh_sach_hoa_don_nhap.find(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.maHDN === ma_hdn);
    if (ban_ghi_tim_thay) mo_hop_thoai_hoa_don_nhap(ban_ghi_tim_thay);
};

window.xoa_hoa_don_nhap = function (ma_hdn) {
    if (!confirm(`Xóa hóa đơn nhập ${ma_hdn}?`)) return;
    danh_sach_hoa_don_nhap = danh_sach_hoa_don_nhap.filter(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.maHDN !== ma_hdn);
    luu_kho_hoa_don_nhap();
    hien_thi_bang_hoa_don_nhap();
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

    const trang_hien_tai = window.location.pathname.split("/").pop() || "QL_HoaDonNhap.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(lien_ket_tai_tep => {
        lien_ket_tai_tep.classList.toggle("dang_chon", lien_ket_tai_tep.dataset.page === trang_hien_tai);
    });

    const nut_mo_thanh_ben = document.getElementById("nut_mo_thanh_ben");
    const nut_dong_thanh_ben = document.getElementById("nut_dong_thanh_ben");
    const nut_dang_xuat = document.getElementById("nut_dang_xuat");
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const vung_ten_quan_tri = document.getElementById("ten_hien_thi_qt");

    if (o_tim_kiem) {
        o_tim_kiem.placeholder = "Tìm mã HDN, nhà phân phối, vật tư, người lập...";
        o_tim_kiem.addEventListener("input", hien_thi_bang_hoa_don_nhap);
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
    khoi_tao_du_lieu_hoa_don_nhap();
    tai_danh_muc_vat_tu();
    hien_thi_bang_hoa_don_nhap();

    const nut_mo_them = document.getElementById("nut_mo_them_hoa_don_nhap");
    if (nut_mo_them) nut_mo_them.addEventListener("click", function() { mo_hop_thoai_hoa_don_nhap(); });
    const nut_dong = document.getElementById("nut_dong_hop_thoai_nhap");
    if (nut_dong) nut_dong.addEventListener("click", dong_hop_thoai_hoa_don_nhap);
    const nut_huy = document.getElementById("nut_huy_hop_thoai_nhap");
    if (nut_huy) nut_huy.addEventListener("click", dong_hop_thoai_hoa_don_nhap);
    const nut_dong_chi_tiet = document.getElementById("nut_dong_chi_tiet_nhap");
    if (nut_dong_chi_tiet) nut_dong_chi_tiet.addEventListener("click", dong_hop_thoai_chi_tiet_nhap);
    const nut_dong_chan = document.getElementById("nut_dong_chan_chi_tiet_nhap");
    if (nut_dong_chan) nut_dong_chan.addEventListener("click", dong_hop_thoai_chi_tiet_nhap);
    const nut_in = document.getElementById("nut_in_phieu_nhap");
    if (nut_in) {
        nut_in.addEventListener("click", function () {
            alert(
                "Thông báo: Phiếu nhập " + ma_hoa_don_nhap_dang_xem +
                " đã được in thành công (mô phỏng). Không gửi lệnh đến máy in."
            );
        });
    }
    const nut_duyet = document.getElementById("nut_duyet_nhap_tu_chi_tiet");
    if (nut_duyet) nut_duyet.addEventListener("click", function() {
        if (ma_hoa_don_nhap_dang_xem) {
            window.duyet_hoa_don_nhap(ma_hoa_don_nhap_dang_xem);
            window.xem_chi_tiet_hoa_don_nhap(ma_hoa_don_nhap_dang_xem);
        }
    });

    const hop_thoai_nhap = document.getElementById("hop_thoai_hoa_don_nhap");
    if (hop_thoai_nhap) {
        hop_thoai_nhap.addEventListener("click", function(su_kien_ngan) {
            if (su_kien_ngan.target.id === "hop_thoai_hoa_don_nhap") dong_hop_thoai_hoa_don_nhap();
        });
    }
    const hop_thoai_chi_tiet = document.getElementById("hop_thoai_chi_tiet_nhap");
    if (hop_thoai_chi_tiet) {
        hop_thoai_chi_tiet.addEventListener("click", function(su_kien_ngan) {
            if (su_kien_ngan.target.id === "hop_thoai_chi_tiet_nhap") dong_hop_thoai_chi_tiet_nhap();
        });
    }

    const nut_them_dong = document.getElementById("nut_them_dong_vat_tu");
    if (nut_them_dong) nut_them_dong.addEventListener("click", function() {
        const o_chon_du_lieu = document.getElementById("chon_vat_tu_nhap");
        let vi_tri = -1;
        if (o_chon_du_lieu) vi_tri = parseInt(o_chon_du_lieu.value, 10);
        const vat_tu_hien_tai = danh_sach_vat_tu[vi_tri];
        if (!vat_tu_hien_tai) return;

        const ban_ghi_da_co = danh_sach_chi_tiet_tam.find(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.maVT === vat_tu_hien_tai.maVT);
        if (ban_ghi_da_co) {
            ban_ghi_da_co.soLuong = (Number(ban_ghi_da_co.SoLuong || ban_ghi_da_co.soLuong) || 1) + 1;
            ban_ghi_da_co.SoLuong = ban_ghi_da_co.soLuong;
        } else {
            const muc_moi = Object.assign({}, vat_tu_hien_tai, { soLuong: 1 });
            danh_sach_chi_tiet_tam.push(muc_moi);
        }
        hien_thi_dong_tam();
    });

    document.querySelectorAll("#loc_trang_thai_phieu_nhap .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#loc_trang_thai_phieu_nhap .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            bo_loc_trang_thai_hien_tai = btn.dataset.status || "all";
            hien_thi_bang_hoa_don_nhap();
        });
    });

    const bieu_mau_nhap = document.getElementById("bieu_mau_hoa_don_nhap");
    if (bieu_mau_nhap) bieu_mau_nhap.addEventListener("submit", function(su_kien_ngan) {
        su_kien_ngan.preventDefault();

        const cac_muc_hop_le = danh_sach_chi_tiet_tam.filter(it => (it.MaVT || it.maVT || "").trim() !== "");
        if (cac_muc_hop_le.length === 0) {
            alert("Vui lòng thêm ít nhất 1 vật tư nhập kho.");
            return;
        }

        const ma_hoa_don_nhap_dang_sua = document.getElementById("dang_sua_ma_hdn").value;
        const ma_hdn = document.getElementById("hdn_ma_hdn").value.trim().toUpperCase();
        if (!ma_hoa_don_nhap_dang_sua && danh_sach_hoa_don_nhap.some(p => p.maHDN === ma_hdn)) {
            alert(`Mã hóa đơn nhập ${ma_hdn} đã tồn tại.`);
            return;
        }

        const chi_tiet = cac_muc_hop_le.map(it => {
            const so_luong = Number(it.SoLuong || it.soLuong) || 0;
            const gia_nhap = Number(it.GiaNhap || it.donGiaNhap) || 0;
            return {
                MaVT: it.MaVT || it.maVT,
                SoLuong: so_luong,
                GiaNhap: gia_nhap,
                ThanhTien: so_luong * gia_nhap
            };
        });
        const ngay_nhap = document.getElementById("hdn_ngay_nhap").value;
        const trang_thai = document.getElementById("hdn_trang_thai").value;
        const du_lieu_gui_di = {
            maHDN: ma_hdn,
            MaHDN: ma_hdn,
            MaNPP: document.getElementById("hdn_ma_npp").value.trim().toUpperCase(),
            MaNS_Kho: document.getElementById("hdn_ma_ns_kho").value.trim().toUpperCase(),
            MaNS_ThuNgan: document.getElementById("hdn_ma_ns_thu_ngan").value.trim().toUpperCase() || null,
            NgayNhap: ngay_nhap,
            TongTien: chi_tiet.reduce((sum, muc_du_lieu_hien_tai) => sum + muc_du_lieu_hien_tai.ThanhTien, 0),
            TrangThai: trang_thai,
            ngayNhap: ngay_nhap,
            trangThai: trang_thai,
            chiTiet: chi_tiet
        };

        if (ma_hoa_don_nhap_dang_sua) {
            danh_sach_hoa_don_nhap = danh_sach_hoa_don_nhap.map(function(phieu) {
                if (phieu.maHDN === ma_hoa_don_nhap_dang_sua) return du_lieu_gui_di;
                return phieu;
            });
        } else {
            danh_sach_hoa_don_nhap.unshift(du_lieu_gui_di);
        }

        luu_kho_hoa_don_nhap();
        hien_thi_bang_hoa_don_nhap();
        dong_hop_thoai_hoa_don_nhap();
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
