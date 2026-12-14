// =========================================
// CONSTANTS & STATE
// =========================================
const STORAGE_PURCHASE_KEY = "autogara_hoadonnhap";
const STORAGE_SUPPLIES_KEY = "autogara_vattu";

const DS_VatTu_MacDinh = [
    { maVT: "VT01", tenVT: "Cuộn phim cách nhiệt 3M Crystalline", donViTinh: "Cuộn", donGiaNhap: 18500000 },
    { maVT: "VT02", tenVT: "Dung dịch rửa xe Sonax", donViTinh: "Can", donGiaNhap: 420000 },
    { maVT: "VT03", tenVT: "Dung dịch phủ Ceramic Pro 9H", donViTinh: "Bộ", donGiaNhap: 2400000 },
    { maVT: "VT04", tenVT: "Màn hình Android Zestech Z800+", donViTinh: "Bộ", donGiaNhap: 8200000 },
    { maVT: "VT05", tenVT: "Sơn phủ gầm cao su non Wurth", donViTinh: "Chai", donGiaNhap: 320000 },
    { maVT: "VT06", tenVT: "Cặp bi LED X-Light V30", donViTinh: "Cặp", donGiaNhap: 3900000 },
    { maVT: "VT07", tenVT: "Camera hành trình Vietmap M1", donViTinh: "Bộ", donGiaNhap: 2800000 },
    { maVT: "VT08", tenVT: "Cuộn màng bảo vệ sơn PPF TPU", donViTinh: "Cuộn", donGiaNhap: 16500000 },
    { maVT: "VT09", tenVT: "Bộ ngàm khóa cửa hít tự động", donViTinh: "Bộ", donGiaNhap: 8900000 },
    { maVT: "VT10", tenVT: "Bộ thảm da lót sàn 6D", donViTinh: "Bộ", donGiaNhap: 850000 }
];

const DS_HoaDonNhap_MacDinh = [
    {
        maHDN: "HDN004",
        nhaCungCap: "Zestech & Vietmap Distribution",
        sdtNCC: "0903224466",
        ngayNhap: "2026-12-03",
        nguoiLap: "admin",
        phuongThuc: "Chuyển khoản",
        trangThai: "Chờ duyệt",
        chiTiet: [
            { maVT: "VT04", tenVT: "Màn hình Android Zestech Z800+", donViTinh: "Bộ", soLuong: 3, donGiaNhap: 8200000 },
            { maVT: "VT07", tenVT: "Camera hành trình Vietmap M1", donViTinh: "Bộ", soLuong: 5, donGiaNhap: 2800000 }
        ],
        ghiChu: "Đơn nhập bổ sung thiết bị điện tử đầu tháng 12."
    },
    {
        maHDN: "HDN003",
        nhaCungCap: "3M Việt Nam Auto",
        sdtNCC: "0918776655",
        ngayNhap: "2026-12-01",
        nguoiLap: "admin",
        phuongThuc: "Chuyển khoản",
        trangThai: "Đã nhập kho",
        chiTiet: [
            { maVT: "VT01", tenVT: "Cuộn phim cách nhiệt 3M Crystalline", donViTinh: "Cuộn", soLuong: 2, donGiaNhap: 18500000 }
        ],
        ghiChu: "Đã kiểm tra tem chống hàng giả và nhập kho chính."
    },
    {
        maHDN: "HDN002",
        nhaCungCap: "Wurth Auto Care",
        sdtNCC: "0945113355",
        ngayNhap: "2026-11-26",
        nguoiLap: "admin",
        phuongThuc: "Công nợ NCC",
        trangThai: "Đã nhập kho",
        chiTiet: [
            { maVT: "VT05", tenVT: "Sơn phủ gầm cao su non Wurth", donViTinh: "Chai", soLuong: 30, donGiaNhap: 320000 },
            { maVT: "VT03", tenVT: "Dung dịch phủ Ceramic Pro 9H", donViTinh: "Bộ", soLuong: 6, donGiaNhap: 2400000 }
        ],
        ghiChu: "Thanh toán công nợ kỳ 30 ngày."
    },
    {
        maHDN: "HDN001",
        nhaCungCap: "Sonax Chính Hãng",
        sdtNCC: "0972889900",
        ngayNhap: "2026-11-18",
        nguoiLap: "admin",
        phuongThuc: "Tiền mặt",
        trangThai: "Đã nhập kho",
        chiTiet: [
            { maVT: "VT02", tenVT: "Dung dịch rửa xe Sonax", donViTinh: "Can", soLuong: 20, donGiaNhap: 420000 }
        ],
        ghiChu: "Đã nhập kho khu hóa chất chăm sóc xe."
    }
];

