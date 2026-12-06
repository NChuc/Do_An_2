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


    loadContacts();
});

function loadContacts() {
    fetch('data/LienHe.json')
        .then(response => response.json())
        .then(data => {
            const contactList = document.getElementById('contact-list');
            let htmlContent = '';

            data.forEach(coso => {
                htmlContent += `
                    <div class="contact-card">
                        <div class="contact-info">
                            <h3>${coso.TenCoSo}</h3>
                            <p><i class="fas fa-map-marker-alt"></i> <strong>Địa chỉ:</strong>&nbsp; ${coso.DiaChi}</p>
                            
                            <p><i class="fas fa-phone"></i> <strong>Hotline:</strong>&nbsp; ${coso.DienThoai}</p>
                            <p><i class="fas fa-envelope"></i> <strong>Email:</strong>&nbsp; ${coso.Email}</p>
                        </div>
                        <div class="contact-map">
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