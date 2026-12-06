const STORAGE_PURCHASE_KEY = "autogara_hoadonnhap";
const STORAGE_SUPPLIES_KEY = "autogara_vattu";

const DS_VatTu_MacDinh = [
    { maVT: "VT01", tenVT: "Cuộn phim cách nhiệt 3M Crystalline", donViTinh: "Cuộn", donGiaNhap: 18500000 },
    { maVT: "VT02", tenVT: "Dung dịch rửa xe Sonax", donViTinh: "Can", donGiaNhap: 420000 },
    { maVT: "VT03", tenVT: "Dung dịch phủ Ceramic Pro 9H", donViTinh: "Bộ", donGiaNhap: 2400000 },
    { maVT: "VT04", tenVT: "Màn hình Android Zestech Z800+", donViTinh: "Bộ", donGiaNhap: 8200000 },
    { maVT: "VT05", tenVT: "Sơn phủ gầm cao su non Wurth", donViTinh: "Chai", donGiaNhap: 320000 },
    { maVT: "VT06", tenVT: "Cặp bi LED X-Light V30", donViTinh: "Cặp", donGiaNhap: 3900000 },
    { maVT: "VT07", tenVT: "Camera hành trình Vietmap M1", donViTinh: "Bộ", donGiaNhap: 2800000 },
    { maVT: "VT08", tenVT: "Cuộn màng bảo vệ sơn PPF TPU", donViTinh: "Cuộn", donGiaNhap: 16500000 },
    { maVT: "VT09", tenVT: "Bộ ngàm khóa cửa hít tự động", donViTinh: "Bộ", donGiaNhap: 8900000 },
    { maVT: "VT10", tenVT: "Bộ thảm da lót sàn 6D", donViTinh: "Bộ", donGiaNhap: 850000 }
];

const DS_HoaDonNhap_MacDinh = [
    {
        maHDN: "HDN004",
        nhaCungCap: "Zestech & Vietmap Distribution",
        sdtNCC: "0903224466",
        ngayNhap: "2026-12-03",
        nguoiLap: "admin",
        phuongThuc: "Chuyển khoản",
        trangThai: "Chờ duyệt",
        chiTiet: [
            { maVT: "VT04", tenVT: "Màn hình Android Zestech Z800+", donViTinh: "Bộ", soLuong: 3, donGiaNhap: 8200000 },
            { maVT: "VT07", tenVT: "Camera hành trình Vietmap M1", donViTinh: "Bộ", soLuong: 5, donGiaNhap: 2800000 }
        ],
        ghiChu: "Đơn nhập bổ sung thiết bị điện tử đầu tháng 12."
    },
    {
        maHDN: "HDN003",
        nhaCungCap: "3M Việt Nam Auto",
        sdtNCC: "0918776655",
        ngayNhap: "2026-12-01",
        nguoiLap: "admin",
        phuongThuc: "Chuyển khoản",
        trangThai: "Đã nhập kho",
        chiTiet: [
            { maVT: "VT01", tenVT: "Cuộn phim cách nhiệt 3M Crystalline", donViTinh: "Cuộn", soLuong: 2, donGiaNhap: 18500000 }
        ],
        ghiChu: "Đã kiểm tra tem chống hàng giả và nhập kho chính."
    },
    {
        maHDN: "HDN002",
        nhaCungCap: "Wurth Auto Care",
        sdtNCC: "0945113355",
        ngayNhap: "2026-11-26",
        nguoiLap: "admin",
        phuongThuc: "Công nợ NCC",
        trangThai: "Đã nhập kho",
        chiTiet: [
            { maVT: "VT05", tenVT: "Sơn phủ gầm cao su non Wurth", donViTinh: "Chai", soLuong: 30, donGiaNhap: 320000 },
            { maVT: "VT03", tenVT: "Dung dịch phủ Ceramic Pro 9H", donViTinh: "Bộ", soLuong: 6, donGiaNhap: 2400000 }
        ],
        ghiChu: "Thanh toán công nợ kỳ 30 ngày."
    },
    {
        maHDN: "HDN001",
        nhaCungCap: "Sonax Chính Hãng",
        sdtNCC: "0972889900",
        ngayNhap: "2026-11-18",
        nguoiLap: "admin",
        phuongThuc: "Tiền mặt",
        trangThai: "Đã nhập kho",
        chiTiet: [
            { maVT: "VT02", tenVT: "Dung dịch rửa xe Sonax", donViTinh: "Can", soLuong: 20, donGiaNhap: 420000 }
        ],
        ghiChu: "Đã nhập kho khu hóa chất chăm sóc xe."
    }
];

