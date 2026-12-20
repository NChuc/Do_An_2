const KHOA_LUU_TRU = {
    invoices: "autogara_hoadondichvu",
    purchases: "autogara_hoadonnhap",
    payroll: "autogara_bangluong",
    staff: "autogara_nhanvien",
    bookings: "autogara_lichhen",
    supplies: "autogara_vattu",
    complaints: "autogara_khieunai"
};


const THANG_HIEN_TAI = new Date().toISOString().slice(0, 7);

const DU_LIEU_DU_PHONG = {
    invoices: [{
            maHD: "HD091",
            tenKH: "Nguyễn Minh Tuấn",
            bienSo: "30H-482.19",
            ngayLap: "2026-12-03",
            phuongThuc: "Chuyển khoản",
            phanTramGiam: 10,
            trangThai: "Chờ thanh toán",
            chiTiet: [
                { maDV: "DV02", tenDV: "Dán phim cách nhiệt 3M Crystalline", soLuong: 1, donGia: 8500000 },
                { maDV: "DV01", tenDV: "Rửa xe chi tiết (Detailing)", soLuong: 1, donGia: 300000 }
            ]
        },
        {
            maHD: "HD090",
            tenKH: "Lê Hoàng Nam",
            bienSo: "89A-204.67",
            ngayLap: "2026-12-03",
            phuongThuc: "Tiền mặt",
            phanTramGiam: 0,
            trangThai: "Đã thanh toán",
            chiTiet: [
                { maDV: "DV03", tenDV: "Vệ sinh nội thất toàn diện", soLuong: 1, donGia: 1500000 },
                { maDV: "DV05", tenDV: "Vệ sinh khoang máy hơi nước nóng", soLuong: 1, donGia: 600000 }
            ]
        },
        {
            maHD: "HD089",
            tenKH: "Trần Thu Hà",
            bienSo: "29K-159.84",
            ngayLap: "2026-10-15",
            phuongThuc: "Thẻ / POS",
            phanTramGiam: 5,
            trangThai: "Đã thanh toán",
            chiTiet: [{ maDV: "DV04", tenDV: "Phủ Ceramic Pro 9H", soLuong: 1, donGia: 6500000 }]
        },
        {
            maHD: "HD088",
            tenKH: "Phạm Quốc Bảo",
            bienSo: "30G-771.05",
            ngayLap: "2026-11-22",
            phuongThuc: "Chuyển khoản",
            phanTramGiam: 0,
            trangThai: "Đã thanh toán",
            chiTiet: [
                { maDV: "DV06", tenDV: "Độ màn hình Android Zestech", soLuong: 1, donGia: 12500000 },
                { maDV: "DV14", tenDV: "Tẩy ố mốc kính xe", soLuong: 1, donGia: 800000 }
            ]
        }
    ],
    purchases: [{
            maHDN: "HDN003",
            nhaCungCap: "3M Việt Nam Auto",
            ngayNhap: "2026-12-01",
            trangThai: "Đã nhập kho",
            chiTiet: [{ tenVT: "Cuộn phim cách nhiệt 3M Crystalline", soLuong: 1, donGiaNhap: 18500000 }]
        },
        {
            maHDN: "HDN002",
            nhaCungCap: "Wurth Auto Care",
            ngayNhap: "2026-11-26",
            trangThai: "Đã nhập kho",
            chiTiet: [{ tenVT: "Sơn phủ gầm cao su non Wurth", soLuong: 15, donGiaNhap: 320000 }]
        },
        {
            maHDN: "HDN001",
            nhaCungCap: "Sonax Chính Hãng",
            ngayNhap: "2026-10-18",
            trangThai: "Đã nhập kho",
            chiTiet: [{ tenVT: "Dung dịch rửa xe Sonax", soLuong: 12, donGiaNhap: 420000 }]
        }
    ],
    payroll: [
        { MaLuong: "LUONG001", MaNS: "NS01", Thang: Number(THANG_HIEN_TAI.slice(5, 7)), Nam: Number(THANG_HIEN_TAI.slice(0, 4)), LuongCoBan: 18000000, Thuong: 1500000, KhauTru: 0, TongLinh: 19500000 },
        { MaLuong: "LUONG004", MaNS: "NS04", Thang: Number(THANG_HIEN_TAI.slice(5, 7)), Nam: Number(THANG_HIEN_TAI.slice(0, 4)), LuongCoBan: 9500000, Thuong: 600000, KhauTru: 0, TongLinh: 10100000 }
    ],
    staff: [
        { MaNS: "NS01", HoTen: "Nguyễn Thành Đạt" },
        { MaNS: "NS02", HoTen: "Trần Văn Kiên" },
        { MaNS: "NS03", HoTen: "Lê Minh Quân" },
        { MaNS: "NS04", HoTen: "Phạm Ngọc Mai" }
    ],
    bookings: [
        { maLich: "LH001", ngayHen: "2026-12-03", trangThai: "Đang thực hiện" },
        { maLich: "LH002", ngayHen: "2026-12-03", trangThai: "Chờ xác nhận" },
        { maLich: "LH003", ngayHen: "2026-12-03", trangThai: "Hoàn tất" },
        { maLich: "LH004", ngayHen: "2026-12-04", trangThai: "Chờ xác nhận" },
        { maLich: "LH005", ngayHen: "2026-12-04", trangThai: "Đang thực hiện" }
    ],
    supplies: [],
    complaints: []
};

