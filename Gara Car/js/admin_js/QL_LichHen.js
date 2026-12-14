// =========================================
// CONSTANTS & STATE
// =========================================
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
    "Chờ xác nhận": "trang_thai_cho",
    "Đang thực hiện": "trang_thai_dang_lam",
    "Hoàn tất": "trang_thai_hoan_tat",
    "Đã hủy": "trang_thai_da_huy"
};

const NEXT_STATUS_MAP = {
    "Chờ xác nhận": "Đang thực hiện",
    "Đang thực hiện": "Hoàn tất"
};

let DS_LichHen = [];
let DS_DichVu = [...DS_DichVu_MacDinh];
let currentStatus = "all";

// =========================================
// AUTH, HELPERS & STORAGE
// =========================================
/**
 * Kiểm tra trạng thái đăng nhập quản trị; chuyển về DangNhap.html nếu chưa đăng nhập.
 */
function kiem_tra_dang_nhap_qt() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

/**
 * Chống XSS khi render chuỗi nhập từ người dùng vào HTML.
 */
function thoat_ky_tu_html(value) {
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
function tai_du_lieu_lich_hen() {
    const saved = localStorage.getItem(STORAGE_BOOKINGS_KEY);
    if (!saved) {
        DS_LichHen = [...DS_LichHen_MacDinh];
        luu_du_lieu_lich_hen();
        return;
    }

    try {
        const parsed = JSON.parse(saved);
        DS_LichHen = Array.isArray(parsed) ? parsed : [...DS_LichHen_MacDinh];
    } catch {
        DS_LichHen = [...DS_LichHen_MacDinh];
        luu_du_lieu_lich_hen();
    }
}

/**
 * Lưu danh sách lịch hẹn hiện tại vào localStorage.
 */
function luu_du_lieu_lich_hen() {
    localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(DS_LichHen));
}

/**
 * Sinh mã lịch hẹn tự động kế tiếp theo định dạng LH001, LH002...
 */
function tao_ma_lich_hen_moi() {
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
function dinh_dang_ngay_hien_thi(isoDate) {
    if (!isoDate || !isoDate.includes("-")) return isoDate || "-";
    const [year, month, day] = isoDate.split("-");
    return `${day}/${month}/${year}`;
}

/**
 * Trả về HTML badge trạng thái theo lớp CSS dùng chung với dashboard.css.
 */
function lay_html_nhan_trang_thai(status) {
    const badgeClass = STATUS_BADGE_MAP[status] || "trang_thai_cho";
    return `<span class="nhan_trang_thai ${badgeClass}">${thoat_ky_tu_html(status)}</span>`;
}

/**
 * Tải danh sách dịch vụ từ ../data/dichvu.json để đổ vào form tạo/sửa lịch hẹn.
 */
function tai_lua_chon_dich_vu() {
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
            do_o_chon_dich_vu();
        });
}

/**
 * Đổ các tùy chọn dịch vụ vào select dịch vụ chính và dịch vụ kèm theo.
 */
function do_o_chon_dich_vu(selectedMain = "", selectedSub = "") {
    const mainSelect = document.getElementById("lh_dich_vu_chinh");
    const subSelect = document.getElementById("lh_dich_vu_phu");
    if (!mainSelect || !subSelect) return;

    const optionsList = [...DS_DichVu];
    [selectedMain, selectedSub].forEach(name => {
        if (name && !optionsList.includes(name)) {
            optionsList.push(name);
        }
    });

    mainSelect.innerHTML = `<option value="">-- Chọn dịch vụ chính --</option>` +
        optionsList.map(name => `<option value="${thoat_ky_tu_html(name)}">${thoat_ky_tu_html(name)}</option>`).join("");

    subSelect.innerHTML = `<option value="">-- Không chọn --</option>` +
        optionsList.map(name => `<option value="${thoat_ky_tu_html(name)}">${thoat_ky_tu_html(name)}</option>`).join("");

    if (selectedMain) mainSelect.value = selectedMain;
    if (selectedSub) subSelect.value = selectedSub;
}

/**
 * Cập nhật 4 thẻ KPI tổng quan trên trang QL_LichHen.
 */
