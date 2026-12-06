const STORAGE_CUSTOMERS_KEY = "autogara_khachhang";
const STORAGE_VEHICLES_KEY = "autogara_phuongtien";

const DS_KhachHang_MacDinh = [
    {
        maKH: "KH001",
        hoTen: "Nguyễn Minh Tuấn",
        sdt: "0912345678",
        email: "tuan.nguyen@gmail.com",
        hangKH: "VIP",
        diaChi: "142 Láng Hạ, Đống Đa, Hà Nội"
    },
    {
        maKH: "KH002",
        hoTen: "Trần Thu Hà",
        sdt: "0987654321",
        email: "thuha.tran@gmail.com",
        hangKH: "Thân thiết",
        diaChi: "28 Cầu Giấy, Cầu Giấy, Hà Nội"
    },
    {
        maKH: "KH003",
        hoTen: "Lê Hoàng Nam",
        sdt: "0904556677",
        email: "hoangnam.le@gmail.com",
        hangKH: "Mới",
        diaChi: "Số 9 Trần Phú, Hưng Yên"
    }
];

const DS_PhuongTien_MacDinh = [
    {
        maXe: "XE001",
        bienSo: "30H-482.19",
        hangXe: "Toyota",
        dongXe: "Camry 2.5Q",
        mauSon: "Đen ánh kim",
        namSX: 2023,
        maKH: "KH001",
        trangThai: "Đang bảo dưỡng"
    },
    {
        maXe: "XE002",
        bienSo: "29K-159.84",
        hangXe: "Mazda",
        dongXe: "CX-5 Signature",
        mauSon: "Đỏ pha lê",
        namSX: 2024,
        maKH: "KH002",
        trangThai: "Sẵn sàng"
    },
    {
        maXe: "XE003",
        bienSo: "89A-204.67",
        hangXe: "VinFast",
        dongXe: "VF 8 Plus",
        mauSon: "Trắng ngọc trai",
        namSX: 2025,
        maKH: "KH003",
        trangThai: "Sẵn sàng"
    }
];

let DS_KhachHang = [];
let DS_PhuongTien = [];
let currentTier = "all";

/**
 * Nhiệm vụ: Kiểm tra trạng thái đăng nhập quản trị trong localStorage;
 * nếu chưa đăng nhập thì chuyển hướng về trang login.html.
 */
function checkAdminAuth() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

/**
 * Nhiệm vụ: Đọc dữ liệu khách hàng và phương tiện từ localStorage,
 * khởi tạo dữ liệu mẫu mặc định nếu chưa có hoặc dữ liệu bị lỗi.
 */
function loadStorageData() {
    const savedKH = localStorage.getItem(STORAGE_CUSTOMERS_KEY);
    const savedXe = localStorage.getItem(STORAGE_VEHICLES_KEY);

    if (savedKH) {
        try {
            DS_KhachHang = JSON.parse(savedKH);
        } catch {
            DS_KhachHang = [...DS_KhachHang_MacDinh];
        }
    } else {
        DS_KhachHang = [...DS_KhachHang_MacDinh];
        localStorage.setItem(STORAGE_CUSTOMERS_KEY, JSON.stringify(DS_KhachHang));
    }

    if (savedXe) {
        try {
            DS_PhuongTien = JSON.parse(savedXe);
        } catch {
            DS_PhuongTien = [...DS_PhuongTien_MacDinh]; 
        }
    } else {
        DS_PhuongTien = [...DS_PhuongTien_MacDinh];
        localStorage.setItem(STORAGE_VEHICLES_KEY, JSON.stringify(DS_PhuongTien));
    }
}

/**
 * Nhiệm vụ: Lưu mảng dữ liệu khách hàng và phương tiện hiện tại vào localStorage.
 */
function saveStorageData() {
    localStorage.setItem(STORAGE_CUSTOMERS_KEY, JSON.stringify(DS_KhachHang));
    localStorage.setItem(STORAGE_VEHICLES_KEY, JSON.stringify(DS_PhuongTien));
}

/**
 * Nhiệm vụ: Tự động sinh mã tiếp theo theo tiền tố (VD: KH004, XE004)
 * dựa trên mã lớn nhất hiện có trong danh sách.
 */
function generateNextCode(prefix, list, field) {
    let maxNum = 0;
    list.forEach(item => {
        const match = String(item[field] || "").match(/\d+$/);
        if (match) {
            const num = parseInt(match[0], 10);
            if (num > maxNum) maxNum = num;
        }
    });
    return `${prefix}${String(maxNum + 1).padStart(3, "0")}`;
}

/**
 * Nhiệm vụ: Trả về HTML badge hiển thị hạng khách hàng (VIP, Thân thiết, Mới).
 */
