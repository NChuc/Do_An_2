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

    loadNews();
});

function loadNews() {
    fetch('data/TinTuc.json')
        .then(response => response.json())
        .then(data => {
            const newsList = document.getElementById('news-list');
            let htmlContent = '';

            const formatDate = (dateString) => {
                const date = new Date(dateString);
                return date.toLocaleDateString('vi-VN');
            };

            data.forEach(news => {
                htmlContent += `
                    <div class="news-card">
                        <div class="news-img-box">
                            <!-- Chú ý: Cần đảm bảo có sẵn các ảnh news-1.jpg, news-2.jpg... trong thư mục images -->
                            <img src="${news.HinhAnh}" alt="${news.TieuDe}" class="news-img" onerror="this.src='images/banner.jpg'">
                        </div>
                        <div class="news-content">
                            <div class="news-meta">
                                <span><i class="far fa-calendar-alt"></i> ${formatDate(news.NgayDang)}</span>
                                <span><i class="far fa-eye"></i> ${news.LuotXem}</span>
                            </div>
                            <a href="#" class="news-title"><h3>${news.TieuDe}</h3></a>
                            <p class="news-summary">${news.TomTat}</p>
                            <a href="#" class="btn-readmore" onclick="alert('Tính năng xem chi tiết sẽ được xây dựng sau!')">Đọc tiếp <i class="fas fa-arrow-right" style="margin-left: 5px;"></i></a>
                        </div>
                    </div>
                `;
            });

            newsList.innerHTML = htmlContent;
        })
        .catch(error => console.error('Lỗi khi tải tin tức:', error));
}