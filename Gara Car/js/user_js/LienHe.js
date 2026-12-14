// =========================================
// DATA & RENDER
// =========================================
function tai_thong_tin_lien_he() {
    fetch('data/LienHe.json')
        .then(response => response.json())
        .then(data => {
            const contactList = document.getElementById('danh_sach_lien_he');
            let htmlContent = '';

            data.forEach(coso => {
                htmlContent += `
                    <div class="the_lien_he">
                        <div class="thong_tin_lien_he">
                            <h3>${coso.TenCoSo}</h3>
                            <p><i class="fas fa-map-marker-alt"></i> <strong>Địa chỉ:</strong>&nbsp; ${coso.DiaChi}</p>
                            
                            <p><i class="fas fa-phone"></i> <strong>Hotline:</strong>&nbsp; ${coso.DienThoai}</p>
                            <p><i class="fas fa-envelope"></i> <strong>Email:</strong>&nbsp; ${coso.Email}</p>
                        </div>
                        <div class="ban_do_lien_he">
                            <!-- Chèn link Google Maps trực tiếp vào iframe -->
                            <iframe 
                                src="${coso.BanDo}" 
                                allowfullscreen="" 
                                loading="lazy" 
                                referrerpolicy="no-referrer-when-downgrade">
                            </iframe>
                        </div>
                    </div>
                `;
            });

            contactList.innerHTML = htmlContent;
        })
        .catch(error => console.error('Lỗi khi tải thông tin liên hệ:', error));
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
    tai_thong_tin_lien_he();
});