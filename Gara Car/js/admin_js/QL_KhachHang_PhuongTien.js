const KHOA_LUU_TRU_KHACH_HANG = "autogara_khachhang";
const KHOA_LUU_TRU_PHUONG_TIEN = "autogara_phuongtien";

const danh_sach_khach_hang_mac_dinh = [{
        hoTen: "Nguyễn Minh Tuấn",
        sdt: "0912345678",
        email: "tuan.nguyen@gmail.com",
        diaChi: "142 Láng Hạ, Đống Đa, Hà Nội",
        ngayTao: "2026-01-15T09:00:00"
    },
    {
        hoTen: "Trần Thu ",
        sdt: "0987654321",
        email: "thuha.tran@gmail.com",
        diaChi: "28 Cầu Giấy, Cầu Giấy, Hà Nội",
        ngayTao: "2026-02-20T10:30:00"
    },
    {
        hoTen: "Lê Hoàng Nam",
        sdt: "0904556677",
        email: "hoangnam.le@gmail.com",
        diaChi: "Số 9 Trần Phú, Hưng Yên",
        ngayTao: "2026-03-05T14:15:00"
    }
];

const danh_sach_phuong_tien_mac_dinh = [{
        maPT: "PT001",
        bienSo: "30H-482.19",
        hangXe: "Toyota",
        mauXe: "Đen ánh kim",
        namSanXuat: 2023,
        sdt: "0912345678"
    },
    {
        maPT: "PT002",
        bienSo: "29K-159.84",
        hangXe: "Mazda",
        mauXe: "Đỏ pha lê",
        namSanXuat: 2024,
        sdt: "0987654321"
    },
    {
        maPT: "PT003",
        bienSo: "89A-204.67",
        hangXe: "VinFast",
        mauXe: "Trắng ngọc trai",
        namSanXuat: 2025,
        sdt: "0904556677"
    }
];

let danh_sach_khach_hang = [];
let danh_sach_phuong_tien = [];




function kiem_tra_dang_nhap_qt() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}



function tai_du_lieu_bo_nho() {
    const khach_hang_da_luu = localStorage.getItem(KHOA_LUU_TRU_KHACH_HANG);
    const phuong_tien_da_luu = localStorage.getItem(KHOA_LUU_TRU_PHUONG_TIEN);

    if (khach_hang_da_luu) {
        try {
            danh_sach_khach_hang = JSON.parse(khach_hang_da_luu).map(muc_du_lieu_hien_tai => ({
                sdt: muc_du_lieu_hien_tai.SDT || muc_du_lieu_hien_tai.sdt || "",
                hoTen: muc_du_lieu_hien_tai.HoTen || muc_du_lieu_hien_tai.hoTen || "",
                email: muc_du_lieu_hien_tai.Email || muc_du_lieu_hien_tai.email || "",
                diaChi: muc_du_lieu_hien_tai.DiaChi || muc_du_lieu_hien_tai.diaChi || "",
                ngayTao: muc_du_lieu_hien_tai.NgayTao || muc_du_lieu_hien_tai.ngayTao || ""
            }));
        } catch {
            danh_sach_khach_hang = danh_sach_khach_hang_mac_dinh.slice();
        }
    } else {
        danh_sach_khach_hang = danh_sach_khach_hang_mac_dinh.slice();
        localStorage.setItem(KHOA_LUU_TRU_KHACH_HANG, JSON.stringify(danh_sach_khach_hang));
    }

    if (phuong_tien_da_luu) {
        try {
            danh_sach_phuong_tien = JSON.parse(phuong_tien_da_luu).map(muc_du_lieu_hien_tai => ({
                maPT: muc_du_lieu_hien_tai.MaPT || muc_du_lieu_hien_tai.maPT || muc_du_lieu_hien_tai.maXe || "",
                sdt: muc_du_lieu_hien_tai.SDT || muc_du_lieu_hien_tai.sdt || "",
                bienSo: muc_du_lieu_hien_tai.BienSo || muc_du_lieu_hien_tai.bienSo || "",
                hangXe: muc_du_lieu_hien_tai.HangXe || muc_du_lieu_hien_tai.hangXe || "",
                mauXe: muc_du_lieu_hien_tai.MauXe || muc_du_lieu_hien_tai.mauXe || muc_du_lieu_hien_tai.mauSon || "",
                namSanXuat: muc_du_lieu_hien_tai.NamSanXuat || muc_du_lieu_hien_tai.namSanXuat || muc_du_lieu_hien_tai.namSX || null
            }));
        } catch {
            danh_sach_phuong_tien = danh_sach_phuong_tien_mac_dinh.slice();
        }
    } else {
        danh_sach_phuong_tien = danh_sach_phuong_tien_mac_dinh.slice();
        localStorage.setItem(KHOA_LUU_TRU_PHUONG_TIEN, JSON.stringify(danh_sach_phuong_tien));
    }
}


