const KHOA_LUU_TRU_DICH_VU = "autogara_dichvu";

const danh_sach_dich_vu_mac_dinh = [{
        maDV: "DV01",
        tenDV: "Rửa xe chi tiết (Detailing)",
        hinhAnh: "images/do-xe-Vinfast-VF3.jpg",
        moTa: "Làm sạch sâu thân vỏ và nội thất cơ bản bằng quy trình chuẩn.",
        chiTietMoTa: "Sử dụng phương pháp rửa 3 xô để chống xước dăm. Quy trình bao gồm: ủ bọt tuyết làm mềm chất bẩn, cọ mâm lốp chi tiết, rửa bằng găng tay cừu, hút bụi nội thất và lau khô bằng khăn Microfiber màng mềm.",
        vatTuDiKem: ["Dung dịch Sonax", "Khăn Microfiber", "Cọ mềm chuyên dụng"],
        gia: 300000,
        trangThai: "Đang cung cấp"
    },
    {
        maDV: "DV02",
        tenDV: "Dán phim cách nhiệt 3M Crystalline",
        hinhAnh: "images/Do-den-tran-sao-cho-xe-o-to.jpg",
        moTa: "Cản tia UV 99%, chống nóng hiệu quả và bảo vệ sự riêng tư.",
        chiTietMoTa: "Thi công trong phòng kín máy lạnh để tránh bụi. Cắt phim bằng máy CNC chính xác tuyệt đối. Phim 3M quang học 200 lớp giúp loại bỏ năng lượng mặt trời tối đa.",
        vatTuDiKem: ["Cuộn phim 3M Crystalline", "Dung dịch vệ sinh kính", "Dụng cụ vuốt phim"],
        gia: 8500000,
        trangThai: "Đang cung cấp"
    },
    {
        maDV: "DV03",
        tenDV: "Vệ sinh nội thất toàn diện",
        hinhAnh: "images/doi-mau-noi-that-do-noi-that-xe-oto.jpg",
        moTa: "Phục hồi không gian khoang lái, khử mùi và diệt khuẩn.",
        chiTietMoTa: "Làm sạch trần nỉ, tapi cửa, taplo, dưỡng da ghế và xông hơi khử mùi sinh học.",
        vatTuDiKem: ["Dung dịch làm sạch 3M", "Kem dưỡng da ghế cao cấp", "Dung dịch xông màng sinh học"],
        gia: 1500000,
        trangThai: "Đang cung cấp"
    }
];

let danh_sach_dich_vu = [];
let bo_loc_hien_tai = "all";
let ma_dv_dang_xem = "";



function kiem_tra_dang_nhap_qt() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}

function thoat_ky_tu_html(gia_tri_dang_xu_ly) {
    return String((gia_tri_dang_xu_ly !== null && gia_tri_dang_xu_ly !== undefined ? gia_tri_dang_xu_ly : ""))
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function dinh_dang_tien_vnd(gia) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND"
    }).format(Number(gia) || 0);
}




function xu_ly_duong_dan_anh_qt(duong_dan_anh) {
    const duong_dan_da_lam_sach = String(duong_dan_anh || "").trim();
    if (!duong_dan_da_lam_sach) return "../images/banner.jpg";
    if (/^(https?:\/\/|\.\.\/|\/|data:)/i.test(duong_dan_da_lam_sach)) return duong_dan_da_lam_sach;
    return `../${duong_dan_da_lam_sach}`;
}

