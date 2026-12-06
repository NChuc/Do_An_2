const STORAGE_STAFF_KEY = "autogara_nhanvien";
const STORAGE_PAYROLL_KEY = "autogara_bangluong";
const STANDARD_WORK_DAYS = 26;
const CURRENT_MONTH = new Date().toISOString().slice(0, 7);

const DS_NhanVien_MacDinh = [
    {
        maNV: "NV01",
        hoTen: "Nguyễn Thành Đạt",
        sdt: "0911223344",
        email: "dat.nguyen@autogara.vn",
        chucVu: "Quản lý",
        chuyenMon: "Điều phối xưởng & Chất lượng",
        ngayVaoLam: "2023-03-15",
        luongCoBan: 18000000,
        phuCap: 2000000,
        trangThai: "Đang làm việc"
    },
    {
        maNV: "NV02",
        hoTen: "Trần Văn Kiên",
        sdt: "0988776655",
        email: "kien.tran@autogara.vn",
        chucVu: "Kỹ thuật viên",
        chuyenMon: "Dán phim cách nhiệt & PPF",
        ngayVaoLam: "2024-01-10",
        luongCoBan: 12000000,
        phuCap: 1000000,
        trangThai: "Đang làm việc"
    },
    {
        maNV: "NV03",
        hoTen: "Lê Minh Quân",
        sdt: "0905667788",
        email: "quan.le@autogara.vn",
        chucVu: "Kỹ thuật viên",
        chuyenMon: "Điện nội thất, màn hình & bi LED",
        ngayVaoLam: "2024-06-01",
        luongCoBan: 12500000,
        phuCap: 1200000,
        trangThai: "Đang làm việc"
    },
    {
        maNV: "NV04",
        hoTen: "Phạm Ngọc Mai",
        sdt: "0977889911",
        email: "mai.pham@autogara.vn",
        chucVu: "Tư vấn & CSKH",
        chuyenMon: "Đặt lịch, bảo hành & CSKH",
        ngayVaoLam: "2024-09-20",
        luongCoBan: 9500000,
        phuCap: 800000,
        trangThai: "Đang làm việc"
    },
    {
        maNV: "NV05",
        hoTen: "Đặng Hữu Phước",
        sdt: "0933445566",
        email: "phuoc.dang@autogara.vn",
        chucVu: "Kỹ thuật viên",
        chuyenMon: "Phủ Ceramic & Detailing",
        ngayVaoLam: "2023-11-05",
        luongCoBan: 11000000,
        phuCap: 900000,
        trangThai: "Tạm nghỉ"
    }
];

const DS_BangLuong_MacDinh = [
    {
        maBL: "BL001",
        thang: CURRENT_MONTH,
        maNV: "NV01",
        ngayCong: 26,
        luongCoBan: 18000000,
        phuCap: 2000000,
        thuong: 1500000,
        khauTru: 0,
        trangThai: "Đã chi trả"
    },
    {
        maBL: "BL002",
        thang: CURRENT_MONTH,
        maNV: "NV02",
        ngayCong: 25,
        luongCoBan: 12000000,
        phuCap: 1000000,
        thuong: 1200000,
        khauTru: 0,
        trangThai: "Chờ chi trả"
    },
    {
        maBL: "BL003",
        thang: CURRENT_MONTH,
        maNV: "NV03",
        ngayCong: 26,
        luongCoBan: 12500000,
        phuCap: 1200000,
        thuong: 900000,
        khauTru: 500000,
        trangThai: "Chờ chi trả"
    },
    {
        maBL: "BL004",
        thang: CURRENT_MONTH,
        maNV: "NV04",
        ngayCong: 24.5,
        luongCoBan: 9500000,
        phuCap: 800000,
        thuong: 600000,
        khauTru: 0,
        trangThai: "Đã chi trả"
    }
];

let DS_NhanVien = [];
let DS_BangLuong = [];
let currentRoleFilter = "all";
let currentPayrollStatus = "all";

function checkAdminAuth() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatPriceVND(amount) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND"
    }).format(Math.round(Number(amount) || 0));
}

function formatDateVN(isoDate) {
    if (!isoDate || !isoDate.includes("-")) return isoDate || "-";
    const [year, month, day] = isoDate.split("-");
    return `${day}/${month}/${year}`;
}

