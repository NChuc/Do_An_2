// =========================================
// CONSTANTS & STATE
// =========================================
const STORAGE_WARRANTIES_KEY = "autogara_baohanh";
const STORAGE_COMPLAINTS_KEY = "autogara_khieunai";

const DS_BaoHanh_MacDinh = [
    {
        MaBH: "BH-3M-9021",
        MaHD_DV: "HD045",
        TenKH: "Trần Thu Hà",
        Sdt: "0987654321",
        LoaiBH: "Điện tử 10 năm",
        NgayKichHoat: "2025-05-10T09:30:00",
        NgayHetHan: "2035-05-10T09:30:00",
        TrangThai: "Đang hiệu lực",
        ChiTietBaoHanh: [
            {
                MaCTBH: "CT-9021-1",
                MaBH: "BH-3M-9021",
                MaCTDV: "DV02",
                NgaySuDung: "2026-02-15T14:00:00",
                LanSuDung: 1,
                ChiTietLoi: "Bong tróc mép phim cách nhiệt cửa phụ, đã tiến hành dán bảo hành lại."
            }
        ]
    },
    {
        MaBH: "BH-CERAMIC-8812",
        MaHD_DV: "HD089",
        TenKH: "Trần Thu Hà",
        Sdt: "0987654321",
        LoaiBH: "Bảo dưỡng định kỳ 2 năm",
        NgayKichHoat: "2026-10-15T15:45:00",
        NgayHetHan: "2028-10-15T15:45:00",
        TrangThai: "Đang hiệu lực",
        ChiTietBaoHanh: []
    },
    {
        MaBH: "BH-ZES-4453",
        MaHD_DV: "HD012",
        TenKH: "Phạm Quốc Bảo",
        Sdt: "09876543210",
        LoaiBH: "1 đổi 1 trong 12 tháng",
        NgayKichHoat: "2023-01-20T10:00:00",
        NgayHetHan: "2024-01-20T10:00:00",
        TrangThai: "Hết hạn",
        ChiTietBaoHanh: [
            {
                MaCTBH: "CT-4453-1",
                MaBH: "BH-ZES-4453",
                MaCTDV: "DV06",
                NgaySuDung: "2023-08-05T08:30:00",
                LanSuDung: 1,
                ChiTietLoi: "Màn hình bị đơ cảm ứng góc trái, đã đổi mới thiết bị."
            },
            {
                MaCTBH: "CT-4453-2",
                MaBH: "BH-ZES-4453",
                MaCTDV: "DV06",
                NgaySuDung: "2023-11-20T16:15:00",
                LanSuDung: 2,
                ChiTietLoi: "Lỗi phần mềm Vietmap, đã chạy lại hệ điều hành."
            }
        ]
    }
];

const DS_KhieuNai_MacDinh = [
    {
        maKN: "KN001",
        hoTen: "Nguyễn Minh Tuấn",
        sdt: "0912345678",
        maBH: "BH-3M-9021",
        bienSo: "30H-482.19",
        tieuDe: "Xuất hiện bọt khí nhỏ ở mép phim kính phụ",
        noiDung: "Sau khi dán phim được 5 ngày, mép trên kính phụ bên phải có bọt khí nhỏ khi nắng gắt.",
        mucDo: "Cao",
        ngayTiepNhan: "2026-12-02",
        trangThai: "Đang xử lý",
        huongXuLy: "Đã hẹn khách 09:00 ngày 04/12 quay lại gara để kiểm tra và dán bảo hành miễn phí."
    },
    {
        maKN: "KN002",
        hoTen: "Lê Hoàng Nam",
        sdt: "0904556677",
        maBH: "BH-CERAMIC-8812",
        bienSo: "89A-204.67",
        tieuDe: "Hỏi lịch bảo dưỡng lớp phủ Ceramic định kỳ",
        noiDung: "Khách muốn nhắc lịch bảo dưỡng định kỳ 6 tháng cho gói phủ Ceramic Pro 9H.",
        mucDo: "Trung bình",
        ngayTiepNhan: "2026-12-03",
        trangThai: "Chờ xử lý",
        huongXuLy: "Liên hệ tư vấn khung giờ trống cuối tuần và gửi phiếu ưu đãi rửa xe kèm theo."
    },
    {
        maKN: "KN003",
        hoTen: "Đỗ Lan Hương",
        sdt: "0978998877",
        maBH: "",
        bienSo: "15A-612.90",
        tieuDe: "Thời gian chờ bàn giao xe hơi lâu hơn dự kiến",
        noiDung: "Xe hoàn thiện chậm hơn 30 phút so với lịch hẹn ban đầu do kiểm tra kỹ cửa hít.",
        mucDo: "Thấp",
        ngayTiepNhan: "2026-11-29",
        trangThai: "Đã giải quyết",
        huongXuLy: "CSKH đã gọi xin lỗi, tặng kèm gói vệ sinh khoang máy và khách đã hài lòng."
    }
];