function chuan_hoa_dich_vu(muc_du_lieu_hien_tai) {
    return {
        maDV: String(muc_du_lieu_hien_tai.maDV || "").trim(),
        tenDV: String(muc_du_lieu_hien_tai.tenDV || "").trim(),
        hinhAnh: String(muc_du_lieu_hien_tai.hinhAnh || "images/banner.jpg").trim(),
        moTa: String(muc_du_lieu_hien_tai.moTa || "").trim(),
        chiTietMoTa: String(muc_du_lieu_hien_tai.chiTietMoTa || "").trim(),
        vatTuDiKem: Array.isArray(muc_du_lieu_hien_tai.vatTuDiKem)
            ? muc_du_lieu_hien_tai.vatTuDiKem.map(function(vat_tu) {
                return String(vat_tu).trim();
            }).filter(function(vat_tu) {
                return vat_tu !== "";
            })
            : [],
        gia: Number(muc_du_lieu_hien_tai.gia) || 0,
        trangThai: muc_du_lieu_hien_tai.trangThai === "Tạm ngưng" ? "Tạm ngưng" : "Đang hoạt động"
    };
}

function luu_kho_dich_vu() {
    localStorage.setItem(KHOA_LUU_TRU_DICH_VU, JSON.stringify(danh_sach_dich_vu));
}

function lay_hinh_anh_dich_vu(ma_dv) {
    for (let i = 0; i < danh_sach_dich_vu.length; i++) {
        if (danh_sach_dich_vu[i].maDV === ma_dv) {
            return danh_sach_dich_vu[i].hinhAnh || "images/banner.jpg";
        }
    }
    return "images/banner.jpg";
}

function khoi_tao_du_lieu_dich_vu() {
    const du_lieu_da_luu = localStorage.getItem(KHOA_LUU_TRU_DICH_VU);
    if (du_lieu_da_luu !== null) {
        try {
            const du_lieu_da_phan_tich = JSON.parse(du_lieu_da_luu);
            if (Array.isArray(du_lieu_da_phan_tich)) {
                danh_sach_dich_vu = du_lieu_da_phan_tich.map(chuan_hoa_dich_vu);
                return Promise.resolve();
            }
        } catch {

        }
    }

    return fetch("../data/dichvu.json")
        .then(ket_qua_http => {
            if (!ket_qua_http.ok) throw new Error("Không tải được ../data/dichvu.json");
            return ket_qua_http.json();
        })
        .then(du_lieu_nhan_duoc => {
            danh_sach_dich_vu = Array.isArray(du_lieu_nhan_duoc) && du_lieu_nhan_duoc.length > 0 ?
                du_lieu_nhan_duoc.map(chuan_hoa_dich_vu) :
                danh_sach_dich_vu_mac_dinh.map(chuan_hoa_dich_vu);
            luu_kho_dich_vu();
        })
        .catch(() => {
            danh_sach_dich_vu = danh_sach_dich_vu_mac_dinh.map(chuan_hoa_dich_vu);
            luu_kho_dich_vu();
        });
}