const STATUS_CLASS_MAP = {
    "Đã nhập kho": "status-done",
    "Chờ duyệt": "status-waiting",
    "Đã hủy": "status-cancelled"
};

let DS_HoaDonNhap = [];
let DS_VatTu = [...DS_VatTu_MacDinh];
let DS_ChiTietTam = [];
let currentStatus = "all";
let currentDetailMaHDN = "";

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

function computePurchaseTotal(purchase) {
    const items = Array.isArray(purchase.chiTiet) ? purchase.chiTiet : [];
    return items.reduce(
        (sum, item) => sum + (Number(item.soLuong) || 0) * (Number(item.donGiaNhap) || 0),
        0
    );
}

function savePurchasesStorage() {
    localStorage.setItem(STORAGE_PURCHASE_KEY, JSON.stringify(DS_HoaDonNhap));
}

function initPurchasesData() {
    const saved = localStorage.getItem(STORAGE_PURCHASE_KEY);
    if (saved === null) {
        DS_HoaDonNhap = [...DS_HoaDonNhap_MacDinh];
        savePurchasesStorage();
        return;
    }

    try {
        const parsed = JSON.parse(saved);
        DS_HoaDonNhap = Array.isArray(parsed) ? parsed : [...DS_HoaDonNhap_MacDinh];
    } catch {
        DS_HoaDonNhap = [...DS_HoaDonNhap_MacDinh];
        savePurchasesStorage();
    }
}

function loadSuppliesCatalog() {
    const saved = localStorage.getItem(STORAGE_SUPPLIES_KEY);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                DS_VatTu = parsed.map(item => ({
                    maVT: item.maVT || "",
                    tenVT: item.tenVT || "",
                    donViTinh: item.donViTinh || "Cái",
                    donGiaNhap: Number(item.donGiaNhap) || 0
                })).filter(item => item.tenVT);
            }
        } catch {
            DS_VatTu = [...DS_VatTu_MacDinh];
        }
    }
    populateSupplyPicker();
}

function populateSupplyPicker() {
    const select = document.getElementById("supplyPickerSelect");
    if (!select) return;

    select.innerHTML = DS_VatTu
        .map((s, idx) => `<option value="${idx}">${escapeHtml(s.tenVT)} (${escapeHtml(s.donViTinh)} - ${escapeHtml(formatPriceVND(s.donGiaNhap))})</option>`)
        .join("");
}