function computeSalaryBreakdown(record) {
    const base = Number(record.luongCoBan) || 0;
    const days = Math.max(0, Number(record.ngayCong) || 0);
    const allowance = Number(record.phuCap) || 0;
    const bonus = Number(record.thuong) || 0;
    const deduction = Number(record.khauTru) || 0;

    const workSalary = Math.round((base * days) / STANDARD_WORK_DAYS);
    const adjustments = allowance + bonus - deduction;
    const netSalary = Math.max(0, workSalary + adjustments);
    return { workSalary, adjustments, netSalary };
}

function saveStorageData() {
    localStorage.setItem(STORAGE_STAFF_KEY, JSON.stringify(DS_NhanVien));
    localStorage.setItem(STORAGE_PAYROLL_KEY, JSON.stringify(DS_BangLuong));
}

function loadStorageData() {
    const savedStaff = localStorage.getItem(STORAGE_STAFF_KEY);
    const savedPayroll = localStorage.getItem(STORAGE_PAYROLL_KEY);

    if (savedStaff === null) {
        DS_NhanVien = [...DS_NhanVien_MacDinh];
    } else {
        try {
            const parsed = JSON.parse(savedStaff);
            DS_NhanVien = Array.isArray(parsed) ? parsed : [...DS_NhanVien_MacDinh];
        } catch {
            DS_NhanVien = [...DS_NhanVien_MacDinh];
        }
    }

    if (savedPayroll === null) {
        DS_BangLuong = [...DS_BangLuong_MacDinh];
    } else {
        try {
            const parsed = JSON.parse(savedPayroll);
            DS_BangLuong = Array.isArray(parsed) ? parsed : [...DS_BangLuong_MacDinh];
        } catch {
            DS_BangLuong = [...DS_BangLuong_MacDinh];
        }
    }

    saveStorageData();
}