function getTierBadge(tier) {
    if (tier === "VIP") return `<span class="tier-badge tier-vip">VIP</span>`;
    if (tier === "Thân thiết") return `<span class="tier-badge tier-loyal">Thân thiết</span>`;
    return `<span class="tier-badge tier-new">Mới</span>`;
}

/**
 * Nhiệm vụ: Trả về HTML badge trạng thái của phương tiện (Đang bảo dưỡng / Sẵn sàng).
 */
function getVehicleStatusBadge(status) {
    if (status === "Đang bảo dưỡng") {
        return `<span class="status-badge status-doing">Đang bảo dưỡng</span>`;
    }
    return `<span class="status-badge status-done">Sẵn sàng</span>`;
}

/**
 * Nhiệm vụ: Cập nhật các con số thống kê trên 4 thẻ KPI ở đầu trang.
 */
function updateKpis() {
    document.getElementById("totalCustomersCount").textContent = DS_KhachHang.length;
    document.getElementById("totalVehiclesCount").textContent = DS_PhuongTien.length;
    document.getElementById("vipCustomersCount").textContent =
        DS_KhachHang.filter(c => c.hangKH === "VIP" || c.hangKH === "Thân thiết").length;
    document.getElementById("activeVehiclesCount").textContent =
        DS_PhuongTien.filter(v => v.trangThai === "Đang bảo dưỡng").length;
}

/**
 * Nhiệm vụ: Đổ danh sách khách hàng vào thẻ <select> chọn chủ xe trong modal phương tiện.
 */
function populateCustomerSelect(selectedMaKH = "") {
    const select = document.getElementById("xeMaKH");
    if (!select) return;

    select.innerHTML = DS_KhachHang
        .map(c => `<option value="${c.maKH}" ${c.maKH === selectedMaKH ? "selected" : ""}>${c.maKH} - ${c.hoTen} (${c.sdt})</option>`)
        .join("");
}

/**
 * Nhiệm vụ: Lọc theo từ khóa/hạng khách hàng và render lại cả hai bảng
 * Khách hàng và Phương tiện, đồng thời cập nhật KPI.
 */
function renderTables() {
    const keyword = (document.getElementById("dashboardSearch")?.value || "").trim().toLowerCase();

    const filteredCustomers = DS_KhachHang.filter(c => {
        const matchTier = currentTier === "all" || c.hangKH === currentTier;
        const matchKey =
            !keyword ||
            c.maKH.toLowerCase().includes(keyword) ||
            c.hoTen.toLowerCase().includes(keyword) ||
            c.sdt.toLowerCase().includes(keyword) ||
            (c.email || "").toLowerCase().includes(keyword);
        return matchTier && matchKey;
    });

    const customersBody = document.getElementById("customersTableBody");
    if (customersBody) {
        if (filteredCustomers.length === 0) {
            customersBody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có khách hàng phù hợp.</td></tr>`;
        } else {
            customersBody.innerHTML = filteredCustomers
                .map(c => {
                    const carCount = DS_PhuongTien.filter(v => v.maKH === c.maKH).length;
                    return `
                        <tr>
                            <td><strong>${c.maKH}</strong></td>
                            <td>${c.hoTen}</td>
                            <td>${c.sdt}</td>
                            <td>${c.email || "-"}</td>
                            <td>${getTierBadge(c.hangKH)}</td>
                            <td>${carCount} xe</td>
                            <td>
                                <div class="row-actions">
                                    <button type="button" class="btn-icon-pill" title="Sửa" onclick="editCustomer('${c.maKH}')">
                                        <i class="fas fa-pen"></i>
                                    </button>
                                    <button type="button" class="btn-icon-pill delete" title="Xóa" onclick="deleteCustomer('${c.maKH}')">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `;
                })
                .join("");
        }
    }

    const filteredVehicles = DS_PhuongTien.filter(v => {
        const owner = DS_KhachHang.find(c => c.maKH === v.maKH);
        const ownerName = owner ? owner.hoTen.toLowerCase() : "";
        return (
            !keyword ||
            v.maXe.toLowerCase().includes(keyword) ||
            v.bienSo.toLowerCase().includes(keyword) ||
            v.hangXe.toLowerCase().includes(keyword) ||
            v.dongXe.toLowerCase().includes(keyword) ||
            ownerName.includes(keyword)
        );
    });

    const vehiclesBody = document.getElementById("vehiclesTableBody");
    if (vehiclesBody) {
        if (filteredVehicles.length === 0) {
            vehiclesBody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có phương tiện phù hợp.</td></tr>`;
        } else {
            vehiclesBody.innerHTML = filteredVehicles
                .map(v => {
                    const owner = DS_KhachHang.find(c => c.maKH === v.maKH);
                    const ownerLabel = owner ? `${owner.hoTen} (${owner.maKH})` : v.maKH;
                    return `
                        <tr>
                            <td><strong>${v.maXe}</strong></td>
                            <td><strong>${v.bienSo}</strong></td>
                            <td>${v.hangXe} ${v.dongXe}</td>
                            <td>${v.mauSon || "-"} / ${v.namSX || "-"}</td>
                            <td>${ownerLabel}</td>
                            <td>${getVehicleStatusBadge(v.trangThai)}</td>
                            <td>
                                <div class="row-actions">
                                    <button type="button" class="btn-icon-pill" title="Sửa" onclick="editVehicle('${v.maXe}')">
                                        <i class="fas fa-pen"></i>
                                    </button>
                                    <button type="button" class="btn-icon-pill delete" title="Xóa" onclick="deleteVehicle('${v.maXe}')">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `;
                })
                .join("");
        }
    }

    updateKpis();
}

