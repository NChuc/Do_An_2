var danh_sach_lich_hen = [
    { MaLH: "LH001", HoTenKH: "Nguyễn Minh Tuấn", SDT: "0912345678", Gmail: "tuan.nguyen@example.com", BienSo: "30H-482.19", NgayHen: "2026-12-03", GioHen: "08:30", TrangThai: "Đã xác nhận", GhiChu: "Đã tiếp nhận xe." },
    { MaLH: "LH002", HoTenKH: "Trần Thu Hà", SDT: "0987654321", Gmail: "thu.ha@example.com", BienSo: "29K-159.84", NgayHen: "2026-12-03", GioHen: "09:45", TrangThai: "Chờ xác nhận", GhiChu: "" },
    { MaLH: "LH003", HoTenKH: "Lê Hoàng Nam", SDT: "0904556677", Gmail: "nam.le@example.com", BienSo: "89A-204.67", NgayHen: "2026-12-03", GioHen: "11:00", TrangThai: "Đã hoàn thành", GhiChu: "Đã bàn giao xe." },
    { MaLH: "LH004", HoTenKH: "Phạm Quốc Bảo", SDT: "0933557799", Gmail: "bao.pham@example.com", BienSo: "30G-771.05", NgayHen: "2026-12-03", GioHen: "14:00", TrangThai: "Chờ xác nhận", GhiChu: "" },
    { MaLH: "LH005", HoTenKH: "Đỗ Lan Hương", SDT: "0977665544", Gmail: "huong.do@example.com", BienSo: "15A-612.90", NgayHen: "2026-12-03", GioHen: "15:30", TrangThai: "Đã hủy", GhiChu: "Khách hàng xin hủy lịch." }
];

var bo_loc_trang_thai_hien_tai = "all";

function kiem_tra_dang_nhap_qt() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

function lay_class_nhan_trang_thai(trang_thai) {
    if (trang_thai === "Đã hoàn thành") return "trang_thai_hoan_tat";
    if (trang_thai === "Đã xác nhận") return "trang_thai_dang_lam";
    if (trang_thai === "Đã hủy") return "trang_thai_da_huy";
    return "trang_thai_cho";
}

