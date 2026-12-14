// =========================================
// DATA, SEARCH & RENDER
// =========================================
function tra_cuu_bao_hanh() {
    const inputVal = document.getElementById('o_nhap_tra_cuu').value.trim();
    const resultDiv = document.getElementById('ket_qua_bao_hanh');

    if (!inputVal) {
        alert('Vui lòng nhập số điện thoại đã đăng ký!');
        return;
    }
    fetch('data/BaoHanh.json')
        .then(res => res.json())
        .then(data => {
            const warranty = data.find(item => item.Sdt.toLowerCase() === inputVal.toLowerCase());

            if (warranty) {
                hien_thi_ket_qua_bao_hanh(warranty);
            } else {
                // Nếu không tìm thấy
                resultDiv.style.display = 'block';
                resultDiv.innerHTML = `
                    <div style="text-align:center; padding: 30px; color: #A31C1B;">
                        <i class="fas fa-exclamation-circle" style="font-size: 50px; margin-bottom: 15px;"></i>
                        <h3>Không tìm thấy số điện thoại: ${inputVal}</h3>
                        <p style="color: #666; margin-top: 10px;">Vui lòng kiểm tra lại số điện thoại đã đăng ký hoặc liên hệ hotline.</p>
                    </div>`;
            }
        })
        .catch(err => console.error('Lỗi tải dữ liệu bảo hành:', err));
}

function hien_thi_ket_qua_bao_hanh(warranty) {
    const resultDiv = document.getElementById('ket_qua_bao_hanh');
    resultDiv.style.display = 'block';

    // Đổi format ngày chuẩn SQL (YYYY-MM-DD) sang định dạng Việt Nam (DD/MM/YYYY)
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN');
    };

    const statusClass = warranty.TrangThai === 'Đang hiệu lực' ? 'trang_thai_hieu_luc' : 'trang_thai_het_han';

    let historyHTML = '';
    if (warranty.ChiTietBaoHanh && warranty.ChiTietBaoHanh.length > 0) {
        let rows = warranty.ChiTietBaoHanh.map(ct => `
            <tr>
                <td style="text-align: center; font-weight: bold;">${ct.LanSuDung}</td>
                <td>${formatDate(ct.NgaySuDung)}</td>
                <td>${ct.ChiTietLoi}</td>
            </tr>
        `).join('');
        
        historyHTML = `
            <table class="bang_lich_su">
                <thead>
                    <tr>
                        <th style="width: 10%; text-align: center;">Lần</th>
                        <th style="width: 25%;">Ngày xử lý</th>
                        <th>Chi tiết lỗi & Khắc phục</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        `;
    } else {
        historyHTML = `<p style="color: #666; font-style: italic; margin-top: 15px; padding: 15px; background: #f9f9f9; border-radius: 10px;">Chưa phát sinh lịch sử sử dụng bảo hành nào.</p>`;
    }

    resultDiv.innerHTML = `
        <div class="dau_ket_qua">
            <h3>Số điện thoại: ${warranty.Sdt}</h3>
            <span class="nhan_trang_thai ${statusClass}">${warranty.TrangThai}</span>
        </div>

        <div class="luoi_thong_tin">
            <div class="muc_thong_tin">
                <label>Gói dịch vụ (LoaiBH)</label>
                <span>${warranty.LoaiBH}</span>
            </div>
            <div class="muc_thong_tin">
                <label>Mã hóa đơn gốc</label>
                <span>${warranty.MaHD_DV}</span>
            </div>
            <div class="muc_thong_tin">
                <label>Ngày kích hoạt</label>
                <span>${formatDate(warranty.NgayKichHoat)}</span>
            </div>
            <div class="muc_thong_tin">
                <label>Ngày hết hạn</label>
                <span>${formatDate(warranty.NgayHetHan)}</span>
            </div>
        </div>

        <div class="khu_vuc_lich_su">
            <h4 style="color: #333; border-left: 4px solid #A31C1B; padding-left: 10px; font-size: 18px;">Lịch sử sử dụng</h4>
            ${historyHTML}
        </div>
    `;
}

// =========================================
// LAYOUT & INITIALIZATION
// =========================================
function tai_bo_cuc_trang() {
    fetch('includes/header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('vung_dau_trang').innerHTML = data;

            let currentFile = window.location.pathname.split('/').pop();
            if (currentFile === '') currentFile = 'index.html';

            const menuLinks = document.querySelectorAll('.dau_trang_chinh nav a');
            menuLinks.forEach(link => {
                if (link.getAttribute('href') === currentFile) {
                    link.style.color = '#A31C1B';
                    link.style.fontWeight = 'bold';
                }
            });
        });

    fetch('includes/footer.html')
        .then(response => response.text())
        .then(data => document.getElementById('vung_chan_trang').innerHTML = data);
}

document.addEventListener('DOMContentLoaded', () => {
    tai_bo_cuc_trang();
    document.getElementById('nut_tra_cuu').addEventListener('click', tra_cuu_bao_hanh);
});