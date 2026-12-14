// =========================================
// CONSTANTS & STATE
// =========================================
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

function dinh_dang_tien_vnd(price) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND"
    }).format(Number(price) || 0);
}

/**
 * Chuyển đường dẫn ảnh tương đối từ gốc (images/...) sang ../images/... cho trang trong admin/.
 */
function xu_ly_duong_dan_anh_qt(path) {
    const clean = String(path || "").trim();
    if (!clean) return "../images/banner.jpg";
    if (/^(https?:\/\/|\.\.\/|\/|data:)/i.test(clean)) return clean;
    return `../${clean}`;
}

function chuan_hoa_dich_vu(item) {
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

function luu_kho_dich_vu() {
    localStorage.setItem(STORAGE_SERVICES_KEY, JSON.stringify(DS_DichVu));
}

/**
 * Nạp danh sách dịch vụ từ localStorage hoặc khởi tạo từ ../data/dichvu.json.
 */
function khoi_tao_du_lieu_dich_vu() {
    const saved = localStorage.getItem(STORAGE_SERVICES_KEY);
    if (saved !== null) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                DS_DichVu = parsed.map(chuan_hoa_dich_vu);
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
                ? data.map(chuan_hoa_dich_vu)
                : DS_DichVu_MacDinh.map(chuan_hoa_dich_vu);
            luu_kho_dich_vu();
        })
        .catch(() => {
            DS_DichVu = DS_DichVu_MacDinh.map(chuan_hoa_dich_vu);
            luu_kho_dich_vu();
        });
}

