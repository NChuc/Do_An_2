const KHOA_LUU_TRU_KHUYEN_MAI = "autogara_khuyenmai";

const danh_sach_khuyen_mai_mac_dinh = [{
        MaKM: "KM-HE2026",
        TenKM: "Chào hè rực rỡ - Làm sạch không gian xe",
        PhanTramGiam: 15.0,
        NgayBatDau: "2026-05-01T08:00:00",
        NgayKetThuc: "2026-06-30T23:59:59",
        TrangThai: "Đã kết thúc"
    },
    {
        MaKM: "KM-T11",
        TenKM: "Chăm sóc xế yêu tháng 11",
        PhanTramGiam: 10.0,
        NgayBatDau: "2026-11-01T08:00:00",
        NgayKetThuc: "2026-11-30T23:59:59",
        TrangThai: "Đang diễn ra"
    },
    {
        MaKM: "KM-NEWBIE",
        TenKM: "Ưu đãi khách hàng lần đầu sử dụng dịch vụ",
        PhanTramGiam: 5.0,
        NgayBatDau: "2026-01-01T00:00:00",
        NgayKetThuc: "2026-12-31T23:59:59",
        TrangThai: "Đang diễn ra"
    },
    {
        MaKM: "KM-BLACKFRIDAY",
        TenKM: "Black Friday - Giảm sốc Phủ Ceramic",
        PhanTramGiam: 25.5,
        NgayBatDau: "2026-11-20T00:00:00",
        NgayKetThuc: "2026-11-30T23:59:59",
        TrangThai: "Đang diễn ra"
    },
    {
        MaKM: "KM-TET2027",
        TenKM: "Tân trang xế cưng - Đón Tết Đinh Mùi",
        PhanTramGiam: 20.0,
        NgayBatDau: "2026-12-15T08:00:00",
        NgayKetThuc: "2027-01-25T23:59:59",
        TrangThai: "Sắp diễn ra"
    }
];

const BANG_NHAN_TRANG_THAI = {
    "Đang diễn ra": "trang_thai_hoan_tat",
    "Sắp diễn ra": "trang_thai_cho",
    "Đã kết thúc": "trang_thai_da_ket_thuc"
};

const BANG_TRANG_THAI_KE_TIEP = {
    "Sắp diễn ra": "Đang diễn ra",
    "Đang diễn ra": "Đã kết thúc"
};

let danh_sach_khuyen_mai = [];
let bo_loc_trang_thai_hien_tai = "all";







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

function dinh_dang_ngay_vn(dateStr) {
    if (!dateStr) return "-";
    const phan_ngay = String(dateStr).split("T")[0];
    if (!phan_ngay.includes("-")) return dateStr;
    const [year, month, day] = phan_ngay.split("-");
    return `${day}/${month}/${year}`;
}

function chuyen_ngay_iso(dateStr) {
    if (!dateStr) return "";
    return String(dateStr).split("T")[0];
}

function chuan_hoa_khuyen_mai(muc_du_lieu_hien_tai) {
    return {
        MaKM: String(muc_du_lieu_hien_tai.MaKM || "").trim().toUpperCase(),
        TenKM: String(muc_du_lieu_hien_tai.TenKM || "").trim(),
        PhanTramGiam: Number(muc_du_lieu_hien_tai.PhanTramGiam) || 0,
        NgayBatDau: String(muc_du_lieu_hien_tai.NgayBatDau || ""),
        NgayKetThuc: String(muc_du_lieu_hien_tai.NgayKetThuc || ""),
        TrangThai: BANG_NHAN_TRANG_THAI[muc_du_lieu_hien_tai.TrangThai] ? muc_du_lieu_hien_tai.TrangThai : "Sắp diễn ra"
    };
}

function luu_kho_khuyen_mai() {
    localStorage.setItem(KHOA_LUU_TRU_KHUYEN_MAI, JSON.stringify(danh_sach_khuyen_mai));
}




