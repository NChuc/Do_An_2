const khoa_luu_bao_hanh = "autogara_baohanh";
const khoa_luu_chi_tiet_bao_hanh = "autogara_chitietbaohanh";
const khoa_luu_khieu_nai = "autogara_khieunai";

const danh_sach_bao_hanh_mac_dinh = [{
        MaBH: "BH-3M-9021",
        MaHD_DV: "HD045",
        TenKH: "Trần Thu",
        Sdt: "0987654321",
        LoaiBH: "Điện tử 10 năm",
        NgayKichHoat: "2025-05-10T09:30:00",
        NgayHetHan: "2035-05-10T09:30:00",
        TrangThai: "Đang kích hoạt",
        ChiTietBaoHanh: [{
            MaCTBH: "CT-9021-1",
            MaBH: "BH-3M-9021",
            MaCTDV: "DV02",
            NgaySuDung: "2026-02-15T14:00:00",
            LanSuDung: 1,
            ChiTietLoi: "Bong tróc mép phim cách nhiệt cửa phụ, đã tiến hành dán bảo hành lại."
        }]
    },
    {
        MaBH: "BH-CERAMIC-8812",
        MaHD_DV: "HD089",
        TenKH: "Trần Thu Hà",
        Sdt: "0987654321",
        LoaiBH: "Bảo dưỡng định kỳ 2 năm",
        NgayKichHoat: "2026-10-15T15:45:00",
        NgayHetHan: "2028-10-15T15:45:00",
        TrangThai: "Đang kích hoạt",
        ChiTietBaoHanh: []
    },
    {
        MaBH: "BH-ZES-4453",
        MaHD_DV: "HD012",
        TenKH: "Phạm Quốc Bảo",
        Sdt: "09876543210",
        LoaiBH: "1 đổi 1 trong 12 tháng",
        NgayKichHoat: "2023-01-20T10:00:00",
        NgayHetHan: "2024-01-20T10:00:00",
        TrangThai: "Hết hạn",
        ChiTietBaoHanh: [{
                MaCTBH: "CT-4453-1",
                MaBH: "BH-ZES-4453",
                MaCTDV: "DV06",
                NgaySuDung: "2023-08-05T08:30:00",
                LanSuDung: 1,
                ChiTietLoi: "Màn hình bị đơ cảm ứng góc trái, đã đổi mới thiết bị."
            },
            {
                MaCTBH: "CT-4453-2",
                MaBH: "BH-ZES-4453",
                MaCTDV: "DV06",
                NgaySuDung: "2023-11-20T16:15:00",
                LanSuDung: 2,
                ChiTietLoi: "Lỗi phần mềm Vietmap, đã chạy lại hệ điều hành."
            }
        ]
    }
];

const danh_sach_khieu_nai_mac_dinh = [{
        maKN: "KN001",
        hoTen: "Nguyễn Minh Tuấn",
        sdt: "0912345678",
        maBH: "BH-3M-9021",
        bienSo: "30H-482.19",
        tieuDe: "Xuất hiện bọt khí nhỏ ở mép phim kính phụ",
        noiDung: "Sau khi dán phim được 5 ngày, mép trên kính phụ bên phải có bọt khí nhỏ khi nắng gắt.",
        mucDo: "Cao",
        ngayTiepNhan: "2026-12-02",
        trangThai: "Đang xử lý",
        huongXuLy: "Đã hẹn khách 09:00 ngày 04/12 quay lại gara để kiểm tra và dán bảo hành miễn phí."
    },
    {
        maKN: "KN002",
        hoTen: "Lê Hoàng Nam",
        sdt: "0904556677",
        maBH: "BH-CERAMIC-8812",
        bienSo: "89A-204.67",
        tieuDe: "Hỏi lịch bảo dưỡng lớp phủ Ceramic định kỳ",
        noiDung: "Khách muốn nhắc lịch bảo dưỡng định kỳ 6 tháng cho gói phủ Ceramic Pro 9H.",
        mucDo: "Trung bình",
        ngayTiepNhan: "2026-12-03",
        trangThai: "Chờ xử lý",
        huongXuLy: "Liên hệ tư vấn khung giờ trống cuối tuần và gửi phiếu ưu đãi rửa xe kèm theo."
    },
    {
        maKN: "KN003",
        hoTen: "Đỗ Lan Hương",
        sdt: "0978998877",
        maBH: "",
        bienSo: "15A-612.90",
        tieuDe: "Thời gian chờ bàn giao xe hơi lâu hơn dự kiến",
        noiDung: "Xe hoàn thiện chậm hơn 30 phút so với lịch hẹn ban đầu do kiểm tra kỹ cửa hít.",
        mucDo: "Thấp",
        ngayTiepNhan: "2026-11-29",
        trangThai: "Đã giải quyết",
        huongXuLy: "CSKH đã gọi xin lỗi, tặng kèm gói vệ sinh khoang máy và khách đã hài lòng."
    }
];

const danh_sach_dich_vu_mac_dinh = [
    { maCTDV: "CTDV01", maDV: "DV01", tenDV: "Rửa xe chi tiết (Detailing)" },
    { maCTDV: "CTDV02", maDV: "DV02", tenDV: "Dán phim cách nhiệt 3M Crystalline" },
    { maCTDV: "CTDV03", maDV: "DV03", tenDV: "Vệ sinh nội thất toàn diện" },
    { maCTDV: "CTDV04", maDV: "DV04", tenDV: "Phủ Ceramic Pro 9H" },
    { maCTDV: "CTDV05", maDV: "DV05", tenDV: "Vệ sinh khoang máy hơi nước nóng" },
    { maCTDV: "CTDV06", maDV: "DV06", tenDV: "Độ màn hình Android & Camera 360" }
];

const lop_trang_thai_bao_hanh = {
    "Đang kích hoạt": "trang_thai_hoan_tat",
    "Hết hạn": "trang_thai_het_han"
};

const lop_trang_thai_khieu_nai = {
    "Chờ tiếp nhận": "trang_thai_cho",
    "Đang xử lý": "trang_thai_dang_lam",
    "Đã giải quyết": "trang_thai_hoan_tat"
};

const trang_thai_ke_tiep_khieu_nai = {
    "Chờ tiếp nhận": "Đang xử lý",
    "Đang xử lý": "Đã giải quyết"
};

let danh_sach_bao_hanh = [];
let danh_sach_khieu_nai = [];
let danh_sach_dich_vu = danh_sach_dich_vu_mac_dinh.slice();
let trang_thai_bao_hanh_dang_loc = "all";
let trang_thai_khieu_nai_dang_loc = "all";
let ma_bao_hanh_dang_xem = "";



function kiem_tra_dang_nhap_qt() {
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.href = "DangNhap.html";
    }
}