const STATUS_CLASS_MAP = {
    "Đã nhập kho": "trang_thai_hoan_tat",
    "Chờ duyệt": "trang_thai_cho",
    "Đã hủy": "trang_thai_da_huy"
};

let DS_HoaDonNhap = [];
let DS_VatTu = [...DS_VatTu_MacDinh];
let DS_ChiTietTam = [];
let currentStatus = "all";
let currentDetailMaHDN = "";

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

function tinh_tong_phieu_nhap(purchase) {
    const items = Array.isArray(purchase.chiTiet) ? purchase.chiTiet : [];
    return items.reduce(
        (sum, item) => sum + (Number(item.soLuong) || 0) * (Number(item.donGiaNhap) || 0),
        0
    );
}

function luu_kho_hoa_don_nhap() {
    localStorage.setItem(STORAGE_PURCHASE_KEY, JSON.stringify(DS_HoaDonNhap));
}

function khoi_tao_du_lieu_hoa_don_nhap() {
    const saved = localStorage.getItem(STORAGE_PURCHASE_KEY);
    if (saved === null) {
        DS_HoaDonNhap = [...DS_HoaDonNhap_MacDinh];
        luu_kho_hoa_don_nhap();
        return;
    }

    try {
        const parsed = JSON.parse(saved);
        DS_HoaDonNhap = Array.isArray(parsed) ? parsed : [...DS_HoaDonNhap_MacDinh];
    } catch {
        DS_HoaDonNhap = [...DS_HoaDonNhap_MacDinh];
        luu_kho_hoa_don_nhap();
    }
}

function tai_danh_muc_vat_tu() {
    const saved = localStorage.getItem(STORAGE_SUPPLIES_KEY);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                DS_VatTu = parsed.map(item => ({
                    maVT: item.maVT || "",
                    tenVT: item.tenVT || "",
                    donViTinh: item.donViTinh || "Cái",
                    donGiaNhap: Number(item.donGiaNhap) || 0
                })).filter(item => item.tenVT);
            }
        } catch {
            DS_VatTu = [...DS_VatTu_MacDinh];
        }
    }
    do_danh_sach_chon_vat_tu();
}

function do_danh_sach_chon_vat_tu() {
    const select = document.getElementById("chon_vat_tu_nhap");
    if (!select) return;

    select.innerHTML = DS_VatTu
        .map((s, idx) => `<option value="${idx}">${thoat_ky_tu_html(s.tenVT)} (${thoat_ky_tu_html(s.donViTinh)} - ${thoat_ky_tu_html(dinh_dang_tien_vnd(s.donGiaNhap))})</option>`)
        .join("");
}

