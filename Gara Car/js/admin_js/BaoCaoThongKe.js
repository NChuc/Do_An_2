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

function checkAdminAuth() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatPriceVND(amount) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND"
    }).format(Math.round(Number(amount) || 0));
}

function formatCompactMillions(amount) {
    const val = Number(amount) || 0;
    if (val === 0) return "0";
    if (val >= 1000000) {
        return `${(val / 1000000).toFixed(1).replace(/\.0$/, "")}tr`;
    }
    return `${Math.round(val / 1000)}k`;
}

function formatDateVN(isoDate) {
    if (!isoDate || !isoDate.includes("-")) return isoDate || "-";
    const parts = isoDate.split("-");
    if (parts.length === 2) return `${parts[1]}/${parts[0]}`;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function readStorageArray(key, fallback) {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : fallback;
    } catch {
        return fallback;
    }
}

function computeInvoiceNetTotal(inv) {
    const items = Array.isArray(inv.chiTiet) ? inv.chiTiet : [];
    const sub = items.reduce((s, it) => s + (Number(it.soLuong) || 0) * (Number(it.donGia) || 0), 0);
    const discount = Math.min(100, Math.max(0, Number(inv.phanTramGiam) || 0));
    return Math.max(0, sub - Math.round((sub * discount) / 100));
}

function computePurchaseTotal(purchase) {
    const items = Array.isArray(purchase.chiTiet) ? purchase.chiTiet : [];
    return items.reduce((s, it) => s + (Number(it.soLuong) || 0) * (Number(it.donGiaNhap) || 0), 0);
}

function computePayrollNet(bl) {
    const base = Number(bl.luongCoBan) || 0;
    const days = Math.max(0, Number(bl.ngayCong) || 0);
    const workSalary = Math.round((base * days) / 26);
    return Math.max(0, workSalary + (Number(bl.phuCap) || 0) + (Number(bl.thuong) || 0) - (Number(bl.khauTru) || 0));
}

function matchesPeriod(dateOrMonthStr, period) {
    if (!period || period === "all") return true;
    const monthStr = String(dateOrMonthStr || "").slice(0, 7);
    if (!monthStr) return false;
    if (period === "current-month") return monthStr === CURRENT_MONTH;
    if (period === "q4-2026") return monthStr >= "2026-10" && monthStr <= "2026-12";
    if (period === "year-2026") return monthStr.startsWith("2026-");
    return true;
}

function loadReportState() {
    const period = document.getElementById("reportPeriodSelect")?.value || "all";
    const invoices = readStorageArray(STORAGE_KEYS.invoices, FALLBACK_DATA.invoices).filter(i => matchesPeriod(i.ngayLap, period));
    const purchases = readStorageArray(STORAGE_KEYS.purchases, FALLBACK_DATA.purchases).filter(p => matchesPeriod(p.ngayNhap, period));
    const payroll = readStorageArray(STORAGE_KEYS.payroll, FALLBACK_DATA.payroll).filter(b => matchesPeriod(b.thang, period));
    const staff = readStorageArray(STORAGE_KEYS.staff, FALLBACK_DATA.staff);
    const bookings = readStorageArray(STORAGE_KEYS.bookings, FALLBACK_DATA.bookings).filter(b => matchesPeriod(b.ngayHen, period));
    const supplies = readStorageArray(STORAGE_KEYS.supplies, FALLBACK_DATA.supplies);
    const complaints = readStorageArray(STORAGE_KEYS.complaints, FALLBACK_DATA.complaints);

    return { invoices, purchases, payroll, staff, bookings, supplies, complaints };
}

