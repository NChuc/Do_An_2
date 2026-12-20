


const KHOA_LUU_TRU_VAT_TU = "autogara_vattu";
const KHOA_LUU_TRU_NHA_PHAN_PHOI = "autogara_nhaphanphoi";

const danh_sach_nha_phan_phoi_mac_dinh = [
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

const danh_sach_vat_tu_mac_dinh = [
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

let danh_sach_vat_tu = [];
let danh_sach_nha_phan_phoi = [];
let bo_loc_ton_kho_hien_tai = "all";




function kiem_tra_dang_nhap_qt() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

function thoat_ky_tu_html(gia_tri_dang_xu_ly) {
    return String(gia_tri_dang_xu_ly === null || gia_tri_dang_xu_ly === undefined ? "" : gia_tri_dang_xu_ly)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function dinh_dang_tien_vnd(so_tien) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND"
    }).format(Math.round(Number(so_tien) || 0));
}

function lay_trang_thai_ton_kho(vat_tu_hien_tai) {
    const so_luong = Number(vat_tu_hien_tai.tonKho) || 0;
    const min = Number(vat_tu_hien_tai.mucToiThieu) || 0;
    if (so_luong <= 0) return "Hết hàng";
    if (so_luong <= min) return "Sắp hết";
    return "Còn hàng";
}

function lay_html_nhan_ton_kho(trang_thai_xu_ly) {
    if (trang_thai_xu_ly === "Còn hàng") return `<span class="nhan_trang_thai trang_thai_hoan_tat">${trang_thai_xu_ly}</span>`;
    if (trang_thai_xu_ly === "Sắp hết") return `<span class="nhan_trang_thai trang_thai_cho">${trang_thai_xu_ly}</span>`;
    return `<span class="nhan_trang_thai trang_thai_het_hang">${trang_thai_xu_ly}</span>`;
}

function luu_du_lieu_bo_nho() {
    localStorage.setItem(KHOA_LUU_TRU_VAT_TU, JSON.stringify(danh_sach_vat_tu.map(muc_du_lieu_hien_tai => ({
        MaVT: muc_du_lieu_hien_tai.maVT,
        MaNPP: muc_du_lieu_hien_tai.maNPP,
        TenVT: muc_du_lieu_hien_tai.tenVT,
        SoLuongTon: Number(muc_du_lieu_hien_tai.tonKho) || 0,
        MucCanhBao: Number(muc_du_lieu_hien_tai.mucToiThieu) || 0,
        TrangThai: muc_du_lieu_hien_tai.trangThai || "Đang kinh doanh"
    }))));
    localStorage.setItem(KHOA_LUU_TRU_NHA_PHAN_PHOI, JSON.stringify(danh_sach_nha_phan_phoi.map(muc_du_lieu_hien_tai => ({
        MaNPP: muc_du_lieu_hien_tai.maNPP,
        TenNPP: muc_du_lieu_hien_tai.tenNPP,
        SDT: muc_du_lieu_hien_tai.sdt || null,
        DiaChi: muc_du_lieu_hien_tai.diaChi || null,
        Email: muc_du_lieu_hien_tai.email || null,
        TrangThai: muc_du_lieu_hien_tai.trangThai || "Đang hợp tác"
    }))));
}

