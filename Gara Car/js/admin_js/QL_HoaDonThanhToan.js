// =========================================
// CONSTANTS & STATE
// =========================================
const STORAGE_INVOICES_KEY = "autogara_hoadondichvu";
const STORAGE_SERVICES_KEY = "autogara_dichvu";
const STORAGE_PROMOS_KEY = "autogara_khuyenmai";

const DS_DichVu_MacDinh = [
    { maDV: "DV01", tenDV: "Rửa xe chi tiết (Detailing)", gia: 300000 },
    { maDV: "DV02", tenDV: "Dán phim cách nhiệt 3M Crystalline", gia: 8500000 },
    { maDV: "DV03", tenDV: "Vệ sinh nội thất toàn diện", gia: 1500000 },
    { maDV: "DV04", tenDV: "Phủ Ceramic Pro 9H", gia: 6500000 },
    { maDV: "DV05", tenDV: "Vệ sinh khoang máy hơi nước nóng", gia: 600000 },
    { maDV: "DV06", tenDV: "Độ màn hình Android Zestech", gia: 12500000 },
    { maDV: "DV14", tenDV: "Tẩy ố mốc kính xe", gia: 800000 },
    { maDV: "DV15", tenDV: "Độ cửa hít tự động", gia: 14000000 }
];

const DS_KhuyenMai_MacDinh = [
    { MaKM: "KM-NEWBIE", TenKM: "Ưu đãi khách hàng lần đầu sử dụng dịch vụ", PhanTramGiam: 5, TrangThai: "Đang diễn ra" },
    { MaKM: "KM-T11", TenKM: "Chăm sóc xế yêu tháng 11", PhanTramGiam: 10, TrangThai: "Đang diễn ra" },
    { MaKM: "KM-BLACKFRIDAY", TenKM: "Black Friday - Giảm sốc Phủ Ceramic", PhanTramGiam: 25.5, TrangThai: "Đang diễn ra" }
];

const DS_HoaDonDichVu_MacDinh = [
    {
        maHD: "HD091",
        tenKH: "Nguyễn Minh Tuấn",
        sdt: "0912345678",
        bienSo: "30H-482.19",
        ngayLap: "2026-12-03",
        phuongThuc: "Chuyển khoản",
        maKM: "KM-T11",
        phanTramGiam: 10,
        trangThai: "Chờ thanh toán",
        chiTiet: [
            { maDV: "DV02", tenDV: "Dán phim cách nhiệt 3M Crystalline", soLuong: 1, donGia: 8500000 },
            { maDV: "DV01", tenDV: "Rửa xe chi tiết (Detailing)", soLuong: 1, donGia: 300000 }
        ],
        ghiChu: "Thanh toán khi khách kiểm tra và nhận xe."
    },
    {
        maHD: "HD090",
        tenKH: "Lê Hoàng Nam",
        sdt: "0904556677",
        bienSo: "89A-204.67",
        ngayLap: "2026-12-03",
        phuongThuc: "Tiền mặt",
        maKM: "",
        phanTramGiam: 0,
        trangThai: "Đã thanh toán",
        chiTiet: [
            { maDV: "DV03", tenDV: "Vệ sinh nội thất toàn diện", soLuong: 1, donGia: 1500000 },
            { maDV: "DV05", tenDV: "Vệ sinh khoang máy hơi nước nóng", soLuong: 1, donGia: 600000 }
        ],
        ghiChu: "Đã nghiệm thu hoàn chỉnh."
    },
    {
        maHD: "HD089",
        tenKH: "Trần Thu Hà",
        sdt: "0987654321",
        bienSo: "29K-159.84",
        ngayLap: "2026-10-15",
        phuongThuc: "Thẻ / POS",
        maKM: "KM-NEWBIE",
        phanTramGiam: 5,
        trangThai: "Đã thanh toán",
        chiTiet: [
            { maDV: "DV04", tenDV: "Phủ Ceramic Pro 9H", soLuong: 1, donGia: 6500000 }
        ],
        ghiChu: "Kèm phiếu bảo hành BH-CERAMIC-8812."
    },
    {
        maHD: "HD045",
        tenKH: "Trần Thu Hà",
        sdt: "0987654321",
        bienSo: "29K-159.84",
        ngayLap: "2025-05-10",
        phuongThuc: "Chuyển khoản",
        maKM: "",
        phanTramGiam: 0,
        trangThai: "Đã thanh toán",
        chiTiet: [
            { maDV: "DV02", tenDV: "Dán phim cách nhiệt 3M Crystalline", soLuong: 1, donGia: 8500000 }
        ],
        ghiChu: "Kèm phiếu bảo hành điện tử BH-3M-9021."
    }
];