function luu_du_lieu_bo_nho() {
    localStorage.setItem(KHOA_LUU_TRU_KHACH_HANG, JSON.stringify(danh_sach_khach_hang.map(muc_du_lieu_hien_tai => ({
        SDT: muc_du_lieu_hien_tai.sdt,
        HoTen: muc_du_lieu_hien_tai.hoTen,
        Email: muc_du_lieu_hien_tai.email || null,
        DiaChi: muc_du_lieu_hien_tai.diaChi || null,
        NgayTao: muc_du_lieu_hien_tai.ngayTao || null
    }))));
    localStorage.setItem(KHOA_LUU_TRU_PHUONG_TIEN, JSON.stringify(danh_sach_phuong_tien.map(muc_du_lieu_hien_tai => ({
        MaPT: muc_du_lieu_hien_tai.maPT,
        SDT: muc_du_lieu_hien_tai.sdt,
        BienSo: muc_du_lieu_hien_tai.bienSo,
        HangXe: muc_du_lieu_hien_tai.hangXe || null,
        MauXe: muc_du_lieu_hien_tai.mauXe || null,
        NamSanXuat: muc_du_lieu_hien_tai.namSanXuat || null
    }))));
}

function tao_ma_tiep_theo(tien_to_ma, cac_muc_hien_thi, ten_truong_du_lieu) {
    let so_ma_lon_nhat = 0;
    for (let i = 0; i < cac_muc_hien_thi.length; i++) {
        const muc_du_lieu_hien_tai = cac_muc_hien_thi[i];
        const ket_qua_tim_kiem = String(muc_du_lieu_hien_tai[ten_truong_du_lieu] || "").match(/\d+$/);
        if (ket_qua_tim_kiem) so_ma_lon_nhat = Math.max(so_ma_lon_nhat, parseInt(ket_qua_tim_kiem[0], 10));
    }
    return `${tien_to_ma}${String(so_ma_lon_nhat + 1).padStart(3, "0")}`;
}




function lay_nhan_hang_khach(hang_khach_hang) {
    if (hang_khach_hang === "VIP") return `<span class="nhan_hang_khach hang_vip">VIP</span>`;
    if (hang_khach_hang === "Thân thiết") return `<span class="nhan_hang_khach hang_than_thiet">Thân thiết</span>`;
    return `<span class="nhan_hang_khach hang_moi">Mới</span>`;
}




function lay_nhan_trang_thai_xe(trang_thai_xu_ly) {
    if (trang_thai_xu_ly === "Đang bảo dưỡng") {
        return `<span class="nhan_trang_thai trang_thai_dang_lam">Đang bảo dưỡng</span>`;
    }
    return `<span class="nhan_trang_thai trang_thai_hoan_tat">Sẵn sàng</span>`;
}







function cap_nhat_chi_so() {
    let so_khach_hang_co_email = 0;
    const cac_hang_xe = new Set();
    for (let i = 0; i < danh_sach_khach_hang.length; i++) {
        if (danh_sach_khach_hang[i].email) so_khach_hang_co_email++;
    }
    for (let i = 0; i < danh_sach_phuong_tien.length; i++) {
        if (danh_sach_phuong_tien[i].hangXe) cac_hang_xe.add(danh_sach_phuong_tien[i].hangXe);
    }

    document.getElementById("tong_so_khach_hang").textContent = danh_sach_khach_hang.length;
    document.getElementById("tong_so_phuong_tien").textContent = danh_sach_phuong_tien.length;
    document.getElementById("so_khach_hang_co_email").textContent = so_khach_hang_co_email;
    document.getElementById("so_hang_xe").textContent = cac_hang_xe.size;
}




