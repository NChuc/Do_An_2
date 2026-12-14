// =========================================
// DATA & RENDER
// =========================================
function tai_khuyen_mai() {
    fetch('data/KhuyenMai.json')
        .then(response => response.json())
        .then(data => {
            const promoList = document.getElementById('danh_sach_khuyen_mai');
            let htmlContent = '';

            const activePromos = data.filter(promo => 
                promo.TrangThai === "Đang diễn ra" || promo.TrangThai === "Sắp diễn ra"
            );

            const formatDate = (dateString) => {
                const date = new Date(dateString);
                return date.toLocaleDateString('vi-VN');
            };

            activePromos.forEach(promo => {
                const badgeClass = promo.TrangThai === "Đang diễn ra" ? "nhan_dang_dien_ra" : "nhan_sap_dien_ra";
                
                htmlContent += `
                    <div class="the_khuyen_mai">
                        <span class="nhan_khuyen_mai ${badgeClass}">${promo.TrangThai}</span>
                        <h3 class="tieu_de_khuyen_mai">${promo.TenKM}</h3>
                        <div class="muc_giam_gia">GIẢM ${promo.PhanTramGiam}%</div>
                        <div class="ngay_khuyen_mai">
                            <i class="far fa-clock"></i> ${formatDate(promo.NgayBatDau)} - ${formatDate(promo.NgayKetThuc)}
                        </div>
                        <a href="DatLichHen.html" class="nut_khuyen_mai">Đặt lịch ngay</a>
                    </div>
                `;
            });

            promoList.innerHTML = htmlContent;
        })
        .catch(error => console.error('Lỗi khi tải khuyến mãi:', error));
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
    tai_khuyen_mai();
});