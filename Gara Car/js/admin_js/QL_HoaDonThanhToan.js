const STORAGE_INVOICES_KEY = "autogara_hoadondichvu";
const STORAGE_SERVICES_KEY = "autogara_dichvu";
const STORAGE_PROMOS_KEY = "autogara_khuyenmai";

const DS_DichVu_MacDinh = [
    { maDV: "DV01", tenDV: "Rửa xe chi tiết (Detailing)", gia: 300000 },
    { maDV: "DV02", tenDV: "Dán phim cách nhiệt 3M Crystalline", gia: 8500000 },
    { maDV: "DV03", tenDV: "Vệ sinh nội thất toàn diện", gia: 1500000 },
    { maDV: "DV04", tenDV: "Phủ Ceramic Pro 9H", gia: 6500000 },
    { maDV: "DV05", tenDV: "Vệ sinh khoang máy hơi nước nóng", gia: 600000 },
    { maDV: "DV06", tenDV: "Độ màn hình Android Zestech", gia: 12500000 },
    { maDV: "DV14", tenDV: "Tẩy ố mốc kính xe", gia: 800000 },
    { maDV: "DV15", tenDV: "Độ cửa hít tự động", gia: 14000000 }
];

const DS_KhuyenMai_MacDinh = [
    { MaKM: "KM-NEWBIE", TenKM: "Ưu đãi khách hàng lần đầu sử dụng dịch vụ", PhanTramGiam: 5, TrangThai: "Đang diễn ra" },
    { MaKM: "KM-T11", TenKM: "Chăm sóc xế yêu tháng 11", PhanTramGiam: 10, TrangThai: "Đang diễn ra" },
    { MaKM: "KM-BLACKFRIDAY", TenKM: "Black Friday - Giảm sốc Phủ Ceramic", PhanTramGiam: 25.5, TrangThai: "Đang diễn ra" }
];

const DS_HoaDonDichVu_MacDinh = [
    {
        maHD: "HD091",
        tenKH: "Nguyễn Minh Tuấn",
        sdt: "0912345678",
        bienSo: "30H-482.19",
        ngayLap: "2026-12-03",
        phuongThuc: "Chuyển khoản",
        maKM: "KM-T11",
        phanTramGiam: 10,
        trangThai: "Chờ thanh toán",
        chiTiet: [
            { maDV: "DV02", tenDV: "Dán phim cách nhiệt 3M Crystalline", soLuong: 1, donGia: 8500000 },
            { maDV: "DV01", tenDV: "Rửa xe chi tiết (Detailing)", soLuong: 1, donGia: 300000 }
        ],
        ghiChu: "Thanh toán khi khách kiểm tra và nhận xe."
    },
    {
        maHD: "HD090",
        tenKH: "Lê Hoàng Nam",
        sdt: "0904556677",
        bienSo: "89A-204.67",
        ngayLap: "2026-12-03",
        phuongThuc: "Tiền mặt",
        maKM: "",
        phanTramGiam: 0,
        trangThai: "Đã thanh toán",
        chiTiet: [
            { maDV: "DV03", tenDV: "Vệ sinh nội thất toàn diện", soLuong: 1, donGia: 1500000 },
            { maDV: "DV05", tenDV: "Vệ sinh khoang máy hơi nước nóng", soLuong: 1, donGia: 600000 }
        ],
        ghiChu: "Đã nghiệm thu hoàn chỉnh."
    },
    {
        maHD: "HD089",
        tenKH: "Trần Thu Hà",
        sdt: "0987654321",
        bienSo: "29K-159.84",
        ngayLap: "2026-10-15",
        phuongThuc: "Thẻ / POS",
        maKM: "KM-NEWBIE",
        phanTramGiam: 5,
        trangThai: "Đã thanh toán",
        chiTiet: [
            { maDV: "DV04", tenDV: "Phủ Ceramic Pro 9H", soLuong: 1, donGia: 6500000 }
        ],
        ghiChu: "Kèm phiếu bảo hành BH-CERAMIC-8812."
    },
    {
        maHD: "HD045",
        tenKH: "Trần Thu Hà",
        sdt: "0987654321",
        bienSo: "29K-159.84",
        ngayLap: "2025-05-10",
        phuongThuc: "Chuyển khoản",
        maKM: "",
        phanTramGiam: 0,
        trangThai: "Đã thanh toán",
        chiTiet: [
            { maDV: "DV02", tenDV: "Dán phim cách nhiệt 3M Crystalline", soLuong: 1, donGia: 8500000 }
        ],
        ghiChu: "Kèm phiếu bảo hành điện tử BH-3M-9021."
    }
];

