// =========================================
// CONSTANTS & STATE
// =========================================
const STORAGE_SUPPLIES_KEY = "autogara_vattu";
const STORAGE_SUPPLIERS_KEY = "autogara_nhaphanphoi";

const DS_NhaPhanPhoi_MacDinh = [
    {
        maNPP: "NPP01",
        tenNPP: "3M Việt Nam Auto",
        nguoiLienHe: "Nguyễn Văn Hùng",
        sdt: "0918776655",
        email: "sales@3mauto.vn",
        diaChi: "KCN Tân Bình, TP.HCM",
        trangThai: "Đang hợp tác"
    },
    {
        maNPP: "NPP02",
        tenNPP: "Sonax Chính Hãng",
        nguoiLienHe: "Trần Minh Đức",
        sdt: "0972889900",
        email: "contact@sonaxvietnam.vn",
        diaChi: "120 Nguyễn Xiển, Thanh Xuân, Hà Nội",
        trangThai: "Đang hợp tác"
    },
    {
        maNPP: "NPP03",
        tenNPP: "Wurth Auto Care",
        nguoiLienHe: "Lê Thu Trang",
        sdt: "0945113355",
        email: "order@wurthcare.vn",
        diaChi: "Long Biên, Hà Nội",
        trangThai: "Đang hợp tác"
    },
    {
        maNPP: "NPP04",
        tenNPP: "Zestech & Vietmap Distribution",
        nguoiLienHe: "Phạm Quốc Khánh",
        sdt: "0903224466",
        email: "hotro@zestechvietmap.vn",
        diaChi: "Cầu Giấy, Hà Nội",
        trangThai: "Đang hợp tác"
    },
    {
        maNPP: "NPP05",
        tenNPP: "Phụ tùng Ô tô Thiên Minh",
        nguoiLienHe: "Hoàng Gia Huy",
        sdt: "0934556688",
        email: "thienminhauto@gmail.com",
        diaChi: "Hai Bà Trưng, Hà Nội",
        trangThai: "Đang hợp tác"
    }
];

const DS_VatTu_MacDinh = [
    { maVT: "VT01", tenVT: "Cuộn phim cách nhiệt 3M Crystalline", nhomVT: "Phim & Kính", maNPP: "NPP01", donViTinh: "Cuộn", tonKho: 6, mucToiThieu: 2, donGiaNhap: 18500000 },
    { maVT: "VT02", tenVT: "Dung dịch rửa xe Sonax", nhomVT: "Hóa chất & Sơn phủ", maNPP: "NPP02", donViTinh: "Can", tonKho: 18, mucToiThieu: 5, donGiaNhap: 420000 },
    { maVT: "VT03", tenVT: "Dung dịch phủ Ceramic Pro 9H", nhomVT: "Hóa chất & Sơn phủ", maNPP: "NPP03", donViTinh: "Bộ", tonKho: 4, mucToiThieu: 4, donGiaNhap: 2400000 },
    { maVT: "VT04", tenVT: "Màn hình Android Zestech Z800+", nhomVT: "Thiết bị điện tử", maNPP: "NPP04", donViTinh: "Bộ", tonKho: 3, mucToiThieu: 2, donGiaNhap: 8200000 },
    { maVT: "VT05", tenVT: "Sơn phủ gầm cao su non Wurth", nhomVT: "Hóa chất & Sơn phủ", maNPP: "NPP03", donViTinh: "Chai", tonKho: 28, mucToiThieu: 10, donGiaNhap: 320000 },
    { maVT: "VT06", tenVT: "Cặp bi LED X-Light V30", nhomVT: "Thiết bị điện tử", maNPP: "NPP05", donViTinh: "Cặp", tonKho: 2, mucToiThieu: 3, donGiaNhap: 3900000 },
    { maVT: "VT07", tenVT: "Camera hành trình Vietmap M1", nhomVT: "Thiết bị điện tử", maNPP: "NPP04", donViTinh: "Bộ", tonKho: 5, mucToiThieu: 2, donGiaNhap: 2800000 },
    { maVT: "VT08", tenVT: "Cuộn màng bảo vệ sơn PPF TPU", nhomVT: "Phim & Kính", maNPP: "NPP01", donViTinh: "Cuộn", tonKho: 0, mucToiThieu: 2, donGiaNhap: 16500000 },
    { maVT: "VT09", tenVT: "Bộ ngàm khóa cửa hít tự động", nhomVT: "Nội thất & Phụ kiện", maNPP: "NPP05", donViTinh: "Bộ", tonKho: 4, mucToiThieu: 2, donGiaNhap: 8900000 },
    { maVT: "VT10", tenVT: "Bộ thảm da lót sàn 6D", nhomVT: "Nội thất & Phụ kiện", maNPP: "NPP05", donViTinh: "Bộ", tonKho: 9, mucToiThieu: 4, donGiaNhap: 850000 }
];