function khoi_tao_du_lieu_khuyen_mai() {
    const du_lieu_da_luu = localStorage.getItem(KHOA_LUU_TRU_KHUYEN_MAI);
    if (du_lieu_da_luu !== null) {
        try {
            const du_lieu_da_phan_tich = JSON.parse(du_lieu_da_luu);
            if (Array.isArray(du_lieu_da_phan_tich)) {
                danh_sach_khuyen_mai = du_lieu_da_phan_tich.map(chuan_hoa_khuyen_mai);
                return Promise.resolve();
            }
        } catch {

        }
    }

    return fetch("../data/KhuyenMai.json")
        .then(function (ket_qua_http) {
            if (!ket_qua_http.ok) throw new Error("Không tải được ../data/KhuyenMai.json");
            return ket_qua_http.json();
        })
        .then(function (du_lieu_nhan_duoc) {
            danh_sach_khuyen_mai = Array.isArray(du_lieu_nhan_duoc) && du_lieu_nhan_duoc.length > 0 ?
                du_lieu_nhan_duoc.map(chuan_hoa_khuyen_mai) :
                danh_sach_khuyen_mai_mac_dinh.map(chuan_hoa_khuyen_mai);
            luu_kho_khuyen_mai();
        })
        .catch(function () {
            danh_sach_khuyen_mai = danh_sach_khuyen_mai_mac_dinh.map(chuan_hoa_khuyen_mai);
            luu_kho_khuyen_mai();
        });
}




function cap_nhat_chi_so_khuyen_mai() {
    const tong_gia_tri = danh_sach_khuyen_mai.length;
    let so_khuyen_mai_dang_dien_ra = 0;
    let so_khuyen_mai_sap_dien_ra = 0;
    let muc_giam_cao_nhat = 0;
    for (let i = 0; i < danh_sach_khuyen_mai.length; i++) {
        const khuyen_mai = danh_sach_khuyen_mai[i];
        if (khuyen_mai.TrangThai === "Đang diễn ra") so_khuyen_mai_dang_dien_ra++;
        if (khuyen_mai.TrangThai === "Sắp diễn ra") so_khuyen_mai_sap_dien_ra++;
        const phan_tram_giam = Number(khuyen_mai.PhanTramGiam) || 0;
        if (phan_tram_giam > muc_giam_cao_nhat) muc_giam_cao_nhat = phan_tram_giam;
    }

    document.getElementById("chi_so_tong_khuyen_mai").textContent = String(tong_gia_tri);
    document.getElementById("chi_so_km_dang_dien_ra").textContent = String(so_khuyen_mai_dang_dien_ra);
    document.getElementById("chi_so_km_sap_dien_ra").textContent = String(so_khuyen_mai_sap_dien_ra);
    document.getElementById("chi_so_muc_giam_cao_nhat").textContent = `${muc_giam_cao_nhat}%`;
}

