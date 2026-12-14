// =========================================
// CONSTANTS & STATE
// =========================================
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

// =========================================
// AUTH, HELPERS & STORAGE
// =========================================
/**
 * Nhiệm vụ: Kiểm tra trạng thái đăng nhập quản trị trong localStorage;
 * nếu chưa đăng nhập thì chuyển hướng về trang login.html.
 */
function kiem_tra_dang_nhap_qt() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

/**
 * Nhiệm vụ: Đọc dữ liệu khách hàng và phương tiện từ localStorage,
 * khởi tạo dữ liệu mẫu mặc định nếu chưa có hoặc dữ liệu bị lỗi.
 */
function tai_du_lieu_bo_nho() {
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
function luu_du_lieu_bo_nho() {
    localStorage.setItem(STORAGE_CUSTOMERS_KEY, JSON.stringify(DS_KhachHang));
    localStorage.setItem(STORAGE_VEHICLES_KEY, JSON.stringify(DS_PhuongTien));
}

/**
 * Nhiệm vụ: Tự động sinh mã tiếp theo theo tiền tố (VD: KH004, XE004)
 * dựa trên mã lớn nhất hiện có trong danh sách.
 */
function tao_ma_tiep_theo(prefix, list, field) {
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
function lay_nhan_hang_khach(tier) {
    if (tier === "VIP") return `<span class="nhan_hang_khach hang_vip">VIP</span>`;
    if (tier === "Thân thiết") return `<span class="nhan_hang_khach hang_than_thiet">Thân thiết</span>`;
    return `<span class="nhan_hang_khach hang_moi">Mới</span>`;
}

/**
 * Nhiệm vụ: Trả về HTML badge trạng thái của phương tiện (Đang bảo dưỡng / Sẵn sàng).
 */
function lay_nhan_trang_thai_xe(status) {
    if (status === "Đang bảo dưỡng") {
        return `<span class="nhan_trang_thai trang_thai_dang_lam">Đang bảo dưỡng</span>`;
    }
    return `<span class="nhan_trang_thai trang_thai_hoan_tat">Sẵn sàng</span>`;
}

/**
 * Nhiệm vụ: Cập nhật các con số thống kê trên 4 thẻ KPI ở đầu trang.
 */
// =========================================
// RENDER, MODALS & ACTIONS
// =========================================
function cap_nhat_chi_so() {
    document.getElementById("tong_so_khach_hang").textContent = DS_KhachHang.length;
    document.getElementById("tong_so_phuong_tien").textContent = DS_PhuongTien.length;
    document.getElementById("so_khach_hang_vip").textContent =
        DS_KhachHang.filter(c => c.hangKH === "VIP" || c.hangKH === "Thân thiết").length;
    document.getElementById("so_phuong_tien_hoat_dong").textContent =
        DS_PhuongTien.filter(v => v.trangThai === "Đang bảo dưỡng").length;
}

/**
 * Nhiệm vụ: Đổ danh sách khách hàng vào thẻ <select> chọn chủ xe trong modal phương tiện.
 */
function do_danh_sach_khach_hang(selectedMaKH = "") {
    const select = document.getElementById("xe_ma_kh");
    if (!select) return;

    select.innerHTML = DS_KhachHang
        .map(c => `<option value="${c.maKH}" ${c.maKH === selectedMaKH ? "selected" : ""}>${c.maKH} - ${c.hoTen} (${c.sdt})</option>`)
        .join("");
}

/**
 * Nhiệm vụ: Lọc theo từ khóa/hạng khách hàng và render lại cả hai bảng
 * Khách hàng và Phương tiện, đồng thời cập nhật KPI.
 */
function hien_thi_cac_bang() {
    const keyword = (document.getElementById("o_tim_kiem_tong_quan")?.value || "").trim().toLowerCase();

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

    const customersBody = document.getElementById("than_bang_khach_hang");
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
                            <td>${lay_nhan_hang_khach(c.hangKH)}</td>
                            <td>${carCount} xe</td>
                            <td>
                                <div class="hanh_dong_hang">
                                    <button type="button" class="nut_bieu_tuong_tron" title="Sửa" onclick="sua_khach_hang('${c.maKH}')">
                                        <i class="fas fa-pen"></i>
                                    </button>
                                    <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa" onclick="xoa_khach_hang('${c.maKH}')">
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

    const vehiclesBody = document.getElementById("than_bang_phuong_tien");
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
                            <td>${lay_nhan_trang_thai_xe(v.trangThai)}</td>
                            <td>
                                <div class="hanh_dong_hang">
                                    <button type="button" class="nut_bieu_tuong_tron" title="Sửa" onclick="sua_phuong_tien('${v.maXe}')">
                                        <i class="fas fa-pen"></i>
                                    </button>
                                    <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa" onclick="xoa_phuong_tien('${v.maXe}')">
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

    cap_nhat_chi_so();
}

/**
 * Nhiệm vụ: Mở modal thêm mới hoặc chỉnh sửa thông tin khách hàng.
 */
function mo_hop_thoai_khach_hang(customer = null) {
    const modal = document.getElementById("hop_thoai_khach_hang");
    document.getElementById("tieu_de_hop_thoai_khach_hang").textContent = customer ? "Cập nhật khách hàng" : "Thêm khách hàng";
    document.getElementById("dang_sua_ma_kh").value = customer ? customer.maKH : "";
    document.getElementById("kh_ho_ten").value = customer ? customer.hoTen : "";
    document.getElementById("kh_so_dien_thoai").value = customer ? customer.sdt : "";
    document.getElementById("kh_email").value = customer ? customer.email || "" : "";
    document.getElementById("kh_hang").value = customer ? customer.hangKH : "Mới";
    document.getElementById("kh_dia_chi").value = customer ? customer.diaChi || "" : "";
    modal.classList.add("dang_mo");
}

/**
 * Nhiệm vụ: Đóng modal khách hàng.
 */
function dong_hop_thoai_khach_hang() {
    document.getElementById("hop_thoai_khach_hang")?.classList.remove("dang_mo");
}

/**
 * Nhiệm vụ: Mở modal thêm mới hoặc chỉnh sửa phương tiện.
 */
function mo_hop_thoai_phuong_tien(vehicle = null) {
    if (DS_KhachHang.length === 0) {
        alert("Vui lòng thêm ít nhất 1 khách hàng trước khi thêm phương tiện.");
        return;
    }
    const modal = document.getElementById("hop_thoai_phuong_tien");
    document.getElementById("tieu_de_hop_thoai_phuong_tien").textContent = vehicle ? "Cập nhật phương tiện" : "Thêm phương tiện";
    document.getElementById("dang_sua_ma_xe").value = vehicle ? vehicle.maXe : "";
    do_danh_sach_khach_hang(vehicle ? vehicle.maKH : DS_KhachHang[0].maKH);
    document.getElementById("xe_bien_so").value = vehicle ? vehicle.bienSo : "";
    document.getElementById("xe_hang_xe").value = vehicle ? vehicle.hangXe : "";
    document.getElementById("xe_dong_xe").value = vehicle ? vehicle.dongXe : "";
    document.getElementById("xe_mau_son").value = vehicle ? vehicle.mauSon || "" : "";
    document.getElementById("xe_nam_sx").value = vehicle ? vehicle.namSX || 2024 : 2024;
    document.getElementById("xe_trang_thai").value = vehicle ? vehicle.trangThai : "Sẵn sàng";
    modal.classList.add("dang_mo");
}

/**
 * Nhiệm vụ: Đóng modal phương tiện.
 */
function dong_hop_thoai_phuong_tien() {
    document.getElementById("hop_thoai_phuong_tien")?.classList.remove("dang_mo");
}

/**
 * Nhiệm vụ: Tìm khách hàng theo mã và mở modal để sửa.
 */
window.sua_khach_hang = function (maKH) {
    const found = DS_KhachHang.find(c => c.maKH === maKH);
    if (found) mo_hop_thoai_khach_hang(found);
};

/**
 * Nhiệm vụ: Xóa khách hàng nếu không còn phương tiện liên kết và lưu lại thay đổi.
 */
window.xoa_khach_hang = function (maKH) {
    const hasCars = DS_PhuongTien.some(v => v.maKH === maKH);
    if (hasCars) {
        alert("Khách hàng này đang có phương tiện liên kết. Hãy xóa hoặc chuyển chủ xe trước.");
        return;
    }
    if (!confirm(`Xóa khách hàng ${maKH}?`)) return;
    DS_KhachHang = DS_KhachHang.filter(c => c.maKH !== maKH);
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
};

/**
 * Nhiệm vụ: Tìm phương tiện theo mã và mở modal để sửa.
 */
window.sua_phuong_tien = function (maXe) {
    const found = DS_PhuongTien.find(v => v.maXe === maXe);
    if (found) mo_hop_thoai_phuong_tien(found);
};

/**
 * Nhiệm vụ: Xóa phương tiện theo mã xe và cập nhật lại giao diện/localStorage.
 */
window.xoa_phuong_tien = function (maXe) {
    if (!confirm(`Xóa phương tiện ${maXe}?`)) return;
    DS_PhuongTien = DS_PhuongTien.filter(v => v.maXe !== maXe);
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
};

/**
 * Nhiệm vụ: Sắp xếp lại sidebar và topbar sau khi nạp layout, đánh dấu menu active
 * và gắn sự kiện tìm kiếm, mở/đóng sidebar, đăng xuất.
 */
// =========================================
// ADMIN LAYOUT (SIDEBAR & TOPBAR)
// =========================================
function khoi_tao_dau_trang_qt() {
    const placeholder = document.getElementById("vung_dau_trang");
    const adminMain = document.getElementById("khung_chinh_qt");
    const sidebar = document.getElementById("thanh_ben_qt");
    const topbar = placeholder?.querySelector(".thanh_tren_qt");

    if (placeholder && adminMain && topbar) {
        adminMain.insertBefore(topbar, adminMain.firstChild);
        placeholder.replaceWith(sidebar);
    }

    const currentPage = window.location.pathname.split("/").pop() || "QL_KhachHangvaPhuongTien.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(link => {
        link.classList.toggle("dang_chon", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("nut_mo_thanh_ben");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const searchInput = document.getElementById("o_tim_kiem_tong_quan");
    const adminNameDisplay = document.getElementById("ten_hien_thi_qt");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã KH, tên, SĐT, biển số, dòng xe...";
        searchInput.addEventListener("input", hien_thi_cac_bang);
    }

    const savedAdmin = localStorage.getItem("adminUsername");
    if (adminNameDisplay && savedAdmin) {
        adminNameDisplay.textContent = savedAdmin;
    }

    openSidebarBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        document.getElementById("thanh_ben_qt")?.classList.add("dang_mo");
    });

    closeSidebarBtn?.addEventListener("click", () => {
        document.getElementById("thanh_ben_qt")?.classList.remove("dang_mo");
    });

    logoutBtn?.addEventListener("click", () => {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("adminUsername");
        window.location.href = "DangNhap.html";
    });
}