let DS_VatTu = [];
let DS_NhaPhanPhoi = [];
let currentStockFilter = "all";

// =========================================
// AUTH, HELPERS & STORAGE
// =========================================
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

function dinh_dang_tien_vnd(amount) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND"
    }).format(Math.round(Number(amount) || 0));
}

function lay_trang_thai_ton_kho(supply) {
    const qty = Number(supply.tonKho) || 0;
    const min = Number(supply.mucToiThieu) || 1;
    if (qty <= 0) return "Hết hàng";
    if (qty <= min) return "Sắp hết";
    return "Còn hàng";
}

function lay_html_nhan_ton_kho(status) {
    if (status === "Còn hàng") return `<span class="nhan_trang_thai trang_thai_hoan_tat">${status}</span>`;
    if (status === "Sắp hết") return `<span class="nhan_trang_thai trang_thai_cho">${status}</span>`;
    return `<span class="nhan_trang_thai trang_thai_het_hang">${status}</span>`;
}

function luu_du_lieu_bo_nho() {
    localStorage.setItem(STORAGE_SUPPLIES_KEY, JSON.stringify(DS_VatTu));
    localStorage.setItem(STORAGE_SUPPLIERS_KEY, JSON.stringify(DS_NhaPhanPhoi));
}

function tai_du_lieu_bo_nho() {
    const savedSupplies = localStorage.getItem(STORAGE_SUPPLIES_KEY);
    const savedSuppliers = localStorage.getItem(STORAGE_SUPPLIERS_KEY);

    if (savedSuppliers === null) {
        DS_NhaPhanPhoi = [...DS_NhaPhanPhoi_MacDinh];
    } else {
        try {
            const parsed = JSON.parse(savedSuppliers);
            DS_NhaPhanPhoi = Array.isArray(parsed) ? parsed : [...DS_NhaPhanPhoi_MacDinh];
        } catch {
            DS_NhaPhanPhoi = [...DS_NhaPhanPhoi_MacDinh];
        }
    }

    if (savedSupplies === null) {
        DS_VatTu = [...DS_VatTu_MacDinh];
    } else {
        try {
            const parsed = JSON.parse(savedSupplies);
            DS_VatTu = Array.isArray(parsed) ? parsed : [...DS_VatTu_MacDinh];
        } catch {
            DS_VatTu = [...DS_VatTu_MacDinh];
        }
    }

    luu_du_lieu_bo_nho();
}

