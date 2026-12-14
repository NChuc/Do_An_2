// =========================================
// CONSTANTS & STATE
// =========================================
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

function tinh_chi_tiet_luong(record) {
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

function luu_du_lieu_bo_nho() {
    localStorage.setItem(STORAGE_STAFF_KEY, JSON.stringify(DS_NhanVien));
    localStorage.setItem(STORAGE_PAYROLL_KEY, JSON.stringify(DS_BangLuong));
}

function tai_du_lieu_bo_nho() {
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

    luu_du_lieu_bo_nho();
}

function tao_ma_tiep_theo(prefix, list, keyField, padLength = 2) {
    let maxNum = 0;
    list.forEach(item => {
        const num = parseInt(String(item[keyField] || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `${prefix}${String(maxNum + 1).padStart(padLength, "0")}`;
}

function lay_nhan_trang_thai_nhan_vien(status) {
    if (status === "Đang làm việc") return `<span class="nhan_trang_thai trang_thai_hoan_tat">${thoat_ky_tu_html(status)}</span>`;
    if (status === "Tạm nghỉ") return `<span class="nhan_trang_thai trang_thai_cho">${thoat_ky_tu_html(status)}</span>`;
    return `<span class="nhan_trang_thai trang_thai_ngung">${thoat_ky_tu_html(status)}</span>`;
}

function lay_thong_tin_nhan_vien(maNV) {
    return DS_NhanVien.find(nv => nv.maNV === maNV) || null;
}

function lay_thang_da_chon() {
    return document.getElementById("loc_thang_bang_luong")?.value || CURRENT_MONTH;
}

// =========================================
// RENDER, MODALS & ACTIONS
// =========================================
function cap_nhat_chi_so() {
    const selectedMonth = lay_thang_da_chon();
    const activeCount = DS_NhanVien.filter(nv => nv.trangThai === "Đang làm việc").length;
    const techCount = DS_NhanVien.filter(
        nv => nv.chucVu === "Kỹ thuật viên" && nv.trangThai !== "Nghỉ việc"
    ).length;

    const monthPayrolls = DS_BangLuong.filter(bl => !selectedMonth || bl.thang === selectedMonth);
    const totalMonthPayroll = monthPayrolls.reduce(
        (sum, bl) => sum + tinh_chi_tiet_luong(bl).netSalary,
        0
    );

    document.getElementById("chi_so_tong_nhan_su").textContent = String(DS_NhanVien.length);
    document.getElementById("chi_so_nhan_su_lam_viec").textContent = String(activeCount);
    document.getElementById("chi_so_ky_thuat_vien").textContent = String(techCount);
    document.getElementById("chi_so_tong_quy_luong").textContent = dinh_dang_tien_vnd(totalMonthPayroll);

    const monthNote = document.getElementById("ghi_chu_thang_luong");
    if (monthNote && selectedMonth) {
        const [y, m] = selectedMonth.split("-");
        monthNote.textContent = `Tổng thực lĩnh tháng ${m}/${y}`;
    }
}

function hien_thi_cac_bang() {
    const keyword = (document.getElementById("o_tim_kiem_tong_quan")?.value || "").trim().toLowerCase();
    hien_thi_bang_nhan_vien(keyword);
    hien_thi_bang_luong(keyword);
    cap_nhat_chi_so();
}

function hien_thi_bang_nhan_vien(keyword) {
    const tbody = document.getElementById("than_bang_nhan_vien");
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
                <td><strong>${thoat_ky_tu_html(nv.maNV)}</strong></td>
                <td>
                    <div class="o_xep_chong">
                        <strong>${thoat_ky_tu_html(nv.hoTen)}</strong>
                        <span class="thong_tin_phu">${thoat_ky_tu_html(nv.sdt)}${nv.email ? ` • ${thoat_ky_tu_html(nv.email)}` : ""}</span>
                    </div>
                </td>
                <td>
                    <div class="o_xep_chong">
                        <strong>${thoat_ky_tu_html(nv.chucVu)}</strong>
                        <span class="thong_tin_phu">${thoat_ky_tu_html(nv.chuyenMon || "-")}</span>
                    </div>
                </td>
                <td>${thoat_ky_tu_html(dinh_dang_ngay_vn(nv.ngayVaoLam))}</td>
                <td>
                    <div class="o_xep_chong">
                        <span class="chu_so_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(nv.luongCoBan))}</span>
                        <span class="thong_tin_phu">Phụ cấp: ${thoat_ky_tu_html(dinh_dang_tien_vnd(nv.phuCap))}</span>
                    </div>
                </td>
                <td>${lay_nhan_trang_thai_nhan_vien(nv.trangThai)}</td>
                <td>
                    <div class="hanh_dong_hang">
                        <button type="button" class="nut_bieu_tuong_tron xac_nhan" title="Lập phiếu lương tháng này" onclick="mo_bang_luong_cho_nhan_vien('${thoat_ky_tu_html(nv.maNV)}')">
                            <i class="fas fa-calculator"></i>
                        </button>
                        <button type="button" class="nut_bieu_tuong_tron" title="Sửa nhân viên" onclick="sua_nhan_vien('${thoat_ky_tu_html(nv.maNV)}')">
                            <i class="fas fa-pen"></i>
                        </button>
                        <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa nhân viên" onclick="xoa_nhan_vien('${thoat_ky_tu_html(nv.maNV)}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `)
        .join("");
}

function hien_thi_bang_luong(keyword) {
    const tbody = document.getElementById("than_bang_luong");
    if (!tbody) return;

    const selectedMonth = lay_thang_da_chon();

    const filtered = DS_BangLuong.filter(bl => {
        const staff = lay_thong_tin_nhan_vien(bl.maNV);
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
            const staff = lay_thong_tin_nhan_vien(bl.maNV);
            const { netSalary } = tinh_chi_tiet_luong(bl);
            const isPaid = bl.trangThai === "Đã chi trả";
            const statusClass = isPaid ? "trang_thai_hoan_tat" : "trang_thai_cho";
            const payBtn = !isPaid
                ? `<button type="button" class="nut_bieu_tuong_tron xac_nhan" title="Xác nhận đã chi trả" onclick="danh_dau_da_tra_luong('${thoat_ky_tu_html(bl.maBL)}')">
                        <i class="fas fa-check"></i>
                   </button>`
                : "";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(bl.maBL)}</strong></td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(staff ? staff.hoTen : bl.maNV)}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(bl.maNV)}${staff ? ` • ${thoat_ky_tu_html(staff.chucVu)}` : ""}</span>
                        </div>
                    </td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(bl.ngayCong)} / ${STANDARD_WORK_DAYS} ngày</strong>
                            <span class="thong_tin_phu">LCB: ${thoat_ky_tu_html(dinh_dang_tien_vnd(bl.luongCoBan))}</span>
                        </div>
                    </td>
                    <td>
                        <div class="o_xep_chong">
                            <span>PC: ${thoat_ky_tu_html(dinh_dang_tien_vnd(bl.phuCap))}</span>
                            <span class="thong_tin_phu">Thưởng: ${thoat_ky_tu_html(dinh_dang_tien_vnd(bl.thuong))}</span>
                        </div>
                    </td>
                    <td>${thoat_ky_tu_html(dinh_dang_tien_vnd(bl.khauTru))}</td>
                    <td><span class="chu_so_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(netSalary))}</span></td>
                    <td><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(bl.trangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            ${payBtn}
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa phiếu lương" onclick="sua_bang_luong('${thoat_ky_tu_html(bl.maBL)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa phiếu lương" onclick="xoa_bang_luong('${thoat_ky_tu_html(bl.maBL)}')">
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
function mo_hop_thoai_nhan_vien(staff = null) {
    const todayIso = new Date().toISOString().split("T")[0];
    document.getElementById("tieu_de_hop_thoai_nhan_vien").textContent = staff
        ? `Cập nhật nhân viên ${staff.maNV}`
        : "Thêm nhân viên mới";
    document.getElementById("dang_sua_ma_nv").value = staff ? staff.maNV : "";

    const codeInput = document.getElementById("nv_ma_nv");
    codeInput.value = staff ? staff.maNV : tao_ma_tiep_theo("NV", DS_NhanVien, "maNV", 2);
    codeInput.readOnly = Boolean(staff);

    document.getElementById("nv_trang_thai").value = staff ? staff.trangThai : "Đang làm việc";
    document.getElementById("nv_ho_ten").value = staff ? staff.hoTen : "";
    document.getElementById("nv_so_dien_thoai").value = staff ? staff.sdt : "";
    document.getElementById("nv_chuc_vu").value = staff ? staff.chucVu : "Kỹ thuật viên";
    document.getElementById("nv_chuyen_mon").value = staff ? staff.chuyenMon || "" : "";
    document.getElementById("nv_email").value = staff ? staff.email || "" : "";
    document.getElementById("nv_ngay_vao_lam").value = staff ? staff.ngayVaoLam : todayIso;
    document.getElementById("nv_luong_co_ban").value = staff ? staff.luongCoBan : 10000000;
    document.getElementById("nv_phu_cap").value = staff ? staff.phuCap : 800000;

    document.getElementById("hop_thoai_nhan_vien")?.classList.add("dang_mo");
}

function dong_hop_thoai_nhan_vien() {
    document.getElementById("hop_thoai_nhan_vien")?.classList.remove("dang_mo");
}

function do_danh_sach_nhan_vien(selectedMaNV = "") {
    const select = document.getElementById("bl_ma_nv");
    if (!select) return;

    select.innerHTML = DS_NhanVien
        .map(nv => `<option value="${thoat_ky_tu_html(nv.maNV)}">${thoat_ky_tu_html(nv.maNV)} - ${thoat_ky_tu_html(nv.hoTen)} (${thoat_ky_tu_html(nv.chucVu)})</option>`)
        .join("");

    if (selectedMaNV) select.value = selectedMaNV;
}

function cap_nhat_xem_truoc_luong() {
    const draft = {
        ngayCong: document.getElementById("bl_ngay_cong")?.value,
        luongCoBan: document.getElementById("bl_luong_co_ban")?.value,
        phuCap: document.getElementById("bl_phu_cap")?.value,
        thuong: document.getElementById("bl_thuong")?.value,
        khauTru: document.getElementById("bl_khau_tru")?.value
    };
    const { workSalary, adjustments, netSalary } = tinh_chi_tiet_luong(draft);
    document.getElementById("luong_theo_ngay_cong").textContent = dinh_dang_tien_vnd(workSalary);
    document.getElementById("phu_cap_thuong_khau_tru").textContent = `${adjustments >= 0 ? "+" : "-"} ${dinh_dang_tien_vnd(Math.abs(adjustments))}`;
    document.getElementById("thuc_linh_bang_luong").textContent = dinh_dang_tien_vnd(netSalary);
}

function dien_mac_dinh_nhan_vien_vao_luong(maNV) {
    const staff = lay_thong_tin_nhan_vien(maNV);
    if (!staff) return;
    document.getElementById("bl_luong_co_ban").value = staff.luongCoBan;
    document.getElementById("bl_phu_cap").value = staff.phuCap || 0;
    cap_nhat_xem_truoc_luong();
}

function mo_hop_thoai_bang_luong(payroll = null, preselectedMaNV = "") {
    if (DS_NhanVien.length === 0) {
        alert("Vui lòng thêm nhân viên trước khi lập phiếu lương.");
        return;
    }

    const defaultMonth = lay_thang_da_chon();
    const targetMaNV = payroll ? payroll.maNV : (preselectedMaNV || DS_NhanVien[0].maNV);

    document.getElementById("tieu_de_hop_thoai_bang_luong").textContent = payroll
        ? `Cập nhật phiếu lương ${payroll.maBL}`
        : "Chấm công & Tính lương";
    document.getElementById("dang_sua_ma_bl").value = payroll ? payroll.maBL : "";

    const codeInput = document.getElementById("bl_ma_bl");
    codeInput.value = payroll ? payroll.maBL : tao_ma_tiep_theo("BL", DS_BangLuong, "maBL", 3);
    codeInput.readOnly = Boolean(payroll);

    document.getElementById("bl_thang").value = payroll ? payroll.thang : defaultMonth;
    do_danh_sach_nhan_vien(targetMaNV);

    if (payroll) {
        document.getElementById("bl_ngay_cong").value = payroll.ngayCong;
        document.getElementById("bl_luong_co_ban").value = payroll.luongCoBan;
        document.getElementById("bl_phu_cap").value = payroll.phuCap;
        document.getElementById("bl_thuong").value = payroll.thuong;
        document.getElementById("bl_khau_tru").value = payroll.khauTru;
        document.getElementById("bl_trang_thai").value = payroll.trangThai;
    } else {
        document.getElementById("bl_ngay_cong").value = 26;
        document.getElementById("bl_thuong").value = 0;
        document.getElementById("bl_khau_tru").value = 0;
        document.getElementById("bl_trang_thai").value = "Chờ chi trả";
        dien_mac_dinh_nhan_vien_vao_luong(targetMaNV);
    }

    cap_nhat_xem_truoc_luong();
    document.getElementById("hop_thoai_bang_luong")?.classList.add("dang_mo");
}

function dong_hop_thoai_bang_luong() {
    document.getElementById("hop_thoai_bang_luong")?.classList.remove("dang_mo");
}

window.mo_bang_luong_cho_nhan_vien = function (maNV) {
    mo_hop_thoai_bang_luong(null, maNV);
};

window.sua_nhan_vien = function (maNV) {
    const found = lay_thong_tin_nhan_vien(maNV);
    if (found) mo_hop_thoai_nhan_vien(found);
};

window.xoa_nhan_vien = function (maNV) {
    const hasPayrolls = DS_BangLuong.some(bl => bl.maNV === maNV);
    const msg = hasPayrolls
        ? `Nhân viên ${maNV} đang có phiếu lương liên kết. Xác nhận xóa nhân viên và các phiếu lương của họ?`
        : `Xóa nhân viên ${maNV}?`;
    if (!confirm(msg)) return;

    DS_NhanVien = DS_NhanVien.filter(nv => nv.maNV !== maNV);
    DS_BangLuong = DS_BangLuong.filter(bl => bl.maNV !== maNV);
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
};

window.danh_dau_da_tra_luong = function (maBL) {
    const found = DS_BangLuong.find(bl => bl.maBL === maBL);
    if (!found) return;
    found.trangThai = "Đã chi trả";
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
};

window.sua_bang_luong = function (maBL) {
    const found = DS_BangLuong.find(bl => bl.maBL === maBL);
    if (found) mo_hop_thoai_bang_luong(found);
};

window.xoa_bang_luong = function (maBL) {
    if (!confirm(`Xóa phiếu lương ${maBL}?`)) return;
    DS_BangLuong = DS_BangLuong.filter(bl => bl.maBL !== maBL);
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_NhanVien.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(link => {
        link.classList.toggle("dang_chon", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("nut_mo_thanh_ben");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const searchInput = document.getElementById("o_tim_kiem_tong_quan");
    const adminNameDisplay = document.getElementById("ten_hien_thi_qt");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã NV, họ tên, SĐT, chức vụ, mã phiếu lương...";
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

    const monthFilter = document.getElementById("loc_thang_bang_luong");
    if (monthFilter) {
        monthFilter.value = CURRENT_MONTH;
        monthFilter.addEventListener("change", hien_thi_cac_bang);
    }

    hien_thi_cac_bang();
    tai_dau_trang_qt();

    document.getElementById("nut_mo_them_nhan_vien")?.addEventListener("click", () => mo_hop_thoai_nhan_vien());
    document.getElementById("nut_dong_hop_thoai_nhan_vien")?.addEventListener("click", dong_hop_thoai_nhan_vien);
    document.getElementById("nut_huy_hop_thoai_nhan_vien")?.addEventListener("click", dong_hop_thoai_nhan_vien);

    document.getElementById("nut_mo_tao_bang_luong")?.addEventListener("click", () => mo_hop_thoai_bang_luong());
    document.getElementById("nut_dong_hop_thoai_bang_luong")?.addEventListener("click", dong_hop_thoai_bang_luong);
    document.getElementById("nut_huy_hop_thoai_bang_luong")?.addEventListener("click", dong_hop_thoai_bang_luong);

    document.getElementById("hop_thoai_nhan_vien")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_nhan_vien") dong_hop_thoai_nhan_vien();
    });
    document.getElementById("hop_thoai_bang_luong")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_bang_luong") dong_hop_thoai_bang_luong();
    });

    document.getElementById("nv_so_dien_thoai")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.getElementById("bl_ma_nv")?.addEventListener("change", (e) => {
        dien_mac_dinh_nhan_vien_vao_luong(e.target.value);
    });

    ["blNgayCong", "blLuongCoBan", "blPhuCap", "blThuong", "blKhauTru"].forEach(id => {
        document.getElementById(id)?.addEventListener("input", cap_nhat_xem_truoc_luong);
    });

    document.querySelectorAll("#loc_chuc_vu_nhan_vien .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#loc_chuc_vu_nhan_vien .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentRoleFilter = btn.dataset.role || "all";
            hien_thi_cac_bang();
        });
    });

    document.querySelectorAll("#loc_trang_thai_bang_luong .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#loc_trang_thai_bang_luong .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentPayrollStatus = btn.dataset.status || "all";
            hien_thi_cac_bang();
        });
    });

    document.getElementById("bieu_mau_nhan_vien")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const sdt = document.getElementById("nv_so_dien_thoai").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("nv_so_dien_thoai").focus();
            return;
        }

        const editingMaNV = document.getElementById("dang_sua_ma_nv").value;
        const maNV = document.getElementById("nv_ma_nv").value.trim().toUpperCase();
        if (!editingMaNV && DS_NhanVien.some(nv => nv.maNV === maNV)) {
            alert(`Mã nhân viên ${maNV} đã tồn tại.`);
            return;
        }

        const payload = {
            maNV,
            hoTen: document.getElementById("nv_ho_ten").value.trim(),
            sdt,
            email: document.getElementById("nv_email").value.trim(),
            chucVu: document.getElementById("nv_chuc_vu").value,
            chuyenMon: document.getElementById("nv_chuyen_mon").value.trim(),
            ngayVaoLam: document.getElementById("nv_ngay_vao_lam").value,
            luongCoBan: Math.max(0, Number(document.getElementById("nv_luong_co_ban").value) || 0),
            phuCap: Math.max(0, Number(document.getElementById("nv_phu_cap").value) || 0),
            trangThai: document.getElementById("nv_trang_thai").value
        };

        if (editingMaNV) {
            DS_NhanVien = DS_NhanVien.map(nv => (nv.maNV === editingMaNV ? payload : nv));
        } else {
            DS_NhanVien.unshift(payload);
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_nhan_vien();
    });

    document.getElementById("bieu_mau_bang_luong")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const editingMaBL = document.getElementById("dang_sua_ma_bl").value;
        const maBL = document.getElementById("bl_ma_bl").value.trim().toUpperCase();

        if (!editingMaBL && DS_BangLuong.some(bl => bl.maBL === maBL)) {
            alert(`Mã phiếu lương ${maBL} đã tồn tại.`);
            return;
        }

        const payload = {
            maBL,
            thang: document.getElementById("bl_thang").value,
            maNV: document.getElementById("bl_ma_nv").value,
            ngayCong: Math.max(0, Number(document.getElementById("bl_ngay_cong").value) || 0),
            luongCoBan: Math.max(0, Number(document.getElementById("bl_luong_co_ban").value) || 0),
            phuCap: Math.max(0, Number(document.getElementById("bl_phu_cap").value) || 0),
            thuong: Math.max(0, Number(document.getElementById("bl_thuong").value) || 0),
            khauTru: Math.max(0, Number(document.getElementById("bl_khau_tru").value) || 0),
            trangThai: document.getElementById("bl_trang_thai").value
        };

        if (editingMaBL) {
            DS_BangLuong = DS_BangLuong.map(bl => (bl.maBL === editingMaBL ? payload : bl));
        } else {
            DS_BangLuong.unshift(payload);
        }

        const monthFilterEl = document.getElementById("loc_thang_bang_luong");
        if (monthFilterEl && payload.thang) {
            monthFilterEl.value = payload.thang;
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_bang_luong();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("thanh_ben_qt");
        const openBtn = document.getElementById("nut_mo_thanh_ben");
        if (sidebar?.classList.contains("dang_mo") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("dang_mo");
        }
    });
});
