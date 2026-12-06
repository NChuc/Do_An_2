const STORAGE_BOOKINGS_KEY = 'autogara_lichhen';

const DS_LichHen_MacDinh = [
    {
        maLich: 'LH001',
        hoTen: 'Nguyễn Minh Tuấn',
        sdt: '0912345678',
        email: 'tuan.nguyen@gmail.com',
        bienSo: '30H-482.19',
        dichVuChinh: 'Dán phim cách nhiệt 3M Crystalline',
        dichVuPhu: 'Rửa xe chi tiết (Detailing)',
        ngayHen: '2026-12-03',
        gioHen: '08:30',
        trangThai: 'Đang thực hiện',
        ghiChu: 'Khách yêu cầu dán gói kính lái chống chói.'
    },
    {
        maLich: 'LH002',
        hoTen: 'Trần Thu Hà',
        sdt: '0987654321',
        email: 'thuha.tran@gmail.com',
        bienSo: '29K-159.84',
        dichVuChinh: 'Rửa xe chi tiết (Detailing)',
        dichVuPhu: '',
        ngayHen: '2026-12-03',
        gioHen: '09:45',
        trangThai: 'Chờ xác nhận',
        ghiChu: 'Khách đặt qua website, chờ gọi xác nhận khung giờ.'
    },
    {
        maLich: 'LH003',
        hoTen: 'Lê Hoàng Nam',
        sdt: '0904556677',
        email: 'hoangnam.le@gmail.com',
        bienSo: '89A-204.67',
        dichVuChinh: 'Vệ sinh nội thất toàn diện',
        dichVuPhu: 'Vệ sinh khoang máy hơi nước nóng',
        ngayHen: '2026-12-03',
        gioHen: '11:00',
        trangThai: 'Hoàn tất',
        ghiChu: 'Đã nghiệm thu và bàn giao xe lúc 14:30.'
    },
    {
        maLich: 'LH004',
        hoTen: 'Phạm Quốc Bảo',
        sdt: '0936112233',
        email: 'quocbao.pham@gmail.com',
        bienSo: '30G-771.05',
        dichVuChinh: 'Tẩy ố mốc kính xe',
        dichVuPhu: '',
        ngayHen: '2026-12-04',
        gioHen: '14:00',
        trangThai: 'Chờ xác nhận',
        ghiChu: 'Kính lái bị ố nước mưa lâu ngày.'
    },
    {
        maLich: 'LH005',
        hoTen: 'Đỗ Lan Hương',
        sdt: '0978998877',
        email: 'lanhuong.do@gmail.com',
        bienSo: '15A-612.90',
        dichVuChinh: 'Độ cửa hít tự động',
        dichVuPhu: 'Phủ Ceramic Pro 9H',
        ngayHen: '2026-12-04',
        gioHen: '15:30',
        trangThai: 'Đang thực hiện',
        ghiChu: 'Đang lắp bộ cửa hít 4 cánh.'
    }
];

function getStoredBookings() {
    const saved = localStorage.getItem(STORAGE_BOOKINGS_KEY);
    if (saved === null) {
        return [...DS_LichHen_MacDinh];
    }

    try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [...DS_LichHen_MacDinh];
    } catch {
        return [...DS_LichHen_MacDinh];
    }
}

function generateNextBookingCode(bookings) {
    let maxNum = 0;
    bookings.forEach(item => {
        const num = parseInt(String(item.maLich || '').replace(/\D/g, ''), 10);
        if (!Number.isNaN(num) && num > maxNum) {
            maxNum = num;
        }
    });
    return `LH${String(maxNum + 1).padStart(3, '0')}`;
}

function getSelectedServiceName(selectEl) {
    if (!selectEl || !selectEl.value) return '';
    const option = selectEl.options[selectEl.selectedIndex];
    return option ? option.textContent.trim() : '';
}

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


    // 3. Tải danh sách dịch vụ 1 lần duy nhất cho các ô .service-select
    fetch('data/dichvu.json')
        .then(response => response.json())
        .then(data => {
            const selectElements = document.querySelectorAll('.service-select');
            const preselectedMaDV = sessionStorage.getItem('selectedServiceId');

            selectElements.forEach(selectDichVu => {
                data.forEach(service => {
                    const option = document.createElement('option');
                    option.value = service.maDV;
                    option.textContent = service.tenDV;
                    selectDichVu.appendChild(option);
                });
            });

            const firstServiceSelect = document.getElementById('dichvu');
            if (firstServiceSelect && preselectedMaDV) {
                firstServiceSelect.value = preselectedMaDV;
                sessionStorage.removeItem('selectedServiceId');
            }
        })
        .catch(error => console.error('Lỗi khi tải dịch vụ:', error));

    // 4. Chặn nhập chữ ở ô Số điện thoại và kiểm tra khi gửi form
    const sdtInput = document.getElementById('sdt');
    const bookingForm = document.getElementById('bookingForm') || document.querySelector('form');

    if (sdtInput) {
        sdtInput.addEventListener('input', () => {
            sdtInput.value = sdtInput.value.replace(/\D/g, '');
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (sdtInput) {
                const phoneValue = sdtInput.value.trim();
                const phoneRegex = /^0\d{9,10}$/;

                if (!phoneRegex.test(phoneValue)) {
                    alert('Vui lòng nhập số điện thoại hợp lệ (10 - 11 chữ số, bắt đầu bằng số 0).');
                    sdtInput.focus();
                    return;
                }
            }

            const dichVuSelect = document.getElementById('dichvu');
            const dichVuChinh = getSelectedServiceName(dichVuSelect);
            if (!dichVuChinh) {
                alert('Vui lòng chọn dịch vụ muốn đặt lịch.');
                dichVuSelect?.focus();
                return;
            }

            const dichVuPhuList = [
                getSelectedServiceName(document.getElementById('dichvu2')),
                getSelectedServiceName(document.getElementById('dichvu3'))
            ].filter(Boolean);

            const currentBookings = getStoredBookings();
            const newBooking = {
                maLich: generateNextBookingCode(currentBookings),
                hoTen: (document.getElementById('hoten')?.value || '').trim(),
                sdt: (sdtInput?.value || '').trim(),
                email: (document.getElementById('email')?.value || '').trim(),
                bienSo: (document.getElementById('bienso')?.value || '').trim().toUpperCase() || 'Chưa cung cấp',
                dichVuChinh,
                dichVuPhu: dichVuPhuList.join(', '),
                ngayHen: document.getElementById('ngayhen')?.value || '',
                gioHen: document.getElementById('giohen')?.value || '',
                trangThai: 'Chờ xác nhận',
                ghiChu: (document.getElementById('ghichu')?.value || '').trim()
            };

            currentBookings.unshift(newBooking);
            localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(currentBookings));

            alert(`Đặt lịch thành công! Mã lịch hẹn của bạn là ${newBooking.maLich}. Chúng tôi sẽ liên hệ lại với bạn sớm nhất.`);
            bookingForm.reset();
        });
    }
});