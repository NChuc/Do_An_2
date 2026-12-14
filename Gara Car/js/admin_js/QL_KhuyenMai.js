// =========================================
// CONSTANTS & STATE
// =========================================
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
    "Đang diễn ra": "trang_thai_hoan_tat",
    "Sắp diễn ra": "trang_thai_cho",
    "Đã kết thúc": "trang_thai_da_ket_thuc"
};

const NEXT_STATUS_MAP = {
    "Sắp diễn ra": "Đang diễn ra",
    "Đang diễn ra": "Đã kết thúc"
};

let DS_KhuyenMai = [];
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

function thoat_ky_tu_html(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function dinh_dang_ngay_vn(dateStr) {
    if (!dateStr) return "-";
    const datePart = String(dateStr).split("T")[0];
    if (!datePart.includes("-")) return dateStr;
    const [year, month, day] = datePart.split("-");
    return `${day}/${month}/${year}`;
}

function chuyen_ngay_iso(dateStr) {
    if (!dateStr) return "";
    return String(dateStr).split("T")[0];
}

function chuan_hoa_khuyen_mai(item) {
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

function luu_kho_khuyen_mai() {
    localStorage.setItem(STORAGE_PROMOS_KEY, JSON.stringify(DS_KhuyenMai));
}

/**
 * Nạp dữ liệu khuyến mãi từ localStorage hoặc khởi tạo từ ../data/KhuyenMai.json.
 */
function khoi_tao_du_lieu_khuyen_mai() {
    const saved = localStorage.getItem(STORAGE_PROMOS_KEY);
    if (saved !== null) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                DS_KhuyenMai = parsed.map(chuan_hoa_khuyen_mai);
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
                ? data.map(chuan_hoa_khuyen_mai)
                : DS_KhuyenMai_MacDinh.map(chuan_hoa_khuyen_mai);
            luu_kho_khuyen_mai();
        })
        .catch(() => {
            DS_KhuyenMai = DS_KhuyenMai_MacDinh.map(chuan_hoa_khuyen_mai);
            luu_kho_khuyen_mai();
        });
}

// =========================================
// RENDER, MODALS & ACTIONS
// =========================================
function cap_nhat_chi_so_khuyen_mai() {
    const total = DS_KhuyenMai.length;
    const ongoing = DS_KhuyenMai.filter(p => p.TrangThai === "Đang diễn ra").length;
    const upcoming = DS_KhuyenMai.filter(p => p.TrangThai === "Sắp diễn ra").length;
    const maxDiscount = DS_KhuyenMai.reduce((max, p) => Math.max(max, Number(p.PhanTramGiam) || 0), 0);

    document.getElementById("chi_so_tong_khuyen_mai").textContent = String(total);
    document.getElementById("chi_so_km_dang_dien_ra").textContent = String(ongoing);
    document.getElementById("chi_so_km_sap_dien_ra").textContent = String(upcoming);
    document.getElementById("chi_so_muc_giam_cao_nhat").textContent = `${maxDiscount}%`;
}