let bo_loc_dong_tien_hien_tai = "all";
let danh_sach_thu_chi = [];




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

function dinh_dang_trieu_gon(so_tien) {
    const gia_tri = Number(so_tien) || 0;
    if (gia_tri === 0) return "0";
    if (gia_tri >= 1000000) {
        return `${(gia_tri / 1000000).toFixed(1).replace(/\.0$/, "")}tr`;
    }
    return `${Math.round(gia_tri / 1000)}k`;
}

function dinh_dang_ngay_vn(chuoi_ngay_iso) {
    if (!chuoi_ngay_iso || !chuoi_ngay_iso.includes("-")) return chuoi_ngay_iso || "-";
    const cac_phan = chuoi_ngay_iso.split("-");
    if (cac_phan.length === 2) return `${cac_phan[1]}/${cac_phan[0]}`;
    return `${cac_phan[2]}/${cac_phan[1]}/${cac_phan[0]}`;
}

function doc_mang_luu_tru(khoa_du_lieu, fallback) {
    const chuoi_goc = localStorage.getItem(khoa_du_lieu);
    if (chuoi_goc === null) return fallback;
    try {
        const du_lieu_da_phan_tich = JSON.parse(chuoi_goc);
        return Array.isArray(du_lieu_da_phan_tich) ? du_lieu_da_phan_tich : fallback;
    } catch {
        return fallback;
    }
}

function tinh_thanh_tien_hoa_don(inv) {
    const cac_muc_du_lieu = Array.isArray(inv.chiTiet) ? inv.chiTiet : [];
    const tong_phu = cac_muc_du_lieu.reduce((s, it) => s + (Number(it.soLuong) || 0) * (Number(it.donGia) || 0), 0);
    const muc_giam = Math.min(100, Math.max(0, Number(inv.phanTramGiam) || 0));
    return Math.max(0, tong_phu - Math.round((tong_phu * muc_giam) / 100));
}

function tinh_tong_phieu_nhap(phieu_nhap_hang) {
    const cac_muc_du_lieu = Array.isArray(phieu_nhap_hang.chiTiet) ? phieu_nhap_hang.chiTiet : [];
    return cac_muc_du_lieu.reduce((s, it) => s + (Number(it.soLuong) || 0) * (Number(it.donGiaNhap) || 0), 0);
}

function tinh_thuc_linh_luong(bl) {
    if (bl.TongLinh !== undefined) return Number(bl.TongLinh) || 0;
    const luong_co_ban = Number(bl.LuongCoBan || bl.luongCoBan) || 0;
    const tien_thuong = Number(bl.Thuong || bl.thuong) || 0;
    const khau_tru = Number(bl.KhauTru || bl.khauTru) || 0;
    return Math.max(0, luong_co_ban + tien_thuong - khau_tru);
}

function khop_ky_thong_ke(dateOrMonthStr, ky_thong_ke) {
    if (!ky_thong_ke || ky_thong_ke === "all") return true;
    const chuoi_thang = String(dateOrMonthStr || "").slice(0, 7);
    if (!chuoi_thang) return false;
    if (ky_thong_ke === "current-month") return chuoi_thang === THANG_HIEN_TAI;
    if (ky_thong_ke === "q4-2026") return chuoi_thang >= "2026-10" && chuoi_thang <= "2026-12";
    if (ky_thong_ke === "year-2026") return chuoi_thang.startsWith("2026-");
    return true;
}