/**
 * Nhiệm vụ: Mở modal thêm mới hoặc chỉnh sửa thông tin khách hàng.
 */
function openCustomerModal(customer = null) {
    const modal = document.getElementById("customerModal");
    document.getElementById("customerModalTitle").textContent = customer ? "Cập nhật khách hàng" : "Thêm khách hàng";
    document.getElementById("editingCustomerMaKH").value = customer ? customer.maKH : "";
    document.getElementById("khHoTen").value = customer ? customer.hoTen : "";
    document.getElementById("khSdt").value = customer ? customer.sdt : "";
    document.getElementById("khEmail").value = customer ? customer.email || "" : "";
    document.getElementById("khHang").value = customer ? customer.hangKH : "Mới";
    document.getElementById("khDiaChi").value = customer ? customer.diaChi || "" : "";
    modal.classList.add("open");
}

/**
 * Nhiệm vụ: Đóng modal khách hàng.
 */
function closeCustomerModal() {
    document.getElementById("customerModal")?.classList.remove("open");
}

/**
 * Nhiệm vụ: Mở modal thêm mới hoặc chỉnh sửa phương tiện.
 */
function openVehicleModal(vehicle = null) {
    if (DS_KhachHang.length === 0) {
        alert("Vui lòng thêm ít nhất 1 khách hàng trước khi thêm phương tiện.");
        return;
    }
    const modal = document.getElementById("vehicleModal");
    document.getElementById("vehicleModalTitle").textContent = vehicle ? "Cập nhật phương tiện" : "Thêm phương tiện";
    document.getElementById("editingVehicleMaXe").value = vehicle ? vehicle.maXe : "";
    populateCustomerSelect(vehicle ? vehicle.maKH : DS_KhachHang[0].maKH);
    document.getElementById("xeBienSo").value = vehicle ? vehicle.bienSo : "";
    document.getElementById("xeHangXe").value = vehicle ? vehicle.hangXe : "";
    document.getElementById("xeDongXe").value = vehicle ? vehicle.dongXe : "";
    document.getElementById("xeMauSon").value = vehicle ? vehicle.mauSon || "" : "";
    document.getElementById("xeNamSX").value = vehicle ? vehicle.namSX || 2024 : 2024;
    document.getElementById("xeTrangThai").value = vehicle ? vehicle.trangThai : "Sẵn sàng";
    modal.classList.add("open");
}

/**
 * Nhiệm vụ: Đóng modal phương tiện.
 */
function closeVehicleModal() {
    document.getElementById("vehicleModal")?.classList.remove("open");
}

/**
 * Nhiệm vụ: Tìm khách hàng theo mã và mở modal để sửa.
 */
window.editCustomer = function (maKH) {
    const found = DS_KhachHang.find(c => c.maKH === maKH);
    if (found) openCustomerModal(found);
};

/**
 * Nhiệm vụ: Xóa khách hàng nếu không còn phương tiện liên kết và lưu lại thay đổi.
 */
window.deleteCustomer = function (maKH) {
    const hasCars = DS_PhuongTien.some(v => v.maKH === maKH);
    if (hasCars) {
        alert("Khách hàng này đang có phương tiện liên kết. Hãy xóa hoặc chuyển chủ xe trước.");
        return;
    }
    if (!confirm(`Xóa khách hàng ${maKH}?`)) return;
    DS_KhachHang = DS_KhachHang.filter(c => c.maKH !== maKH);
    saveStorageData();
    renderTables();
};

/**
 * Nhiệm vụ: Tìm phương tiện theo mã và mở modal để sửa.
 */
window.editVehicle = function (maXe) {
    const found = DS_PhuongTien.find(v => v.maXe === maXe);
    if (found) openVehicleModal(found);
};

