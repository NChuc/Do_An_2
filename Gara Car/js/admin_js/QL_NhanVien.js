


const KHOA_LUU_NHAN_SU = "autogara_nhanvien";
const KHOA_LUU_BANG_LUONG = "autogara_bangluong";
const THANG_HIEN_TAI = new Date().toISOString().slice(0, 7);
const THANG_MAU = Number(THANG_HIEN_TAI.slice(5, 7));
const NAM_MAU = Number(THANG_HIEN_TAI.slice(0, 4));

const danh_sach_nhan_vien_mac_dinh = [
    {
        MaNS: "NS01",
        HoTen: "Nguyễn Thành Đạt",
        SDT: "0911223344",
        Email: "dat.nguyen@autogara.vn",
        ChucVu: "Quản lý",
        TaiKhoan: "dat.nguyen",
        TrangThai: "Đang làm việc"
    },
    {
        MaNS: "NS02",
        HoTen: "Trần Văn Kiên",
        SDT: "0988776655",
        Email: "kien.tran@autogara.vn",
        ChucVu: "Kỹ thuật viên",
        TaiKhoan: "van.kien",
        TrangThai: "Đang làm việc"
    },
    {
        MaNS: "NS03",
        HoTen: "Lê Minh Quân",
        SDT: "0905667788",
        Email: "quan.le@autogara.vn",
        ChucVu: "Kỹ thuật viên",
        TaiKhoan: "minh.quan",
        TrangThai: "Đang làm việc"
    },
    {
        MaNS: "NS04",
        HoTen: "Phạm Ngọc Mai",
        SDT: "0977889911",
        Email: "mai.pham@autogara.vn",
        ChucVu: "Tư vấn & CSKH",
        TaiKhoan: "ngoc.mai",
        TrangThai: "Đang làm việc"
    },
    {
        MaNS: "NS05",
        HoTen: "Đặng Hữu Phước",
        SDT: "0933445566",
        Email: "phuoc.dang@autogara.vn",
        ChucVu: "Kỹ thuật viên",
        TaiKhoan: "huu.phuoc",
        TrangThai: "Tạm nghỉ"
    }
];

const danh_sach_bang_luong_mac_dinh = [
    {
        MaLuong: "LUONG001",
        MaNS: "NS01",
        Thang: THANG_MAU,
        Nam: NAM_MAU,
        LuongCoBan: 18000000,
        Thuong: 1500000,
        KhauTru: 0,
        TongLinh: 19500000
    },
    {
        MaLuong: "LUONG002",
        MaNS: "NS02",
        Thang: THANG_MAU,
        Nam: NAM_MAU,
        LuongCoBan: 12000000,
        Thuong: 1200000,
        KhauTru: 0,
        TongLinh: 13200000
    },
    {
        MaLuong: "LUONG003",
        MaNS: "NS03",
        Thang: THANG_MAU,
        Nam: NAM_MAU,
        LuongCoBan: 12500000,
        Thuong: 900000,
        KhauTru: 500000,
        TongLinh: 12900000
    },
    {
        MaLuong: "LUONG004",
        MaNS: "NS04",
        Thang: THANG_MAU,
        Nam: NAM_MAU,
        LuongCoBan: 9500000,
        Thuong: 600000,
        KhauTru: 0,
        TongLinh: 10100000
    }
];

let danh_sach_nhan_vien = [];
let danh_sach_bang_luong = [];
let bo_loc_chuc_vu = "all";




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

function dinh_dang_ngay_vn(chuoi_ngay_iso) {
    if (!chuoi_ngay_iso || !chuoi_ngay_iso.includes("-")) return chuoi_ngay_iso || "-";
    const [year, month, day] = chuoi_ngay_iso.split("-");
    return `${day}/${month}/${year}`;
}

function tinh_tong_linh(du_lieu_luong) {
    const luong_co_ban = Number(du_lieu_luong.LuongCoBan) || 0;
    const tien_thuong = Number(du_lieu_luong.Thuong) || 0;
    const khau_tru = Number(du_lieu_luong.KhauTru) || 0;
    return Math.max(0, luong_co_ban + tien_thuong - khau_tru);
}