function tai_du_lieu_bao_cao() {
    const o_ky = document.getElementById("chon_ky_bao_cao");
    let ky_thong_ke = "all";
    if (o_ky) ky_thong_ke = o_ky.value;
    const cac_hoa_don = doc_mang_luu_tru(KHOA_LUU_TRU.invoices, DU_LIEU_DU_PHONG.invoices).filter(i => khop_ky_thong_ke(i.ngayLap, ky_thong_ke));
    const cac_phieu_nhap = doc_mang_luu_tru(KHOA_LUU_TRU.purchases, DU_LIEU_DU_PHONG.purchases).filter(p => khop_ky_thong_ke(p.ngayNhap, ky_thong_ke));
    const bang_luong_nhan_su = doc_mang_luu_tru(KHOA_LUU_TRU.payroll, DU_LIEU_DU_PHONG.payroll)
        .map(bang_luong => {
            const thang_cu = String(bang_luong.Thang || bang_luong.thang || "");
            const [nam_cu, thang_truoc] = thang_cu.split("-");
            return Object.assign({}, bang_luong, {
                MaLuong: bang_luong.MaLuong || bang_luong.maBL || "",
                MaNS: bang_luong.MaNS || bang_luong.maNV || "",
                Thang: Number(bang_luong.Thang || thang_truoc) || 0,
                Nam: Number(bang_luong.Nam || bang_luong.nam || nam_cu) || 0,
                TongLinh: bang_luong.TongLinh !== undefined ? Number(bang_luong.TongLinh) || 0 : tinh_thuc_linh_luong(bang_luong)
            });
        })
        .filter(bang_luong => khop_ky_thong_ke(`${bang_luong.Nam}-${String(bang_luong.Thang).padStart(2, "0")}`, ky_thong_ke));
    const nhan_su_hien_tai = doc_mang_luu_tru(KHOA_LUU_TRU.staff, DU_LIEU_DU_PHONG.staff);
    const cac_lich_hen = doc_mang_luu_tru(KHOA_LUU_TRU.bookings, DU_LIEU_DU_PHONG.bookings).filter(b => khop_ky_thong_ke(b.ngayHen, ky_thong_ke));
    const vat_tu_hien_co = doc_mang_luu_tru(KHOA_LUU_TRU.supplies, DU_LIEU_DU_PHONG.supplies);
    const cac_khieu_nai = doc_mang_luu_tru(KHOA_LUU_TRU.complaints, DU_LIEU_DU_PHONG.complaints);

    return { invoices: cac_hoa_don, purchases: cac_phieu_nhap, payroll: bang_luong_nhan_su, staff: nhan_su_hien_tai, bookings: cac_lich_hen, supplies: vat_tu_hien_co, complaints: cac_khieu_nai };
}