function hien_thi_bang_khuyen_mai() {
    const than_bang_hien_tai = document.getElementById("than_bang_khuyen_mai");
    if (!than_bang_hien_tai) return;

    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const tu_khoa_dang_loc = (o_tim_kiem ? o_tim_kiem.value : "").trim().toLowerCase();

    const ket_qua_da_loc = danh_sach_khuyen_mai.filter(promo => {
        const khop_trang_thai = bo_loc_trang_thai_hien_tai === "all" || promo.TrangThai === bo_loc_trang_thai_hien_tai;
        const khop_tu_khoa = !tu_khoa_dang_loc ||
            (promo.MaKM || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (promo.TenKM || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            String(promo.PhanTramGiam).includes(tu_khoa_dang_loc) ||
            (promo.TrangThai || "").toLowerCase().includes(tu_khoa_dang_loc);
        return khop_trang_thai && khop_tu_khoa;
    });

    if (ket_qua_da_loc.length === 0) {
        than_bang_hien_tai.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy chương trình khuyến mãi phù hợp.
                </td>
            </tr>
        `;
        cap_nhat_chi_so_khuyen_mai();
        return;
    }

    than_bang_hien_tai.innerHTML = ket_qua_da_loc
        .map(promo => {
            const lop_trang_thai_hien_thi = BANG_NHAN_TRANG_THAI[promo.TrangThai] || "trang_thai_da_ket_thuc";
            const trang_thai_ke_tiep = BANG_TRANG_THAI_KE_TIEP[promo.TrangThai];
            const nut_cap_nhat_trang_thai = trang_thai_ke_tiep ?
                `<button type="button" class="nut_bieu_tuong_tron chuyen_buoc" title="Chuyển sang: ${thoat_ky_tu_html(trang_thai_ke_tiep)}" onclick="chuyen_buoc_khuyen_mai('${thoat_ky_tu_html(promo.MaKM)}')">
                        <i class="fas fa-arrow-right"></i>
                   </button>` :
                "";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(promo.MaKM)}</strong></td>
                    <td>
                        <div class="o_xep_chong">
                            <strong>${thoat_ky_tu_html(promo.TenKM)}</strong>
                        </div>
                    </td>
                    <td><span class="the_giam_gia">GIẢM ${thoat_ky_tu_html(promo.PhanTramGiam)}%</span></td>
                    <td>
                        <div class="o_xep_chong">
                            <span>Từ ${thoat_ky_tu_html(dinh_dang_ngay_vn(promo.NgayBatDau))}</span>
                            <span class="thong_tin_phu">Đến ${thoat_ky_tu_html(dinh_dang_ngay_vn(promo.NgayKetThuc))}</span>
                        </div>
                    </td>
                    <td><span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${thoat_ky_tu_html(promo.TrangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem chi tiết" onclick="xem_chi_tiet_khuyen_mai('${thoat_ky_tu_html(promo.MaKM)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${nut_cap_nhat_trang_thai}
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa khuyến mãi" onclick="sua_khuyen_mai('${thoat_ky_tu_html(promo.MaKM)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa khuyến mãi" onclick="xoa_khuyen_mai('${thoat_ky_tu_html(promo.MaKM)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_chi_so_khuyen_mai();
}

function mo_hop_thoai_khuyen_mai(promo = null) {
    const ngay_hien_tai_iso = new Date().toISOString().split("T")[0];
    document.getElementById("tieu_de_hop_thoai_khuyen_mai").textContent = promo ?
        `Cập nhật khuyến mãi ${promo.MaKM}` :
        "Tạo khuyến mãi mới";
    document.getElementById("dang_sua_ma_km").value = promo ? promo.MaKM : "";

    const o_nhap_ma = document.getElementById("km_ma_km");
    o_nhap_ma.value = promo ? promo.MaKM : `KM-${Math.floor(100 + Math.random() * 900)}`;
    o_nhap_ma.readOnly = Boolean(promo);

    document.getElementById("km_phan_tram").value = promo ? promo.PhanTramGiam : 10;
    document.getElementById("km_ten_km").value = promo ? promo.TenKM : "";
    document.getElementById("km_ngay_bat_dau").value = promo ? chuyen_ngay_iso(promo.NgayBatDau) : ngay_hien_tai_iso;
    document.getElementById("km_ngay_ket_thuc").value = promo ? chuyen_ngay_iso(promo.NgayKetThuc) : "";
    document.getElementById("km_trang_thai").value = promo ? promo.TrangThai : "Đang diễn ra";

    if (document.getElementById("hop_thoai_khuyen_mai")) document.getElementById("hop_thoai_khuyen_mai").classList.add("dang_mo");
}

function dong_hop_thoai_khuyen_mai() {
    if (document.getElementById("hop_thoai_khuyen_mai")) document.getElementById("hop_thoai_khuyen_mai").classList.remove("dang_mo");
}

function dong_hop_thoai_chi_tiet_khuyen_mai() {
    if (document.getElementById("hop_thoai_chi_tiet_khuyen_mai")) document.getElementById("hop_thoai_chi_tiet_khuyen_mai").classList.remove("dang_mo");
}

window.xem_chi_tiet_khuyen_mai = function(ma_km) {
        const promo = danh_sach_khuyen_mai.find(p => p.MaKM === ma_km);
        if (!promo) return;

        const lop_trang_thai_hien_thi = BANG_NHAN_TRANG_THAI[promo.TrangThai] || "trang_thai_da_ket_thuc";
        const cac_trang_thai = ["Đang diễn ra", "Sắp diễn ra", "Đã kết thúc"];

        document.getElementById("tieu_de_chi_tiet_khuyen_mai").textContent = `Chi tiết khuyến mãi ${promo.MaKM}`;
        document.getElementById("noi_dung_chi_tiet_khuyen_mai").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Tên chương trình</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(promo.TenKM)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mức ưu đãi</span>
                <span class="the_giam_gia">GIẢM ${thoat_ky_tu_html(promo.PhanTramGiam)}%</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Trạng thái hiện tại</span>
                <div><span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${thoat_ky_tu_html(promo.TrangThai)}</span></div>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Ngày bắt đầu</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(promo.NgayBatDau))}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Ngày kết thúc</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(promo.NgayKetThuc))}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Cập nhật nhanh trạng thái</span>
                <div class="nut_doi_trang_thai_nhanh">
                    ${cac_trang_thai.map(st => `
                        <button type="button" class="nut_loc ${promo.TrangThai === st ? "dang_chon" : ""}" onclick="dat_trang_thai_khuyen_mai('${thoat_ky_tu_html(promo.MaKM)}', '${thoat_ky_tu_html(st)}')">
                            ${thoat_ky_tu_html(st)}
                        </button>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    if (document.getElementById("hop_thoai_chi_tiet_khuyen_mai")) document.getElementById("hop_thoai_chi_tiet_khuyen_mai").classList.add("dang_mo");
};

window.dat_trang_thai_khuyen_mai = function (ma_km, newStatus) {
    const ban_ghi_tim_thay = danh_sach_khuyen_mai.find(p => p.MaKM === ma_km);
    if (!ban_ghi_tim_thay) return;

    ban_ghi_tim_thay.TrangThai = newStatus;
    luu_kho_khuyen_mai();
    hien_thi_bang_khuyen_mai();
    window.xem_chi_tiet_khuyen_mai(ma_km);
};

window.chuyen_buoc_khuyen_mai = function (ma_km) {
    const ban_ghi_tim_thay = danh_sach_khuyen_mai.find(p => p.MaKM === ma_km);
    if (!ban_ghi_tim_thay) return;
    const trang_thai_ke_tiep = BANG_TRANG_THAI_KE_TIEP[ban_ghi_tim_thay.TrangThai];
    if (!trang_thai_ke_tiep) return;

    ban_ghi_tim_thay.TrangThai = trang_thai_ke_tiep;
    luu_kho_khuyen_mai();
    hien_thi_bang_khuyen_mai();
};

window.sua_khuyen_mai = function (ma_km) {
    const ban_ghi_tim_thay = danh_sach_khuyen_mai.find(p => p.MaKM === ma_km);
    if (ban_ghi_tim_thay) mo_hop_thoai_khuyen_mai(ban_ghi_tim_thay);
};

window.xoa_khuyen_mai = function (ma_km) {
    if (!confirm(`Xóa chương trình khuyến mãi ${ma_km}?`)) return;
    danh_sach_khuyen_mai = danh_sach_khuyen_mai.filter(p => p.MaKM !== ma_km);
    luu_kho_khuyen_mai();
    hien_thi_bang_khuyen_mai();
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

    const trang_hien_tai = window.location.pathname.split("/").pop() || "QL_KhuyenMai.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(function (lien_ket_tai_tep) {
        lien_ket_tai_tep.classList.toggle("dang_chon", lien_ket_tai_tep.dataset.page === trang_hien_tai);
    });

    const nut_mo_thanh_ben = document.getElementById("nut_mo_thanh_ben");
    const nut_dong_thanh_ben = document.getElementById("nut_dong_thanh_ben");
    const nut_dang_xuat = document.getElementById("nut_dang_xuat");
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const vung_ten_quan_tri = document.getElementById("ten_hien_thi_qt");

    if (o_tim_kiem) {
        o_tim_kiem.placeholder = "Tìm mã KM, tên chương trình, mức giảm...";
        o_tim_kiem.addEventListener("input", hien_thi_bang_khuyen_mai);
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
    khoi_tao_du_lieu_khuyen_mai().then(function () {
        hien_thi_bang_khuyen_mai();
    });

    if (document.getElementById("nut_mo_them_khuyen_mai")) document.getElementById("nut_mo_them_khuyen_mai").addEventListener("click", function () { mo_hop_thoai_khuyen_mai(); });
    if (document.getElementById("nut_dong_hop_thoai_khuyen_mai")) document.getElementById("nut_dong_hop_thoai_khuyen_mai").addEventListener("click", dong_hop_thoai_khuyen_mai);
    if (document.getElementById("nut_huy_hop_thoai_khuyen_mai")) document.getElementById("nut_huy_hop_thoai_khuyen_mai").addEventListener("click", dong_hop_thoai_khuyen_mai);

    if (document.getElementById("nut_dong_chi_tiet_khuyen_mai")) document.getElementById("nut_dong_chi_tiet_khuyen_mai").addEventListener("click", dong_hop_thoai_chi_tiet_khuyen_mai);
    if (document.getElementById("nut_dong_chan_chi_tiet_km")) document.getElementById("nut_dong_chan_chi_tiet_km").addEventListener("click", dong_hop_thoai_chi_tiet_khuyen_mai);

    if (document.getElementById("hop_thoai_khuyen_mai")) document.getElementById("hop_thoai_khuyen_mai").addEventListener("click", function (su_kien_ngan) {
        if (su_kien_ngan.target.id === "hop_thoai_khuyen_mai") dong_hop_thoai_khuyen_mai();
    });
    if (document.getElementById("hop_thoai_chi_tiet_khuyen_mai")) document.getElementById("hop_thoai_chi_tiet_khuyen_mai").addEventListener("click", function (su_kien_ngan) {
        if (su_kien_ngan.target.id === "hop_thoai_chi_tiet_khuyen_mai") dong_hop_thoai_chi_tiet_khuyen_mai();
    });

    document.querySelectorAll("#nhom_loc_khuyen_mai .nut_loc").forEach(function (btn) {
        btn.addEventListener("click", function () {
            document.querySelectorAll("#nhom_loc_khuyen_mai .nut_loc").forEach(function (b) { b.classList.remove("dang_chon"); });
            btn.classList.add("dang_chon");
            bo_loc_trang_thai_hien_tai = btn.dataset.status || "all";
            hien_thi_bang_khuyen_mai();
        });
    });

    if (document.getElementById("bieu_mau_khuyen_mai")) document.getElementById("bieu_mau_khuyen_mai").addEventListener("submit", function (su_kien_ngan) {
        su_kien_ngan.preventDefault();

        const ma_km_dang_sua = document.getElementById("dang_sua_ma_km").value;
        const ma_km = document.getElementById("km_ma_km").value.trim().toUpperCase();
        const ngay_bat_dau = document.getElementById("km_ngay_bat_dau").value;
        const ngay_ket_thuc = document.getElementById("km_ngay_ket_thuc").value;
        const ty_le_giam = Number(document.getElementById("km_phan_tram").value);

        if (!ma_km_dang_sua && danh_sach_khuyen_mai.some(p => p.MaKM === ma_km)) {
            alert(`Mã khuyến mãi ${ma_km} đã tồn tại.`);
            return;
        }

        if (ngay_bat_dau && ngay_ket_thuc && ngay_ket_thuc < ngay_bat_dau) {
            alert("Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.");
            document.getElementById("km_ngay_ket_thuc").focus();
            return;
        }

        if (Number.isNaN(ty_le_giam) || ty_le_giam <= 0 || ty_le_giam > 100) {
            alert("Phần trăm giảm giá phải nằm trong khoảng từ 0.5% đến 100%.");
            return;
        }

        const du_lieu_gui_di = chuan_hoa_khuyen_mai({
            MaKM: ma_km,
            TenKM: document.getElementById("km_ten_km").value,
            PhanTramGiam: ty_le_giam,
            NgayBatDau: `${ngay_bat_dau}T08:00:00`,
            NgayKetThuc: `${ngay_ket_thuc}T23:59:59`,
            TrangThai: document.getElementById("km_trang_thai").value
        });

        if (ma_km_dang_sua) {
            danh_sach_khuyen_mai = danh_sach_khuyen_mai.map(p => (p.MaKM === ma_km_dang_sua ? du_lieu_gui_di : p));
        } else {
            danh_sach_khuyen_mai.unshift(du_lieu_gui_di);
        }

        luu_kho_khuyen_mai();
        hien_thi_bang_khuyen_mai();
        dong_hop_thoai_khuyen_mai();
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