function thoat_ky_tu_html(gia_tri) {
    return String(gia_tri ? gia_tri : "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}




function dinh_dang_ngay_vn(chuoi_ngay) {
    if (!chuoi_ngay) return "-";
    const phan_ngay = String(chuoi_ngay).split("T")[0];
    if (!phan_ngay.includes("-")) return chuoi_ngay;
    const [nam, thang, ngay] = phan_ngay.split("-");
    return `${ngay}/${thang}/${nam}`;
}




function chuyen_ngay_iso(chuoi_ngay) {
    if (!chuoi_ngay) return "";
    return String(chuoi_ngay).split("T")[0];
}

function tim_ma_ctdv(ma_dich_vu) {
    for (var i = 0; i < danh_sach_dich_vu.length; i++) {
        if (danh_sach_dich_vu[i].maDV === ma_dich_vu || danh_sach_dich_vu[i].maCTDV === ma_dich_vu) {
            return danh_sach_dich_vu[i].maCTDV;
        }
    }

    return ma_dich_vu || "";
}

function tim_ma_hoa_don_bao_hanh(ma_bao_hanh) {
    for (var i = 0; i < danh_sach_bao_hanh.length; i++) {
        if (danh_sach_bao_hanh[i].MaBH === ma_bao_hanh) {
            return danh_sach_bao_hanh[i].MaHD_DV || "";
        }
    }

    return "";
}


function chuan_hoa_chi_tiet_bao_hanh(chi_tiet, vi_tri) {
    var chi_tiet_moi = {};

    for (var ten_thuoc_tinh in chi_tiet) {
        if (Object.prototype.hasOwnProperty.call(chi_tiet, ten_thuoc_tinh)) {
            chi_tiet_moi[ten_thuoc_tinh] = chi_tiet[ten_thuoc_tinh];
        }
    }

    chi_tiet_moi.MaCTDV = tim_ma_ctdv(chi_tiet.MaCTDV);
    chi_tiet_moi.LanSuDung = chi_tiet.LanSuDung || vi_tri + 1;
    return chi_tiet_moi;
}

function them_lop_mo(ma_id) {
    var hop_thoai = document.getElementById(ma_id);
    if (hop_thoai) {
        hop_thoai.classList.add("dang_mo");
    }
}

function bo_lop_mo(ma_id) {
    var hop_thoai = document.getElementById(ma_id);
    if (hop_thoai) {
        hop_thoai.classList.remove("dang_mo");
    }
}

function gan_su_kien_theo_id(ma_id, loai_su_kien, ham_xu_ly) {
    var phan_tu = document.getElementById(ma_id);
    if (phan_tu) {
        phan_tu.addEventListener(loai_su_kien, ham_xu_ly);
    }
}

function luu_du_lieu_bao_hanh() {
    var du_lieu_bao_hanh = [];
    var du_lieu_chi_tiet = [];

    for (var i = 0; i < danh_sach_bao_hanh.length; i++) {
        var bao_hanh = danh_sach_bao_hanh[i];
        du_lieu_bao_hanh.push({
            MaBH: bao_hanh.MaBH,
            MaHD_DV: bao_hanh.MaHD_DV,
            LoaiBH: bao_hanh.LoaiBH || null,
            NgayKichHoat: bao_hanh.NgayKichHoat,
            NgayHetHan: bao_hanh.NgayHetHan,
            TrangThai: bao_hanh.TrangThai
        });

        if (Array.isArray(bao_hanh.ChiTietBaoHanh)) {
            for (var j = 0; j < bao_hanh.ChiTietBaoHanh.length; j++) {
                du_lieu_chi_tiet.push(bao_hanh.ChiTietBaoHanh[j]);
            }
        }
    }

    localStorage.setItem(khoa_luu_bao_hanh, JSON.stringify(du_lieu_bao_hanh));
    localStorage.setItem(khoa_luu_chi_tiet_bao_hanh, JSON.stringify(du_lieu_chi_tiet));
}

function luu_du_lieu_khieu_nai() {
    var du_lieu = [];

    for (var i = 0; i < danh_sach_khieu_nai.length; i++) {
        var khieu_nai = danh_sach_khieu_nai[i];
        du_lieu.push({
            MaKN: khieu_nai.maKN,
            MaHD_DV: khieu_nai.maHD_DV,
            NoiDung: khieu_nai.noiDung,
            NgayGui: khieu_nai.ngayGui,
            TrangThai: khieu_nai.trangThai,
            MaNS_XuLy: khieu_nai.maNS_XuLy || null
        });
    }

    localStorage.setItem(khoa_luu_khieu_nai, JSON.stringify(du_lieu));
}




function khoi_tao_du_lieu_bao_hanh() {
    const du_lieu_da_luu = localStorage.getItem(khoa_luu_bao_hanh);
    if (du_lieu_da_luu !== null) {
        try {
            const du_lieu_da_doc = JSON.parse(du_lieu_da_luu);
            if (Array.isArray(du_lieu_da_doc)) {
                const chi_tiet_da_luu = JSON.parse(localStorage.getItem(khoa_luu_chi_tiet_bao_hanh) || "null");
                danh_sach_bao_hanh = du_lieu_da_doc.map(bao_hanh => ({
                    MaBH: bao_hanh.MaBH || "",
                    MaHD_DV: bao_hanh.MaHD_DV || "",
                    LoaiBH: bao_hanh.LoaiBH || null,
                    NgayKichHoat: bao_hanh.NgayKichHoat || "",
                    NgayHetHan: bao_hanh.NgayHetHan || "",
                    TrangThai: bao_hanh.TrangThai === "Đang hiệu lực" ? "Đang kích hoạt" : (bao_hanh.TrangThai || "Đang kích hoạt"),
                    ChiTietBaoHanh: Array.isArray(bao_hanh.ChiTietBaoHanh) ? bao_hanh.ChiTietBaoHanh : []
                }));
                if (Array.isArray(chi_tiet_da_luu)) {
                    danh_sach_bao_hanh.forEach(bao_hanh => {
                        bao_hanh.ChiTietBaoHanh = chi_tiet_da_luu.filter(chi_tiet => chi_tiet.MaBH === bao_hanh.MaBH);
                    });
                }
                luu_du_lieu_bao_hanh();
                return Promise.resolve();
            }
        } catch (loi) {
            console.error("Không đọc được dữ liệu bảo hành đã lưu:", loi);
        }
    }

    return fetch("../data/BaoHanh.json")
        .then(phan_hoi => {
            if (!phan_hoi.ok) throw new Error("Không tải được ../data/BaoHanh.json");
            return phan_hoi.json();
        })
        .then(du_lieu => {
            danh_sach_bao_hanh = Array.isArray(du_lieu) ?
                du_lieu.map(bao_hanh => ({
                    MaBH: bao_hanh.MaBH || "",
                    MaHD_DV: bao_hanh.MaHD_DV || "",
                    LoaiBH: bao_hanh.LoaiBH || null,
                    NgayKichHoat: bao_hanh.NgayKichHoat || "",
                    NgayHetHan: bao_hanh.NgayHetHan || "",
                    TrangThai: bao_hanh.TrangThai === "Đang hiệu lực" ? "Đang kích hoạt" : (bao_hanh.TrangThai || "Đang kích hoạt"),
                    ChiTietBaoHanh: (Array.isArray(bao_hanh.ChiTietBaoHanh) ? bao_hanh.ChiTietBaoHanh : []).map(chuan_hoa_chi_tiet_bao_hanh)
                })) : danh_sach_bao_hanh_mac_dinh.slice();
            luu_du_lieu_bao_hanh();
        })
        .catch(function(loi) {
            console.error("Không tải được dữ liệu bảo hành, dùng dữ liệu mẫu:", loi);
            danh_sach_bao_hanh = danh_sach_bao_hanh_mac_dinh.map(bao_hanh => ({
                MaBH: bao_hanh.MaBH,
                MaHD_DV: bao_hanh.MaHD_DV,
                LoaiBH: bao_hanh.LoaiBH,
                NgayKichHoat: bao_hanh.NgayKichHoat,
                NgayHetHan: bao_hanh.NgayHetHan,
                TrangThai: bao_hanh.TrangThai,
                ChiTietBaoHanh: bao_hanh.ChiTietBaoHanh
            }));
            luu_du_lieu_bao_hanh();
        });
}




function khoi_tao_du_lieu_khieu_nai() {
    const du_lieu_da_luu = localStorage.getItem(khoa_luu_khieu_nai);
    if (du_lieu_da_luu === null) {
        danh_sach_khieu_nai = danh_sach_khieu_nai_mac_dinh.map(khieu_nai => ({
            maKN: khieu_nai.maKN,
            maHD_DV: tim_ma_hoa_don_bao_hanh(khieu_nai.maBH),
            noiDung: khieu_nai.noiDung,
            ngayGui: khieu_nai.ngayTiepNhan,
            trangThai: khieu_nai.trangThai === "Chờ xử lý" ? "Chờ tiếp nhận" : khieu_nai.trangThai,
            maNS_XuLy: ""
        }));
        luu_du_lieu_khieu_nai();
        return;
    }

    try {
        const du_lieu_da_doc = JSON.parse(du_lieu_da_luu);
        danh_sach_khieu_nai = Array.isArray(du_lieu_da_doc) ? du_lieu_da_doc.map(khieu_nai => ({
            maKN: khieu_nai.MaKN || khieu_nai.maKN || "",
            maHD_DV: khieu_nai.MaHD_DV || khieu_nai.maHD_DV ||
                tim_ma_hoa_don_bao_hanh(khieu_nai.maBH),
            noiDung: khieu_nai.NoiDung || khieu_nai.noiDung || "",
            ngayGui: khieu_nai.NgayGui || khieu_nai.ngayGui || khieu_nai.ngayTiepNhan || "",
            trangThai: khieu_nai.TrangThai || (khieu_nai.trangThai === "Chờ xử lý" ? "Chờ tiếp nhận" : khieu_nai.trangThai) || "Chờ tiếp nhận",
            maNS_XuLy: khieu_nai.MaNS_XuLy || khieu_nai.maNS_XuLy || ""
        })) : danh_sach_khieu_nai_mac_dinh.slice();
    } catch (loi) {
        console.error("Không đọc được dữ liệu khiếu nại đã lưu:", loi);
        danh_sach_khieu_nai = danh_sach_khieu_nai_mac_dinh.map(khieu_nai => ({
            maKN: khieu_nai.maKN,
            maHD_DV: tim_ma_hoa_don_bao_hanh(khieu_nai.maBH),
            noiDung: khieu_nai.noiDung,
            ngayGui: khieu_nai.ngayTiepNhan,
            trangThai: khieu_nai.trangThai === "Chờ xử lý" ? "Chờ tiếp nhận" : khieu_nai.trangThai,
            maNS_XuLy: ""
        }));
        luu_du_lieu_khieu_nai();
    }
}




function tai_danh_muc_dich_vu() {
    return fetch("../data/dichvu.json")
        .then(phan_hoi => {
            if (!phan_hoi.ok) throw new Error("Không tải được ../data/dichvu.json");
            return phan_hoi.json();
        })
        .then(du_lieu => {
            if (Array.isArray(du_lieu) && du_lieu.length > 0) {
                danh_sach_dich_vu = du_lieu.map(dich_vu => ({
                    maCTDV: dich_vu.maCTDV || "",
                    maDV: dich_vu.maDV || "",
                    tenDV: dich_vu.tenDV || ""
                })).filter(dich_vu => dich_vu.maCTDV);
            }
        })
        .catch(function(loi) {
            console.error("Không tải được danh mục dịch vụ, dùng danh mục mẫu:", loi);
            danh_sach_dich_vu = danh_sach_dich_vu_mac_dinh.slice();
        });
}

function tao_ma_khieu_nai_moi() {
    let so_lon_nhat = 0;
    danh_sach_khieu_nai.forEach(khieu_nai => {
        const so_hien_tai = parseInt(String(khieu_nai.maKN || "").replace(/\D/g, ""), 10);
        if (!Number.isNaN(so_hien_tai) && so_hien_tai > so_lon_nhat) so_lon_nhat = so_hien_tai;
    });
    return `KN${String(so_lon_nhat + 1).padStart(3, "0")}`;
}

function lay_ten_dich_vu_theo_ma(ma_ctdv) {
    const dich_vu = danh_sach_dich_vu.find(muc => muc.maCTDV === ma_ctdv);
    return dich_vu ? `${dich_vu.maCTDV} - ${dich_vu.tenDV}` : (ma_ctdv || "-");
}




function cap_nhat_chi_so() {
    const so_bao_hanh_con_han = danh_sach_bao_hanh.filter(bao_hanh => bao_hanh.TrangThai === "Đang kích hoạt").length;
    const so_luot_bao_hanh = danh_sach_bao_hanh.reduce(
        (tong, bao_hanh) => tong + (Array.isArray(bao_hanh.ChiTietBaoHanh) ? bao_hanh.ChiTietBaoHanh.length : 0),
        0
    );
    const so_khieu_nai_can_xu_ly = danh_sach_khieu_nai.filter(
        khieu_nai => khieu_nai.trangThai === "Chờ tiếp nhận" || khieu_nai.trangThai === "Đang xử lý"
    ).length;
    const so_khieu_nai_da_giai_quyet = danh_sach_khieu_nai.filter(khieu_nai => khieu_nai.trangThai === "Đã giải quyết").length;

    document.getElementById("chi_so_bao_hanh_hieu_luc").textContent = String(so_bao_hanh_con_han);
    document.getElementById("chi_so_luot_bao_hanh").textContent = String(so_luot_bao_hanh);
    document.getElementById("chi_so_khieu_nai_cho_xu_ly").textContent = String(so_khieu_nai_can_xu_ly);
    document.getElementById("chi_so_khieu_nai_da_xu_ly").textContent = String(so_khieu_nai_da_giai_quyet);
}




function hien_thi_tat_ca_bang() {
    const o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    const tu_khoa = o_tim_kiem ? o_tim_kiem.value.trim().toLowerCase() : "";
    hien_thi_bang_bao_hanh(tu_khoa);
    hien_thi_bang_khieu_nai(tu_khoa);
    cap_nhat_chi_so();
}

function hien_thi_bang_bao_hanh(tu_khoa) {
    const than_bang = document.getElementById("than_bang_bao_hanh");
    if (!than_bang) return;

    const danh_sach_da_loc = danh_sach_bao_hanh.filter(bao_hanh => {
        const dung_trang_thai = trang_thai_bao_hanh_dang_loc === "all" || bao_hanh.TrangThai === trang_thai_bao_hanh_dang_loc;
        const dung_tu_khoa = !tu_khoa ||
            (bao_hanh.MaBH || "").toLowerCase().includes(tu_khoa) ||
            (bao_hanh.MaHD_DV || "").toLowerCase().includes(tu_khoa) ||
            (bao_hanh.LoaiBH || "").toLowerCase().includes(tu_khoa);
        return dung_trang_thai && dung_tu_khoa;
    });

    if (danh_sach_da_loc.length === 0) {
        than_bang.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có phiếu bảo hành phù hợp.</td></tr>`;
        return;
    }

    than_bang.innerHTML = danh_sach_da_loc
        .map(bao_hanh => {
            const lop_trang_thai = lop_trang_thai_bao_hanh[bao_hanh.TrangThai] || "trang_thai_het_han";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(bao_hanh.MaBH)}</strong></td>
                    <td><strong>${thoat_ky_tu_html(bao_hanh.MaHD_DV)}</strong></td>
                    <td>${thoat_ky_tu_html(bao_hanh.LoaiBH)}</td>
                    <td>${thoat_ky_tu_html(dinh_dang_ngay_vn(bao_hanh.NgayKichHoat))}</td>
                    <td>${thoat_ky_tu_html(dinh_dang_ngay_vn(bao_hanh.NgayHetHan))}</td>
                    <td><span class="nhan_trang_thai ${lop_trang_thai}">${thoat_ky_tu_html(bao_hanh.TrangThai)}</span></td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem chi tiết & lịch sử bảo hành" onclick="xem_chi_tiet_bao_hanh('${thoat_ky_tu_html(bao_hanh.MaBH)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron chuyen_buoc" title="Ghi nhận lượt bảo hành" onclick="mo_hop_thoai_nhat_ky_bao_hanh('${thoat_ky_tu_html(bao_hanh.MaBH)}')">
                                <i class="fas fa-wrench"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa phiếu bảo hành" onclick="sua_bao_hanh('${thoat_ky_tu_html(bao_hanh.MaBH)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa phiếu" onclick="xoa_bao_hanh('${thoat_ky_tu_html(bao_hanh.MaBH)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}

function hien_thi_bang_khieu_nai(tu_khoa) {
    const than_bang = document.getElementById("than_bang_khieu_nai");
    if (!than_bang) return;

    const danh_sach_da_loc = danh_sach_khieu_nai.filter(khieu_nai => {
        const dung_trang_thai = trang_thai_khieu_nai_dang_loc === "all" || khieu_nai.trangThai === trang_thai_khieu_nai_dang_loc;
        const dung_tu_khoa = !tu_khoa ||
            (khieu_nai.maKN || "").toLowerCase().includes(tu_khoa) ||
            (khieu_nai.maHD_DV || "").toLowerCase().includes(tu_khoa) ||
            (khieu_nai.noiDung || "").toLowerCase().includes(tu_khoa) ||
            (khieu_nai.maNS_XuLy || "").toLowerCase().includes(tu_khoa);
        return dung_trang_thai && dung_tu_khoa;
    });

    if (danh_sach_da_loc.length === 0) {
        than_bang.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#666;">Không có khiếu nại phù hợp.</td></tr>`;
        return;
    }

    than_bang.innerHTML = danh_sach_da_loc
        .map(khieu_nai => {
            const lop_trang_thai = lop_trang_thai_khieu_nai[khieu_nai.trangThai] || "trang_thai_cho";
            const trang_thai_ke_tiep = trang_thai_ke_tiep_khieu_nai[khieu_nai.trangThai];
            const nut_chuyen_trang_thai = trang_thai_ke_tiep ?
                `<button type="button" class="nut_bieu_tuong_tron chuyen_buoc" title="Chuyển sang: ${thoat_ky_tu_html(trang_thai_ke_tiep)}" onclick="chuyen_buoc_khieu_nai('${thoat_ky_tu_html(khieu_nai.maKN)}')">
                        <i class="fas fa-arrow-right"></i>
                   </button>` :
                "";

            return `
                <tr>
                    <td><strong>${thoat_ky_tu_html(khieu_nai.maKN)}</strong></td>
                    <td><strong>${thoat_ky_tu_html(khieu_nai.maHD_DV || "-")}</strong></td>
                    <td>${thoat_ky_tu_html(khieu_nai.noiDung)}</td>
                    <td>${thoat_ky_tu_html(dinh_dang_ngay_vn(khieu_nai.ngayGui))}</td>
                    <td><span class="nhan_trang_thai ${lop_trang_thai}">${thoat_ky_tu_html(khieu_nai.trangThai)}</span></td>
                    <td>${thoat_ky_tu_html(khieu_nai.maNS_XuLy || "-")}</td>
                    <td>
                        <div class="hanh_dong_hang">
                            <button type="button" class="nut_bieu_tuong_tron" title="Xem & phản hồi" onclick="xem_chi_tiet_khieu_nai('${thoat_ky_tu_html(khieu_nai.maKN)}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${nut_chuyen_trang_thai}
                            <button type="button" class="nut_bieu_tuong_tron" title="Sửa khiếu nại" onclick="sua_khieu_nai('${thoat_ky_tu_html(khieu_nai.maKN)}')">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button type="button" class="nut_bieu_tuong_tron xoa_muc" title="Xóa khiếu nại" onclick="xoa_khieu_nai('${thoat_ky_tu_html(khieu_nai.maKN)}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        })
        .join("");
}




function mo_hop_thoai_bao_hanh(bao_hanh = null) {
    const ngay_hom_nay = new Date().toISOString().split("T")[0];
    document.getElementById("tieu_de_hop_thoai_bao_hanh").textContent = bao_hanh ?
        `Cập nhật phiếu ${bao_hanh.MaBH}` :
        "Cấp phiếu bảo hành mới";
    document.getElementById("dang_sua_ma_bh").value = bao_hanh ? bao_hanh.MaBH : "";
    const o_nhap_ma_bao_hanh = document.getElementById("bh_ma_bh");
    o_nhap_ma_bao_hanh.value = bao_hanh ? bao_hanh.MaBH : `BH-${Math.floor(1000 + Math.random() * 9000)}`;
    o_nhap_ma_bao_hanh.readOnly = Boolean(bao_hanh);

    document.getElementById("bh_ma_hoa_don").value = bao_hanh ? bao_hanh.MaHD_DV : "";
    document.getElementById("bh_loai_bao_hanh").value = bao_hanh ? bao_hanh.LoaiBH : "";
    document.getElementById("bh_ngay_kich_hoat").value = bao_hanh ? chuyen_ngay_iso(bao_hanh.NgayKichHoat) : ngay_hom_nay;
    document.getElementById("bh_ngay_het_han").value = bao_hanh ? chuyen_ngay_iso(bao_hanh.NgayHetHan) : "";
    document.getElementById("bh_trang_thai").value = bao_hanh ? bao_hanh.TrangThai : "Đang kích hoạt";

    them_lop_mo("hop_thoai_bao_hanh");
}

function dong_hop_thoai_bao_hanh() {
    bo_lop_mo("hop_thoai_bao_hanh");
}

window.mo_hop_thoai_nhat_ky_bao_hanh = function(ma_bh) {
    const bao_hanh = danh_sach_bao_hanh.find(muc => muc.MaBH === ma_bh);
    if (!bao_hanh) return;

    const ngay_hom_nay = new Date().toISOString().split("T")[0];
    document.getElementById("nhat_ky_ma_bh_muc_tieu").value = bao_hanh.MaBH;
    document.getElementById("nhat_ky_ma_bh_hien_thi").value = bao_hanh.MaBH;
    document.getElementById("nhat_ky_ngay_su_dung").value = ngay_hom_nay;
    document.getElementById("nhat_ky_chi_tiet_loi").value = "";

    const o_chon_dich_vu = document.getElementById("nhat_ky_ma_dich_vu");
    if (o_chon_dich_vu) {
        o_chon_dich_vu.innerHTML = danh_sach_dich_vu
            .map(dich_vu => `<option value="${thoat_ky_tu_html(dich_vu.maCTDV)}">${thoat_ky_tu_html(dich_vu.maCTDV)} - ${thoat_ky_tu_html(dich_vu.tenDV)}</option>`)
            .join("");
    }

    them_lop_mo("hop_thoai_nhat_ky_bao_hanh");
};

function dong_hop_thoai_nhat_ky_bao_hanh() {
    bo_lop_mo("hop_thoai_nhat_ky_bao_hanh");
}

window.xem_chi_tiet_bao_hanh = function(ma_bh) {
        const bao_hanh = danh_sach_bao_hanh.find(muc => muc.MaBH === ma_bh);
        if (!bao_hanh) return;

        ma_bao_hanh_dang_xem = bao_hanh.MaBH;
        const lop_trang_thai = lop_trang_thai_bao_hanh[bao_hanh.TrangThai] || "trang_thai_het_han";
        const danh_sach_lich_su = Array.isArray(bao_hanh.ChiTietBaoHanh) ? bao_hanh.ChiTietBaoHanh : [];

        const noi_dung_lich_su = danh_sach_lich_su.length > 0 ?
            `
            <div class="khung_bang_cuon">
                <table class="bang_qt">
                    <thead>
                        <tr>
                            <th>Lần</th>
                            <th>Mã CTBH</th>
                            <th>Dịch vụ</th>
                            <th>Ngày xử lý</th>
                            <th>Chi tiết lỗi &amp; khắc phục</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${danh_sach_lich_su.map(ct => `
                            <tr>
                                <td><strong>Lần ${thoat_ky_tu_html(ct.LanSuDung)}</strong></td>
                                <td>${thoat_ky_tu_html(ct.MaCTBH)}</td>
                                <td>${thoat_ky_tu_html(lay_ten_dich_vu_theo_ma(ct.MaCTDV))}</td>
                                <td>${thoat_ky_tu_html(dinh_dang_ngay_vn(ct.NgaySuDung))}</td>
                                <td>${thoat_ky_tu_html(ct.ChiTietLoi)}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `
        : `<p style="color:#666;font-style:italic;padding:12px 16px;background:#fafafa;border-radius:16px;">Chưa phát sinh lượt bảo hành nào cho phiếu này.</p>`;

    document.getElementById("tieu_de_chi_tiet_bao_hanh").textContent = `Chi tiết bảo hành ${bao_hanh.MaBH}`;
    document.getElementById("noi_dung_chi_tiet_bao_hanh").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mã hóa đơn gốc</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(bao_hanh.MaHD_DV)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Gói bảo hành</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(bao_hanh.LoaiBH)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Thời hạn &amp; Trạng thái</span>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(bao_hanh.NgayKichHoat))} - ${thoat_ky_tu_html(dinh_dang_ngay_vn(bao_hanh.NgayHetHan))}</span>
                    <span class="nhan_trang_thai ${lop_trang_thai}">${thoat_ky_tu_html(bao_hanh.TrangThai)}</span>
                </div>
            </div>
        </div>
        <div class="hop_lich_su">
            <h4>Lịch sử chăm sóc &amp; xử lý bảo hành (${danh_sach_lich_su.length} lần)</h4>
            ${noi_dung_lich_su}
        </div>
    `;

    them_lop_mo("hop_thoai_chi_tiet_bao_hanh");
};

function dong_hop_thoai_chi_tiet_bao_hanh() {
    bo_lop_mo("hop_thoai_chi_tiet_bao_hanh");
}

window.sua_bao_hanh = function (ma_bh) {
    const bao_hanh = danh_sach_bao_hanh.find(muc => muc.MaBH === ma_bh);
    if (bao_hanh) mo_hop_thoai_bao_hanh(bao_hanh);
};

window.xoa_bao_hanh = function (ma_bh) {
    if (!confirm(`Xóa phiếu bảo hành ${ma_bh}?`)) return;
    danh_sach_bao_hanh = danh_sach_bao_hanh.filter(muc => muc.MaBH !== ma_bh);
    luu_du_lieu_bao_hanh();
    hien_thi_tat_ca_bang();
};




function mo_hop_thoai_khieu_nai(khieu_nai = null) {
    document.getElementById("tieu_de_hop_thoai_khieu_nai").textContent = khieu_nai
        ? `Cập nhật khiếu nại ${khieu_nai.maKN}`
        : "Tiếp nhận khiếu nại mới";
    document.getElementById("dang_sua_ma_kn").value = khieu_nai ? khieu_nai.maKN : "";
    document.getElementById("kn_ma_hoa_don").value = khieu_nai ? khieu_nai.maHD_DV || "" : "";
    document.getElementById("kn_trang_thai").value = khieu_nai ? khieu_nai.trangThai : "Chờ tiếp nhận";
    document.getElementById("kn_noi_dung").value = khieu_nai ? khieu_nai.noiDung : "";
    document.getElementById("kn_ma_ns_xu_ly").value = khieu_nai ? khieu_nai.maNS_XuLy || "" : "";

    them_lop_mo("hop_thoai_khieu_nai");
}

function dong_hop_thoai_khieu_nai() {
    bo_lop_mo("hop_thoai_khieu_nai");
}

function dong_hop_thoai_chi_tiet_khieu_nai() {
    bo_lop_mo("hop_thoai_chi_tiet_khieu_nai");
}

window.xem_chi_tiet_khieu_nai = function (ma_kn) {
    const khieu_nai = danh_sach_khieu_nai.find(muc => muc.maKN === ma_kn);
    if (!khieu_nai) return;

    const lop_trang_thai = lop_trang_thai_khieu_nai[khieu_nai.trangThai] || "trang_thai_cho";
    const cac_trang_thai = ["Chờ tiếp nhận", "Đang xử lý", "Đã giải quyết"];

    document.getElementById("tieu_de_chi_tiet_khieu_nai").textContent = `Chi tiết khiếu nại ${khieu_nai.maKN}`;
    document.getElementById("noi_dung_chi_tiet_khieu_nai").innerHTML = `
        <div class="luoi_chi_tiet">
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Mã hóa đơn dịch vụ</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(khieu_nai.maHD_DV || "-")}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Ngày gửi</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(dinh_dang_ngay_vn(khieu_nai.ngayGui))}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Trạng thái hiện tại</span>
                <div><span class="nhan_trang_thai ${lop_trang_thai}">${thoat_ky_tu_html(khieu_nai.trangThai)}</span></div>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Nội dung</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(khieu_nai.noiDung)}</span>
            </div>
            <div class="muc_chi_tiet">
                <span class="nhan_chi_tiet">Nhân sự xử lý</span>
                <span class="gia_tri_chi_tiet">${thoat_ky_tu_html(khieu_nai.maNS_XuLy || "-")}</span>
            </div>
            <div class="muc_chi_tiet rong_toan_bo">
                <span class="nhan_chi_tiet">Cập nhật nhanh trạng thái</span>
                <div class="nut_doi_trang_thai_nhanh">
                    ${cac_trang_thai.map(trang_thai => `
                        <button type="button" class="nut_loc ${khieu_nai.trangThai === trang_thai ? "dang_chon" : ""}" onclick="dat_trang_thai_khieu_nai('${thoat_ky_tu_html(khieu_nai.maKN)}', '${thoat_ky_tu_html(trang_thai)}')">
                            ${thoat_ky_tu_html(trang_thai)}
                        </button>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    them_lop_mo("hop_thoai_chi_tiet_khieu_nai");
};

window.dat_trang_thai_khieu_nai = function (ma_kn, trang_thai_moi) {
    const khieu_nai = danh_sach_khieu_nai.find(muc => muc.maKN === ma_kn);
    if (!khieu_nai) return;

    khieu_nai.trangThai = trang_thai_moi;
    luu_du_lieu_khieu_nai();
    hien_thi_tat_ca_bang();
    window.xem_chi_tiet_khieu_nai(ma_kn);
};

window.chuyen_buoc_khieu_nai = function (ma_kn) {
    const khieu_nai = danh_sach_khieu_nai.find(muc => muc.maKN === ma_kn);
    if (!khieu_nai) return;
    const trang_thai_ke_tiep = trang_thai_ke_tiep_khieu_nai[khieu_nai.trangThai];
    if (!trang_thai_ke_tiep) return;

    khieu_nai.trangThai = trang_thai_ke_tiep;
    luu_du_lieu_khieu_nai();
    hien_thi_tat_ca_bang();
};

window.sua_khieu_nai = function (ma_kn) {
    const khieu_nai = danh_sach_khieu_nai.find(muc => muc.maKN === ma_kn);
    if (khieu_nai) mo_hop_thoai_khieu_nai(khieu_nai);
};

window.xoa_khieu_nai = function (ma_kn) {
    if (!confirm(`Xóa khiếu nại ${ma_kn}?`)) return;
    danh_sach_khieu_nai = danh_sach_khieu_nai.filter(muc => muc.maKN !== ma_kn);
    luu_du_lieu_khieu_nai();
    hien_thi_tat_ca_bang();
};


function khoi_tao_chi_tiet_bao_hanh() {
    for (var i = 0; i < danh_sach_bao_hanh.length; i++) {
        var bao_hanh = danh_sach_bao_hanh[i];
        if (!Array.isArray(bao_hanh.ChiTietBaoHanh)) {
            bao_hanh.ChiTietBaoHanh = [];
        }

        for (var j = 0; j < bao_hanh.ChiTietBaoHanh.length; j++) {
            var chi_tiet = bao_hanh.ChiTietBaoHanh[j];
            chi_tiet.MaCTDV = tim_ma_ctdv(chi_tiet.MaCTDV);
        }
    }

    khoi_tao_du_lieu_khieu_nai();
    luu_du_lieu_bao_hanh();
    hien_thi_tat_ca_bang();
}

function gan_su_kien_loc(selector, callback) {
    var cac_nut_loc = document.querySelectorAll(selector);
    for (var i = 0; i < cac_nut_loc.length; i++) {
        cac_nut_loc[i].addEventListener("click", function () {
            var cac_nut_cung_nhom = document.querySelectorAll(selector);
            for (var j = 0; j < cac_nut_cung_nhom.length; j++) {
                cac_nut_cung_nhom[j].classList.remove("dang_chon");
            }

            this.classList.add("dang_chon");
            callback(this.getAttribute("data-status") || "all");
        });
    }
}

function gan_su_kien_hop_thoai(ma_id, ham_dong) {
    gan_su_kien_theo_id(ma_id, "click", function (su_kien) {
        if (su_kien.target.id === ma_id) {
            ham_dong();
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {
    kiem_tra_dang_nhap_qt();

    khoi_tao_du_lieu_bao_hanh()
        .then(tai_danh_muc_dich_vu)
        .then(khoi_tao_chi_tiet_bao_hanh);

    gan_su_kien_theo_id("nut_mo_them_bao_hanh", "click", function () {
        mo_hop_thoai_bao_hanh();
    });
    gan_su_kien_theo_id("nut_dong_hop_thoai_bao_hanh", "click", dong_hop_thoai_bao_hanh);
    gan_su_kien_theo_id("nut_huy_hop_thoai_bao_hanh", "click", dong_hop_thoai_bao_hanh);
    gan_su_kien_theo_id("nut_dong_nhat_ky_bao_hanh", "click", dong_hop_thoai_nhat_ky_bao_hanh);
    gan_su_kien_theo_id("nut_huy_nhat_ky_bao_hanh", "click", dong_hop_thoai_nhat_ky_bao_hanh);
    gan_su_kien_theo_id("nut_dong_chi_tiet_bao_hanh", "click", dong_hop_thoai_chi_tiet_bao_hanh);
    gan_su_kien_theo_id("nut_dong_chan_chi_tiet_bh", "click", dong_hop_thoai_chi_tiet_bao_hanh);

    gan_su_kien_theo_id("nut_them_nhat_ky_tu_chi_tiet", "click", function () {
        var ma_bao_hanh = ma_bao_hanh_dang_xem;
        dong_hop_thoai_chi_tiet_bao_hanh();
        if (ma_bao_hanh) {
            window.mo_hop_thoai_nhat_ky_bao_hanh(ma_bao_hanh);
        }
    });

    gan_su_kien_theo_id("nut_mo_them_khieu_nai", "click", function () {
        mo_hop_thoai_khieu_nai();
    });
    gan_su_kien_theo_id("nut_dong_hop_thoai_khieu_nai", "click", dong_hop_thoai_khieu_nai);
    gan_su_kien_theo_id("nut_huy_hop_thoai_khieu_nai", "click", dong_hop_thoai_khieu_nai);
    gan_su_kien_theo_id("nut_dong_chi_tiet_khieu_nai", "click", dong_hop_thoai_chi_tiet_khieu_nai);
    gan_su_kien_theo_id("nut_dong_chan_chi_tiet_kn", "click", dong_hop_thoai_chi_tiet_khieu_nai);

    gan_su_kien_hop_thoai("hop_thoai_bao_hanh", dong_hop_thoai_bao_hanh);
    gan_su_kien_hop_thoai("hop_thoai_nhat_ky_bao_hanh", dong_hop_thoai_nhat_ky_bao_hanh);
    gan_su_kien_hop_thoai("hop_thoai_chi_tiet_bao_hanh", dong_hop_thoai_chi_tiet_bao_hanh);
    gan_su_kien_hop_thoai("hop_thoai_khieu_nai", dong_hop_thoai_khieu_nai);
    gan_su_kien_hop_thoai("hop_thoai_chi_tiet_khieu_nai", dong_hop_thoai_chi_tiet_khieu_nai);

    gan_su_kien_loc("#loc_trang_thai_bao_hanh .nut_loc", function (trang_thai) {
        trang_thai_bao_hanh_dang_loc = trang_thai;
        hien_thi_tat_ca_bang();
    });
    gan_su_kien_loc("#loc_trang_thai_khieu_nai .nut_loc", function (trang_thai) {
        trang_thai_khieu_nai_dang_loc = trang_thai;
        hien_thi_tat_ca_bang();
    });

    var bieu_mau_bao_hanh = document.getElementById("bieu_mau_bao_hanh");
    if (bieu_mau_bao_hanh) {
        bieu_mau_bao_hanh.addEventListener("submit", function (su_kien) {
            su_kien.preventDefault();
            var ma_bh = document.getElementById("bh_ma_bh").value.trim().toUpperCase();
            var ma_bao_hanh_dang_sua = document.getElementById("dang_sua_ma_bh").value;
            var ma_da_ton_tai = false;
            var ban_ghi_hien_tai = null;
            var chi_tiet_bao_hanh = [];

            for (var i = 0; i < danh_sach_bao_hanh.length; i++) {
                if (danh_sach_bao_hanh[i].MaBH === ma_bh && !ma_bao_hanh_dang_sua) {
                    ma_da_ton_tai = true;
                }
                if (danh_sach_bao_hanh[i].MaBH === ma_bao_hanh_dang_sua) {
                    ban_ghi_hien_tai = danh_sach_bao_hanh[i];
                }
            }

            if (ma_da_ton_tai) {
                alert("Mã bảo hành " + ma_bh + " đã tồn tại.");
                return;
            }

            if (ban_ghi_hien_tai && Array.isArray(ban_ghi_hien_tai.ChiTietBaoHanh)) {
                chi_tiet_bao_hanh = ban_ghi_hien_tai.ChiTietBaoHanh;
            }

            var du_lieu_luu = {
                MaBH: ma_bh,
                MaHD_DV: document.getElementById("bh_ma_hoa_don").value.trim().toUpperCase(),
                LoaiBH: document.getElementById("bh_loai_bao_hanh").value.trim(),
                NgayKichHoat: document.getElementById("bh_ngay_kich_hoat").value + "T09:00:00",
                NgayHetHan: document.getElementById("bh_ngay_het_han").value + "T09:00:00",
                TrangThai: document.getElementById("bh_trang_thai").value,
                ChiTietBaoHanh: chi_tiet_bao_hanh
            };

            if (ma_bao_hanh_dang_sua) {
                for (var j = 0; j < danh_sach_bao_hanh.length; j++) {
                    if (danh_sach_bao_hanh[j].MaBH === ma_bao_hanh_dang_sua) {
                        danh_sach_bao_hanh[j] = du_lieu_luu;
                        break;
                    }
                }
            } else {
                danh_sach_bao_hanh.unshift(du_lieu_luu);
            }

            luu_du_lieu_bao_hanh();
            hien_thi_tat_ca_bang();
            dong_hop_thoai_bao_hanh();
        });
    }

    var bieu_mau_nhat_ky = document.getElementById("bieu_mau_nhat_ky_bao_hanh");
    if (bieu_mau_nhat_ky) {
        bieu_mau_nhat_ky.addEventListener("submit", function (su_kien) {
            su_kien.preventDefault();
            var ma_bh = document.getElementById("nhat_ky_ma_bh_muc_tieu").value;
            var bao_hanh = null;

            for (var i = 0; i < danh_sach_bao_hanh.length; i++) {
                if (danh_sach_bao_hanh[i].MaBH === ma_bh) {
                    bao_hanh = danh_sach_bao_hanh[i];
                    break;
                }
            }
            if (!bao_hanh) return;

            if (!Array.isArray(bao_hanh.ChiTietBaoHanh)) {
                bao_hanh.ChiTietBaoHanh = [];
            }

            var lan_su_dung_moi = bao_hanh.ChiTietBaoHanh.length + 1;
            var hau_to_ma = ma_bh.replace(/[^A-Za-z0-9]/g, "").slice(-4) || "BH";
            bao_hanh.ChiTietBaoHanh.push({
                MaCTBH: "CT-" + hau_to_ma + "-" + lan_su_dung_moi,
                MaBH: bao_hanh.MaBH,
                MaCTDV: document.getElementById("nhat_ky_ma_dich_vu").value,
                NgaySuDung: document.getElementById("nhat_ky_ngay_su_dung").value + "T10:00:00",
                LanSuDung: lan_su_dung_moi,
                ChiTietLoi: document.getElementById("nhat_ky_chi_tiet_loi").value.trim()
            });

            luu_du_lieu_bao_hanh();
            hien_thi_tat_ca_bang();
            dong_hop_thoai_nhat_ky_bao_hanh();
        });
    }

    var bieu_mau_khieu_nai = document.getElementById("bieu_mau_khieu_nai");
    if (bieu_mau_khieu_nai) {
        bieu_mau_khieu_nai.addEventListener("submit", function (su_kien) {
            su_kien.preventDefault();
            var ma_khieu_nai_dang_sua = document.getElementById("dang_sua_ma_kn").value;
            var ban_ghi_hien_tai = null;
            var ngay_hom_nay = new Date().toISOString().split("T")[0];

            for (var i = 0; i < danh_sach_khieu_nai.length; i++) {
                if (danh_sach_khieu_nai[i].maKN === ma_khieu_nai_dang_sua) {
                    ban_ghi_hien_tai = danh_sach_khieu_nai[i];
                    break;
                }
            }

            var ngay_gui = ngay_hom_nay;
            if (ban_ghi_hien_tai && ban_ghi_hien_tai.ngayGui) {
                ngay_gui = ban_ghi_hien_tai.ngayGui;
            }

            var du_lieu_luu = {
                maKN: ma_khieu_nai_dang_sua || tao_ma_khieu_nai_moi(),
                maHD_DV: document.getElementById("kn_ma_hoa_don").value.trim().toUpperCase(),
                noiDung: document.getElementById("kn_noi_dung").value.trim(),
                ngayGui: ngay_gui,
                trangThai: document.getElementById("kn_trang_thai").value,
                maNS_XuLy: document.getElementById("kn_ma_ns_xu_ly").value.trim().toUpperCase()
            };

            if (ma_khieu_nai_dang_sua) {
                for (var j = 0; j < danh_sach_khieu_nai.length; j++) {
                    if (danh_sach_khieu_nai[j].maKN === ma_khieu_nai_dang_sua) {
                        danh_sach_khieu_nai[j] = du_lieu_luu;
                        break;
                    }
                }
            } else {
                danh_sach_khieu_nai.unshift(du_lieu_luu);
            }

            luu_du_lieu_khieu_nai();
            hien_thi_tat_ca_bang();
            dong_hop_thoai_khieu_nai();
        });
    }

    document.addEventListener("click", function (su_kien) {
        const thanh_ben = document.getElementById("thanh_ben_qt");
        const nut_mo_thanh_ben = document.getElementById("nut_mo_thanh_ben");
        if (!thanh_ben || !thanh_ben.classList.contains("dang_mo")) {
            return;
        }
        if (thanh_ben.contains(su_kien.target)) {
            return;
        }
        if (nut_mo_thanh_ben && nut_mo_thanh_ben.contains(su_kien.target)) {
            return;
        }
        thanh_ben.classList.remove("dang_mo");
    });
});

function khoi_tao_dau_trang_qt() {
    var vung_dau_trang = document.getElementById("vung_dau_trang");
    var khung_noi_dung_chinh = document.getElementById("khung_chinh_qt");
    var thanh_ben = document.getElementById("thanh_ben_qt");
    var thanh_tren = null;
    if (vung_dau_trang) {
        thanh_tren = vung_dau_trang.querySelector(".thanh_tren_qt");
    }

    if (vung_dau_trang && khung_noi_dung_chinh && thanh_tren) {
        khung_noi_dung_chinh.insertBefore(thanh_tren, khung_noi_dung_chinh.firstChild);
        vung_dau_trang.replaceWith(thanh_ben);
    }

    var trang_dang_mo = window.location.pathname.split("/").pop() || "QL_ChamSocKhachHangvaKhieuNai.html";
    var cac_muc_dieu_huong = document.querySelectorAll(".dieu_huong_thanh_ben .muc_dieu_huong[data-page]");
    for (var i = 0; i < cac_muc_dieu_huong.length; i++) {
        var muc_dieu_huong = cac_muc_dieu_huong[i];
        muc_dieu_huong.classList.toggle("dang_chon", muc_dieu_huong.getAttribute("data-page") === trang_dang_mo);
    }

    var o_tim_kiem = document.getElementById("o_tim_kiem_tong_quan");
    var ten_admin = document.getElementById("ten_hien_thi_qt");

    if (o_tim_kiem) {
        o_tim_kiem.placeholder = "Tìm mã BH, mã KN, hóa đơn, nội dung...";
        o_tim_kiem.addEventListener("input", hien_thi_tat_ca_bang);
    }

    var ten_admin_da_luu = localStorage.getItem("adminUsername");
    if (ten_admin && ten_admin_da_luu) {
        ten_admin.textContent = ten_admin_da_luu;
    }

    gan_su_kien_theo_id("nut_mo_thanh_ben", "click", function (su_kien) {
        su_kien.stopPropagation();
        them_lop_mo("thanh_ben_qt");
    });

    gan_su_kien_theo_id("nut_dong_thanh_ben", "click", function () {
        bo_lop_mo("thanh_ben_qt");
    });

    gan_su_kien_theo_id("nut_dang_xuat", "click", function () {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("adminUsername");
        window.location.href = "DangNhap.html";
    });
}

function tai_dau_trang_qt() {
    var vung_dau_trang = document.getElementById("vung_dau_trang");
    if (!vung_dau_trang) {
        khoi_tao_dau_trang_qt();
        return Promise.resolve();
    }

    return fetch("../includes/header_adm.html")
        .then(function (phan_hoi) {
            if (!phan_hoi.ok) throw new Error("Không thể tải ../includes/header_adm.html");
            return phan_hoi.text();
        })
        .then(function (ma_html) {
            vung_dau_trang.innerHTML = ma_html;
            khoi_tao_dau_trang_qt();
        })
        .catch(function (loi) {
            console.error("Lỗi tải thanh điều hướng quản trị:", loi);
            khoi_tao_dau_trang_qt();
        });
}

document.addEventListener("DOMContentLoaded", tai_dau_trang_qt);