function generateNextCode(prefix, list, keyField, padLength = 2) {
    let maxNum = 0;
    list.forEach(item => {
        const num = parseInt(String(item[keyField] || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `${prefix}${String(maxNum + 1).padStart(padLength, "0")}`;
}

function getStaffStatusBadge(status) {
    if (status === "Đang làm việc") return `<span class="status-badge status-done">${escapeHtml(status)}</span>`;
    if (status === "Tạm nghỉ") return `<span class="status-badge status-waiting">${escapeHtml(status)}</span>`;
    return `<span class="status-badge status-inactive">${escapeHtml(status)}</span>`;
}

function getStaffInfo(maNV) {
    return DS_NhanVien.find(nv => nv.maNV === maNV) || null;
}

function getSelectedMonth() {
    return document.getElementById("payrollMonthFilter")?.value || CURRENT_MONTH;
}

function updateKpis() {
    const selectedMonth = getSelectedMonth();
    const activeCount = DS_NhanVien.filter(nv => nv.trangThai === "Đang làm việc").length;
    const techCount = DS_NhanVien.filter(
        nv => nv.chucVu === "Kỹ thuật viên" && nv.trangThai !== "Nghỉ việc"
    ).length;

    const monthPayrolls = DS_BangLuong.filter(bl => !selectedMonth || bl.thang === selectedMonth);
    const totalMonthPayroll = monthPayrolls.reduce(
        (sum, bl) => sum + computeSalaryBreakdown(bl).netSalary,
        0
    );

    document.getElementById("kpiTotalStaff").textContent = String(DS_NhanVien.length);
    document.getElementById("kpiActiveStaff").textContent = String(activeCount);
    document.getElementById("kpiTechStaff").textContent = String(techCount);
    document.getElementById("kpiTotalPayroll").textContent = formatPriceVND(totalMonthPayroll);

    const monthNote = document.getElementById("kpiPayrollMonthNote");
    if (monthNote && selectedMonth) {
        const [y, m] = selectedMonth.split("-");
        monthNote.textContent = `Tổng thực lĩnh tháng ${m}/${y}`;
    }
}

function renderTables() {
    const keyword = (document.getElementById("dashboardSearch")?.value || "").trim().toLowerCase();
    renderStaffTable(keyword);
    renderPayrollTable(keyword);
    updateKpis();
}

function renderStaffTable(keyword) {
    const tbody = document.getElementById("staffTableBody");
    if (!tbody) return;

    const filtered = DS_NhanVien.filter(nv => {
        const matchRole =
            currentRoleFilter === "all" ||
            (currentRoleFilter === "Nghỉ việc"
                ? nv.trangThai === "Nghỉ việc"
                : nv.chucVu === currentRoleFilter);

        const matchKeyword =
            !keyword ||
            (nv.maNV || "").toLowerCase().includes(keyword) ||
            (nv.hoTen || "").toLowerCase().includes(keyword) ||
            (nv.sdt || "").toLowerCase().includes(keyword) ||
            (nv.chucVu || "").toLowerCase().includes(keyword) ||
            (nv.chuyenMon || "").toLowerCase().includes(keyword);

        return matchRole && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có nhân viên phù hợp.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered
        .map(nv => `
            <tr>
                <td><strong>${escapeHtml(nv.maNV)}</strong></td>
                <td>
                    <div class="stack-cell">
                        <strong>${escapeHtml(nv.hoTen)}</strong>
                        <span class="sub-meta">${escapeHtml(nv.sdt)}${nv.email ? ` • ${escapeHtml(nv.email)}` : ""}</span>
                    </div>
                </td>
                <td>
                    <div class="stack-cell">
                        <strong>${escapeHtml(nv.chucVu)}</strong>
                        <span class="sub-meta">${escapeHtml(nv.chuyenMon || "-")}</span>
                    </div>
                </td>
                <td>${escapeHtml(formatDateVN(nv.ngayVaoLam))}</td>
                <td>
                    <div class="stack-cell">
                        <span class="money-text">${escapeHtml(formatPriceVND(nv.luongCoBan))}</span>
                        <span class="sub-meta">Phụ cấp: ${escapeHtml(formatPriceVND(nv.phuCap))}</span>
                    </div>
                </td>
                <td>${getStaffStatusBadge(nv.trangThai)}</td>
                <td>
                    <div class="row-actions">
                        <button type="button" class="btn-icon-pill confirm" title="Lập phiếu lương tháng này" onclick="openPayrollForStaff('${escapeHtml(nv.maNV)}')">
                            <i class="fas fa-calculator"></i>
                        </button>
                        <button type="button" class="btn-icon-pill" title="Sửa nhân viên" onclick="editStaff('${escapeHtml(nv.maNV)}')">
                            <i class="fas fa-pen"></i>
                        </button>
                        <button type="button" class="btn-icon-pill delete" title="Xóa nhân viên" onclick="deleteStaff('${escapeHtml(nv.maNV)}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `)
        .join("");
}

function renderPayrollTable(keyword) {
    const tbody = document.getElementById("payrollTableBody");
    if (!tbody) return;

    const selectedMonth = getSelectedMonth();

    const filtered = DS_BangLuong.filter(bl => {
        const staff = getStaffInfo(bl.maNV);
        const staffName = (staff?.hoTen || "").toLowerCase();
        const staffRole = (staff?.chucVu || "").toLowerCase();
        const matchMonth = !selectedMonth || bl.thang === selectedMonth;
        const matchStatus = currentPayrollStatus === "all" || bl.trangThai === currentPayrollStatus;
        const matchKeyword =
            !keyword ||
            (bl.maBL || "").toLowerCase().includes(keyword) ||
            (bl.maNV || "").toLowerCase().includes(keyword) ||
            staffName.includes(keyword) ||
            staffRole.includes(keyword);

        return matchMonth && matchStatus && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:#666;">Chưa có phiếu lương phù hợp trong tháng đã chọn.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered
        .map(bl => {
            const staff = getStaffInfo(bl.maNV);
            const { netSalary } = computeSalaryBreakdown(bl);
            const isPaid = bl.trangThai === "Đã chi trả";
            const statusClass = isPaid ? "status-done" : "status-waiting";
            const payBtn = !isPaid
                ? `<button type="button" class="btn-icon-pill confirm" title="Xác nhận đã chi trả" onclick="markPayrollPaid('${escapeHtml(bl.maBL)}')">
                        <i class="fas fa-check"></i>
                   </button>`
                : "";

            return `
                <tr>
                    <td><strong>${escapeHtml(bl.maBL)}</strong></td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(staff ? staff.hoTen : bl.maNV)}</strong>
                            <span class="sub-meta">${escapeHtml(bl.maNV)}${staff ? ` • ${escapeHtml(staff.chucVu)}` : ""}</span>
                        </div>
                    </td>
                    <td>
                        <div class="stack-cell">
                            <strong>${escapeHtml(bl.ngayCong)} / ${STANDARD_WORK_DAYS} ngày</strong>
                            <span class="sub-meta">LCB: ${escapeHtml(formatPriceVND(bl.luongCoBan))}</span>
                        </div>
                    </td>
                    <td>
                        <div class="stack-cell">
                            <span>PC: ${escapeHtml(formatPriceVND(bl.phuCap))}</span>
                            <span class="sub-meta">Thưởng: ${escapeHtml(formatPriceVND(bl.thuong))}</span>
                        </div>
                    </td>
                    <td>${escapeHtml(formatPriceVND(bl.khauTru))}</td>
                    <td><span class="money-text">${escapeHtml(formatPriceVND(netSalary))}</span></td>
                    <td><span class="status-badge ${statusClass}">${escapeHtml(bl.trangThai)}</span></td>
                    <td>
                        <div class="row-actions">
                            ${payBtn}
                            <button type="button" class="btn-icon-pill" title="Sửa phiếu lương" onclick="editPayroll('${escapeHtml(bl.maBL)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="btn-icon-pill delete" title="Xóa phiếu lương" onclick="deletePayroll('${escapeHtml(bl.maBL)}')">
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
   MODALS NHÂN SỰ & BẢNG LƯƠNG
========================================= */
function openStaffModal(staff = null) {
    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("staffModalTitle").textContent = staff
        ? `Cập nhật nhân viên ${staff.maNV}`
        : "Thêm nhân viên mới";
    document.getElementById("editingMaNV").value = staff ? staff.maNV : "";

    const codeInput = document.getElementById("nvMaNV");
    codeInput.value = staff ? staff.maNV : generateNextCode("NV", DS_NhanVien, "maNV", 2);
    codeInput.readOnly = Boolean(staff);

    document.getElementById("nvTrangThai").value = staff ? staff.trangThai : "Đang làm việc";
    document.getElementById("nvHoTen").value = staff ? staff.hoTen : "";
    document.getElementById("nvSdt").value = staff ? staff.sdt : "";
    document.getElementById("nvChucVu").value = staff ? staff.chucVu : "Kỹ thuật viên";
    document.getElementById("nvChuyenMon").value = staff ? staff.chuyenMon || "" : "";
    document.getElementById("nvEmail").value = staff ? staff.email || "" : "";
    document.getElementById("nvNgayVaoLam").value = staff ? staff.ngayVaoLam : todayIso;
    document.getElementById("nvLuongCoBan").value = staff ? staff.luongCoBan : 10000000;
    document.getElementById("nvPhuCap").value = staff ? staff.phuCap : 800000;

    document.getElementById("staffModal")?.classList.add("open");
}

function closeStaffModal() {
    document.getElementById("staffModal")?.classList.remove("open");
}

function populateStaffSelect(selectedMaNV = "") {
    const select = document.getElementById("blMaNV");
    if (!select) return;

    select.innerHTML = DS_NhanVien
        .map(nv => `<option value="${escapeHtml(nv.maNV)}">${escapeHtml(nv.maNV)} - ${escapeHtml(nv.hoTen)} (${escapeHtml(nv.chucVu)})</option>`)
        .join("");

    if (selectedMaNV) select.value = selectedMaNV;
}

function updatePayrollPreview() {
    const draft = {
        ngayCong: document.getElementById("blNgayCong")?.value,
        luongCoBan: document.getElementById("blLuongCoBan")?.value,
        phuCap: document.getElementById("blPhuCap")?.value,
        thuong: document.getElementById("blThuong")?.value,
        khauTru: document.getElementById("blKhauTru")?.value
    };
    const { workSalary, adjustments, netSalary } = computeSalaryBreakdown(draft);
    document.getElementById("summaryWorkSalary").textContent = formatPriceVND(workSalary);
    document.getElementById("summaryAdjustments").textContent = `${adjustments >= 0 ? "+" : "-"} ${formatPriceVND(Math.abs(adjustments))}`;
    document.getElementById("summaryNetSalary").textContent = formatPriceVND(netSalary);
}

function applyStaffDefaultsToPayrollForm(maNV) {
    const staff = getStaffInfo(maNV);
    if (!staff) return;
    document.getElementById("blLuongCoBan").value = staff.luongCoBan;
    document.getElementById("blPhuCap").value = staff.phuCap || 0;
    updatePayrollPreview();
}

function openPayrollModal(payroll = null, preselectedMaNV = "") {
    if (DS_NhanVien.length === 0) {
        alert("Vui lòng thêm nhân viên trước khi lập phiếu lương.");
        return;
    }

    const defaultMonth = getSelectedMonth();
    const targetMaNV = payroll ? payroll.maNV : (preselectedMaNV || DS_NhanVien[0].maNV);

    document.getElementById("payrollModalTitle").textContent = payroll
        ? `Cập nhật phiếu lương ${payroll.maBL}`
        : "Chấm công & Tính lương";
    document.getElementById("editingMaBL").value = payroll ? payroll.maBL : "";

    const codeInput = document.getElementById("blMaBL");
    codeInput.value = payroll ? payroll.maBL : generateNextCode("BL", DS_BangLuong, "maBL", 3);
    codeInput.readOnly = Boolean(payroll);

    document.getElementById("blThang").value = payroll ? payroll.thang : defaultMonth;
    populateStaffSelect(targetMaNV);

    if (payroll) {
        document.getElementById("blNgayCong").value = payroll.ngayCong;
        document.getElementById("blLuongCoBan").value = payroll.luongCoBan;
        document.getElementById("blPhuCap").value = payroll.phuCap;
        document.getElementById("blThuong").value = payroll.thuong;
        document.getElementById("blKhauTru").value = payroll.khauTru;
        document.getElementById("blTrangThai").value = payroll.trangThai;
    } else {
        document.getElementById("blNgayCong").value = 26;
        document.getElementById("blThuong").value = 0;
        document.getElementById("blKhauTru").value = 0;
        document.getElementById("blTrangThai").value = "Chờ chi trả";
        applyStaffDefaultsToPayrollForm(targetMaNV);
    }

    updatePayrollPreview();
    document.getElementById("payrollModal")?.classList.add("open");
}

function closePayrollModal() {
    document.getElementById("payrollModal")?.classList.remove("open");
}

window.openPayrollForStaff = function (maNV) {
    openPayrollModal(null, maNV);
};

window.editStaff = function (maNV) {
    const found = getStaffInfo(maNV);
    if (found) openStaffModal(found);
};

window.deleteStaff = function (maNV) {
    const hasPayrolls = DS_BangLuong.some(bl => bl.maNV === maNV);
    const msg = hasPayrolls
        ? `Nhân viên ${maNV} đang có phiếu lương liên kết. Xác nhận xóa nhân viên và các phiếu lương của họ?`
        : `Xóa nhân viên ${maNV}?`;
    if (!confirm(msg)) return;

    DS_NhanVien = DS_NhanVien.filter(nv => nv.maNV !== maNV);
    DS_BangLuong = DS_BangLuong.filter(bl => bl.maNV !== maNV);
    saveStorageData();
    renderTables();
};

window.markPayrollPaid = function (maBL) {
    const found = DS_BangLuong.find(bl => bl.maBL === maBL);
    if (!found) return;
    found.trangThai = "Đã chi trả";
    saveStorageData();
    renderTables();
};

window.editPayroll = function (maBL) {
    const found = DS_BangLuong.find(bl => bl.maBL === maBL);
    if (found) openPayrollModal(found);
};

window.deletePayroll = function (maBL) {
    if (!confirm(`Xóa phiếu lương ${maBL}?`)) return;
    DS_BangLuong = DS_BangLuong.filter(bl => bl.maBL !== maBL);
    saveStorageData();
    renderTables();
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_NhanVien.html";
    document.querySelectorAll(".sidebar-nav .nav-item[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("openSidebarBtn");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const searchInput = document.getElementById("dashboardSearch");
    const adminNameDisplay = document.getElementById("adminNameDisplay");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã NV, họ tên, SĐT, chức vụ, mã phiếu lương...";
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
    loadStorageData();

    const monthFilter = document.getElementById("payrollMonthFilter");
    if (monthFilter) {
        monthFilter.value = CURRENT_MONTH;
        monthFilter.addEventListener("change", renderTables);
    }

    renderTables();
    loadAdminHeader();

    document.getElementById("openAddStaffBtn")?.addEventListener("click", () => openStaffModal());
    document.getElementById("closeStaffModal")?.addEventListener("click", closeStaffModal);
    document.getElementById("cancelStaffModal")?.addEventListener("click", closeStaffModal);

    document.getElementById("openPayrollBtn")?.addEventListener("click", () => openPayrollModal());
    document.getElementById("closePayrollModal")?.addEventListener("click", closePayrollModal);
    document.getElementById("cancelPayrollModal")?.addEventListener("click", closePayrollModal);

    document.getElementById("staffModal")?.addEventListener("click", (e) => {
        if (e.target.id === "staffModal") closeStaffModal();
    });
    document.getElementById("payrollModal")?.addEventListener("click", (e) => {
        if (e.target.id === "payrollModal") closePayrollModal();
    });

    document.getElementById("nvSdt")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.getElementById("blMaNV")?.addEventListener("change", (e) => {
        applyStaffDefaultsToPayrollForm(e.target.value);
    });

    ["blNgayCong", "blLuongCoBan", "blPhuCap", "blThuong", "blKhauTru"].forEach(id => {
        document.getElementById(id)?.addEventListener("input", updatePayrollPreview);
    });

    document.querySelectorAll("#staffRoleFilter .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#staffRoleFilter .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentRoleFilter = btn.dataset.role || "all";
            renderTables();
        });
    });

    document.querySelectorAll("#payrollStatusFilter .filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#payrollStatusFilter .filter-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentPayrollStatus = btn.dataset.status || "all";
            renderTables();
        });
    });

    document.getElementById("staffForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const sdt = document.getElementById("nvSdt").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("nvSdt").focus();
            return;
        }

        const editingMaNV = document.getElementById("editingMaNV").value;
        const maNV = document.getElementById("nvMaNV").value.trim().toUpperCase();
        if (!editingMaNV && DS_NhanVien.some(nv => nv.maNV === maNV)) {
            alert(`Mã nhân viên ${maNV} đã tồn tại.`);
            return;
        }

        const payload = {
            maNV,
            hoTen: document.getElementById("nvHoTen").value.trim(),
            sdt,
            email: document.getElementById("nvEmail").value.trim(),
            chucVu: document.getElementById("nvChucVu").value,
            chuyenMon: document.getElementById("nvChuyenMon").value.trim(),
            ngayVaoLam: document.getElementById("nvNgayVaoLam").value,
            luongCoBan: Math.max(0, Number(document.getElementById("nvLuongCoBan").value) || 0),
            phuCap: Math.max(0, Number(document.getElementById("nvPhuCap").value) || 0),
            trangThai: document.getElementById("nvTrangThai").value
        };

        if (editingMaNV) {
            DS_NhanVien = DS_NhanVien.map(nv => (nv.maNV === editingMaNV ? payload : nv));
        } else {
            DS_NhanVien.unshift(payload);
        }

        saveStorageData();
        renderTables();
        closeStaffModal();
    });

    document.getElementById("payrollForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const editingMaBL = document.getElementById("editingMaBL").value;
        const maBL = document.getElementById("blMaBL").value.trim().toUpperCase();

        if (!editingMaBL && DS_BangLuong.some(bl => bl.maBL === maBL)) {
            alert(`Mã phiếu lương ${maBL} đã tồn tại.`);
            return;
        }

        const payload = {
            maBL,
            thang: document.getElementById("blThang").value,
            maNV: document.getElementById("blMaNV").value,
            ngayCong: Math.max(0, Number(document.getElementById("blNgayCong").value) || 0),
            luongCoBan: Math.max(0, Number(document.getElementById("blLuongCoBan").value) || 0),
            phuCap: Math.max(0, Number(document.getElementById("blPhuCap").value) || 0),
            thuong: Math.max(0, Number(document.getElementById("blThuong").value) || 0),
            khauTru: Math.max(0, Number(document.getElementById("blKhauTru").value) || 0),
            trangThai: document.getElementById("blTrangThai").value
        };

        if (editingMaBL) {
            DS_BangLuong = DS_BangLuong.map(bl => (bl.maBL === editingMaBL ? payload : bl));
        } else {
            DS_BangLuong.unshift(payload);
        }

        const monthFilterEl = document.getElementById("payrollMonthFilter");
        if (monthFilterEl && payload.thang) {
            monthFilterEl.value = payload.thang;
        }

        saveStorageData();
        renderTables();
        closePayrollModal();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("adminSidebar");
        const openBtn = document.getElementById("openSidebarBtn");
        if (sidebar?.classList.contains("open") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("open");
        }
    });
});
