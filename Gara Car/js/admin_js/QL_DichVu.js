const STORAGE_SERVICES_KEY = "autogara_dichvu";

const DS_DichVu_MacDinh = [
    {
        maDV: "DV01",
        tenDV: "Rửa xe chi tiết (Detailing)",
        hinhAnh: "images/do-xe-Vinfast-VF3.jpg",
        moTa: "Làm sạch sâu thân vỏ và nội thất cơ bản bằng quy trình chuẩn.",
        chiTietMoTa: "Sử dụng phương pháp rửa 3 xô để chống xước dăm. Quy trình bao gồm: ủ bọt tuyết làm mềm chất bẩn, cọ mâm lốp chi tiết, rửa bằng găng tay cừu, hút bụi nội thất và lau khô bằng khăn Microfiber màng mềm.",
        vatTuDiKem: ["Dung dịch Sonax", "Khăn Microfiber", "Cọ mềm chuyên dụng"],
        gia: 300000,
        trangThai: "Đang cung cấp"
    },
    {
        maDV: "DV02",
        tenDV: "Dán phim cách nhiệt 3M Crystalline",
        hinhAnh: "images/Do-den-tran-sao-cho-xe-o-to.jpg",
        moTa: "Cản tia UV 99%, chống nóng hiệu quả và bảo vệ sự riêng tư.",
        chiTietMoTa: "Thi công trong phòng kín máy lạnh để tránh bụi. Cắt phim bằng máy CNC chính xác tuyệt đối. Phim 3M quang học 200 lớp giúp loại bỏ năng lượng mặt trời tối đa.",
        vatTuDiKem: ["Cuộn phim 3M Crystalline", "Dung dịch vệ sinh kính", "Dụng cụ vuốt phim"],
        gia: 8500000,
        trangThai: "Đang cung cấp"
    },
    {
        maDV: "DV03",
        tenDV: "Vệ sinh nội thất toàn diện",
        hinhAnh: "images/doi-mau-noi-that-do-noi-that-xe-oto.jpg",
        moTa: "Phục hồi không gian khoang lái, khử mùi và diệt khuẩn.",
        chiTietMoTa: "Làm sạch trần nỉ, tapi cửa, taplo, dưỡng da ghế và xông hơi khử mùi sinh học.",
        vatTuDiKem: ["Dung dịch làm sạch 3M", "Kem dưỡng da ghế cao cấp", "Dung dịch xông màng sinh học"],
        gia: 1500000,
        trangThai: "Đang cung cấp"
    }
];

let DS_DichVu = [];
let currentFilter = "all";
let currentDetailMaDV = "";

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

function formatPriceVND(price) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND"
    }).format(Number(price) || 0);
}

/**
 * Chuyển đường dẫn ảnh tương đối từ gốc (images/...) sang ../images/... cho trang trong admin/.
 */
function resolveAdminImagePath(path) {
    const clean = String(path || "").trim();
    if (!clean) return "../images/banner.jpg";
    if (/^(https?:\/\/|\.\.\/|\/|data:)/i.test(clean)) return clean;
    return `../${clean}`;
}

function normalizeServiceItem(item) {
    return {
        maDV: String(item.maDV || "").trim(),
        tenDV: String(item.tenDV || "").trim(),
        hinhAnh: String(item.hinhAnh || "images/banner.jpg").trim(),
        moTa: String(item.moTa || "").trim(),
        chiTietMoTa: String(item.chiTietMoTa || "").trim(),
        vatTuDiKem: Array.isArray(item.vatTuDiKem)
            ? item.vatTuDiKem.map(v => String(v).trim()).filter(Boolean)
            : [],
        gia: Number(item.gia) || 0,
        trangThai: item.trangThai === "Tạm ngưng" ? "Tạm ngưng" : "Đang cung cấp"
    };
}

function saveServicesStorage() {
    localStorage.setItem(STORAGE_SERVICES_KEY, JSON.stringify(DS_DichVu));
}

/**
 * Nạp danh sách dịch vụ từ localStorage hoặc khởi tạo từ ../data/dichvu.json.
 */
