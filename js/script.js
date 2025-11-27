// Hiển thị ngày hiện tại
function updateCurrentDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').textContent = now.toLocaleDateString('vi-VN', options);
}

// Cập nhật tin mới mỗi giây (giả lập)
function updateBreakingNews() {
    const breakingTexts = [
        "Cập nhật tình hình kinh tế sau bài phát biểu của Thủ tướng - Xem ngay",
        "Bão số 1 áp sát miền Trung, các tỉnh khẩn trương ứng phó",
        "Chứng khoán tăng mạnh sau thông tin tích cực từ Fed",
        "Đội tuyển U23 Việt Nam lọt vào vòng chung kết giải U23 Châu Á"
    ];

    const breakingTextElement = document.querySelector('.breaking-text a');
    let currentIndex = 0;

    setInterval(() => {
        currentIndex = (currentIndex + 1) % breakingTexts.length;
        breakingTextElement.textContent = breakingTexts[currentIndex];
    }, 10000); // Thay đổi tin mỗi 10 giây
}

// Lọc tin tức theo danh mục
function setupCategoryFilter() {
    const categoryItems = document.querySelectorAll('.category-item');

    categoryItems.forEach(item => {
        item.addEventListener('click', function () {
            categoryItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            // Trong thực tế, bạn sẽ gọi API để lấy tin theo danh mục
            console.log('Đã chọn danh mục:', this.textContent);
        });
    });
}

// Load thêm tin khi cuộn đến cuối trang
function setupInfiniteScroll() {
    window.addEventListener('scroll', function () {
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500) {
            // Trong thực tế, bạn sẽ gọi API để load thêm tin
            console.log('Đã đến cuối trang, load thêm tin tức...');
        }
    });
}

// Khởi tạo các sự kiện khi trang được tải
document.addEventListener('DOMContentLoaded', function () {
    updateCurrentDate();
    updateBreakingNews();
    setupCategoryFilter();
    setupInfiniteScroll();
});
