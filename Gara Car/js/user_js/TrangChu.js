// =========================================
// STATE & HELPERS
// =========================================
let DS_DichVu = [];
let currentModalServiceId = '';

function dinh_dang_tien_vnd(price) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(price) || 0);
}

// =========================================
// DATA & RENDER
// =========================================
function tai_danh_sach_dich_vu() {
    fetch('data/dichvu.json')
        .then(response => {
            if (!response.ok) throw new Error('Không thể tải dữ liệu dịch vụ');
            return response.json();
        })
        .then(data => {
            DS_DichVu = data;
            const serviceList = document.getElementById('danh_sach_dich_vu');
            if (!serviceList) return;

            let htmlContent = '';
            data.forEach(service => {
                htmlContent += `
                    <div class="the_dich_vu">
                        <img src="${service.hinhAnh}" alt="${service.tenDV}" class="anh_bo_tron">
                        <div class="noi_dung_dich_vu">
                            <h3 class="ten_dich_vu">${service.tenDV}</h3>
                            <p class="mo_ta_dich_vu">${service.moTa}</p>
                            <div class="chan_the_dich_vu">
                                <span class="gia_dich_vu" style="color: var(--primary-color); font-weight: bold; font-size: 18px;">
                                    ${dinh_dang_tien_vnd(service.gia)}
                                </span>
                                <button type="button" class="nut_dat_nho" style="border: none; cursor: pointer;" onclick="mo_hop_thoai_dich_vu('${service.maDV}')">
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

// =========================================
// MODAL & ACTIONS
// =========================================
function mo_hop_thoai_dich_vu(maDV) {
    const service = DS_DichVu.find(item => item.maDV === maDV);
    if (!service) return;

    const modal = document.getElementById('hop_thoai_dich_vu');
    if (!modal) return;

    currentModalServiceId = service.maDV;

    document.getElementById('anh_hop_thoai').src = service.hinhAnh;
    document.getElementById('tieu_de_hop_thoai').textContent = service.tenDV;
    document.getElementById('mo_ta_ngan_hop_thoai').textContent = service.moTa;
    document.getElementById('mo_ta_chi_tiet_hop_thoai').textContent = service.chiTietMoTa;
    document.getElementById('gia_hop_thoai').textContent = dinh_dang_tien_vnd(service.gia);

    const materialsList = document.getElementById('danh_sach_vat_tu_hop_thoai');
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

function dong_hop_thoai_dich_vu() {
    const modal = document.getElementById('hop_thoai_dich_vu');
    if (modal) {
        modal.style.display = 'none';
    }
}



function dat_lich_tu_hop_thoai() {
    if (!currentModalServiceId) return;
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
    tai_bo_cuc_trang();
    tai_danh_sach_dich_vu();
});