const STATUS_CLASS_MAP = {
    "Đã thanh toán": "status-done",
    "Chờ thanh toán": "status-waiting",
    "Đã hủy": "status-cancelled"
};

let DS_HoaDonDichVu = [];
let DS_DichVu = [...DS_DichVu_MacDinh];
let DS_KhuyenMai = [...DS_KhuyenMai_MacDinh];
let DS_ChiTietTam = [];
let currentStatus = "all";
let currentDetailMaHD = "";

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

function formatDateVN(isoDate) {
    if (!isoDate || !isoDate.includes("-")) return isoDate || "-";
    const [year, month, day] = isoDate.split("-");
    return `${day}/${month}/${year}`;
}

function computeInvoiceTotals(invoice) {
    const items = Array.isArray(invoice.chiTiet) ? invoice.chiTiet : [];
    const tamTinh = items.reduce(
        (sum, item) => sum + (Number(item.soLuong) || 0) * (Number(item.donGia) || 0),
        0
    );
    const phanTram = Math.min(100, Math.max(0, Number(invoice.phanTramGiam) || 0));
    const tienGiam = Math.round((tamTinh * phanTram) / 100);
    const tongTien = Math.max(0, tamTinh - tienGiam);
    return { tamTinh, phanTram, tienGiam, tongTien };
}

function saveInvoicesStorage() {
    localStorage.setItem(STORAGE_INVOICES_KEY, JSON.stringify(DS_HoaDonDichVu));
}

function initInvoicesData() {
    const saved = localStorage.getItem(STORAGE_INVOICES_KEY);
    if (saved === null) {
        DS_HoaDonDichVu = [...DS_HoaDonDichVu_MacDinh];
        saveInvoicesStorage();
        return;
    }

    try {
        const parsed = JSON.parse(saved);
        DS_HoaDonDichVu = Array.isArray(parsed) ? parsed : [...DS_HoaDonDichVu_MacDinh];
    } catch {
        DS_HoaDonDichVu = [...DS_HoaDonDichVu_MacDinh];
        saveInvoicesStorage();
    }
}

function loadServicesCatalog() {
    const saved = localStorage.getItem(STORAGE_SERVICES_KEY);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                DS_DichVu = parsed.map(s => ({
                    maDV: s.maDV,
                    tenDV: s.tenDV,
                    gia: Number(s.gia) || 0
                }));
                populateServicePicker();
                return Promise.resolve();
            }
        } catch {
            // Tiếp tục tải từ JSON nếu localStorage lỗi
        }
    }

    return fetch("../data/dichvu.json")
        .then(res => (res.ok ? res.json() : Promise.reject()))
        .then(data => {
            if (Array.isArray(data) && data.length > 0) {
                DS_DichVu = data.map(s => ({
                    maDV: s.maDV,
                    tenDV: s.tenDV,
                    gia: Number(s.gia) || 0
                }));
            }
        })
        .catch(() => {
            DS_DichVu = [...DS_DichVu_MacDinh];
        })
        .finally(() => {
            populateServicePicker();
        });
}

