# DailyNews — Báo điện tử & Tin tức 24/7

Trang web tin tức chuyên nghiệp, hiện đại, chuẩn SEO và sẵn sàng deploy ngay lên **Vercel**, **Netlify**, **GitHub Pages** hoặc **Cloudflare Pages** mà không cần bước build phức tạp.

## Tính năng nổi bật

- **Bố cục tòa soạn hiện đại**: Hero grid tin nổi bật, tin tiêu điểm, danh sách tin đọc nhiều và widget thị trường.
- **Tin nóng (Breaking Ticker)**: Tự động chuyển tin và hỗ trợ điều hướng thủ công, nhấp để đọc ngay.
- **Tìm kiếm & Lọc tức thì**: Tìm kiếm theo từ khóa/tag (phím tắt `/`), lọc theo 10 chuyên mục, sắp xếp mới nhất / đọc nhiều nhất, phân trang *Xem thêm*.
- **Trình đọc bài viết (Article Reader)**:
  - Thanh tiến độ đọc theo vị trí cuộn.
  - Tăng/giảm cỡ chữ (`A-` / `A+`), lưu tùy chọn trên trình duyệt.
  - Nghe đọc bài viết bằng giọng nói (Web Speech API).
  - Chia sẻ liên kết (URL hash `#article/<id>`), tin liên quan.
- **Lưu tin & Bình luận**: Lưu bài viết yêu thích, bình luận và thích bình luận (lưu bền vững qua `localStorage`).
- **Chế độ Sáng / Tối (Dark Mode)**: Tự động nhận diện giao diện hệ thống và cho phép chuyển đổi nhanh.
- **Responsive & PWA-ready**: Tối ưu cho Desktop, Tablet, Mobile (có menu drawer), kèm `manifest.json`, `robots.txt`, `sitemap.xml`, `vercel.json`.

## Cấu trúc thư mục

```text
Web-news-demo/
├── index.html
├── manifest.json
├── robots.txt
├── sitemap.xml
├── vercel.json
├── css/
│   └── style.css
└── js/
    ├── data.js
    └── script.js
```

## Chạy thử trên máy

Mở trực tiếp `index.html` hoặc chạy static server:

```bash
npx serve .
# hoặc
python -m http.server 8080
```

## Hướng dẫn Deploy nhanh

- **Vercel**: Chạy `vercel` hoặc kết nối repo GitHub trên [vercel.com](https://vercel.com) (Framework Preset: *Other*, Output Directory: `.`).
- **Netlify**: Kéo thả thư mục vào Netlify Drop hoặc kết nối repo GitHub.
- **GitHub Pages**: Vào **Settings → Pages**, chọn branch `main` và thư mục `/ (root)`.
