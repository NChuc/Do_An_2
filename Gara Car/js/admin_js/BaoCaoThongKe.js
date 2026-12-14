// =========================================
// CONSTANTS & SAMPLE DATA
// =========================================
const STORAGE_KEYS = {
    invoices: "autogara_hoadondichvu",
    purchases: "autogara_hoadonnhap",
    payroll: "autogara_bangluong",
    staff: "autogara_nhanvien",
    bookings: "autogara_lichhen",
    supplies: "autogara_vattu",
    complaints: "autogara_khieunai"
};

const CURRENT_MONTH = new Date().toISOString().slice(0, 7);

const FALLBACK_DATA = {
    invoices: [
        {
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
    purchases: [
        {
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
        { maBL: "BL001", thang: CURRENT_MONTH, maNV: "NV01", ngayCong: 26, luongCoBan: 18000000, phuCap: 2000000, thuong: 1500000, khauTru: 0, trangThai: "Đã chi trả" },
        { maBL: "BL004", thang: CURRENT_MONTH, maNV: "NV04", ngayCong: 24.5, luongCoBan: 9500000, phuCap: 800000, thuong: 600000, khauTru: 0, trangThai: "Đã chi trả" }
    ],
    staff: [
        { maNV: "NV01", hoTen: "Nguyễn Thành Đạt" },
        { maNV: "NV02", hoTen: "Trần Văn Kiên" },
        { maNV: "NV03", hoTen: "Lê Minh Quân" },
        { maNV: "NV04", hoTen: "Phạm Ngọc Mai" }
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

let currentCashflowFilter = "all";
let DS_ThuChi = [];

// =========================================
// AUTH, HELPERS & AGGREGATION
// =========================================
function kiem_tra_dang_nhap_qt() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

function thoat_ky_tu_html(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function dinh_dang_tien_vnd(amount) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND"
    }).format(Math.round(Number(amount) || 0));
}

function dinh_dang_trieu_gon(amount) {
    const val = Number(amount) || 0;
    if (val === 0) return "0";
    if (val >= 1000000) {
        return `${(val / 1000000).toFixed(1).replace(/\.0$/, "")}tr`;
    }
    return `${Math.round(val / 1000)}k`;
}

function dinh_dang_ngay_vn(isoDate) {
    if (!isoDate || !isoDate.includes("-")) return isoDate || "-";
    const parts = isoDate.split("-");
    if (parts.length === 2) return `${parts[1]}/${parts[0]}`;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function doc_mang_luu_tru(key, fallback) {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : fallback;
    } catch {
        return fallback;
    }
}

function tinh_thanh_tien_hoa_don(inv) {
    const items = Array.isArray(inv.chiTiet) ? inv.chiTiet : [];
    const sub = items.reduce((s, it) => s + (Number(it.soLuong) || 0) * (Number(it.donGia) || 0), 0);
    const discount = Math.min(100, Math.max(0, Number(inv.phanTramGiam) || 0));
    return Math.max(0, sub - Math.round((sub * discount) / 100));
}

function tinh_tong_phieu_nhap(purchase) {
    const items = Array.isArray(purchase.chiTiet) ? purchase.chiTiet : [];
    return items.reduce((s, it) => s + (Number(it.soLuong) || 0) * (Number(it.donGiaNhap) || 0), 0);
}

function tinh_thuc_linh_luong(bl) {
    const base = Number(bl.luongCoBan) || 0;
    const days = Math.max(0, Number(bl.ngayCong) || 0);
    const workSalary = Math.round((base * days) / 26);
    return Math.max(0, workSalary + (Number(bl.phuCap) || 0) + (Number(bl.thuong) || 0) - (Number(bl.khauTru) || 0));
}

function khop_ky_thong_ke(dateOrMonthStr, period) {
    if (!period || period === "all") return true;
    const monthStr = String(dateOrMonthStr || "").slice(0, 7);
    if (!monthStr) return false;
    if (period === "current-month") return monthStr === CURRENT_MONTH;
    if (period === "q4-2026") return monthStr >= "2026-10" && monthStr <= "2026-12";
    if (period === "year-2026") return monthStr.startsWith("2026-");
    return true;
}

function tai_du_lieu_bao_cao() {
    const period = document.getElementById("chon_ky_bao_cao")?.value || "all";
    const invoices = doc_mang_luu_tru(STORAGE_KEYS.invoices, FALLBACK_DATA.invoices).filter(i => khop_ky_thong_ke(i.ngayLap, period));
    const purchases = doc_mang_luu_tru(STORAGE_KEYS.purchases, FALLBACK_DATA.purchases).filter(p => khop_ky_thong_ke(p.ngayNhap, period));
    const payroll = doc_mang_luu_tru(STORAGE_KEYS.payroll, FALLBACK_DATA.payroll).filter(b => khop_ky_thong_ke(b.thang, period));
    const staff = doc_mang_luu_tru(STORAGE_KEYS.staff, FALLBACK_DATA.staff);
    const bookings = doc_mang_luu_tru(STORAGE_KEYS.bookings, FALLBACK_DATA.bookings).filter(b => khop_ky_thong_ke(b.ngayHen, period));
    const supplies = doc_mang_luu_tru(STORAGE_KEYS.supplies, FALLBACK_DATA.supplies);
    const complaints = doc_mang_luu_tru(STORAGE_KEYS.complaints, FALLBACK_DATA.complaints);

    return { invoices, purchases, payroll, staff, bookings, supplies, complaints };
}

// =========================================
// RENDER & EXPORT
// =========================================
function hien_thi_chi_so_bao_cao(state) {
    const paidInvoices = state.invoices.filter(i => i.trangThai === "Đã thanh toán");
    const revenue = paidInvoices.reduce((s, i) => s + tinh_thanh_tien_hoa_don(i), 0);

    const completedPurchases = state.purchases.filter(p => p.trangThai === "Đã nhập kho");
    const purchaseCost = completedPurchases.reduce((s, p) => s + tinh_tong_phieu_nhap(p), 0);

    const paidPayroll = state.payroll.filter(b => b.trangThai === "Đã chi trả");
    const payrollCost = paidPayroll.reduce((s, b) => s + tinh_thuc_linh_luong(b), 0);

    const totalCost = purchaseCost + payrollCost;
    const profit = revenue - totalCost;
    const margin = revenue > 0 ? ((profit / revenue) * 100).toFixed(1) : "0";

    const totalBookings = state.bookings.length;
    const doneBookings = state.bookings.filter(b => b.trangThai === "Hoàn tất").length;
    const completionRate = totalBookings > 0 ? Math.round((doneBookings / totalBookings) * 100) : 0;

    document.getElementById("chi_so_doanh_thu").textContent = dinh_dang_tien_vnd(revenue);
    document.getElementById("ghi_chu_doanh_thu").textContent = `${paidInvoices.length} hóa đơn đã thanh toán`;
    document.getElementById("chi_so_tong_chi_phi").textContent = dinh_dang_tien_vnd(totalCost);
    document.getElementById("ghi_chu_chi_phi").textContent = `Nhập: ${dinh_dang_trieu_gon(purchaseCost)} • Lương: ${dinh_dang_trieu_gon(payrollCost)}`;
    document.getElementById("chi_so_loi_nhuan").textContent = dinh_dang_tien_vnd(profit);
    document.getElementById("chi_so_ty_suat_loi_nhuan").textContent = `Biên lợi nhuận: ${margin}%`;
    document.getElementById("chi_so_ty_le_hoan_tat").textContent = `${completionRate}%`;
    document.getElementById("ghi_chu_lich_hen").textContent = `${doneBookings} / ${totalBookings} lịch hẹn hoàn tất`;
}

function hien_thi_bieu_do_thang(state) {
    const container = document.getElementById("khung_bieu_do_thang");
    if (!container) return;

    const monthMap = new Map();
    const ensureMonth = (m) => {
        if (!m || !/^\d{4}-\d{2}$/.test(m)) return null;
        if (!monthMap.has(m)) monthMap.set(m, { rev: 0, cost: 0 });
        return monthMap.get(m);
    };

    state.invoices
        .filter(i => i.trangThai === "Đã thanh toán")
        .forEach(i => {
            const bucket = ensureMonth(String(i.ngayLap || "").slice(0, 7));
            if (bucket) bucket.rev += tinh_thanh_tien_hoa_don(i);
        });

    state.purchases
        .filter(p => p.trangThai === "Đã nhập kho")
        .forEach(p => {
            const bucket = ensureMonth(String(p.ngayNhap || "").slice(0, 7));
            if (bucket) bucket.cost += tinh_tong_phieu_nhap(p);
        });

    state.payroll
        .filter(b => b.trangThai === "Đã chi trả")
        .forEach(b => {
            const bucket = ensureMonth(String(b.thang || "").slice(0, 7));
            if (bucket) bucket.cost += tinh_thuc_linh_luong(b);
        });

    const sortedMonths = Array.from(monthMap.keys()).sort().slice(-6);
    if (sortedMonths.length === 0) {
        container.innerHTML = `<p style="color:#666;margin:auto;">Chưa có dữ liệu thu chi trong kỳ đã chọn.</p>`;
        return;
    }

    const maxVal = Math.max(
        1,
        ...sortedMonths.map(m => Math.max(monthMap.get(m).rev, monthMap.get(m).cost))
    );

    container.innerHTML = sortedMonths
        .map(m => {
            const { rev, cost } = monthMap.get(m);
            const revHeight = Math.max(4, Math.round((rev / maxVal) * 155));
            const costHeight = Math.max(4, Math.round((cost / maxVal) * 155));
            const [year, month] = m.split("-");

            return `
                <div class="nhom_cot_thang">
                    <div class="nhom_cot_bieu_do">
                        <div class="muc_cot_bieu_do" title="Doanh thu: ${thoat_ky_tu_html(dinh_dang_tien_vnd(rev))}">
                            <span class="gia_tri_cot">${thoat_ky_tu_html(dinh_dang_trieu_gon(rev))}</span>
                            <div class="cot_bieu_do doanh_thu" style="height:${revHeight}px"></div>
                        </div>
                        <div class="muc_cot_bieu_do" title="Chi phí: ${thoat_ky_tu_html(dinh_dang_tien_vnd(cost))}">
                            <span class="gia_tri_cot">${thoat_ky_tu_html(dinh_dang_trieu_gon(cost))}</span>
                            <div class="cot_bieu_do chi_phi" style="height:${costHeight}px"></div>
                        </div>
                    </div>
                    <span class="nhan_thang_bieu_do">T${month}/${year.slice(2)}</span>
                </div>
            `;
        })
        .join("");
}

function hien_thi_phan_tich_van_hanh(state) {
    const wrap = document.getElementById("phan_tich_van_hanh");
    if (!wrap) return;

    const totalB = state.bookings.length || 1;
    const bookingRows = [
        { label: "Hoàn tất", count: state.bookings.filter(b => b.trangThai === "Hoàn tất").length, cls: "mau_xanh_la" },
        { label: "Đang thực hiện", count: state.bookings.filter(b => b.trangThai === "Đang thực hiện").length, cls: "" },
        { label: "Chờ xác nhận", count: state.bookings.filter(b => b.trangThai === "Chờ xác nhận").length, cls: "mau_vang_cam" },
        { label: "Đã hủy", count: state.bookings.filter(b => b.trangThai === "Đã hủy").length, cls: "mau_xam" }
    ];

    const paidInvoices = state.invoices.filter(i => i.trangThai === "Đã thanh toán");
    const totalPay = paidInvoices.length || 1;
    const payMethods = [
        { label: "Chuyển khoản", count: paidInvoices.filter(i => i.phuongThuc === "Chuyển khoản").length, cls: "mau_xanh_duong" },
        { label: "Tiền mặt", count: paidInvoices.filter(i => i.phuongThuc === "Tiền mặt").length, cls: "mau_xanh_la" },
        { label: "Thẻ / POS", count: paidInvoices.filter(i => i.phuongThuc === "Thẻ / POS").length, cls: "mau_vang_cam" }
    ];

    const lowStock = state.supplies.filter(s => (Number(s.tonKho) || 0) <= (Number(s.mucToiThieu) || 1)).length;
    const openComplaints = state.complaints.filter(c => c.trangThai !== "Đã giải quyết").length;

    wrap.innerHTML = `
        <div>
            <div class="tieu_de_phan_tich">Trạng thái lịch hẹn (${state.bookings.length})</div>
            ${bookingRows.map(r => {
                const pct = state.bookings.length > 0 ? Math.round((r.count / totalB) * 100) : 0;
                return `
                    <div class="hang_tien_do">
                        <div class="thong_tin_tien_do">
                            <span>${r.label}</span>
                            <span>${r.count} (${pct}%)</span>
                        </div>
                        <div class="nen_thanh_tien_do">
                            <div class="thanh_tien_do_day ${r.cls}" style="width:${pct}%"></div>
                        </div>
                    </div>
                `;
            }).join("")}
        </div>

        <div>
            <div class="tieu_de_phan_tich">Phương thức thanh toán (${paidInvoices.length} HĐ)</div>
            ${payMethods.map(p => {
                const pct = paidInvoices.length > 0 ? Math.round((p.count / totalPay) * 100) : 0;
                return `
                    <div class="hang_tien_do">
                        <div class="thong_tin_tien_do">
                            <span>${p.label}</span>
                            <span>${p.count} (${pct}%)</span>
                        </div>
                        <div class="nen_thanh_tien_do">
                            <div class="thanh_tien_do_day ${p.cls}" style="width:${pct}%"></div>
                        </div>
                    </div>
                `;
            }).join("")}
        </div>

        <div class="nhom_the_van_hanh">
            <div class="the_nho_van_hanh">
                <span>Vật tư sắp hết / hết</span>
                <strong>${lowStock} mặt hàng</strong>
            </div>
            <div class="the_nho_van_hanh">
                <span>Khiếu nại chưa khép</span>
                <strong>${openComplaints} phiếu</strong>
            </div>
        </div>
    `;
}

function hien_thi_dich_vu_noi_bat(state, keyword) {
    const tbody = document.getElementById("than_bang_dich_vu_noi_bat");
    if (!tbody) return;

    const serviceMap = new Map();
    let totalGross = 0;

    state.invoices
        .filter(inv => inv.trangThai === "Đã thanh toán")
        .forEach(inv => {
            const discountFactor = 1 - Math.min(100, Math.max(0, Number(inv.phanTramGiam) || 0)) / 100;
            (inv.chiTiet || []).forEach(it => {
                const qty = Number(it.soLuong) || 1;
                const revenue = Math.round(qty * (Number(it.donGia) || 0) * discountFactor);
                totalGross += revenue;
                const key = it.maDV || it.tenDV;
                const current = serviceMap.get(key) || { maDV: it.maDV || "-", tenDV: it.tenDV, count: 0, revenue: 0 };
                current.count += qty;
                current.revenue += revenue;
                serviceMap.set(key, current);
            });
        });

    const rows = Array.from(serviceMap.values())
        .sort((a, b) => b.revenue - a.revenue)
        .filter(r => !keyword || r.maDV.toLowerCase().includes(keyword) || r.tenDV.toLowerCase().includes(keyword));

    if (rows.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px;color:#666;">Chưa có dữ liệu doanh thu theo dịch vụ phù hợp.</td></tr>`;
        return;
    }

    tbody.innerHTML = rows
        .map((r, idx) => {
            const pct = totalGross > 0 ? ((r.revenue / totalGross) * 100).toFixed(1) : "0.0";
            return `
                <tr>
                    <td><span class="nhan_thu_hang">#${idx + 1}</span></td>
                    <td><strong>${thoat_ky_tu_html(r.maDV)}</strong></td>
                    <td><strong>${thoat_ky_tu_html(r.tenDV)}</strong></td>
                    <td>${r.count} lượt</td>
                    <td><strong class="tien_thu">${thoat_ky_tu_html(dinh_dang_tien_vnd(r.revenue))}</strong></td>
                    <td>
                        <div class="o_ty_trong">
                            <div class="nen_thanh_tien_do">
                                <div class="thanh_tien_do_day" style="width:${pct}%"></div>
                            </div>
                            <span>${pct}%</span>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}

function hien_thi_bang_dong_tien(state, keyword) {
    const tbody = document.getElementById("than_bang_dong_tien");
    if (!tbody) return;

    const staffNameMap = new Map(state.staff.map(nv => [nv.maNV, nv.hoTen]));
    const combined = [];

    state.invoices
        .filter(inv => inv.trangThai !== "Đã hủy")
        .forEach(inv => {
            combined.push({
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
            combined.push({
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

    state.payroll.forEach(b => {
        combined.push({
            code: b.maBL,
            flow: "out",
            typeLabel: "Chi lương NV",
            typeClass: "loai_phieu_luong",
            subject: `${staffNameMap.get(b.maNV) || b.maNV} (Tháng ${dinh_dang_ngay_vn(b.thang)})`,
            date: `${b.thang}-28`,
            amount: tinh_thuc_linh_luong(b),
            status: b.trangThai
        });
    });

    combined.sort((a, b) => String(b.date).localeCompare(String(a.date)));

    const filtered = combined.filter(row => {
        const matchFlow = currentCashflowFilter === "all" || row.flow === currentCashflowFilter;
        const matchKeyword =
            !keyword ||
            row.code.toLowerCase().includes(keyword) ||
            row.typeLabel.toLowerCase().includes(keyword) ||
            row.subject.toLowerCase().includes(keyword) ||
            row.status.toLowerCase().includes(keyword);
        return matchFlow && matchKeyword;
    });

    DS_ThuChi = filtered;

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px;color:#666;">Không có chứng từ thu chi phù hợp.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered
        .map(row => {
            const isPositive = row.flow === "in";
            const isDone = ["Đã thanh toán", "Đã nhập kho", "Đã chi trả"].includes(row.status);
            const statusClass = isDone ? "trang_thai_hoan_tat" : "trang_thai_cho";
            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(row.code)}</strong></td>
                    <td><span class="nhan_loai_phieu ${row.typeClass}">${thoat_ky_tu_html(row.typeLabel)}</span></td>
                    <td>${thoat_ky_tu_html(row.subject)}</td>
                    <td>${thoat_ky_tu_html(dinh_dang_ngay_vn(row.date))}</td>
                    <td>
                        <span class="${isPositive ? "tien_thu" : "tien_chi"}">
                            ${isPositive ? "+" : "-"} ${thoat_ky_tu_html(dinh_dang_tien_vnd(row.amount))}
                        </span>
                    </td>
                    <td><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(row.status)}</span></td>
                </tr>
            `;
        })
        .join("");
}

function hien_thi_bao_cao() {
    const keyword = (document.getElementById("o_tim_kiem_tong_quan")?.value || "").trim().toLowerCase();
    const state = tai_du_lieu_bao_cao();

    hien_thi_chi_so_bao_cao(state);
    hien_thi_bieu_do_thang(state);
    hien_thi_phan_tich_van_hanh(state);
    hien_thi_dich_vu_noi_bat(state, keyword);
    hien_thi_bang_dong_tien(state, keyword);
}

function xuat_csv_dong_tien() {
    const headers = ["Mã chứng từ", "Phân loại", "Đối tượng", "Ngày ghi nhận", "Dòng tiền", "Số tiền (VND)", "Trạng thái"];
    const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;

    const lines = [
        headers.map(escapeCsv).join(","),
        ...DS_ThuChi.map(r => [
            r.code,
            r.typeLabel,
            r.subject,
            dinh_dang_ngay_vn(r.date),
            r.flow === "in" ? "Thu" : "Chi",
            r.amount,
            r.status
        ].map(escapeCsv).join(","))
    ];

    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bao-cao-thu-chi-autogara-${CURRENT_MONTH}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

/* =========================================
   HEADER QUẢN TRỊ & KHỞI TẠO
========================================= */
// =========================================
// ADMIN LAYOUT (SIDEBAR & TOPBAR)
// =========================================
function khoi_tao_dau_trang_qt() {
    const placeholder = document.getElementById("vung_dau_trang");
    const adminMain = document.getElementById("khung_chinh_qt");
    const sidebar = document.getElementById("thanh_ben_qt");
    const topbar = placeholder?.querySelector(".thanh_tren_qt");

    if (placeholder && adminMain && topbar) {
        adminMain.insertBefore(topbar, adminMain.firstChild);
        placeholder.replaceWith(sidebar);
    }

    const currentPage = window.location.pathname.split("/").pop() || "BaoCaoThongKe.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(link => {
        link.classList.toggle("dang_chon", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("nut_mo_thanh_ben");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const searchInput = document.getElementById("o_tim_kiem_tong_quan");
    const adminNameDisplay = document.getElementById("ten_hien_thi_qt");

    if (searchInput) {
        searchInput.placeholder = "Tìm dịch vụ, mã chứng từ, khách hàng, nhà phân phối...";
        searchInput.addEventListener("input", hien_thi_bao_cao);
    }

    const savedAdmin = localStorage.getItem("adminUsername");
    if (adminNameDisplay && savedAdmin) {
        adminNameDisplay.textContent = savedAdmin;
    }

    openSidebarBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        document.getElementById("thanh_ben_qt")?.classList.add("dang_mo");
    });

    closeSidebarBtn?.addEventListener("click", () => {
        document.getElementById("thanh_ben_qt")?.classList.remove("dang_mo");
    });

    logoutBtn?.addEventListener("click", () => {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("adminUsername");
        window.location.href = "DangNhap.html";
    });
}

function tai_dau_trang_qt() {
    const placeholder = document.getElementById("vung_dau_trang");
    if (!placeholder) {
        khoi_tao_dau_trang_qt();
        return Promise.resolve();
    }

    return fetch("../includes/header_adm.html")
        .then(res => {
            if (!res.ok) throw new Error("Không thể tải ../includes/header_adm.html");
            return res.text();
        })
        .then(html => {
            placeholder.innerHTML = html;
            khoi_tao_dau_trang_qt();
        })
        .catch(err => {
            console.error("Lỗi tải header quản trị:", err);
            khoi_tao_dau_trang_qt();
        });
}

// =========================================
// INITIALIZATION
// =========================================
document.addEventListener("DOMContentLoaded", () => {
    kiem_tra_dang_nhap_qt();
    hien_thi_bao_cao();
    tai_dau_trang_qt();

    document.getElementById("chon_ky_bao_cao")?.addEventListener("change", hien_thi_bao_cao);
    document.getElementById("nut_in_bao_cao")?.addEventListener("click", () => window.print());
    document.getElementById("nut_xuat_csv")?.addEventListener("click", xuat_csv_dong_tien);

    document.querySelectorAll("#nhom_loc_dong_tien .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#nhom_loc_dong_tien .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentCashflowFilter = btn.dataset.flow || "all";
            hien_thi_bao_cao();
        });
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("thanh_ben_qt");
        const openBtn = document.getElementById("nut_mo_thanh_ben");
        if (sidebar?.classList.contains("dang_mo") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("dang_mo");
        }
    });
});
