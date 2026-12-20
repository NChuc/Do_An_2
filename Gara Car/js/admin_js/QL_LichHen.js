const KHOA_LUU_TRU_LICH_HEN = "autogara_lichhen";
const KHOA_LUU_TRU_TIEP_NHAN = "autogara_phieutiepnhan";
const KHOA_LUU_TRU_NHAN_SU = "autogara_nhanvien";

const danh_sach_nhan_su_mac_dinh = [
    { maNV: "NV01", hoTen: "Nguyễn Thành Đạt", chucVu: "Quản lý" },
    { maNV: "NV02", hoTen: "Trần Văn Kiên", chucVu: "Kỹ thuật viên" },
    { maNV: "NV03", hoTen: "Lê Minh Quân", chucVu: "Kỹ thuật viên" }
];

const danh_sach_dich_vu_mac_dinh = [
    "Rửa xe chi tiết (Detailing)",
    "Dán phim cách nhiệt 3M Crystalline",
    "Vệ sinh nội thất toàn diện",
    "Phủ Ceramic Pro 9H",
    "Vệ sinh khoang máy hơi nước nóng",
    "Tẩy ố mốc kính xe",
    "Độ cửa hít tự động"
];

const danh_sach_lich_hen_mac_dinh = [{
        maLich: "LH001",
        hoTen: "Nguyễn Minh Tuấn",
        sdt: "0912345678",
        email: "tuan.nguyen@gmail.com",
        bienSo: "30H-482.19",
        dichVuChinh: "Dán phim cách nhiệt 3M Crystalline",
        dichVuPhu: "Rửa xe chi tiết (Detailing)",
        ngayHen: "2026-12-03",
        gioHen: "08:30",
        trangThai: "Đang thực hiện",
        ghiChu: "Khách yêu cầu dán gói kính lái chống chói."
    },
    {
        maLich: "LH002",
        hoTen: "Trần Thu Hà",
        sdt: "0987654321",
        email: "thuha.tran@gmail.com",
        bienSo: "29K-159.84",
        dichVuChinh: "Rửa xe chi tiết (Detailing)",
        dichVuPhu: "",
        ngayHen: "2026-12-03",
        gioHen: "09:45",
        trangThai: "Chờ xác nhận",
        ghiChu: "Khách đặt qua website, chờ gọi xác nhận khung giờ."
    },
    {
        maLich: "LH003",
        hoTen: "Lê Hoàng Nam",
        sdt: "0904556677",
        email: "hoangnam.le@gmail.com",
        bienSo: "89A-204.67",
        dichVuChinh: "Vệ sinh nội thất toàn diện",
        dichVuPhu: "Vệ sinh khoang máy hơi nước nóng",
        ngayHen: "2026-12-03",
        gioHen: "11:00",
        trangThai: "Hoàn tất",
        ghiChu: "Đã nghiệm thu và bàn giao xe lúc 14:30."
    },
    {
        maLich: "LH004",
        hoTen: "Phạm Quốc Bảo",
        sdt: "0936112233",
        email: "quocbao.pham@gmail.com",
        bienSo: "30G-771.05",
        dichVuChinh: "Tẩy ố mốc kính xe",
        dichVuPhu: "",
        ngayHen: "2026-12-04",
        gioHen: "14:00",
        trangThai: "Chờ xác nhận",
        ghiChu: "Kính lái bị ố nước mưa lâu ngày."
    },
    {
        maLich: "LH005",
        hoTen: "Đỗ Lan Hương",
        sdt: "0978998877",
        email: "lanhuong.do@gmail.com",
        bienSo: "15A-612.90",
        dichVuChinh: "Độ cửa hít tự động",
        dichVuPhu: "Phủ Ceramic Pro 9H",
        ngayHen: "2026-12-04",
        gioHen: "15:30",
        trangThai: "Đang thực hiện",
        ghiChu: "Đang lắp bộ cửa hít 4 cánh."
    }
];

const BANG_NHAN_TRANG_THAI = {
    "Chờ xác nhận": "trang_thai_cho",
    "Đang thực hiện": "trang_thai_dang_lam",
    "Hoàn tất": "trang_thai_hoan_tat",
    "Đã hủy": "trang_thai_da_huy"
};

const BANG_TRANG_THAI_KE_TIEP = {
    "Chờ xác nhận": "Đang thực hiện",
    "Đang thực hiện": "Hoàn tất"
};

let danh_sach_lich_hen = [];
let danh_sach_phieu_tiep_nhan = [];
let danh_sach_dich_vu = danh_sach_dich_vu_mac_dinh.slice();
let bo_loc_trang_thai_hien_tai = "all";
let ma_lich_hen_dang_xem = "";
let ma_lich_hen_dang_ban_giao = "";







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