function tao_ma_tiep_theo(prefix, list, keyField) {
    let maxNum = 0;
    list.forEach(item => {
        const num = parseInt(String(item[keyField] || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `${prefix}${String(maxNum + 1).padStart(2, "0")}`;
}

function lay_ten_nha_phan_phoi(maNPP) {
    const found = DS_NhaPhanPhoi.find(s => s.maNPP === maNPP);
    return found ? found.tenNPP : (maNPP || "Chưa gán NPP");
}

// =========================================
// RENDER, MODALS & ACTIONS
// =========================================
function cap_nhat_chi_so() {
    const totalSupplies = DS_VatTu.length;
    const totalStockQty = DS_VatTu.reduce((sum, s) => sum + (Number(s.tonKho) || 0), 0);
    const lowOrOutCount = DS_VatTu.filter(s => lay_trang_thai_ton_kho(s) !== "Còn hàng").length;

    document.getElementById("chi_so_tong_vat_tu").textContent = String(totalSupplies);
    document.getElementById("chi_so_tong_ton_kho").textContent = String(totalStockQty);
    document.getElementById("chi_so_vat_tu_sap_het").textContent = String(lowOrOutCount);
    document.getElementById("chi_so_tong_nha_phan_phoi").textContent = String(DS_NhaPhanPhoi.length);
}

function hien_thi_cac_bang() {
    const keyword = (document.getElementById("o_tim_kiem_tong_quan")?.value || "").trim().toLowerCase();
    hien_thi_bang_vat_tu(keyword);
    hien_thi_bang_nha_phan_phoi(keyword);
    cap_nhat_chi_so();
}

function hien_thi_bang_vat_tu(keyword) {
    const tbody = document.getElementById("than_bang_vat_tu");
    if (!tbody) return;

    const filtered = DS_VatTu.filter(s => {
        const status = lay_trang_thai_ton_kho(s);
        const supplierName = lay_ten_nha_phan_phoi(s.maNPP).toLowerCase();
        const matchFilter = currentStockFilter === "all" || status === currentStockFilter;
        const matchKeyword =
            !keyword ||
            (s.maVT || "").toLowerCase().includes(keyword) ||
            (s.tenVT || "").toLowerCase().includes(keyword) ||
            (s.nhomVT || "").toLowerCase().includes(keyword) ||
            supplierName.includes(keyword);
        return matchFilter && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có vật tư phù hợp.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered
        .map(s => {
            const status = lay_trang_thai_ton_kho(s);
            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(s.maVT)}</strong></td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(s.tenVT)}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(s.nhomVT || "Phụ tùng chung")}</span>
                        </div>
                    </td>
                    <td>${thoat_ky_tu_html(lay_ten_nha_phan_phoi(s.maNPP))}</td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${Number(s.tonKho) || 0} ${thoat_ky_tu_html(s.donViTinh)}</strong>
                            <span class="thong_tin_phu">Tối thiểu: ${Number(s.mucToiThieu) || 1} ${thoat_ky_tu_html(s.donViTinh)}</span>
                        </div>
                    </td>
                    <td><span class="chu_so_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(s.donGiaNhap))}</span></td>
                    <td>${lay_html_nhan_ton_kho(status)}</td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron nhap_them_kho" title="Nhập thêm (+1)" onclick="dieu_chinh_nhanh_ton_kho('${thoat_ky_tu_html(s.maVT)}', 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron" title="Xuất dùng (-1)" onclick="dieu_chinh_nhanh_ton_kho('${thoat_ky_tu_html(s.maVT)}', -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa vật tư" onclick="sua_vat_tu('${thoat_ky_tu_html(s.maVT)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa vật tư" onclick="xoa_vat_tu('${thoat_ky_tu_html(s.maVT)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}

function hien_thi_bang_nha_phan_phoi(keyword) {
    const tbody = document.getElementById("than_bang_nha_phan_phoi");
    if (!tbody) return;

    const filtered = DS_NhaPhanPhoi.filter(npp => {
        if (!keyword) return true;
        return (
            (npp.maNPP || "").toLowerCase().includes(keyword) ||
            (npp.tenNPP || "").toLowerCase().includes(keyword) ||
            (npp.nguoiLienHe || "").toLowerCase().includes(keyword) ||
            (npp.sdt || "").toLowerCase().includes(keyword) ||
            (npp.email || "").toLowerCase().includes(keyword)
        );
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có nhà phân phối phù hợp.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered
        .map(npp => {
            const countItems = DS_VatTu.filter(s => s.maNPP === npp.maNPP).length;
            const statusClass = npp.trangThai === "Đang hợp tác" ? "trang_thai_hoan_tat" : "trang_thai_het_hang";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(npp.maNPP)}</strong></td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(npp.tenNPP)}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(npp.diaChi || "-")}</span>
                        </div>
                    </td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(npp.nguoiLienHe || "Phòng kinh doanh")}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(npp.sdt)}</span>
                        </div>
                    </td>
                    <td>${thoat_ky_tu_html(npp.email || "-")}</td>
                    <td><strong>${countItems} mặt hàng</strong></td>
                    <td><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(npp.trangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa nhà phân phối" onclick="sua_nha_phan_phoi('${thoat_ky_tu_html(npp.maNPP)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa nhà phân phối" onclick="xoa_nha_phan_phoi('${thoat_ky_tu_html(npp.maNPP)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}

function do_danh_sach_nha_phan_phoi(selectedMaNPP = "") {
    const select = document.getElementById("vt_ma_npp");
    if (!select) return;

    select.innerHTML = DS_NhaPhanPhoi
        .map(npp => `<option value="${thoat_ky_tu_html(npp.maNPP)}">${thoat_ky_tu_html(npp.tenNPP)} (${thoat_ky_tu_html(npp.maNPP)})</option>`)
        .join("");

    if (selectedMaNPP) select.value = selectedMaNPP;
}

function mo_hop_thoai_vat_tu(supply = null) {
    if (DS_NhaPhanPhoi.length === 0) {
        alert("Vui lòng thêm ít nhất 1 nhà phân phối trước khi thêm vật tư.");
        return;
    }

    document.getElementById("tieu_de_hop_thoai_vat_tu").textContent = supply
        ? `Cập nhật vật tư ${supply.maVT}`
        : "Thêm vật tư mới";
    document.getElementById("dang_sua_ma_vt").value = supply ? supply.maVT : "";

    const codeInput = document.getElementById("vt_ma_vt");
    codeInput.value = supply ? supply.maVT : tao_ma_tiep_theo("VT", DS_VatTu, "maVT");
    codeInput.readOnly = Boolean(supply);

    document.getElementById("vt_nhom").value = supply ? supply.nhomVT || "Phim & Kính" : "Phim & Kính";
    document.getElementById("vt_ten_vt").value = supply ? supply.tenVT : "";
    do_danh_sach_nha_phan_phoi(supply ? supply.maNPP : DS_NhaPhanPhoi[0].maNPP);
    document.getElementById("vt_don_vi").value = supply ? supply.donViTinh : "Bộ";
    document.getElementById("vt_ton_kho").value = supply ? supply.tonKho : 10;
    document.getElementById("vt_muc_toi_thieu").value = supply ? supply.mucToiThieu : 3;
    document.getElementById("vt_don_gia").value = supply ? supply.donGiaNhap : "";

    document.getElementById("hop_thoai_vat_tu")?.classList.add("dang_mo");
}

function dong_hop_thoai_vat_tu() {
    document.getElementById("hop_thoai_vat_tu")?.classList.remove("dang_mo");
}

function mo_hop_thoai_nha_phan_phoi(supplier = null) {
    document.getElementById("tieu_de_hop_thoai_nha_phan_phoi").textContent = supplier
        ? `Cập nhật ${supplier.tenNPP}`
        : "Thêm nhà phân phối";
    document.getElementById("dang_sua_ma_npp").value = supplier ? supplier.maNPP : "";

    const codeInput = document.getElementById("npp_ma_npp");
    codeInput.value = supplier ? supplier.maNPP : tao_ma_tiep_theo("NPP", DS_NhaPhanPhoi, "maNPP");
    codeInput.readOnly = Boolean(supplier);

    document.getElementById("npp_trang_thai").value = supplier ? supplier.trangThai : "Đang hợp tác";
    document.getElementById("npp_ten").value = supplier ? supplier.tenNPP : "";
    document.getElementById("npp_lien_he").value = supplier ? supplier.nguoiLienHe || "" : "";
    document.getElementById("npp_so_dien_thoai").value = supplier ? supplier.sdt : "";
    document.getElementById("npp_email").value = supplier ? supplier.email || "" : "";
    document.getElementById("npp_dia_chi").value = supplier ? supplier.diaChi || "" : "";

    document.getElementById("hop_thoai_nha_phan_phoi")?.classList.add("dang_mo");
}

function dong_hop_thoai_nha_phan_phoi() {
    document.getElementById("hop_thoai_nha_phan_phoi")?.classList.remove("dang_mo");
}

window.dieu_chinh_nhanh_ton_kho = function (maVT, delta) {
    const found = DS_VatTu.find(s => s.maVT === maVT);
    if (!found) return;
    found.tonKho = Math.max(0, (Number(found.tonKho) || 0) + delta);
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
};

window.sua_vat_tu = function (maVT) {
    const found = DS_VatTu.find(s => s.maVT === maVT);
    if (found) mo_hop_thoai_vat_tu(found);
};

window.xoa_vat_tu = function (maVT) {
    if (!confirm(`Xóa vật tư ${maVT}?`)) return;
    DS_VatTu = DS_VatTu.filter(s => s.maVT !== maVT);
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
};

window.sua_nha_phan_phoi = function (maNPP) {
    const found = DS_NhaPhanPhoi.find(npp => npp.maNPP === maNPP);
    if (found) mo_hop_thoai_nha_phan_phoi(found);
};

window.xoa_nha_phan_phoi = function (maNPP) {
    const hasLinkedSupplies = DS_VatTu.some(s => s.maNPP === maNPP);
    if (hasLinkedSupplies) {
        alert("Nhà phân phối này đang cung cấp vật tư trong kho. Hãy chuyển hoặc xóa vật tư liên kết trước.");
        return;
    }
    if (!confirm(`Xóa nhà phân phối ${maNPP}?`)) return;
    DS_NhaPhanPhoi = DS_NhaPhanPhoi.filter(npp => npp.maNPP !== maNPP);
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_VatTu.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(link => {
        link.classList.toggle("dang_chon", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("nut_mo_thanh_ben");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const searchInput = document.getElementById("o_tim_kiem_tong_quan");
    const adminNameDisplay = document.getElementById("ten_hien_thi_qt");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã VT, tên vật tư, nhà phân phối, SĐT...";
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
    tai_du_lieu_bo_nho();
    hien_thi_cac_bang();
    tai_dau_trang_qt();

    document.getElementById("nut_mo_them_vat_tu")?.addEventListener("click", () => mo_hop_thoai_vat_tu());
    document.getElementById("nut_dong_hop_thoai_vat_tu")?.addEventListener("click", dong_hop_thoai_vat_tu);
    document.getElementById("nut_huy_hop_thoai_vat_tu")?.addEventListener("click", dong_hop_thoai_vat_tu);

    document.getElementById("nut_mo_them_nha_phan_phoi")?.addEventListener("click", () => mo_hop_thoai_nha_phan_phoi());
    document.getElementById("nut_dong_hop_thoai_nha_phan_phoi")?.addEventListener("click", dong_hop_thoai_nha_phan_phoi);
    document.getElementById("nut_huy_hop_thoai_nha_phan_phoi")?.addEventListener("click", dong_hop_thoai_nha_phan_phoi);

    document.getElementById("hop_thoai_vat_tu")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_vat_tu") dong_hop_thoai_vat_tu();
    });
    document.getElementById("hop_thoai_nha_phan_phoi")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_nha_phan_phoi") dong_hop_thoai_nha_phan_phoi();
    });

    document.getElementById("npp_so_dien_thoai")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.querySelectorAll("#loc_ton_kho_vat_tu .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#loc_ton_kho_vat_tu .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentStockFilter = btn.dataset.stock || "all";
            hien_thi_cac_bang();
        });
    });

    document.getElementById("bieu_mau_vat_tu")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const editingMaVT = document.getElementById("dang_sua_ma_vt").value;
        const maVT = document.getElementById("vt_ma_vt").value.trim().toUpperCase();

        if (!editingMaVT && DS_VatTu.some(s => s.maVT === maVT)) {
            alert(`Mã vật tư ${maVT} đã tồn tại.`);
            return;
        }

        const payload = {
            maVT,
            tenVT: document.getElementById("vt_ten_vt").value.trim(),
            nhomVT: document.getElementById("vt_nhom").value,
            maNPP: document.getElementById("vt_ma_npp").value,
            donViTinh: document.getElementById("vt_don_vi").value.trim(),
            tonKho: Math.max(0, parseInt(document.getElementById("vt_ton_kho").value, 10) || 0),
            mucToiThieu: Math.max(1, parseInt(document.getElementById("vt_muc_toi_thieu").value, 10) || 1),
            donGiaNhap: Math.max(0, Number(document.getElementById("vt_don_gia").value) || 0)
        };

        if (editingMaVT) {
            DS_VatTu = DS_VatTu.map(s => (s.maVT === editingMaVT ? payload : s));
        } else {
            DS_VatTu.unshift(payload);
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_vat_tu();
    });

    document.getElementById("bieu_mau_nha_phan_phoi")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const sdt = document.getElementById("npp_so_dien_thoai").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("npp_so_dien_thoai").focus();
            return;
        }

        const editingMaNPP = document.getElementById("dang_sua_ma_npp").value;
        const maNPP = document.getElementById("npp_ma_npp").value.trim().toUpperCase();
        if (!editingMaNPP && DS_NhaPhanPhoi.some(npp => npp.maNPP === maNPP)) {
            alert(`Mã nhà phân phối ${maNPP} đã tồn tại.`);
            return;
        }

        const payload = {
            maNPP,
            tenNPP: document.getElementById("npp_ten").value.trim(),
            nguoiLienHe: document.getElementById("npp_lien_he").value.trim(),
            sdt,
            email: document.getElementById("npp_email").value.trim(),
            diaChi: document.getElementById("npp_dia_chi").value.trim(),
            trangThai: document.getElementById("npp_trang_thai").value
        };

        if (editingMaNPP) {
            DS_NhaPhanPhoi = DS_NhaPhanPhoi.map(npp => (npp.maNPP === editingMaNPP ? payload : npp));
        } else {
            DS_NhaPhanPhoi.unshift(payload);
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_nha_phan_phoi();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("thanh_ben_qt");
        const openBtn = document.getElementById("nut_mo_thanh_ben");
        if (sidebar?.classList.contains("dang_mo") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("dang_mo");
        }
    });
});