function luu_du_lieu_bo_nho() {
    localStorage.setItem(KHOA_LUU_NHAN_SU, JSON.stringify(danh_sach_nhan_vien));
    localStorage.setItem(KHOA_LUU_BANG_LUONG, JSON.stringify(danh_sach_bang_luong));
}

function tai_du_lieu_bo_nho() {
    const nhan_su_da_luu = localStorage.getItem(KHOA_LUU_NHAN_SU);
    const bang_luong_da_luu = localStorage.getItem(KHOA_LUU_BANG_LUONG);

    if (nhan_su_da_luu === null) {
        danh_sach_nhan_vien = danh_sach_nhan_vien_mac_dinh.slice();
    } else {
        try {
            const du_lieu_nhan_su = JSON.parse(nhan_su_da_luu);
            danh_sach_nhan_vien = Array.isArray(du_lieu_nhan_su) ? du_lieu_nhan_su.map(nhan_su => ({
                MaNS: nhan_su.MaNS || nhan_su.maNV || "",
                HoTen: nhan_su.HoTen || nhan_su.hoTen || "",
                SDT: nhan_su.SDT || nhan_su.sdt || "",
                Email: nhan_su.Email || nhan_su.email || "",
                ChucVu: nhan_su.ChucVu || nhan_su.chucVu || "",
                TrangThai: nhan_su.TrangThai || nhan_su.trangThai || "Đang làm việc",
                TaiKhoan: nhan_su.TaiKhoan || nhan_su.taiKhoan || ""
            })) : danh_sach_nhan_vien_mac_dinh.slice();
        } catch {
            danh_sach_nhan_vien = danh_sach_nhan_vien_mac_dinh.slice();
        }
    }

    if (bang_luong_da_luu === null) {
        danh_sach_bang_luong = danh_sach_bang_luong_mac_dinh.slice();
    } else {
        try {
            const du_lieu_bang_luong = JSON.parse(bang_luong_da_luu);
            danh_sach_bang_luong = Array.isArray(du_lieu_bang_luong) ? du_lieu_bang_luong.map(bang_luong => {
                const thang_cu = String(bang_luong.Thang || bang_luong.thang || "");
                const cac_phan_ngay = thang_cu.split("-");
                const du_lieu_chuan = {
                    MaLuong: bang_luong.MaLuong || bang_luong.maBL || "",
                    MaNS: bang_luong.MaNS || bang_luong.maNV || "",
                    Thang: Number(bang_luong.Thang || bang_luong.thang || cac_phan_ngay[1]) || THANG_MAU,
                    Nam: Number(bang_luong.Nam || bang_luong.nam || cac_phan_ngay[0]) || NAM_MAU,
                    LuongCoBan: Number(bang_luong.LuongCoBan || bang_luong.luongCoBan) || 0,
                    Thuong: Number(bang_luong.Thuong || bang_luong.thuong) || 0,
                    KhauTru: Number(bang_luong.KhauTru || bang_luong.khauTru) || 0
                };
                du_lieu_chuan.TongLinh = Number(bang_luong.TongLinh) || tinh_tong_linh(du_lieu_chuan);
                return du_lieu_chuan;
            }) : danh_sach_bang_luong_mac_dinh.slice();
        } catch {
            danh_sach_bang_luong = danh_sach_bang_luong_mac_dinh.slice();
        }
    }

    luu_du_lieu_bo_nho();
}