function loadPromosCatalog() {
    const saved = localStorage.getItem(STORAGE_PROMOS_KEY);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                DS_KhuyenMai = parsed;
                populatePromoSelect();
                return Promise.resolve();
            }
        } catch {
            // Tiếp tục tải từ JSON nếu localStorage lỗi
        }
    }

    return fetch("../data/KhuyenMai.json")
        .then(res => (res.ok ? res.json() : Promise.reject()))
        .then(data => {
            if (Array.isArray(data) && data.length > 0) {
                DS_KhuyenMai = data;
            }
        })
        .catch(() => {
            DS_KhuyenMai = [...DS_KhuyenMai_MacDinh];
        })
        .finally(() => {
            populatePromoSelect();
        });
}

function populateServicePicker() {
    const select = document.getElementById("servicePickerSelect");
    if (!select) return;

    select.innerHTML = DS_DichVu
        .map(s => `<option value="${escapeHtml(s.maDV)}">${escapeHtml(s.tenDV)} (${escapeHtml(formatPriceVND(s.gia))})</option>`)
        .join("");
}

function populatePromoSelect(selectedCode = "") {
    const select = document.getElementById("hdMaKM");
    if (!select) return;

    const options = DS_KhuyenMai
        .filter(p => p.TrangThai !== "Đã kết thúc" || p.MaKM === selectedCode)
        .map(p => `<option value="${escapeHtml(p.MaKM)}" data-discount="${Number(p.PhanTramGiam) || 0}">${escapeHtml(p.MaKM)} - Giảm ${escapeHtml(p.PhanTramGiam)}% (${escapeHtml(p.TenKM)})</option>`)
        .join("");

    select.innerHTML = `<option value="" data-discount="0">-- Không áp dụng --</option>${options}`;
    select.value = selectedCode;
}

