let DS_DichVu = [];
let currentModalServiceId = '';

function formatPriceVND(price) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(price) || 0);
}

function loadServices() {
    fetch('data/dichvu.json')
        .then(response => {
            if (!response.ok) throw new Error('Không thể tải dữ liệu dịch vụ');
            return response.json();
        })
        .then(data => {
            DS_DichVu = data;
            const serviceList = document.getElementById('service-list');
            if (!serviceList) return;

            let htmlContent = '';
            data.forEach(service => {
                htmlContent += `
                    <div class="service-card">
                        <img src="${service.hinhAnh}" alt="${service.tenDV}" class="rounded-img">
                        <div class="service-content">
                            <h3 class="service-name">${service.tenDV}</h3>
                            <p class="service-desc">${service.moTa}</p>
                            <div class="service-bottom">
                                <span class="service-price" style="color: var(--primary-color); font-weight: bold; font-size: 18px;">
                                    ${formatPriceVND(service.gia)}
                                </span>
                                <button type="button" class="btn-book-sm" style="border: none; cursor: pointer;" onclick="openModal('${service.maDV}')">
                                    Xem chi tiết
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            });
            serviceList.innerHTML = htmlContent;
        })
        .catch(error => console.error('Lỗi khi render dịch vụ:', error));
}

function openModal(maDV) {
    const service = DS_DichVu.find(item => item.maDV === maDV);
    if (!service) return;

    const modal = document.getElementById('serviceModal');
    if (!modal) return;

    currentModalServiceId = service.maDV;

    document.getElementById('modal-img').src = service.hinhAnh;
    document.getElementById('modal-title').textContent = service.tenDV;
    document.getElementById('modal-short-desc').textContent = service.moTa;
    document.getElementById('modal-long-desc').textContent = service.chiTietMoTa;
    document.getElementById('modal-price').textContent = formatPriceVND(service.gia);

    const materialsList = document.getElementById('modal-materials');
    materialsList.innerHTML = '';
    if (Array.isArray(service.vatTuDiKem)) {
        service.vatTuDiKem.forEach(vatTu => {
            const li = document.createElement('li');
            li.textContent = vatTu;
            materialsList.appendChild(li);
        });
    }

    modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('serviceModal');
    if (modal) {
        modal.style.display = 'none';
    }
}



function bookFromModal() {
    if (!currentModalServiceId) return;
    sessionStorage.setItem('selectedServiceId', currentModalServiceId);
    window.location.href = 'DatLichHen.html';
}

window.addEventListener('click', (event) => {
    const modal = document.getElementById('serviceModal');
    if (event.target === modal) {
        closeModal();
    }
});


document.addEventListener('DOMContentLoaded', () => {
    loadServices();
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

});
