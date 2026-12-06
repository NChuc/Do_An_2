const STORAGE_SUPPLIES_KEY = "autogara_vattu";
const STORAGE_SUPPLIERS_KEY = "autogara_nhaphanphoi";

const DS_NhaPhanPhoi_MacDinh = [
    {
        maNPP: "NPP01",
        tenNPP: "3M Việt Nam Auto",
        nguoiLienHe: "Nguyễn Văn Hùng",
        sdt: "0918776655",
        email: "sales@3mauto.vn",
        diaChi: "KCN Tân Bình, TP.HCM",
        trangThai: "Đang hợp tác"
    },
    {
        maNPP: "NPP02",
        tenNPP: "Sonax Chính Hãng",
        nguoiLienHe: "Trần Minh Đức",
        sdt: "0972889900",
        email: "contact@sonaxvietnam.vn",
        diaChi: "120 Nguyễn Xiển, Thanh Xuân, Hà Nội",
        trangThai: "Đang hợp tác"
    },
    {
        maNPP: "NPP03",
        tenNPP: "Wurth Auto Care",
        nguoiLienHe: "Lê Thu Trang",
        sdt: "0945113355",
        email: "order@wurthcare.vn",
        diaChi: "Long Biên, Hà Nội",
        trangThai: "Đang hợp tác"
    },
    {
        maNPP: "NPP04",
        tenNPP: "Zestech & Vietmap Distribution",
        nguoiLienHe: "Phạm Quốc Khánh",
        sdt: "0903224466",
        email: "hotro@zestechvietmap.vn",
        diaChi: "Cầu Giấy, Hà Nội",
        trangThai: "Đang hợp tác"
    },
    {
        maNPP: "NPP05",
        tenNPP: "Phụ tùng Ô tô Thiên Minh",
        nguoiLienHe: "Hoàng Gia Huy",
        sdt: "0934556688",
        email: "thienminhauto@gmail.com",
        diaChi: "Hai Bà Trưng, Hà Nội",
        trangThai: "Đang hợp tác"
    }
];

const DS_VatTu_MacDinh = [
    { maVT: "VT01", tenVT: "Cuộn phim cách nhiệt 3M Crystalline", nhomVT: "Phim & Kính", maNPP: "NPP01", donViTinh: "Cuộn", tonKho: 6, mucToiThieu: 2, donGiaNhap: 18500000 },
    { maVT: "VT02", tenVT: "Dung dịch rửa xe Sonax", nhomVT: "Hóa chất & Sơn phủ", maNPP: "NPP02", donViTinh: "Can", tonKho: 18, mucToiThieu: 5, donGiaNhap: 420000 },
    { maVT: "VT03", tenVT: "Dung dịch phủ Ceramic Pro 9H", nhomVT: "Hóa chất & Sơn phủ", maNPP: "NPP03", donViTinh: "Bộ", tonKho: 4, mucToiThieu: 4, donGiaNhap: 2400000 },
    { maVT: "VT04", tenVT: "Màn hình Android Zestech Z800+", nhomVT: "Thiết bị điện tử", maNPP: "NPP04", donViTinh: "Bộ", tonKho: 3, mucToiThieu: 2, donGiaNhap: 8200000 },
    { maVT: "VT05", tenVT: "Sơn phủ gầm cao su non Wurth", nhomVT: "Hóa chất & Sơn phủ", maNPP: "NPP03", donViTinh: "Chai", tonKho: 28, mucToiThieu: 10, donGiaNhap: 320000 },
    { maVT: "VT06", tenVT: "Cặp bi LED X-Light V30", nhomVT: "Thiết bị điện tử", maNPP: "NPP05", donViTinh: "Cặp", tonKho: 2, mucToiThieu: 3, donGiaNhap: 3900000 },
    { maVT: "VT07", tenVT: "Camera hành trình Vietmap M1", nhomVT: "Thiết bị điện tử", maNPP: "NPP04", donViTinh: "Bộ", tonKho: 5, mucToiThieu: 2, donGiaNhap: 2800000 },
    { maVT: "VT08", tenVT: "Cuộn màng bảo vệ sơn PPF TPU", nhomVT: "Phim & Kính", maNPP: "NPP01", donViTinh: "Cuộn", tonKho: 0, mucToiThieu: 2, donGiaNhap: 16500000 },
    { maVT: "VT09", tenVT: "Bộ ngàm khóa cửa hít tự động", nhomVT: "Nội thất & Phụ kiện", maNPP: "NPP05", donViTinh: "Bộ", tonKho: 4, mucToiThieu: 2, donGiaNhap: 8900000 },
    { maVT: "VT10", tenVT: "Bộ thảm da lót sàn 6D", nhomVT: "Nội thất & Phụ kiện", maNPP: "NPP05", donViTinh: "Bộ", tonKho: 9, mucToiThieu: 4, donGiaNhap: 850000 }
];