function hien_thi_danh_sach_khach_hang(ma_kh_duoc_chon = "") {
    const select = document.getElementById("xe_sdt_kh");
    if (!select) return;

    select.innerHTML = danh_sach_khach_hang
        .map(c => `<option value="${c.sdt}" ${c.sdt === ma_kh_duoc_chon ? "selected" : ""}>${c.hoTen} (${c.sdt})</option>`)
        .join("");
}





function hien_thi_cac_bang() {
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const tu_khoa_dang_loc = (o_tim_kiem ? o_tim_kiem.value : "").trim().toLowerCase();

    const khach_hang_da_loc = danh_sach_khach_hang.filter(c => {
        const khop_khoa = !tu_khoa_dang_loc ||
            c.hoTen.toLowerCase().includes(tu_khoa_dang_loc) ||
            c.sdt.toLowerCase().includes(tu_khoa_dang_loc) ||
            (c.email || "").toLowerCase().includes(tu_khoa_dang_loc);
        return khop_khoa;
    });

    const than_bang_khach_hang = document.getElementById("than_bang_khach_hang");
    if (than_bang_khach_hang) {
        if (khach_hang_da_loc.length === 0) {
            than_bang_khach_hang.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có khách hàng phù hợp.</td></tr>`;
        } else {
            than_bang_khach_hang.innerHTML = khach_hang_da_loc
                .map(c => {
                    const so_phuong_tien_lien_ket = danh_sach_phuong_tien.filter(v => v.sdt === c.sdt).length;
                    return `
                        <tr>
                            <td>${c.sdt}</td>
                            <td>${c.hoTen}</td>
                            <td>${c.email || "-"}</td>
                            <td>${c.diaChi || "-"}</td>
                            <td>${c.ngayTao ? c.ngayTao.split("T")[0] : "-"}</td>
                            <td>${so_phuong_tien_lien_ket} xe</td>
                            <td>
                                <div class="hanh_dong_hang">
                                    <button type="button" class="nut_bieu_tuong_tron" title="Sửa" onclick="sua_khach_hang('${c.sdt}')">
                                        <i class="fas fa-pen"></i>
                                    </button>
                                    <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa" onclick="xoa_khach_hang('${c.sdt}')">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `;
                })
                .join("");
        }
    }

    const phuong_tien_da_loc = danh_sach_phuong_tien.filter(v => {
        const chu_xe_hien_tai = danh_sach_khach_hang.find(c => c.sdt === v.sdt);
        const ten_chu_xe = chu_xe_hien_tai ? chu_xe_hien_tai.hoTen.toLowerCase() : "";
        return (!tu_khoa_dang_loc ||
            v.maPT.toLowerCase().includes(tu_khoa_dang_loc) ||
            v.bienSo.toLowerCase().includes(tu_khoa_dang_loc) ||
            (v.hangXe || "").toLowerCase().includes(tu_khoa_dang_loc) ||
            ten_chu_xe.includes(tu_khoa_dang_loc)
        );
    });

    const than_bang_phuong_tien = document.getElementById("than_bang_phuong_tien");
    if (than_bang_phuong_tien) {
        if (phuong_tien_da_loc.length === 0) {
            than_bang_phuong_tien.innerHTML = `            <tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có phương tiện phù hợp.</td></tr>`;
        } else {
            than_bang_phuong_tien.innerHTML = phuong_tien_da_loc
                .map(v => {
                    const chu_xe_hien_tai = danh_sach_khach_hang.find(c => c.sdt === v.sdt);
                    const nhan_chu_xe = chu_xe_hien_tai ? `${chu_xe_hien_tai.hoTen} (${chu_xe_hien_tai.sdt})` : v.sdt;
                    return `
                        <tr>
                            <td><strong>${v.maPT}</strong></td>
                            <td><strong>${v.bienSo}</strong></td>
                            <td>${v.hangXe || "-"}</td>
                            <td>${v.mauXe || "-"}</td>
                            <td>${v.namSanXuat || "-"}</td>
                            <td>${nhan_chu_xe}</td>
                            <td>
                                <div class="hanh_dong_hang">
                                    <button type="button" class="nut_bieu_tuong_tron" title="Sửa" onclick="sua_phuong_tien('${v.maPT}')">
                                        <i class="fas fa-pen"></i>
                                    </button>
                                    <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa" onclick="xoa_phuong_tien('${v.maPT}')">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `;
                })
                .join("");
        }
    }

    cap_nhat_chi_so();
}




