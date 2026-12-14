// =========================================
// CONSTANTS & SAMPLE DATA
// =========================================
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

// =========================================
// AUTH & HELPERS
// =========================================
function kiem_tra_dang_nhap_qt() {
    const isLoggedIn = localStorage.getItem("isAdminLoggedIn");
    if (isLoggedIn !== "true") {
        window.location.href = "DangNhap.html";
    }
}

function lay_class_nhan_trang_thai(status) {
    if (status === "Hoàn tất") return "trang_thai_hoan_tat";
    if (status === "Đang thực hiện") return "trang_thai_dang_lam";
    return "trang_thai_cho";
}

// =========================================
// RENDER
// =========================================
function hien_thi_lich_hen_gan_day(list) {
    const tbody = document.getElementById("than_bang_lich_hen_gan_day");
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
            <td><span class="nhan_trang_thai ${lay_class_nhan_trang_thai(item.trangThai)}">${item.trangThai}</span></td>
        </tr>
    `).join("");
}


// =========================================
// ADMIN LAYOUT (SIDEBAR & TOPBAR)
// =========================================
function khoi_tao_dau_trang_qt() {
    const placeholder = document.getElementById("vung_dau_trang");
    const adminMain = document.getElementById("khung_chinh_qt");
    const sidebar = document.getElementById("thanh_ben_qt");
    const topbar = placeholder?.querySelector(".thanh_tren_qt");

    // Đặt sidebar và phần nội dung chính (#adminMain) đúng thứ tự trong .admin-layout
    if (placeholder && adminMain && topbar) {
        adminMain.insertBefore(topbar, adminMain.firstChild);
        placeholder.replaceWith(sidebar);
    }

    const currentPage = window.location.pathname.split("/").pop() || "dashboard.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(link => {
        link.classList.toggle("dang_chon", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("nut_mo_thanh_ben");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const searchInput = document.getElementById("o_tim_kiem_tong_quan");
    const adminNameDisplay = document.getElementById("ten_hien_thi_qt");

    const savedAdmin = localStorage.getItem("adminUsername");
    if (adminNameDisplay && savedAdmin) {
        adminNameDisplay.textContent = savedAdmin;
    }

    openSidebarBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        sidebar?.classList.add("dang_mo");
    });

    closeSidebarBtn?.addEventListener("click", () => {
        sidebar?.classList.remove("dang_mo");
    });

    logoutBtn?.addEventListener("click", () => {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("adminUsername");
        window.location.href = "DangNhap.html";
    });

    if (searchInput && typeof window.xu_ly_loc_tong_quan === "function") {
        searchInput.addEventListener("input", window.xu_ly_loc_tong_quan);
    }
}

function tai_dau_trang_qt() {
    const placeholder = document.getElementById("vung_dau_trang");
    if (!placeholder) {
        khoi_tao_dau_trang_qt();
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
            khoi_tao_dau_trang_qt();
        })
        .catch(error => {
            console.error("Lỗi tải header quản trị:", error);
            khoi_tao_dau_trang_qt();
        });
}

document.addEventListener("DOMContentLoaded", () => {
    kiem_tra_dang_nhap_qt();

    const sidebar = document.getElementById("thanh_ben_qt");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const filterButtons = document.querySelectorAll("#nhom_loc_trang_thai .nut_loc");

    closeSidebarBtn?.addEventListener("click", () => {
        sidebar?.classList.remove("dang_mo");
    });

    // Đóng sidebar khi bấm ra ngoài trên màn hình nhỏ
    document.addEventListener("click", (e) => {
        if (!sidebar || !sidebar.classList.contains("dang_mo")) return;
        const openBtn = document.getElementById("nut_mo_thanh_ben");
        if (!sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("dang_mo");
        }
    });

    logoutBtn?.addEventListener("click", () => {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("adminUsername");
        window.location.href = "DangNhap.html";
    });

    let currentStatus = "all";

    function loc_lich_hen_tong_quan() {
        const searchInput = document.getElementById("o_tim_kiem_tong_quan");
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

        hien_thi_lich_hen_gan_day(filtered);
    }

    window.xu_ly_loc_tong_quan = loc_lich_hen_tong_quan;

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentStatus = btn.dataset.status || "all";
            loc_lich_hen_tong_quan();
        });
    });

    hien_thi_lich_hen_gan_day(DS_LichHen);
    tai_dau_trang_qt();
});