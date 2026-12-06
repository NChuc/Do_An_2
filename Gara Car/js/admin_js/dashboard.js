const DS_LichHen = [
    {
        maLich: "LH001",
        khachHang: "Nguyễn Minh Tuấn",
        bienSo: "30H-482.19",
        dichVu: "Dán phim cách nhiệt 3M Crystalline",
        thoiGian: "08:30 - Hôm nay",
        trangThai: "Đang thực hiện"
    },
    {
        maLich: "LH002",
        khachHang: "Trần Thu Hà",
        bienSo: "29K-159.84",
        dichVu: "Rửa xe chi tiết (Detailing)",
        thoiGian: "09:45 - Hôm nay",
        trangThai: "Chờ xác nhận"
    },
    {
        maLich: "LH003",
        khachHang: "Lê Hoàng Nam",
        bienSo: "89A-204.67",
        dichVu: "Vệ sinh nội thất toàn diện",
        thoiGian: "11:00 - Hôm nay",
        trangThai: "Hoàn tất"
    },
    {
        maLich: "LH004",
        khachHang: "Phạm Quốc Bảo",
        bienSo: "30G-771.05",
        dichVu: "Tẩy ố mốc kính xe",
        thoiGian: "14:00 - Hôm nay",
        trangThai: "Chờ xác nhận"
    },
    {
        maLich: "LH005",
        khachHang: "Đỗ Lan Hương",
        bienSo: "15A-612.90",
        dichVu: "Độ cửa hít tự động",
        thoiGian: "15:30 - Hôm nay",
        trangThai: "Đang thực hiện"
    }
];

function checkAdminAuth() {
    const isLoggedIn = localStorage.getItem("isAdminLoggedIn");
    if (isLoggedIn !== "true") {
        window.location.href = "DangNhap.html";
    }
}

function getStatusBadgeClass(status) {
    if (status === "Hoàn tất") return "status-done";
    if (status === "Đang thực hiện") return "status-doing";
    return "status-waiting";
}

function renderRecentBookings(list) {
    const tbody = document.getElementById("recentBookingsBody");
    if (!tbody) return;

    if (!list || list.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy lịch hẹn phù hợp.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = list.map(item => `
        <tr>
            <td><strong>${item.maLich}</strong></td>
            <td>${item.khachHang}</td>
            <td>${item.bienSo}</td>
            <td>${item.dichVu}</td>
            <td>${item.thoiGian}</td>
            <td><span class="status-badge ${getStatusBadgeClass(item.trangThai)}">${item.trangThai}</span></td>
        </tr>
    `).join("");
}


function loadAdminHeader() {
    const placeholder = document.getElementById("header");
    if (!placeholder) {
        initAdminHeader();
        return Promise.resolve();
    }

    return fetch("../includes/header_adm.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Không thể tải ../includes/header_adm.html");
            }
            return response.text();
        })
        .then(html => {
            placeholder.innerHTML = html;
            initAdminHeader();
        })
        .catch(error => {
            console.error("Lỗi tải header quản trị:", error);
            initAdminHeader();
        });
}

document.addEventListener("DOMContentLoaded", () => {
    checkAdminAuth();

    const sidebar = document.getElementById("adminSidebar");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const filterButtons = document.querySelectorAll("#statusFilterGroup .filter-pill");

    closeSidebarBtn?.addEventListener("click", () => {
        sidebar?.classList.remove("open");
    });

    // Đóng sidebar khi bấm ra ngoài trên màn hình nhỏ
    document.addEventListener("click", (e) => {
        if (!sidebar || !sidebar.classList.contains("open")) return;
        const openBtn = document.getElementById("openSidebarBtn");
        if (!sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("open");
        }
    });

    logoutBtn?.addEventListener("click", () => {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("adminUsername");
        window.location.href = "DangNhap.html";
    });

    let currentStatus = "all";

    function filterDashboardBookings() {
        const searchInput = document.getElementById("dashboardSearch");
        const keyword = (searchInput?.value || "").trim().toLowerCase();

        const filtered = DS_LichHen.filter(item => {
            const matchStatus = currentStatus === "all" || item.trangThai === currentStatus;
            const matchKeyword =
                !keyword ||
                item.maLich.toLowerCase().includes(keyword) ||
                item.khachHang.toLowerCase().includes(keyword) ||
                item.bienSo.toLowerCase().includes(keyword) ||
                item.dichVu.toLowerCase().includes(keyword);

            return matchStatus && matchKeyword;
        });

        renderRecentBookings(filtered);
    }

    window.onDashboardFilter = filterDashboardBookings;

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentStatus = btn.dataset.status || "all";
            filterDashboardBookings();
        });
    });

    renderRecentBookings(DS_LichHen);
    loadAdminHeader();
});

function initAdminHeader() {
    const placeholder = document.getElementById("header");
    const adminMain = document.getElementById("adminMain");
    const sidebar = document.getElementById("adminSidebar");
    const topbar = placeholder?.querySelector(".admin-topbar");

    // Đặt sidebar và phần nội dung chính (#adminMain) đúng thứ tự trong .admin-layout
    if (placeholder && adminMain && topbar) {
        adminMain.insertBefore(topbar, adminMain.firstChild);
        placeholder.replaceWith(sidebar);
    }

    const currentPage = window.location.pathname.split("/").pop() || "dashboard.html";
    document.querySelectorAll(".sidebar-nav .nav-item[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const searchInput = document.getElementById("dashboardSearch");
    const adminNameDisplay = document.getElementById("adminNameDisplay");

    const savedAdmin = localStorage.getItem("adminUsername");
    if (adminNameDisplay && savedAdmin) {
        adminNameDisplay.textContent = savedAdmin;
    }

    openSidebarBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        sidebar?.classList.add("open");
    });

    closeSidebarBtn?.addEventListener("click", () => {
        sidebar?.classList.remove("open");
    });

    logoutBtn?.addEventListener("click", () => {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("adminUsername");
        window.location.href = "DangNhap.html";
    });

    if (searchInput && typeof window.onDashboardFilter === "function") {
        searchInput.addEventListener("input", window.onDashboardFilter);
    }
}