function mo_hop_thoai_khach_hang(customer = null) {
    const hop_thoai_dang_mo = document.getElementById("hop_thoai_khach_hang");
    document.getElementById("tieu_de_hop_thoai_khach_hang").textContent = customer ? "Cập nhật khách hàng" : "Thêm khách hàng";
    document.getElementById("dang_sua_sdt_kh").value = customer ? customer.sdt : "";
    document.getElementById("kh_ho_ten").value = customer ? customer.hoTen : "";
    document.getElementById("kh_so_dien_thoai").value = customer ? customer.sdt : "";
    document.getElementById("kh_so_dien_thoai").readOnly = Boolean(customer);
    document.getElementById("kh_email").value = customer ? customer.email || "" : "";
    document.getElementById("kh_dia_chi").value = customer ? customer.diaChi || "" : "";
    document.getElementById("kh_ngay_tao").value = customer && customer.ngayTao ? customer.ngayTao.split("T")[0] : "";
    hop_thoai_dang_mo.classList.add("dang_mo");
}




function dong_hop_thoai_khach_hang() {
    if (document.getElementById("hop_thoai_khach_hang")) document.getElementById("hop_thoai_khach_hang").classList.remove("dang_mo");
}




function mo_hop_thoai_phuong_tien(vehicle = null) {
    if (danh_sach_khach_hang.length === 0) {
        alert("Vui lòng thêm ít nhất 1 khách hàng trước khi thêm phương tiện.");
        return;
    }
    const hop_thoai_dang_mo = document.getElementById("hop_thoai_phuong_tien");
    document.getElementById("tieu_de_hop_thoai_phuong_tien").textContent = vehicle ? "Cập nhật phương tiện" : "Thêm phương tiện";
    document.getElementById("dang_sua_ma_pt").value = vehicle ? vehicle.maPT : "";
    document.getElementById("xe_ma_pt").value = vehicle ? vehicle.maPT : tao_ma_tiep_theo("PT", danh_sach_phuong_tien, "maPT");
    document.getElementById("xe_ma_pt").readOnly = Boolean(vehicle);
    hien_thi_danh_sach_khach_hang(vehicle ? vehicle.sdt : danh_sach_khach_hang[0].sdt);
    document.getElementById("xe_bien_so").value = vehicle ? vehicle.bienSo : "";
    document.getElementById("xe_hang_xe").value = vehicle ? vehicle.hangXe : "";
    document.getElementById("xe_mau_xe").value = vehicle ? vehicle.mauXe || "" : "";
    document.getElementById("xe_nam_san_xuat").value = vehicle ? vehicle.namSanXuat || "" : "";
    hop_thoai_dang_mo.classList.add("dang_mo");
}




function dong_hop_thoai_phuong_tien() {
    if (document.getElementById("hop_thoai_phuong_tien")) document.getElementById("hop_thoai_phuong_tien").classList.remove("dang_mo");
}




window.sua_khach_hang = function(sdt) {
    const ban_ghi_tim_thay = danh_sach_khach_hang.find(c => c.sdt === sdt);
    if (ban_ghi_tim_thay) mo_hop_thoai_khach_hang(ban_ghi_tim_thay);
};




window.xoa_khach_hang = function(sdt) {
    const co_phuong_tien = danh_sach_phuong_tien.some(v => v.sdt === sdt);
    if (co_phuong_tien) {
        alert("Khách hàng này đang có phương tiện liên kết. Hãy xóa hoặc chuyển chủ xe trước.");
        return;
    }
    if (!confirm(`Xóa khách hàng ${sdt}?`)) return;
    danh_sach_khach_hang = danh_sach_khach_hang.filter(c => c.sdt !== sdt);
    luu_du_lieu_bo_nho();
    hien_thi_cac_bang();
};