function tai_du_lieu_lich_hen() {
    const du_lieu_da_luu = localStorage.getItem(KHOA_LUU_TRU_LICH_HEN);
    if (!du_lieu_da_luu) {
        danh_sach_lich_hen = danh_sach_lich_hen_mac_dinh.slice();
        luu_du_lieu_lich_hen();
        return;
    }

    try {
        const du_lieu_da_phan_tich = JSON.parse(du_lieu_da_luu);
        danh_sach_lich_hen = Array.isArray(du_lieu_da_phan_tich) ? du_lieu_da_phan_tich : danh_sach_lich_hen_mac_dinh.slice();
    } catch {
        danh_sach_lich_hen = danh_sach_lich_hen_mac_dinh.slice();
        luu_du_lieu_lich_hen();
    }
}




function luu_du_lieu_lich_hen() {
    localStorage.setItem(KHOA_LUU_TRU_LICH_HEN, JSON.stringify(danh_sach_lich_hen));
}




function tao_ma_lich_hen_moi() {
    let so_ma_lon_nhat = 0;
    for (let i = 0; i < danh_sach_lich_hen.length; i++) {
        const muc_du_lieu_hien_tai = danh_sach_lich_hen[i];
        const so_hien_tai = parseInt(String(muc_du_lieu_hien_tai.maLich || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(so_hien_tai) && so_hien_tai > so_ma_lon_nhat) {
            so_ma_lon_nhat = so_hien_tai;
        }
    }
    return `LH${String(so_ma_lon_nhat + 1).padStart(3, "0")}`;
}




function dinh_dang_ngay_hien_thi(chuoi_ngay_iso) {
    if (!chuoi_ngay_iso || !chuoi_ngay_iso.includes("-")) return chuoi_ngay_iso || "-";
    const [year, month, day] = chuoi_ngay_iso.split("-");
    return `${day}/${month}/${year}`;
}




function lay_html_nhan_trang_thai(trang_thai_xu_ly) {
    const lop_nhan_trang_thai = BANG_NHAN_TRANG_THAI[trang_thai_xu_ly] || "trang_thai_cho";
    return `<span class="nhan_trang_thai ${lop_nhan_trang_thai}">${thoat_ky_tu_html(trang_thai_xu_ly)}</span>`;
}




function tai_lua_chon_dich_vu() {
    return fetch("../data/dichvu.json")
        .then(function(ket_qua_http) {
            if (!ket_qua_http.ok) throw new Error("Không tải được danh sách dịch vụ");
            return ket_qua_http.json();
        })
        .then(function(du_lieu_nhan_duoc) {
            if (Array.isArray(du_lieu_nhan_duoc) && du_lieu_nhan_duoc.length > 0) {
                danh_sach_dich_vu = du_lieu_nhan_duoc.map(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.tenDV).filter(Boolean);
            }
        })
        .catch(function() {
            danh_sach_dich_vu = danh_sach_dich_vu_mac_dinh.slice();
        })
        .finally(function() {
            do_o_chon_dich_vu();
        });
}




function do_o_chon_dich_vu(selectedMain = "", selectedSub = "") {
    const o_chon_dich_vu_chinh = document.getElementById("lh_dich_vu_chinh");
    const o_chon_dich_vu_phu = document.getElementById("lh_dich_vu_phu");
    if (!o_chon_dich_vu_chinh || !o_chon_dich_vu_phu) return;

    const danh_sach_lua_chon = danh_sach_dich_vu.slice();
    [selectedMain, selectedSub].forEach(function(name) {
        if (name && !danh_sach_lua_chon.includes(name)) {
            danh_sach_lua_chon.push(name);
        }
    });

    o_chon_dich_vu_chinh.innerHTML = `<option value="">-- Chọn dịch vụ chính --</option>` +
        danh_sach_lua_chon.map(name => `<option value="${thoat_ky_tu_html(name)}">${thoat_ky_tu_html(name)}</option>`).join("");

    o_chon_dich_vu_phu.innerHTML = `<option value="">-- Không chọn --</option>` +
        danh_sach_lua_chon.map(name => `<option value="${thoat_ky_tu_html(name)}">${thoat_ky_tu_html(name)}</option>`).join("");

    if (selectedMain) o_chon_dich_vu_chinh.value = selectedMain;
    if (selectedSub) o_chon_dich_vu_phu.value = selectedSub;
}







function cap_nhat_chi_so_lich_hen() {
    let so_lich_cho_xac_nhan = 0;
    let so_lich_dang_thuc_hien = 0;
    let so_lich_hoan_tat = 0;
    for (let i = 0; i < danh_sach_lich_hen.length; i++) {
        const lich_hen = danh_sach_lich_hen[i];
        if (lich_hen.trangThai === "Chờ xác nhận") so_lich_cho_xac_nhan++;
        if (lich_hen.trangThai === "Đang thực hiện") so_lich_dang_thuc_hien++;
        if (lich_hen.trangThai === "Hoàn tất") so_lich_hoan_tat++;
    }

    document.getElementById("chi_so_tong_lich_hen").textContent = String(danh_sach_lich_hen.length);
    document.getElementById("chi_so_lich_cho_xac_nhan").textContent = String(so_lich_cho_xac_nhan);
    document.getElementById("chi_so_lich_dang_thuc_hien").textContent = String(so_lich_dang_thuc_hien);
    document.getElementById("chi_so_lich_hoan_tat").textContent = String(so_lich_hoan_tat);
}




function hien_thi_bang_lich_hen() {
    const than_bang_hien_tai = document.getElementById("than_bang_lich_hen");
    if (!than_bang_hien_tai) return;

    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const tu_khoa_dang_loc = (o_tim_kiem ? o_tim_kiem.value : "").trim().toLowerCase();

    const ket_qua_da_loc = danh_sach_lich_hen.filter(muc_du_lieu_hien_tai => {
        const khop_trang_thai = bo_loc_trang_thai_hien_tai === "all" || muc_du_lieu_hien_tai.trangThai === bo_loc_trang_thai_hien_tai;
        const khop_tu_khoa = !tu_khoa_dang_loc ||
            (muc_du_lieu_hien_tai.maLich || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (muc_du_lieu_hien_tai.hoTen || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (muc_du_lieu_hien_tai.sdt || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (muc_du_lieu_hien_tai.bienSo || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (muc_du_lieu_hien_tai.dichVuChinh || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (muc_du_lieu_hien_tai.dichVuPhu || "").toLowerCase().includes(tu_khoa_dang_loc);

        return khop_trang_thai && khop_tu_khoa;
    });

    if (ket_qua_da_loc.length === 0) {
        than_bang_hien_tai.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy lịch hẹn phù hợp.
                </td>
            </tr>
        `;
        cap_nhat_chi_so_lich_hen();
        return;
    }

    than_bang_hien_tai.innerHTML = ket_qua_da_loc
        .map(muc_du_lieu_hien_tai => {
            const trang_thai_ke_tiep = BANG_TRANG_THAI_KE_TIEP[muc_du_lieu_hien_tai.trangThai];
            const nut_cap_nhat_trang_thai = trang_thai_ke_tiep ?
                `<button type="button" class="nut_bieu_tuong_tron chuyen_buoc" title="Chuyển sang: ${thoat_ky_tu_html(trang_thai_ke_tiep)}" onclick="chuyen_buoc_lich_hen('${thoat_ky_tu_html(muc_du_lieu_hien_tai.maLich)}')">
                        <i class="fas fa-arrow-right"></i>
                   </button>` :
                "";
            const nut_lap_phieu_tiep_nhan = (muc_du_lieu_hien_tai.trangThai === "Đang thực hiện" || muc_du_lieu_hien_tai.trangThai === "Hoàn tất") ?
                `<button type="button" class="nut_bieu_tuong_tron" title="In phiếu bàn giao" onclick="mo_phieu_ban_giao('${thoat_ky_tu_html(muc_du_lieu_hien_tai.maLich)}')">
                        <i class="fas fa-print"></i>
                   </button>` :
                "";

            const noi_dung_html_dich_vu_phu = muc_du_lieu_hien_tai.dichVuPhu ?
                `<span class="thong_tin_phu">+ ${thoat_ky_tu_html(muc_du_lieu_hien_tai.dichVuPhu)}</span>` :
                "";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(muc_du_lieu_hien_tai.maLich)}</strong></td>
                    <td>
                        <div class="o_khach_hang">
                            <strong>${thoat_ky_tu_html(muc_du_lieu_hien_tai.hoTen)}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(muc_du_lieu_hien_tai.sdt)}</span>
                        </div>
                    </td>
                    <td><strong>${thoat_ky_tu_html(muc_du_lieu_hien_tai.bienSo)}</strong></td>
                    <td>
                        <div class="o_dich_vu">
                            <span>${thoat_ky_tu_html(muc_du_lieu_hien_tai.dichVuChinh)}</span>
                            ${noi_dung_html_dich_vu_phu}
                        </div>
                    </td>
                    <td>
                        <div class="o_thoi_gian">
                            <strong>${thoat_ky_tu_html(muc_du_lieu_hien_tai.gioHen || "--:--")}</strong>
                            <span class="thong_tin_phu">${thoat_ky_tu_html(dinh_dang_ngay_hien_thi(muc_du_lieu_hien_tai.ngayHen))}</span>
                        </div>
                    </td>
                    <td>${lay_html_nhan_trang_thai(muc_du_lieu_hien_tai.trangThai)}</td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem chi tiết" onclick="xem_chi_tiet_lich_hen('${thoat_ky_tu_html(muc_du_lieu_hien_tai.maLich)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${nut_cap_nhat_trang_thai}
                            ${nut_lap_phieu_tiep_nhan}
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa lịch hẹn" onclick="sua_lich_hen('${thoat_ky_tu_html(muc_du_lieu_hien_tai.maLich)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa lịch hẹn" onclick="xoa_lich_hen('${thoat_ky_tu_html(muc_du_lieu_hien_tai.maLich)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_chi_so_lich_hen();
}




function mo_hop_thoai_lich_hen(booking = null) {
    const hop_thoai_dang_mo = document.getElementById("hop_thoai_lich_hen");
    if (!hop_thoai_dang_mo) return;

    const ngay_hien_tai_iso = new Date().toISOString().split("T")[0];
    document.getElementById("tieu_de_hop_thoai_lich_hen").textContent = booking ?
        `Cập nhật lịch hẹn ${booking.maLich}` :
        "Tạo lịch hẹn mới";
    document.getElementById("dang_sua_ma_lich").value = booking ? booking.maLich : "";
    document.getElementById("lh_ho_ten").value = booking ? booking.hoTen : "";
    document.getElementById("lh_so_dien_thoai").value = booking ? booking.sdt : "";
    document.getElementById("lh_email").value = booking ? booking.email || "" : "";
    document.getElementById("lh_bien_so").value = booking ? booking.bienSo : "";
    do_o_chon_dich_vu(booking ? booking.dichVuChinh : "", booking ? booking.dichVuPhu || "" : "");
    document.getElementById("lh_ngay_hen").value = booking ? booking.ngayHen : ngay_hien_tai_iso;
    document.getElementById("lh_gio_hen").value = booking ? booking.gioHen : "09:00";
    document.getElementById("lh_trang_thai").value = booking ? booking.trangThai : "Chờ xác nhận";
    document.getElementById("lh_ghi_chu").value = booking ? booking.ghiChu || "" : "";

    hop_thoai_dang_mo.classList.add("dang_mo");
}

function dong_hop_thoai_lich_hen() {
    if (document.getElementById("hop_thoai_lich_hen")) document.getElementById("hop_thoai_lich_hen").classList.remove("dang_mo");
}

function dong_hop_thoai_chi_tiet() {
    if (document.getElementById("hop_thoai_chi_tiet")) document.getElementById("hop_thoai_chi_tiet").classList.remove("dang_mo");
}

function dong_phieu_ban_giao() {
    if (document.getElementById("hop_thoai_phieu_ban_giao")) document.getElementById("hop_thoai_phieu_ban_giao").classList.remove("dang_mo");
}

function tai_du_lieu_phieu_tiep_nhan() {
    try {
        const du_lieu_da_luu = localStorage.getItem(KHOA_LUU_TRU_TIEP_NHAN);
        const du_lieu_da_phan_tich = du_lieu_da_luu ? JSON.parse(du_lieu_da_luu) : [];
        danh_sach_phieu_tiep_nhan = Array.isArray(du_lieu_da_phan_tich) ? du_lieu_da_phan_tich : [];
    } catch {
        danh_sach_phieu_tiep_nhan = [];
    }
}

function luu_du_lieu_phieu_tiep_nhan() {
    localStorage.setItem(KHOA_LUU_TRU_TIEP_NHAN, JSON.stringify(danh_sach_phieu_tiep_nhan));
}

function tai_danh_sach_nhan_su() {
    try {
        const du_lieu_da_luu = localStorage.getItem(KHOA_LUU_TRU_NHAN_SU);
        const du_lieu_da_phan_tich = du_lieu_da_luu ? JSON.parse(du_lieu_da_luu) : null;
        if (Array.isArray(du_lieu_da_phan_tich) && du_lieu_da_phan_tich.length > 0) return du_lieu_da_phan_tich;
    } catch {

    }
    return danh_sach_nhan_su_mac_dinh;
}

function tao_ma_phieu_tiep_nhan() {
    let so_ma_lon_nhat = 0;
    for (let i = 0; i < danh_sach_phieu_tiep_nhan.length; i++) {
        const p = danh_sach_phieu_tiep_nhan[i];
        const so_hien_tai = parseInt(String(p.MaPhieu || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(so_hien_tai) && so_hien_tai > so_ma_lon_nhat) so_ma_lon_nhat = so_hien_tai;
    }
    return `PTN${String(so_ma_lon_nhat + 1).padStart(3, "0")}`;
}

function dinh_dang_ngay_gio_hien_tai() {
    const thoi_diem_hien_tai = new Date();

    function so_da_dinh_dang(n) {
        return String(n).padStart(2, "0");
    }
    return `${thoi_diem_hien_tai.getFullYear()}-${so_da_dinh_dang(thoi_diem_hien_tai.getMonth() + 1)}-${so_da_dinh_dang(thoi_diem_hien_tai.getDate())}T${so_da_dinh_dang(thoi_diem_hien_tai.getHours())}:${so_da_dinh_dang(thoi_diem_hien_tai.getMinutes())}`;
}




window.mo_phieu_ban_giao = function(maLich, showConfirmNotice = false) {
    const muc_du_lieu_hien_tai = danh_sach_lich_hen.find(b => b.maLich === maLich);
    if (!muc_du_lieu_hien_tai) return;

    tai_du_lieu_phieu_tiep_nhan();
    ma_lich_hen_dang_ban_giao = muc_du_lieu_hien_tai.maLich;

    let phieu = danh_sach_phieu_tiep_nhan.find(p => p.MaLH === muc_du_lieu_hien_tai.maLich);
    const danh_sach_nhan_su = tai_danh_sach_nhan_su();
    if (!phieu) {
        phieu = {
            MaPhieu: tao_ma_phieu_tiep_nhan(),
            MaLH: muc_du_lieu_hien_tai.maLich,
            MaNS: (danh_sach_nhan_su.length > 0 && danh_sach_nhan_su[0] ? danh_sach_nhan_su[0].maNV : "") || "NV01",
            TinhTrangXe: muc_du_lieu_hien_tai.ghiChu || "Xe nguyên vẹn khi tiếp nhận.",
            NgayNhan: dinh_dang_ngay_gio_hien_tai()
        };
        danh_sach_phieu_tiep_nhan.unshift(phieu);
        luu_du_lieu_phieu_tiep_nhan();
    }

    const phan_tu_thong_bao = document.getElementById("thong_bao_xac_nhan_lich");
    if (phan_tu_thong_bao) {
        if (showConfirmNotice) {
            phan_tu_thong_bao.innerHTML = `<i class="fas fa-circle-check"></i><span>Đã xác nhận lịch hẹn <strong>${thoat_ky_tu_html(muc_du_lieu_hien_tai.maLich)}</strong> cho khách hàng <strong>${thoat_ky_tu_html(muc_du_lieu_hien_tai.hoTen)}</strong> và chuyển sang trạng thái <strong>Đang thực hiện</strong>!</span>`;
            phan_tu_thong_bao.style.display = "flex";
        } else {
            phan_tu_thong_bao.style.display = "none";
            phan_tu_thong_bao.innerHTML = "";
        }
    }

    const cac_nhan_su = danh_sach_nhan_su.map(nv => `
        <option value="${thoat_ky_tu_html(nv.maNV)}" ${phieu.MaNS === nv.maNV ? "selected" : ""}>
            ${thoat_ky_tu_html(nv.maNV)} - ${thoat_ky_tu_html(nv.hoTen)}
        </option>
    `).join("");

    document.getElementById("tieu_de_phieu_ban_giao").textContent = `Phiếu bàn giao xe - ${phieu.MaPhieu}`;
    document.getElementById("noi_dung_phieu_ban_giao").innerHTML = `
        <div class="dau_phieu_ban_giao">
            <div>
                <h4>PHIẾU TIẾP NHẬN &amp; BÀN GIAO XE</h4>
                <span class="thong_tin_phu">Khách hàng: ${thoat_ky_tu_html(muc_du_lieu_hien_tai.hoTen)} (${thoat_ky_tu_html(muc_du_lieu_hien_tai.sdt)}) • Biển số: ${thoat_ky_tu_html(muc_du_lieu_hien_tai.bienSo)}</span>
            </div>
        </div>
        <div class="bieu_mau_hop_thoai">
            <div class="hang_bieu_mau">
                <div class="nhom_truong_nhap">
                    <label for="ptn_ma_phieu">Mã phiếu</label>
                    <input type="text" id="ptn_ma_phieu" value="${thoat_ky_tu_html(phieu.MaPhieu)}" readonly>
                </div>
                <div class="nhom_truong_nhap">
                    <label for="ptn_ma_lh">Mã lịch hẹn</label>
                    <input type="text" id="ptn_ma_lh" value="${thoat_ky_tu_html(phieu.MaLH)}" readonly>
                </div>
            </div>
            <div class="hang_bieu_mau">
                <div class="nhom_truong_nhap">
                    <label for="ptn_ma_ns">Nhân sự tiếp nhận</label>
                    <select id="ptn_ma_ns">${cac_nhan_su}</select>
                </div>
                <div class="nhom_truong_nhap">
                    <label for="ptn_ngay_nhan">Ngày nhận</label>
                    <input type="datetime-local" id="ptn_ngay_nhan" value="${thoat_ky_tu_html(phieu.NgayNhan)}">
                </div>
            </div>
            <div class="nhom_truong_nhap">
                <label for="ptn_tinh_trang_xe">Tình trạng xe</label>
                <textarea id="ptn_tinh_trang_xe" rows="3">${thoat_ky_tu_html(phieu.TinhTrangXe)}</textarea>
            </div>
        </div>
    `;

    dong_hop_thoai_chi_tiet();
    if (document.getElementById("hop_thoai_phieu_ban_giao")) document.getElementById("hop_thoai_phieu_ban_giao").classList.add("dang_mo");
};




window.xem_chi_tiet_lich_hen = function(maLich) {
        const muc_du_lieu_hien_tai = danh_sach_lich_hen.find(b => b.maLich === maLich);
        if (!muc_du_lieu_hien_tai) return;

        ma_lich_hen_dang_xem = muc_du_lieu_hien_tai.maLich;

        document.getElementById("tieu_de_chi_tiet").textContent = `Chi tiết lịch hẹn ${muc_du_lieu_hien_tai.maLich}`;
        const cac_trang_thai = ["Chờ xác nhận", "Đang thực hiện", "Hoàn tất", "Đã hủy"];

        document.getElementById("noi_dung_chi_tiet_lich_hen").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Khách hàng</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(muc_du_lieu_hien_tai.hoTen)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Số điện thoại</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(muc_du_lieu_hien_tai.sdt)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Email</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(muc_du_lieu_hien_tai.email || "Chưa cung cấp")}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Biển số xe</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(muc_du_lieu_hien_tai.bienSo)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Ngày &amp; giờ hẹn</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(muc_du_lieu_hien_tai.gioHen)} - ${thoat_ky_tu_html(dinh_dang_ngay_hien_thi(muc_du_lieu_hien_tai.ngayHen))}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Trạng thái hiện tại</span>
                <div>${lay_html_nhan_trang_thai(muc_du_lieu_hien_tai.trangThai)}</div>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Dịch vụ đăng ký</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(muc_du_lieu_hien_tai.dichVuChinh)}${muc_du_lieu_hien_tai.dichVuPhu ? ` + ${thoat_ky_tu_html(muc_du_lieu_hien_tai.dichVuPhu)}` : ""}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Ghi chú</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(muc_du_lieu_hien_tai.ghiChu || "Không có ghi chú")}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Cập nhật nhanh trạng thái</span>
                <div class="nut_doi_trang_thai_nhanh">
                    ${cac_trang_thai.map(st => `
                        <button type="button" class="nut_loc ${muc_du_lieu_hien_tai.trangThai === st ? "dang_chon" : ""}" onclick="dat_trang_thai_lich_hen('${thoat_ky_tu_html(muc_du_lieu_hien_tai.maLich)}', '${thoat_ky_tu_html(st)}')">
                            ${thoat_ky_tu_html(st)}
                        </button>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    if (document.getElementById("hop_thoai_chi_tiet")) document.getElementById("hop_thoai_chi_tiet").classList.add("dang_mo");
};

window.sua_lich_hen = function (maLich) {
    const ban_ghi_tim_thay = danh_sach_lich_hen.find(b => b.maLich === maLich);
    if (ban_ghi_tim_thay) mo_hop_thoai_lich_hen(ban_ghi_tim_thay);
};

function xac_nhan_chuyen_dang_thuc_hien(booking) {
    return confirm(
        `Xác nhận lịch hẹn ${booking.maLich} của khách hàng ${booking.hoTen} (${booking.bienSo}) và chuyển sang trạng thái "Đang thực hiện"?`
    );
}

window.chuyen_buoc_lich_hen = function (maLich) {
    const ban_ghi_tim_thay = danh_sach_lich_hen.find(b => b.maLich === maLich);
    if (!ban_ghi_tim_thay) return;
    const trang_thai_truoc_do = ban_ghi_tim_thay.trangThai;
    const trang_thai_ke_tiep = BANG_TRANG_THAI_KE_TIEP[trang_thai_truoc_do];
    if (!trang_thai_ke_tiep) return;

    if (trang_thai_truoc_do === "Chờ xác nhận" && trang_thai_ke_tiep === "Đang thực hiện") {
        if (!xac_nhan_chuyen_dang_thuc_hien(ban_ghi_tim_thay)) return;
    }

    ban_ghi_tim_thay.trangThai = trang_thai_ke_tiep;
    luu_du_lieu_lich_hen();
    hien_thi_bang_lich_hen();

    if (trang_thai_truoc_do === "Chờ xác nhận" && trang_thai_ke_tiep === "Đang thực hiện") {
        window.mo_phieu_ban_giao(ban_ghi_tim_thay.maLich, true);
    }
};

window.dat_trang_thai_lich_hen = function (maLich, newStatus) {
    const ban_ghi_tim_thay = danh_sach_lich_hen.find(b => b.maLich === maLich);
    if (!ban_ghi_tim_thay) return;
    const trang_thai_truoc_do = ban_ghi_tim_thay.trangThai;

    if (trang_thai_truoc_do === "Chờ xác nhận" && newStatus === "Đang thực hiện") {
        if (!xac_nhan_chuyen_dang_thuc_hien(ban_ghi_tim_thay)) return;
    }

    ban_ghi_tim_thay.trangThai = newStatus;
    luu_du_lieu_lich_hen();
    hien_thi_bang_lich_hen();

    if (trang_thai_truoc_do === "Chờ xác nhận" && newStatus === "Đang thực hiện") {
        window.mo_phieu_ban_giao(ban_ghi_tim_thay.maLich, true);
    } else {
        window.xem_chi_tiet_lich_hen(maLich);
    }
};

window.xoa_lich_hen = function (maLich) {
    if (!confirm(`Xóa lịch hẹn ${maLich}?`)) return;
    danh_sach_lich_hen = danh_sach_lich_hen.filter(b => b.maLich !== maLich);
    luu_du_lieu_lich_hen();
    hien_thi_bang_lich_hen();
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

    const trang_hien_tai = window.location.pathname.split("/").pop() || "QL_LichHen.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(function (lien_ket_tai_tep) {
        lien_ket_tai_tep.classList.toggle("dang_chon", lien_ket_tai_tep.dataset.page === trang_hien_tai);
    });

    const nut_mo_thanh_ben = document.getElementById("nut_mo_thanh_ben");
    const nut_dong_thanh_ben = document.getElementById("nut_dong_thanh_ben");
    const nut_dang_xuat = document.getElementById("nut_dang_xuat");
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const vung_ten_quan_tri = document.getElementById("ten_hien_thi_qt");

    if (o_tim_kiem) {
        o_tim_kiem.placeholder = "Tìm mã lịch, khách hàng, SĐT, biển số, dịch vụ...";
        o_tim_kiem.addEventListener("input", hien_thi_bang_lich_hen);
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
    tai_du_lieu_lich_hen();
    tai_lua_chon_dich_vu();
    hien_thi_bang_lich_hen();

    if (document.getElementById("nut_mo_them_lich_hen")) document.getElementById("nut_mo_them_lich_hen").addEventListener("click", function () { mo_hop_thoai_lich_hen(); });
    if (document.getElementById("nut_dong_hop_thoai_lich_hen")) document.getElementById("nut_dong_hop_thoai_lich_hen").addEventListener("click", dong_hop_thoai_lich_hen);
    if (document.getElementById("nut_huy_hop_thoai_lich_hen")) document.getElementById("nut_huy_hop_thoai_lich_hen").addEventListener("click", dong_hop_thoai_lich_hen);
    if (document.getElementById("nut_dong_hop_thoai_chi_tiet")) document.getElementById("nut_dong_hop_thoai_chi_tiet").addEventListener("click", dong_hop_thoai_chi_tiet);
    if (document.getElementById("nut_dong_chan_chi_tiet")) document.getElementById("nut_dong_chan_chi_tiet").addEventListener("click", dong_hop_thoai_chi_tiet);
    if (document.getElementById("nut_in_phieu_tu_chi_tiet")) document.getElementById("nut_in_phieu_tu_chi_tiet").addEventListener("click", function () {
        if (ma_lich_hen_dang_xem) window.mo_phieu_ban_giao(ma_lich_hen_dang_xem, false);
    });
    if (document.getElementById("nut_dong_phieu_ban_giao")) document.getElementById("nut_dong_phieu_ban_giao").addEventListener("click", dong_phieu_ban_giao);
    if (document.getElementById("nut_dong_chan_phieu_ban_giao")) document.getElementById("nut_dong_chan_phieu_ban_giao").addEventListener("click", dong_phieu_ban_giao);
    if (document.getElementById("nut_in_phieu_ban_giao")) document.getElementById("nut_in_phieu_ban_giao").addEventListener("click", function () {
        const o_ma_phieu = document.getElementById("ptn_ma_phieu");
        const o_ma_lich_hen = document.getElementById("ptn_ma_lh");
        const o_ma_ns = document.getElementById("ptn_ma_ns");
        const o_ngay_nhan = document.getElementById("ptn_ngay_nhan");
        const o_tinh_trang_xe = document.getElementById("ptn_tinh_trang_xe");
        const ma_phieu = o_ma_phieu ? o_ma_phieu.value.trim() : "";
        const ma_lich_hen = o_ma_lich_hen && o_ma_lich_hen.value.trim()
            ? o_ma_lich_hen.value.trim()
            : ma_lich_hen_dang_ban_giao;
        const ma_ns = o_ma_ns ? o_ma_ns.value || "" : "";
        const ngay_nhan = o_ngay_nhan ? o_ngay_nhan.value || "" : "";
        const tinh_trang_xe = o_tinh_trang_xe ? o_tinh_trang_xe.value.trim() || "" : "";

        const vi_tri = danh_sach_phieu_tiep_nhan.findIndex(p => p.MaLH === ma_lich_hen);
        const du_lieu_da_cap_nhat = {
            MaPhieu: ma_phieu,
            MaLH: ma_lich_hen,
            MaNS: ma_ns,
            TinhTrangXe: tinh_trang_xe,
            NgayNhan: ngay_nhan
        };
        if (vi_tri >= 0) {
            danh_sach_phieu_tiep_nhan[vi_tri] = du_lieu_da_cap_nhat;
        } else {
            danh_sach_phieu_tiep_nhan.unshift(du_lieu_da_cap_nhat);
        }
        luu_du_lieu_phieu_tiep_nhan();

        const phan_tu_thong_bao = document.getElementById("thong_bao_xac_nhan_lich");
        if (phan_tu_thong_bao) {
            phan_tu_thong_bao.innerHTML = `<i class="fas fa-circle-check"></i><span>Đã lưu và xuất thông báo in phiếu bàn giao <strong>${thoat_ky_tu_html(ma_phieu)}</strong> (Lịch hẹn: ${thoat_ky_tu_html(ma_lich_hen)}, Nhân sự: ${thoat_ky_tu_html(ma_ns)}) thành công!</span>`;
            phan_tu_thong_bao.style.display = "flex";
        }
        alert(`Đã in phiếu bàn giao ${ma_phieu}!\n- Mã lịch hẹn: ${ma_lich_hen}\n- Mã nhân sự: ${ma_ns}\n- Ngày nhận: ${ngay_nhan.replace("T", " ")}\n- Tình trạng xe: ${tinh_trang_xe}`);
    });

    if (document.getElementById("hop_thoai_lich_hen")) document.getElementById("hop_thoai_lich_hen").addEventListener("click", function (su_kien_ngan) {
        if (su_kien_ngan.target.id === "hop_thoai_lich_hen") dong_hop_thoai_lich_hen();
    });

    if (document.getElementById("hop_thoai_chi_tiet")) document.getElementById("hop_thoai_chi_tiet").addEventListener("click", function (su_kien_ngan) {
        if (su_kien_ngan.target.id === "hop_thoai_chi_tiet") dong_hop_thoai_chi_tiet();
    });

    if (document.getElementById("hop_thoai_phieu_ban_giao")) document.getElementById("hop_thoai_phieu_ban_giao").addEventListener("click", function (su_kien_ngan) {
        if (su_kien_ngan.target.id === "hop_thoai_phieu_ban_giao") dong_phieu_ban_giao();
    });

    if (document.getElementById("lh_so_dien_thoai")) document.getElementById("lh_so_dien_thoai").addEventListener("input", function (su_kien_ngan) {
        su_kien_ngan.target.value = su_kien_ngan.target.value.replace(/\D/g, "");
    });

    document.querySelectorAll("#nhom_loc_trang_thai .nut_loc").forEach(function (btn) {
        btn.addEventListener("click", function () {
            document.querySelectorAll("#nhom_loc_trang_thai .nut_loc").forEach(function (b) { b.classList.remove("dang_chon"); });
            btn.classList.add("dang_chon");
            bo_loc_trang_thai_hien_tai = btn.dataset.status || "all";
            hien_thi_bang_lich_hen();
        });
    });

    if (document.getElementById("bieu_mau_dat_lich")) document.getElementById("bieu_mau_dat_lich").addEventListener("submit", function (su_kien_ngan) {
        su_kien_ngan.preventDefault();

        const sdt = document.getElementById("lh_so_dien_thoai").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            document.getElementById("lh_so_dien_thoai").focus();
            return;
        }

        const ma_lich_dang_sua = document.getElementById("dang_sua_ma_lich").value;
        const lich_hen_da_co = ma_lich_dang_sua ? danh_sach_lich_hen.find(muc_du_lieu_hien_tai => muc_du_lieu_hien_tai.maLich === ma_lich_dang_sua) : null;
        const trang_thai_tiep_theo = document.getElementById("lh_trang_thai").value;
        const xac_nhan_tu_cho_xac_nhan = lich_hen_da_co !== null && lich_hen_da_co.trangThai === "Chờ xác nhận" && trang_thai_tiep_theo === "Đang thực hiện";

        if (xac_nhan_tu_cho_xac_nhan && !xac_nhan_chuyen_dang_thuc_hien(lich_hen_da_co)) {
            return;
        }

        const du_lieu_gui_di = {
            maLich: ma_lich_dang_sua || tao_ma_lich_hen_moi(),
            hoTen: document.getElementById("lh_ho_ten").value.trim(),
            sdt,
            email: document.getElementById("lh_email").value.trim(),
            bienSo: document.getElementById("lh_bien_so").value.trim().toUpperCase(),
            dichVuChinh: document.getElementById("lh_dich_vu_chinh").value,
            dichVuPhu: document.getElementById("lh_dich_vu_phu").value,
            ngayHen: document.getElementById("lh_ngay_hen").value,
            gioHen: document.getElementById("lh_gio_hen").value,
            trangThai: trang_thai_tiep_theo,
            ghiChu: document.getElementById("lh_ghi_chu").value.trim()
        };

        if (ma_lich_dang_sua) {
            danh_sach_lich_hen = danh_sach_lich_hen.map(muc_du_lieu_hien_tai => (muc_du_lieu_hien_tai.maLich === ma_lich_dang_sua ? payload : muc_du_lieu_hien_tai));
        } else {
            danh_sach_lich_hen.unshift(du_lieu_gui_di);
        }

        luu_du_lieu_lich_hen();
        hien_thi_bang_lich_hen();
        dong_hop_thoai_lich_hen();

        if (xac_nhan_tu_cho_xac_nhan) {
            window.mo_phieu_ban_giao(du_lieu_gui_di.maLich, true);
        }
    });

    document.addEventListener("click", function (su_kien_ngan) {
        const thanh_ben = document.getElementById("thanh_ben_qt");
        const nut_mo = document.getElementById("nut_mo_thanh_ben");
        if (thanh_ben && thanh_ben.classList.contains("dang_mo") && !thanh_ben.contains(su_kien_ngan.target) && (!nut_mo || !nut_mo.contains(su_kien_ngan.target))) {
            thanh_ben.classList.remove("dang_mo");
        }
    });

    window.addEventListener("storage", function (su_kien_ngan) {
        if (su_kien_ngan.key === KHOA_LUU_TRU_LICH_HEN) {
            tai_du_lieu_lich_hen();
            hien_thi_bang_lich_hen();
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