function tao_ma_hoa_don_nhap_moi() {
    let maxNum = 0;
    DS_HoaDonNhap.forEach(item => {
        const num = parseInt(String(item.maHDN || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    });
    return `HDN${String(maxNum + 1).padStart(3, "0")}`;
}

// =========================================
// RENDER, MODALS & ACTIONS
// =========================================
function cap_nhat_chi_so_hoa_don_nhap() {
    const total = DS_HoaDonNhap.length;
    const completed = DS_HoaDonNhap.filter(p => p.trangThai === "Đã nhập kho");
    const pendingCount = DS_HoaDonNhap.filter(p => p.trangThai === "Chờ duyệt").length;
    const totalCost = completed.reduce((sum, p) => sum + tinh_tong_phieu_nhap(p), 0);

    document.getElementById("chi_so_tong_phieu_nhap").textContent = String(total);
    document.getElementById("chi_so_phieu_nhap_da_nhap").textContent = String(completed.length);
    document.getElementById("chi_so_phieu_nhap_cho_duyet").textContent = String(pendingCount);
    document.getElementById("chi_so_tong_chi_nhap_hang").textContent = dinh_dang_tien_vnd(totalCost);
}

function hien_thi_bang_hoa_don_nhap() {
    const tbody = document.getElementById("than_bang_hoa_don_nhap");
    if (!tbody) return;

    const keyword = (document.getElementById("o_tim_kiem_tong_quan")?.value || "").trim().toLowerCase();

    const filtered = DS_HoaDonNhap.filter(p => {
        const matchStatus = currentStatus === "all" || p.trangThai === currentStatus;
        const supplyNames = (p.chiTiet || []).map(c => c.tenVT).join(" ").toLowerCase();
        const matchKeyword =
            !keyword ||
            (p.maHDN || "").toLowerCase().includes(keyword) ||
            (p.nhaCungCap || "").toLowerCase().includes(keyword) ||
            (p.sdtNCC || "").toLowerCase().includes(keyword) ||
            (p.nguoiLap || "").toLowerCase().includes(keyword) ||
            supplyNames.includes(keyword);

        return matchStatus && matchKeyword;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy hóa đơn nhập phù hợp.
                </td>
            </tr>
        `;
        cap_nhat_chi_so_hoa_don_nhap();
        return;
    }

    tbody.innerHTML = filtered
        .map(p => {
            const totalCost = tinh_tong_phieu_nhap(p);
            const items = Array.isArray(p.chiTiet) ? p.chiTiet : [];
            const firstItem = items[0]?.tenVT || "Chưa có vật tư";
            const totalQty = items.reduce((sum, it) => sum + (Number(it.soLuong) || 0), 0);
            const extraText = items.length > 1 ? `+ ${items.length - 1} mặt hàng khác • ` : "";
            const statusClass = STATUS_CLASS_MAP[p.trangThai] || "trang_thai_cho";
            const approveBtn = p.trangThai === "Chờ duyệt"
                ? `<button type="button" class="nut_bieu_tuong_tron xac_nhan" title="Duyệt nhập kho" onclick="duyet_hoa_don_nhap('${thoat_ky_tu_html(p.maHDN)}')">
                        <i class="fas fa-check"></i>
                   </button>`
                : "";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(p.maHDN)}</strong></td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(p.nhaCungCap)}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(p.sdtNCC || "Chưa có SĐT")}</span>
                        </div>
                    </td>
                    <td>
                        <div class="o_xep_chong">
                            <span>${thoat_ky_tu_html(firstItem)}</span>
                            <span class="thong_tin_phu">${extraText}Tổng SL: ${totalQty}</span>
                        </div>
                    </td>
                    <td>
                        <div class="o_xep_chong">
                            <span>${thoat_ky_tu_html(dinh_dang_ngay_vn(p.ngayNhap))}</span>
                            <span class="thong_tin_phu">Người lập: ${thoat_ky_tu_html(p.nguoiLap || "admin")} • ${thoat_ky_tu_html(p.phuongThuc)}</span>
                        </div>
                    </td>
                    <td><span class="chu_so_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(totalCost))}</span></td>
                    <td><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(p.trangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem & in phiếu nhập" onclick="xem_chi_tiet_hoa_don_nhap('${thoat_ky_tu_html(p.maHDN)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${approveBtn}
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa phiếu nhập" onclick="sua_hoa_don_nhap('${thoat_ky_tu_html(p.maHDN)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa phiếu nhập" onclick="xoa_hoa_don_nhap('${thoat_ky_tu_html(p.maHDN)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_chi_so_hoa_don_nhap();
}

/* =========================================
   QUẢN LÝ DÒNG VẬT TƯ TRONG MODAL
========================================= */
function hien_thi_dong_tam() {
    const tbody = document.getElementById("than_bang_dong_nhap");
    if (!tbody) return;

    if (DS_ChiTietTam.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;color:#666;padding:16px;">
                    Chưa có vật tư nào. Hãy chọn vật tư ở phía trên và bấm "Thêm vật tư".
                </td>
            </tr>
        `;
        cap_nhat_tong_ket_hop_thoai();
        return;
    }

    tbody.innerHTML = DS_ChiTietTam
        .map((item, idx) => {
            const lineTotal = (Number(item.soLuong) || 0) * (Number(item.donGiaNhap) || 0);
            return `
                <tr>
                    <td>
                        <input type="text" class="o_nhap_dong" value="${thoat_ky_tu_html(item.tenVT)}" onchange="cap_nhat_truong_dong_tam(${idx}, 'tenVT', this.value)">
                    </td>
                    <td>
                        <input type="text" class="o_nhap_dong" value="${thoat_ky_tu_html(item.donViTinh)}" onchange="cap_nhat_truong_dong_tam(${idx}, 'donViTinh', this.value)">
                    </td>
                    <td>
                        <input type="number" class="o_nhap_dong" min="1" value="${Number(item.soLuong) || 1}" onchange="cap_nhat_truong_dong_tam(${idx}, 'soLuong', this.value)">
                    </td>
                    <td>
                        <input type="number" class="o_nhap_dong" min="0" step="10000" value="${Number(item.donGiaNhap) || 0}" onchange="cap_nhat_truong_dong_tam(${idx}, 'donGiaNhap', this.value)">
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

function cap_nhat_tong_ket_hop_thoai() {
    const totalQty = DS_ChiTietTam.reduce((sum, it) => sum + (Number(it.soLuong) || 0), 0);
    const totalCost = tinh_tong_phieu_nhap({ chiTiet: DS_ChiTietTam });

    document.getElementById("tong_so_mat_hang").textContent = `${DS_ChiTietTam.length} loại (${totalQty} đơn vị)`;
    document.getElementById("tong_tien_phieu_nhap").textContent = dinh_dang_tien_vnd(totalCost);
}

window.cap_nhat_truong_dong_tam = function (index, field, value) {
    if (!DS_ChiTietTam[index]) return;
    if (field === "soLuong") {
        DS_ChiTietTam[index].soLuong = Math.max(1, parseInt(value, 10) || 1);
    } else if (field === "donGiaNhap") {
        DS_ChiTietTam[index].donGiaNhap = Math.max(0, Number(value) || 0);
    } else {
        DS_ChiTietTam[index][field] = String(value || "").trim();
    }
    hien_thi_dong_tam();
};

window.xoa_dong_tam = function (index) {
    DS_ChiTietTam.splice(index, 1);
    hien_thi_dong_tam();
};

function mo_hop_thoai_hoa_don_nhap(purchase = null) {
    const todayIso = new Date().toISOString().split("T")[0];
    const currentAdmin = localStorage.getItem("adminUsername") || "admin";

    document.getElementById("tieu_de_hop_thoai_nhap").textContent = purchase
        ? `Cập nhật phiếu nhập ${purchase.maHDN}`
        : "Tạo phiếu nhập mới";
    document.getElementById("dang_sua_ma_hdn").value = purchase ? purchase.maHDN : "";

    const codeInput = document.getElementById("hdn_ma_hdn");
    codeInput.value = purchase ? purchase.maHDN : tao_ma_hoa_don_nhap_moi();
    codeInput.readOnly = Boolean(purchase);

    document.getElementById("hdn_ngay_nhap").value = purchase ? purchase.ngayNhap : todayIso;
    document.getElementById("hdn_nha_cung_cap").value = purchase ? purchase.nhaCungCap : "";
    document.getElementById("hdn_sdt_ncc").value = purchase ? purchase.sdtNCC || "" : "";
    document.getElementById("hdn_nguoi_lap").value = purchase ? purchase.nguoiLap || currentAdmin : currentAdmin;
    document.getElementById("hdn_phuong_thuc").value = purchase ? purchase.phuongThuc : "Chuyển khoản";
    document.getElementById("hdn_trang_thai").value = purchase ? purchase.trangThai : "Chờ duyệt";
    document.getElementById("hdn_ghi_chu").value = purchase ? purchase.ghiChu || "" : "";

    DS_ChiTietTam = purchase && Array.isArray(purchase.chiTiet)
        ? purchase.chiTiet.map(item => ({ ...item }))
        : (DS_VatTu[0]
            ? [{ ...DS_VatTu[0], soLuong: 1 }]
            : []);

    hien_thi_dong_tam();
    document.getElementById("hop_thoai_hoa_don_nhap")?.classList.add("dang_mo");
}

function dong_hop_thoai_hoa_don_nhap() {
    document.getElementById("hop_thoai_hoa_don_nhap")?.classList.remove("dang_mo");
}

function dong_hop_thoai_chi_tiet_nhap() {
    document.getElementById("hop_thoai_chi_tiet_nhap")?.classList.remove("dang_mo");
}

window.xem_chi_tiet_hoa_don_nhap = function (maHDN) {
    const p = DS_HoaDonNhap.find(item => item.maHDN === maHDN);
    if (!p) return;

    currentDetailMaHDN = p.maHDN;
    const totalCost = tinh_tong_phieu_nhap(p);
    const statusClass = STATUS_CLASS_MAP[p.trangThai] || "trang_thai_cho";
    const items = Array.isArray(p.chiTiet) ? p.chiTiet : [];

    document.getElementById("tieu_de_chi_tiet_nhap").textContent = `Chi tiết hóa đơn nhập ${p.maHDN}`;
    document.getElementById("noi_dung_chi_tiet_nhap").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Nhà phân phối</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(p.nhaCungCap)} (${thoat_ky_tu_html(p.sdtNCC || "-")})</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Ngày nhập &amp; Người lập</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(p.ngayNhap))} - ${thoat_ky_tu_html(p.nguoiLap || "admin")}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Hình thức thanh toán</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(p.phuongThuc)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Trạng thái</span>
                <div><span class="nhan_trang_thai ${statusClass}">${thoat_ky_tu_html(p.trangThai)}</span></div>
            </div>
        </div>

        <div class="khung_bang_chi_tiet">
            <table class="bang_chi_tiet_dong">
                <thead>
                    <tr>
                        <th>STT</th>
                        <th>Tên vật tư / phụ tùng</th>
                        <th>ĐVT</th>
                        <th>SL</th>
                        <th>Đơn giá nhập</th>
                        <th>Thành tiền</th>
                    </tr>
                </thead>
                <tbody>
                    ${items.map((it, idx) => `
                        <tr>
                            <td>${idx + 1}</td>
                            <td><strong>${thoat_ky_tu_html(it.tenVT)}</strong></td>
                            <td>${thoat_ky_tu_html(it.donViTinh || "-")}</td>
                            <td>${Number(it.soLuong) || 1}</td>
                            <td>${thoat_ky_tu_html(dinh_dang_tien_vnd(it.donGiaNhap))}</td>
                            <td><strong>${thoat_ky_tu_html(dinh_dang_tien_vnd((Number(it.soLuong) || 1) * (Number(it.donGiaNhap) || 0)))}</strong></td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>

        <div class="hop_tong_ket_nhap_hang">
            <div class="dong_tong_ket tong_cong" style="border-top:none;padding-top:0;">
                <span>Tổng giá trị hóa đơn nhập:</span>
                <strong>${thoat_ky_tu_html(dinh_dang_tien_vnd(totalCost))}</strong>
            </div>
        </div>

        ${p.ghiChu ? `
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Ghi chú</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(p.ghiChu)}</span>
            </div>
        ` : ""}
    `;

    const approveBtn = document.getElementById("nut_duyet_nhap_tu_chi_tiet");
    if (approveBtn) {
        approveBtn.style.display = p.trangThai === "Chờ duyệt" ? "inline-flex" : "none";
    }

    document.getElementById("hop_thoai_chi_tiet_nhap")?.classList.add("dang_mo");
};

window.duyet_hoa_don_nhap = function (maHDN) {
    const found = DS_HoaDonNhap.find(item => item.maHDN === maHDN);
    if (!found) return;

    found.trangThai = "Đã nhập kho";
    luu_kho_hoa_don_nhap();
    hien_thi_bang_hoa_don_nhap();
};

window.sua_hoa_don_nhap = function (maHDN) {
    const found = DS_HoaDonNhap.find(item => item.maHDN === maHDN);
    if (found) mo_hop_thoai_hoa_don_nhap(found);
};

window.xoa_hoa_don_nhap = function (maHDN) {
    if (!confirm(`Xóa hóa đơn nhập ${maHDN}?`)) return;
    DS_HoaDonNhap = DS_HoaDonNhap.filter(item => item.maHDN !== maHDN);
    luu_kho_hoa_don_nhap();
    hien_thi_bang_hoa_don_nhap();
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

    const currentPage = window.location.pathname.split("/").pop() || "QL_HoaDonNhap.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(link => {
        link.classList.toggle("dang_chon", link.dataset.page === currentPage);
    });

    const openSidebarBtn = document.getElementById("nut_mo_thanh_ben");
    const closeSidebarBtn = document.getElementById("nut_dong_thanh_ben");
    const logoutBtn = document.getElementById("nut_dang_xuat");
    const searchInput = document.getElementById("o_tim_kiem_tong_quan");
    const adminNameDisplay = document.getElementById("ten_hien_thi_qt");

    if (searchInput) {
        searchInput.placeholder = "Tìm mã HDN, nhà phân phối, vật tư, người lập...";
        searchInput.addEventListener("input", hien_thi_bang_hoa_don_nhap);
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
    khoi_tao_du_lieu_hoa_don_nhap();
    tai_danh_muc_vat_tu();
    hien_thi_bang_hoa_don_nhap();
    tai_dau_trang_qt();

    document.getElementById("nut_mo_them_hoa_don_nhap")?.addEventListener("click", () => mo_hop_thoai_hoa_don_nhap());
    document.getElementById("nut_dong_hop_thoai_nhap")?.addEventListener("click", dong_hop_thoai_hoa_don_nhap);
    document.getElementById("nut_huy_hop_thoai_nhap")?.addEventListener("click", dong_hop_thoai_hoa_don_nhap);

    document.getElementById("nut_dong_chi_tiet_nhap")?.addEventListener("click", dong_hop_thoai_chi_tiet_nhap);
    document.getElementById("nut_dong_chan_chi_tiet_nhap")?.addEventListener("click", dong_hop_thoai_chi_tiet_nhap);
    document.getElementById("nut_in_phieu_nhap")?.addEventListener("click", () => window.print());
    document.getElementById("nut_duyet_nhap_tu_chi_tiet")?.addEventListener("click", () => {
        if (!currentDetailMaHDN) return;
        window.duyet_hoa_don_nhap(currentDetailMaHDN);
        window.xem_chi_tiet_hoa_don_nhap(currentDetailMaHDN);
    });

    document.getElementById("hop_thoai_hoa_don_nhap")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_hoa_don_nhap") dong_hop_thoai_hoa_don_nhap();
    });
    document.getElementById("hop_thoai_chi_tiet_nhap")?.addEventListener("click", (e) => {
        if (e.target.id === "hop_thoai_chi_tiet_nhap") dong_hop_thoai_chi_tiet_nhap();
    });

    document.getElementById("hdn_sdt_ncc")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    document.getElementById("nut_them_dong_vat_tu")?.addEventListener("click", () => {
        const picker = document.getElementById("chon_vat_tu_nhap");
        const idx = parseInt(picker?.value, 10);
        const supply = DS_VatTu[idx];
        if (!supply) return;

        const existing = DS_ChiTietTam.find(item => item.tenVT === supply.tenVT);
        if (existing) {
            existing.soLuong = (Number(existing.soLuong) || 1) + 1;
        } else {
            DS_ChiTietTam.push({ ...supply, soLuong: 1 });
        }
        hien_thi_dong_tam();
    });

    document.querySelectorAll("#loc_trang_thai_phieu_nhap .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#loc_trang_thai_phieu_nhap .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            currentStatus = btn.dataset.status || "all";
            hien_thi_bang_hoa_don_nhap();
        });
    });

    document.getElementById("bieu_mau_hoa_don_nhap")?.addEventListener("submit", (e) => {
        e.preventDefault();

        const validItems = DS_ChiTietTam.filter(it => (it.tenVT || "").trim() !== "");
        if (validItems.length === 0) {
            alert("Vui lòng thêm ít nhất 1 vật tư nhập kho.");
            return;
        }

        const editingMaHDN = document.getElementById("dang_sua_ma_hdn").value;
        const maHDN = document.getElementById("hdn_ma_hdn").value.trim().toUpperCase();
        if (!editingMaHDN && DS_HoaDonNhap.some(p => p.maHDN === maHDN)) {
            alert(`Mã hóa đơn nhập ${maHDN} đã tồn tại.`);
            return;
        }

        const payload = {
            maHDN,
            nhaCungCap: document.getElementById("hdn_nha_cung_cap").value.trim(),
            sdtNCC: document.getElementById("hdn_sdt_ncc").value.trim(),
            ngayNhap: document.getElementById("hdn_ngay_nhap").value,
            nguoiLap: document.getElementById("hdn_nguoi_lap").value.trim() || "admin",
            phuongThuc: document.getElementById("hdn_phuong_thuc").value,
            trangThai: document.getElementById("hdn_trang_thai").value,
            chiTiet: validItems.map(it => ({ ...it })),
            ghiChu: document.getElementById("hdn_ghi_chu").value.trim()
        };

        if (editingMaHDN) {
            DS_HoaDonNhap = DS_HoaDonNhap.map(p => (p.maHDN === editingMaHDN ? payload : p));
        } else {
            DS_HoaDonNhap.unshift(payload);
        }

        luu_kho_hoa_don_nhap();
        hien_thi_bang_hoa_don_nhap();
        dong_hop_thoai_hoa_don_nhap();
    });

    document.addEventListener("click", (e) => {
        const sidebar = document.getElementById("thanh_ben_qt");
        const openBtn = document.getElementById("nut_mo_thanh_ben");
        if (sidebar?.classList.contains("dang_mo") && !sidebar.contains(e.target) && !openBtn?.contains(e.target)) {
            sidebar.classList.remove("dang_mo");
        }
    });
});
