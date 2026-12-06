let DS_DichVu = [];

function formatPriceVND(price) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(price) || 0);
}

function renderServices(services) {
    const serviceList = document.getElementById('service-list');
    if (!serviceList) return;

    if (!services || services.length === 0) {
        serviceList.innerHTML = `<div class="empty-filter-msg">Không tìm thấy dịch vụ nào phù hợp với bộ lọc hiện tại.</div>`;
        return;
    }

    serviceList.innerHTML = services.map(service => `
        <div class="service-card">
            <img src="${service.hinhAnh}" alt="${service.tenDV}" class="rounded-img">
            <div class="service-content">
                <h3 class="service-name">${service.tenDV}</h3>
                <p class="service-desc">${service.moTa}</p>
                <div class="service-bottom service-price" style="text-align: center;">
                    ${formatPriceVND(service.gia)}
                </div>
                <div>
                    <button class="btn-book-sm" style="border: none; cursor: pointer;" onclick="openModal('${service.maDV}')">
                        Xem chi tiết
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function populateMaterialOptions(services, filterMaterial) {
    if (!filterMaterial) return;

    const materialSet = new Set();
    services.forEach(service => {
        if (Array.isArray(service.vatTuDiKem)) {
            service.vatTuDiKem.forEach(item => {
                if (item && item.trim()) {
                    materialSet.add(item.trim());
                }
            });
        }
    });

    Array.from(materialSet)
        .sort((a, b) => a.localeCompare(b, 'vi'))
        .forEach(material => {
            const option = document.createElement('option');
            option.value = material;
            option.textContent = material;
            filterMaterial.appendChild(option);
        });
}

function applyFilters(filterName, filterPrice, filterMaterial) {
    const keyword = (filterName?.value || '').trim().toLowerCase();
    const priceRange = filterPrice?.value || 'all';
    const selectedMaterial = filterMaterial?.value || 'all';

    const filtered = DS_DichVu.filter(service => {
        const matchName = !keyword || (service.tenDV && service.tenDV.toLowerCase().includes(keyword));

        const price = Number(service.gia) || 0;
        let matchPrice = true;
        if (priceRange === 'under-1m') matchPrice = price < 1000000;
        else if (priceRange === '1m-5m') matchPrice = price >= 1000000 && price <= 5000000;
        else if (priceRange === '5m-10m') matchPrice = price > 5000000 && price <= 10000000;
        else if (priceRange === 'over-10m') matchPrice = price > 10000000;

        const matchMaterial =
            selectedMaterial === 'all' ||
            (Array.isArray(service.vatTuDiKem) && service.vatTuDiKem.includes(selectedMaterial));

        return matchName && matchPrice && matchMaterial;
    });

    renderServices(filtered);
}

function loadServices(filterMaterial) {
    fetch('data/dichvu.json')
        .then(response => response.json())
        .then(data => {
            DS_DichVu = data;
            populateMaterialOptions(DS_DichVu, filterMaterial);
            renderServices(DS_DichVu);
        })
        .catch(error => console.error('Lỗi khi tải dịch vụ:', error));
}

function loadLayout() {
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

}

function openModal(maDV) {
    const service = DS_DichVu.find(item => item.maDV === maDV);
    if (!service) return;

    document.getElementById('modal-img').src = service.hinhAnh;
    document.getElementById('modal-title').textContent = service.tenDV;
    document.getElementById('modal-short-desc').textContent = service.moTa;
    document.getElementById('modal-long-desc').textContent = service.chiTietMoTa;
    document.getElementById('modal-price').textContent = formatPriceVND(service.gia);

    const materialsList = document.getElementById('modal-materials');
    materialsList.innerHTML = '';
    service.vatTuDiKem.forEach(vatTu => {
        const li = document.createElement('li');
        li.textContent = vatTu;
        materialsList.appendChild(li);
    });

    document.getElementById('serviceModal').style.display = 'flex';
}

// luu tam ma dv
let currentModalServiceId = '';

function openModal(maDV) {
    const service = DS_DichVu.find(item => item.maDV === maDV);
    if (!service) return;

    currentModalServiceId = service.maDV; // Lưu mã dịch vụ hiện tại

    document.getElementById('modal-img').src = service.hinhAnh;
    document.getElementById('modal-title').textContent = service.tenDV;
    document.getElementById('modal-short-desc').textContent = service.moTa;
    document.getElementById('modal-long-desc').textContent = service.chiTietMoTa;
    document.getElementById('modal-price').textContent = formatPriceVND(service.gia);

    const materialsList = document.getElementById('modal-materials');
    materialsList.innerHTML = '';
    service.vatTuDiKem.forEach(vatTu => {
        const li = document.createElement('li');
        li.textContent = vatTu;
        materialsList.appendChild(li);
    });

    document.getElementById('serviceModal').style.display = 'flex';
}


function bookFromModal() {
    if (!currentModalServiceId) return;

    // Lưu tạm mã dịch vụ sang phiên làm việc và chuyển trang đặt lịch
    sessionStorage.setItem('selectedServiceId', currentModalServiceId);
    window.location.href = 'DatLichHen.html';
}

// dong popup
function closeModal() {
    document.getElementById('serviceModal').style.display = 'none';
}

window.addEventListener('click', (event) => {
    const modal = document.getElementById('serviceModal');
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const filterName = document.getElementById('filterName');
    const filterPrice = document.getElementById('filterPrice');
    const filterMaterial = document.getElementById('filterMaterial');
    const resetFilterBtn = document.getElementById('resetFilterBtn');

    loadLayout();
    loadServices(filterMaterial);

    const onFilterChange = () => applyFilters(filterName, filterPrice, filterMaterial);

    filterName?.addEventListener('input', onFilterChange);
    filterPrice?.addEventListener('change', onFilterChange);
    filterMaterial?.addEventListener('change', onFilterChange);

    resetFilterBtn?.addEventListener('click', () => {
        if (filterName) filterName.value = '';
        if (filterPrice) filterPrice.value = 'all';
        if (filterMaterial) filterMaterial.value = 'all';
        renderServices(DS_DichVu);
    });
});