function hien_thi_chi_so_bao_cao(state) {
    const hoa_don_da_thu_tien = state.invoices.filter(i => i.trangThai === "Đã thanh toán");
    const doanh_thu_ghi_nhan = hoa_don_da_thu_tien.reduce((s, i) => s + tinh_thanh_tien_hoa_don(i), 0);

    const phieu_nhap_da_nhan_hang = state.purchases.filter(p => p.trangThai === "Đã nhập kho");
    const chi_phi_nhap_hang = phieu_nhap_da_nhan_hang.reduce((s, p) => s + tinh_tong_phieu_nhap(p), 0);

    const chi_phi_bang_luong = state.payroll.reduce((tong, bang_luong) => tong + tinh_thuc_linh_luong(bang_luong), 0);

    const tong_chi_phi_tinh_toan = chi_phi_nhap_hang + chi_phi_bang_luong;
    const loi_nhuan_tinh_toan = doanh_thu_ghi_nhan - tong_chi_phi_tinh_toan;
    const bien_loi_nhuan_tinh = doanh_thu_ghi_nhan > 0 ? ((loi_nhuan_tinh_toan / doanh_thu_ghi_nhan) * 100).toFixed(1) : "0";

    const tong_so_lich_hen = state.bookings.length;
    const lich_hen_hoan_tat = state.bookings.filter(b => b.trangThai === "Hoàn tất").length;
    const ty_le_hoan_tat = tong_so_lich_hen > 0 ? Math.round((lich_hen_hoan_tat / tong_so_lich_hen) * 100) : 0;

    document.getElementById("chi_so_doanh_thu").textContent = dinh_dang_tien_vnd(doanh_thu_ghi_nhan);
    document.getElementById("ghi_chu_doanh_thu").textContent = `${hoa_don_da_thu_tien.length} hóa đơn đã thanh toán`;
    document.getElementById("chi_so_tong_chi_phi").textContent = dinh_dang_tien_vnd(tong_chi_phi_tinh_toan);
    document.getElementById("ghi_chu_chi_phi").textContent = `Nhập: ${dinh_dang_trieu_gon(chi_phi_nhap_hang)} • Lương: ${dinh_dang_trieu_gon(chi_phi_bang_luong)}`;
    document.getElementById("chi_so_loi_nhuan").textContent = dinh_dang_tien_vnd(loi_nhuan_tinh_toan);
    document.getElementById("chi_so_ty_suat_loi_nhuan").textContent = `Biên lợi nhuận: ${bien_loi_nhuan_tinh}%`;
    document.getElementById("chi_so_ty_le_hoan_tat").textContent = `${ty_le_hoan_tat}%`;
    document.getElementById("ghi_chu_lich_hen").textContent = `${lich_hen_hoan_tat} / ${tong_so_lich_hen} lịch hẹn hoàn tất`;
}

function hien_thi_bieu_do_thang(state) {
    const vung_bieu_do = document.getElementById("khung_bieu_do_thang");
    if (!vung_bieu_do) return;

    const ban_do_thong_ke_thang = new Map();
    const tao_moc_thang_neu_thieu = (m) => {
        if (!m || !/^\d{4}-\d{2}$/.test(m)) return null;
        if (!ban_do_thong_ke_thang.has(m)) ban_do_thong_ke_thang.set(m, { rev: 0, cost: 0 });
        return ban_do_thong_ke_thang.get(m);
    };

    state.invoices
        .filter(i => i.trangThai === "Đã thanh toán")
        .forEach(i => {
            const moc_thong_ke = tao_moc_thang_neu_thieu(String(i.ngayLap || "").slice(0, 7));
            if (moc_thong_ke) moc_thong_ke.rev += tinh_thanh_tien_hoa_don(i);
        });

    state.purchases
        .filter(p => p.trangThai === "Đã nhập kho")
        .forEach(p => {
            const moc_thong_ke = tao_moc_thang_neu_thieu(String(p.ngayNhap || "").slice(0, 7));
            if (moc_thong_ke) moc_thong_ke.cost += tinh_tong_phieu_nhap(p);
        });

    state.payroll.forEach(bang_luong => {
        const thang_nam = `${bang_luong.Nam}-${String(bang_luong.Thang).padStart(2, "0")}`;
        const moc_thong_ke = tao_moc_thang_neu_thieu(thang_nam);
        if (moc_thong_ke) moc_thong_ke.cost += tinh_thuc_linh_luong(bang_luong);
    });

    const cac_thang_da_sap_xep = Array.from(ban_do_thong_ke_thang.keys()).sort().slice(-6);
    if (cac_thang_da_sap_xep.length === 0) {
        vung_bieu_do.innerHTML = `<p style="color:#666;margin:auto;">Chưa có dữ liệu thu chi trong kỳ đã chọn.</p>`;
        return;
    }

    let gia_tri_lon_nhat = 1;
    for (let i = 0; i < cac_thang_da_sap_xep.length; i++) {
        const du_lieu_thang = ban_do_thong_ke_thang.get(cac_thang_da_sap_xep[i]);
        const gia_tri_thang = Math.max(du_lieu_thang.rev, du_lieu_thang.cost);
        if (gia_tri_thang > gia_tri_lon_nhat) gia_tri_lon_nhat = gia_tri_thang;
    }

    vung_bieu_do.innerHTML = cac_thang_da_sap_xep
        .map(m => {
            const { rev, cost } = ban_do_thong_ke_thang.get(m);
            const chieu_cao_doanh_thu = Math.max(4, Math.round((rev / gia_tri_lon_nhat) * 155));
            const chieu_cao_chi_phi = Math.max(4, Math.round((cost / gia_tri_lon_nhat) * 155));
            const [year, month] = m.split("-");

            return `
                <div class="nhom_cot_thang">
                    <div class="nhom_cot_bieu_do">
                        <div class="muc_cot_bieu_do" title="Doanh thu: ${thoat_ky_tu_html(dinh_dang_tien_vnd(rev))}">
                            <span class="gia_tri_cot">${thoat_ky_tu_html(dinh_dang_trieu_gon(rev))}</span>
                            <div class="cot_bieu_do doanh_thu" style="height:${chieu_cao_doanh_thu}px"></div>
                        </div>
                        <div class="muc_cot_bieu_do" title="Chi phí: ${thoat_ky_tu_html(dinh_dang_tien_vnd(cost))}">
                            <span class="gia_tri_cot">${thoat_ky_tu_html(dinh_dang_trieu_gon(cost))}</span>
                            <div class="cot_bieu_do chi_phi" style="height:${chieu_cao_chi_phi}px"></div>
                        </div>
                    </div>
                    <span class="nhan_thang_bieu_do">T${month}/${year.slice(2)}</span>
                </div>
            `;
        })
        .join("");
}

