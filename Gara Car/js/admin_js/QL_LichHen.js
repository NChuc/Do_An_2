const STORAGE_BOOKINGS_KEY = "autogara_lichhen";

const DS_DichVu_MacDinh = [
    "Rửa xe chi tiết (Detailing)",
    "Dán phim cách nhiệt 3M Crystalline",
    "Vệ sinh nội thất toàn diện",
    "Phủ Ceramic Pro 9H",
    "Vệ sinh khoang máy hơi nước nóng",
    "Tẩy ố mốc kính xe",
    "Độ cửa hít tự động"
];

const DS_LichHen_MacDinh = [
    {
        maLich: "LH001",
        hoTen: "Nguyễn Minh Tuấn",
        sdt: "0912345678",
        email: "tuan.nguyen@gmail.com",
        bienSo: "30H-482.19",
        dichVuChinh: "Dán phim cách nhiệt 3M Crystalline",
        dichVuPhu: "Rửa xe chi tiết (Detailing)",
        ngayHen: "2026-12-03",
        gioHen: "08:30",
        trangThai: "Đang thực hiện",
        ghiChu: "Khách yêu cầu dán gói kính lái chống chói."
    },
    {
        maLich: "LH002",
        hoTen: "Trần Thu Hà",
        sdt: "0987654321",
        email: "thuha.tran@gmail.com",
        bienSo: "29K-159.84",
        dichVuChinh: "Rửa xe chi tiết (Detailing)",
        dichVuPhu: "",
        ngayHen: "2026-12-03",
        gioHen: "09:45",
        trangThai: "Chờ xác nhận",
        ghiChu: "Khách đặt qua website, chờ gọi xác nhận khung giờ."
    },
    {
        maLich: "LH003",
        hoTen: "Lê Hoàng Nam",
        sdt: "0904556677",
        email: "hoangnam.le@gmail.com",
        bienSo: "89A-204.67",
        dichVuChinh: "Vệ sinh nội thất toàn diện",
        dichVuPhu: "Vệ sinh khoang máy hơi nước nóng",
        ngayHen: "2026-12-03",
        gioHen: "11:00",
        trangThai: "Hoàn tất",
        ghiChu: "Đã nghiệm thu và bàn giao xe lúc 14:30."
    },
    {
        maLich: "LH004",
        hoTen: "Phạm Quốc Bảo",
        sdt: "0936112233",
        email: "quocbao.pham@gmail.com",
        bienSo: "30G-771.05",
        dichVuChinh: "Tẩy ố mốc kính xe",
        dichVuPhu: "",
        ngayHen: "2026-12-04",
        gioHen: "14:00",
        trangThai: "Chờ xác nhận",
        ghiChu: "Kính lái bị ố nước mưa lâu ngày."
    },
    {
        maLich: "LH005",
        hoTen: "Đỗ Lan Hương",
        sdt: "0978998877",
        email: "lanhuong.do@gmail.com",
        bienSo: "15A-612.90",
        dichVuChinh: "Độ cửa hít tự động",
        dichVuPhu: "Phủ Ceramic Pro 9H",
        ngayHen: "2026-12-04",
        gioHen: "15:30",
        trangThai: "Đang thực hiện",
        ghiChu: "Đang lắp bộ cửa hít 4 cánh."
    }
];

const STATUS_BADGE_MAP = {
    "Chờ xác nhận": "status-waiting",
    "Đang thực hiện": "status-doing",
    "Hoàn tất": "status-done",
    "Đã hủy": "status-cancelled"
};

const NEXT_STATUS_MAP = {
    "Chờ xác nhận": "Đang thực hiện",
    "Đang thực hiện": "Hoàn tất"
};

let DS_LichHen = [];
let DS_DichVu = [...DS_DichVu_MacDinh];
let currentStatus = "all";

/**
 * Kiểm tra trạng thái đăng nhập quản trị; chuyển về DangNhap.html nếu chưa đăng nhập.
 */
function checkAdminAuth() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