function tao_ma_dich_vu_moi() {
    let so_ma_lon_nhat = 0;
    danh_sach_dich_vu.forEach(muc_du_lieu_hien_tai => {
        const so_hien_tai = parseInt(String(muc_du_lieu_hien_tai.maDV || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(so_hien_tai) && so_hien_tai > so_ma_lon_nhat) so_ma_lon_nhat = so_hien_tai;
    });
    return `DV${String(so_ma_lon_nhat + 1).padStart(2, "0")}`;
}




function cap_nhat_chi_so_dich_vu() {
    const tong_gia_tri = danh_sach_dich_vu.length;
    const so_dich_vu_dang_hoat_dong = danh_sach_dich_vu.filter(s => s.trangThai === "Đang hoạt động").length;
    const so_dich_vu_tam_dung = tong_gia_tri - so_dich_vu_dang_hoat_dong;

    document.getElementById("chi_so_tong_dich_vu").textContent = String(tong_gia_tri);
    document.getElementById("chi_so_dich_vu_dang_cung_cap").textContent = String(so_dich_vu_dang_hoat_dong);
    document.getElementById("chi_so_dich_vu_tam_ngung").textContent = String(so_dich_vu_tam_dung);
}

function khop_bo_loc_gia_trang_thai(dich_vu_dang_xu_ly) {
    if (bo_loc_hien_tai === "active") return dich_vu_dang_xu_ly.trangThai === "Đang hoạt động";
    if (bo_loc_hien_tai === "paused") return dich_vu_dang_xu_ly.trangThai === "Tạm ngưng";
    return true;
}

function hien_thi_bang_dich_vu() {
    const than_bang_hien_tai = document.getElementById("than_bang_dich_vu");
    if (!than_bang_hien_tai) return;

    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    let tu_khoa_dang_loc = "";
    if (o_tim_kiem) {
        tu_khoa_dang_loc = o_tim_kiem.value.trim().toLowerCase();
    }

    const ket_qua_da_loc = danh_sach_dich_vu.filter(dich_vu_dang_xu_ly => {
        if (!khop_bo_loc_gia_trang_thai(dich_vu_dang_xu_ly)) return false;
        if (!tu_khoa_dang_loc) return true;

        return (
            (dich_vu_dang_xu_ly.maDV || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (dich_vu_dang_xu_ly.tenDV || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            (dich_vu_dang_xu_ly.moTa || "").toLowerCase().includes(tu_khoa_dang_loc)
        );
    });

    if (ket_qua_da_loc.length === 0) {
        than_bang_hien_tai.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 28px; color: #666;">
                    Không tìm thấy dịch vụ phù hợp.
                </td>
            </tr>
        `;
        cap_nhat_chi_so_dich_vu();
        return;
    }

    than_bang_hien_tai.innerHTML = ket_qua_da_loc
        .map(dich_vu_dang_xu_ly => {
            const lop_trang_thai_hien_thi = dich_vu_dang_xu_ly.trangThai === "Đang hoạt động" ? "trang_thai_hoan_tat" : "trang_thai_tam_ngung";

            const tieu_de_nut_chuyen_trang_thai = dich_vu_dang_xu_ly.trangThai === "Đang hoạt động" ? "Tạm ngưng dịch vụ" : "Mở lại dịch vụ";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(dich_vu_dang_xu_ly.maDV)}</strong></td>
                    <td><strong>${thoat_ky_tu_html(dich_vu_dang_xu_ly.tenDV)}</strong></td>
                    <td>${thoat_ky_tu_html(dich_vu_dang_xu_ly.moTa)}</td>
                    <td><span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${thoat_ky_tu_html(dich_vu_dang_xu_ly.trangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem chi tiết" onclick="xem_chi_tiet_dich_vu('${thoat_ky_tu_html(dich_vu_dang_xu_ly.maDV)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa dịch vụ" onclick="sua_dich_vu('${thoat_ky_tu_html(dich_vu_dang_xu_ly.maDV)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron chuyen_trang_thai" title="${tieu_de_nut_chuyen_trang_thai}" onclick="doi_trang_thai_dich_vu('${thoat_ky_tu_html(dich_vu_dang_xu_ly.maDV)}')">
                                <i class="fas fa-power-off"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa dịch vụ" onclick="xoa_dich_vu('${thoat_ky_tu_html(dich_vu_dang_xu_ly.maDV)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");

    cap_nhat_chi_so_dich_vu();
}

function mo_hop_thoai_them_dich_vu(dich_vu_dang_xu_ly = null) {
    document.getElementById("tieu_de_hop_thoai_dich_vu").textContent = dich_vu_dang_xu_ly ?
        `Cập nhật dịch vụ ${dich_vu_dang_xu_ly.maDV}` :
        "Thêm dịch vụ mới";
    document.getElementById("dang_sua_ma_dv").value = dich_vu_dang_xu_ly ? dich_vu_dang_xu_ly.maDV : "";

    const o_nhap_ma = document.getElementById("dv_ma_dv");
    o_nhap_ma.value = dich_vu_dang_xu_ly ? dich_vu_dang_xu_ly.maDV : tao_ma_dich_vu_moi();
    o_nhap_ma.readOnly = Boolean(dich_vu_dang_xu_ly);

    document.getElementById("dv_ten_dv").value = dich_vu_dang_xu_ly ? dich_vu_dang_xu_ly.tenDV : "";
    document.getElementById("dv_trang_thai").value = dich_vu_dang_xu_ly ? dich_vu_dang_xu_ly.trangThai : "Đang hoạt động";
    document.getElementById("dv_mo_ta").value = dich_vu_dang_xu_ly ? dich_vu_dang_xu_ly.moTa : "";

    const hop_thoai = document.getElementById("hop_thoai_dich_vu");
    if (hop_thoai) {
        hop_thoai.classList.add("dang_mo");
    }
}

function dong_hop_thoai_them_dich_vu() {
    const hop_thoai = document.getElementById("hop_thoai_dich_vu");
    if (hop_thoai) {
        hop_thoai.classList.remove("dang_mo");
    }
}

function dong_hop_thoai_chi_tiet_dich_vu() {
    const hop_thoai = document.getElementById("hop_thoai_chi_tiet_dich_vu");
    if (hop_thoai) {
        hop_thoai.classList.remove("dang_mo");
    }
}

window.xem_chi_tiet_dich_vu = function(ma_dv) {
    const dich_vu_dang_xu_ly = danh_sach_dich_vu.find(s => s.maDV === ma_dv);
    if (!dich_vu_dang_xu_ly) return;

    ma_dv_dang_xem = dich_vu_dang_xu_ly.maDV;
    const lop_trang_thai_hien_thi = dich_vu_dang_xu_ly.trangThai === "Đang hoạt động" ? "trang_thai_hoan_tat" : "trang_thai_tam_ngung";

    document.getElementById("tieu_de_chi_tiet_dich_vu").textContent = `Chi tiết dịch vụ ${dich_vu_dang_xu_ly.maDV}`;
    document.getElementById("noi_dung_chi_tiet_dich_vu").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mã dịch vụ (MaDV)</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dich_vu_dang_xu_ly.maDV)}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Tên dịch vụ (TenDV)</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dich_vu_dang_xu_ly.tenDV)}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Mô tả (MoTa)</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dich_vu_dang_xu_ly.moTa || "-")}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Trạng thái (TrangThai)</span>
                <div><span class="nhan_trang_thai ${lop_trang_thai_hien_thi}">${thoat_ky_tu_html(dich_vu_dang_xu_ly.trangThai)}</span></div>
            </div>
        </div>
    `;

    const hop_thoai = document.getElementById("hop_thoai_chi_tiet_dich_vu");
    if (hop_thoai) {
        hop_thoai.classList.add("dang_mo");
    }
};

window.sua_dich_vu = function(ma_dv) {
    const ban_ghi_tim_thay = danh_sach_dich_vu.find(s => s.maDV === ma_dv);
    if (ban_ghi_tim_thay) mo_hop_thoai_them_dich_vu(ban_ghi_tim_thay);
};

window.doi_trang_thai_dich_vu = function(ma_dv) {
    const ban_ghi_tim_thay = danh_sach_dich_vu.find(s => s.maDV === ma_dv);
    if (!ban_ghi_tim_thay) return;

    ban_ghi_tim_thay.trangThai = ban_ghi_tim_thay.trangThai === "Đang hoạt động" ? "Tạm ngưng" : "Đang hoạt động";
    luu_kho_dich_vu();
    hien_thi_bang_dich_vu();
};

window.xoa_dich_vu = function(ma_dv) {
    if (!confirm(`Xóa dịch vụ ${ma_dv}?`)) return;
    danh_sach_dich_vu = danh_sach_dich_vu.filter(s => s.maDV !== ma_dv);
    luu_kho_dich_vu();
    hien_thi_bang_dich_vu();
};







function khoi_tao_dau_trang_qt() {
    const vung_tai_noi_dung = document.getElementById("vung_dau_trang");
    const khung_noi_dung_chinh = document.getElementById("khung_chinh_qt");
    const thanh_ben = document.getElementById("thanh_ben_qt");
    let thanh_tren = null;
    if (vung_tai_noi_dung) {
        thanh_tren = vung_tai_noi_dung.querySelector(".thanh_tren_qt");
    }

    if (vung_tai_noi_dung && khung_noi_dung_chinh && thanh_tren) {
        khung_noi_dung_chinh.insertBefore(thanh_tren, khung_noi_dung_chinh.firstChild);
        vung_tai_noi_dung.replaceWith(thanh_ben);
    }

    const trang_hien_tai = window.location.pathname.split("/").pop() || "QL_DichVu.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(lien_ket_tai_tep => {
        lien_ket_tai_tep.classList.toggle("dang_chon", lien_ket_tai_tep.dataset.page === trang_hien_tai);
    });

    const nut_mo_thanh_ben = document.getElementById("nut_mo_thanh_ben");
    const nut_dong_thanh_ben = document.getElementById("nut_dong_thanh_ben");
    const nut_dang_xuat = document.getElementById("nut_dang_xuat");
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const vung_ten_quan_tri = document.getElementById("ten_hien_thi_qt");

    if (o_tim_kiem) {
        o_tim_kiem.placeholder = "Tìm mã DV, tên dịch vụ, mô tả, vật tư...";
        o_tim_kiem.addEventListener("input", hien_thi_bang_dich_vu);
    }

    const ten_quan_tri_da_luu = localStorage.getItem("adminUsername");
    if (vung_ten_quan_tri && ten_quan_tri_da_luu) {
        vung_ten_quan_tri.textContent = ten_quan_tri_da_luu;
    }

    if (nut_mo_thanh_ben) {
        nut_mo_thanh_ben.addEventListener("click", function(su_kien_ngan) {
            su_kien_ngan.stopPropagation();
            const thanh_ben = document.getElementById("thanh_ben_qt");
            if (thanh_ben) {
                thanh_ben.classList.add("dang_mo");
            }
        });
    }

    if (nut_dong_thanh_ben) {
        nut_dong_thanh_ben.addEventListener("click", function() {
            const thanh_ben = document.getElementById("thanh_ben_qt");
            if (thanh_ben) {
                thanh_ben.classList.remove("dang_mo");
            }
        });
    }

    if (nut_dang_xuat) {
        nut_dang_xuat.addEventListener("click", function() {
            localStorage.removeItem("isAdminLoggedIn");
            localStorage.removeItem("adminUsername");
            window.location.href = "DangNhap.html";
        });
    }
}






document.addEventListener("DOMContentLoaded", () => {
    kiem_tra_dang_nhap_qt();
    khoi_tao_du_lieu_dich_vu().then(() => {
        hien_thi_bang_dich_vu();
    });

    const nut_mo_them = document.getElementById("nut_mo_them_dich_vu");
    if (nut_mo_them) {
        nut_mo_them.addEventListener("click", function() {
            mo_hop_thoai_them_dich_vu();
        });
    }

    const nut_dong_them = document.getElementById("nut_dong_hop_thoai_them_dv");
    if (nut_dong_them) nut_dong_them.addEventListener("click", dong_hop_thoai_them_dich_vu);
    const nut_huy_them = document.getElementById("nut_huy_hop_thoai_them_dv");
    if (nut_huy_them) nut_huy_them.addEventListener("click", dong_hop_thoai_them_dich_vu);

    const nut_dong_chi_tiet = document.getElementById("nut_dong_chi_tiet_dich_vu");
    if (nut_dong_chi_tiet) nut_dong_chi_tiet.addEventListener("click", dong_hop_thoai_chi_tiet_dich_vu);
    const nut_dong_chan_chi_tiet = document.getElementById("nut_dong_chan_chi_tiet_dv");
    if (nut_dong_chan_chi_tiet) nut_dong_chan_chi_tiet.addEventListener("click", dong_hop_thoai_chi_tiet_dich_vu);
    const nut_sua_tu_chi_tiet = document.getElementById("nut_sua_tu_chi_tiet");
    if (nut_sua_tu_chi_tiet) nut_sua_tu_chi_tiet.addEventListener("click", function() {
        const ma_dv = ma_dv_dang_xem;
        dong_hop_thoai_chi_tiet_dich_vu();
        if (ma_dv) window.sua_dich_vu(ma_dv);
    });

    const hop_thoai_them = document.getElementById("hop_thoai_dich_vu");
    if (hop_thoai_them) {
        hop_thoai_them.addEventListener("click", function(su_kien_ngan) {
            if (su_kien_ngan.target.id === "hop_thoai_dich_vu") dong_hop_thoai_them_dich_vu();
        });
    }
    const hop_thoai_chi_tiet = document.getElementById("hop_thoai_chi_tiet_dich_vu");
    if (hop_thoai_chi_tiet) {
        hop_thoai_chi_tiet.addEventListener("click", function(su_kien_ngan) {
            if (su_kien_ngan.target.id === "hop_thoai_chi_tiet_dich_vu") dong_hop_thoai_chi_tiet_dich_vu();
        });
    }

    document.querySelectorAll("#nhom_loc_dich_vu .nut_loc").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#nhom_loc_dich_vu .nut_loc").forEach(b => b.classList.remove("dang_chon"));
            btn.classList.add("dang_chon");
            bo_loc_hien_tai = btn.dataset.filter || "all";
            hien_thi_bang_dich_vu();
        });
    });

    const bieu_mau = document.getElementById("bieu_mau_dich_vu");
    if (bieu_mau) bieu_mau.addEventListener("submit", function(su_kien_ngan) {
        su_kien_ngan.preventDefault();

        const ma_dv_dang_sua = document.getElementById("dang_sua_ma_dv").value;
        const ma_dv = document.getElementById("dv_ma_dv").value.trim().toUpperCase();
        if (!ma_dv_dang_sua && danh_sach_dich_vu.some(s => s.maDV === ma_dv)) {
            alert(`Mã dịch vụ ${ma_dv} đã tồn tại.`);
            return;
        }

        const du_lieu_gui_di = chuan_hoa_dich_vu({
            maDV: ma_dv,
            tenDV: document.getElementById("dv_ten_dv").value,
            hinhAnh: lay_hinh_anh_dich_vu(ma_dv_dang_sua),
            moTa: document.getElementById("dv_mo_ta").value,
            trangThai: document.getElementById("dv_trang_thai").value
        });

        if (ma_dv_dang_sua) {
            danh_sach_dich_vu = danh_sach_dich_vu.map(function(dich_vu) {
                if (dich_vu.maDV === ma_dv_dang_sua) return du_lieu_gui_di;
                return dich_vu;
            });
        } else {
            danh_sach_dich_vu.unshift(du_lieu_gui_di);
        }

        luu_kho_dich_vu();
        hien_thi_bang_dich_vu();
        dong_hop_thoai_them_dich_vu();
    });

    document.addEventListener("click", (su_kien_ngan) => {
        const thanh_ben = document.getElementById("thanh_ben_qt");
        const nut_mo = document.getElementById("nut_mo_thanh_ben");
        if (thanh_ben && thanh_ben.classList.contains("dang_mo")) {
            let da_nhan_nut_mo = false;
            if (nut_mo) da_nhan_nut_mo = nut_mo.contains(su_kien_ngan.target);
            if (!thanh_ben.contains(su_kien_ngan.target) && !da_nhan_nut_mo) {
                thanh_ben.classList.remove("dang_mo");
            }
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
        .then(ket_qua_http => {
            if (!ket_qua_http.ok) throw new Error("Không thể tải ../includes/header_adm.html");
            return ket_qua_http.text();
        })
        .then(html => {
            vung_tai_noi_dung.innerHTML = html;
            khoi_tao_dau_trang_qt();
        })
        .catch(loi_phat_sinh => {
            console.error("Lỗi tải header quản trị:", loi_phat_sinh);
            khoi_tao_dau_trang_qt();
        });
}

document.addEventListener("DOMContentLoaded", tai_dau_trang_qt);