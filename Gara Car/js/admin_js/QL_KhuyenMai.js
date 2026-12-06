const STORAGE_PROMOS_KEY = "autogara_khuyenmai";

const DS_KhuyenMai_MacDinh = [
    {
        MaKM: "KM-HE2026",
        TenKM: "Chào hè rực rỡ - Làm sạch không gian xe",
        PhanTramGiam: 15.0,
        NgayBatDau: "2026-05-01T08:00:00",
        NgayKetThuc: "2026-06-30T23:59:59",
        TrangThai: "Đã kết thúc",
        MoTa: "Áp dụng cho gói vệ sinh nội thất và khoang máy."
    },
    {
        MaKM: "KM-T11",
        TenKM: "Chăm sóc xế yêu tháng 11",
        PhanTramGiam: 10.0,
        NgayBatDau: "2026-11-01T08:00:00",
        NgayKetThuc: "2026-11-30T23:59:59",
        TrangThai: "Đang diễn ra",
        MoTa: "Ưu đãi chung cho toàn bộ dịch vụ chăm sóc xe."
    },
    {
        MaKM: "KM-NEWBIE",
        TenKM: "Ưu đãi khách hàng lần đầu sử dụng dịch vụ",
        PhanTramGiam: 5.0,
        NgayBatDau: "2026-01-01T00:00:00",
        NgayKetThuc: "2026-12-31T23:59:59",
        TrangThai: "Đang diễn ra",
        MoTa: "Giảm trực tiếp trên hóa đơn dịch vụ đầu tiên."
    },
    {
        MaKM: "KM-BLACKFRIDAY",
        TenKM: "Black Friday - Giảm sốc Phủ Ceramic",
        PhanTramGiam: 25.5,
        NgayBatDau: "2026-11-20T00:00:00",
        NgayKetThuc: "2026-11-30T23:59:59",
        TrangThai: "Đang diễn ra",
        MoTa: "Áp dụng cho gói Phủ Ceramic Pro 9H."
    },
    {
        MaKM: "KM-TET2027",
        TenKM: "Tân trang xế cưng - Đón Tết Đinh Mùi",
        PhanTramGiam: 20.0,
        NgayBatDau: "2026-12-15T08:00:00",
        NgayKetThuc: "2027-01-25T23:59:59",
        TrangThai: "Sắp diễn ra",
        MoTa: "Áp dụng cho khách đặt lịch trước qua website."
    }
];

const STATUS_BADGE_MAP = {
    "Đang diễn ra": "status-done",
    "Sắp diễn ra": "status-waiting",
    "Đã kết thúc": "status-ended"
};

const NEXT_STATUS_MAP = {
    "Sắp diễn ra": "Đang diễn ra",
    "Đang diễn ra": "Đã kết thúc"
};

let DS_KhuyenMai = [];
let currentStatus = "all";

/**
 * Kiểm tra trạng thái đăng nhập quản trị; chuyển về DangNhap.html nếu chưa đăng nhập.
 */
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

function formatDateVN(dateStr) {
    if (!dateStr) return "-";
    const datePart = String(dateStr).split("T")[0];
    if (!datePart.includes("-")) return dateStr;
    const [year, month, day] = datePart.split("-");
    return `${day}/${month}/${year}`;
}

function toIsoDateInput(dateStr) {
    if (!dateStr) return "";
    return String(dateStr).split("T")[0];
}

function normalizePromoItem(item) {
    return {
        MaKM: String(item.MaKM || "").trim().toUpperCase(),
        TenKM: String(item.TenKM || "").trim(),
        PhanTramGiam: Number(item.PhanTramGiam) || 0,
        NgayBatDau: String(item.NgayBatDau || ""),
        NgayKetThuc: String(item.NgayKetThuc || ""),
        TrangThai: STATUS_BADGE_MAP[item.TrangThai] ? item.TrangThai : "Sắp diễn ra",
        MoTa: String(item.MoTa || "").trim()
    };
}

function savePromosStorage() {
    localStorage.setItem(STORAGE_PROMOS_KEY, JSON.stringify(DS_KhuyenMai));
}