function hien_thi_phan_tich_van_hanh(state) {
    const the_bao_cao = document.getElementById("phan_tich_van_hanh");
    if (!the_bao_cao) return;

    const tong_lich_hen = state.bookings.length || 1;
    const cac_dong_lich_hen = [
        { label: "Hoàn tất", count: state.bookings.filter(b => b.trangThai === "Hoàn tất").length, cls: "mau_xanh_la" },
        { label: "Đang thực hiện", count: state.bookings.filter(b => b.trangThai === "Đang thực hiện").length, cls: "" },
        { label: "Chờ xác nhận", count: state.bookings.filter(b => b.trangThai === "Chờ xác nhận").length, cls: "mau_vang_cam" },
        { label: "Đã hủy", count: state.bookings.filter(b => b.trangThai === "Đã hủy").length, cls: "mau_xam" }
    ];

    const hoa_don_da_thu_tien = state.invoices.filter(i => i.trangThai === "Đã thanh toán");
    const tong_tien_chi_tra = hoa_don_da_thu_tien.length || 1;
    const cac_phuong_thuc_thanh_toan = [
        { label: "Chuyển khoản", count: hoa_don_da_thu_tien.filter(i => i.phuongThuc === "Chuyển khoản").length, cls: "mau_xanh_duong" },
        { label: "Tiền mặt", count: hoa_don_da_thu_tien.filter(i => i.phuongThuc === "Tiền mặt").length, cls: "mau_xanh_la" },
        { label: "Thẻ / POS", count: hoa_don_da_thu_tien.filter(i => i.phuongThuc === "Thẻ / POS").length, cls: "mau_vang_cam" }
    ];

    const vat_tu_ton_thap = state.supplies.filter(s => (Number(s.tonKho) || 0) <= (Number(s.mucToiThieu) || 1)).length;
    const khieu_nai_chua_xu_ly = state.complaints.filter(c => c.trangThai !== "Đã giải quyết").length;

    the_bao_cao.innerHTML = `
        <div>
            <div class="tieu_de_phan_tich">Trạng thái lịch hẹn (${state.bookings.length})</div>
            ${cac_dong_lich_hen.map(r => {
                const ty_le_phan_tram = state.bookings.length > 0 ? Math.round((r.count / tong_lich_hen) * 100) : 0;
                return `
                    <div class="hang_tien_do">
                        <div class="thong_tin_tien_do">
                            <span>${r.label}</span>
                            <span>${r.count} (${ty_le_phan_tram}%)</span>
                        </div>
                        <div class="nen_thanh_tien_do">
                            <div class="thanh_tien_do_day ${r.cls}" style="width:${ty_le_phan_tram}%"></div>
                        </div>
                    </div>
                `;
            }).join("")}
        </div>

        <div>
            <div class="tieu_de_phan_tich">Phương thức thanh toán (${hoa_don_da_thu_tien.length} HĐ)</div>
            ${cac_phuong_thuc_thanh_toan.map(p => {
                const ty_le_phan_tram = hoa_don_da_thu_tien.length > 0 ? Math.round((p.count / tong_tien_chi_tra) * 100) : 0;
                return `
                    <div class="hang_tien_do">
                        <div class="thong_tin_tien_do">
                            <span>${p.label}</span>
                            <span>${p.count} (${ty_le_phan_tram}%)</span>
                        </div>
                        <div class="nen_thanh_tien_do">
                            <div class="thanh_tien_do_day ${p.cls}" style="width:${ty_le_phan_tram}%"></div>
                        </div>
                    </div>
                `;
            }).join("")}
        </div>

        <div class="nhom_the_van_hanh">
            <div class="the_nho_van_hanh">
                <span>Vật tư sắp hết / hết</span>
                <strong>${vat_tu_ton_thap} mặt hàng</strong>
            </div>
            <div class="the_nho_van_hanh">
                <span>Khiếu nại chưa khép</span>
                <strong>${khieu_nai_chua_xu_ly} phiếu</strong>
            </div>
        </div>
    `;
}