function renderKpis(state) {
    const paidInvoices = state.invoices.filter(i => i.trangThai === "Đã thanh toán");
    const revenue = paidInvoices.reduce((s, i) => s + computeInvoiceNetTotal(i), 0);

    const completedPurchases = state.purchases.filter(p => p.trangThai === "Đã nhập kho");
    const purchaseCost = completedPurchases.reduce((s, p) => s + computePurchaseTotal(p), 0);

    const paidPayroll = state.payroll.filter(b => b.trangThai === "Đã chi trả");
    const payrollCost = paidPayroll.reduce((s, b) => s + computePayrollNet(b), 0);

    const totalCost = purchaseCost + payrollCost;
    const profit = revenue - totalCost;
    const margin = revenue > 0 ? ((profit / revenue) * 100).toFixed(1) : "0";

    const totalBookings = state.bookings.length;
    const doneBookings = state.bookings.filter(b => b.trangThai === "Hoàn tất").length;
    const completionRate = totalBookings > 0 ? Math.round((doneBookings / totalBookings) * 100) : 0;

    document.getElementById("kpiRevenue").textContent = formatPriceVND(revenue);
    document.getElementById("kpiRevenueNote").textContent = `${paidInvoices.length} hóa đơn đã thanh toán`;
    document.getElementById("kpiTotalCost").textContent = formatPriceVND(totalCost);
    document.getElementById("kpiCostNote").textContent = `Nhập: ${formatCompactMillions(purchaseCost)} • Lương: ${formatCompactMillions(payrollCost)}`;
    document.getElementById("kpiProfit").textContent = formatPriceVND(profit);
    document.getElementById("kpiProfitMargin").textContent = `Biên lợi nhuận: ${margin}%`;
    document.getElementById("kpiCompletionRate").textContent = `${completionRate}%`;
    document.getElementById("kpiBookingNote").textContent = `${doneBookings} / ${totalBookings} lịch hẹn hoàn tất`;
}