const DS_DichVu_MacDinh = [
    { maDV: "DV01", tenDV: "Rửa xe chi tiết (Detailing)" },
    { maDV: "DV02", tenDV: "Dán phim cách nhiệt 3M Crystalline" },
    { maDV: "DV03", tenDV: "Vệ sinh nội thất toàn diện" },
    { maDV: "DV04", tenDV: "Phủ Ceramic Pro 9H" },
    { maDV: "DV05", tenDV: "Vệ sinh khoang máy hơi nước nóng" },
    { maDV: "DV06", tenDV: "Độ màn hình Android & Camera 360" }
];

const WARRANTY_STATUS_CLASS = {
    "Đang hiệu lực": "trang_thai_hoan_tat",
    "Hết hạn": "trang_thai_het_han"
};

const COMPLAINT_STATUS_CLASS = {
    "Chờ xử lý": "trang_thai_cho",
    "Đang xử lý": "trang_thai_dang_lam",
    "Đã giải quyết": "trang_thai_hoan_tat"
};

const PRIORITY_CLASS = {
    "Cao": "muc_do_cao",
    "Trung bình": "muc_do_trung_binh",
    "Thấp": "muc_do_thap"
};

const NEXT_COMPLAINT_STATUS = {
    "Chờ xử lý": "Đang xử lý",
    "Đang xử lý": "Đã giải quyết"
};

let DS_BaoHanh = [];
let DS_KhieuNai = [];
let DS_DichVu = [...DS_DichVu_MacDinh];
let currentWarrantyStatus = "all";
let currentComplaintStatus = "all";
let currentDetailMaBH = "";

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
 * Chống XSS khi render dữ liệu vào DOM.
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
 * Chuyển chuỗi ngày ISO sang định dạng dd/mm/yyyy.
 */
function dinh_dang_ngay_vn(dateStr) {
    if (!dateStr) return "-";
    const datePart = String(dateStr).split("T")[0];
    if (!datePart.includes("-")) return dateStr;
    const [year, month, day] = datePart.split("-");
    return `${day}/${month}/${year}`;
}

/**
 * Chuyển chuỗi ngày ISO sang yyyy-mm-dd để gán cho input[type="date"].
 */
function chuyen_ngay_iso(dateStr) {
    if (!dateStr) return "";
    return String(dateStr).split("T")[0];
}

function luu_du_lieu_bao_hanh() {
    localStorage.setItem(STORAGE_WARRANTIES_KEY, JSON.stringify(DS_BaoHanh));
}

function luu_du_lieu_khieu_nai() {
    localStorage.setItem(STORAGE_COMPLAINTS_KEY, JSON.stringify(DS_KhieuNai));
}

/**
 * Nạp dữ liệu bảo hành từ localStorage hoặc khởi tạo từ ../data/BaoHanh.json.
 */
function khoi_tao_du_lieu_bao_hanh() {
    const saved = localStorage.getItem(STORAGE_WARRANTIES_KEY);
    if (saved !== null) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                DS_BaoHanh = parsed;
                return Promise.resolve();
            }
        } catch {
            // Tiếp tục nạp lại dữ liệu mặc định nếu JSON lỗi
        }
    }

    return fetch("../data/BaoHanh.json")
        .then(res => {
            if (!res.ok) throw new Error("Không tải được ../data/BaoHanh.json");
            return res.json();
        })
        .then(data => {
            DS_BaoHanh = Array.isArray(data)
                ? data.map(item => ({
                    ...item,
                    TenKH: item.TenKH || (item.Sdt === "0987654321" ? "Trần Thu Hà" : "Khách hàng AutoGara"),
                    ChiTietBaoHanh: Array.isArray(item.ChiTietBaoHanh) ? item.ChiTietBaoHanh : []
                }))
                : [...DS_BaoHanh_MacDinh];
            luu_du_lieu_bao_hanh();
        })
        .catch(() => {
            DS_BaoHanh = [...DS_BaoHanh_MacDinh];
            luu_du_lieu_bao_hanh();
        });
}

/**
 * Nạp dữ liệu khiếu nại từ localStorage hoặc khởi tạo dữ liệu mẫu.
 */
function khoi_tao_du_lieu_khieu_nai() {
    const saved = localStorage.getItem(STORAGE_COMPLAINTS_KEY);
    if (saved === null) {
        DS_KhieuNai = [...DS_KhieuNai_MacDinh];
        luu_du_lieu_khieu_nai();
        return;
    }

    try {
        const parsed = JSON.parse(saved);
        DS_KhieuNai = Array.isArray(parsed) ? parsed : [...DS_KhieuNai_MacDinh];
    } catch {
        DS_KhieuNai = [...DS_KhieuNai_MacDinh];
        luu_du_lieu_khieu_nai();
    }
}

/**
 * Tải danh sách dịch vụ từ ../data/dichvu.json cho form ghi nhận lượt bảo hành.
 */