function generateNextPurchaseCode() {
    let maxNum = 0;
    DS_HoaDonNhap.forEach(item => {
        const num = parseInt(String(item.maHDN || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `HDN${String(maxNum + 1).padStart(3, "0")}`;
}

function updatePurchaseKpis() {
    const total = DS_HoaDonNhap.length;
    const completed = DS_HoaDonNhap.filter(p => p.trangThai === "Đã nhập kho");
    const pendingCount = DS_HoaDonNhap.filter(p => p.trangThai === "Chờ duyệt").length;
    const totalCost = completed.reduce((sum, p) => sum + computePurchaseTotal(p), 0);

    document.getElementById("kpiTotalPurchaseInvoices").textContent = String(total);
    document.getElementById("kpiCompletedPurchases").textContent = String(completed.length);
    document.getElementById("kpiPendingPurchases").textContent = String(pendingCount);
    document.getElementById("kpiTotalPurchaseCost").textContent = formatPriceVND(totalCost);
}

function renderPurchasesTable() {
    const tbody = document.getElementById("purchaseInvoicesTableBody");
    if (!tbody) return;

    const keyword = (document.getElementById("dashboardSearch")?.value || "").trim().toLowerCase();

    const filtered = DS_HoaDonNhap.filter(p => {
        const matchStatus = currentStatus === "all" || p.trangThai === currentStatus;
        const supplyNames = (p.chiTiet || []).map(c => c.tenVT).join(" ").toLowerCase();
        const matchKeyword =
            !keyword ||
            (p.maHDN || "").toLowerCase().includes(keyword) ||
            (p.nhaCungCap || "").toLowerCase().includes(keyword) ||
            (p.sdtNCC || "").toLowerCase().includes(keyword) ||
            (p.nguoiLap || "").toLowerCase().includes(keyword) ||
            supplyNames.includes(keyword);

        return matchStatus && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy hóa đơn nhập phù hợp.
                </td>
            </tr>
        `;
        updatePurchaseKpis();
        return;
    }

    tbody.innerHTML = filtered
        .map(p => {
            const totalCost = computePurchaseTotal(p);
            const items = Array.isArray(p.chiTiet) ? p.chiTiet : [];
            const firstItem = items[0]?.tenVT || "Chưa có vật tư";
            const totalQty = items.reduce((sum, it) => sum + (Number(it.soLuong) || 0), 0);
            const extraText = items.length > 1 ? `+ ${items.length - 1} mặt hàng khác • ` : "";
            const statusClass = STATUS_CLASS_MAP[p.trangThai] || "status-waiting";
            const approveBtn = p.trangThai === "Chờ duyệt"
                ? `<button type="button" class="btn-icon-pill confirm" title="Duyệt nhập kho" onclick="approvePurchase('${escapeHtml(p.maHDN)}')">
                        <i class="fas fa-check"></i>
                   </button>`
                : "";

            return `
                <tr>
                    <td><strong>${escapeHtml(p.maHDN)}</strong></td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(p.nhaCungCap)}</strong>
                            <span class="sub-meta">${escapeHtml(p.sdtNCC || "Chưa có SĐT")}</span>
                        </div>
                    </td>
                    <td>
                        <div class="stack-cell">
                            <span>${escapeHtml(firstItem)}</span>
                            <span class="sub-meta">${extraText}Tổng SL: ${totalQty}</span>
                        </div>
                    </td>
                    <td>
                        <div class="stack-cell">
                            <span>${escapeHtml(formatDateVN(p.ngayNhap))}</span>
                            <span class="sub-meta">Người lập: ${escapeHtml(p.nguoiLap || "admin")} • ${escapeHtml(p.phuongThuc)}</span>
                        </div>
                    </td>
                    <td><span class="money-text">${escapeHtml(formatPriceVND(totalCost))}</span></td>
                    <td><span class="status-badge ${statusClass}">${escapeHtml(p.trangThai)}</span></td>
                    <td>
                        <div class="row-actions">
                            <button type="button" class="btn-icon-pill" title="Xem & in phiếu nhập" onclick="viewPurchaseDetail('${escapeHtml(p.maHDN)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${approveBtn}
                            <button type="button" class="btn-icon-pill" title="Sửa phiếu nhập" onclick="editPurchase('${escapeHtml(p.maHDN)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="btn-icon-pill delete" title="Xóa phiếu nhập" onclick="deletePurchase('${escapeHtml(p.maHDN)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    updatePurchaseKpis();
}

/* =========================================
   QUẢN LÝ DÒNG VẬT TƯ TRONG MODAL
========================================= */
function renderDraftItems() {
    const tbody = document.getElementById("purchaseItemsBody");
    if (!tbody) return;

    if (DS_ChiTietTam.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;color:#666;padding:16px;">
                    Chưa có vật tư nào. Hãy chọn vật tư ở phía trên và bấm "Thêm vật tư".
                </td>
            </tr>
        `;
        updateModalSummary();
        return;
    }

    tbody.innerHTML = DS_ChiTietTam
        .map((item, idx) => {
            const lineTotal = (Number(item.soLuong) || 0) * (Number(item.donGiaNhap) || 0);
            return `
                <tr>
                    <td>
                        <input type="text" class="line-input" value="${escapeHtml(item.tenVT)}" onchange="updateDraftField(${idx}, 'tenVT', this.value)">
                    </td>
                    <td>
                        <input type="text" class="line-input" value="${escapeHtml(item.donViTinh)}" onchange="updateDraftField(${idx}, 'donViTinh', this.value)">
                    </td>
                    <td>
                        <input type="number" class="line-input" min="1" value="${Number(item.soLuong) || 1}" onchange="updateDraftField(${idx}, 'soLuong', this.value)">
                    </td>
                    <td>
                        <input type="number" class="line-input" min="0" step="10000" value="${Number(item.donGiaNhap) || 0}" onchange="updateDraftField(${idx}, 'donGiaNhap', this.value)">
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

function updateModalSummary() {
    const totalQty = DS_ChiTietTam.reduce((sum, it) => sum + (Number(it.soLuong) || 0), 0);
    const totalCost = computePurchaseTotal({ chiTiet: DS_ChiTietTam });

    document.getElementById("summaryTotalItems").textContent = `${DS_ChiTietTam.length} loại (${totalQty} đơn vị)`;
    document.getElementById("summaryPurchaseTotal").textContent = formatPriceVND(totalCost);
}

window.updateDraftField = function (index, field, value) {
    if (!DS_ChiTietTam[index]) return;
    if (field === "soLuong") {
        DS_ChiTietTam[index].soLuong = Math.max(1, parseInt(value, 10) || 1);
    } else if (field === "donGiaNhap") {
        DS_ChiTietTam[index].donGiaNhap = Math.max(0, Number(value) || 0);
    } else {
        DS_ChiTietTam[index][field] = String(value || "").trim();
    }
    renderDraftItems();
};

window.removeDraftItem = function (index) {
    DS_ChiTietTam.splice(index, 1);
    renderDraftItems();
};

function openPurchaseModal(purchase = null) {
    const todayIso = new Date().toISOString().split("T")[0];
    const currentAdmin = localStorage.getItem("adminUsername") || "admin";

    document.getElementById("purchaseModalTitle").textContent = purchase
        ? `Cập nhật phiếu nhập ${purchase.maHDN}`
        : "Tạo phiếu nhập mới";
    document.getElementById("editingMaHDN").value = purchase ? purchase.maHDN : "";

    const codeInput = document.getElementById("hdnMaHDN");
    codeInput.value = purchase ? purchase.maHDN : generateNextPurchaseCode();
    codeInput.readOnly = Boolean(purchase);

    document.getElementById("hdnNgayNhap").value = purchase ? purchase.ngayNhap : todayIso;
    document.getElementById("hdnNhaCungCap").value = purchase ? purchase.nhaCungCap : "";
    document.getElementById("hdnSdtNCC").value = purchase ? purchase.sdtNCC || "" : "";
    document.getElementById("hdnNguoiLap").value = purchase ? purchase.nguoiLap || currentAdmin : currentAdmin;
    document.getElementById("hdnPhuongThuc").value = purchase ? purchase.phuongThuc : "Chuyển khoản";
    document.getElementById("hdnTrangThai").value = purchase ? purchase.trangThai : "Chờ duyệt";
    document.getElementById("hdnGhiChu").value = purchase ? purchase.ghiChu || "" : "";

    DS_ChiTietTam = purchase && Array.isArray(purchase.chiTiet)
        ? purchase.chiTiet.map(item => ({ ...item }))
        : (DS_VatTu[0]
            ? [{ ...DS_VatTu[0], soLuong: 1 }]
            : []);

    renderDraftItems();
    document.getElementById("purchaseModal")?.classList.add("open");
}

function closePurchaseModal() {
    document.getElementById("purchaseModal")?.classList.remove("open");
}

function closePurchaseDetailModal() {
    document.getElementById("purchaseDetailModal")?.classList.remove("open");
}

window.viewPurchaseDetail = function (maHDN) {
    const p = DS_HoaDonNhap.find(item => item.maHDN === maHDN);
    if (!p) return;

    currentDetailMaHDN = p.maHDN;
    const totalCost = computePurchaseTotal(p);
    const statusClass = STATUS_CLASS_MAP[p.trangThai] || "status-waiting";
    const items = Array.isArray(p.chiTiet) ? p.chiTiet : [];

    document.getElementById("purchaseDetailTitle").textContent = `Chi tiết hóa đơn nhập ${p.maHDN}`;
    document.getElementById("purchaseDetailBody").innerHTML = `
        <div class="detail-grid">
            <div class="detail-item">
                <span class="detail-label">Nhà phân phối</span>
                <span class="detail-value">${escapeHtml(p.nhaCungCap)} (${escapeHtml(p.sdtNCC || "-")})</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Ngày nhập &amp; Người lập</span>
                <span class="detail-value">${escapeHtml(formatDateVN(p.ngayNhap))} - ${escapeHtml(p.nguoiLap || "admin")}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Hình thức thanh toán</span>
                <span class="detail-value">${escapeHtml(p.phuongThuc)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Trạng thái</span>
                <div><span class="status-badge ${statusClass}">${escapeHtml(p.trangThai)}</span></div>
            </div>
        </div>

        <div class="line-items-wrapper">
            <table class="line-items-table">
                <thead>
                    <tr>
                        <th>STT</th>
                        <th>Tên vật tư / phụ tùng</th>
                        <th>ĐVT</th>
                        <th>SL</th>
                        <th>Đơn giá nhập</th>
                        <th>Thành tiền</th>
                    </tr>
                </thead>
                <tbody>
                    ${items.map((it, idx) => `
                        <tr>
                            <td>${idx + 1}</td>
                            <td><strong>${escapeHtml(it.tenVT)}</strong></td>
                            <td>${escapeHtml(it.donViTinh || "-")}</td>
                            <td>${Number(it.soLuong) || 1}</td>
                            <td>${escapeHtml(formatPriceVND(it.donGiaNhap))}</td>
                            <td><strong>${escapeHtml(formatPriceVND((Number(it.soLuong) || 1) * (Number(it.donGiaNhap) || 0)))}</strong></td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>

        <div class="purchase-summary-box">
            <div class="summary-line total" style="border-top:none;padding-top:0;">
                <span>Tổng giá trị hóa đơn nhập:</span>
                <strong>${escapeHtml(formatPriceVND(totalCost))}</strong>
            </div>
        </div>

        ${p.ghiChu ? `
            <div class="detail-item full">
                <span class="detail-label">Ghi chú</span>
                <span class="detail-value">${escapeHtml(p.ghiChu)}</span>
            </div>
        ` : ""}
    `;

    const approveBtn = document.getElementById("approveFromDetailBtn");
    if (approveBtn) {
        approveBtn.style.display = p.trangThai === "Chờ duyệt" ? "inline-flex" : "none";
    }

    document.getElementById("purchaseDetailModal")?.classList.add("open");
};

window.approvePurchase = function (maHDN) {
    const found = DS_HoaDonNhap.find(item => item.maHDN === maHDN);
    if (!found) return;

    found.trangThai = "Đã nhập kho";
    savePurchasesStorage();
    renderPurchasesTable();
};

window.editPurchase = function (maHDN) {
    const found = DS_HoaDonNhap.find(item => item.maHDN === maHDN);
    if (found) openPurchaseModal(found);
};

window.deletePurchase = function (maHDN) {
    if (!confirm(`Xóa hóa đơn nhập ${maHDN}?`)) return;
    DS_HoaDonNhap = DS_HoaDonNhap.filter(item => item.maHDN !== maHDN);
    savePurchasesStorage();
    renderPurchasesTable();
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_HoaDonNhap.html";
    document.querySelectorAll(".sidebar-nav .nav-item[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const searchInput = document.getElementById("dashboardSearch");
    const adminNameDisplay = document.getElementById("adminNameDisplay");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã HDN, nhà phân phối, vật tư, người lập...";
        searchInput.addEventListener("input", renderPurchasesTable);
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
    initPurchasesData();
    loadSuppliesCatalog();
    renderPurchasesTable();
    loadAdminHeader();

    document.getElementById("openAddPurchaseBtn")?.addEventListener("click", () => openPurchaseModal());
    document.getElementById("closePurchaseModal")?.addEventListener("click", closePurchaseModal);
    document.getElementById("cancelPurchaseModal")?.addEventListener("click", closePurchaseModal);

    document.getElementById("closePurchaseDetailModal")?.addEventListener("click", closePurchaseDetailModal);
    document.getElementById("closePurchaseDetailFooter")?.addEventListener("click", closePurchaseDetailModal);
    document.getElementById("printPurchaseBtn")?.addEventListener("click", () => window.print());
    document.getElementById("approveFromDetailBtn")?.addEventListener("click", () => {
        if (!currentDetailMaHDN) return;
        window.approvePurchase(currentDetailMaHDN);
        window.viewPurchaseDetail(currentDetailMaHDN);
    });

    document.getElementById("purchaseModal")?.addEventListener("click", (e) => {
        if (e.target.id === "purchaseModal") closePurchaseModal();
    });
    document.getElementById("purchaseDetailModal")?.addEventListener("click", (e) => {
        if (e.target.id === "purchaseDetailModal") closePurchaseDetailModal();
    });

    document.getElementById("hdnSdtNCC")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.getElementById("addSupplyItemBtn")?.addEventListener("click", () => {
        const picker = document.getElementById("supplyPickerSelect");
        const idx = parseInt(picker?.value, 10);
        const supply = DS_VatTu[idx];
        if (!supply) return;

        const existing = DS_ChiTietTam.find(item => item.tenVT === supply.tenVT);
        if (existing) {
            existing.soLuong = (Number(existing.soLuong) || 1) + 1;
        } else {
            DS_ChiTietTam.push({ ...supply, soLuong: 1 });
        }
        renderDraftItems();
    });

    document.querySelectorAll("#purchaseStatusFilter .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#purchaseStatusFilter .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentStatus = btn.dataset.status || "all";
            renderPurchasesTable();
        });
    });

    document.getElementById("purchaseForm")?.addEventListener("submit", (e) => {
        e.preventDefault();

        const validItems = DS_ChiTietTam.filter(it => (it.tenVT || "").trim() !== "");
        if (validItems.length === 0) {
            alert("Vui lòng thêm ít nhất 1 vật tư nhập kho.");
            return;
        }

        const editingMaHDN = document.getElementById("editingMaHDN").value;
        const maHDN = document.getElementById("hdnMaHDN").value.trim().toUpperCase();
        if (!editingMaHDN && DS_HoaDonNhap.some(p => p.maHDN === maHDN)) {
            alert(`Mã hóa đơn nhập ${maHDN} đã tồn tại.`);
            return;
        }

        const payload = {
            maHDN,
            nhaCungCap: document.getElementById("hdnNhaCungCap").value.trim(),
            sdtNCC: document.getElementById("hdnSdtNCC").value.trim(),
            ngayNhap: document.getElementById("hdnNgayNhap").value,
            nguoiLap: document.getElementById("hdnNguoiLap").value.trim() || "admin",
            phuongThuc: document.getElementById("hdnPhuongThuc").value,
            trangThai: document.getElementById("hdnTrangThai").value,
            chiTiet: validItems.map(it => ({ ...it })),
            ghiChu: document.getElementById("hdnGhiChu").value.trim()
        };

        if (editingMaHDN) {
            DS_HoaDonNhap = DS_HoaDonNhap.map(p => (p.maHDN === editingMaHDN ? payload : p));
        } else {
            DS_HoaDonNhap.unshift(payload);
        }

        savePurchasesStorage();
        renderPurchasesTable();
        closePurchaseModal();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("adminSidebar");
        const openBtn = document.getElementById("openSidebarBtn");
        if (sidebar?.classList.contains("open") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("open");
        }
    });
});
