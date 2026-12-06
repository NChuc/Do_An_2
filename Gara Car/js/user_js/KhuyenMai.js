document.addEventListener('DOMContentLoaded', () => {
    fetch('includes/header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('header').innerHTML = data;
            
            let currentFile = window.location.pathname.split('/').pop();
            if (currentFile === '') currentFile = 'index.html';

            const menuLinks = document.querySelectorAll('.main-header nav a');
            menuLinks.forEach(link => {
                if (link.getAttribute('href') === currentFile) {
                    link.style.color = '#A31C1B';
                    link.style.fontWeight = 'bold';
                }
            });
        });

    fetch('includes/footer.html')
        .then(response => response.text())
        .then(data => document.getElementById('footer').innerHTML = data);

    loadPromotions();
});

function loadPromotions() {
    fetch('data/KhuyenMai.json')
        .then(response => response.json())
        .then(data => {
            const promoList = document.getElementById('promo-list');
            let htmlContent = '';

            const activePromos = data.filter(promo => 
                promo.TrangThai === "Đang diễn ra" || promo.TrangThai === "Sắp diễn ra"
            );

            const formatDate = (dateString) => {
                const date = new Date(dateString);
                return date.toLocaleDateString('vi-VN');
            };

            activePromos.forEach(promo => {
                const badgeClass = promo.TrangThai === "Đang diễn ra" ? "badge-ongoing" : "badge-upcoming";
                
                htmlContent += `
                    <div class="promo-card">
                        <span class="promo-badge ${badgeClass}">${promo.TrangThai}</span>
                        <h3 class="promo-title">${promo.TenKM}</h3>
                        <div class="promo-discount">GIẢM ${promo.PhanTramGiam}%</div>
                        <div class="promo-date">
                            <i class="far fa-clock"></i> ${formatDate(promo.NgayBatDau)} - ${formatDate(promo.NgayKetThuc)}
                        </div>
                        <a href="DatLichHen.html" class="btn-promo">Đặt lịch ngay</a>
                    </div>
                `;
            });

            promoList.innerHTML = htmlContent;
        })
        .catch(error => console.error('Lỗi khi tải khuyến mãi:', error));
}