/**
 * Chống XSS khi render chuỗi nhập từ người dùng vào HTML.
 */
function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/**
 * Đọc danh sách lịch hẹn từ localStorage hoặc khởi tạo dữ liệu mẫu mặc định.
 */
function loadStorageBookings() {
    const saved = localStorage.getItem(STORAGE_BOOKINGS_KEY);
    if (!saved) {
        DS_LichHen = [...DS_LichHen_MacDinh];
        saveStorageBookings();
        return;
    }

    try {
        const parsed = JSON.parse(saved);
        DS_LichHen = Array.isArray(parsed) ? parsed : [...DS_LichHen_MacDinh];
    } catch {
        DS_LichHen = [...DS_LichHen_MacDinh];
        saveStorageBookings();
    }
}

/**
 * Lưu danh sách lịch hẹn hiện tại vào localStorage.
 */
function saveStorageBookings() {
    localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(DS_LichHen));
}

/**
 * Sinh mã lịch hẹn tự động kế tiếp theo định dạng LH001, LH002...
 */
function generateNextBookingCode() {
    let maxNum = 0;
    DS_LichHen.forEach(item => {
        const num = parseInt(String(item.maLich || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) {
            maxNum = num;
        }
    });
    return `LH${String(maxNum + 1).padStart(3, "0")}`;
}

/**
 * Định dạng ngày yyyy-mm-dd sang dd/mm/yyyy để hiển thị thân thiện.
 */
function formatDisplayDate(isoDate) {
    if (!isoDate || !isoDate.includes("-")) return isoDate || "-";
    const [year, month, day] = isoDate.split("-");
    return `${day}/${month}/${year}`;
}

/**
 * Trả về HTML badge trạng thái theo lớp CSS dùng chung với dashboard.css.
 */
function getStatusBadgeHtml(status) {
    const badgeClass = STATUS_BADGE_MAP[status] || "status-waiting";
    return `<span class="status-badge ${badgeClass}">${escapeHtml(status)}</span>`;
}

/**
 * Tải danh sách dịch vụ từ ../data/dichvu.json để đổ vào form tạo/sửa lịch hẹn.
 */
function loadServicesOptions() {
    return fetch("../data/dichvu.json")
        .then(res => {
            if (!res.ok) throw new Error("Không tải được danh sách dịch vụ");
            return res.json();
        })
        .then(data => {
            if (Array.isArray(data) && data.length > 0) {
                DS_DichVu = data.map(item => item.tenDV).filter(Boolean);
            }
        })
        .catch(() => {
            DS_DichVu = [...DS_DichVu_MacDinh];
        })
        .finally(() => {
            populateServiceSelects();
        });
}

/**
 * Đổ các tùy chọn dịch vụ vào select dịch vụ chính và dịch vụ kèm theo.
 */
function populateServiceSelects(selectedMain = "", selectedSub = "") {
    const mainSelect = document.getElementById("lhDichVuChinh");
    const subSelect = document.getElementById("lhDichVuPhu");
    if (!mainSelect || !subSelect) return;

    const optionsList = [...DS_DichVu];
    [selectedMain, selectedSub].forEach(name => {
        if (name && !optionsList.includes(name)) {
            optionsList.push(name);
        }
    });

    mainSelect.innerHTML = `<option value="">-- Chọn dịch vụ chính --</option>` +
        optionsList.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");

    subSelect.innerHTML = `<option value="">-- Không chọn --</option>` +
        optionsList.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");

    if (selectedMain) mainSelect.value = selectedMain;
    if (selectedSub) subSelect.value = selectedSub;
}

/**
 * Cập nhật 4 thẻ KPI tổng quan trên trang QL_LichHen.
 */
function updateBookingKpis() {
    const countByStatus = (status) => DS_LichHen.filter(item => item.trangThai === status).length;

    document.getElementById("kpiTotalBookings").textContent = String(DS_LichHen.length);
    document.getElementById("kpiWaitingBookings").textContent = String(countByStatus("Chờ xác nhận"));
    document.getElementById("kpiDoingBookings").textContent = String(countByStatus("Đang thực hiện"));
    document.getElementById("kpiDoneBookings").textContent = String(countByStatus("Hoàn tất"));
}

/**
 * Lọc theo từ khóa trên topbar + trạng thái và render bảng danh sách lịch hẹn.
 */
function renderBookingsTable() {
    const tbody = document.getElementById("bookingsTableBody");
    if (!tbody) return;

    const keyword = (document.getElementById("dashboardSearch")?.value || "").trim().toLowerCase();

    const filtered = DS_LichHen.filter(item => {
        const matchStatus = currentStatus === "all" || item.trangThai === currentStatus;
        const matchKeyword =
            !keyword ||
            (item.maLich || "").toLowerCase().includes(keyword) ||
            (item.hoTen || "").toLowerCase().includes(keyword) ||
            (item.sdt || "").toLowerCase().includes(keyword) ||
            (item.bienSo || "").toLowerCase().includes(keyword) ||
            (item.dichVuChinh || "").toLowerCase().includes(keyword) ||
            (item.dichVuPhu || "").toLowerCase().includes(keyword);

        return matchStatus && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy lịch hẹn phù hợp.
                </td>
            </tr>
        `;
        updateBookingKpis();
        return;
    }

    tbody.innerHTML = filtered
        .map(item => {
            const nextStatus = NEXT_STATUS_MAP[item.trangThai];
            const advanceBtn = nextStatus
                ? `<button type="button" class="btn-icon-pill advance" title="Chuyển sang: ${escapeHtml(nextStatus)}" onclick="advanceBookingStatus('${escapeHtml(item.maLich)}')">
                        <i class="fas fa-arrow-right"></i>
                   </button>`
                : "";

            const subServiceHtml = item.dichVuPhu
                ? `<span class="sub-meta">+ ${escapeHtml(item.dichVuPhu)}</span>`
                : "";

            return `
                <tr>
                    <td><strong>${escapeHtml(item.maLich)}</strong></td>
                    <td>
                        <div class="customer-cell">
                            <strong>${escapeHtml(item.hoTen)}</strong>
                            <span class="sub-meta">${escapeHtml(item.sdt)}</span>
                        </div>
                    </td>
                    <td><strong>${escapeHtml(item.bienSo)}</strong></td>
                    <td>
                        <div class="service-cell">
                            <span>${escapeHtml(item.dichVuChinh)}</span>
                            ${subServiceHtml}
                        </div>
                    </td>
                    <td>
                        <div class="time-cell">
                            <strong>${escapeHtml(item.gioHen || "--:--")}</strong>
                            <span class="sub-meta">${escapeHtml(formatDisplayDate(item.ngayHen))}</span>
                        </div>
                    </td>
                    <td>${getStatusBadgeHtml(item.trangThai)}</td>
                    <td>
                        <div class="row-actions">
                            <button type="button" class="btn-icon-pill" title="Xem chi tiết" onclick="viewBookingDetail('${escapeHtml(item.maLich)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${advanceBtn}
                            <button type="button" class="btn-icon-pill" title="Sửa lịch hẹn" onclick="editBooking('${escapeHtml(item.maLich)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="btn-icon-pill delete" title="Xóa lịch hẹn" onclick="deleteBooking('${escapeHtml(item.maLich)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    updateBookingKpis();
}

/**
 * Mở modal tạo mới hoặc chỉnh sửa thông tin lịch hẹn.
 */
function openBookingModal(booking = null) {
    const modal = document.getElementById("bookingModal");
    if (!modal) return;

    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("bookingModalTitle").textContent = booking
        ? `Cập nhật lịch hẹn ${booking.maLich}`
        : "Tạo lịch hẹn mới";
    document.getElementById("editingMaLich").value = booking ? booking.maLich : "";
    document.getElementById("lhHoTen").value = booking ? booking.hoTen : "";
    document.getElementById("lhSdt").value = booking ? booking.sdt : "";
    document.getElementById("lhEmail").value = booking ? booking.email || "" : "";
    document.getElementById("lhBienSo").value = booking ? booking.bienSo : "";
    populateServiceSelects(booking ? booking.dichVuChinh : "", booking ? booking.dichVuPhu || "" : "");
    document.getElementById("lhNgayHen").value = booking ? booking.ngayHen : todayIso;
    document.getElementById("lhGioHen").value = booking ? booking.gioHen : "09:00";
    document.getElementById("lhTrangThai").value = booking ? booking.trangThai : "Chờ xác nhận";
    document.getElementById("lhGhiChu").value = booking ? booking.ghiChu || "" : "";

    modal.classList.add("open");
}

function closeBookingModal() {
    document.getElementById("bookingModal")?.classList.remove("open");
}

function closeDetailModal() {
    document.getElementById("detailModal")?.classList.remove("open");
}

/**
 * Hiển thị modal xem chi tiết và cho phép đổi nhanh trạng thái lịch hẹn.
 */
window.viewBookingDetail = function (maLich) {
    const item = DS_LichHen.find(b => b.maLich === maLich);
    if (!item) return;

    document.getElementById("detailModalTitle").textContent = `Chi tiết lịch hẹn ${item.maLich}`;
    const statuses = ["Chờ xác nhận", "Đang thực hiện", "Hoàn tất", "Đã hủy"];

    document.getElementById("detailModalBody").innerHTML = `
        <div class="detail-grid">
            <div class="detail-item">
                <span class="detail-label">Khách hàng</span>
                <span class="detail-value">${escapeHtml(item.hoTen)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Số điện thoại</span>
                <span class="detail-value">${escapeHtml(item.sdt)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Email</span>
                <span class="detail-value">${escapeHtml(item.email || "Chưa cung cấp")}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Biển số xe</span>
                <span class="detail-value">${escapeHtml(item.bienSo)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Ngày &amp; giờ hẹn</span>
                <span class="detail-value">${escapeHtml(item.gioHen)} - ${escapeHtml(formatDisplayDate(item.ngayHen))}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Trạng thái hiện tại</span>
                <div>${getStatusBadgeHtml(item.trangThai)}</div>
            </div>
            <div class="detail-item full">
                <span class="detail-label">Dịch vụ đăng ký</span>
                <span class="detail-value">${escapeHtml(item.dichVuChinh)}${item.dichVuPhu ? ` + ${escapeHtml(item.dichVuPhu)}` : ""}</span>
            </div>
            <div class="detail-item full">
                <span class="detail-label">Ghi chú</span>
                <span class="detail-value">${escapeHtml(item.ghiChu || "Không có ghi chú")}</span>
            </div>
            <div class="detail-item full">
                <span class="detail-label">Cập nhật nhanh trạng thái</span>
                <div class="status-quick-actions">
                    ${statuses.map(st => `
                        <button type="button" class="filter-pill ${item.trangThai === st ? "active" : ""}" onclick="setBookingStatus('${escapeHtml(item.maLich)}', '${escapeHtml(st)}')">
                            ${escapeHtml(st)}
                        </button>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    document.getElementById("detailModal")?.classList.add("open");
};

window.editBooking = function (maLich) {
    const found = DS_LichHen.find(b => b.maLich === maLich);
    if (found) openBookingModal(found);
};

window.advanceBookingStatus = function (maLich) {
    const found = DS_LichHen.find(b => b.maLich === maLich);
    if (!found) return;
    const nextStatus = NEXT_STATUS_MAP[found.trangThai];
    if (!nextStatus) return;

    found.trangThai = nextStatus;
    saveStorageBookings();
    renderBookingsTable();
};

window.setBookingStatus = function (maLich, newStatus) {
    const found = DS_LichHen.find(b => b.maLich === maLich);
    if (!found) return;

    found.trangThai = newStatus;
    saveStorageBookings();
    renderBookingsTable();
    window.viewBookingDetail(maLich);
};

window.deleteBooking = function (maLich) {
    if (!confirm(`Xóa lịch hẹn ${maLich}?`)) return;
    DS_LichHen = DS_LichHen.filter(b => b.maLich !== maLich);
    saveStorageBookings();
    renderBookingsTable();
};

/**
 * Sắp xếp lại sidebar + topbar từ includes/header_adm.html, đánh dấu menu active và gắn sự kiện.
 */
function initAdminHeader() {
    const placeholder = document.getElementById("header");
    const adminMain = document.getElementById("adminMain");
    const sidebar = document.getElementById("adminSidebar");
    const topbar = placeholder?.querySelector(".admin-topbar");

    if (placeholder && adminMain && topbar) {
        adminMain.insertBefore(topbar, adminMain.firstChild);
        placeholder.replaceWith(sidebar);
    }

    const currentPage = window.location.pathname.split("/").pop() || "QL_LichHen.html";
    document.querySelectorAll(".sidebar-nav .nav-item[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const searchInput = document.getElementById("dashboardSearch");
    const adminNameDisplay = document.getElementById("adminNameDisplay");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã lịch, khách hàng, SĐT, biển số, dịch vụ...";
        searchInput.addEventListener("input", renderBookingsTable);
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

/**
 * Tải layout quản trị dùng chung từ ../includes/header_adm.html.
 */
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
    loadStorageBookings();
    loadServicesOptions();
    renderBookingsTable();
    loadAdminHeader();

    document.getElementById("openAddBookingBtn")?.addEventListener("click", () => openBookingModal());
    document.getElementById("closeBookingModal")?.addEventListener("click", closeBookingModal);
    document.getElementById("cancelBookingModal")?.addEventListener("click", closeBookingModal);
    document.getElementById("closeDetailModal")?.addEventListener("click", closeDetailModal);
    document.getElementById("closeDetailFooterBtn")?.addEventListener("click", closeDetailModal);

    document.getElementById("bookingModal")?.addEventListener("click", (e) => {
        if (e.target.id === "bookingModal") closeBookingModal();
    });

    document.getElementById("detailModal")?.addEventListener("click", (e) => {
        if (e.target.id === "detailModal") closeDetailModal();
    });

    document.getElementById("lhSdt")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.querySelectorAll("#statusFilterGroup .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#statusFilterGroup .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentStatus = btn.dataset.status || "all";
            renderBookingsTable();
        });
    });

    document.getElementById("bookingForm")?.addEventListener("submit", (e) => {
        e.preventDefault();

        const sdt = document.getElementById("lhSdt").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("lhSdt").focus();
            return;
        }

        const editingMaLich = document.getElementById("editingMaLich").value;
        const payload = {
            maLich: editingMaLich || generateNextBookingCode(),
            hoTen: document.getElementById("lhHoTen").value.trim(),
            sdt,
            email: document.getElementById("lhEmail").value.trim(),
            bienSo: document.getElementById("lhBienSo").value.trim().toUpperCase(),
            dichVuChinh: document.getElementById("lhDichVuChinh").value,
            dichVuPhu: document.getElementById("lhDichVuPhu").value,
            ngayHen: document.getElementById("lhNgayHen").value,
            gioHen: document.getElementById("lhGioHen").value,
            trangThai: document.getElementById("lhTrangThai").value,
            ghiChu: document.getElementById("lhGhiChu").value.trim()
        };

        if (editingMaLich) {
            DS_LichHen = DS_LichHen.map(item => (item.maLich === editingMaLich ? payload : item));
        } else {
            DS_LichHen.unshift(payload);
        }

        saveStorageBookings();
        renderBookingsTable();
        closeBookingModal();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("adminSidebar");
        const openBtn = document.getElementById("openSidebarBtn");
        if (sidebar?.classList.contains("open") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("open");
        }
    });

    window.addEventListener("storage", (e) => {
        if (e.key === STORAGE_BOOKINGS_KEY) {
            loadStorageBookings();
            renderBookingsTable();
        }
    });
});