window.sua_phuong_tien = function(ma_pt) {
    const ban_ghi_tim_thay = danh_sach_phuong_tien.find(v => v.maPT === ma_pt);
    if (ban_ghi_tim_thay) mo_hop_thoai_phuong_tien(ban_ghi_tim_thay);
};




window.xoa_phuong_tien = function(ma_pt) {
    if (!confirm(`Xóa phương tiện ${ma_pt}?`)) return;
    danh_sach_phuong_tien = danh_sach_phuong_tien.filter(v => v.maPT !== ma_pt);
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

    const trang_hien_tai = window.location.pathname.split("/").pop() || "QL_KhachHangvaPhuongTien.html";
    document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]").forEach(function(lien_ket_tai_tep) {
        lien_ket_tai_tep.classList.toggle("dang_chon", lien_ket_tai_tep.dataset.page === trang_hien_tai);
    });

    const nut_mo_thanh_ben = document.getElementById("nut_mo_thanh_ben");
    const nut_dong_thanh_ben = document.getElementById("nut_dong_thanh_ben");
    const nut_dang_xuat = document.getElementById("nut_dang_xuat");
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const vung_ten_quan_tri = document.getElementById("ten_hien_thi_qt");

    if (o_tim_kiem) {
        o_tim_kiem.placeholder = "Tìm SĐT, họ tên, email, biển số hoặc mã phương tiện...";
        o_tim_kiem.addEventListener("input", hien_thi_cac_bang);
    }

    const ten_quan_tri_da_luu = localStorage.getItem("adminUsername");
    if (vung_ten_quan_tri && ten_quan_tri_da_luu) {
        vung_ten_quan_tri.textContent = ten_quan_tri_da_luu;
    }

    if (nut_mo_thanh_ben) nut_mo_thanh_ben.addEventListener("click", function(su_kien_ngan) {
        su_kien_ngan.stopPropagation();
        const thanh_ben_hien_tai = document.getElementById("thanh_ben_qt");
        if (thanh_ben_hien_tai) thanh_ben_hien_tai.classList.add("dang_mo");
    });

    if (nut_dong_thanh_ben) nut_dong_thanh_ben.addEventListener("click", function() {
        const thanh_ben_hien_tai = document.getElementById("thanh_ben_qt");
        if (thanh_ben_hien_tai) thanh_ben_hien_tai.classList.remove("dang_mo");
    });

    if (nut_dang_xuat) nut_dang_xuat.addEventListener("click", function() {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("adminUsername");
        window.location.href = "DangNhap.html";
    });
}













