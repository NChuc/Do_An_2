// =========================================
// DATA & RENDER
// =========================================
function tai_tin_tuc() {
    fetch('data/TinTuc.json')
        .then(response => response.json())
        .then(data => {
            const newsList = document.getElementById('danh_sach_tin_tuc');
            let htmlContent = '';

            const formatDate = (dateString) => {
                const date = new Date(dateString);
                return date.toLocaleDateString('vi-VN');
            };

            data.forEach(news => {
                htmlContent += `
                    <div class="the_tin_tuc">
                        <div class="khung_anh_tin_tuc">
                            <!-- Chú ý: Cần đảm bảo có sẵn các ảnh news-1.jpg, news-2.jpg... trong thư mục images -->
                            <img src="${news.HinhAnh}" alt="${news.TieuDe}" class="anh_tin_tuc" onerror="this.src='images/banner.jpg'">
                        </div>
                        <div class="noi_dung_tin_tuc">
                            <div class="thong_tin_tin_tuc">
                                <span><i class="far fa-calendar-alt"></i> ${formatDate(news.NgayDang)}</span>
                                <span><i class="far fa-eye"></i> ${news.LuotXem}</span>
                            </div>
                            <a href="#" class="tieu_de_tin_tuc"><h3>${news.TieuDe}</h3></a>
                            <p class="tom_tat_tin_tuc">${news.TomTat}</p>
                            <a href="#" class="nut_xem_them" onclick="alert('Tính năng xem chi tiết sẽ được xây dựng sau!')">Đọc tiếp <i class="fas fa-arrow-right" style="margin-left: 5px;"></i></a>
                        </div>
                    </div>
                `;
            });

            newsList.innerHTML = htmlContent;
        })
        .catch(error => console.error('Lỗi khi tải tin tức:', error));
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
    tai_tin_tuc();
});