function thoat_ky_tu_html(gia_tri) {
    return String(gia_tri || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function dinh_dang_ngay(ngay) {
    if (!ngay) return "-";

    var cac_phan_ngay = ngay.split("-");
    return cac_phan_ngay[2] + "/" + cac_phan_ngay[1] + "/" + cac_phan_ngay[0];
}

function hien_thi_lich_hen(cac_lich_hen) {
    var than_bang = document.getElementById("than_bang_lich_hen_gan_day");
    if (!than_bang) return;

    if (!cac_lich_hen || cac_lich_hen.length === 0) {
        than_bang.innerHTML = '<tr><td colspan="9" style="text-align:center;padding:28px;color:#666;">Không tìm thấy lịch hẹn phù hợp.</td></tr>';
        return;
    }

    var noi_dung = "";
    for (var i = 0; i < cac_lich_hen.length; i++) {
        var lich_hen = cac_lich_hen[i];
        noi_dung +=
            "<tr>" +
            "<td><strong>" + thoat_ky_tu_html(lich_hen.MaLH) + "</strong></td>" +
            "<td>" + thoat_ky_tu_html(lich_hen.HoTenKH) + "</td>" +
            "<td>" + thoat_ky_tu_html(lich_hen.SDT) + "</td>" +
            "<td>" + thoat_ky_tu_html(lich_hen.Gmail) + "</td>" +
            "<td>" + thoat_ky_tu_html(lich_hen.BienSo) + "</td>" +
            "<td>" + thoat_ky_tu_html(dinh_dang_ngay(lich_hen.NgayHen)) + "</td>" +
            "<td>" + thoat_ky_tu_html(lich_hen.GioHen) + "</td>" +
            '<td><span class="nhan_trang_thai ' + lay_class_nhan_trang_thai(lich_hen.TrangThai) + '">' +
            thoat_ky_tu_html(lich_hen.TrangThai) + "</span></td>" +
            "<td>" + thoat_ky_tu_html(lich_hen.GhiChu || "-") + "</td>" +
            "</tr>";
    }

    than_bang.innerHTML = noi_dung;
}

function loc_lich_hen() {
    var o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    var tu_khoa = "";

    if (o_tim_kiem) {
        tu_khoa = o_tim_kiem.value.trim().toLowerCase();
    }

    var ket_qua = [];
    for (var i = 0; i < danh_sach_lich_hen.length; i++) {
        var lich_hen = danh_sach_lich_hen[i];
        var dung_trang_thai = bo_loc_trang_thai_hien_tai === "all" ||
            lich_hen.TrangThai === bo_loc_trang_thai_hien_tai;
        var noi_dung_tim = [
            lich_hen.MaLH,
            lich_hen.HoTenKH,
            lich_hen.SDT,
            lich_hen.Gmail,
            lich_hen.BienSo,
            lich_hen.GhiChu
        ].join(" ").toLowerCase();
        var dung_tu_khoa = tu_khoa === "" || noi_dung_tim.indexOf(tu_khoa) !== -1;

        if (dung_trang_thai && dung_tu_khoa) {
            ket_qua.push(lich_hen);
        }
    }

    hien_thi_lich_hen(ket_qua);
}

function gan_su_kien_thanh_ben() {
    var thanh_ben = document.getElementById("thanh_ben_qt");
    var nut_mo = document.getElementById("nut_mo_thanh_ben");
    var nut_dong = document.getElementById("nut_dong_thanh_ben");
    var nut_dang_xuat = document.getElementById("nut_dang_xuat");
    var o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");

    if (nut_mo) {
        nut_mo.addEventListener("click", function(su_kien) {
            su_kien.stopPropagation();
            if (thanh_ben) thanh_ben.classList.add("dang_mo");
        });
    }

    if (nut_dong) {
        nut_dong.addEventListener("click", function() {
            if (thanh_ben) thanh_ben.classList.remove("dang_mo");
        });
    }

    if (nut_dang_xuat) {
        nut_dang_xuat.addEventListener("click", function() {
            localStorage.removeItem("isAdminLoggedIn");
            localStorage.removeItem("adminUsername");
            window.location.href = "DangNhap.html";
        });
    }

    if (o_tim_kiem) {
        o_tim_kiem.addEventListener("input", loc_lich_hen);
    }

    document.addEventListener("click", function(su_kien) {
        if (!thanh_ben || !thanh_ben.classList.contains("dang_mo")) return;
        if (thanh_ben.contains(su_kien.target)) return;
        if (nut_mo && nut_mo.contains(su_kien.target)) return;

        thanh_ben.classList.remove("dang_mo");
    });

    var cac_nut_loc = document.querySelectorAll("#nhom_loc_trang_thai .nut_loc");
    for (var i = 0; i < cac_nut_loc.length; i++) {
        cac_nut_loc[i].addEventListener("click", function() {
            for (var j = 0; j < cac_nut_loc.length; j++) {
                cac_nut_loc[j].classList.remove("dang_chon");
            }

            this.classList.add("dang_chon");
            bo_loc_trang_thai_hien_tai = this.getAttribute("data-status") || "all";
            loc_lich_hen();
        });
    }
}


function khoi_tao_dau_trang_qt() {
    var vung_dau_trang = document.getElementById("vung_dau_trang");
    var khung_chinh = document.getElementById("khung_chinh_qt");
    var thanh_ben = document.getElementById("thanh_ben_qt");
    var thanh_tren = null;

    if (vung_dau_trang) {
        thanh_tren = vung_dau_trang.querySelector(".thanh_tren_qt");
    }

    if (vung_dau_trang && khung_chinh && thanh_tren && thanh_ben) {
        khung_chinh.insertBefore(thanh_tren, khung_chinh.firstChild);
        vung_dau_trang.replaceWith(thanh_ben);
    }

    var trang_hien_tai = window.location.pathname.split("/").pop() || "dashboard.html";
    var cac_lien_ket = document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]");
    for (var i = 0; i < cac_lien_ket.length; i++) {
        cac_lien_ket[i].classList.toggle("dang_chon", cac_lien_ket[i].getAttribute("data-page") === trang_hien_tai);
    }

    var ten_admin = document.getElementById("ten_hien_thi_qt");
    var ten_admin_da_luu = localStorage.getItem("adminUsername");
    if (ten_admin && ten_admin_da_luu) {
        ten_admin.textContent = ten_admin_da_luu;
    }

    gan_su_kien_thanh_ben();
}

function tai_dau_trang_qt() {
    var vung_dau_trang = document.getElementById("vung_dau_trang");
    if (!vung_dau_trang) {
        khoi_tao_dau_trang_qt();
        return;
    }

    fetch("../includes/header_adm.html")
        .then(function(phan_hoi) {
            if (!phan_hoi.ok) {
                throw new Error("Không thể tải ../includes/header_adm.html");
            }
            return phan_hoi.text();
        })
        .then(function(ma_html) {
            vung_dau_trang.innerHTML = ma_html;
            khoi_tao_dau_trang_qt();
        })
        .catch(function(loi) {
            console.error("Lỗi tải header quản trị:", loi);
        });
}

document.addEventListener("DOMContentLoaded", function() {
    kiem_tra_dang_nhap_qt();
    hien_thi_lich_hen(danh_sach_lich_hen);
    tai_dau_trang_qt();
});