/**
 * Nhiệm vụ: Xóa phương tiện theo mã xe và cập nhật lại giao diện/localStorage.
 */
window.deleteVehicle = function (maXe) {
    if (!confirm(`Xóa phương tiện ${maXe}?`)) return;
    DS_PhuongTien = DS_PhuongTien.filter(v => v.maXe !== maXe);
    saveStorageData();
    renderTables();
};

/**
 * Nhiệm vụ: Sắp xếp lại sidebar và topbar sau khi nạp layout, đánh dấu menu active
 * và gắn sự kiện tìm kiếm, mở/đóng sidebar, đăng xuất.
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_KhachHangvaPhuongTien.html";
    document.querySelectorAll(".sidebar-nav .nav-item[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const searchInput = document.getElementById("dashboardSearch");
    const adminNameDisplay = document.getElementById("adminNameDisplay");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã KH, tên, SĐT, biển số, dòng xe...";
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

/**
 * Nhiệm vụ: Tải layout quản trị từ ../includes/header_adm.html và gọi initAdminHeader().
 */
function loadAdminHeader() {
    const placeholder = document.getElementById("header");
    if (!placeholder) {
        initAdminHeader();
        return Promise.resolve();
    }

    return fetch("../includes/header_adm.html")
        .then(res => {
            if (!res.ok) throw new Error("Không tải được ../includes/header_adm.html");
            return res.text();
        })
        .then(html => {
            placeholder.innerHTML = html;
            initAdminHeader();
        })
        .catch(err => {
            console.error(err);
            initAdminHeader();
        });
}

/**
 * Nhiệm vụ: Khởi tạo toàn bộ dữ liệu, bảng hiển thị, layout và các sự kiện form/bộ lọc
 * khi trang tải xong.
 */
document.addEventListener("DOMContentLoaded", () => {
    checkAdminAuth();
    loadStorageData();
    renderTables();
    loadAdminHeader();

    document.getElementById("openAddCustomerBtn")?.addEventListener("click", () => openCustomerModal());
    document.getElementById("closeCustomerModal")?.addEventListener("click", closeCustomerModal);
    document.getElementById("cancelCustomerModal")?.addEventListener("click", closeCustomerModal);

    document.getElementById("openAddVehicleBtn")?.addEventListener("click", () => openVehicleModal());
    document.getElementById("closeVehicleModal")?.addEventListener("click", closeVehicleModal);
    document.getElementById("cancelVehicleModal")?.addEventListener("click", closeVehicleModal);

    document.getElementById("khSdt")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.querySelectorAll("#customerTierFilter .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#customerTierFilter .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentTier = btn.dataset.tier || "all";
            renderTables();
        });
    });

    document.getElementById("customerForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const sdt = document.getElementById("khSdt").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            return;
        }

        const editingMaKH = document.getElementById("editingCustomerMaKH").value;
        const payload = {
            maKH: editingMaKH || generateNextCode("KH", DS_KhachHang, "maKH"),
            hoTen: document.getElementById("khHoTen").value.trim(),
            sdt,
            email: document.getElementById("khEmail").value.trim(),
            hangKH: document.getElementById("khHang").value,
            diaChi: document.getElementById("khDiaChi").value.trim()
        };

        if (editingMaKH) {
            DS_KhachHang = DS_KhachHang.map(c => (c.maKH === editingMaKH ? payload : c));
        } else {
            DS_KhachHang.push(payload);
        }

        saveStorageData();
        renderTables();
        closeCustomerModal();
    });

    document.getElementById("vehicleForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const editingMaXe = document.getElementById("editingVehicleMaXe").value;
        const payload = {
            maXe: editingMaXe || generateNextCode("XE", DS_PhuongTien, "maXe"),
            bienSo: document.getElementById("xeBienSo").value.trim().toUpperCase(),
            hangXe: document.getElementById("xeHangXe").value.trim(),
            dongXe: document.getElementById("xeDongXe").value.trim(),
            mauSon: document.getElementById("xeMauSon").value.trim(),
            namSX: parseInt(document.getElementById("xeNamSX").value, 10) || 2024,
            maKH: document.getElementById("xeMaKH").value,
            trangThai: document.getElementById("xeTrangThai").value
        };

        if (editingMaXe) {
            DS_PhuongTien = DS_PhuongTien.map(v => (v.maXe === editingMaXe ? payload : v));
        } else {
            DS_PhuongTien.push(payload);
        }

        saveStorageData();
        renderTables();
        closeVehicleModal();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("adminSidebar");
        const openBtn = document.getElementById("openSidebarBtn");
        if (sidebar?.classList.contains("open") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("open");
        }
    });
});