// =========================================
// RENDER, MODALS & ACTIONS
// =========================================
function cap_nhat_chi_so_lich_hen() {
    const countByStatus = (status) => DS_LichHen.filter(item => item.trangThai === status).length;

    document.getElementById("chi_so_tong_lich_hen").textContent = String(DS_LichHen.length);
    document.getElementById("chi_so_lich_cho_xac_nhan").textContent = String(countByStatus("Chờ xác nhận"));
    document.getElementById("chi_so_lich_dang_thuc_hien").textContent = String(countByStatus("Đang thực hiện"));
    document.getElementById("chi_so_lich_hoan_tat").textContent = String(countByStatus("Hoàn tất"));
}

/**
 * Lọc theo từ khóa trên topbar + trạng thái và render bảng danh sách lịch hẹn.
 */
function hien_thi_bang_lich_hen() {
    const tbody = document.getElementById("than_bang_lich_hen");
    if (!tbody) return;

    const keyword = (document.getElementById("o_tim_kiem_tong_quan")?.value || "").trim().toLowerCase();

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
        cap_nhat_chi_so_lich_hen();
        return;
    }

    tbody.innerHTML = filtered
        .map(item => {
            const nextStatus = NEXT_STATUS_MAP[item.trangThai];
            const advanceBtn = nextStatus
                ? `<button type="button" class="nut_bieu_tuong_tron chuyen_buoc" title="Chuyển sang: ${thoat_ky_tu_html(nextStatus)}" onclick="chuyen_buoc_lich_hen('${thoat_ky_tu_html(item.maLich)}')">
                        <i class="fas fa-arrow-right"></i>
                   </button>`
                : "";

            const subServiceHtml = item.dichVuPhu
                ? `<span class="thong_tin_phu">+ ${thoat_ky_tu_html(item.dichVuPhu)}</span>`
                : "";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(item.maLich)}</strong></td>
                    <td>
                        <div class="o_khach_hang">
                            <strong>${thoat_ky_tu_html(item.hoTen)}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(item.sdt)}</span>
                        </div>
                    </td>
                    <td><strong>${thoat_ky_tu_html(item.bienSo)}</strong></td>
                    <td>
                        <div class="o_dich_vu">
                            <span>${thoat_ky_tu_html(item.dichVuChinh)}</span>
                            ${subServiceHtml}
                        </div>
                    </td>
                    <td>
                        <div class="o_thoi_gian">
                            <strong>${thoat_ky_tu_html(item.gioHen || "--:--")}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(dinh_dang_ngay_hien_thi(item.ngayHen))}</span>
                        </div>
                    </td>
                    <td>${lay_html_nhan_trang_thai(item.trangThai)}</td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem chi tiết" onclick="xem_chi_tiet_lich_hen('${thoat_ky_tu_html(item.maLich)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${advanceBtn}
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa lịch hẹn" onclick="sua_lich_hen('${thoat_ky_tu_html(item.maLich)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa lịch hẹn" onclick="xoa_lich_hen('${thoat_ky_tu_html(item.maLich)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_chi_so_lich_hen();
}

/**
 * Mở modal tạo mới hoặc chỉnh sửa thông tin lịch hẹn.
 */
function mo_hop_thoai_lich_hen(booking = null) {
    const modal = document.getElementById("hop_thoai_lich_hen");
    if (!modal) return;

    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("tieu_de_hop_thoai_lich_hen").textContent = booking
        ? `Cập nhật lịch hẹn ${booking.maLich}`
        : "Tạo lịch hẹn mới";
    document.getElementById("dang_sua_ma_lich").value = booking ? booking.maLich : "";
    document.getElementById("lh_ho_ten").value = booking ? booking.hoTen : "";
    document.getElementById("lh_so_dien_thoai").value = booking ? booking.sdt : "";
    document.getElementById("lh_email").value = booking ? booking.email || "" : "";
    document.getElementById("lh_bien_so").value = booking ? booking.bienSo : "";
    do_o_chon_dich_vu(booking ? booking.dichVuChinh : "", booking ? booking.dichVuPhu || "" : "");
    document.getElementById("lh_ngay_hen").value = booking ? booking.ngayHen : todayIso;
    document.getElementById("lh_gio_hen").value = booking ? booking.gioHen : "09:00";
    document.getElementById("lh_trang_thai").value = booking ? booking.trangThai : "Chờ xác nhận";
    document.getElementById("lh_ghi_chu").value = booking ? booking.ghiChu || "" : "";

    modal.classList.add("dang_mo");
}

function dong_hop_thoai_lich_hen() {
    document.getElementById("hop_thoai_lich_hen")?.classList.remove("dang_mo");
}

function dong_hop_thoai_chi_tiet() {
    document.getElementById("hop_thoai_chi_tiet")?.classList.remove("dang_mo");
}

/**
 * Hiển thị modal xem chi tiết và cho phép đổi nhanh trạng thái lịch hẹn.
 */
window.xem_chi_tiet_lich_hen = function (maLich) {
    const item = DS_LichHen.find(b => b.maLich === maLich);
    if (!item) return;

    document.getElementById("tieu_de_chi_tiet").textContent = `Chi tiết lịch hẹn ${item.maLich}`;
    const statuses = ["Chờ xác nhận", "Đang thực hiện", "Hoàn tất", "Đã hủy"];

    document.getElementById("noi_dung_chi_tiet_lich_hen").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Khách hàng</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(item.hoTen)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Số điện thoại</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(item.sdt)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Email</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(item.email || "Chưa cung cấp")}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Biển số xe</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(item.bienSo)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Ngày &amp; giờ hẹn</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(item.gioHen)} - ${thoat_ky_tu_html(dinh_dang_ngay_hien_thi(item.ngayHen))}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Trạng thái hiện tại</span>
                <div>${lay_html_nhan_trang_thai(item.trangThai)}</div>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Dịch vụ đăng ký</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(item.dichVuChinh)}${item.dichVuPhu ? ` + ${thoat_ky_tu_html(item.dichVuPhu)}` : ""}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Ghi chú</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(item.ghiChu || "Không có ghi chú")}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Cập nhật nhanh trạng thái</span>
                <div class="nut_doi_trang_thai_nhanh">
                    ${statuses.map(st => `
                        <button type="button" class="nut_loc ${item.trangThai === st ? "dang_chon" : ""}" onclick="dat_trang_thai_lich_hen('${thoat_ky_tu_html(item.maLich)}', '${thoat_ky_tu_html(st)}')">
                            ${thoat_ky_tu_html(st)}
                        </button>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    document.getElementById("hop_thoai_chi_tiet")?.classList.add("dang_mo");
};

window.sua_lich_hen = function (maLich) {
    const found = DS_LichHen.find(b => b.maLich === maLich);
    if (found) mo_hop_thoai_lich_hen(found);
};

window.chuyen_buoc_lich_hen = function (maLich) {
    const found = DS_LichHen.find(b => b.maLich === maLich);
    if (!found) return;
    const nextStatus = NEXT_STATUS_MAP[found.trangThai];
    if (!nextStatus) return;

    found.trangThai = nextStatus;
    luu_du_lieu_lich_hen();
    hien_thi_bang_lich_hen();
};

window.dat_trang_thai_lich_hen = function (maLich, newStatus) {
    const found = DS_LichHen.find(b => b.maLich === maLich);
    if (!found) return;

    found.trangThai = newStatus;
    luu_du_lieu_lich_hen();
    hien_thi_bang_lich_hen();
    window.xem_chi_tiet_lich_hen(maLich);
};

window.xoa_lich_hen = function (maLich) {
    if (!confirm(`Xóa lịch hẹn ${maLich}?`)) return;
    DS_LichHen = DS_LichHen.filter(b => b.maLich !== maLich);
    luu_du_lieu_lich_hen();
    hien_thi_bang_lich_hen();
};

/**
 * Sắp xếp lại sidebar + topbar từ includes/header_adm.html, đánh dấu menu active và gắn sự kiện.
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_LichHen.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(link => {
        link.classList.toggle("dang_chon", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("nut_mo_thanh_ben");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const searchInput = document.getElementById("o_tim_kiem_tong_quan");
    const adminNameDisplay = document.getElementById("ten_hien_thi_qt");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã lịch, khách hàng, SĐT, biển số, dịch vụ...";
        searchInput.addEventListener("input", hien_thi_bang_lich_hen);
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
 * Tải layout quản trị dùng chung từ ../includes/header_adm.html.
 */
function tai_dau_trang_qt() {
    const placeholder = document.getElementById("vung_dau_trang");
    if (!placeholder) {
        khoi_tao_dau_trang_qt();
        return Promise.resolve();
    }

    return fetch("../includes/header_adm.html")
        .then(res => {
            if (!res.ok) throw new Error("Không thể tải ../includes/header_adm.html");
            return res.text();
        })
        .then(html => {
            placeholder.innerHTML = html;
            khoi_tao_dau_trang_qt();
        })
        .catch(err => {
            console.error("Lỗi tải header quản trị:", err);
            khoi_tao_dau_trang_qt();
        });
}

// =========================================
// INITIALIZATION
// =========================================
document.addEventListener("DOMContentLoaded", () => {
    kiem_tra_dang_nhap_qt();
    tai_du_lieu_lich_hen();
    tai_lua_chon_dich_vu();
    hien_thi_bang_lich_hen();
    tai_dau_trang_qt();

    document.getElementById("nut_mo_them_lich_hen")?.addEventListener("click", () => mo_hop_thoai_lich_hen());
    document.getElementById("nut_dong_hop_thoai_lich_hen")?.addEventListener("click", dong_hop_thoai_lich_hen);
    document.getElementById("nut_huy_hop_thoai_lich_hen")?.addEventListener("click", dong_hop_thoai_lich_hen);
    document.getElementById("nut_dong_hop_thoai_chi_tiet")?.addEventListener("click", dong_hop_thoai_chi_tiet);
    document.getElementById("nut_dong_chan_chi_tiet")?.addEventListener("click", dong_hop_thoai_chi_tiet);

    document.getElementById("hop_thoai_lich_hen")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_lich_hen") dong_hop_thoai_lich_hen();
    });

    document.getElementById("hop_thoai_chi_tiet")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_chi_tiet") dong_hop_thoai_chi_tiet();
    });

    document.getElementById("lh_so_dien_thoai")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.querySelectorAll("#nhom_loc_trang_thai .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#nhom_loc_trang_thai .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentStatus = btn.dataset.status || "all";
            hien_thi_bang_lich_hen();
        });
    });

    document.getElementById("bieu_mau_dat_lich")?.addEventListener("submit", (e) => {
        e.preventDefault();

        const sdt = document.getElementById("lh_so_dien_thoai").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("lh_so_dien_thoai").focus();
            return;
        }

        const editingMaLich = document.getElementById("dang_sua_ma_lich").value;
        const payload = {
            maLich: editingMaLich || tao_ma_lich_hen_moi(),
            hoTen: document.getElementById("lh_ho_ten").value.trim(),
            sdt,
            email: document.getElementById("lh_email").value.trim(),
            bienSo: document.getElementById("lh_bien_so").value.trim().toUpperCase(),
            dichVuChinh: document.getElementById("lh_dich_vu_chinh").value,
            dichVuPhu: document.getElementById("lh_dich_vu_phu").value,
            ngayHen: document.getElementById("lh_ngay_hen").value,
            gioHen: document.getElementById("lh_gio_hen").value,
            trangThai: document.getElementById("lh_trang_thai").value,
            ghiChu: document.getElementById("lh_ghi_chu").value.trim()
        };

        if (editingMaLich) {
            DS_LichHen = DS_LichHen.map(item => (item.maLich === editingMaLich ? payload : item));
        } else {
            DS_LichHen.unshift(payload);
        }

        luu_du_lieu_lich_hen();
        hien_thi_bang_lich_hen();
        dong_hop_thoai_lich_hen();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("thanh_ben_qt");
        const openBtn = document.getElementById("nut_mo_thanh_ben");
        if (sidebar?.classList.contains("dang_mo") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("dang_mo");
        }
    });

    window.addEventListener("storage", (e) => {
        if (e.key === STORAGE_BOOKINGS_KEY) {
            tai_du_lieu_lich_hen();
            hien_thi_bang_lich_hen();
        }
    });
});