function tai_du_lieu_bo_nho() {
    const vat_tu_da_luu = localStorage.getItem(KHOA_LUU_TRU_VAT_TU);
    const nha_phan_phoi_da_luu = localStorage.getItem(KHOA_LUU_TRU_NHA_PHAN_PHOI);

    if (nha_phan_phoi_da_luu === null) {
        danh_sach_nha_phan_phoi = danh_sach_nha_phan_phoi_mac_dinh.slice();
    } else {
        try {
            const du_lieu_da_phan_tich = JSON.parse(nha_phan_phoi_da_luu);
            danh_sach_nha_phan_phoi = Array.isArray(du_lieu_da_phan_tich) ? du_lieu_da_phan_tich.map(muc_du_lieu_hien_tai => ({
                maNPP: muc_du_lieu_hien_tai.MaNPP || muc_du_lieu_hien_tai.maNPP || "",
                tenNPP: muc_du_lieu_hien_tai.TenNPP || muc_du_lieu_hien_tai.tenNPP || "",
                sdt: muc_du_lieu_hien_tai.SDT || muc_du_lieu_hien_tai.sdt || "",
                diaChi: muc_du_lieu_hien_tai.DiaChi || muc_du_lieu_hien_tai.diaChi || "",
                email: muc_du_lieu_hien_tai.Email || muc_du_lieu_hien_tai.email || "",
                trangThai: muc_du_lieu_hien_tai.TrangThai || muc_du_lieu_hien_tai.trangThai || "Đang hợp tác"
            })) : danh_sach_nha_phan_phoi_mac_dinh.slice();
        } catch {
            danh_sach_nha_phan_phoi = danh_sach_nha_phan_phoi_mac_dinh.slice();
        }
    }

    if (vat_tu_da_luu === null) {
        danh_sach_vat_tu = danh_sach_vat_tu_mac_dinh.slice();
    } else {
        try {
            const du_lieu_da_phan_tich = JSON.parse(vat_tu_da_luu);
            danh_sach_vat_tu = Array.isArray(du_lieu_da_phan_tich) ? du_lieu_da_phan_tich.map(muc_du_lieu_hien_tai => ({
                maVT: muc_du_lieu_hien_tai.MaVT || muc_du_lieu_hien_tai.maVT || "",
                maNPP: muc_du_lieu_hien_tai.MaNPP || muc_du_lieu_hien_tai.maNPP || "",
                tenVT: muc_du_lieu_hien_tai.TenVT || muc_du_lieu_hien_tai.tenVT || "",
                tonKho: Number(muc_du_lieu_hien_tai.SoLuongTon !== null && muc_du_lieu_hien_tai.SoLuongTon !== undefined ? muc_du_lieu_hien_tai.SoLuongTon : muc_du_lieu_hien_tai.tonKho) || 0,
                mucToiThieu: Number(muc_du_lieu_hien_tai.MucCanhBao !== null && muc_du_lieu_hien_tai.MucCanhBao !== undefined ? muc_du_lieu_hien_tai.MucCanhBao : muc_du_lieu_hien_tai.mucToiThieu) || 0,
                trangThai: muc_du_lieu_hien_tai.TrangThai || muc_du_lieu_hien_tai.trangThai || "Đang kinh doanh"
            })) : danh_sach_vat_tu_mac_dinh.slice();
        } catch {
            danh_sach_vat_tu = danh_sach_vat_tu_mac_dinh.slice();
        }
    }

    danh_sach_nha_phan_phoi = danh_sach_nha_phan_phoi.map(muc_du_lieu_hien_tai => ({
        maNPP: muc_du_lieu_hien_tai.maNPP,
        tenNPP: muc_du_lieu_hien_tai.tenNPP,
        sdt: muc_du_lieu_hien_tai.sdt || "",
        email: muc_du_lieu_hien_tai.email || "",
        diaChi: muc_du_lieu_hien_tai.diaChi || "",
        trangThai: muc_du_lieu_hien_tai.trangThai || "Đang hợp tác"
    }));
    danh_sach_vat_tu = danh_sach_vat_tu.map(muc_du_lieu_hien_tai => ({
        maVT: muc_du_lieu_hien_tai.maVT,
        maNPP: muc_du_lieu_hien_tai.maNPP,
        tenVT: muc_du_lieu_hien_tai.tenVT,
        tonKho: Number(muc_du_lieu_hien_tai.tonKho) || 0,
        mucToiThieu: Number(muc_du_lieu_hien_tai.mucToiThieu) || 0,
        trangThai: muc_du_lieu_hien_tai.trangThai || "Đang kinh doanh"
    }));
    luu_du_lieu_bo_nho();
}