const STATUS_CLASS_MAP = {
    "Đã thanh toán": "trang_thai_hoan_tat",
    "Chờ thanh toán": "trang_thai_cho",
    "Đã hủy": "trang_thai_da_huy"
};

let DS_HoaDonDichVu = [];
let DS_DichVu = [...DS_DichVu_MacDinh];
let DS_KhuyenMai = [...DS_KhuyenMai_MacDinh];
let DS_ChiTietTam = [];
let currentStatus = "all";
let currentDetailMaHD = "";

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

function dinh_dang_ngay_vn(isoDate) {
    if (!isoDate || !isoDate.includes("-")) return isoDate || "-";
    const [year, month, day] = isoDate.split("-");
    return `${day}/${month}/${year}`;
}

function tinh_tong_hoa_don(invoice) {
    const items = Array.isArray(invoice.chiTiet) ? invoice.chiTiet : [];
    const tamTinh = items.reduce(
        (sum, item) => sum + (Number(item.soLuong) || 0) * (Number(item.donGia) || 0),
        0
    );
    const phanTram = Math.min(100, Math.max(0, Number(invoice.phanTramGiam) || 0));
    const tienGiam = Math.round((tamTinh * phanTram) / 100);
    const tongTien = Math.max(0, tamTinh - tienGiam);
    return { tamTinh, phanTram, tienGiam, tongTien };
}

function luu_kho_hoa_don_thanh_toan() {
    localStorage.setItem(STORAGE_INVOICES_KEY, JSON.stringify(DS_HoaDonDichVu));
}

function khoi_tao_du_lieu_hoa_don() {
    const saved = localStorage.getItem(STORAGE_INVOICES_KEY);
    if (saved === null) {
        DS_HoaDonDichVu = [...DS_HoaDonDichVu_MacDinh];
        luu_kho_hoa_don_thanh_toan();
        return;
    }

    try {
        const parsed = JSON.parse(saved);
        DS_HoaDonDichVu = Array.isArray(parsed) ? parsed : [...DS_HoaDonDichVu_MacDinh];
    } catch {
        DS_HoaDonDichVu = [...DS_HoaDonDichVu_MacDinh];
        luu_kho_hoa_don_thanh_toan();
    }
}

function tai_danh_muc_dich_vu() {
    const saved = localStorage.getItem(STORAGE_SERVICES_KEY);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                DS_DichVu = parsed.map(s => ({
                    maDV: s.maDV,
                    tenDV: s.tenDV,
                    gia: Number(s.gia) || 0
                }));
                do_danh_sach_chon_dich_vu();
                return Promise.resolve();
            }
        } catch {
            // Tiếp tục tải từ JSON nếu localStorage lỗi
        }
    }

    return fetch("../data/dichvu.json")
        .then(res => (res.ok ? res.json() : Promise.reject()))
        .then(data => {
            if (Array.isArray(data) && data.length > 0) {
                DS_DichVu = data.map(s => ({
                    maDV: s.maDV,
                    tenDV: s.tenDV,
                    gia: Number(s.gia) || 0
                }));
            }
        })
        .catch(() => {
            DS_DichVu = [...DS_DichVu_MacDinh];
        })
        .finally(() => {
            do_danh_sach_chon_dich_vu();
        });
}

function tai_danh_muc_khuyen_mai() {
    const saved = localStorage.getItem(STORAGE_PROMOS_KEY);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                DS_KhuyenMai = parsed;
                do_danh_sach_khuyen_mai();
                return Promise.resolve();
            }
        } catch {
            // Tiếp tục tải từ JSON nếu localStorage lỗi
        }
    }

    return fetch("../data/KhuyenMai.json")
        .then(res => (res.ok ? res.json() : Promise.reject()))
        .then(data => {
            if (Array.isArray(data) && data.length > 0) {
                DS_KhuyenMai = data;
            }
        })
        .catch(() => {
            DS_KhuyenMai = [...DS_KhuyenMai_MacDinh];
        })
        .finally(() => {
            do_danh_sach_khuyen_mai();
        });
}