document.addEventListener("DOMContentLoaded", function() {
    kiem_tra_dang_nhap_qt();
    tai_du_lieu_bo_nho();
    hien_thi_cac_bang();

    if (document.getElementById("nut_mo_them_khach_hang")) document.getElementById("nut_mo_them_khach_hang").addEventListener("click", function() { mo_hop_thoai_khach_hang(); });
    if (document.getElementById("nut_dong_hop_thoai_khach_hang")) document.getElementById("nut_dong_hop_thoai_khach_hang").addEventListener("click", dong_hop_thoai_khach_hang);
    if (document.getElementById("nut_huy_hop_thoai_khach_hang")) document.getElementById("nut_huy_hop_thoai_khach_hang").addEventListener("click", dong_hop_thoai_khach_hang);

    if (document.getElementById("nut_mo_them_phuong_tien")) document.getElementById("nut_mo_them_phuong_tien").addEventListener("click", function() { mo_hop_thoai_phuong_tien(); });
    if (document.getElementById("nut_dong_hop_thoai_phuong_tien")) document.getElementById("nut_dong_hop_thoai_phuong_tien").addEventListener("click", dong_hop_thoai_phuong_tien);
    if (document.getElementById("nut_huy_hop_thoai_phuong_tien")) document.getElementById("nut_huy_hop_thoai_phuong_tien").addEventListener("click", dong_hop_thoai_phuong_tien);

    if (document.getElementById("kh_so_dien_thoai")) document.getElementById("kh_so_dien_thoai").addEventListener("input", function(su_kien_ngan) {
        su_kien_ngan.target.value = su_kien_ngan.target.value.replace(/\D/g, "");
    });

    if (document.getElementById("bieu_mau_khach_hang")) document.getElementById("bieu_mau_khach_hang").addEventListener("submit", function(su_kien_ngan) {
        su_kien_ngan.preventDefault();
        const sdt = document.getElementById("kh_so_dien_thoai").value.trim();
        if (!/^0\d{9,10}$/.test(sdt)) {
            alert("Số điện thoại cần bắt đầu bằng 0 và gồm 10 - 11 chữ số.");
            return;
        }

        const sdt_dang_sua = document.getElementById("dang_sua_sdt_kh").value;
        if (!sdt_dang_sua && danh_sach_khach_hang.some(customer => customer.sdt === sdt)) {
            alert(`Số điện thoại ${sdt} đã tồn tại.`);
            return;
        }
        const khach_hang_dang_sua = sdt_dang_sua ? danh_sach_khach_hang.find(customer => customer.sdt === sdt_dang_sua) : null;
        const du_lieu_gui_di = {
            hoTen: document.getElementById("kh_ho_ten").value.trim(),
            sdt,
            email: document.getElementById("kh_email").value.trim(),
            diaChi: document.getElementById("kh_dia_chi").value.trim(),
            ngayTao: sdt_dang_sua ?
                (khach_hang_dang_sua ? khach_hang_dang_sua.ngayTao || null : null) :
                (document.getElementById("kh_ngay_tao").value || new Date().toISOString())
        };

        if (sdt_dang_sua) {
            danh_sach_khach_hang = danh_sach_khach_hang.map(c => (c.sdt === sdt_dang_sua ? du_lieu_gui_di : c));
        } else {
            danh_sach_khach_hang.push(du_lieu_gui_di);
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_khach_hang();
    });

    if (document.getElementById("bieu_mau_phuong_tien")) document.getElementById("bieu_mau_phuong_tien").addEventListener("submit", function(su_kien_ngan) {
        su_kien_ngan.preventDefault();
        const ma_pt_dang_sua = document.getElementById("dang_sua_ma_pt").value;
        const ma_pt = document.getElementById("xe_ma_pt").value.trim().toUpperCase();
        const bien_so = document.getElementById("xe_bien_so").value.trim().toUpperCase();
        if (!ma_pt_dang_sua && danh_sach_phuong_tien.some(vehicle => vehicle.maPT === ma_pt)) {
            alert(`Mã phương tiện ${ma_pt} đã tồn tại.`);
            return;
        }
        if (danh_sach_phuong_tien.some(vehicle => vehicle.bienSo === bien_so && vehicle.maPT !== ma_pt_dang_sua)) {
            alert(`Biển số ${bien_so} đã được đăng ký.`);
            return;
        }
        const du_lieu_gui_di = {
            maPT: ma_pt,
            bienSo: bien_so,
            hangXe: document.getElementById("xe_hang_xe").value.trim(),
            mauXe: document.getElementById("xe_mau_xe").value.trim(),
            namSanXuat: parseInt(document.getElementById("xe_nam_san_xuat").value, 10) || null,
            sdt: document.getElementById("xe_sdt_kh").value
        };

        if (ma_pt_dang_sua) {
            danh_sach_phuong_tien = danh_sach_phuong_tien.map(v => (v.maPT === ma_pt_dang_sua ? du_lieu_gui_di : v));
        } else {
            danh_sach_phuong_tien.push(du_lieu_gui_di);
        }

        luu_du_lieu_bo_nho();
        hien_thi_cac_bang();
        dong_hop_thoai_phuong_tien();
    });

    document.addEventListener("click", function(su_kien_ngan) {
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
        .then(function(ket_qua_http) {
            if (!ket_qua_http.ok) throw new Error("Không tải được ../includes/header_adm.html");
            return ket_qua_http.text();
        })
        .then(function(html) {
            vung_tai_noi_dung.innerHTML = html;
            khoi_tao_dau_trang_qt();
        })
        .catch(function(loi_phat_sinh) {
            console.error(loi_phat_sinh);
            khoi_tao_dau_trang_qt();
        });
}

document.addEventListener("DOMContentLoaded", tai_dau_trang_qt);