function renderMonthlyChart(state) {
    const container = document.getElementById("monthlyChartContainer");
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
            if (bucket) bucket.rev += computeInvoiceNetTotal(i);
        });

    state.purchases
        .filter(p => p.trangThai === "Đã nhập kho")
        .forEach(p => {
            const bucket = ensureMonth(String(p.ngayNhap || "").slice(0, 7));
            if (bucket) bucket.cost += computePurchaseTotal(p);
        });

    state.payroll
        .filter(b => b.trangThai === "Đã chi trả")
        .forEach(b => {
            const bucket = ensureMonth(String(b.thang || "").slice(0, 7));
            if (bucket) bucket.cost += computePayrollNet(b);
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
                <div class="chart-col-group">
                    <div class="chart-bars">
                        <div class="chart-bar-item" title="Doanh thu: ${escapeHtml(formatPriceVND(rev))}">
                            <span class="chart-bar-val">${escapeHtml(formatCompactMillions(rev))}</span>
                            <div class="chart-bar rev" style="height:${revHeight}px"></div>
                        </div>
                        <div class="chart-bar-item" title="Chi phí: ${escapeHtml(formatPriceVND(cost))}">
                            <span class="chart-bar-val">${escapeHtml(formatCompactMillions(cost))}</span>
                            <div class="chart-bar cost" style="height:${costHeight}px"></div>
                        </div>
                    </div>
                    <span class="chart-month-label">T${month}/${year.slice(2)}</span>
                </div>
            `;
        })
        .join("");
}

function renderOperationsBreakdown(state) {
    const wrap = document.getElementById("operationsBreakdown");
    if (!wrap) return;

    const totalB = state.bookings.length || 1;
    const bookingRows = [
        { label: "Hoàn tất", count: state.bookings.filter(b => b.trangThai === "Hoàn tất").length, cls: "green" },
        { label: "Đang thực hiện", count: state.bookings.filter(b => b.trangThai === "Đang thực hiện").length, cls: "" },
        { label: "Chờ xác nhận", count: state.bookings.filter(b => b.trangThai === "Chờ xác nhận").length, cls: "amber" },
        { label: "Đã hủy", count: state.bookings.filter(b => b.trangThai === "Đã hủy").length, cls: "gray" }
    ];

    const paidInvoices = state.invoices.filter(i => i.trangThai === "Đã thanh toán");
    const totalPay = paidInvoices.length || 1;
    const payMethods = [
        { label: "Chuyển khoản", count: paidInvoices.filter(i => i.phuongThuc === "Chuyển khoản").length, cls: "blue" },
        { label: "Tiền mặt", count: paidInvoices.filter(i => i.phuongThuc === "Tiền mặt").length, cls: "green" },
        { label: "Thẻ / POS", count: paidInvoices.filter(i => i.phuongThuc === "Thẻ / POS").length, cls: "amber" }
    ];

    const lowStock = state.supplies.filter(s => (Number(s.tonKho) || 0) <= (Number(s.mucToiThieu) || 1)).length;
    const openComplaints = state.complaints.filter(c => c.trangThai !== "Đã giải quyết").length;

    wrap.innerHTML = `
        <div>
            <div class="breakdown-section-title">Trạng thái lịch hẹn (${state.bookings.length})</div>
            ${bookingRows.map(r => {
                const pct = state.bookings.length > 0 ? Math.round((r.count / totalB) * 100) : 0;
                return `
                    <div class="progress-row">
                        <div class="progress-meta">
                            <span>${r.label}</span>
                            <span>${r.count} (${pct}%)</span>
                        </div>
                        <div class="progress-track">
                            <div class="progress-fill ${r.cls}" style="width:${pct}%"></div>
                        </div>
                    </div>
                `;
            }).join("")}
        </div>

        <div>
            <div class="breakdown-section-title">Phương thức thanh toán (${paidInvoices.length} HĐ)</div>
            ${payMethods.map(p => {
                const pct = paidInvoices.length > 0 ? Math.round((p.count / totalPay) * 100) : 0;
                return `
                    <div class="progress-row">
                        <div class="progress-meta">
                            <span>${p.label}</span>
                            <span>${p.count} (${pct}%)</span>
                        </div>
                        <div class="progress-track">
                            <div class="progress-fill ${p.cls}" style="width:${pct}%"></div>
                        </div>
                    </div>
                `;
            }).join("")}
        </div>

        <div class="ops-mini-cards">
            <div class="ops-mini-card">
                <span>Vật tư sắp hết / hết</span>
                <strong>${lowStock} mặt hàng</strong>
            </div>
            <div class="ops-mini-card">
                <span>Khiếu nại chưa khép</span>
                <strong>${openComplaints} phiếu</strong>
            </div>
        </div>
    `;
}

function renderTopServices(state, keyword) {
    const tbody = document.getElementById("topServicesBody");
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
                    <td><span class="rank-pill">#${idx + 1}</span></td>
                    <td><strong>${escapeHtml(r.maDV)}</strong></td>
                    <td><strong>${escapeHtml(r.tenDV)}</strong></td>
                    <td>${r.count} lượt</td>
                    <td><strong class="amount-in">${escapeHtml(formatPriceVND(r.revenue))}</strong></td>
                    <td>
                        <div class="share-cell">
                            <div class="progress-track">
                                <div class="progress-fill" style="width:${pct}%"></div>
                            </div>
                            <span>${pct}%</span>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}

function renderCashflowTable(state, keyword) {
    const tbody = document.getElementById("cashflowTableBody");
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
                typeClass: "type-in",
                subject: `${inv.tenKH} (${inv.bienSo})`,
                date: inv.ngayLap,
                amount: computeInvoiceNetTotal(inv),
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
                typeClass: "type-purchase",
                subject: p.nhaCungCap,
                date: p.ngayNhap,
                amount: computePurchaseTotal(p),
                status: p.trangThai
            });
        });

    state.payroll.forEach(b => {
        combined.push({
            code: b.maBL,
            flow: "out",
            typeLabel: "Chi lương NV",
            typeClass: "type-payroll",
            subject: `${staffNameMap.get(b.maNV) || b.maNV} (Tháng ${formatDateVN(b.thang)})`,
            date: `${b.thang}-28`,
            amount: computePayrollNet(b),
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
            const statusClass = isDone ? "status-done" : "status-waiting";
            return `
                <tr>
                    <td><strong>${escapeHtml(row.code)}</strong></td>
                    <td><span class="type-badge ${row.typeClass}">${escapeHtml(row.typeLabel)}</span></td>
                    <td>${escapeHtml(row.subject)}</td>
                    <td>${escapeHtml(formatDateVN(row.date))}</td>
                    <td>
                        <span class="${isPositive ? "amount-in" : "amount-out"}">
                            ${isPositive ? "+" : "-"} ${escapeHtml(formatPriceVND(row.amount))}
                        </span>
                    </td>
                    <td><span class="status-badge ${statusClass}">${escapeHtml(row.status)}</span></td>
                </tr>
            `;
        })
        .join("");
}

function renderReport() {
    const keyword = (document.getElementById("dashboardSearch")?.value || "").trim().toLowerCase();
    const state = loadReportState();

    renderKpis(state);
    renderMonthlyChart(state);
    renderOperationsBreakdown(state);
    renderTopServices(state, keyword);
    renderCashflowTable(state, keyword);
}

function exportCashflowCsv() {
    const headers = ["Mã chứng từ", "Phân loại", "Đối tượng", "Ngày ghi nhận", "Dòng tiền", "Số tiền (VND)", "Trạng thái"];
    const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;

    const lines = [
        headers.map(escapeCsv).join(","),
        ...DS_ThuChi.map(r => [
            r.code,
            r.typeLabel,
            r.subject,
            formatDateVN(r.date),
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
function initAdminHeader() {
    const placeholder = document.getElementById("header");
    const adminMain = document.getElementById("adminMain");
    const sidebar = document.getElementById("adminSidebar");
    const topbar = placeholder?.querySelector(".admin-topbar");

    if (placeholder && adminMain && topbar) {
        adminMain.insertBefore(topbar, adminMain.firstChild);
        placeholder.replaceWith(sidebar);
    }

    const currentPage = window.location.pathname.split("/").pop() || "BaoCaoThongKe.html";
    document.querySelectorAll(".sidebar-nav .nav-item[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const searchInput = document.getElementById("dashboardSearch");
    const adminNameDisplay = document.getElementById("adminNameDisplay");

    if (searchInput) {
        searchInput.placeholder = "Tìm dịch vụ, mã chứng từ, khách hàng, nhà phân phối...";
        searchInput.addEventListener("input", renderReport);
    }

    const savedAdmin = localStorage.getItem("adminUsername");
    if (adminNameDisplay && savedAdmin) {
        adminNameDisplay.textContent = savedAdmin;
    }

    openSidebarBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        document.getElementById("adminSidebar")?.classList.add("open");
    });

    closeSidebarBtn?.addEventListener("click", () => {
        document.getElementById("adminSidebar")?.classList.remove("open");
    });

    logoutBtn?.addEventListener("click", () => {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("adminUsername");
        window.location.href = "DangNhap.html";
    });
}

function loadAdminHeader() {
    const placeholder = document.getElementById("header");
    if (!placeholder) {
        initAdminHeader();
        return Promise.resolve();
    }

    return fetch("../includes/header_adm.html")
        .then(res => {
            if (!res.ok) throw new Error("Không thể tải ../includes/header_adm.html");
            return res.text();
        })
        .then(html => {
            placeholder.innerHTML = html;
            initAdminHeader();
        })
        .catch(err => {
            console.error("Lỗi tải header quản trị:", err);
            initAdminHeader();
        });
}

document.addEventListener("DOMContentLoaded", () => {
    checkAdminAuth();
    renderReport();
    loadAdminHeader();

    document.getElementById("reportPeriodSelect")?.addEventListener("change", renderReport);
    document.getElementById("printReportBtn")?.addEventListener("click", () => window.print());
    document.getElementById("exportCsvBtn")?.addEventListener("click", exportCashflowCsv);

    document.querySelectorAll("#cashflowFilterGroup .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#cashflowFilterGroup .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentCashflowFilter = btn.dataset.flow || "all";
            renderReport();
        });
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("adminSidebar");
        const openBtn = document.getElementById("openSidebarBtn");
        if (sidebar?.classList.contains("open") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("open");
        }
    });
});