function do_danh_sach_chon_dich_vu() {
    const select = document.getElementById("chon_dich_vu_hoa_don");
    if (!select) return;

    select.innerHTML = DS_DichVu
        .map(s => `<option value="${thoat_ky_tu_html(s.maDV)}">${thoat_ky_tu_html(s.tenDV)} (${thoat_ky_tu_html(dinh_dang_tien_vnd(s.gia))})</option>`)
        .join("");
}

function do_danh_sach_khuyen_mai(selectedCode = "") {
    const select = document.getElementById("hd_ma_km");
    if (!select) return;

    const options = DS_KhuyenMai
        .filter(p => p.TrangThai !== "Đã kết thúc" || p.MaKM === selectedCode)
        .map(p => `<option value="${thoat_ky_tu_html(p.MaKM)}" data-discount="${Number(p.PhanTramGiam) || 0}">${thoat_ky_tu_html(p.MaKM)} - Giảm ${thoat_ky_tu_html(p.PhanTramGiam)}% (${thoat_ky_tu_html(p.TenKM)})</option>`)
        .join("");

    select.innerHTML = `<option value="" data-discount="0">-- Không áp dụng --</option>${options}`;
    select.value = selectedCode;
}

function tao_ma_hoa_don_moi() {
    let maxNum = 0;
    DS_HoaDonDichVu.forEach(item => {
        const num = parseInt(String(item.maHD || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `HD${String(maxNum + 1).padStart(3, "0")}`;
}

// =========================================
// RENDER, MODALS & ACTIONS
// =========================================
function cap_nhat_chi_so_hoa_don() {
    const total = DS_HoaDonDichVu.length;
    const paidList = DS_HoaDonDichVu.filter(inv => inv.trangThai === "Đã thanh toán");
    const unpaidCount = DS_HoaDonDichVu.filter(inv => inv.trangThai === "Chờ thanh toán").length;
    const revenue = paidList.reduce((sum, inv) => sum + tinh_tong_hoa_don(inv).tongTien, 0);

    document.getElementById("chi_so_tong_hoa_don").textContent = String(total);
    document.getElementById("chi_so_hoa_don_da_thu").textContent = String(paidList.length);
    document.getElementById("chi_so_hoa_don_chua_thu").textContent = String(unpaidCount);
    document.getElementById("chi_so_tong_doanh_thu").textContent = dinh_dang_tien_vnd(revenue);
}

function hien_thi_bang_hoa_don() {
    const tbody = document.getElementById("than_bang_hoa_don");
    if (!tbody) return;

    const keyword = (document.getElementById("o_tim_kiem_tong_quan")?.value || "").trim().toLowerCase();

    const filtered = DS_HoaDonDichVu.filter(inv => {
        const matchStatus = currentStatus === "all" || inv.trangThai === currentStatus;
        const serviceNames = (inv.chiTiet || []).map(c => c.tenDV).join(" ").toLowerCase();
        const matchKeyword =
            !keyword ||
            (inv.maHD || "").toLowerCase().includes(keyword) ||
            (inv.tenKH || "").toLowerCase().includes(keyword) ||
            (inv.sdt || "").toLowerCase().includes(keyword) ||
            (inv.bienSo || "").toLowerCase().includes(keyword) ||
            serviceNames.includes(keyword);

        return matchStatus && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy hóa đơn dịch vụ phù hợp.
                </td>
            </tr>
        `;
        cap_nhat_chi_so_hoa_don();
        return;
    }

    tbody.innerHTML = filtered
        .map(inv => {
            const totals = tinh_tong_hoa_don(inv);
            const items = Array.isArray(inv.chiTiet) ? inv.chiTiet : [];
            const firstService = items[0]?.tenDV || "Chưa chọn dịch vụ";
            const extraCount = items.length > 1 ? `<span class="thong_tin_phu">+ ${items.length - 1} dịch vụ khác</span>` : "";
            const discountNote = totals.phanTram > 0
                ? `<span class="thong_tin_phu">Đã giảm ${totals.phanTram}% (${thoat_ky_tu_html(inv.maKM)})</span>`
                : "";
            const statusClass = STATUS_CLASS_MAP[inv.trangThai] || "trang_thai_cho";
            const confirmPaidBtn = inv.trangThai === "Chờ thanh toán"
                ? `<button type="button" class="nut_bieu_tuong_tron xac_nhan" title="Xác nhận đã thanh toán" onclick="danh_dau_da_thanh_toan('${thoat_ky_tu_html(inv.maHD)}')">
                        <i class="fas fa-check"></i>
                   </button>`
                : "";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(inv.maHD)}</strong></td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(inv.tenKH)}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(inv.sdt)}</span>
                        </div>
                    </td>
                    <td><strong>${thoat_ky_tu_html(inv.bienSo)}</strong></td>
                    <td>
                        <div class="o_xep_chong">
                            <span>${thoat_ky_tu_html(firstService)}</span>
                            ${extraCount}
                        </div>
                    </td>
                    <td>
                        <div class="o_xep_chong">
                            <span>${thoat_ky_tu_html(dinh_dang_ngay_vn(inv.ngayLap))}</span>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(inv.phuongThuc)}</span>
                        </div>
                    </td>
                    <td>
                        <div class="o_xep_chong">
                            <span class="chu_so_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(totals.tongTien))}</span>
                            ${discountNote}
                        </div>
                    </td>
                    <td><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(inv.trangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem & in hóa đơn" onclick="xem_chi_tiet_hoa_don('${thoat_ky_tu_html(inv.maHD)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${confirmPaidBtn}
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa hóa đơn" onclick="sua_hoa_don('${thoat_ky_tu_html(inv.maHD)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa hóa đơn" onclick="xoa_hoa_don('${thoat_ky_tu_html(inv.maHD)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_chi_so_hoa_don();
}

/* =========================================
   QUẢN LÝ DÒNG DỊCH VỤ TRONG MODAL
========================================= */
function hien_thi_dong_tam() {
    const tbody = document.getElementById("than_bang_dong_hoa_don");
    if (!tbody) return;

    if (DS_ChiTietTam.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;color:#666;padding:16px;">
                    Chưa có dịch vụ nào. Hãy chọn dịch vụ ở phía trên và bấm "Thêm dịch vụ".
                </td>
            </tr>
        `;
        cap_nhat_tong_ket_hop_thoai();
        return;
    }

    tbody.innerHTML = DS_ChiTietTam
        .map((item, idx) => {
            const lineTotal = (Number(item.soLuong) || 0) * (Number(item.donGia) || 0);
            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(item.tenDV)}</strong></td>
                    <td>
                        <input type="number" class="o_nhap_dong" min="1" value="${Number(item.soLuong) || 1}" onchange="cap_nhat_so_luong_dong_tam(${idx}, this.value)">
                    </td>
                    <td>
                        <input type="number" class="o_nhap_dong" min="0" step="50000" value="${Number(item.donGia) || 0}" onchange="cap_nhat_don_gia_dong_tam(${idx}, this.value)">
                    </td>
                    <td><strong class="chu_so_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(lineTotal))}</strong></td>
                    <td>
                        <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa dòng" onclick="xoa_dong_tam(${idx})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_tong_ket_hop_thoai();
}

function lay_phan_tram_giam_khuyen_mai() {
    const select = document.getElementById("hd_ma_km");
    if (!select) return 0;
    const opt = select.options[select.selectedIndex];
    return Number(opt?.dataset.discount) || 0;
}

function cap_nhat_tong_ket_hop_thoai() {
    const phanTram = lay_phan_tram_giam_khuyen_mai();
    const totals = tinh_tong_hoa_don({ chiTiet: DS_ChiTietTam, phanTramGiam: phanTram });

    document.getElementById("tam_tinh_hoa_don").textContent = dinh_dang_tien_vnd(totals.tamTinh);
    document.getElementById("phan_tram_giam_hoa_don").textContent = String(totals.phanTram);
    document.getElementById("so_tien_giam_hoa_don").textContent = `- ${dinh_dang_tien_vnd(totals.tienGiam)}`;
    document.getElementById("tong_thanh_toan_hoa_don").textContent = dinh_dang_tien_vnd(totals.tongTien);
}

window.cap_nhat_so_luong_dong_tam = function (index, value) {
    if (!DS_ChiTietTam[index]) return;
    DS_ChiTietTam[index].soLuong = Math.max(1, parseInt(value, 10) || 1);
    hien_thi_dong_tam();
};

window.cap_nhat_don_gia_dong_tam = function (index, value) {
    if (!DS_ChiTietTam[index]) return;
    DS_ChiTietTam[index].donGia = Math.max(0, Number(value) || 0);
    hien_thi_dong_tam();
};

window.xoa_dong_tam = function (index) {
    DS_ChiTietTam.splice(index, 1);
    hien_thi_dong_tam();
};

function mo_hop_thoai_hoa_don(invoice = null) {
    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("tieu_de_hop_thoai_hoa_don").textContent = invoice
        ? `Cập nhật hóa đơn ${invoice.maHD}`
        : "Lập hóa đơn dịch vụ mới";
    document.getElementById("dang_sua_ma_hd").value = invoice ? invoice.maHD : "";

    const codeInput = document.getElementById("hd_ma_hd");
    codeInput.value = invoice ? invoice.maHD : tao_ma_hoa_don_moi();
    codeInput.readOnly = Boolean(invoice);

    document.getElementById("hd_ngay_lap").value = invoice ? invoice.ngayLap : todayIso;
    document.getElementById("hd_ten_kh").value = invoice ? invoice.tenKH : "";
    document.getElementById("hd_so_dien_thoai").value = invoice ? invoice.sdt : "";
    document.getElementById("hd_bien_so").value = invoice ? invoice.bienSo : "";
    document.getElementById("hd_phuong_thuc").value = invoice ? invoice.phuongThuc : "Chuyển khoản";
    document.getElementById("hd_trang_thai").value = invoice ? invoice.trangThai : "Chờ thanh toán";
    document.getElementById("hd_ghi_chu").value = invoice ? invoice.ghiChu || "" : "";

    do_danh_sach_khuyen_mai(invoice ? invoice.maKM || "" : "");
    DS_ChiTietTam = invoice && Array.isArray(invoice.chiTiet)
        ? invoice.chiTiet.map(item => ({ ...item }))
        : (DS_DichVu[0]
            ? [{ maDV: DS_DichVu[0].maDV, tenDV: DS_DichVu[0].tenDV, soLuong: 1, donGia: DS_DichVu[0].gia }]
            : []);

    hien_thi_dong_tam();
    document.getElementById("hop_thoai_hoa_don")?.classList.add("dang_mo");
}

function dong_hop_thoai_hoa_don() {
    document.getElementById("hop_thoai_hoa_don")?.classList.remove("dang_mo");
}

function dong_hop_thoai_chi_tiet_hoa_don() {
    document.getElementById("hop_thoai_chi_tiet_hoa_don")?.classList.remove("dang_mo");
}

window.xem_chi_tiet_hoa_don = function (maHD) {
    const inv = DS_HoaDonDichVu.find(item => item.maHD === maHD);
    if (!inv) return;

    currentDetailMaHD = inv.maHD;
    const totals = tinh_tong_hoa_don(inv);
    const statusClass = STATUS_CLASS_MAP[inv.trangThai] || "trang_thai_cho";
    const items = Array.isArray(inv.chiTiet) ? inv.chiTiet : [];

    document.getElementById("tieu_de_chi_tiet_hoa_don").textContent = `Hóa đơn dịch vụ ${inv.maHD}`;
    document.getElementById("noi_dung_chi_tiet_hoa_don").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Khách hàng &amp; SĐT</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(inv.tenKH)} - ${thoat_ky_tu_html(inv.sdt)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Biển số xe</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(inv.bienSo)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Ngày lập &amp; Hình thức</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(inv.ngayLap))} (${thoat_ky_tu_html(inv.phuongThuc)})</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Trạng thái</span>
                <div><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(inv.trangThai)}</span></div>
            </div>
        </div>

        <div class="khung_bang_chi_tiet">
            <table class="bang_chi_tiet_dong">
                <thead>
                    <tr>
                        <th>STT</th>
                        <th>Dịch vụ</th>
                        <th>SL</th>
                        <th>Đơn giá</th>
                        <th>Thành tiền</th>
                    </tr>
                </thead>
                <tbody>
                    ${items.map((it, idx) => `
                        <tr>
                            <td>${idx + 1}</td>
                            <td><strong>${thoat_ky_tu_html(it.tenDV)}</strong></td>
                            <td>${Number(it.soLuong) || 1}</td>
                            <td>${thoat_ky_tu_html(dinh_dang_tien_vnd(it.donGia))}</td>
                            <td><strong>${thoat_ky_tu_html(dinh_dang_tien_vnd((Number(it.soLuong) || 1) * (Number(it.donGia) || 0)))}</strong></td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>

        <div class="hop_tong_ket_hoa_don">
            <div class="dong_tong_ket">
                <span>Tạm tính:</span>
                <strong>${thoat_ky_tu_html(dinh_dang_tien_vnd(totals.tamTinh))}</strong>
            </div>
            <div class="dong_tong_ket">
                <span>Giảm giá (${totals.phanTram}%${inv.maKM ? ` - ${thoat_ky_tu_html(inv.maKM)}` : ""}):</span>
                <strong>- ${thoat_ky_tu_html(dinh_dang_tien_vnd(totals.tienGiam))}</strong>
            </div>
            <div class="dong_tong_ket tong_cong">
                <span>Tổng thanh toán:</span>
                <strong>${thoat_ky_tu_html(dinh_dang_tien_vnd(totals.tongTien))}</strong>
            </div>
        </div>

        ${inv.ghiChu ? `
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Ghi chú</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(inv.ghiChu)}</span>
            </div>
        ` : ""}
    `;

    const markPaidBtn = document.getElementById("nut_thu_tien_tu_chi_tiet");
    if (markPaidBtn) {
        markPaidBtn.style.display = inv.trangThai === "Chờ thanh toán" ? "inline-flex" : "none";
    }

    document.getElementById("hop_thoai_chi_tiet_hoa_don")?.classList.add("dang_mo");
};

window.danh_dau_da_thanh_toan = function (maHD) {
    const found = DS_HoaDonDichVu.find(item => item.maHD === maHD);
    if (!found) return;

    found.trangThai = "Đã thanh toán";
    luu_kho_hoa_don_thanh_toan();
    hien_thi_bang_hoa_don();
};

window.sua_hoa_don = function (maHD) {
    const found = DS_HoaDonDichVu.find(item => item.maHD === maHD);
    if (found) mo_hop_thoai_hoa_don(found);
};

window.xoa_hoa_don = function (maHD) {
    if (!confirm(`Xóa hóa đơn ${maHD}?`)) return;
    DS_HoaDonDichVu = DS_HoaDonDichVu.filter(item => item.maHD !== maHD);
    luu_kho_hoa_don_thanh_toan();
    hien_thi_bang_hoa_don();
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_HoaDonThanhToan.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(link => {
        link.classList.toggle("dang_chon", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("nut_mo_thanh_ben");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const searchInput = document.getElementById("o_tim_kiem_tong_quan");
    const adminNameDisplay = document.getElementById("ten_hien_thi_qt");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã HĐ, khách hàng, SĐT, biển số, dịch vụ...";
        searchInput.addEventListener("input", hien_thi_bang_hoa_don);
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
    khoi_tao_du_lieu_hoa_don();
    Promise.all([tai_danh_muc_dich_vu(), tai_danh_muc_khuyen_mai()]).then(() => {
        hien_thi_bang_hoa_don();
    });
    tai_dau_trang_qt();

    document.getElementById("nut_mo_them_hoa_don")?.addEventListener("click", () => mo_hop_thoai_hoa_don());
    document.getElementById("nut_dong_hop_thoai_hoa_don")?.addEventListener("click", dong_hop_thoai_hoa_don);
    document.getElementById("nut_huy_hop_thoai_hoa_don")?.addEventListener("click", dong_hop_thoai_hoa_don);

    document.getElementById("nut_dong_chi_tiet_hoa_don")?.addEventListener("click", dong_hop_thoai_chi_tiet_hoa_don);
    document.getElementById("nut_dong_chan_chi_tiet_hd")?.addEventListener("click", dong_hop_thoai_chi_tiet_hoa_don);
    document.getElementById("nut_in_hoa_don")?.addEventListener("click", () => window.print());
    document.getElementById("nut_thu_tien_tu_chi_tiet")?.addEventListener("click", () => {
        if (!currentDetailMaHD) return;
        window.danh_dau_da_thanh_toan(currentDetailMaHD);
        window.xem_chi_tiet_hoa_don(currentDetailMaHD);
    });

    document.getElementById("hop_thoai_hoa_don")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_hoa_don") dong_hop_thoai_hoa_don();
    });
    document.getElementById("hop_thoai_chi_tiet_hoa_don")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_chi_tiet_hoa_don") dong_hop_thoai_chi_tiet_hoa_don();
    });

    document.getElementById("hd_so_dien_thoai")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.getElementById("hd_ma_km")?.addEventListener("change", cap_nhat_tong_ket_hop_thoai);

    document.getElementById("nut_them_dong_dich_vu")?.addEventListener("click", () => {
        const picker = document.getElementById("chon_dich_vu_hoa_don");
        const maDV = picker?.value;
        const service = DS_DichVu.find(s => s.maDV === maDV);
        if (!service) return;

        const existing = DS_ChiTietTam.find(item => item.maDV === service.maDV);
        if (existing) {
            existing.soLuong = (Number(existing.soLuong) || 1) + 1;
        } else {
            DS_ChiTietTam.push({
                maDV: service.maDV,
                tenDV: service.tenDV,
                soLuong: 1,
                donGia: Number(service.gia) || 0
            });
        }
        hien_thi_dong_tam();
    });

    document.querySelectorAll("#loc_trang_thai_hoa_don .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#loc_trang_thai_hoa_don .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentStatus = btn.dataset.status || "all";
            hien_thi_bang_hoa_don();
        });
    });

    document.getElementById("bieu_mau_hoa_don")?.addEventListener("submit", (e) => {
        e.preventDefault();

        const sdt = document.getElementById("hd_so_dien_thoai").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("hd_so_dien_thoai").focus();
            return;
        }

        if (DS_ChiTietTam.length === 0) {
            alert("Vui lòng thêm ít nhất 1 dịch vụ vào hóa đơn.");
            return;
        }

        const editingMaHD = document.getElementById("dang_sua_ma_hd").value;
        const maHD = document.getElementById("hd_ma_hd").value.trim().toUpperCase();
        if (!editingMaHD && DS_HoaDonDichVu.some(inv => inv.maHD === maHD)) {
            alert(`Mã hóa đơn ${maHD} đã tồn tại.`);
            return;
        }

        const maKM = document.getElementById("hd_ma_km").value;
        const phanTramGiam = lay_phan_tram_giam_khuyen_mai();

        const payload = {
            maHD,
            tenKH: document.getElementById("hd_ten_kh").value.trim(),
            sdt,
            bienSo: document.getElementById("hd_bien_so").value.trim().toUpperCase(),
            ngayLap: document.getElementById("hd_ngay_lap").value,
            phuongThuc: document.getElementById("hd_phuong_thuc").value,
            maKM,
            phanTramGiam,
            trangThai: document.getElementById("hd_trang_thai").value,
            chiTiet: DS_ChiTietTam.map(it => ({ ...it })),
            ghiChu: document.getElementById("hd_ghi_chu").value.trim()
        };

        if (editingMaHD) {
            DS_HoaDonDichVu = DS_HoaDonDichVu.map(inv => (inv.maHD === editingMaHD ? payload : inv));
        } else {
            DS_HoaDonDichVu.unshift(payload);
        }

        luu_kho_hoa_don_thanh_toan();
        hien_thi_bang_hoa_don();
        dong_hop_thoai_hoa_don();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("thanh_ben_qt");
        const openBtn = document.getElementById("nut_mo_thanh_ben");
        if (sidebar?.classList.contains("dang_mo") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("dang_mo");
        }
    });
});