/**
 * Nhiệm vụ: Tải layout quản trị từ ../includes/header_adm.html và gọi khoi_tao_dau_trang_qt().
 */
function tai_dau_trang_qt() {
    const placeholder = document.getElementById("vung_dau_trang");
    if (!placeholder) {
        khoi_tao_dau_trang_qt();
        return Promise.resolve();
    }

    return fetch("../includes/header_adm.html")
        .then(res => {
            if (!res.ok) throw new Error("Không tải được ../includes/header_adm.html");
            return res.text();
        })
        .then(html => {
            placeholder.innerHTML = html;
            khoi_tao_dau_trang_qt();
        })
        .catch(err => {
            console.error(err);
            khoi_tao_dau_trang_qt();
        });
}

/**
 * Nhiệm vụ: Khởi tạo toàn bộ dữ liệu, bảng hiển thị, layout và các sự kiện form/bộ lọc
 * khi trang tải xong.
 */
// =========================================
// INITIALIZATION
// =========================================
document.addEventListener("DOMContentLoaded", () => {
    kiem_tra_dang_nhap_qt();
    tai_du_lieu_bo_nho();
    hien_thi_cac_bang();
    tai_dau_trang_qt();

    document.getElementById("nut_mo_them_khach_hang")?.addEventListener("click", () => mo_hop_thoai_khach_hang());
    document.getElementById("nut_dong_hop_thoai_khach_hang")?.addEventListener("click", dong_hop_thoai_khach_hang);
    document.getElementById("nut_huy_hop_thoai_khach_hang")?.addEventListener("click", dong_hop_thoai_khach_hang);

    document.getElementById("nut_mo_them_phuong_tien")?.addEventListener("click", () => mo_hop_thoai_phuong_tien());
    document.getElementById("nut_dong_hop_thoai_phuong_tien")?.addEventListener("click", dong_hop_thoai_phuong_tien);
    document.getElementById("nut_huy_hop_thoai_phuong_tien")?.addEventListener("click", dong_hop_thoai_phuong_tien);

    document.getElementById("kh_so_dien_thoai")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.querySelectorAll("#loc_hang_khach_hang .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#loc_hang_khach_hang .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentTier = btn.dataset.tier || "all";
            hien_thi_cac_bang();
        });
    });

    document.getElementById("bieu_mau_khach_hang")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const sdt = document.getElementById("kh_so_dien_thoai").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            return;
        }

        const editingMaKH = document.getElementById("dang_sua_ma_kh").value;
        const payload = {
            maKH: editingMaKH || tao_ma_tiep_theo("KH", DS_KhachHang, "maKH"),
            hoTen: document.getElementById("kh_ho_ten").value.trim(),
            sdt,
            email: document.getElementById("kh_email").value.trim(),
            hangKH: document.getElementById("kh_hang").value,
            diaChi: document.getElementById("kh_dia_chi").value.trim()
        };

        if (editingMaKH) {
            DS_KhachHang = DS_KhachHang.map(c => (c.maKH === editingMaKH ? payload : c));
        } else {
            DS_KhachHang.push(payload);
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_khach_hang();
    });

    document.getElementById("bieu_mau_phuong_tien")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const editingMaXe = document.getElementById("dang_sua_ma_xe").value;
        const payload = {
            maXe: editingMaXe || tao_ma_tiep_theo("XE", DS_PhuongTien, "maXe"),
            bienSo: document.getElementById("xe_bien_so").value.trim().toUpperCase(),
            hangXe: document.getElementById("xe_hang_xe").value.trim(),
            dongXe: document.getElementById("xe_dong_xe").value.trim(),
            mauSon: document.getElementById("xe_mau_son").value.trim(),
            namSX: parseInt(document.getElementById("xe_nam_sx").value, 10) || 2024,
            maKH: document.getElementById("xe_ma_kh").value,
            trangThai: document.getElementById("xe_trang_thai").value
        };

        if (editingMaXe) {
            DS_PhuongTien = DS_PhuongTien.map(v => (v.maXe === editingMaXe ? payload : v));
        } else {
            DS_PhuongTien.push(payload);
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_phuong_tien();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("thanh_ben_qt");
        const openBtn = document.getElementById("nut_mo_thanh_ben");
        if (sidebar?.classList.contains("dang_mo") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("dang_mo");
        }
    });
});