function tai_danh_muc_dich_vu() {
    return fetch("../data/dichvu.json")
        .then(res => {
            if (!res.ok) throw new Error("Không tải được ../data/dichvu.json");
            return res.json();
        })
        .then(data => {
            if (Array.isArray(data) && data.length > 0) {
                DS_DichVu = data.map(item => ({
                    maDV: item.maDV || "",
                    tenDV: item.tenDV || ""
                })).filter(item => item.maDV);
            }
        })
        .catch(() => {
            DS_DichVu = [...DS_DichVu_MacDinh];
        });
}

function tao_ma_khieu_nai_moi() {
    let maxNum = 0;
    DS_KhieuNai.forEach(item => {
        const num = parseInt(String(item.maKN || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `KN${String(maxNum + 1).padStart(3, "0")}`;
}

function lay_ten_dich_vu_theo_ma(maDV) {
    const found = DS_DichVu.find(s => s.maDV === maDV);
    return found ? `${found.maDV} - ${found.tenDV}` : (maDV || "-");
}

// =========================================
// RENDER, MODALS & ACTIONS
// =========================================
function cap_nhat_chi_so() {
    const activeWarranties = DS_BaoHanh.filter(w => w.TrangThai === "Đang hiệu lực").length;
    const totalWarrantyUses = DS_BaoHanh.reduce(
        (sum, w) => sum + (Array.isArray(w.ChiTietBaoHanh) ? w.ChiTietBaoHanh.length : 0),
        0
    );
    const pendingComplaints = DS_KhieuNai.filter(
        c => c.trangThai === "Chờ xử lý" || c.trangThai === "Đang xử lý"
    ).length;
    const resolvedComplaints = DS_KhieuNai.filter(c => c.trangThai === "Đã giải quyết").length;

    document.getElementById("chi_so_bao_hanh_hieu_luc").textContent = String(activeWarranties);
    document.getElementById("chi_so_luot_bao_hanh").textContent = String(totalWarrantyUses);
    document.getElementById("chi_so_khieu_nai_cho_xu_ly").textContent = String(pendingComplaints);
    document.getElementById("chi_so_khieu_nai_da_xu_ly").textContent = String(resolvedComplaints);
}

/**
 * Render bảng phiếu bảo hành và bảng khiếu nại theo bộ lọc + từ khóa trên topbar.
 */
function hien_thi_tat_ca_bang() {
    const keyword = (document.getElementById("o_tim_kiem_tong_quan")?.value || "").trim().toLowerCase();
    hien_thi_bang_bao_hanh(keyword);
    hien_thi_bang_khieu_nai(keyword);
    cap_nhat_chi_so();
}

function hien_thi_bang_bao_hanh(keyword) {
    const tbody = document.getElementById("than_bang_bao_hanh");
    if (!tbody) return;

    const filtered = DS_BaoHanh.filter(w => {
        const matchStatus = currentWarrantyStatus === "all" || w.TrangThai === currentWarrantyStatus;
        const matchKeyword =
            !keyword ||
            (w.MaBH || "").toLowerCase().includes(keyword) ||
            (w.MaHD_DV || "").toLowerCase().includes(keyword) ||
            (w.TenKH || "").toLowerCase().includes(keyword) ||
            (w.Sdt || "").toLowerCase().includes(keyword) ||
            (w.LoaiBH || "").toLowerCase().includes(keyword);
        return matchStatus && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:#666;">Không có phiếu bảo hành phù hợp.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered
        .map(w => {
            const historyCount = Array.isArray(w.ChiTietBaoHanh) ? w.ChiTietBaoHanh.length : 0;
            const statusClass = WARRANTY_STATUS_CLASS[w.TrangThai] || "trang_thai_het_han";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(w.MaBH)}</strong></td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(w.TenKH || "Khách hàng")}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(w.Sdt)}</span>
                        </div>
                    </td>
                    <td><strong>${thoat_ky_tu_html(w.MaHD_DV)}</strong></td>
                    <td>${thoat_ky_tu_html(w.LoaiBH)}</td>
                    <td>
                        <div class="o_xep_chong">
                            <span>${thoat_ky_tu_html(dinh_dang_ngay_vn(w.NgayKichHoat))}</span>
                            <span class="thong_tin_phu">đến ${thoat_ky_tu_html(dinh_dang_ngay_vn(w.NgayHetHan))}</span>
                        </div>
                    </td>
                    <td><span class="the_so_lan_dung">${historyCount} lần</span></td>
                    <td><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(w.TrangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem chi tiết & lịch sử bảo hành" onclick="xem_chi_tiet_bao_hanh('${thoat_ky_tu_html(w.MaBH)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron chuyen_buoc" title="Ghi nhận lượt bảo hành" onclick="mo_hop_thoai_nhat_ky_bao_hanh('${thoat_ky_tu_html(w.MaBH)}')">
                                <i class="fas fa-wrench"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa phiếu bảo hành" onclick="sua_bao_hanh('${thoat_ky_tu_html(w.MaBH)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa phiếu" onclick="xoa_bao_hanh('${thoat_ky_tu_html(w.MaBH)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}

function hien_thi_bang_khieu_nai(keyword) {
    const tbody = document.getElementById("than_bang_khieu_nai");
    if (!tbody) return;

    const filtered = DS_KhieuNai.filter(c => {
        const matchStatus = currentComplaintStatus === "all" || c.trangThai === currentComplaintStatus;
        const matchKeyword =
            !keyword ||
            (c.maKN || "").toLowerCase().includes(keyword) ||
            (c.hoTen || "").toLowerCase().includes(keyword) ||
            (c.sdt || "").toLowerCase().includes(keyword) ||
            (c.maBH || "").toLowerCase().includes(keyword) ||
            (c.bienSo || "").toLowerCase().includes(keyword) ||
            (c.tieuDe || "").toLowerCase().includes(keyword);
        return matchStatus && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:#666;">Không có khiếu nại phù hợp.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered
        .map(c => {
            const statusClass = COMPLAINT_STATUS_CLASS[c.trangThai] || "trang_thai_cho";
            const priorityClass = PRIORITY_CLASS[c.mucDo] || "muc_do_trung_binh";
            const nextStatus = NEXT_COMPLAINT_STATUS[c.trangThai];
            const advanceBtn = nextStatus
                ? `<button type="button" class="nut_bieu_tuong_tron chuyen_buoc" title="Chuyển sang: ${thoat_ky_tu_html(nextStatus)}" onclick="chuyen_buoc_khieu_nai('${thoat_ky_tu_html(c.maKN)}')">
                        <i class="fas fa-arrow-right"></i>
                   </button>`
                : "";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(c.maKN)}</strong></td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(c.hoTen)}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(c.sdt)}</span>
                        </div>
                    </td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(c.maBH || "Không gắn BH")}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(c.bienSo || "-")}</span>
                        </div>
                    </td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(c.tieuDe)}</strong>
                            <span class="thong_tin_phu tom_tat_khieu_nai">${thoat_ky_tu_html(c.noiDung)}</span>
                        </div>
                    </td>
                    <td><span class="nhan_muc_do ${priorityClass}">${thoat_ky_tu_html(c.mucDo)}</span></td>
                    <td>${thoat_ky_tu_html(dinh_dang_ngay_vn(c.ngayTiepNhan))}</td>
                    <td><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(c.trangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem & phản hồi" onclick="xem_chi_tiet_khieu_nai('${thoat_ky_tu_html(c.maKN)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${advanceBtn}
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa khiếu nại" onclick="sua_khieu_nai('${thoat_ky_tu_html(c.maKN)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa khiếu nại" onclick="xoa_khieu_nai('${thoat_ky_tu_html(c.maKN)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}

/* =========================================
   MODALS BẢO HÀNH
========================================= */
function mo_hop_thoai_bao_hanh(warranty = null) {
    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("tieu_de_hop_thoai_bao_hanh").textContent = warranty
        ? `Cập nhật phiếu ${warranty.MaBH}`
        : "Cấp phiếu bảo hành mới";
    document.getElementById("dang_sua_ma_bh").value = warranty ? warranty.MaBH : "";
    const maInput = document.getElementById("bh_ma_bh");
    maInput.value = warranty ? warranty.MaBH : `BH-${Math.floor(1000 + Math.random() * 9000)}`;
    maInput.readOnly = Boolean(warranty);

    document.getElementById("bh_ma_hoa_don").value = warranty ? warranty.MaHD_DV : "";
    document.getElementById("bh_ten_khach_hang").value = warranty ? warranty.TenKH || "" : "";
    document.getElementById("bh_so_dien_thoai").value = warranty ? warranty.Sdt : "";
    document.getElementById("bh_loai_bao_hanh").value = warranty ? warranty.LoaiBH : "";
    document.getElementById("bh_ngay_kich_hoat").value = warranty ? chuyen_ngay_iso(warranty.NgayKichHoat) : todayIso;
    document.getElementById("bh_ngay_het_han").value = warranty ? chuyen_ngay_iso(warranty.NgayHetHan) : "";
    document.getElementById("bh_trang_thai").value = warranty ? warranty.TrangThai : "Đang hiệu lực";

    document.getElementById("hop_thoai_bao_hanh")?.classList.add("dang_mo");
}

function dong_hop_thoai_bao_hanh() {
    document.getElementById("hop_thoai_bao_hanh")?.classList.remove("dang_mo");
}

window.mo_hop_thoai_nhat_ky_bao_hanh = function (maBH) {
    const warranty = DS_BaoHanh.find(w => w.MaBH === maBH);
    if (!warranty) return;

    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("nhat_ky_ma_bh_muc_tieu").value = warranty.MaBH;
    document.getElementById("nhat_ky_ma_bh_hien_thi").value = `${warranty.MaBH} (${warranty.Sdt})`;
    document.getElementById("nhat_ky_ngay_su_dung").value = todayIso;
    document.getElementById("nhat_ky_chi_tiet_loi").value = "";

    const select = document.getElementById("nhat_ky_ma_dich_vu");
    if (select) {
        select.innerHTML = DS_DichVu
            .map(s => `<option value="${thoat_ky_tu_html(s.maDV)}">${thoat_ky_tu_html(s.maDV)} - ${thoat_ky_tu_html(s.tenDV)}</option>`)
            .join("");
    }

    document.getElementById("hop_thoai_nhat_ky_bao_hanh")?.classList.add("dang_mo");
};

function dong_hop_thoai_nhat_ky_bao_hanh() {
    document.getElementById("hop_thoai_nhat_ky_bao_hanh")?.classList.remove("dang_mo");
}

window.xem_chi_tiet_bao_hanh = function (maBH) {
    const w = DS_BaoHanh.find(item => item.MaBH === maBH);
    if (!w) return;

    currentDetailMaBH = w.MaBH;
    const statusClass = WARRANTY_STATUS_CLASS[w.TrangThai] || "trang_thai_het_han";
    const historyList = Array.isArray(w.ChiTietBaoHanh) ? w.ChiTietBaoHanh : [];

    const historyHtml = historyList.length > 0
        ? `
            <div class="khung_bang_cuon">
                <table class="bang_qt">
                    <thead>
                        <tr>
                            <th>Lần</th>
                            <th>Mã CTBH</th>
                            <th>Dịch vụ</th>
                            <th>Ngày xử lý</th>
                            <th>Chi tiết lỗi &amp; khắc phục</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${historyList.map(ct => `
                            <tr>
                                <td><strong>Lần ${thoat_ky_tu_html(ct.LanSuDung)}</strong></td>
                                <td>${thoat_ky_tu_html(ct.MaCTBH)}</td>
                                <td>${thoat_ky_tu_html(lay_ten_dich_vu_theo_ma(ct.MaCTDV))}</td>
                                <td>${thoat_ky_tu_html(dinh_dang_ngay_vn(ct.NgaySuDung))}</td>
                                <td>${thoat_ky_tu_html(ct.ChiTietLoi)}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `
        : `<p style="color:#666;font-style:italic;padding:12px 16px;background:#fafafa;border-radius:16px;">Chưa phát sinh lượt bảo hành nào cho phiếu này.</p>`;

    document.getElementById("tieu_de_chi_tiet_bao_hanh").textContent = `Chi tiết bảo hành ${w.MaBH}`;
    document.getElementById("noi_dung_chi_tiet_bao_hanh").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Khách hàng &amp; SĐT</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(w.TenKH || "Khách hàng")} - ${thoat_ky_tu_html(w.Sdt)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mã hóa đơn gốc</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(w.MaHD_DV)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Gói bảo hành</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(w.LoaiBH)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Thời hạn &amp; Trạng thái</span>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(w.NgayKichHoat))} - ${thoat_ky_tu_html(dinh_dang_ngay_vn(w.NgayHetHan))}</span>
                    <span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(w.TrangThai)}</span>
                </div>
            </div>
        </div>
        <div class="hop_lich_su">
            <h4>Lịch sử chăm sóc &amp; xử lý bảo hành (${historyList.length} lần)</h4>
            ${historyHtml}
        </div>
    `;

    document.getElementById("hop_thoai_chi_tiet_bao_hanh")?.classList.add("dang_mo");
};

function dong_hop_thoai_chi_tiet_bao_hanh() {
    document.getElementById("hop_thoai_chi_tiet_bao_hanh")?.classList.remove("dang_mo");
}

window.sua_bao_hanh = function (maBH) {
    const found = DS_BaoHanh.find(w => w.MaBH === maBH);
    if (found) mo_hop_thoai_bao_hanh(found);
};

window.xoa_bao_hanh = function (maBH) {
    if (!confirm(`Xóa phiếu bảo hành ${maBH}?`)) return;
    DS_BaoHanh = DS_BaoHanh.filter(w => w.MaBH !== maBH);
    luu_du_lieu_bao_hanh();
    hien_thi_tat_ca_bang();
};

/* =========================================
   MODALS KHIẾU NẠI
========================================= */
function mo_hop_thoai_khieu_nai(complaint = null) {
    document.getElementById("tieu_de_hop_thoai_khieu_nai").textContent = complaint
        ? `Cập nhật khiếu nại ${complaint.maKN}`
        : "Tiếp nhận khiếu nại mới";
    document.getElementById("dang_sua_ma_kn").value = complaint ? complaint.maKN : "";
    document.getElementById("kn_ho_ten").value = complaint ? complaint.hoTen : "";
    document.getElementById("kn_so_dien_thoai").value = complaint ? complaint.sdt : "";
    document.getElementById("kn_ma_bao_hanh").value = complaint ? complaint.maBH || "" : "";
    document.getElementById("kn_bien_so_xe").value = complaint ? complaint.bienSo || "" : "";
    document.getElementById("kn_tieu_de").value = complaint ? complaint.tieuDe : "";
    document.getElementById("kn_muc_do").value = complaint ? complaint.mucDo : "Trung bình";
    document.getElementById("kn_trang_thai").value = complaint ? complaint.trangThai : "Chờ xử lý";
    document.getElementById("kn_noi_dung").value = complaint ? complaint.noiDung : "";
    document.getElementById("kn_huong_xu_ly").value = complaint ? complaint.huongXuLy || "" : "";

    document.getElementById("hop_thoai_khieu_nai")?.classList.add("dang_mo");
}

function dong_hop_thoai_khieu_nai() {
    document.getElementById("hop_thoai_khieu_nai")?.classList.remove("dang_mo");
}

function dong_hop_thoai_chi_tiet_khieu_nai() {
    document.getElementById("hop_thoai_chi_tiet_khieu_nai")?.classList.remove("dang_mo");
}

window.xem_chi_tiet_khieu_nai = function (maKN) {
    const item = DS_KhieuNai.find(c => c.maKN === maKN);
    if (!item) return;

    const statusClass = COMPLAINT_STATUS_CLASS[item.trangThai] || "trang_thai_cho";
    const priorityClass = PRIORITY_CLASS[item.mucDo] || "muc_do_trung_binh";
    const statuses = ["Chờ xử lý", "Đang xử lý", "Đã giải quyết"];

    document.getElementById("tieu_de_chi_tiet_khieu_nai").textContent = `Chi tiết khiếu nại ${item.maKN}`;
    document.getElementById("noi_dung_chi_tiet_khieu_nai").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Khách hàng &amp; SĐT</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(item.hoTen)} - ${thoat_ky_tu_html(item.sdt)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mã BH / Biển số xe</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(item.maBH || "Không gắn BH")} / ${thoat_ky_tu_html(item.bienSo || "-")}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mức độ &amp; Ngày tiếp nhận</span>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="nhan_muc_do ${priorityClass}">${thoat_ky_tu_html(item.mucDo)}</span>
                    <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(item.ngayTiepNhan))}</span>
                </div>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Trạng thái hiện tại</span>
                <div><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(item.trangThai)}</span></div>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Tiêu đề &amp; Nội dung phản ánh</span>
                <span class="gia_tri_chi_tiet" style="display:block;margin-bottom:4px;">${thoat_ky_tu_html(item.tieuDe)}</span>
                <span style="font-size:14px;color:#444;">${thoat_ky_tu_html(item.noiDung)}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Phương án xử lý / Phản hồi CSKH</span>
                <div class="hang_huong_xu_ly">
                    <input type="text" id="o_nhap_huong_xu_ly_nhanh" value="${thoat_ky_tu_html(item.huongXuLy || "")}" placeholder="Nhập phương án xử lý hoặc kết quả phản hồi...">
                    <button type="button" class="nut_chinh_qt" onclick="luu_huong_xu_ly_khieu_nai('${thoat_ky_tu_html(item.maKN)}')">Lưu phản hồi</button>
                </div>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Cập nhật nhanh trạng thái</span>
                <div class="nut_doi_trang_thai_nhanh">
                    ${statuses.map(st => `
                        <button type="button" class="nut_loc ${item.trangThai === st ? "dang_chon" : ""}" onclick="dat_trang_thai_khieu_nai('${thoat_ky_tu_html(item.maKN)}', '${thoat_ky_tu_html(st)}')">
                            ${thoat_ky_tu_html(st)}
                        </button>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    document.getElementById("hop_thoai_chi_tiet_khieu_nai")?.classList.add("dang_mo");
};

window.luu_huong_xu_ly_khieu_nai = function (maKN) {
    const found = DS_KhieuNai.find(c => c.maKN === maKN);
    if (!found) return;

    const input = document.getElementById("o_nhap_huong_xu_ly_nhanh");
    found.huongXuLy = (input?.value || "").trim();
    luu_du_lieu_khieu_nai();
    hien_thi_tat_ca_bang();
    window.xem_chi_tiet_khieu_nai(maKN);
};

window.dat_trang_thai_khieu_nai = function (maKN, newStatus) {
    const found = DS_KhieuNai.find(c => c.maKN === maKN);
    if (!found) return;

    found.trangThai = newStatus;
    luu_du_lieu_khieu_nai();
    hien_thi_tat_ca_bang();
    window.xem_chi_tiet_khieu_nai(maKN);
};

window.chuyen_buoc_khieu_nai = function (maKN) {
    const found = DS_KhieuNai.find(c => c.maKN === maKN);
    if (!found) return;
    const nextStatus = NEXT_COMPLAINT_STATUS[found.trangThai];
    if (!nextStatus) return;

    found.trangThai = nextStatus;
    luu_du_lieu_khieu_nai();
    hien_thi_tat_ca_bang();
};

window.sua_khieu_nai = function (maKN) {
    const found = DS_KhieuNai.find(c => c.maKN === maKN);
    if (found) mo_hop_thoai_khieu_nai(found);
};

window.xoa_khieu_nai = function (maKN) {
    if (!confirm(`Xóa khiếu nại ${maKN}?`)) return;
    DS_KhieuNai = DS_KhieuNai.filter(c => c.maKN !== maKN);
    luu_du_lieu_khieu_nai();
    hien_thi_tat_ca_bang();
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_ChamSocKhachHangvaKhieuNai.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(link => {
        link.classList.toggle("dang_chon", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("nut_mo_thanh_ben");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const searchInput = document.getElementById("o_tim_kiem_tong_quan");
    const adminNameDisplay = document.getElementById("ten_hien_thi_qt");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã BH, mã KN, khách hàng, SĐT, biển số...";
        searchInput.addEventListener("input", hien_thi_tat_ca_bang);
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
    khoi_tao_du_lieu_khieu_nai();
    Promise.all([khoi_tao_du_lieu_bao_hanh(), tai_danh_muc_dich_vu()]).then(() => {
        hien_thi_tat_ca_bang();
    });
    tai_dau_trang_qt();

    // Sự kiện nút mở / đóng các modal
    document.getElementById("nut_mo_them_bao_hanh")?.addEventListener("click", () => mo_hop_thoai_bao_hanh());
    document.getElementById("nut_dong_hop_thoai_bao_hanh")?.addEventListener("click", dong_hop_thoai_bao_hanh);
    document.getElementById("nut_huy_hop_thoai_bao_hanh")?.addEventListener("click", dong_hop_thoai_bao_hanh);

    document.getElementById("nut_dong_nhat_ky_bao_hanh")?.addEventListener("click", dong_hop_thoai_nhat_ky_bao_hanh);
    document.getElementById("nut_huy_nhat_ky_bao_hanh")?.addEventListener("click", dong_hop_thoai_nhat_ky_bao_hanh);

    document.getElementById("nut_dong_chi_tiet_bao_hanh")?.addEventListener("click", dong_hop_thoai_chi_tiet_bao_hanh);
    document.getElementById("nut_dong_chan_chi_tiet_bh")?.addEventListener("click", dong_hop_thoai_chi_tiet_bao_hanh);
    document.getElementById("nut_them_nhat_ky_tu_chi_tiet")?.addEventListener("click", () => {
        const target = currentDetailMaBH;
        dong_hop_thoai_chi_tiet_bao_hanh();
        if (target) window.mo_hop_thoai_nhat_ky_bao_hanh(target);
    });

    document.getElementById("nut_mo_them_khieu_nai")?.addEventListener("click", () => mo_hop_thoai_khieu_nai());
    document.getElementById("nut_dong_hop_thoai_khieu_nai")?.addEventListener("click", dong_hop_thoai_khieu_nai);
    document.getElementById("nut_huy_hop_thoai_khieu_nai")?.addEventListener("click", dong_hop_thoai_khieu_nai);

    document.getElementById("nut_dong_chi_tiet_khieu_nai")?.addEventListener("click", dong_hop_thoai_chi_tiet_khieu_nai);
    document.getElementById("nut_dong_chan_chi_tiet_kn")?.addEventListener("click", dong_hop_thoai_chi_tiet_khieu_nai);

    // Đóng modal khi bấm ra nền tối
    [
        ["warrantyModal", dong_hop_thoai_bao_hanh],
        ["warrantyLogModal", dong_hop_thoai_nhat_ky_bao_hanh],
        ["warrantyDetailModal", dong_hop_thoai_chi_tiet_bao_hanh],
        ["complaintModal", dong_hop_thoai_khieu_nai],
        ["complaintDetailModal", dong_hop_thoai_chi_tiet_khieu_nai]
    ].forEach(([id, closeFn]) => {
        document.getElementById(id)?.addEventListener("click", (e) => {
            if (e.target.id === id) closeFn();
        });
    });

    // Chỉ cho nhập số ở các ô SĐT
    ["bhSdt", "knSdt"].forEach(id => {
        document.getElementById(id)?.addEventListener("input", (e) => {
            e.target.value = e.target.value.replace(/\D/g, "");
        });
    });

    // Bộ lọc trạng thái bảo hành
    document.querySelectorAll("#loc_trang_thai_bao_hanh .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#loc_trang_thai_bao_hanh .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentWarrantyStatus = btn.dataset.status || "all";
            hien_thi_tat_ca_bang();
        });
    });

    // Bộ lọc trạng thái khiếu nại
    document.querySelectorAll("#loc_trang_thai_khieu_nai .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#loc_trang_thai_khieu_nai .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentComplaintStatus = btn.dataset.status || "all";
            hien_thi_tat_ca_bang();
        });
    });

    // Lưu phiếu bảo hành
    document.getElementById("bieu_mau_bao_hanh")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const sdt = document.getElementById("bh_so_dien_thoai").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("bh_so_dien_thoai").focus();
            return;
        }

        const maBH = document.getElementById("bh_ma_bh").value.trim().toUpperCase();
        const editingMaBH = document.getElementById("dang_sua_ma_bh").value;

        if (!editingMaBH && DS_BaoHanh.some(w => w.MaBH === maBH)) {
            alert(`Mã bảo hành ${maBH} đã tồn tại.`);
            return;
        }

        const existing = DS_BaoHanh.find(w => w.MaBH === editingMaBH);
        const payload = {
            MaBH: maBH,
            MaHD_DV: document.getElementById("bh_ma_hoa_don").value.trim().toUpperCase(),
            TenKH: document.getElementById("bh_ten_khach_hang").value.trim() || "Khách hàng AutoGara",
            Sdt: sdt,
            LoaiBH: document.getElementById("bh_loai_bao_hanh").value.trim(),
            NgayKichHoat: `${document.getElementById("bh_ngay_kich_hoat").value}T09:00:00`,
            NgayHetHan: `${document.getElementById("bh_ngay_het_han").value}T09:00:00`,
            TrangThai: document.getElementById("bh_trang_thai").value,
            ChiTietBaoHanh: existing?.ChiTietBaoHanh || []
        };

        if (editingMaBH) {
            DS_BaoHanh = DS_BaoHanh.map(w => (w.MaBH === editingMaBH ? payload : w));
        } else {
            DS_BaoHanh.unshift(payload);
        }

        luu_du_lieu_bao_hanh();
        hien_thi_tat_ca_bang();
        dong_hop_thoai_bao_hanh();
    });

    // Ghi nhận lượt bảo hành mới
    document.getElementById("bieu_mau_nhat_ky_bao_hanh")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const maBH = document.getElementById("nhat_ky_ma_bh_muc_tieu").value;
        const warranty = DS_BaoHanh.find(w => w.MaBH === maBH);
        if (!warranty) return;

        if (!Array.isArray(warranty.ChiTietBaoHanh)) {
            warranty.ChiTietBaoHanh = [];
        }

        const nextUse = warranty.ChiTietBaoHanh.length + 1;
        const suffix = maBH.replace(/[^A-Za-z0-9]/g, "").slice(-4) || "BH";
        warranty.ChiTietBaoHanh.push({
            MaCTBH: `CT-${suffix}-${nextUse}`,
            MaBH: warranty.MaBH,
            MaCTDV: document.getElementById("nhat_ky_ma_dich_vu").value,
            NgaySuDung: `${document.getElementById("nhat_ky_ngay_su_dung").value}T10:00:00`,
            LanSuDung: nextUse,
            ChiTietLoi: document.getElementById("nhat_ky_chi_tiet_loi").value.trim()
        });

        luu_du_lieu_bao_hanh();
        hien_thi_tat_ca_bang();
        dong_hop_thoai_nhat_ky_bao_hanh();
    });

    // Lưu khiếu nại
    document.getElementById("bieu_mau_khieu_nai")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const sdt = document.getElementById("kn_so_dien_thoai").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("kn_so_dien_thoai").focus();
            return;
        }

        const editingMaKN = document.getElementById("dang_sua_ma_kn").value;
        const existing = DS_KhieuNai.find(c => c.maKN === editingMaKN);
        const todayIso = new Date().toISOString().split("T")[0];

        const payload = {
            maKN: editingMaKN || tao_ma_khieu_nai_moi(),
            hoTen: document.getElementById("kn_ho_ten").value.trim(),
            sdt,
            maBH: document.getElementById("kn_ma_bao_hanh").value.trim().toUpperCase(),
            bienSo: document.getElementById("kn_bien_so_xe").value.trim().toUpperCase(),
            tieuDe: document.getElementById("kn_tieu_de").value.trim(),
            noiDung: document.getElementById("kn_noi_dung").value.trim(),
            mucDo: document.getElementById("kn_muc_do").value,
            ngayTiepNhan: existing?.ngayTiepNhan || todayIso,
            trangThai: document.getElementById("kn_trang_thai").value,
            huongXuLy: document.getElementById("kn_huong_xu_ly").value.trim()
        };

        if (editingMaKN) {
            DS_KhieuNai = DS_KhieuNai.map(c => (c.maKN === editingMaKN ? payload : c));
        } else {
            DS_KhieuNai.unshift(payload);
        }

        luu_du_lieu_khieu_nai();
        hien_thi_tat_ca_bang();
        dong_hop_thoai_khieu_nai();
    });

    // Đóng sidebar khi bấm ra ngoài trên màn hình nhỏ
    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("thanh_ben_qt");
        const openBtn = document.getElementById("nut_mo_thanh_ben");
        if (sidebar?.classList.contains("dang_mo") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("dang_mo");
        }
    });
});