let DS_VatTu = [];
let DS_NhaPhanPhoi = [];
let currentStockFilter = "all";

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

function getStockStatus(supply) {
    const qty = Number(supply.tonKho) || 0;
    const min = Number(supply.mucToiThieu) || 1;
    if (qty <= 0) return "Hết hàng";
    if (qty <= min) return "Sắp hết";
    return "Còn hàng";
}

function getStockBadgeHtml(status) {
    if (status === "Còn hàng") return `<span class="status-badge status-done">${status}</span>`;
    if (status === "Sắp hết") return `<span class="status-badge status-waiting">${status}</span>`;
    return `<span class="status-badge status-out">${status}</span>`;
}

function saveStorageData() {
    localStorage.setItem(STORAGE_SUPPLIES_KEY, JSON.stringify(DS_VatTu));
    localStorage.setItem(STORAGE_SUPPLIERS_KEY, JSON.stringify(DS_NhaPhanPhoi));
}

function loadStorageData() {
    const savedSupplies = localStorage.getItem(STORAGE_SUPPLIES_KEY);
    const savedSuppliers = localStorage.getItem(STORAGE_SUPPLIERS_KEY);

    if (savedSuppliers === null) {
        DS_NhaPhanPhoi = [...DS_NhaPhanPhoi_MacDinh];
    } else {
        try {
            const parsed = JSON.parse(savedSuppliers);
            DS_NhaPhanPhoi = Array.isArray(parsed) ? parsed : [...DS_NhaPhanPhoi_MacDinh];
        } catch {
            DS_NhaPhanPhoi = [...DS_NhaPhanPhoi_MacDinh];
        }
    }

    if (savedSupplies === null) {
        DS_VatTu = [...DS_VatTu_MacDinh];
    } else {
        try {
            const parsed = JSON.parse(savedSupplies);
            DS_VatTu = Array.isArray(parsed) ? parsed : [...DS_VatTu_MacDinh];
        } catch {
            DS_VatTu = [...DS_VatTu_MacDinh];
        }
    }

    saveStorageData();
}