function tao_ma_tiep_theo(tien_to_ma, cac_muc_hien_thi, ten_truong_ma) {
    let so_ma_lon_nhat = 0;
    for (let i = 0; i < cac_muc_hien_thi.length; i++) {
        const muc_du_lieu_hien_tai = cac_muc_hien_thi[i];
        const so_hien_tai = parseInt(String(muc_du_lieu_hien_tai[ten_truong_ma] || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(so_hien_tai) && so_hien_tai > so_ma_lon_nhat) so_ma_lon_nhat = so_hien_tai;
    }
    return `${tien_to_ma}${String(so_ma_lon_nhat + 1).padStart(2, "0")}`;
}

function lay_ten_nha_phan_phoi(ma_npp) {
    const ban_ghi_tim_thay = danh_sach_nha_phan_phoi.find(s => s.maNPP === ma_npp);
    return ban_ghi_tim_thay ? ban_ghi_tim_thay.tenNPP : (ma_npp || "Chưa gán NPP");
}




function cap_nhat_chi_so() {
    const tong_so_vat_tu = danh_sach_vat_tu.length;
    let tong_so_luong_ton = 0;
    let so_vat_tu_ton_thap = 0;
    for (let i = 0; i < danh_sach_vat_tu.length; i++) {
        const vat_tu = danh_sach_vat_tu[i];
        tong_so_luong_ton += Number(vat_tu.tonKho) || 0;
        if (lay_trang_thai_ton_kho(vat_tu) !== "Còn hàng") {
            so_vat_tu_ton_thap++;
        }
    }

    document.getElementById("chi_so_tong_vat_tu").textContent = String(tong_so_vat_tu);
    document.getElementById("chi_so_tong_ton_kho").textContent = String(tong_so_luong_ton);
    document.getElementById("chi_so_vat_tu_sap_het").textContent = String(so_vat_tu_ton_thap);
    document.getElementById("chi_so_tong_nha_phan_phoi").textContent = String(danh_sach_nha_phan_phoi.length);
}

function hien_thi_cac_bang() {
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const tu_khoa_dang_loc = (o_tim_kiem ? o_tim_kiem.value : "").trim().toLowerCase();
    hien_thi_bang_vat_tu(tu_khoa_dang_loc);
    hien_thi_bang_nha_phan_phoi(tu_khoa_dang_loc);
    cap_nhat_chi_so();
}

function hien_thi_bang_vat_tu(tu_khoa_dang_loc) {
    const than_bang_hien_tai = document.getElementById("than_bang_vat_tu");
    if (!than_bang_hien_tai) return;

    const ket_qua_da_loc = danh_sach_vat_tu.filter(s => {
        const trang_thai_xu_ly = lay_trang_thai_ton_kho(s);
        const ten_nha_phan_phoi = lay_ten_nha_phan_phoi(s.maNPP).toLowerCase();
        const khop_bo_loc = bo_loc_ton_kho_hien_tai === "all" || trang_thai_xu_ly === bo_loc_ton_kho_hien_tai;
        const khop_tu_khoa =
            !tu_khoa_dang_loc ||
            (s.maVT || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (s.tenVT || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            ten_nha_phan_phoi.includes(tu_khoa_dang_loc);
        return khop_bo_loc && khop_tu_khoa;
    });

    if (ket_qua_da_loc.length === 0) {
        than_bang_hien_tai.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px;color:#666;">Không có vật tư phù hợp.</td></tr>`;
        return;
    }

    than_bang_hien_tai.innerHTML = ket_qua_da_loc
        .map(s => {
            const trang_thai_ton_kho = lay_trang_thai_ton_kho(s);
            const lop_trang_thai_hien_thi = s.trangThai === "Đang kinh doanh" ? "trang_thai_hoan_tat" : "trang_thai_het_hang";
            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(s.maVT)}</strong></td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(s.tenVT)}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(s.maVT)}</span>
                        </div>
                    </td>
                    <td>${thoat_ky_tu_html(lay_ten_nha_phan_phoi(s.maNPP))}</td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${Number(s.tonKho) || 0}</strong>
                            <span class="thong_tin_phu">Cảnh báo: ${Number(s.mucToiThieu) || 0}</span>
                        </div>
                    </td>
                    <td><span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${thoat_ky_tu_html(s.trangThai || "Đang kinh doanh")}</span><span class="thong_tin_phu">${thoat_ky_tu_html(trang_thai_ton_kho)}</span></td>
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

function hien_thi_bang_nha_phan_phoi(tu_khoa_dang_loc) {
    const than_bang_hien_tai = document.getElementById("than_bang_nha_phan_phoi");
    if (!than_bang_hien_tai) return;

    const ket_qua_da_loc = danh_sach_nha_phan_phoi.filter(npp => {
        if (!tu_khoa_dang_loc) return true;
        return (
            (npp.maNPP || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (npp.tenNPP || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (npp.sdt || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (npp.email || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (npp.diaChi || "").toLowerCase().includes(tu_khoa_dang_loc)
        );
    });

    if (ket_qua_da_loc.length === 0) {
        than_bang_hien_tai.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có nhà phân phối phù hợp.</td></tr>`;
        return;
    }

    than_bang_hien_tai.innerHTML = ket_qua_da_loc
        .map(npp => {
            const lop_trang_thai_hien_thi = npp.trangThai === "Đang hợp tác" ? "trang_thai_hoan_tat" : "trang_thai_het_hang";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(npp.maNPP)}</strong></td>
                    <td><strong>${thoat_ky_tu_html(npp.tenNPP)}</strong></td>
                    <td>${thoat_ky_tu_html(npp.sdt || "-")}</td>
                    <td>${thoat_ky_tu_html(npp.diaChi || "-")}</td>
                    <td>${thoat_ky_tu_html(npp.email || "-")}</td>
                    <td><span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${thoat_ky_tu_html(npp.trangThai)}</span></td>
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

    select.innerHTML = danh_sach_nha_phan_phoi
        .map(npp => `<option value="${thoat_ky_tu_html(npp.maNPP)}">${thoat_ky_tu_html(npp.tenNPP)} (${thoat_ky_tu_html(npp.maNPP)})</option>`)
        .join("");

    if (selectedMaNPP) select.value = selectedMaNPP;
}

function mo_hop_thoai_vat_tu(vat_tu_hien_tai = null) {
    if (danh_sach_nha_phan_phoi.length === 0) {
        alert("Vui lòng thêm ít nhất 1 nhà phân phối trước khi thêm vật tư.");
        return;
    }

    document.getElementById("tieu_de_hop_thoai_vat_tu").textContent = vat_tu_hien_tai
        ? `Cập nhật vật tư ${vat_tu_hien_tai.maVT}`
        : "Thêm vật tư mới";
    document.getElementById("dang_sua_ma_vt").value = vat_tu_hien_tai ? vat_tu_hien_tai.maVT : "";

    const o_nhap_ma = document.getElementById("vt_ma_vt");
    o_nhap_ma.value = vat_tu_hien_tai ? vat_tu_hien_tai.maVT : tao_ma_tiep_theo("VT", danh_sach_vat_tu, "maVT");
    o_nhap_ma.readOnly = Boolean(vat_tu_hien_tai);

    document.getElementById("vt_ten_vt").value = vat_tu_hien_tai ? vat_tu_hien_tai.tenVT : "";
    do_danh_sach_nha_phan_phoi(vat_tu_hien_tai ? vat_tu_hien_tai.maNPP : danh_sach_nha_phan_phoi[0].maNPP);
    document.getElementById("vt_ton_kho").value = vat_tu_hien_tai ? vat_tu_hien_tai.tonKho : 10;
    document.getElementById("vt_muc_toi_thieu").value = vat_tu_hien_tai ? vat_tu_hien_tai.mucToiThieu : 5;
    document.getElementById("vt_trang_thai").value = vat_tu_hien_tai ? vat_tu_hien_tai.trangThai : "Đang kinh doanh";

    if (document.getElementById("hop_thoai_vat_tu")) document.getElementById("hop_thoai_vat_tu").classList.add("dang_mo");
}

function dong_hop_thoai_vat_tu() {
    if (document.getElementById("hop_thoai_vat_tu")) document.getElementById("hop_thoai_vat_tu").classList.remove("dang_mo");
}

function mo_hop_thoai_nha_phan_phoi(supplier = null) {
    document.getElementById("tieu_de_hop_thoai_nha_phan_phoi").textContent = supplier
        ? `Cập nhật ${supplier.tenNPP}`
        : "Thêm nhà phân phối";
    document.getElementById("dang_sua_ma_npp").value = supplier ? supplier.maNPP : "";

    const o_nhap_ma = document.getElementById("npp_ma_npp");
    o_nhap_ma.value = supplier ? supplier.maNPP : tao_ma_tiep_theo("NPP", danh_sach_nha_phan_phoi, "maNPP");
    o_nhap_ma.readOnly = Boolean(supplier);

    document.getElementById("npp_trang_thai").value = supplier ? supplier.trangThai : "Đang hợp tác";
    document.getElementById("npp_ten").value = supplier ? supplier.tenNPP : "";
    document.getElementById("npp_so_dien_thoai").value = supplier ? supplier.sdt : "";
    document.getElementById("npp_email").value = supplier ? supplier.email || "" : "";
    document.getElementById("npp_dia_chi").value = supplier ? supplier.diaChi || "" : "";

    if (document.getElementById("hop_thoai_nha_phan_phoi")) document.getElementById("hop_thoai_nha_phan_phoi").classList.add("dang_mo");
}

function dong_hop_thoai_nha_phan_phoi() {
    if (document.getElementById("hop_thoai_nha_phan_phoi")) document.getElementById("hop_thoai_nha_phan_phoi").classList.remove("dang_mo");
}

window.dieu_chinh_nhanh_ton_kho = function (ma_vt, delta) {
    const ban_ghi_tim_thay = danh_sach_vat_tu.find(s => s.maVT === ma_vt);
    if (!ban_ghi_tim_thay) return;
    ban_ghi_tim_thay.tonKho = Math.max(0, (Number(ban_ghi_tim_thay.tonKho) || 0) + delta);
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
};

window.sua_vat_tu = function (ma_vt) {
    const ban_ghi_tim_thay = danh_sach_vat_tu.find(s => s.maVT === ma_vt);
    if (ban_ghi_tim_thay) mo_hop_thoai_vat_tu(ban_ghi_tim_thay);
};

window.xoa_vat_tu = function (ma_vt) {
    if (!confirm(`Xóa vật tư ${ma_vt}?`)) return;
    danh_sach_vat_tu = danh_sach_vat_tu.filter(s => s.maVT !== ma_vt);
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
};

window.sua_nha_phan_phoi = function (ma_npp) {
    const ban_ghi_tim_thay = danh_sach_nha_phan_phoi.find(npp => npp.maNPP === ma_npp);
    if (ban_ghi_tim_thay) mo_hop_thoai_nha_phan_phoi(ban_ghi_tim_thay);
};

window.xoa_nha_phan_phoi = function (ma_npp) {
    const co_vat_tu_lien_ket = danh_sach_vat_tu.some(s => s.maNPP === ma_npp);
    if (co_vat_tu_lien_ket) {
        alert("Nhà phân phối này đang cung cấp vật tư trong kho. Hãy chuyển hoặc xóa vật tư liên kết trước.");
        return;
    }
    if (!confirm(`Xóa nhà phân phối ${ma_npp}?`)) return;
    danh_sach_nha_phan_phoi = danh_sach_nha_phan_phoi.filter(npp => npp.maNPP !== ma_npp);
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
};







function khoi_tao_dau_trang_qt() {
    const vung_tai_noi_dung = document.getElementById("vung_dau_trang");
    const khung_noi_dung_chinh = document.getElementById("khung_chinh_qt");
    const thanh_ben = document.getElementById("thanh_ben_qt");
    const thanh_tren = vung_tai_noi_dung ? vung_tai_noi_dung.querySelector(".thanh_tren_qt") : null;

    if (vung_tai_noi_dung && khung_noi_dung_chinh && thanh_tren) {
        khung_noi_dung_chinh.insertBefore(thanh_tren, khung_noi_dung_chinh.firstChild);
        vung_tai_noi_dung.replaceWith(thanh_ben);
    }

    const trang_hien_tai = window.location.pathname.split("/").pop() || "QL_VatTu.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(function (lien_ket_tai_tep) {
        lien_ket_tai_tep.classList.toggle("dang_chon", lien_ket_tai_tep.dataset.page === trang_hien_tai);
    });

    const nut_mo_thanh_ben = document.getElementById("nut_mo_thanh_ben");
    const nut_dong_thanh_ben = document.getElementById("nut_dong_thanh_ben");
    const nut_dang_xuat = document.getElementById("nut_dang_xuat");
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const vung_ten_quan_tri = document.getElementById("ten_hien_thi_qt");

    if (o_tim_kiem) {
        o_tim_kiem.placeholder = "Tìm mã VT, tên vật tư, nhà phân phối, SĐT...";
        o_tim_kiem.addEventListener("input", hien_thi_cac_bang);
    }

    const ten_quan_tri_da_luu = localStorage.getItem("adminUsername");
    if (vung_ten_quan_tri && ten_quan_tri_da_luu) {
        vung_ten_quan_tri.textContent = ten_quan_tri_da_luu;
    }

    if (nut_mo_thanh_ben) nut_mo_thanh_ben.addEventListener("click", function (su_kien_ngan) {
        su_kien_ngan.stopPropagation();
        const thanh_ben_hien_tai = document.getElementById("thanh_ben_qt");
        if (thanh_ben_hien_tai) thanh_ben_hien_tai.classList.add("dang_mo");
    });

    if (nut_dong_thanh_ben) nut_dong_thanh_ben.addEventListener("click", function () {
        const thanh_ben_hien_tai = document.getElementById("thanh_ben_qt");
        if (thanh_ben_hien_tai) thanh_ben_hien_tai.classList.remove("dang_mo");
    });

    if (nut_dang_xuat) nut_dang_xuat.addEventListener("click", function () {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("adminUsername");
        window.location.href = "DangNhap.html";
    });
}






document.addEventListener("DOMContentLoaded", function () {
    kiem_tra_dang_nhap_qt();
    tai_du_lieu_bo_nho();
    hien_thi_cac_bang();

    if (document.getElementById("nut_mo_them_vat_tu")) document.getElementById("nut_mo_them_vat_tu").addEventListener("click", function () { mo_hop_thoai_vat_tu(); });
    if (document.getElementById("nut_dong_hop_thoai_vat_tu")) document.getElementById("nut_dong_hop_thoai_vat_tu").addEventListener("click", dong_hop_thoai_vat_tu);
    if (document.getElementById("nut_huy_hop_thoai_vat_tu")) document.getElementById("nut_huy_hop_thoai_vat_tu").addEventListener("click", dong_hop_thoai_vat_tu);

    if (document.getElementById("nut_mo_them_nha_phan_phoi")) document.getElementById("nut_mo_them_nha_phan_phoi").addEventListener("click", function () { mo_hop_thoai_nha_phan_phoi(); });
    if (document.getElementById("nut_dong_hop_thoai_nha_phan_phoi")) document.getElementById("nut_dong_hop_thoai_nha_phan_phoi").addEventListener("click", dong_hop_thoai_nha_phan_phoi);
    if (document.getElementById("nut_huy_hop_thoai_nha_phan_phoi")) document.getElementById("nut_huy_hop_thoai_nha_phan_phoi").addEventListener("click", dong_hop_thoai_nha_phan_phoi);

    if (document.getElementById("hop_thoai_vat_tu")) document.getElementById("hop_thoai_vat_tu").addEventListener("click", function (su_kien_ngan) {
        if (su_kien_ngan.target.id === "hop_thoai_vat_tu") dong_hop_thoai_vat_tu();
    });
    if (document.getElementById("hop_thoai_nha_phan_phoi")) document.getElementById("hop_thoai_nha_phan_phoi").addEventListener("click", function (su_kien_ngan) {
        if (su_kien_ngan.target.id === "hop_thoai_nha_phan_phoi") dong_hop_thoai_nha_phan_phoi();
    });

    if (document.getElementById("npp_so_dien_thoai")) document.getElementById("npp_so_dien_thoai").addEventListener("input", function (su_kien_ngan) {
        su_kien_ngan.target.value = su_kien_ngan.target.value.replace(/\D/g, "");
    });

    document.querySelectorAll("#loc_ton_kho_vat_tu .nut_loc").forEach(function (btn) {
        btn.addEventListener("click", function () {
            document.querySelectorAll("#loc_ton_kho_vat_tu .nut_loc").forEach(function (b) { b.classList.remove("dang_chon"); });
            btn.classList.add("dang_chon");
            bo_loc_ton_kho_hien_tai = btn.dataset.stock || "all";
            hien_thi_cac_bang();
        });
    });

    if (document.getElementById("bieu_mau_vat_tu")) document.getElementById("bieu_mau_vat_tu").addEventListener("submit", function (su_kien_ngan) {
        su_kien_ngan.preventDefault();
        const ma_vt_dang_sua = document.getElementById("dang_sua_ma_vt").value;
        const ma_vt = document.getElementById("vt_ma_vt").value.trim().toUpperCase();

        if (!ma_vt_dang_sua && danh_sach_vat_tu.some(s => s.maVT === ma_vt)) {
            alert(`Mã vật tư ${ma_vt} đã tồn tại.`);
            return;
        }

        const du_lieu_gui_di = {
            maVT: ma_vt,
            tenVT: document.getElementById("vt_ten_vt").value.trim(),
            maNPP: document.getElementById("vt_ma_npp").value,
            tonKho: Math.max(0, parseInt(document.getElementById("vt_ton_kho").value, 10) || 0),
            mucToiThieu: Math.max(0, parseInt(document.getElementById("vt_muc_toi_thieu").value, 10) || 0),
            trangThai: document.getElementById("vt_trang_thai").value
        };

        if (ma_vt_dang_sua) {
            danh_sach_vat_tu = danh_sach_vat_tu.map(s => (s.maVT === ma_vt_dang_sua ? payload : s));
        } else {
            danh_sach_vat_tu.unshift(du_lieu_gui_di);
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_vat_tu();
    });

    if (document.getElementById("bieu_mau_nha_phan_phoi")) document.getElementById("bieu_mau_nha_phan_phoi").addEventListener("submit", function (su_kien_ngan) {
        su_kien_ngan.preventDefault();
        const sdt = document.getElementById("npp_so_dien_thoai").value.trim();
        if (sdt && !/^0\d{9,14}$/.test(sdt)) {
            alert("Số điện thoại phải bắt đầu bằng 0 và có tối đa 15 chữ số.");
            document.getElementById("npp_so_dien_thoai").focus();
            return;
        }

        const ma_npp_dang_sua = document.getElementById("dang_sua_ma_npp").value;
        const ma_npp = document.getElementById("npp_ma_npp").value.trim().toUpperCase();
        if (!ma_npp_dang_sua && danh_sach_nha_phan_phoi.some(npp => npp.maNPP === ma_npp)) {
            alert(`Mã nhà phân phối ${ma_npp} đã tồn tại.`);
            return;
        }

        const du_lieu_gui_di = {
            maNPP: ma_npp,
            tenNPP: document.getElementById("npp_ten").value.trim(),
            sdt,
            email: document.getElementById("npp_email").value.trim(),
            diaChi: document.getElementById("npp_dia_chi").value.trim(),
            trangThai: document.getElementById("npp_trang_thai").value
        };

        if (ma_npp_dang_sua) {
            danh_sach_nha_phan_phoi = danh_sach_nha_phan_phoi.map(npp => (npp.maNPP === ma_npp_dang_sua ? payload : npp));
        } else {
            danh_sach_nha_phan_phoi.unshift(du_lieu_gui_di);
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_nha_phan_phoi();
    });

    document.addEventListener("click", function (su_kien_ngan) {
        const thanh_ben = document.getElementById("thanh_ben_qt");
        const nut_mo = document.getElementById("nut_mo_thanh_ben");
        if (thanh_ben && thanh_ben.classList.contains("dang_mo") && !thanh_ben.contains(su_kien_ngan.target) && (!nut_mo || !nut_mo.contains(su_kien_ngan.target))) {
            thanh_ben.classList.remove("dang_mo");
        }
    });
});

function tai_dau_trang_qt() {
    const vung_tai_noi_dung = document.getElementById("vung_dau_trang");
    if (!vung_tai_noi_dung) {
        khoi_tao_dau_trang_qt();
        return Promise.resolve();
    }

    return fetch("../includes/header_adm.html")
        .then(function (ket_qua_http) {
            if (!ket_qua_http.ok) throw new Error("Không thể tải ../includes/header_adm.html");
            return ket_qua_http.text();
        })
        .then(function (html) {
            vung_tai_noi_dung.innerHTML = html;
            khoi_tao_dau_trang_qt();
        })
        .catch(function (loi_phat_sinh) {
            console.error("Lỗi tải header quản trị:", loi_phat_sinh);
            khoi_tao_dau_trang_qt();
        });
}

document.addEventListener("DOMContentLoaded", tai_dau_trang_qt);