function tao_ma_dich_vu_moi() {
    let maxNum = 0;
    DS_DichVu.forEach(item => {
        const num = parseInt(String(item.maDV || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `DV${String(maxNum + 1).padStart(2, "0")}`;
}

// =========================================
// RENDER, MODALS & ACTIONS
// =========================================
function cap_nhat_chi_so_dich_vu() {
    const total = DS_DichVu.length;
    const activeCount = DS_DichVu.filter(s => s.trangThai === "Đang cung cấp").length;
    const premiumCount = DS_DichVu.filter(s => Number(s.gia) > 5000000).length;
    const avgPrice = total > 0
        ? Math.round(DS_DichVu.reduce((sum, s) => sum + (Number(s.gia) || 0), 0) / total)
        : 0;

    document.getElementById("chi_so_tong_dich_vu").textContent = String(total);
    document.getElementById("chi_so_dich_vu_dang_cung_cap").textContent = String(activeCount);
    document.getElementById("chi_so_gia_trung_binh").textContent = dinh_dang_tien_vnd(avgPrice);
    document.getElementById("chi_so_dich_vu_cao_cap").textContent = String(premiumCount);
}

function khop_bo_loc_gia_trang_thai(service) {
    const price = Number(service.gia) || 0;
    if (currentFilter === "under-1m") return price < 1000000;
    if (currentFilter === "1m-5m") return price >= 1000000 && price <= 5000000;
    if (currentFilter === "5m-10m") return price > 5000000 && price <= 10000000;
    if (currentFilter === "over-10m") return price > 10000000;
    if (currentFilter === "paused") return service.trangThai === "Tạm ngưng";
    return true;
}

function hien_thi_bang_dich_vu() {
    const tbody = document.getElementById("than_bang_dich_vu");
    if (!tbody) return;

    const keyword = (document.getElementById("o_tim_kiem_tong_quan")?.value || "").trim().toLowerCase();

    const filtered = DS_DichVu.filter(service => {
        if (!khop_bo_loc_gia_trang_thai(service)) return false;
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
        cap_nhat_chi_so_dich_vu();
        return;
    }

    tbody.innerHTML = filtered
        .map(service => {
            const imgSrc = xu_ly_duong_dan_anh_qt(service.hinhAnh);
            const statusClass = service.trangThai === "Đang cung cấp" ? "trang_thai_hoan_tat" : "trang_thai_tam_ngung";
            const materialsHtml = (service.vatTuDiKem || []).length > 0
                ? service.vatTuDiKem
                    .slice(0, 3)
                    .map(mat => `<span class="the_vat_tu">${thoat_ky_tu_html(mat)}</span>`)
                    .join("")
                : `<span class="thong_tin_phu">Không kèm vật tư</span>`;

            const toggleTitle = service.trangThai === "Đang cung cấp" ? "Tạm ngưng dịch vụ" : "Mở lại dịch vụ";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(service.maDV)}</strong></td>
                    <td>
                        <div class="o_thong_tin_dich_vu">
                            <img src="${thoat_ky_tu_html(imgSrc)}" alt="${thoat_ky_tu_html(service.tenDV)}" class="anh_nho_dich_vu" onerror="this.src='../images/banner.jpg'">
                            <div class="o_xep_chong">
                                <strong>${thoat_ky_tu_html(service.tenDV)}</strong>
                                <span class="thong_tin_phu dong_mo_ta_dich_vu">${thoat_ky_tu_html(service.moTa)}</span>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div class="danh_sach_the_vat_tu">${materialsHtml}</div>
                    </td>
                    <td><span class="chu_gia_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(service.gia))}</span></td>
                    <td><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(service.trangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem chi tiết" onclick="xem_chi_tiet_dich_vu('${thoat_ky_tu_html(service.maDV)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa dịch vụ" onclick="sua_dich_vu('${thoat_ky_tu_html(service.maDV)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron chuyen_trang_thai" title="${toggleTitle}" onclick="doi_trang_thai_dich_vu('${thoat_ky_tu_html(service.maDV)}')">
                                <i class="fas fa-power-off"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa dịch vụ" onclick="xoa_dich_vu('${thoat_ky_tu_html(service.maDV)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_chi_so_dich_vu();
}

function mo_hop_thoai_them_dich_vu(service = null) {
    document.getElementById("tieu_de_hop_thoai_dich_vu").textContent = service
        ? `Cập nhật dịch vụ ${service.maDV}`
        : "Thêm dịch vụ mới";
    document.getElementById("dang_sua_ma_dv").value = service ? service.maDV : "";

    const codeInput = document.getElementById("dv_ma_dv");
    codeInput.value = service ? service.maDV : tao_ma_dich_vu_moi();
    codeInput.readOnly = Boolean(service);

    document.getElementById("dv_gia").value = service ? service.gia : "";
    document.getElementById("dv_ten_dv").value = service ? service.tenDV : "";
    document.getElementById("dv_hinh_anh").value = service ? service.hinhAnh : "images/banner.jpg";
    document.getElementById("dv_trang_thai").value = service ? service.trangThai : "Đang cung cấp";
    document.getElementById("dv_mo_ta").value = service ? service.moTa : "";
    document.getElementById("dv_vat_tu").value = service ? (service.vatTuDiKem || []).join(", ") : "";
    document.getElementById("dv_chi_tiet_mo_ta").value = service ? service.chiTietMoTa : "";

    document.getElementById("hop_thoai_dich_vu")?.classList.add("dang_mo");
}

function dong_hop_thoai_them_dich_vu() {
    document.getElementById("hop_thoai_dich_vu")?.classList.remove("dang_mo");
}

function dong_hop_thoai_chi_tiet_dich_vu() {
    document.getElementById("hop_thoai_chi_tiet_dich_vu")?.classList.remove("dang_mo");
}

window.xem_chi_tiet_dich_vu = function (maDV) {
    const service = DS_DichVu.find(s => s.maDV === maDV);
    if (!service) return;

    currentDetailMaDV = service.maDV;
    const statusClass = service.trangThai === "Đang cung cấp" ? "trang_thai_hoan_tat" : "trang_thai_tam_ngung";
    const imgSrc = xu_ly_duong_dan_anh_qt(service.hinhAnh);
    const materialsHtml = (service.vatTuDiKem || []).length > 0
        ? service.vatTuDiKem.map(m => `<span class="the_vat_tu">${thoat_ky_tu_html(m)}</span>`).join("")
        : `<span class="thong_tin_phu">Không có vật tư đi kèm</span>`;

    document.getElementById("tieu_de_chi_tiet_dich_vu").textContent = `Chi tiết dịch vụ ${service.maDV}`;
    document.getElementById("noi_dung_chi_tiet_dich_vu").innerHTML = `
        <div class="anh_chi_tiet">
            <img src="${thoat_ky_tu_html(imgSrc)}" alt="${thoat_ky_tu_html(service.tenDV)}" onerror="this.src='../images/banner.jpg'">
            <div class="luoi_chi_tiet">
                <div class="muc_chi_tiet rong_toan_bo">
                    <span class="nhan_chi_tiet">Tên dịch vụ</span>
                    <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(service.tenDV)}</span>
                </div>
                <div class="muc_chi_tiet">
                    <span class="nhan_chi_tiet">Đơn giá niêm yết</span>
                    <span class="gia_tri_chi_tiet chu_gia_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(service.gia))}</span>
                </div>
                <div class="muc_chi_tiet">
                    <span class="nhan_chi_tiet">Trạng thái</span>
                    <div><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(service.trangThai)}</span></div>
                </div>
            </div>
        </div>
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Mô tả ngắn</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(service.moTa || "-")}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Vật tư đi kèm</span>
                <div class="danh_sach_the_vat_tu" style="max-width:none;margin-top:4px;">${materialsHtml}</div>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Quy trình &amp; chi tiết thi công</span>
                <span style="font-size:14px;color:#444;line-height:1.6;">${thoat_ky_tu_html(service.chiTietMoTa || "Chưa cập nhật mô tả chi tiết.")}</span>
            </div>
        </div>
    `;

    document.getElementById("hop_thoai_chi_tiet_dich_vu")?.classList.add("dang_mo");
};

window.sua_dich_vu = function (maDV) {
    const found = DS_DichVu.find(s => s.maDV === maDV);
    if (found) mo_hop_thoai_them_dich_vu(found);
};

window.doi_trang_thai_dich_vu = function (maDV) {
    const found = DS_DichVu.find(s => s.maDV === maDV);
    if (!found) return;

    found.trangThai = found.trangThai === "Đang cung cấp" ? "Tạm ngưng" : "Đang cung cấp";
    luu_kho_dich_vu();
    hien_thi_bang_dich_vu();
};

window.xoa_dich_vu = function (maDV) {
    if (!confirm(`Xóa dịch vụ ${maDV}?`)) return;
    DS_DichVu = DS_DichVu.filter(s => s.maDV !== maDV);
    luu_kho_dich_vu();
    hien_thi_bang_dich_vu();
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_DichVu.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(link => {
        link.classList.toggle("dang_chon", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("nut_mo_thanh_ben");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const searchInput = document.getElementById("o_tim_kiem_tong_quan");
    const adminNameDisplay = document.getElementById("ten_hien_thi_qt");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã DV, tên dịch vụ, mô tả, vật tư...";
        searchInput.addEventListener("input", hien_thi_bang_dich_vu);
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
    khoi_tao_du_lieu_dich_vu().then(() => {
        hien_thi_bang_dich_vu();
    });
    tai_dau_trang_qt();

    document.getElementById("nut_mo_them_dich_vu")?.addEventListener("click", () => mo_hop_thoai_them_dich_vu());
    document.getElementById("nut_dong_hop_thoai_them_dv")?.addEventListener("click", dong_hop_thoai_them_dich_vu);
    document.getElementById("nut_huy_hop_thoai_them_dv")?.addEventListener("click", dong_hop_thoai_them_dich_vu);

    document.getElementById("nut_dong_chi_tiet_dich_vu")?.addEventListener("click", dong_hop_thoai_chi_tiet_dich_vu);
    document.getElementById("nut_dong_chan_chi_tiet_dv")?.addEventListener("click", dong_hop_thoai_chi_tiet_dich_vu);
    document.getElementById("nut_sua_tu_chi_tiet")?.addEventListener("click", () => {
        const maDV = currentDetailMaDV;
        dong_hop_thoai_chi_tiet_dich_vu();
        if (maDV) window.sua_dich_vu(maDV);
    });

    document.getElementById("hop_thoai_dich_vu")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_dich_vu") dong_hop_thoai_them_dich_vu();
    });
    document.getElementById("hop_thoai_chi_tiet_dich_vu")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_chi_tiet_dich_vu") dong_hop_thoai_chi_tiet_dich_vu();
    });

    document.querySelectorAll("#nhom_loc_dich_vu .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#nhom_loc_dich_vu .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentFilter = btn.dataset.filter || "all";
            hien_thi_bang_dich_vu();
        });
    });

    document.getElementById("bieu_mau_dich_vu")?.addEventListener("submit", (e) => {
        e.preventDefault();

        const editingMaDV = document.getElementById("dang_sua_ma_dv").value;
        const maDV = document.getElementById("dv_ma_dv").value.trim().toUpperCase();
        if (!editingMaDV && DS_DichVu.some(s => s.maDV === maDV)) {
            alert(`Mã dịch vụ ${maDV} đã tồn tại.`);
            return;
        }

        const vatTuRaw = document.getElementById("dv_vat_tu").value;
        const vatTuDiKem = vatTuRaw
            .split(",")
            .map(item => item.trim())
            .filter(Boolean);

        const payload = chuan_hoa_dich_vu({
            maDV,
            tenDV: document.getElementById("dv_ten_dv").value,
            hinhAnh: document.getElementById("dv_hinh_anh").value || "images/banner.jpg",
            moTa: document.getElementById("dv_mo_ta").value,
            chiTietMoTa: document.getElementById("dv_chi_tiet_mo_ta").value,
            vatTuDiKem,
            gia: Number(document.getElementById("dv_gia").value) || 0,
            trangThai: document.getElementById("dv_trang_thai").value
        });

        if (editingMaDV) {
            DS_DichVu = DS_DichVu.map(s => (s.maDV === editingMaDV ? payload : s));
        } else {
            DS_DichVu.unshift(payload);
        }

        luu_kho_dich_vu();
        hien_thi_bang_dich_vu();
        dong_hop_thoai_them_dich_vu();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("thanh_ben_qt");
        const openBtn = document.getElementById("nut_mo_thanh_ben");
        if (sidebar?.classList.contains("dang_mo") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("dang_mo");
        }
    });
});
