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
    "Đang hiệu lực": "status-done",
    "Hết hạn": "status-expired"
};

const COMPLAINT_STATUS_CLASS = {
    "Chờ xử lý": "status-waiting",
    "Đang xử lý": "status-doing",
    "Đã giải quyết": "status-done"
};

const PRIORITY_CLASS = {
    "Cao": "priority-high",
    "Trung bình": "priority-medium",
    "Thấp": "priority-low"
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

/**
 * Kiểm tra trạng thái đăng nhập quản trị; chuyển về DangNhap.html nếu chưa đăng nhập.
 */
function checkAdminAuth() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

/**
 * Chống XSS khi render dữ liệu vào DOM.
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
 * Chuyển chuỗi ngày ISO sang định dạng dd/mm/yyyy.
 */
function formatDateVN(dateStr) {
    if (!dateStr) return "-";
    const datePart = String(dateStr).split("T")[0];
    if (!datePart.includes("-")) return dateStr;
    const [year, month, day] = datePart.split("-");
    return `${day}/${month}/${year}`;
}

/**
 * Chuyển chuỗi ngày ISO sang yyyy-mm-dd để gán cho input[type="date"].
 */
function toIsoDateInput(dateStr) {
    if (!dateStr) return "";
    return String(dateStr).split("T")[0];
}

function saveWarranties() {
    localStorage.setItem(STORAGE_WARRANTIES_KEY, JSON.stringify(DS_BaoHanh));
}

function saveComplaints() {
    localStorage.setItem(STORAGE_COMPLAINTS_KEY, JSON.stringify(DS_KhieuNai));
}

/**
 * Nạp dữ liệu bảo hành từ localStorage hoặc khởi tạo từ ../data/BaoHanh.json.
 */
function initWarrantiesData() {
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
            saveWarranties();
        })
        .catch(() => {
            DS_BaoHanh = [...DS_BaoHanh_MacDinh];
            saveWarranties();
        });
}

/**
 * Nạp dữ liệu khiếu nại từ localStorage hoặc khởi tạo dữ liệu mẫu.
 */
function initComplaintsData() {
    const saved = localStorage.getItem(STORAGE_COMPLAINTS_KEY);
    if (saved === null) {
        DS_KhieuNai = [...DS_KhieuNai_MacDinh];
        saveComplaints();
        return;
    }

    try {
        const parsed = JSON.parse(saved);
        DS_KhieuNai = Array.isArray(parsed) ? parsed : [...DS_KhieuNai_MacDinh];
    } catch {
        DS_KhieuNai = [...DS_KhieuNai_MacDinh];
        saveComplaints();
    }
}

/**
 * Tải danh sách dịch vụ từ ../data/dichvu.json cho form ghi nhận lượt bảo hành.
 */