/**
 * Nạp dữ liệu khuyến mãi từ localStorage hoặc khởi tạo từ ../data/KhuyenMai.json.
 */
function initPromosData() {
    const saved = localStorage.getItem(STORAGE_PROMOS_KEY);
    if (saved !== null) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                DS_KhuyenMai = parsed.map(normalizePromoItem);
                return Promise.resolve();
            }
        } catch {
            // Tiếp tục nạp lại từ JSON nếu dữ liệu localStorage bị lỗi
        }
    }

    return fetch("../data/KhuyenMai.json")
        .then(res => {
            if (!res.ok) throw new Error("Không tải được ../data/KhuyenMai.json");
            return res.json();
        })
        .then(data => {
            DS_KhuyenMai = Array.isArray(data) && data.length > 0
                ? data.map(normalizePromoItem)
                : DS_KhuyenMai_MacDinh.map(normalizePromoItem);
            savePromosStorage();
        })
        .catch(() => {
            DS_KhuyenMai = DS_KhuyenMai_MacDinh.map(normalizePromoItem);
            savePromosStorage();
        });
}

function updatePromoKpis() {
    const total = DS_KhuyenMai.length;
    const ongoing = DS_KhuyenMai.filter(p => p.TrangThai === "Đang diễn ra").length;
    const upcoming = DS_KhuyenMai.filter(p => p.TrangThai === "Sắp diễn ra").length;
    const maxDiscount = DS_KhuyenMai.reduce((max, p) => Math.max(max, Number(p.PhanTramGiam) || 0), 0);

    document.getElementById("kpiTotalPromos").textContent = String(total);
    document.getElementById("kpiOngoingPromos").textContent = String(ongoing);
    document.getElementById("kpiUpcomingPromos").textContent = String(upcoming);
    document.getElementById("kpiMaxDiscount").textContent = `${maxDiscount}%`;
}