function generateNextCode(prefix, list, keyField) {
    let maxNum = 0;
    list.forEach(item => {
        const num = parseInt(String(item[keyField] || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `${prefix}${String(maxNum + 1).padStart(2, "0")}`;
}

function getSupplierName(maNPP) {
    const found = DS_NhaPhanPhoi.find(s => s.maNPP === maNPP);
    return found ? found.tenNPP : (maNPP || "Chưa gán NPP");
}

function updateKpis() {
    const totalSupplies = DS_VatTu.length;
    const totalStockQty = DS_VatTu.reduce((sum, s) => sum + (Number(s.tonKho) || 0), 0);
    const lowOrOutCount = DS_VatTu.filter(s => getStockStatus(s) !== "Còn hàng").length;

    document.getElementById("kpiTotalSupplies").textContent = String(totalSupplies);
    document.getElementById("kpiTotalStockQty").textContent = String(totalStockQty);
    document.getElementById("kpiLowStockCount").textContent = String(lowOrOutCount);
    document.getElementById("kpiTotalSuppliers").textContent = String(DS_NhaPhanPhoi.length);
}

function renderTables() {
    const keyword = (document.getElementById("dashboardSearch")?.value || "").trim().toLowerCase();
    renderSuppliesTable(keyword);
    renderSuppliersTable(keyword);
    updateKpis();
}

function renderSuppliesTable(keyword) {
    const tbody = document.getElementById("suppliesTableBody");
    if (!tbody) return;

    const filtered = DS_VatTu.filter(s => {
        const status = getStockStatus(s);
        const supplierName = getSupplierName(s.maNPP).toLowerCase();
        const matchFilter = currentStockFilter === "all" || status === currentStockFilter;
        const matchKeyword =
            !keyword ||
            (s.maVT || "").toLowerCase().includes(keyword) ||
            (s.tenVT || "").toLowerCase().includes(keyword) ||
            (s.nhomVT || "").toLowerCase().includes(keyword) ||
            supplierName.includes(keyword);
        return matchFilter && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có vật tư phù hợp.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered
        .map(s => {
            const status = getStockStatus(s);
            return `
                <tr>
                    <td><strong>${escapeHtml(s.maVT)}</strong></td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(s.tenVT)}</strong>
                            <span class="sub-meta">${escapeHtml(s.nhomVT || "Phụ tùng chung")}</span>
                        </div>
                    </td>
                    <td>${escapeHtml(getSupplierName(s.maNPP))}</td>
                    <td>
                        <div class="stack-cell">
                            <strong>${Number(s.tonKho) || 0} ${escapeHtml(s.donViTinh)}</strong>
                            <span class="sub-meta">Tối thiểu: ${Number(s.mucToiThieu) || 1} ${escapeHtml(s.donViTinh)}</span>
                        </div>
                    </td>
                    <td><span class="money-text">${escapeHtml(formatPriceVND(s.donGiaNhap))}</span></td>
                    <td>${getStockBadgeHtml(status)}</td>
                    <td>
                        <div class="row-actions">
                            <button type="button" class="btn-icon-pill restock" title="Nhập thêm (+1)" onclick="quickAdjustStock('${escapeHtml(s.maVT)}', 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                            <button type="button" class="btn-icon-pill" title="Xuất dùng (-1)" onclick="quickAdjustStock('${escapeHtml(s.maVT)}', -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <button type="button" class="btn-icon-pill" title="Sửa vật tư" onclick="editSupply('${escapeHtml(s.maVT)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="btn-icon-pill delete" title="Xóa vật tư" onclick="deleteSupply('${escapeHtml(s.maVT)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}

function renderSuppliersTable(keyword) {
    const tbody = document.getElementById("suppliersTableBody");
    if (!tbody) return;

    const filtered = DS_NhaPhanPhoi.filter(npp => {
        if (!keyword) return true;
        return (
            (npp.maNPP || "").toLowerCase().includes(keyword) ||
            (npp.tenNPP || "").toLowerCase().includes(keyword) ||
            (npp.nguoiLienHe || "").toLowerCase().includes(keyword) ||
            (npp.sdt || "").toLowerCase().includes(keyword) ||
            (npp.email || "").toLowerCase().includes(keyword)
        );
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có nhà phân phối phù hợp.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered
        .map(npp => {
            const countItems = DS_VatTu.filter(s => s.maNPP === npp.maNPP).length;
            const statusClass = npp.trangThai === "Đang hợp tác" ? "status-done" : "status-out";

            return `
                <tr>
                    <td><strong>${escapeHtml(npp.maNPP)}</strong></td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(npp.tenNPP)}</strong>
                            <span class="sub-meta">${escapeHtml(npp.diaChi || "-")}</span>
                        </div>
                    </td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(npp.nguoiLienHe || "Phòng kinh doanh")}</strong>
                            <span class="sub-meta">${escapeHtml(npp.sdt)}</span>
                        </div>
                    </td>
                    <td>${escapeHtml(npp.email || "-")}</td>
                    <td><strong>${countItems} mặt hàng</strong></td>
                    <td><span class="status-badge ${statusClass}">${escapeHtml(npp.trangThai)}</span></td>
                    <td>
                        <div class="row-actions">
                            <button type="button" class="btn-icon-pill" title="Sửa nhà phân phối" onclick="editSupplier('${escapeHtml(npp.maNPP)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="btn-icon-pill delete" title="Xóa nhà phân phối" onclick="deleteSupplier('${escapeHtml(npp.maNPP)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}

function populateSupplierSelect(selectedMaNPP = "") {
    const select = document.getElementById("vtMaNPP");
    if (!select) return;

    select.innerHTML = DS_NhaPhanPhoi
        .map(npp => `<option value="${escapeHtml(npp.maNPP)}">${escapeHtml(npp.tenNPP)} (${escapeHtml(npp.maNPP)})</option>`)
        .join("");

    if (selectedMaNPP) select.value = selectedMaNPP;
}

function openSupplyModal(supply = null) {
    if (DS_NhaPhanPhoi.length === 0) {
        alert("Vui lòng thêm ít nhất 1 nhà phân phối trước khi thêm vật tư.");
        return;
    }

    document.getElementById("supplyModalTitle").textContent = supply
        ? `Cập nhật vật tư ${supply.maVT}`
        : "Thêm vật tư mới";
    document.getElementById("editingMaVT").value = supply ? supply.maVT : "";

    const codeInput = document.getElementById("vtMaVT");
    codeInput.value = supply ? supply.maVT : generateNextCode("VT", DS_VatTu, "maVT");
    codeInput.readOnly = Boolean(supply);

    document.getElementById("vtNhom").value = supply ? supply.nhomVT || "Phim & Kính" : "Phim & Kính";
    document.getElementById("vtTenVT").value = supply ? supply.tenVT : "";
    populateSupplierSelect(supply ? supply.maNPP : DS_NhaPhanPhoi[0].maNPP);
    document.getElementById("vtDonVi").value = supply ? supply.donViTinh : "Bộ";
    document.getElementById("vtTonKho").value = supply ? supply.tonKho : 10;
    document.getElementById("vtMucToiThieu").value = supply ? supply.mucToiThieu : 3;
    document.getElementById("vtDonGia").value = supply ? supply.donGiaNhap : "";

    document.getElementById("supplyModal")?.classList.add("open");
}

function closeSupplyModal() {
    document.getElementById("supplyModal")?.classList.remove("open");
}

function openSupplierModal(supplier = null) {
    document.getElementById("supplierModalTitle").textContent = supplier
        ? `Cập nhật ${supplier.tenNPP}`
        : "Thêm nhà phân phối";
    document.getElementById("editingMaNPP").value = supplier ? supplier.maNPP : "";

    const codeInput = document.getElementById("nppMaNPP");
    codeInput.value = supplier ? supplier.maNPP : generateNextCode("NPP", DS_NhaPhanPhoi, "maNPP");
    codeInput.readOnly = Boolean(supplier);

    document.getElementById("nppTrangThai").value = supplier ? supplier.trangThai : "Đang hợp tác";
    document.getElementById("nppTen").value = supplier ? supplier.tenNPP : "";
    document.getElementById("nppLienHe").value = supplier ? supplier.nguoiLienHe || "" : "";
    document.getElementById("nppSdt").value = supplier ? supplier.sdt : "";
    document.getElementById("nppEmail").value = supplier ? supplier.email || "" : "";
    document.getElementById("nppDiaChi").value = supplier ? supplier.diaChi || "" : "";

    document.getElementById("supplierModal")?.classList.add("open");
}

function closeSupplierModal() {
    document.getElementById("supplierModal")?.classList.remove("open");
}

window.quickAdjustStock = function (maVT, delta) {
    const found = DS_VatTu.find(s => s.maVT === maVT);
    if (!found) return;
    found.tonKho = Math.max(0, (Number(found.tonKho) || 0) + delta);
    saveStorageData();
    renderTables();
};

window.editSupply = function (maVT) {
    const found = DS_VatTu.find(s => s.maVT === maVT);
    if (found) openSupplyModal(found);
};

window.deleteSupply = function (maVT) {
    if (!confirm(`Xóa vật tư ${maVT}?`)) return;
    DS_VatTu = DS_VatTu.filter(s => s.maVT !== maVT);
    saveStorageData();
    renderTables();
};

window.editSupplier = function (maNPP) {
    const found = DS_NhaPhanPhoi.find(npp => npp.maNPP === maNPP);
    if (found) openSupplierModal(found);
};

window.deleteSupplier = function (maNPP) {
    const hasLinkedSupplies = DS_VatTu.some(s => s.maNPP === maNPP);
    if (hasLinkedSupplies) {
        alert("Nhà phân phối này đang cung cấp vật tư trong kho. Hãy chuyển hoặc xóa vật tư liên kết trước.");
        return;
    }
    if (!confirm(`Xóa nhà phân phối ${maNPP}?`)) return;
    DS_NhaPhanPhoi = DS_NhaPhanPhoi.filter(npp => npp.maNPP !== maNPP);
    saveStorageData();
    renderTables();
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_VatTu.html";
    document.querySelectorAll(".sidebar-nav .nav-item[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const searchInput = document.getElementById("dashboardSearch");
    const adminNameDisplay = document.getElementById("adminNameDisplay");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã VT, tên vật tư, nhà phân phối, SĐT...";
        searchInput.addEventListener("input", renderTables);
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
    loadStorageData();
    renderTables();
    loadAdminHeader();

    document.getElementById("openAddSupplyBtn")?.addEventListener("click", () => openSupplyModal());
    document.getElementById("closeSupplyModal")?.addEventListener("click", closeSupplyModal);
    document.getElementById("cancelSupplyModal")?.addEventListener("click", closeSupplyModal);

    document.getElementById("openAddSupplierBtn")?.addEventListener("click", () => openSupplierModal());
    document.getElementById("closeSupplierModal")?.addEventListener("click", closeSupplierModal);
    document.getElementById("cancelSupplierModal")?.addEventListener("click", closeSupplierModal);

    document.getElementById("supplyModal")?.addEventListener("click", (e) => {
        if (e.target.id === "supplyModal") closeSupplyModal();
    });
    document.getElementById("supplierModal")?.addEventListener("click", (e) => {
        if (e.target.id === "supplierModal") closeSupplierModal();
    });

    document.getElementById("nppSdt")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.querySelectorAll("#supplyStockFilter .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#supplyStockFilter .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentStockFilter = btn.dataset.stock || "all";
            renderTables();
        });
    });

    document.getElementById("supplyForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const editingMaVT = document.getElementById("editingMaVT").value;
        const maVT = document.getElementById("vtMaVT").value.trim().toUpperCase();

        if (!editingMaVT && DS_VatTu.some(s => s.maVT === maVT)) {
            alert(`Mã vật tư ${maVT} đã tồn tại.`);
            return;
        }

        const payload = {
            maVT,
            tenVT: document.getElementById("vtTenVT").value.trim(),
            nhomVT: document.getElementById("vtNhom").value,
            maNPP: document.getElementById("vtMaNPP").value,
            donViTinh: document.getElementById("vtDonVi").value.trim(),
            tonKho: Math.max(0, parseInt(document.getElementById("vtTonKho").value, 10) || 0),
            mucToiThieu: Math.max(1, parseInt(document.getElementById("vtMucToiThieu").value, 10) || 1),
            donGiaNhap: Math.max(0, Number(document.getElementById("vtDonGia").value) || 0)
        };

        if (editingMaVT) {
            DS_VatTu = DS_VatTu.map(s => (s.maVT === editingMaVT ? payload : s));
        } else {
            DS_VatTu.unshift(payload);
        }

        saveStorageData();
        renderTables();
        closeSupplyModal();
    });

    document.getElementById("supplierForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const sdt = document.getElementById("nppSdt").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("nppSdt").focus();
            return;
        }

        const editingMaNPP = document.getElementById("editingMaNPP").value;
        const maNPP = document.getElementById("nppMaNPP").value.trim().toUpperCase();
        if (!editingMaNPP && DS_NhaPhanPhoi.some(npp => npp.maNPP === maNPP)) {
            alert(`Mã nhà phân phối ${maNPP} đã tồn tại.`);
            return;
        }

        const payload = {
            maNPP,
            tenNPP: document.getElementById("nppTen").value.trim(),
            nguoiLienHe: document.getElementById("nppLienHe").value.trim(),
            sdt,
            email: document.getElementById("nppEmail").value.trim(),
            diaChi: document.getElementById("nppDiaChi").value.trim(),
            trangThai: document.getElementById("nppTrangThai").value
        };

        if (editingMaNPP) {
            DS_NhaPhanPhoi = DS_NhaPhanPhoi.map(npp => (npp.maNPP === editingMaNPP ? payload : npp));
        } else {
            DS_NhaPhanPhoi.unshift(payload);
        }

        saveStorageData();
        renderTables();
        closeSupplierModal();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("adminSidebar");
        const openBtn = document.getElementById("openSidebarBtn");
        if (sidebar?.classList.contains("open") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("open");
        }
    });
});