function hien_thi_dich_vu_noi_bat(state, tu_khoa_dang_loc) {
    const than_bang_hien_tai = document.getElementById("than_bang_dich_vu_noi_bat");
    if (!than_bang_hien_tai) return;

    const ban_do_dich_vu = new Map();
    let tong_tien_truoc_khuyen_mai = 0;

    state.invoices
        .filter(inv => inv.trangThai === "Đã thanh toán")
        .forEach(inv => {
            const he_so_giam_gia = 1 - Math.min(100, Math.max(0, Number(inv.phanTramGiam) || 0)) / 100;
            (inv.chiTiet || []).forEach(it => {
                const so_luong = Number(it.soLuong) || 1;
                const doanh_thu_ghi_nhan = Math.round(so_luong * (Number(it.donGia) || 0) * he_so_giam_gia);
                tong_tien_truoc_khuyen_mai += doanh_thu_ghi_nhan;
                const khoa_du_lieu = it.maDV || it.tenDV;
                const muc_hien_tai = ban_do_dich_vu.get(khoa_du_lieu) || { maDV: it.maDV || "-", tenDV: it.tenDV, count: 0, revenue: 0 };
                muc_hien_tai.count += so_luong;
                muc_hien_tai.revenue += doanh_thu_ghi_nhan;
                ban_do_dich_vu.set(khoa_du_lieu, muc_hien_tai);
            });
        });

    const cac_dong_du_lieu = Array.from(ban_do_dich_vu.values())
        .sort((a, b) => b.revenue - a.revenue)
        .filter(r => !tu_khoa_dang_loc || r.maDV.toLowerCase().includes(tu_khoa_dang_loc) || r.tenDV.toLowerCase().includes(tu_khoa_dang_loc));

    if (cac_dong_du_lieu.length === 0) {
        than_bang_hien_tai.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px;color:#666;">Chưa có dữ liệu doanh thu theo dịch vụ phù hợp.</td></tr>`;
        return;
    }

    than_bang_hien_tai.innerHTML = cac_dong_du_lieu
        .map((r, vi_tri) => {
            const ty_le_phan_tram = tong_tien_truoc_khuyen_mai > 0 ? ((r.revenue / tong_tien_truoc_khuyen_mai) * 100).toFixed(1) : "0.0";
            return `
                <tr>
                    <td><span class="nhan_thu_hang">#${vi_tri + 1}</span></td>
                    <td><strong>${thoat_ky_tu_html(r.maDV)}</strong></td>
                    <td><strong>${thoat_ky_tu_html(r.tenDV)}</strong></td>
                    <td>${r.count} lượt</td>
                    <td><strong class="tien_thu">${thoat_ky_tu_html(dinh_dang_tien_vnd(r.revenue))}</strong></td>
                    <td>
                        <div class="o_ty_trong">
                            <div class="nen_thanh_tien_do">
                                <div class="thanh_tien_do_day" style="width:${ty_le_phan_tram}%"></div>
                            </div>
                            <span>${ty_le_phan_tram}%</span>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}

function hien_thi_bang_dong_tien(state, tu_khoa_dang_loc) {
    const than_bang_hien_tai = document.getElementById("than_bang_dong_tien");
    if (!than_bang_hien_tai) return;

    const ban_do_ten_nhan_su = new Map(state.staff.map(nhan_su => [
        nhan_su.MaNS || nhan_su.maNV,
        nhan_su.HoTen || nhan_su.hoTen
    ]));
    const danh_sach_gop = [];

    state.invoices
        .filter(inv => inv.trangThai !== "Đã hủy")
        .forEach(inv => {
            danh_sach_gop.push({
                code: inv.maHD,
                flow: "in",
                typeLabel: "Thu dịch vụ",
                typeClass: "loai_phieu_thu",
                subject: `${inv.tenKH} (${inv.bienSo})`,
                date: inv.ngayLap,
                amount: tinh_thanh_tien_hoa_don(inv),
                status: inv.trangThai
            });
        });

    state.purchases
        .filter(p => p.trangThai !== "Đã hủy")
        .forEach(p => {
            danh_sach_gop.push({
                code: p.maHDN,
                flow: "out",
                typeLabel: "Chi nhập hàng",
                typeClass: "loai_phieu_nhap",
                subject: p.nhaCungCap,
                date: p.ngayNhap,
                amount: tinh_tong_phieu_nhap(p),
                status: p.trangThai
            });
        });

    state.payroll.forEach(bang_luong => {
        danh_sach_gop.push({
            code: bang_luong.MaLuong,
            flow: "out",
            typeLabel: "Chi lương NV",
            typeClass: "loai_phieu_luong",
            subject: `${ban_do_ten_nhan_su.get(bang_luong.MaNS) || bang_luong.MaNS} (Tháng ${bang_luong.Thang}/${bang_luong.Nam})`,
            date: `${bang_luong.Nam}-${String(bang_luong.Thang).padStart(2, "0")}-28`,
            amount: tinh_thuc_linh_luong(bang_luong),
            status: "Đã tính lương"
        });
    });

    danh_sach_gop.sort((a, b) => String(b.date).localeCompare(String(a.date)));

    const ket_qua_da_loc = danh_sach_gop.filter(row => {
        const khop_dong_tien = bo_loc_dong_tien_hien_tai === "all" || row.flow === bo_loc_dong_tien_hien_tai;
        const khop_tu_khoa =
            !tu_khoa_dang_loc ||
            row.code.toLowerCase().includes(tu_khoa_dang_loc) ||
            row.typeLabel.toLowerCase().includes(tu_khoa_dang_loc) ||
            row.subject.toLowerCase().includes(tu_khoa_dang_loc) ||
            row.status.toLowerCase().includes(tu_khoa_dang_loc);
        return khop_dong_tien && khop_tu_khoa;
    });

    danh_sach_thu_chi = ket_qua_da_loc;

    if (ket_qua_da_loc.length === 0) {
        than_bang_hien_tai.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px;color:#666;">Không có chứng từ thu chi phù hợp.</td></tr>`;
        return;
    }

    than_bang_hien_tai.innerHTML = ket_qua_da_loc
        .map(row => {
            const la_khoan_thu = row.flow === "in";
            const da_hoan_tat = ["Đã thanh toán", "Đã nhập kho", "Đã chi trả"].includes(row.status);
            const lop_trang_thai_hien_thi = da_hoan_tat ? "trang_thai_hoan_tat" : "trang_thai_cho";
            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(row.code)}</strong></td>
                    <td><span class="nhan_loai_phieu ${row.typeClass}">${thoat_ky_tu_html(row.typeLabel)}</span></td>
                    <td>${thoat_ky_tu_html(row.subject)}</td>
                    <td>${thoat_ky_tu_html(dinh_dang_ngay_vn(row.date))}</td>
                    <td>
                        <span class="${la_khoan_thu ? "tien_thu" : "tien_chi"}">
                            ${la_khoan_thu ? "+" : "-"} ${thoat_ky_tu_html(dinh_dang_tien_vnd(row.amount))}
                        </span>
                    </td>
                    <td><span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${thoat_ky_tu_html(row.status)}</span></td>
                </tr>
            `;
        })
        .join("");
}

function hien_thi_bao_cao() {
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    let tu_khoa_dang_loc = "";
    if (o_tim_kiem) tu_khoa_dang_loc = o_tim_kiem.value.trim().toLowerCase();
    const state = tai_du_lieu_bao_cao();

    hien_thi_chi_so_bao_cao(state);
    hien_thi_bieu_do_thang(state);
    hien_thi_phan_tich_van_hanh(state);
    hien_thi_dich_vu_noi_bat(state, tu_khoa_dang_loc);
    hien_thi_bang_dong_tien(state, tu_khoa_dang_loc);
}

function xuat_csv_dong_tien() {
    const tieu_de_cac_cot = ["Mã chứng từ", "Phân loại", "Đối tượng", "Ngày ghi nhận", "Dòng tiền", "Số tiền (VND)", "Trạng thái"];
    function thoat_ky_tu_csv(gia_tri) {
        let gia_tri_hien_thi = "";
        if (gia_tri !== null && gia_tri !== undefined) gia_tri_hien_thi = gia_tri;
        return `"${String(gia_tri_hien_thi).replace(/"/g, '""')}"`;
    }

    const cac_dong_csv = [tieu_de_cac_cot.map(thoat_ky_tu_csv).join(",")];
    for (let i = 0; i < danh_sach_thu_chi.length; i++) {
        const dong = danh_sach_thu_chi[i];
        const cac_cot = [
            dong.code,
            dong.typeLabel,
            dong.subject,
            dinh_dang_ngay_vn(dong.date),
            dong.flow === "in" ? "Thu" : "Chi",
            dong.amount,
            dong.status
        ];
        cac_dong_csv.push(cac_cot.map(thoat_ky_tu_csv).join(","));
    }

    const tep_xuat_du_lieu = new Blob(["\uFEFF" + cac_dong_csv.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const duong_dan_tep_tai = URL.createObjectURL(tep_xuat_du_lieu);
    const lien_ket_tai_tep = document.createElement("a");
    lien_ket_tai_tep.href = duong_dan_tep_tai;
    lien_ket_tai_tep.download = `bao-cao-thu-chi-autogara-${THANG_HIEN_TAI}.csv`;
    document.body.appendChild(lien_ket_tai_tep);
    lien_ket_tai_tep.click();
    lien_ket_tai_tep.remove();
    URL.revokeObjectURL(duong_dan_tep_tai);
}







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

    const trang_hien_tai = window.location.pathname.split("/").pop() || "BaoCaoThongKe.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(lien_ket_tai_tep => {
        lien_ket_tai_tep.classList.toggle("dang_chon", lien_ket_tai_tep.dataset.page === trang_hien_tai);
    });

    const nut_mo_thanh_ben = document.getElementById("nut_mo_thanh_ben");
    const nut_dong_thanh_ben = document.getElementById("nut_dong_thanh_ben");
    const nut_dang_xuat = document.getElementById("nut_dang_xuat");
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const vung_ten_quan_tri = document.getElementById("ten_hien_thi_qt");

    if (o_tim_kiem) {
        o_tim_kiem.placeholder = "Tìm dịch vụ, mã chứng từ, khách hàng, nhà phân phối...";
        o_tim_kiem.addEventListener("input", hien_thi_bao_cao);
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
    hien_thi_bao_cao();

    const o_ky_bao_cao = document.getElementById("chon_ky_bao_cao");
    if (o_ky_bao_cao) o_ky_bao_cao.addEventListener("change", hien_thi_bao_cao);
    const nut_in = document.getElementById("nut_in_bao_cao");
    if (nut_in) {
        nut_in.addEventListener("click", function () {
            var ten_ky_bao_cao = "đang chọn";
            if (o_ky_bao_cao && o_ky_bao_cao.selectedIndex >= 0) {
                ten_ky_bao_cao = o_ky_bao_cao.options[o_ky_bao_cao.selectedIndex].text;
            }

            alert(
                "Thông báo: Báo cáo " + ten_ky_bao_cao +
                " đã được in thành công (mô phỏng). Không gửi lệnh đến máy in."
            );
        });
    }
    const nut_xuat = document.getElementById("nut_xuat_csv");
    if (nut_xuat) nut_xuat.addEventListener("click", xuat_csv_dong_tien);

    document.querySelectorAll("#nhom_loc_dong_tien .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#nhom_loc_dong_tien .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            bo_loc_dong_tien_hien_tai = btn.dataset.flow || "all";
            hien_thi_bao_cao();
        });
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