function generateNextInvoiceCode() {
    let maxNum = 0;
    DS_HoaDonDichVu.forEach(item => {
        const num = parseInt(String(item.maHD || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `HD${String(maxNum + 1).padStart(3, "0")}`;
}

function updateInvoiceKpis() {
    const total = DS_HoaDonDichVu.length;
    const paidList = DS_HoaDonDichVu.filter(inv => inv.trangThai === "Đã thanh toán");
    const unpaidCount = DS_HoaDonDichVu.filter(inv => inv.trangThai === "Chờ thanh toán").length;
    const revenue = paidList.reduce((sum, inv) => sum + computeInvoiceTotals(inv).tongTien, 0);

    document.getElementById("kpiTotalInvoices").textContent = String(total);
    document.getElementById("kpiPaidInvoices").textContent = String(paidList.length);
    document.getElementById("kpiUnpaidInvoices").textContent = String(unpaidCount);
    document.getElementById("kpiTotalRevenue").textContent = formatPriceVND(revenue);
}

function renderInvoicesTable() {
    const tbody = document.getElementById("invoicesTableBody");
    if (!tbody) return;

    const keyword = (document.getElementById("dashboardSearch")?.value || "").trim().toLowerCase();

    const filtered = DS_HoaDonDichVu.filter(inv => {
        const matchStatus = currentStatus === "all" || inv.trangThai === currentStatus;
        const serviceNames = (inv.chiTiet || []).map(c => c.tenDV).join(" ").toLowerCase();
        const matchKeyword =
            !keyword ||
            (inv.maHD || "").toLowerCase().includes(keyword) ||
            (inv.tenKH || "").toLowerCase().includes(keyword) ||
            (inv.sdt || "").toLowerCase().includes(keyword) ||
            (inv.bienSo || "").toLowerCase().includes(keyword) ||
            serviceNames.includes(keyword);

        return matchStatus && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy hóa đơn dịch vụ phù hợp.
                </td>
            </tr>
        `;
        updateInvoiceKpis();
        return;
    }

    tbody.innerHTML = filtered
        .map(inv => {
            const totals = computeInvoiceTotals(inv);
            const items = Array.isArray(inv.chiTiet) ? inv.chiTiet : [];
            const firstService = items[0]?.tenDV || "Chưa chọn dịch vụ";
            const extraCount = items.length > 1 ? `<span class="sub-meta">+ ${items.length - 1} dịch vụ khác</span>` : "";
            const discountNote = totals.phanTram > 0
                ? `<span class="sub-meta">Đã giảm ${totals.phanTram}% (${escapeHtml(inv.maKM)})</span>`
                : "";
            const statusClass = STATUS_CLASS_MAP[inv.trangThai] || "status-waiting";
            const confirmPaidBtn = inv.trangThai === "Chờ thanh toán"
                ? `<button type="button" class="btn-icon-pill confirm" title="Xác nhận đã thanh toán" onclick="markInvoicePaid('${escapeHtml(inv.maHD)}')">
                        <i class="fas fa-check"></i>
                   </button>`
                : "";

            return `
                <tr>
                    <td><strong>${escapeHtml(inv.maHD)}</strong></td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(inv.tenKH)}</strong>
                            <span class="sub-meta">${escapeHtml(inv.sdt)}</span>
                        </div>
                    </td>
                    <td><strong>${escapeHtml(inv.bienSo)}</strong></td>
                    <td>
                        <div class="stack-cell">
                            <span>${escapeHtml(firstService)}</span>
                            ${extraCount}
                        </div>
                    </td>
                    <td>
                        <div class="stack-cell">
                            <span>${escapeHtml(formatDateVN(inv.ngayLap))}</span>
                            <span class="sub-meta">${escapeHtml(inv.phuongThuc)}</span>
                        </div>
                    </td>
                    <td>
                        <div class="stack-cell">
                            <span class="money-text">${escapeHtml(formatPriceVND(totals.tongTien))}</span>
                            ${discountNote}
                        </div>
                    </td>
                    <td><span class="status-badge ${statusClass}">${escapeHtml(inv.trangThai)}</span></td>
                    <td>
                        <div class="row-actions">
                            <button type="button" class="btn-icon-pill" title="Xem & in hóa đơn" onclick="viewInvoiceDetail('${escapeHtml(inv.maHD)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${confirmPaidBtn}
                            <button type="button" class="btn-icon-pill" title="Sửa hóa đơn" onclick="editInvoice('${escapeHtml(inv.maHD)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="btn-icon-pill delete" title="Xóa hóa đơn" onclick="deleteInvoice('${escapeHtml(inv.maHD)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    updateInvoiceKpis();
}

/* =========================================
   QUẢN LÝ DÒNG DỊCH VỤ TRONG MODAL
========================================= */
function renderDraftItems() {
    const tbody = document.getElementById("invoiceItemsBody");
    if (!tbody) return;

    if (DS_ChiTietTam.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;color:#666;padding:16px;">
                    Chưa có dịch vụ nào. Hãy chọn dịch vụ ở phía trên và bấm "Thêm dịch vụ".
                </td>
            </tr>
        `;
        updateModalSummary();
        return;
    }

    tbody.innerHTML = DS_ChiTietTam
        .map((item, idx) => {
            const lineTotal = (Number(item.soLuong) || 0) * (Number(item.donGia) || 0);
            return `
                <tr>
                    <td><strong>${escapeHtml(item.tenDV)}</strong></td>
                    <td>
                        <input type="number" class="line-input" min="1" value="${Number(item.soLuong) || 1}" onchange="updateDraftItemQty(${idx}, this.value)">
                    </td>
                    <td>
                        <input type="number" class="line-input" min="0" step="50000" value="${Number(item.donGia) || 0}" onchange="updateDraftItemPrice(${idx}, this.value)">
                    </td>
                    <td><strong class="money-text">${escapeHtml(formatPriceVND(lineTotal))}</strong></td>
                    <td>
                        <button type="button" class="btn-icon-pill delete" title="Xóa dòng" onclick="removeDraftItem(${idx})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        })
        .join("");

    updateModalSummary();
}

function getSelectedPromoDiscount() {
    const select = document.getElementById("hdMaKM");
    if (!select) return 0;
    const opt = select.options[select.selectedIndex];
    return Number(opt?.dataset.discount) || 0;
}

function updateModalSummary() {
    const phanTram = getSelectedPromoDiscount();
    const totals = computeInvoiceTotals({ chiTiet: DS_ChiTietTam, phanTramGiam: phanTram });

    document.getElementById("summarySubtotal").textContent = formatPriceVND(totals.tamTinh);
    document.getElementById("summaryDiscountPercent").textContent = String(totals.phanTram);
    document.getElementById("summaryDiscountAmount").textContent = `- ${formatPriceVND(totals.tienGiam)}`;
    document.getElementById("summaryGrandTotal").textContent = formatPriceVND(totals.tongTien);
}

window.updateDraftItemQty = function (index, value) {
    if (!DS_ChiTietTam[index]) return;
    DS_ChiTietTam[index].soLuong = Math.max(1, parseInt(value, 10) || 1);
    renderDraftItems();
};

window.updateDraftItemPrice = function (index, value) {
    if (!DS_ChiTietTam[index]) return;
    DS_ChiTietTam[index].donGia = Math.max(0, Number(value) || 0);
    renderDraftItems();
};

window.removeDraftItem = function (index) {
    DS_ChiTietTam.splice(index, 1);
    renderDraftItems();
};

function openInvoiceModal(invoice = null) {
    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("invoiceModalTitle").textContent = invoice
        ? `Cập nhật hóa đơn ${invoice.maHD}`
        : "Lập hóa đơn dịch vụ mới";
    document.getElementById("editingMaHD").value = invoice ? invoice.maHD : "";

    const codeInput = document.getElementById("hdMaHD");
    codeInput.value = invoice ? invoice.maHD : generateNextInvoiceCode();
    codeInput.readOnly = Boolean(invoice);

    document.getElementById("hdNgayLap").value = invoice ? invoice.ngayLap : todayIso;
    document.getElementById("hdTenKH").value = invoice ? invoice.tenKH : "";
    document.getElementById("hdSdt").value = invoice ? invoice.sdt : "";
    document.getElementById("hdBienSo").value = invoice ? invoice.bienSo : "";
    document.getElementById("hdPhuongThuc").value = invoice ? invoice.phuongThuc : "Chuyển khoản";
    document.getElementById("hdTrangThai").value = invoice ? invoice.trangThai : "Chờ thanh toán";
    document.getElementById("hdGhiChu").value = invoice ? invoice.ghiChu || "" : "";

    populatePromoSelect(invoice ? invoice.maKM || "" : "");
    DS_ChiTietTam = invoice && Array.isArray(invoice.chiTiet)
        ? invoice.chiTiet.map(item => ({ ...item }))
        : (DS_DichVu[0]
            ? [{ maDV: DS_DichVu[0].maDV, tenDV: DS_DichVu[0].tenDV, soLuong: 1, donGia: DS_DichVu[0].gia }]
            : []);

    renderDraftItems();
    document.getElementById("invoiceModal")?.classList.add("open");
}

function closeInvoiceModal() {
    document.getElementById("invoiceModal")?.classList.remove("open");
}

function closeInvoiceDetailModal() {
    document.getElementById("invoiceDetailModal")?.classList.remove("open");
}

window.viewInvoiceDetail = function (maHD) {
    const inv = DS_HoaDonDichVu.find(item => item.maHD === maHD);
    if (!inv) return;

    currentDetailMaHD = inv.maHD;
    const totals = computeInvoiceTotals(inv);
    const statusClass = STATUS_CLASS_MAP[inv.trangThai] || "status-waiting";
    const items = Array.isArray(inv.chiTiet) ? inv.chiTiet : [];

    document.getElementById("invoiceDetailTitle").textContent = `Hóa đơn dịch vụ ${inv.maHD}`;
    document.getElementById("invoiceDetailBody").innerHTML = `
        <div class="detail-grid">
            <div class="detail-item">
                <span class="detail-label">Khách hàng &amp; SĐT</span>
                <span class="detail-value">${escapeHtml(inv.tenKH)} - ${escapeHtml(inv.sdt)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Biển số xe</span>
                <span class="detail-value">${escapeHtml(inv.bienSo)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Ngày lập &amp; Hình thức</span>
                <span class="detail-value">${escapeHtml(formatDateVN(inv.ngayLap))} (${escapeHtml(inv.phuongThuc)})</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Trạng thái</span>
                <div><span class="status-badge ${statusClass}">${escapeHtml(inv.trangThai)}</span></div>
            </div>
        </div>

        <div class="line-items-wrapper">
            <table class="line-items-table">
                <thead>
                    <tr>
                        <th>STT</th>
                        <th>Dịch vụ</th>
                        <th>SL</th>
                        <th>Đơn giá</th>
                        <th>Thành tiền</th>
                    </tr>
                </thead>
                <tbody>
                    ${items.map((it, idx) => `
                        <tr>
                            <td>${idx + 1}</td>
                            <td><strong>${escapeHtml(it.tenDV)}</strong></td>
                            <td>${Number(it.soLuong) || 1}</td>
                            <td>${escapeHtml(formatPriceVND(it.donGia))}</td>
                            <td><strong>${escapeHtml(formatPriceVND((Number(it.soLuong) || 1) * (Number(it.donGia) || 0)))}</strong></td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>

        <div class="invoice-summary-box">
            <div class="summary-line">
                <span>Tạm tính:</span>
                <strong>${escapeHtml(formatPriceVND(totals.tamTinh))}</strong>
            </div>
            <div class="summary-line">
                <span>Giảm giá (${totals.phanTram}%${inv.maKM ? ` - ${escapeHtml(inv.maKM)}` : ""}):</span>
                <strong>- ${escapeHtml(formatPriceVND(totals.tienGiam))}</strong>
            </div>
            <div class="summary-line total">
                <span>Tổng thanh toán:</span>
                <strong>${escapeHtml(formatPriceVND(totals.tongTien))}</strong>
            </div>
        </div>

        ${inv.ghiChu ? `
            <div class="detail-item full">
                <span class="detail-label">Ghi chú</span>
                <span class="detail-value">${escapeHtml(inv.ghiChu)}</span>
            </div>
        ` : ""}
    `;

    const markPaidBtn = document.getElementById("markPaidFromDetailBtn");
    if (markPaidBtn) {
        markPaidBtn.style.display = inv.trangThai === "Chờ thanh toán" ? "inline-flex" : "none";
    }

    document.getElementById("invoiceDetailModal")?.classList.add("open");
};

window.markInvoicePaid = function (maHD) {
    const found = DS_HoaDonDichVu.find(item => item.maHD === maHD);
    if (!found) return;

    found.trangThai = "Đã thanh toán";
    saveInvoicesStorage();
    renderInvoicesTable();
};

window.editInvoice = function (maHD) {
    const found = DS_HoaDonDichVu.find(item => item.maHD === maHD);
    if (found) openInvoiceModal(found);
};

window.deleteInvoice = function (maHD) {
    if (!confirm(`Xóa hóa đơn ${maHD}?`)) return;
    DS_HoaDonDichVu = DS_HoaDonDichVu.filter(item => item.maHD !== maHD);
    saveInvoicesStorage();
    renderInvoicesTable();
};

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

    const currentPage = window.location.pathname.split("/").pop() || "QL_HoaDonThanhToan.html";
    document.querySelectorAll(".sidebar-nav .nav-item[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const searchInput = document.getElementById("dashboardSearch");
    const adminNameDisplay = document.getElementById("adminNameDisplay");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã HĐ, khách hàng, SĐT, biển số, dịch vụ...";
        searchInput.addEventListener("input", renderInvoicesTable);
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
    initInvoicesData();
    Promise.all([loadServicesCatalog(), loadPromosCatalog()]).then(() => {
        renderInvoicesTable();
    });
    loadAdminHeader();

    document.getElementById("openAddInvoiceBtn")?.addEventListener("click", () => openInvoiceModal());
    document.getElementById("closeInvoiceModal")?.addEventListener("click", closeInvoiceModal);
    document.getElementById("cancelInvoiceModal")?.addEventListener("click", closeInvoiceModal);

    document.getElementById("closeInvoiceDetailModal")?.addEventListener("click", closeInvoiceDetailModal);
    document.getElementById("closeInvoiceDetailFooter")?.addEventListener("click", closeInvoiceDetailModal);
    document.getElementById("printInvoiceBtn")?.addEventListener("click", () => window.print());
    document.getElementById("markPaidFromDetailBtn")?.addEventListener("click", () => {
        if (!currentDetailMaHD) return;
        window.markInvoicePaid(currentDetailMaHD);
        window.viewInvoiceDetail(currentDetailMaHD);
    });

    document.getElementById("invoiceModal")?.addEventListener("click", (e) => {
        if (e.target.id === "invoiceModal") closeInvoiceModal();
    });
    document.getElementById("invoiceDetailModal")?.addEventListener("click", (e) => {
        if (e.target.id === "invoiceDetailModal") closeInvoiceDetailModal();
    });

    document.getElementById("hdSdt")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.getElementById("hdMaKM")?.addEventListener("change", updateModalSummary);

    document.getElementById("addServiceItemBtn")?.addEventListener("click", () => {
        const picker = document.getElementById("servicePickerSelect");
        const maDV = picker?.value;
        const service = DS_DichVu.find(s => s.maDV === maDV);
        if (!service) return;

        const existing = DS_ChiTietTam.find(item => item.maDV === service.maDV);
        if (existing) {
            existing.soLuong = (Number(existing.soLuong) || 1) + 1;
        } else {
            DS_ChiTietTam.push({
                maDV: service.maDV,
                tenDV: service.tenDV,
                soLuong: 1,
                donGia: Number(service.gia) || 0
            });
        }
        renderDraftItems();
    });

    document.querySelectorAll("#invoiceStatusFilter .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#invoiceStatusFilter .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentStatus = btn.dataset.status || "all";
            renderInvoicesTable();
        });
    });

    document.getElementById("invoiceForm")?.addEventListener("submit", (e) => {
        e.preventDefault();

        const sdt = document.getElementById("hdSdt").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("hdSdt").focus();
            return;
        }

        if (DS_ChiTietTam.length === 0) {
            alert("Vui lòng thêm ít nhất 1 dịch vụ vào hóa đơn.");
            return;
        }

        const editingMaHD = document.getElementById("editingMaHD").value;
        const maHD = document.getElementById("hdMaHD").value.trim().toUpperCase();
        if (!editingMaHD && DS_HoaDonDichVu.some(inv => inv.maHD === maHD)) {
            alert(`Mã hóa đơn ${maHD} đã tồn tại.`);
            return;
        }

        const maKM = document.getElementById("hdMaKM").value;
        const phanTramGiam = getSelectedPromoDiscount();

        const payload = {
            maHD,
            tenKH: document.getElementById("hdTenKH").value.trim(),
            sdt,
            bienSo: document.getElementById("hdBienSo").value.trim().toUpperCase(),
            ngayLap: document.getElementById("hdNgayLap").value,
            phuongThuc: document.getElementById("hdPhuongThuc").value,
            maKM,
            phanTramGiam,
            trangThai: document.getElementById("hdTrangThai").value,
            chiTiet: DS_ChiTietTam.map(it => ({ ...it })),
            ghiChu: document.getElementById("hdGhiChu").value.trim()
        };

        if (editingMaHD) {
            DS_HoaDonDichVu = DS_HoaDonDichVu.map(inv => (inv.maHD === editingMaHD ? payload : inv));
        } else {
            DS_HoaDonDichVu.unshift(payload);
        }

        saveInvoicesStorage();
        renderInvoicesTable();
        closeInvoiceModal();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("adminSidebar");
        const openBtn = document.getElementById("openSidebarBtn");
        if (sidebar?.classList.contains("open") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("open");
        }
    });
});