function tao_ma_tiep_theo(tien_to_ma, cac_muc_hien_thi, ten_truong_ma, do_dai_ma = 2) {
    let so_ma_lon_nhat = 0;
    for (let i = 0; i < cac_muc_hien_thi.length; i++) {
        const muc_du_lieu_hien_tai = cac_muc_hien_thi[i];
        const so_hien_tai = parseInt(String(muc_du_lieu_hien_tai[ten_truong_ma] || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(so_hien_tai) && so_hien_tai > so_ma_lon_nhat) so_ma_lon_nhat = so_hien_tai;
    }
    return `${tien_to_ma}${String(so_ma_lon_nhat + 1).padStart(do_dai_ma, "0")}`;
}

function lay_nhan_trang_thai_nhan_vien(trang_thai_xu_ly) {
    if (trang_thai_xu_ly === "Đang làm việc") return `<span class="nhan_trang_thai trang_thai_hoan_tat">${thoat_ky_tu_html(trang_thai_xu_ly)}</span>`;
    if (trang_thai_xu_ly === "Tạm nghỉ") return `<span class="nhan_trang_thai trang_thai_cho">${thoat_ky_tu_html(trang_thai_xu_ly)}</span>`;
    return `<span class="nhan_trang_thai trang_thai_ngung">${thoat_ky_tu_html(trang_thai_xu_ly)}</span>`;
}

function lay_thong_tin_nhan_vien(ma_ns) {
    return danh_sach_nhan_vien.find(nhan_su => nhan_su.MaNS === ma_ns) || null;
}

function lay_thang_da_chon() {
    const o_chon_thang = document.getElementById("loc_thang_bang_luong");
    return o_chon_thang ? o_chon_thang.value || THANG_HIEN_TAI : THANG_HIEN_TAI;
}

function dung_thang_nam(du_lieu_luong, thang_duoc_chon) {
    if (!thang_duoc_chon) return true;
    const [nam, thang] = thang_duoc_chon.split("-").map(Number);
    return du_lieu_luong.Thang === thang && du_lieu_luong.Nam === nam;
}




function cap_nhat_chi_so() {
    const thang_duoc_chon = lay_thang_da_chon();
    let so_nhan_su_dang_lam = 0;
    let so_ky_thuat_vien = 0;
    for (let i = 0; i < danh_sach_nhan_vien.length; i++) {
        const nhan_su = danh_sach_nhan_vien[i];
        if (nhan_su.TrangThai === "Đang làm việc") so_nhan_su_dang_lam++;
        if (nhan_su.ChucVu === "Kỹ thuật viên" && nhan_su.TrangThai !== "Nghỉ việc") {
            so_ky_thuat_vien++;
        }
    }

    let tong_quy_luong = 0;
    for (let i = 0; i < danh_sach_bang_luong.length; i++) {
        const bang_luong = danh_sach_bang_luong[i];
        if (dung_thang_nam(bang_luong, thang_duoc_chon)) {
            tong_quy_luong += tinh_tong_linh(bang_luong);
        }
    }

    document.getElementById("chi_so_tong_nhan_su").textContent = String(danh_sach_nhan_vien.length);
    document.getElementById("chi_so_nhan_su_lam_viec").textContent = String(so_nhan_su_dang_lam);
    document.getElementById("chi_so_ky_thuat_vien").textContent = String(so_ky_thuat_vien);
    document.getElementById("chi_so_tong_quy_luong").textContent = dinh_dang_tien_vnd(tong_quy_luong);

    const ghi_chu_thang = document.getElementById("ghi_chu_thang_luong");
    if (ghi_chu_thang && thang_duoc_chon) {
        const [nam, thang] = thang_duoc_chon.split("-");
        ghi_chu_thang.textContent = `Tổng thực lĩnh tháng ${thang}/${nam}`;
    }
}

function hien_thi_cac_bang() {
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const tu_khoa_dang_loc = (o_tim_kiem ? o_tim_kiem.value : "").trim().toLowerCase();
    hien_thi_bang_nhan_vien(tu_khoa_dang_loc);
    hien_thi_bang_luong(tu_khoa_dang_loc);
    cap_nhat_chi_so();
}

function hien_thi_bang_nhan_vien(tu_khoa_dang_loc) {
    const than_bang_hien_tai = document.getElementById("than_bang_nhan_vien");
    if (!than_bang_hien_tai) return;

    const ket_qua_da_loc = danh_sach_nhan_vien.filter(nv => {
        const dung_chuc_vu =
            bo_loc_chuc_vu === "all" ||
            (bo_loc_chuc_vu === "Nghỉ việc"
                ? nv.TrangThai === "Nghỉ việc"
                : nv.ChucVu === bo_loc_chuc_vu);

        const dung_tu_khoa =
            !tu_khoa_dang_loc ||
            (nv.MaNS || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (nv.HoTen || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (nv.SDT || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (nv.ChucVu || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (nv.Email || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (nv.TaiKhoan || "").toLowerCase().includes(tu_khoa_dang_loc);

        return dung_chuc_vu && dung_tu_khoa;
    });

    if (ket_qua_da_loc.length === 0) {
        than_bang_hien_tai.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:#666;">Không có nhân viên phù hợp.</td></tr>`;
        return;
    }

    than_bang_hien_tai.innerHTML = ket_qua_da_loc
        .map(nv => `
            <tr>
                <td><strong>${thoat_ky_tu_html(nv.MaNS)}</strong></td>
                <td>${thoat_ky_tu_html(nv.HoTen)}</td>
                <td>${thoat_ky_tu_html(nv.SDT || "-")}</td>
                <td>${thoat_ky_tu_html(nv.Email || "-")}</td>
                <td>${thoat_ky_tu_html(nv.ChucVu || "-")}</td>
                <td>${lay_nhan_trang_thai_nhan_vien(nv.TrangThai)}</td>
                <td>${thoat_ky_tu_html(nv.TaiKhoan || "-")}</td>
                <td>
                    <div class="hanh_dong_hang">
                        <button type="button" class="nut_bieu_tuong_tron xac_nhan" title="Lập phiếu lương tháng này" onclick="mo_bang_luong_cho_nhan_vien('${thoat_ky_tu_html(nv.MaNS)}')">
                            <i class="fas fa-calculator"></i>
                        </button>
                        <button type="button" class="nut_bieu_tuong_tron" title="Sửa nhân viên" onclick="sua_nhan_vien('${thoat_ky_tu_html(nv.MaNS)}')">
                            <i class="fas fa-pen"></i>
                        </button>
                        <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa nhân viên" onclick="xoa_nhan_vien('${thoat_ky_tu_html(nv.MaNS)}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `)
        .join("");
}

function hien_thi_bang_luong(tu_khoa_dang_loc) {
    const than_bang_hien_tai = document.getElementById("than_bang_luong");
    if (!than_bang_hien_tai) return;

    const thang_duoc_chon = lay_thang_da_chon();

    const ket_qua_da_loc = danh_sach_bang_luong.filter(bl => {
        const nhan_su_hien_tai = lay_thong_tin_nhan_vien(bl.MaNS);
        const ten_nhan_su = (nhan_su_hien_tai ? nhan_su_hien_tai.HoTen || "" : "").toLowerCase();
        const chuc_vu = (nhan_su_hien_tai ? nhan_su_hien_tai.ChucVu || "" : "").toLowerCase();
        const dung_ky_luong = dung_thang_nam(bl, thang_duoc_chon);
        const dung_tu_khoa =
            !tu_khoa_dang_loc ||
            (bl.MaLuong || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (bl.MaNS || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            ten_nhan_su.includes(tu_khoa_dang_loc) ||
            chuc_vu.includes(tu_khoa_dang_loc);

        return dung_ky_luong && dung_tu_khoa;
    });

    if (ket_qua_da_loc.length === 0) {
        than_bang_hien_tai.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:#666;">Chưa có phiếu lương phù hợp trong tháng đã chọn.</td></tr>`;
        return;
    }

    than_bang_hien_tai.innerHTML = ket_qua_da_loc
        .map(bl => {
            const nhan_su = lay_thong_tin_nhan_vien(bl.MaNS);

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(bl.MaLuong)}</strong></td>
                    <td>${thoat_ky_tu_html(bl.MaNS)}${nhan_su ? ` - ${thoat_ky_tu_html(nhan_su.HoTen)}` : ""}</td>
                    <td>${thoat_ky_tu_html(bl.Thang)} / ${thoat_ky_tu_html(bl.Nam)}</td>
                    <td>${thoat_ky_tu_html(dinh_dang_tien_vnd(bl.LuongCoBan))}</td>
                    <td>${thoat_ky_tu_html(dinh_dang_tien_vnd(bl.Thuong))}</td>
                    <td>${thoat_ky_tu_html(dinh_dang_tien_vnd(bl.KhauTru))}</td>
                    <td><span class="chu_so_tien">${thoat_ky_tu_html(dinh_dang_tien_vnd(bl.TongLinh))}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa phiếu lương" onclick="sua_bang_luong('${thoat_ky_tu_html(bl.MaLuong)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa phiếu lương" onclick="xoa_bang_luong('${thoat_ky_tu_html(bl.MaLuong)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}




function mo_hop_thoai_nhan_vien(nhan_su_hien_tai = null) {
    document.getElementById("tieu_de_hop_thoai_nhan_vien").textContent = nhan_su_hien_tai
        ? `Cập nhật nhân viên ${nhan_su_hien_tai.MaNS}`
        : "Thêm nhân viên mới";
    document.getElementById("dang_sua_ma_nv").value = nhan_su_hien_tai ? nhan_su_hien_tai.MaNS : "";

    const o_nhap_ma = document.getElementById("nv_ma_nv");
    o_nhap_ma.value = nhan_su_hien_tai ? nhan_su_hien_tai.MaNS : tao_ma_tiep_theo("NS", danh_sach_nhan_vien, "MaNS", 2);
    o_nhap_ma.readOnly = Boolean(nhan_su_hien_tai);

    document.getElementById("nv_trang_thai").value = nhan_su_hien_tai ? nhan_su_hien_tai.TrangThai : "Đang làm việc";
    document.getElementById("nv_ho_ten").value = nhan_su_hien_tai ? nhan_su_hien_tai.HoTen : "";
    document.getElementById("nv_so_dien_thoai").value = nhan_su_hien_tai ? nhan_su_hien_tai.SDT : "";
    document.getElementById("nv_chuc_vu").value = nhan_su_hien_tai ? nhan_su_hien_tai.ChucVu : "Kỹ thuật viên";
    document.getElementById("nv_tai_khoan").value = nhan_su_hien_tai ? nhan_su_hien_tai.TaiKhoan || "" : "";
    document.getElementById("nv_email").value = nhan_su_hien_tai ? nhan_su_hien_tai.Email || "" : "";

    if (document.getElementById("hop_thoai_nhan_vien")) document.getElementById("hop_thoai_nhan_vien").classList.add("dang_mo");
}

function dong_hop_thoai_nhan_vien() {
    if (document.getElementById("hop_thoai_nhan_vien")) document.getElementById("hop_thoai_nhan_vien").classList.remove("dang_mo");
}

function do_danh_sach_nhan_vien(ma_ns_duoc_chon = "") {
    const select = document.getElementById("bl_ma_nv");
    if (!select) return;

    select.innerHTML = danh_sach_nhan_vien
        .map(nv => `<option value="${thoat_ky_tu_html(nv.MaNS)}">${thoat_ky_tu_html(nv.MaNS)} - ${thoat_ky_tu_html(nv.HoTen)} (${thoat_ky_tu_html(nv.ChucVu)})</option>`)
        .join("");

    if (ma_ns_duoc_chon) select.value = ma_ns_duoc_chon;
}

function cap_nhat_xem_truoc_luong() {
    const o_luong_co_ban = document.getElementById("bl_luong_co_ban");
    const o_tien_thuong = document.getElementById("bl_thuong");
    const o_khau_tru = document.getElementById("bl_khau_tru");
    const du_lieu_luong = {
        LuongCoBan: o_luong_co_ban ? o_luong_co_ban.value : undefined,
        Thuong: o_tien_thuong ? o_tien_thuong.value : undefined,
        KhauTru: o_khau_tru ? o_khau_tru.value : undefined
    };
    document.getElementById("thuc_linh_bang_luong").textContent = dinh_dang_tien_vnd(tinh_tong_linh(du_lieu_luong));
}

function mo_hop_thoai_bang_luong(bang_luong = null, ma_ns_duoc_chon = "") {
    if (danh_sach_nhan_vien.length === 0) {
        alert("Vui lòng thêm nhân sự trước khi lập bảng lương.");
        return;
    }

    const thang_mac_dinh = lay_thang_da_chon().split("-");
    document.getElementById("tieu_de_hop_thoai_bang_luong").textContent = bang_luong
        ? `Cập nhật bảng lương ${bang_luong.MaLuong}`
        : "Tạo bảng lương";
    document.getElementById("dang_sua_ma_bl").value = bang_luong ? bang_luong.MaLuong : "";

    const o_nhap_ma_luong = document.getElementById("bl_ma_bl");
    o_nhap_ma_luong.value = bang_luong ? bang_luong.MaLuong : tao_ma_tiep_theo("LUONG", danh_sach_bang_luong, "MaLuong", 3);
    o_nhap_ma_luong.readOnly = Boolean(bang_luong);
    const ma_ns = bang_luong ? bang_luong.MaNS : (ma_ns_duoc_chon || danh_sach_nhan_vien[0].MaNS);
    do_danh_sach_nhan_vien(ma_ns);
    document.getElementById("bl_thang_so").value = bang_luong ? bang_luong.Thang : Number(thang_mac_dinh[1]);
    document.getElementById("bl_nam").value = bang_luong ? bang_luong.Nam : Number(thang_mac_dinh[0]);
    document.getElementById("bl_luong_co_ban").value = bang_luong ? bang_luong.LuongCoBan : 0;
    document.getElementById("bl_thuong").value = bang_luong ? bang_luong.Thuong : 0;
    document.getElementById("bl_khau_tru").value = bang_luong ? bang_luong.KhauTru : 0;
    cap_nhat_xem_truoc_luong();
    if (document.getElementById("hop_thoai_bang_luong")) document.getElementById("hop_thoai_bang_luong").classList.add("dang_mo");
}

function dong_hop_thoai_bang_luong() {
    if (document.getElementById("hop_thoai_bang_luong")) document.getElementById("hop_thoai_bang_luong").classList.remove("dang_mo");
}

window.mo_bang_luong_cho_nhan_vien = function (MaNS) {
    mo_hop_thoai_bang_luong(null, MaNS);
};

window.sua_nhan_vien = function (MaNS) {
    const ban_ghi_tim_thay = lay_thong_tin_nhan_vien(MaNS);
    if (ban_ghi_tim_thay) mo_hop_thoai_nhan_vien(ban_ghi_tim_thay);
};

window.xoa_nhan_vien = function (MaNS) {
    const co_bang_luong = danh_sach_bang_luong.some(bl => bl.MaNS === MaNS);
    const msg = co_bang_luong
        ? `Nhân viên ${MaNS} đang có phiếu lương liên kết. Xác nhận xóa nhân viên và các phiếu lương của họ?`
        : `Xóa nhân viên ${MaNS}?`;
    if (!confirm(msg)) return;

    danh_sach_nhan_vien = danh_sach_nhan_vien.filter(nv => nv.MaNS !== MaNS);
    danh_sach_bang_luong = danh_sach_bang_luong.filter(bl => bl.MaNS !== MaNS);
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
};

window.sua_bang_luong = function (MaLuong) {
    const ban_ghi_tim_thay = danh_sach_bang_luong.find(bl => bl.MaLuong === MaLuong);
    if (ban_ghi_tim_thay) mo_hop_thoai_bang_luong(ban_ghi_tim_thay);
};

window.xoa_bang_luong = function (MaLuong) {
    if (!confirm(`Xóa phiếu lương ${MaLuong}?`)) return;
    danh_sach_bang_luong = danh_sach_bang_luong.filter(bl => bl.MaLuong !== MaLuong);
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

    const trang_hien_tai = window.location.pathname.split("/").pop() || "QL_NhanVien.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(function (lien_ket_tai_tep) {
        lien_ket_tai_tep.classList.toggle("dang_chon", lien_ket_tai_tep.dataset.page === trang_hien_tai);
    });

    const nut_mo_thanh_ben = document.getElementById("nut_mo_thanh_ben");
    const nut_dong_thanh_ben = document.getElementById("nut_dong_thanh_ben");
    const nut_dang_xuat = document.getElementById("nut_dang_xuat");
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const vung_ten_quan_tri = document.getElementById("ten_hien_thi_qt");

    if (o_tim_kiem) {
        o_tim_kiem.placeholder = "Tìm mã NV, họ tên, SĐT, chức vụ, mã phiếu lương...";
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

    const bo_loc_thang = document.getElementById("loc_thang_bang_luong");
    if (bo_loc_thang) {
        bo_loc_thang.value = THANG_HIEN_TAI;
        bo_loc_thang.addEventListener("change", hien_thi_cac_bang);
    }

    hien_thi_cac_bang();

    if (document.getElementById("nut_mo_them_nhan_vien")) document.getElementById("nut_mo_them_nhan_vien").addEventListener("click", function () { mo_hop_thoai_nhan_vien(); });
    if (document.getElementById("nut_dong_hop_thoai_nhan_vien")) document.getElementById("nut_dong_hop_thoai_nhan_vien").addEventListener("click", dong_hop_thoai_nhan_vien);
    if (document.getElementById("nut_huy_hop_thoai_nhan_vien")) document.getElementById("nut_huy_hop_thoai_nhan_vien").addEventListener("click", dong_hop_thoai_nhan_vien);

    if (document.getElementById("nut_mo_tao_bang_luong")) document.getElementById("nut_mo_tao_bang_luong").addEventListener("click", function () { mo_hop_thoai_bang_luong(); });
    if (document.getElementById("nut_dong_hop_thoai_bang_luong")) document.getElementById("nut_dong_hop_thoai_bang_luong").addEventListener("click", dong_hop_thoai_bang_luong);
    if (document.getElementById("nut_huy_hop_thoai_bang_luong")) document.getElementById("nut_huy_hop_thoai_bang_luong").addEventListener("click", dong_hop_thoai_bang_luong);

    if (document.getElementById("hop_thoai_nhan_vien")) document.getElementById("hop_thoai_nhan_vien").addEventListener("click", function (su_kien_ngan) {
        if (su_kien_ngan.target.id === "hop_thoai_nhan_vien") dong_hop_thoai_nhan_vien();
    });
    if (document.getElementById("hop_thoai_bang_luong")) document.getElementById("hop_thoai_bang_luong").addEventListener("click", function (su_kien_ngan) {
        if (su_kien_ngan.target.id === "hop_thoai_bang_luong") dong_hop_thoai_bang_luong();
    });

    if (document.getElementById("nv_so_dien_thoai")) document.getElementById("nv_so_dien_thoai").addEventListener("input", function (su_kien_ngan) {
        su_kien_ngan.target.value = su_kien_ngan.target.value.replace(/\D/g, "");
    });

    ["bl_luong_co_ban", "bl_thuong", "bl_khau_tru"].forEach(function (ma_id) {
        const o_nhap = document.getElementById(ma_id);
        if (o_nhap) o_nhap.addEventListener("input", cap_nhat_xem_truoc_luong);
    });

    document.querySelectorAll("#loc_chuc_vu_nhan_vien .nut_loc").forEach(function (btn) {
        btn.addEventListener("click", function () {
            document.querySelectorAll("#loc_chuc_vu_nhan_vien .nut_loc").forEach(function (b) { b.classList.remove("dang_chon"); });
            btn.classList.add("dang_chon");
            bo_loc_chuc_vu = btn.dataset.role || "all";
            hien_thi_cac_bang();
        });
    });

    if (document.getElementById("bieu_mau_nhan_vien")) document.getElementById("bieu_mau_nhan_vien").addEventListener("submit", function (su_kien_ngan) {
        su_kien_ngan.preventDefault();
        const SDT = document.getElementById("nv_so_dien_thoai").value.trim();
        if (!/^0\d{9,10}$/.test(SDT)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("nv_so_dien_thoai").focus();
            return;
        }

        const ma_ns_dang_sua = document.getElementById("dang_sua_ma_nv").value;
        const ma_ns = document.getElementById("nv_ma_nv").value.trim().toUpperCase();
        const tai_khoan = document.getElementById("nv_tai_khoan").value.trim();
        if (!ma_ns_dang_sua && danh_sach_nhan_vien.some(nhan_su => nhan_su.MaNS === ma_ns)) {
            alert(`Mã nhân sự ${ma_ns} đã tồn tại.`);
            return;
        }

        if (tai_khoan && danh_sach_nhan_vien.some(nhan_su => nhan_su.TaiKhoan === tai_khoan && nhan_su.MaNS !== ma_ns_dang_sua)) {
            alert(`Tài khoản ${tai_khoan} đã được sử dụng.`);
            return;
        }

        const du_lieu_nhan_su = {
            MaNS: ma_ns,
            HoTen: document.getElementById("nv_ho_ten").value.trim(),
            SDT: SDT,
            Email: document.getElementById("nv_email").value.trim(),
            ChucVu: document.getElementById("nv_chuc_vu").value,
            TrangThai: document.getElementById("nv_trang_thai").value,
            TaiKhoan: tai_khoan || null
        };

        if (ma_ns_dang_sua) {
            danh_sach_nhan_vien = danh_sach_nhan_vien.map(nhan_su => (nhan_su.MaNS === ma_ns_dang_sua ? du_lieu_nhan_su : nhan_su));
        } else {
            danh_sach_nhan_vien.unshift(du_lieu_nhan_su);
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_nhan_vien();
    });

    if (document.getElementById("bieu_mau_bang_luong")) document.getElementById("bieu_mau_bang_luong").addEventListener("submit", function (su_kien_ngan) {
        su_kien_ngan.preventDefault();
        const ma_luong_dang_sua = document.getElementById("dang_sua_ma_bl").value;
        const ma_luong = document.getElementById("bl_ma_bl").value.trim().toUpperCase();

        if (!ma_luong_dang_sua && danh_sach_bang_luong.some(bang_luong => bang_luong.MaLuong === ma_luong)) {
            alert(`Mã lương ${ma_luong} đã tồn tại.`);
            return;
        }

        const du_lieu_luong = {
            MaLuong: ma_luong,
            MaNS: document.getElementById("bl_ma_nv").value,
            Thang: Number(document.getElementById("bl_thang_so").value),
            Nam: Number(document.getElementById("bl_nam").value),
            LuongCoBan: Math.max(0, Number(document.getElementById("bl_luong_co_ban").value) || 0),
            Thuong: Math.max(0, Number(document.getElementById("bl_thuong").value) || 0),
            KhauTru: Math.max(0, Number(document.getElementById("bl_khau_tru").value) || 0)
        };
        du_lieu_luong.TongLinh = tinh_tong_linh(du_lieu_luong);

        if (ma_luong_dang_sua) {
            danh_sach_bang_luong = danh_sach_bang_luong.map(bang_luong => (bang_luong.MaLuong === ma_luong_dang_sua ? du_lieu_luong : bang_luong));
        } else {
            danh_sach_bang_luong.unshift(du_lieu_luong);
        }

        const bo_loc_thang = document.getElementById("loc_thang_bang_luong");
        if (bo_loc_thang && du_lieu_luong.Thang && du_lieu_luong.Nam) {
            bo_loc_thang.value = `${du_lieu_luong.Nam}-${String(du_lieu_luong.Thang).padStart(2, "0")}`;
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_bang_luong();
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