function hien_thi_bang_khuyen_mai() {
    const tbody = document.getElementById("than_bang_khuyen_mai");
    if (!tbody) return;

    const keyword = (document.getElementById("o_tim_kiem_tong_quan")?.value || "").trim().toLowerCase();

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
        cap_nhat_chi_so_khuyen_mai();
        return;
    }

    tbody.innerHTML = filtered
        .map(promo => {
            const statusClass = STATUS_BADGE_MAP[promo.TrangThai] || "trang_thai_da_ket_thuc";
            const nextStatus = NEXT_STATUS_MAP[promo.TrangThai];
            const advanceBtn = nextStatus
                ? `<button type="button" class="nut_bieu_tuong_tron chuyen_buoc" title="Chuyển sang: ${thoat_ky_tu_html(nextStatus)}" onclick="chuyen_buoc_khuyen_mai('${thoat_ky_tu_html(promo.MaKM)}')">
                        <i class="fas fa-arrow-right"></i>
                   </button>`
                : "";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(promo.MaKM)}</strong></td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(promo.TenKM)}</strong>
                            ${promo.MoTa ? `<span class="thong_tin_phu">${thoat_ky_tu_html(promo.MoTa)}</span>` : ""}
                        </div>
                    </td>
                    <td><span class="the_giam_gia">GIẢM ${thoat_ky_tu_html(promo.PhanTramGiam)}%</span></td>
                    <td>
                        <div class="o_xep_chong">
                            <span>Từ ${thoat_ky_tu_html(dinh_dang_ngay_vn(promo.NgayBatDau))}</span>
                            <span class="thong_tin_phu">Đến ${thoat_ky_tu_html(dinh_dang_ngay_vn(promo.NgayKetThuc))}</span>
                        </div>
                    </td>
                    <td><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(promo.TrangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem chi tiết" onclick="xem_chi_tiet_khuyen_mai('${thoat_ky_tu_html(promo.MaKM)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${advanceBtn}
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa khuyến mãi" onclick="sua_khuyen_mai('${thoat_ky_tu_html(promo.MaKM)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa khuyến mãi" onclick="xoa_khuyen_mai('${thoat_ky_tu_html(promo.MaKM)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_chi_so_khuyen_mai();
}

function mo_hop_thoai_khuyen_mai(promo = null) {
    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("tieu_de_hop_thoai_khuyen_mai").textContent = promo
        ? `Cập nhật khuyến mãi ${promo.MaKM}`
        : "Tạo khuyến mãi mới";
    document.getElementById("dang_sua_ma_km").value = promo ? promo.MaKM : "";

    const codeInput = document.getElementById("km_ma_km");
    codeInput.value = promo ? promo.MaKM : `KM-${Math.floor(100 + Math.random() * 900)}`;
    codeInput.readOnly = Boolean(promo);

    document.getElementById("km_phan_tram").value = promo ? promo.PhanTramGiam : 10;
    document.getElementById("km_ten_km").value = promo ? promo.TenKM : "";
    document.getElementById("km_ngay_bat_dau").value = promo ? chuyen_ngay_iso(promo.NgayBatDau) : todayIso;
    document.getElementById("km_ngay_ket_thuc").value = promo ? chuyen_ngay_iso(promo.NgayKetThuc) : "";
    document.getElementById("km_trang_thai").value = promo ? promo.TrangThai : "Đang diễn ra";
    document.getElementById("km_mo_ta").value = promo ? promo.MoTa || "" : "";

    document.getElementById("hop_thoai_khuyen_mai")?.classList.add("dang_mo");
}

function dong_hop_thoai_khuyen_mai() {
    document.getElementById("hop_thoai_khuyen_mai")?.classList.remove("dang_mo");
}

function dong_hop_thoai_chi_tiet_khuyen_mai() {
    document.getElementById("hop_thoai_chi_tiet_khuyen_mai")?.classList.remove("dang_mo");
}

window.xem_chi_tiet_khuyen_mai = function (maKM) {
    const promo = DS_KhuyenMai.find(p => p.MaKM === maKM);
    if (!promo) return;

    const statusClass = STATUS_BADGE_MAP[promo.TrangThai] || "trang_thai_da_ket_thuc";
    const statuses = ["Đang diễn ra", "Sắp diễn ra", "Đã kết thúc"];

    document.getElementById("tieu_de_chi_tiet_khuyen_mai").textContent = `Chi tiết khuyến mãi ${promo.MaKM}`;
    document.getElementById("noi_dung_chi_tiet_khuyen_mai").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Tên chương trình</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(promo.TenKM)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mức ưu đãi</span>
                <span class="the_giam_gia">GIẢM ${thoat_ky_tu_html(promo.PhanTramGiam)}%</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Trạng thái hiện tại</span>
                <div><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(promo.TrangThai)}</span></div>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Ngày bắt đầu</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(promo.NgayBatDau))}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Ngày kết thúc</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(promo.NgayKetThuc))}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Điều kiện / Ghi chú áp dụng</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(promo.MoTa || "Không có ghi chú bổ sung")}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Cập nhật nhanh trạng thái</span>
                <div class="nut_doi_trang_thai_nhanh">
                    ${statuses.map(st => `
                        <button type="button" class="nut_loc ${promo.TrangThai === st ? "dang_chon" : ""}" onclick="dat_trang_thai_khuyen_mai('${thoat_ky_tu_html(promo.MaKM)}', '${thoat_ky_tu_html(st)}')">
                            ${thoat_ky_tu_html(st)}
                        </button>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    document.getElementById("hop_thoai_chi_tiet_khuyen_mai")?.classList.add("dang_mo");
};

window.dat_trang_thai_khuyen_mai = function (maKM, newStatus) {
    const found = DS_KhuyenMai.find(p => p.MaKM === maKM);
    if (!found) return;

    found.TrangThai = newStatus;
    luu_kho_khuyen_mai();
    hien_thi_bang_khuyen_mai();
    window.xem_chi_tiet_khuyen_mai(maKM);
};

window.chuyen_buoc_khuyen_mai = function (maKM) {
    const found = DS_KhuyenMai.find(p => p.MaKM === maKM);
    if (!found) return;
    const nextStatus = NEXT_STATUS_MAP[found.TrangThai];
    if (!nextStatus) return;

    found.TrangThai = nextStatus;
    luu_kho_khuyen_mai();
    hien_thi_bang_khuyen_mai();
};

window.sua_khuyen_mai = function (maKM) {
    const found = DS_KhuyenMai.find(p => p.MaKM === maKM);
    if (found) mo_hop_thoai_khuyen_mai(found);
};

window.xoa_khuyen_mai = function (maKM) {
    if (!confirm(`Xóa chương trình khuyến mãi ${maKM}?`)) return;
    DS_KhuyenMai = DS_KhuyenMai.filter(p => p.MaKM !== maKM);
    luu_kho_khuyen_mai();
    hien_thi_bang_khuyen_mai();
};

/* =========================================
   HEADER QUẢN TRỊ & KHỞI TẠO
========================================= */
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_KhuyenMai.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(link => {
        link.classList.toggle("dang_chon", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("nut_mo_thanh_ben");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const searchInput = document.getElementById("o_tim_kiem_tong_quan");
    const adminNameDisplay = document.getElementById("ten_hien_thi_qt");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã KM, tên chương trình, mức giảm...";
        searchInput.addEventListener("input", hien_thi_bang_khuyen_mai);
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
    khoi_tao_du_lieu_khuyen_mai().then(() => {
        hien_thi_bang_khuyen_mai();
    });
    tai_dau_trang_qt();

    document.getElementById("nut_mo_them_khuyen_mai")?.addEventListener("click", () => mo_hop_thoai_khuyen_mai());
    document.getElementById("nut_dong_hop_thoai_khuyen_mai")?.addEventListener("click", dong_hop_thoai_khuyen_mai);
    document.getElementById("nut_huy_hop_thoai_khuyen_mai")?.addEventListener("click", dong_hop_thoai_khuyen_mai);

    document.getElementById("nut_dong_chi_tiet_khuyen_mai")?.addEventListener("click", dong_hop_thoai_chi_tiet_khuyen_mai);
    document.getElementById("nut_dong_chan_chi_tiet_km")?.addEventListener("click", dong_hop_thoai_chi_tiet_khuyen_mai);

    document.getElementById("hop_thoai_khuyen_mai")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_khuyen_mai") dong_hop_thoai_khuyen_mai();
    });
    document.getElementById("hop_thoai_chi_tiet_khuyen_mai")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_chi_tiet_khuyen_mai") dong_hop_thoai_chi_tiet_khuyen_mai();
    });

    document.querySelectorAll("#nhom_loc_khuyen_mai .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#nhom_loc_khuyen_mai .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentStatus = btn.dataset.status || "all";
            hien_thi_bang_khuyen_mai();
        });
    });

    document.getElementById("bieu_mau_khuyen_mai")?.addEventListener("submit", (e) => {
        e.preventDefault();

        const editingMaKM = document.getElementById("dang_sua_ma_km").value;
        const maKM = document.getElementById("km_ma_km").value.trim().toUpperCase();
        const ngayBatDau = document.getElementById("km_ngay_bat_dau").value;
        const ngayKetThuc = document.getElementById("km_ngay_ket_thuc").value;
        const phanTram = Number(document.getElementById("km_phan_tram").value);

        if (!editingMaKM && DS_KhuyenMai.some(p => p.MaKM === maKM)) {
            alert(`Mã khuyến mãi ${maKM} đã tồn tại.`);
            return;
        }

        if (ngayBatDau && ngayKetThuc && ngayKetThuc < ngayBatDau) {
            alert("Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.");
            document.getElementById("km_ngay_ket_thuc").focus();
            return;
        }

        if (Number.isNaN(phanTram) || phanTram <= 0 || phanTram > 100) {
            alert("Phần trăm giảm giá phải nằm trong khoảng từ 0.5% đến 100%.");
            return;
        }

        const payload = chuan_hoa_khuyen_mai({
            MaKM: maKM,
            TenKM: document.getElementById("km_ten_km").value,
            PhanTramGiam: phanTram,
            NgayBatDau: `${ngayBatDau}T08:00:00`,
            NgayKetThuc: `${ngayKetThuc}T23:59:59`,
            TrangThai: document.getElementById("km_trang_thai").value,
            MoTa: document.getElementById("km_mo_ta").value
        });

        if (editingMaKM) {
            DS_KhuyenMai = DS_KhuyenMai.map(p => (p.MaKM === editingMaKM ? payload : p));
        } else {
            DS_KhuyenMai.unshift(payload);
        }

        luu_kho_khuyen_mai();
        hien_thi_bang_khuyen_mai();
        dong_hop_thoai_khuyen_mai();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("thanh_ben_qt");
        const openBtn = document.getElementById("nut_mo_thanh_ben");
        if (sidebar?.classList.contains("dang_mo") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("dang_mo");
        }
    });
});