function renderPromosTable() {
    const tbody = document.getElementById("promosTableBody");
    if (!tbody) return;

    const keyword = (document.getElementById("dashboardSearch")?.value || "").trim().toLowerCase();

    const filtered = DS_KhuyenMai.filter(promo => {
        const matchStatus = currentStatus === "all" || promo.TrangThai === currentStatus;
        const matchKeyword =
            !keyword ||
            (promo.MaKM || "").toLowerCase().includes(keyword) ||
            (promo.TenKM || "").toLowerCase().includes(keyword) ||
            String(promo.PhanTramGiam).includes(keyword) ||
            (promo.TrangThai || "").toLowerCase().includes(keyword);
        return matchStatus && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy chương trình khuyến mãi phù hợp.
                </td>
            </tr>
        `;
        updatePromoKpis();
        return;
    }

    tbody.innerHTML = filtered
        .map(promo => {
            const statusClass = STATUS_BADGE_MAP[promo.TrangThai] || "status-ended";
            const nextStatus = NEXT_STATUS_MAP[promo.TrangThai];
            const advanceBtn = nextStatus
                ? `<button type="button" class="btn-icon-pill advance" title="Chuyển sang: ${escapeHtml(nextStatus)}" onclick="advancePromoStatus('${escapeHtml(promo.MaKM)}')">
                        <i class="fas fa-arrow-right"></i>
                   </button>`
                : "";

            return `
                <tr>
                    <td><strong>${escapeHtml(promo.MaKM)}</strong></td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(promo.TenKM)}</strong>
                            ${promo.MoTa ? `<span class="sub-meta">${escapeHtml(promo.MoTa)}</span>` : ""}
                        </div>
                    </td>
                    <td><span class="discount-pill">GIẢM ${escapeHtml(promo.PhanTramGiam)}%</span></td>
                    <td>
                        <div class="stack-cell">
                            <span>Từ ${escapeHtml(formatDateVN(promo.NgayBatDau))}</span>
                            <span class="sub-meta">Đến ${escapeHtml(formatDateVN(promo.NgayKetThuc))}</span>
                        </div>
                    </td>
                    <td><span class="status-badge ${statusClass}">${escapeHtml(promo.TrangThai)}</span></td>
                    <td>
                        <div class="row-actions">
                            <button type="button" class="btn-icon-pill" title="Xem chi tiết" onclick="viewPromoDetail('${escapeHtml(promo.MaKM)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${advanceBtn}
                            <button type="button" class="btn-icon-pill" title="Sửa khuyến mãi" onclick="editPromo('${escapeHtml(promo.MaKM)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="btn-icon-pill delete" title="Xóa khuyến mãi" onclick="deletePromo('${escapeHtml(promo.MaKM)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    updatePromoKpis();
}

function openPromoModal(promo = null) {
    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("promoModalTitle").textContent = promo
        ? `Cập nhật khuyến mãi ${promo.MaKM}`
        : "Tạo khuyến mãi mới";
    document.getElementById("editingMaKM").value = promo ? promo.MaKM : "";

    const codeInput = document.getElementById("kmMaKM");
    codeInput.value = promo ? promo.MaKM : `KM-${Math.floor(100 + Math.random() * 900)}`;
    codeInput.readOnly = Boolean(promo);

    document.getElementById("kmPhanTram").value = promo ? promo.PhanTramGiam : 10;
    document.getElementById("kmTenKM").value = promo ? promo.TenKM : "";
    document.getElementById("kmNgayBatDau").value = promo ? toIsoDateInput(promo.NgayBatDau) : todayIso;
    document.getElementById("kmNgayKetThuc").value = promo ? toIsoDateInput(promo.NgayKetThuc) : "";
    document.getElementById("kmTrangThai").value = promo ? promo.TrangThai : "Đang diễn ra";
    document.getElementById("kmMoTa").value = promo ? promo.MoTa || "" : "";

    document.getElementById("promoModal")?.classList.add("open");
}

function closePromoModal() {
    document.getElementById("promoModal")?.classList.remove("open");
}

function closePromoDetailModal() {
    document.getElementById("promoDetailModal")?.classList.remove("open");
}

window.viewPromoDetail = function (maKM) {
    const promo = DS_KhuyenMai.find(p => p.MaKM === maKM);
    if (!promo) return;

    const statusClass = STATUS_BADGE_MAP[promo.TrangThai] || "status-ended";
    const statuses = ["Đang diễn ra", "Sắp diễn ra", "Đã kết thúc"];

    document.getElementById("promoDetailTitle").textContent = `Chi tiết khuyến mãi ${promo.MaKM}`;
    document.getElementById("promoDetailBody").innerHTML = `
        <div class="detail-grid">
            <div class="detail-item full">
                <span class="detail-label">Tên chương trình</span>
                <span class="detail-value">${escapeHtml(promo.TenKM)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Mức ưu đãi</span>
                <span class="discount-pill">GIẢM ${escapeHtml(promo.PhanTramGiam)}%</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Trạng thái hiện tại</span>
                <div><span class="status-badge ${statusClass}">${escapeHtml(promo.TrangThai)}</span></div>
            </div>
            <div class="detail-item">
                <span class="detail-label">Ngày bắt đầu</span>
                <span class="detail-value">${escapeHtml(formatDateVN(promo.NgayBatDau))}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Ngày kết thúc</span>
                <span class="detail-value">${escapeHtml(formatDateVN(promo.NgayKetThuc))}</span>
            </div>
            <div class="detail-item full">
                <span class="detail-label">Điều kiện / Ghi chú áp dụng</span>
                <span class="detail-value">${escapeHtml(promo.MoTa || "Không có ghi chú bổ sung")}</span>
            </div>
            <div class="detail-item full">
                <span class="detail-label">Cập nhật nhanh trạng thái</span>
                <div class="status-quick-actions">
                    ${statuses.map(st => `
                        <button type="button" class="filter-pill ${promo.TrangThai === st ? "active" : ""}" onclick="setPromoStatus('${escapeHtml(promo.MaKM)}', '${escapeHtml(st)}')">
                            ${escapeHtml(st)}
                        </button>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    document.getElementById("promoDetailModal")?.classList.add("open");
};

window.setPromoStatus = function (maKM, newStatus) {
    const found = DS_KhuyenMai.find(p => p.MaKM === maKM);
    if (!found) return;

    found.TrangThai = newStatus;
    savePromosStorage();
    renderPromosTable();
    window.viewPromoDetail(maKM);
};

window.advancePromoStatus = function (maKM) {
    const found = DS_KhuyenMai.find(p => p.MaKM === maKM);
    if (!found) return;
    const nextStatus = NEXT_STATUS_MAP[found.TrangThai];
    if (!nextStatus) return;

    found.TrangThai = nextStatus;
    savePromosStorage();
    renderPromosTable();
};

window.editPromo = function (maKM) {
    const found = DS_KhuyenMai.find(p => p.MaKM === maKM);
    if (found) openPromoModal(found);
};

window.deletePromo = function (maKM) {
    if (!confirm(`Xóa chương trình khuyến mãi ${maKM}?`)) return;
    DS_KhuyenMai = DS_KhuyenMai.filter(p => p.MaKM !== maKM);
    savePromosStorage();
    renderPromosTable();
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_KhuyenMai.html";
    document.querySelectorAll(".sidebar-nav .nav-item[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const searchInput = document.getElementById("dashboardSearch");
    const adminNameDisplay = document.getElementById("adminNameDisplay");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã KM, tên chương trình, mức giảm...";
        searchInput.addEventListener("input", renderPromosTable);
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
    initPromosData().then(() => {
        renderPromosTable();
    });
    loadAdminHeader();

    document.getElementById("openAddPromoBtn")?.addEventListener("click", () => openPromoModal());
    document.getElementById("closePromoModal")?.addEventListener("click", closePromoModal);
    document.getElementById("cancelPromoModal")?.addEventListener("click", closePromoModal);

    document.getElementById("closePromoDetailModal")?.addEventListener("click", closePromoDetailModal);
    document.getElementById("closePromoDetailFooter")?.addEventListener("click", closePromoDetailModal);

    document.getElementById("promoModal")?.addEventListener("click", (e) => {
        if (e.target.id === "promoModal") closePromoModal();
    });
    document.getElementById("promoDetailModal")?.addEventListener("click", (e) => {
        if (e.target.id === "promoDetailModal") closePromoDetailModal();
    });

    document.querySelectorAll("#promoFilterGroup .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#promoFilterGroup .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentStatus = btn.dataset.status || "all";
            renderPromosTable();
        });
    });

    document.getElementById("promoForm")?.addEventListener("submit", (e) => {
        e.preventDefault();

        const editingMaKM = document.getElementById("editingMaKM").value;
        const maKM = document.getElementById("kmMaKM").value.trim().toUpperCase();
        const ngayBatDau = document.getElementById("kmNgayBatDau").value;
        const ngayKetThuc = document.getElementById("kmNgayKetThuc").value;
        const phanTram = Number(document.getElementById("kmPhanTram").value);

        if (!editingMaKM && DS_KhuyenMai.some(p => p.MaKM === maKM)) {
            alert(`Mã khuyến mãi ${maKM} đã tồn tại.`);
            return;
        }

        if (ngayBatDau && ngayKetThuc && ngayKetThuc < ngayBatDau) {
            alert("Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.");
            document.getElementById("kmNgayKetThuc").focus();
            return;
        }

        if (Number.isNaN(phanTram) || phanTram <= 0 || phanTram > 100) {
            alert("Phần trăm giảm giá phải nằm trong khoảng từ 0.5% đến 100%.");
            return;
        }

        const payload = normalizePromoItem({
            MaKM: maKM,
            TenKM: document.getElementById("kmTenKM").value,
            PhanTramGiam: phanTram,
            NgayBatDau: `${ngayBatDau}T08:00:00`,
            NgayKetThuc: `${ngayKetThuc}T23:59:59`,
            TrangThai: document.getElementById("kmTrangThai").value,
            MoTa: document.getElementById("kmMoTa").value
        });

        if (editingMaKM) {
            DS_KhuyenMai = DS_KhuyenMai.map(p => (p.MaKM === editingMaKM ? payload : p));
        } else {
            DS_KhuyenMai.unshift(payload);
        }

        savePromosStorage();
        renderPromosTable();
        closePromoModal();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("adminSidebar");
        const openBtn = document.getElementById("openSidebarBtn");
        if (sidebar?.classList.contains("open") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("open");
        }
    });
});