function initServicesData() {
    const saved = localStorage.getItem(STORAGE_SERVICES_KEY);
    if (saved !== null) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                DS_DichVu = parsed.map(normalizeServiceItem);
                return Promise.resolve();
            }
        } catch {
            // Tiếp tục nạp lại từ JSON nếu dữ liệu localStorage lỗi
        }
    }

    return fetch("../data/dichvu.json")
        .then(res => {
            if (!res.ok) throw new Error("Không tải được ../data/dichvu.json");
            return res.json();
        })
        .then(data => {
            DS_DichVu = Array.isArray(data) && data.length > 0
                ? data.map(normalizeServiceItem)
                : DS_DichVu_MacDinh.map(normalizeServiceItem);
            saveServicesStorage();
        })
        .catch(() => {
            DS_DichVu = DS_DichVu_MacDinh.map(normalizeServiceItem);
            saveServicesStorage();
        });
}

function generateNextServiceCode() {
    let maxNum = 0;
    DS_DichVu.forEach(item => {
        const num = parseInt(String(item.maDV || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `DV${String(maxNum + 1).padStart(2, "0")}`;
}

function updateServiceKpis() {
    const total = DS_DichVu.length;
    const activeCount = DS_DichVu.filter(s => s.trangThai === "Đang cung cấp").length;
    const premiumCount = DS_DichVu.filter(s => Number(s.gia) > 5000000).length;
    const avgPrice = total > 0
        ? Math.round(DS_DichVu.reduce((sum, s) => sum + (Number(s.gia) || 0), 0) / total)
        : 0;

    document.getElementById("kpiTotalServices").textContent = String(total);
    document.getElementById("kpiActiveServices").textContent = String(activeCount);
    document.getElementById("kpiAvgPrice").textContent = formatPriceVND(avgPrice);
    document.getElementById("kpiPremiumServices").textContent = String(premiumCount);
}

function matchesPriceOrStatusFilter(service) {
    const price = Number(service.gia) || 0;
    if (currentFilter === "under-1m") return price < 1000000;
    if (currentFilter === "1m-5m") return price >= 1000000 && price <= 5000000;
    if (currentFilter === "5m-10m") return price > 5000000 && price <= 10000000;
    if (currentFilter === "over-10m") return price > 10000000;
    if (currentFilter === "paused") return service.trangThai === "Tạm ngưng";
    return true;
}

function renderServicesTable() {
    const tbody = document.getElementById("servicesTableBody");
    if (!tbody) return;

    const keyword = (document.getElementById("dashboardSearch")?.value || "").trim().toLowerCase();

    const filtered = DS_DichVu.filter(service => {
        if (!matchesPriceOrStatusFilter(service)) return false;
        if (!keyword) return true;

        const materialJoined = (service.vatTuDiKem || []).join(" ").toLowerCase();
        return (
            (service.maDV || "").toLowerCase().includes(keyword) ||
            (service.tenDV || "").toLowerCase().includes(keyword) ||
            (service.moTa || "").toLowerCase().includes(keyword) ||
            materialJoined.includes(keyword)
        );
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy dịch vụ phù hợp.
                </td>
            </tr>
        `;
        updateServiceKpis();
        return;
    }

    tbody.innerHTML = filtered
        .map(service => {
            const imgSrc = resolveAdminImagePath(service.hinhAnh);
            const statusClass = service.trangThai === "Đang cung cấp" ? "status-done" : "status-paused";
            const materialsHtml = (service.vatTuDiKem || []).length > 0
                ? service.vatTuDiKem
                    .slice(0, 3)
                    .map(mat => `<span class="material-tag">${escapeHtml(mat)}</span>`)
                    .join("")
                : `<span class="sub-meta">Không kèm vật tư</span>`;

            const toggleTitle = service.trangThai === "Đang cung cấp" ? "Tạm ngưng dịch vụ" : "Mở lại dịch vụ";

            return `
                <tr>
                    <td><strong>${escapeHtml(service.maDV)}</strong></td>
                    <td>
                        <div class="service-info-cell">
                            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(service.tenDV)}" class="service-thumb" onerror="this.src='../images/banner.jpg'">
                            <div class="stack-cell">
                                <strong>${escapeHtml(service.tenDV)}</strong>
                                <span class="sub-meta service-desc-line">${escapeHtml(service.moTa)}</span>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div class="material-tags">${materialsHtml}</div>
                    </td>
                    <td><span class="price-text">${escapeHtml(formatPriceVND(service.gia))}</span></td>
                    <td><span class="status-badge ${statusClass}">${escapeHtml(service.trangThai)}</span></td>
                    <td>
                        <div class="row-actions">
                            <button type="button" class="btn-icon-pill" title="Xem chi tiết" onclick="viewServiceDetail('${escapeHtml(service.maDV)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button type="button" class="btn-icon-pill" title="Sửa dịch vụ" onclick="editService('${escapeHtml(service.maDV)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="btn-icon-pill toggle" title="${toggleTitle}" onclick="toggleServiceStatus('${escapeHtml(service.maDV)}')">
                                <i class="fas fa-power-off"></i>
                            </button>
                            <button type="button" class="btn-icon-pill delete" title="Xóa dịch vụ" onclick="deleteService('${escapeHtml(service.maDV)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    updateServiceKpis();
}

function openServiceModal(service = null) {
    document.getElementById("serviceModalTitle").textContent = service
        ? `Cập nhật dịch vụ ${service.maDV}`
        : "Thêm dịch vụ mới";
    document.getElementById("editingMaDV").value = service ? service.maDV : "";

    const codeInput = document.getElementById("dvMaDV");
    codeInput.value = service ? service.maDV : generateNextServiceCode();
    codeInput.readOnly = Boolean(service);

    document.getElementById("dvGia").value = service ? service.gia : "";
    document.getElementById("dvTenDV").value = service ? service.tenDV : "";
    document.getElementById("dvHinhAnh").value = service ? service.hinhAnh : "images/banner.jpg";
    document.getElementById("dvTrangThai").value = service ? service.trangThai : "Đang cung cấp";
    document.getElementById("dvMoTa").value = service ? service.moTa : "";
    document.getElementById("dvVatTu").value = service ? (service.vatTuDiKem || []).join(", ") : "";
    document.getElementById("dvChiTietMoTa").value = service ? service.chiTietMoTa : "";

    document.getElementById("serviceModal")?.classList.add("open");
}

function closeServiceModal() {
    document.getElementById("serviceModal")?.classList.remove("open");
}

function closeServiceDetailModal() {
    document.getElementById("serviceDetailModal")?.classList.remove("open");
}

window.viewServiceDetail = function (maDV) {
    const service = DS_DichVu.find(s => s.maDV === maDV);
    if (!service) return;

    currentDetailMaDV = service.maDV;
    const statusClass = service.trangThai === "Đang cung cấp" ? "status-done" : "status-paused";
    const imgSrc = resolveAdminImagePath(service.hinhAnh);
    const materialsHtml = (service.vatTuDiKem || []).length > 0
        ? service.vatTuDiKem.map(m => `<span class="material-tag">${escapeHtml(m)}</span>`).join("")
        : `<span class="sub-meta">Không có vật tư đi kèm</span>`;

    document.getElementById("serviceDetailTitle").textContent = `Chi tiết dịch vụ ${service.maDV}`;
    document.getElementById("serviceDetailBody").innerHTML = `
        <div class="detail-hero">
            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(service.tenDV)}" onerror="this.src='../images/banner.jpg'">
            <div class="detail-grid">
                <div class="detail-item full">
                    <span class="detail-label">Tên dịch vụ</span>
                    <span class="detail-value">${escapeHtml(service.tenDV)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Đơn giá niêm yết</span>
                    <span class="detail-value price-text">${escapeHtml(formatPriceVND(service.gia))}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Trạng thái</span>
                    <div><span class="status-badge ${statusClass}">${escapeHtml(service.trangThai)}</span></div>
                </div>
            </div>
        </div>
        <div class="detail-grid">
            <div class="detail-item full">
                <span class="detail-label">Mô tả ngắn</span>
                <span class="detail-value">${escapeHtml(service.moTa || "-")}</span>
            </div>
            <div class="detail-item full">
                <span class="detail-label">Vật tư đi kèm</span>
                <div class="material-tags" style="max-width:none;margin-top:4px;">${materialsHtml}</div>
            </div>
            <div class="detail-item full">
                <span class="detail-label">Quy trình &amp; chi tiết thi công</span>
                <span style="font-size:14px;color:#444;line-height:1.6;">${escapeHtml(service.chiTietMoTa || "Chưa cập nhật mô tả chi tiết.")}</span>
            </div>
        </div>
    `;

    document.getElementById("serviceDetailModal")?.classList.add("open");
};

window.editService = function (maDV) {
    const found = DS_DichVu.find(s => s.maDV === maDV);
    if (found) openServiceModal(found);
};

window.toggleServiceStatus = function (maDV) {
    const found = DS_DichVu.find(s => s.maDV === maDV);
    if (!found) return;

    found.trangThai = found.trangThai === "Đang cung cấp" ? "Tạm ngưng" : "Đang cung cấp";
    saveServicesStorage();
    renderServicesTable();
};

window.deleteService = function (maDV) {
    if (!confirm(`Xóa dịch vụ ${maDV}?`)) return;
    DS_DichVu = DS_DichVu.filter(s => s.maDV !== maDV);
    saveServicesStorage();
    renderServicesTable();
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_DichVu.html";
    document.querySelectorAll(".sidebar-nav .nav-item[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const searchInput = document.getElementById("dashboardSearch");
    const adminNameDisplay = document.getElementById("adminNameDisplay");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã DV, tên dịch vụ, mô tả, vật tư...";
        searchInput.addEventListener("input", renderServicesTable);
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
    initServicesData().then(() => {
        renderServicesTable();
    });
    loadAdminHeader();

    document.getElementById("openAddServiceBtn")?.addEventListener("click", () => openServiceModal());
    document.getElementById("closeServiceModal")?.addEventListener("click", closeServiceModal);
    document.getElementById("cancelServiceModal")?.addEventListener("click", closeServiceModal);

    document.getElementById("closeServiceDetailModal")?.addEventListener("click", closeServiceDetailModal);
    document.getElementById("closeServiceDetailFooter")?.addEventListener("click", closeServiceDetailModal);
    document.getElementById("editFromDetailBtn")?.addEventListener("click", () => {
        const maDV = currentDetailMaDV;
        closeServiceDetailModal();
        if (maDV) window.editService(maDV);
    });

    document.getElementById("serviceModal")?.addEventListener("click", (e) => {
        if (e.target.id === "serviceModal") closeServiceModal();
    });
    document.getElementById("serviceDetailModal")?.addEventListener("click", (e) => {
        if (e.target.id === "serviceDetailModal") closeServiceDetailModal();
    });

    document.querySelectorAll("#serviceFilterGroup .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#serviceFilterGroup .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter || "all";
            renderServicesTable();
        });
    });

    document.getElementById("serviceForm")?.addEventListener("submit", (e) => {
        e.preventDefault();

        const editingMaDV = document.getElementById("editingMaDV").value;
        const maDV = document.getElementById("dvMaDV").value.trim().toUpperCase();
        if (!editingMaDV && DS_DichVu.some(s => s.maDV === maDV)) {
            alert(`Mã dịch vụ ${maDV} đã tồn tại.`);
            return;
        }

        const vatTuRaw = document.getElementById("dvVatTu").value;
        const vatTuDiKem = vatTuRaw
            .split(",")
            .map(item => item.trim())
            .filter(Boolean);

        const payload = normalizeServiceItem({
            maDV,
            tenDV: document.getElementById("dvTenDV").value,
            hinhAnh: document.getElementById("dvHinhAnh").value || "images/banner.jpg",
            moTa: document.getElementById("dvMoTa").value,
            chiTietMoTa: document.getElementById("dvChiTietMoTa").value,
            vatTuDiKem,
            gia: Number(document.getElementById("dvGia").value) || 0,
            trangThai: document.getElementById("dvTrangThai").value
        });

        if (editingMaDV) {
            DS_DichVu = DS_DichVu.map(s => (s.maDV === editingMaDV ? payload : s));
        } else {
            DS_DichVu.unshift(payload);
        }

        saveServicesStorage();
        renderServicesTable();
        closeServiceModal();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("adminSidebar");
        const openBtn = document.getElementById("openSidebarBtn");
        if (sidebar?.classList.contains("open") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("open");
        }
    });
});