function loadServicesCatalog() {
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

function generateNextComplaintCode() {
    let maxNum = 0;
    DS_KhieuNai.forEach(item => {
        const num = parseInt(String(item.maKN || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `KN${String(maxNum + 1).padStart(3, "0")}`;
}

function getServiceLabel(maDV) {
    const found = DS_DichVu.find(s => s.maDV === maDV);
    return found ? `${found.maDV} - ${found.tenDV}` : (maDV || "-");
}

function updateKpis() {
    const activeWarranties = DS_BaoHanh.filter(w => w.TrangThai === "Đang hiệu lực").length;
    const totalWarrantyUses = DS_BaoHanh.reduce(
        (sum, w) => sum + (Array.isArray(w.ChiTietBaoHanh) ? w.ChiTietBaoHanh.length : 0),
        0
    );
    const pendingComplaints = DS_KhieuNai.filter(
        c => c.trangThai === "Chờ xử lý" || c.trangThai === "Đang xử lý"
    ).length;
    const resolvedComplaints = DS_KhieuNai.filter(c => c.trangThai === "Đã giải quyết").length;

    document.getElementById("kpiActiveWarranties").textContent = String(activeWarranties);
    document.getElementById("kpiWarrantyUsageCount").textContent = String(totalWarrantyUses);
    document.getElementById("kpiPendingComplaints").textContent = String(pendingComplaints);
    document.getElementById("kpiResolvedComplaints").textContent = String(resolvedComplaints);
}

/**
 * Render bảng phiếu bảo hành và bảng khiếu nại theo bộ lọc + từ khóa trên topbar.
 */
function renderAllTables() {
    const keyword = (document.getElementById("dashboardSearch")?.value || "").trim().toLowerCase();
    renderWarrantiesTable(keyword);
    renderComplaintsTable(keyword);
    updateKpis();
}

function renderWarrantiesTable(keyword) {
    const tbody = document.getElementById("warrantiesTableBody");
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
            const statusClass = WARRANTY_STATUS_CLASS[w.TrangThai] || "status-expired";

            return `
                <tr>
                    <td><strong>${escapeHtml(w.MaBH)}</strong></td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(w.TenKH || "Khách hàng")}</strong>
                            <span class="sub-meta">${escapeHtml(w.Sdt)}</span>
                        </div>
                    </td>
                    <td><strong>${escapeHtml(w.MaHD_DV)}</strong></td>
                    <td>${escapeHtml(w.LoaiBH)}</td>
                    <td>
                        <div class="stack-cell">
                            <span>${escapeHtml(formatDateVN(w.NgayKichHoat))}</span>
                            <span class="sub-meta">đến ${escapeHtml(formatDateVN(w.NgayHetHan))}</span>
                        </div>
                    </td>
                    <td><span class="usage-pill">${historyCount} lần</span></td>
                    <td><span class="status-badge ${statusClass}">${escapeHtml(w.TrangThai)}</span></td>
                    <td>
                        <div class="row-actions">
                            <button type="button" class="btn-icon-pill" title="Xem chi tiết & lịch sử bảo hành" onclick="viewWarrantyDetail('${escapeHtml(w.MaBH)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button type="button" class="btn-icon-pill advance" title="Ghi nhận lượt bảo hành" onclick="openWarrantyLogModal('${escapeHtml(w.MaBH)}')">
                                <i class="fas fa-wrench"></i>
                            </button>
                            <button type="button" class="btn-icon-pill" title="Sửa phiếu bảo hành" onclick="editWarranty('${escapeHtml(w.MaBH)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="btn-icon-pill delete" title="Xóa phiếu" onclick="deleteWarranty('${escapeHtml(w.MaBH)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}

function renderComplaintsTable(keyword) {
    const tbody = document.getElementById("complaintsTableBody");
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
            const statusClass = COMPLAINT_STATUS_CLASS[c.trangThai] || "status-waiting";
            const priorityClass = PRIORITY_CLASS[c.mucDo] || "priority-medium";
            const nextStatus = NEXT_COMPLAINT_STATUS[c.trangThai];
            const advanceBtn = nextStatus
                ? `<button type="button" class="btn-icon-pill advance" title="Chuyển sang: ${escapeHtml(nextStatus)}" onclick="advanceComplaintStatus('${escapeHtml(c.maKN)}')">
                        <i class="fas fa-arrow-right"></i>
                   </button>`
                : "";

            return `
                <tr>
                    <td><strong>${escapeHtml(c.maKN)}</strong></td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(c.hoTen)}</strong>
                            <span class="sub-meta">${escapeHtml(c.sdt)}</span>
                        </div>
                    </td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(c.maBH || "Không gắn BH")}</strong>
                            <span class="sub-meta">${escapeHtml(c.bienSo || "-")}</span>
                        </div>
                    </td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(c.tieuDe)}</strong>
                            <span class="sub-meta complaint-summary">${escapeHtml(c.noiDung)}</span>
                        </div>
                    </td>
                    <td><span class="priority-badge ${priorityClass}">${escapeHtml(c.mucDo)}</span></td>
                    <td>${escapeHtml(formatDateVN(c.ngayTiepNhan))}</td>
                    <td><span class="status-badge ${statusClass}">${escapeHtml(c.trangThai)}</span></td>
                    <td>
                        <div class="row-actions">
                            <button type="button" class="btn-icon-pill" title="Xem & phản hồi" onclick="viewComplaintDetail('${escapeHtml(c.maKN)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${advanceBtn}
                            <button type="button" class="btn-icon-pill" title="Sửa khiếu nại" onclick="editComplaint('${escapeHtml(c.maKN)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="btn-icon-pill delete" title="Xóa khiếu nại" onclick="deleteComplaint('${escapeHtml(c.maKN)}')">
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
function openWarrantyModal(warranty = null) {
    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("warrantyModalTitle").textContent = warranty
        ? `Cập nhật phiếu ${warranty.MaBH}`
        : "Cấp phiếu bảo hành mới";
    document.getElementById("editingMaBH").value = warranty ? warranty.MaBH : "";
    const maInput = document.getElementById("bhMaBH");
    maInput.value = warranty ? warranty.MaBH : `BH-${Math.floor(1000 + Math.random() * 9000)}`;
    maInput.readOnly = Boolean(warranty);

    document.getElementById("bhMaHD").value = warranty ? warranty.MaHD_DV : "";
    document.getElementById("bhTenKH").value = warranty ? warranty.TenKH || "" : "";
    document.getElementById("bhSdt").value = warranty ? warranty.Sdt : "";
    document.getElementById("bhLoaiBH").value = warranty ? warranty.LoaiBH : "";
    document.getElementById("bhNgayKichHoat").value = warranty ? toIsoDateInput(warranty.NgayKichHoat) : todayIso;
    document.getElementById("bhNgayHetHan").value = warranty ? toIsoDateInput(warranty.NgayHetHan) : "";
    document.getElementById("bhTrangThai").value = warranty ? warranty.TrangThai : "Đang hiệu lực";

    document.getElementById("warrantyModal")?.classList.add("open");
}

function closeWarrantyModal() {
    document.getElementById("warrantyModal")?.classList.remove("open");
}

window.openWarrantyLogModal = function (maBH) {
    const warranty = DS_BaoHanh.find(w => w.MaBH === maBH);
    if (!warranty) return;

    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("logTargetMaBH").value = warranty.MaBH;
    document.getElementById("logMaBHDisplay").value = `${warranty.MaBH} (${warranty.Sdt})`;
    document.getElementById("logNgaySuDung").value = todayIso;
    document.getElementById("logChiTietLoi").value = "";

    const select = document.getElementById("logMaCTDV");
    if (select) {
        select.innerHTML = DS_DichVu
            .map(s => `<option value="${escapeHtml(s.maDV)}">${escapeHtml(s.maDV)} - ${escapeHtml(s.tenDV)}</option>`)
            .join("");
    }

    document.getElementById("warrantyLogModal")?.classList.add("open");
};

function closeWarrantyLogModal() {
    document.getElementById("warrantyLogModal")?.classList.remove("open");
}

window.viewWarrantyDetail = function (maBH) {
    const w = DS_BaoHanh.find(item => item.MaBH === maBH);
    if (!w) return;

    currentDetailMaBH = w.MaBH;
    const statusClass = WARRANTY_STATUS_CLASS[w.TrangThai] || "status-expired";
    const historyList = Array.isArray(w.ChiTietBaoHanh) ? w.ChiTietBaoHanh : [];

    const historyHtml = historyList.length > 0
        ? `
            <div class="table-responsive">
                <table class="admin-table">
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
                                <td><strong>Lần ${escapeHtml(ct.LanSuDung)}</strong></td>
                                <td>${escapeHtml(ct.MaCTBH)}</td>
                                <td>${escapeHtml(getServiceLabel(ct.MaCTDV))}</td>
                                <td>${escapeHtml(formatDateVN(ct.NgaySuDung))}</td>
                                <td>${escapeHtml(ct.ChiTietLoi)}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `
        : `<p style="color:#666;font-style:italic;padding:12px 16px;background:#fafafa;border-radius:16px;">Chưa phát sinh lượt bảo hành nào cho phiếu này.</p>`;

    document.getElementById("warrantyDetailTitle").textContent = `Chi tiết bảo hành ${w.MaBH}`;
    document.getElementById("warrantyDetailBody").innerHTML = `
        <div class="detail-grid">
            <div class="detail-item">
                <span class="detail-label">Khách hàng &amp; SĐT</span>
                <span class="detail-value">${escapeHtml(w.TenKH || "Khách hàng")} - ${escapeHtml(w.Sdt)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Mã hóa đơn gốc</span>
                <span class="detail-value">${escapeHtml(w.MaHD_DV)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Gói bảo hành</span>
                <span class="detail-value">${escapeHtml(w.LoaiBH)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Thời hạn &amp; Trạng thái</span>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="detail-value">${escapeHtml(formatDateVN(w.NgayKichHoat))} - ${escapeHtml(formatDateVN(w.NgayHetHan))}</span>
                    <span class="status-badge ${statusClass}">${escapeHtml(w.TrangThai)}</span>
                </div>
            </div>
        </div>
        <div class="history-box">
            <h4>Lịch sử chăm sóc &amp; xử lý bảo hành (${historyList.length} lần)</h4>
            ${historyHtml}
        </div>
    `;

    document.getElementById("warrantyDetailModal")?.classList.add("open");
};

function closeWarrantyDetailModal() {
    document.getElementById("warrantyDetailModal")?.classList.remove("open");
}

window.editWarranty = function (maBH) {
    const found = DS_BaoHanh.find(w => w.MaBH === maBH);
    if (found) openWarrantyModal(found);
};

window.deleteWarranty = function (maBH) {
    if (!confirm(`Xóa phiếu bảo hành ${maBH}?`)) return;
    DS_BaoHanh = DS_BaoHanh.filter(w => w.MaBH !== maBH);
    saveWarranties();
    renderAllTables();
};

/* =========================================
   MODALS KHIẾU NẠI
========================================= */
function openComplaintModal(complaint = null) {
    document.getElementById("complaintModalTitle").textContent = complaint
        ? `Cập nhật khiếu nại ${complaint.maKN}`
        : "Tiếp nhận khiếu nại mới";
    document.getElementById("editingMaKN").value = complaint ? complaint.maKN : "";
    document.getElementById("knHoTen").value = complaint ? complaint.hoTen : "";
    document.getElementById("knSdt").value = complaint ? complaint.sdt : "";
    document.getElementById("knMaBH").value = complaint ? complaint.maBH || "" : "";
    document.getElementById("knBienSo").value = complaint ? complaint.bienSo || "" : "";
    document.getElementById("knTieuDe").value = complaint ? complaint.tieuDe : "";
    document.getElementById("knMucDo").value = complaint ? complaint.mucDo : "Trung bình";
    document.getElementById("knTrangThai").value = complaint ? complaint.trangThai : "Chờ xử lý";
    document.getElementById("knNoiDung").value = complaint ? complaint.noiDung : "";
    document.getElementById("knHuongXuLy").value = complaint ? complaint.huongXuLy || "" : "";

    document.getElementById("complaintModal")?.classList.add("open");
}

function closeComplaintModal() {
    document.getElementById("complaintModal")?.classList.remove("open");
}

function closeComplaintDetailModal() {
    document.getElementById("complaintDetailModal")?.classList.remove("open");
}

window.viewComplaintDetail = function (maKN) {
    const item = DS_KhieuNai.find(c => c.maKN === maKN);
    if (!item) return;

    const statusClass = COMPLAINT_STATUS_CLASS[item.trangThai] || "status-waiting";
    const priorityClass = PRIORITY_CLASS[item.mucDo] || "priority-medium";
    const statuses = ["Chờ xử lý", "Đang xử lý", "Đã giải quyết"];

    document.getElementById("complaintDetailTitle").textContent = `Chi tiết khiếu nại ${item.maKN}`;
    document.getElementById("complaintDetailBody").innerHTML = `
        <div class="detail-grid">
            <div class="detail-item">
                <span class="detail-label">Khách hàng &amp; SĐT</span>
                <span class="detail-value">${escapeHtml(item.hoTen)} - ${escapeHtml(item.sdt)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Mã BH / Biển số xe</span>
                <span class="detail-value">${escapeHtml(item.maBH || "Không gắn BH")} / ${escapeHtml(item.bienSo || "-")}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Mức độ &amp; Ngày tiếp nhận</span>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="priority-badge ${priorityClass}">${escapeHtml(item.mucDo)}</span>
                    <span class="detail-value">${escapeHtml(formatDateVN(item.ngayTiepNhan))}</span>
                </div>
            </div>
            <div class="detail-item">
                <span class="detail-label">Trạng thái hiện tại</span>
                <div><span class="status-badge ${statusClass}">${escapeHtml(item.trangThai)}</span></div>
            </div>
            <div class="detail-item full">
                <span class="detail-label">Tiêu đề &amp; Nội dung phản ánh</span>
                <span class="detail-value" style="display:block;margin-bottom:4px;">${escapeHtml(item.tieuDe)}</span>
                <span style="font-size:14px;color:#444;">${escapeHtml(item.noiDung)}</span>
            </div>
            <div class="detail-item full">
                <span class="detail-label">Phương án xử lý / Phản hồi CSKH</span>
                <div class="resolution-row">
                    <input type="text" id="quickResolutionInput" value="${escapeHtml(item.huongXuLy || "")}" placeholder="Nhập phương án xử lý hoặc kết quả phản hồi...">
                    <button type="button" class="btn-admin-primary" onclick="saveComplaintResolution('${escapeHtml(item.maKN)}')">Lưu phản hồi</button>
                </div>
            </div>
            <div class="detail-item full">
                <span class="detail-label">Cập nhật nhanh trạng thái</span>
                <div class="status-quick-actions">
                    ${statuses.map(st => `
                        <button type="button" class="filter-pill ${item.trangThai === st ? "active" : ""}" onclick="setComplaintStatus('${escapeHtml(item.maKN)}', '${escapeHtml(st)}')">
                            ${escapeHtml(st)}
                        </button>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    document.getElementById("complaintDetailModal")?.classList.add("open");
};

window.saveComplaintResolution = function (maKN) {
    const found = DS_KhieuNai.find(c => c.maKN === maKN);
    if (!found) return;

    const input = document.getElementById("quickResolutionInput");
    found.huongXuLy = (input?.value || "").trim();
    saveComplaints();
    renderAllTables();
    window.viewComplaintDetail(maKN);
};

window.setComplaintStatus = function (maKN, newStatus) {
    const found = DS_KhieuNai.find(c => c.maKN === maKN);
    if (!found) return;

    found.trangThai = newStatus;
    saveComplaints();
    renderAllTables();
    window.viewComplaintDetail(maKN);
};

window.advanceComplaintStatus = function (maKN) {
    const found = DS_KhieuNai.find(c => c.maKN === maKN);
    if (!found) return;
    const nextStatus = NEXT_COMPLAINT_STATUS[found.trangThai];
    if (!nextStatus) return;

    found.trangThai = nextStatus;
    saveComplaints();
    renderAllTables();
};

window.editComplaint = function (maKN) {
    const found = DS_KhieuNai.find(c => c.maKN === maKN);
    if (found) openComplaintModal(found);
};

window.deleteComplaint = function (maKN) {
    if (!confirm(`Xóa khiếu nại ${maKN}?`)) return;
    DS_KhieuNai = DS_KhieuNai.filter(c => c.maKN !== maKN);
    saveComplaints();
    renderAllTables();
};

/* =========================================
   HEADER QUẢN TRỊ & KHỞI TẠO
========================================= */
function initAdminHeader() {
    const placeholder = document.getElementById("header");
    const adminMain = document.getElementById("adminMain");
    const sidebar = document.getElementById("adminSidebar");
    const topbar = placeholder?.querySelector(".admin-topbar");

    if (placeholder && adminMain && topbar) {
        adminMain.insertBefore(topbar, adminMain.firstChild);
        placeholder.replaceWith(sidebar);
    }

    const currentPage = window.location.pathname.split("/").pop() || "QL_ChamSocKhachHangvaKhieuNai.html";
    document.querySelectorAll(".sidebar-nav .nav-item[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const searchInput = document.getElementById("dashboardSearch");
    const adminNameDisplay = document.getElementById("adminNameDisplay");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã BH, mã KN, khách hàng, SĐT, biển số...";
        searchInput.addEventListener("input", renderAllTables);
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
    initComplaintsData();
    Promise.all([initWarrantiesData(), loadServicesCatalog()]).then(() => {
        renderAllTables();
    });
    loadAdminHeader();

    // Sự kiện nút mở / đóng các modal
    document.getElementById("openAddWarrantyBtn")?.addEventListener("click", () => openWarrantyModal());
    document.getElementById("closeWarrantyModal")?.addEventListener("click", closeWarrantyModal);
    document.getElementById("cancelWarrantyModal")?.addEventListener("click", closeWarrantyModal);

    document.getElementById("closeWarrantyLogModal")?.addEventListener("click", closeWarrantyLogModal);
    document.getElementById("cancelWarrantyLogModal")?.addEventListener("click", closeWarrantyLogModal);

    document.getElementById("closeWarrantyDetailModal")?.addEventListener("click", closeWarrantyDetailModal);
    document.getElementById("closeWarrantyDetailFooter")?.addEventListener("click", closeWarrantyDetailModal);
    document.getElementById("addLogFromDetailBtn")?.addEventListener("click", () => {
        const target = currentDetailMaBH;
        closeWarrantyDetailModal();
        if (target) window.openWarrantyLogModal(target);
    });

    document.getElementById("openAddComplaintBtn")?.addEventListener("click", () => openComplaintModal());
    document.getElementById("closeComplaintModal")?.addEventListener("click", closeComplaintModal);
    document.getElementById("cancelComplaintModal")?.addEventListener("click", closeComplaintModal);

    document.getElementById("closeComplaintDetailModal")?.addEventListener("click", closeComplaintDetailModal);
    document.getElementById("closeComplaintDetailFooter")?.addEventListener("click", closeComplaintDetailModal);

    // Đóng modal khi bấm ra nền tối
    [
        ["warrantyModal", closeWarrantyModal],
        ["warrantyLogModal", closeWarrantyLogModal],
        ["warrantyDetailModal", closeWarrantyDetailModal],
        ["complaintModal", closeComplaintModal],
        ["complaintDetailModal", closeComplaintDetailModal]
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
    document.querySelectorAll("#warrantyStatusFilter .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#warrantyStatusFilter .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentWarrantyStatus = btn.dataset.status || "all";
            renderAllTables();
        });
    });

    // Bộ lọc trạng thái khiếu nại
    document.querySelectorAll("#complaintStatusFilter .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#complaintStatusFilter .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentComplaintStatus = btn.dataset.status || "all";
            renderAllTables();
        });
    });

    // Lưu phiếu bảo hành
    document.getElementById("warrantyForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const sdt = document.getElementById("bhSdt").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("bhSdt").focus();
            return;
        }

        const maBH = document.getElementById("bhMaBH").value.trim().toUpperCase();
        const editingMaBH = document.getElementById("editingMaBH").value;

        if (!editingMaBH && DS_BaoHanh.some(w => w.MaBH === maBH)) {
            alert(`Mã bảo hành ${maBH} đã tồn tại.`);
            return;
        }

        const existing = DS_BaoHanh.find(w => w.MaBH === editingMaBH);
        const payload = {
            MaBH: maBH,
            MaHD_DV: document.getElementById("bhMaHD").value.trim().toUpperCase(),
            TenKH: document.getElementById("bhTenKH").value.trim() || "Khách hàng AutoGara",
            Sdt: sdt,
            LoaiBH: document.getElementById("bhLoaiBH").value.trim(),
            NgayKichHoat: `${document.getElementById("bhNgayKichHoat").value}T09:00:00`,
            NgayHetHan: `${document.getElementById("bhNgayHetHan").value}T09:00:00`,
            TrangThai: document.getElementById("bhTrangThai").value,
            ChiTietBaoHanh: existing?.ChiTietBaoHanh || []
        };

        if (editingMaBH) {
            DS_BaoHanh = DS_BaoHanh.map(w => (w.MaBH === editingMaBH ? payload : w));
        } else {
            DS_BaoHanh.unshift(payload);
        }

        saveWarranties();
        renderAllTables();
        closeWarrantyModal();
    });

    // Ghi nhận lượt bảo hành mới
    document.getElementById("warrantyLogForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const maBH = document.getElementById("logTargetMaBH").value;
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
            MaCTDV: document.getElementById("logMaCTDV").value,
            NgaySuDung: `${document.getElementById("logNgaySuDung").value}T10:00:00`,
            LanSuDung: nextUse,
            ChiTietLoi: document.getElementById("logChiTietLoi").value.trim()
        });

        saveWarranties();
        renderAllTables();
        closeWarrantyLogModal();
    });

    // Lưu khiếu nại
    document.getElementById("complaintForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const sdt = document.getElementById("knSdt").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("knSdt").focus();
            return;
        }

        const editingMaKN = document.getElementById("editingMaKN").value;
        const existing = DS_KhieuNai.find(c => c.maKN === editingMaKN);
        const todayIso = new Date().toISOString().split("T")[0];

        const payload = {
            maKN: editingMaKN || generateNextComplaintCode(),
            hoTen: document.getElementById("knHoTen").value.trim(),
            sdt,
            maBH: document.getElementById("knMaBH").value.trim().toUpperCase(),
            bienSo: document.getElementById("knBienSo").value.trim().toUpperCase(),
            tieuDe: document.getElementById("knTieuDe").value.trim(),
            noiDung: document.getElementById("knNoiDung").value.trim(),
            mucDo: document.getElementById("knMucDo").value,
            ngayTiepNhan: existing?.ngayTiepNhan || todayIso,
            trangThai: document.getElementById("knTrangThai").value,
            huongXuLy: document.getElementById("knHuongXuLy").value.trim()
        };

        if (editingMaKN) {
            DS_KhieuNai = DS_KhieuNai.map(c => (c.maKN === editingMaKN ? payload : c));
        } else {
            DS_KhieuNai.unshift(payload);
        }

        saveComplaints();
        renderAllTables();
        closeComplaintModal();
    });

    // Đóng sidebar khi bấm ra ngoài trên màn hình nhỏ
    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("adminSidebar");
        const openBtn = document.getElementById("openSidebarBtn");
        if (sidebar?.classList.contains("open") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("open");
        }
    });
});
