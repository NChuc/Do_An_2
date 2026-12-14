// =========================================
// STATE & HELPERS
// =========================================
let DS_DichVu = [];
let currentModalServiceId = '';

function dinh_dang_tien_vnd(price) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(price) || 0);
}

// =========================================
// DATA, FILTER & RENDER
// =========================================
function hien_thi_dich_vu(services) {
    const serviceList = document.getElementById('danh_sach_dich_vu');
    if (!serviceList) return;

    if (!services || services.length === 0) {
        serviceList.innerHTML = `<div class="thong_bao_trong_bo_loc">Không tìm thấy dịch vụ nào phù hợp với bộ lọc hiện tại.</div>`;
        return;
    }

    serviceList.innerHTML = services.map(service => `
        <div class="the_dich_vu">
            <img src="${service.hinhAnh}" alt="${service.tenDV}" class="anh_bo_tron">
            <div class="noi_dung_dich_vu">
                <h3 class="ten_dich_vu">${service.tenDV}</h3>
                <p class="mo_ta_dich_vu">${service.moTa}</p>
                <div class="chan_the_dich_vu gia_dich_vu" style="text-align: center;">
                    ${dinh_dang_tien_vnd(service.gia)}
                </div>
                <div>
                    <button class="nut_dat_nho" style="border: none; cursor: pointer;" onclick="mo_hop_thoai_dich_vu('${service.maDV}')">
                        Xem chi tiết
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function do_lua_chon_vat_tu(services, filterMaterial) {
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

function ap_dung_bo_loc_dich_vu(filterName, filterPrice, filterMaterial) {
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

    hien_thi_dich_vu(filtered);
}

function tai_danh_sach_dich_vu(filterMaterial) {
    fetch('data/dichvu.json')
        .then(response => response.json())
        .then(data => {
            DS_DichVu = data;
            do_lua_chon_vat_tu(DS_DichVu, filterMaterial);
            hien_thi_dich_vu(DS_DichVu);
        })
        .catch(error => console.error('Lỗi khi tải dịch vụ:', error));
}

// =========================================
// MODAL & ACTIONS
// =========================================
function mo_hop_thoai_dich_vu(maDV) {
    const service = DS_DichVu.find(item => item.maDV === maDV);
    if (!service) return;

    currentModalServiceId = service.maDV; // Lưu mã dịch vụ hiện tại

    document.getElementById('anh_hop_thoai').src = service.hinhAnh;
    document.getElementById('tieu_de_hop_thoai').textContent = service.tenDV;
    document.getElementById('mo_ta_ngan_hop_thoai').textContent = service.moTa;
    document.getElementById('mo_ta_chi_tiet_hop_thoai').textContent = service.chiTietMoTa;
    document.getElementById('gia_hop_thoai').textContent = dinh_dang_tien_vnd(service.gia);

    const materialsList = document.getElementById('danh_sach_vat_tu_hop_thoai');
    materialsList.innerHTML = '';
    service.vatTuDiKem.forEach(vatTu => {
        const li = document.createElement('li');
        li.textContent = vatTu;
        materialsList.appendChild(li);
    });

    document.getElementById('hop_thoai_dich_vu').style.display = 'flex';
}

function dong_hop_thoai_dich_vu() {
    document.getElementById('hop_thoai_dich_vu').style.display = 'none';
}

function dat_lich_tu_hop_thoai() {
    if (!currentModalServiceId) return;

    // Lưu tạm mã dịch vụ sang phiên làm việc và chuyển trang đặt lịch
    sessionStorage.setItem('selectedServiceId', currentModalServiceId);
    window.location.href = 'DatLichHen.html';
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

window.addEventListener('click', (event) => {
    const modal = document.getElementById('hop_thoai_dich_vu');
    if (event.target === modal) {
        dong_hop_thoai_dich_vu();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const filterName = document.getElementById('loc_ten_dich_vu');
    const filterPrice = document.getElementById('loc_gia_dich_vu');
    const filterMaterial = document.getElementById('loc_vat_tu_dich_vu');
    const resetFilterBtn = document.getElementById('nut_dat_lai_bo_loc');

    tai_bo_cuc_trang();
    tai_danh_sach_dich_vu(filterMaterial);

    const onFilterChange = () => ap_dung_bo_loc_dich_vu(filterName, filterPrice, filterMaterial);

    filterName?.addEventListener('input', onFilterChange);
    filterPrice?.addEventListener('change', onFilterChange);
    filterMaterial?.addEventListener('change', onFilterChange);

    resetFilterBtn?.addEventListener('click', () => {
        if (filterName) filterName.value = '';
        if (filterPrice) filterPrice.value = 'all';
        if (filterMaterial) filterMaterial.value = 'all';
        hien_thi_dich_vu(DS_DichVu);
    });
});