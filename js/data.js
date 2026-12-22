// Dữ liệu bài viết, thị trường và trang thông tin cho DailyNews
window.DAILY_NEWS_DATA = {
    categories: [
        "Tất cả",
        "Thời sự",
        "Thế giới",
        "Kinh doanh",
        "Công nghệ",
        "Thể thao",
        "Giải trí",
        "Sức khỏe",
        "Giáo dục",
        "Pháp luật"
    ],

    market: [
        { name: "VN-Index", value: "1.284,50", change: "+0,84%", up: true },
        { name: "Vàng SJC", value: "86,50 tr/lượng", change: "+0,45%", up: true },
        { name: "USD / VND", value: "25.380", change: "-0,08%", up: false },
        { name: "Bitcoin (BTC)", value: "$96.420", change: "+2,15%", up: true }
    ],

    articles: [
        {
            id: "kinh-te-chinh-phu-thuc-day-dau-tu-cong",
            title: "Đẩy mạnh giải ngân đầu tư công và hạ tầng chiến lược tạo động lực tăng trưởng mới",
            category: "Kinh tế",
            author: "Minh Quân",
            authorRole: "Phóng viên Kinh tế",
            publishedAt: "2026-12-22T09:15:00",
            timeLabel: "45 phút trước",
            readingTime: "4 phút đọc",
            views: 28450,
            featured: true,
            highlight: false,
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
            caption: "Các dự án hạ tầng giao thông và đô thị trọng điểm đang được tăng tốc triển khai.",
            tags: ["Đầu tư công", "Kinh tế vĩ mô", "Hạ tầng"],
            summary: "Chính phủ yêu cầu các bộ, ngành và địa phương tập trung tháo gỡ vướng mắc thủ tục, đẩy nhanh tiến độ các dự án cao tốc và hạ tầng năng lượng trọng điểm.",
            content: [
                "Trong phiên họp chuyên đề sáng nay, lãnh đạo Chính phủ nhấn mạnh giải ngân vốn đầu tư công tiếp tục là một trong những động lực quan trọng nhất thúc đẩy tăng trưởng kinh tế bền vững.",
                "Nhiều dự án đường bộ cao tốc Bắc - Nam, cảng hàng không quốc tế và lưới điện truyền tải đang bước vào giai đoạn nước rút, đòi hỏi sự phối hợp đồng bộ từ khâu giải phóng mặt bằng đến cung ứng vật liệu xây dựng.",
                "<blockquote>\"Mỗi đồng vốn đầu tư công giải ngân đúng tiến độ không chỉ tạo việc làm mà còn mở ra không gian phát triển mới cho doanh nghiệp tư nhân và thu hút dòng vốn FDI chất lượng cao.\"</blockquote>",
                "Các chuyên gia kinh tế nhận định, khi hạ tầng logistics được cải thiện đồng bộ, chi phí vận tải của doanh nghiệp sản xuất và xuất khẩu có thể giảm từ 12% đến 15% trong trung hạn.",
                "Bên cạnh đó, Bộ Tài chính và Ngân hàng Nhà nước tiếp tục điều hành chính sách tài khóa - tiền tệ linh hoạt, giữ ổn định tỷ giá và kiểm soát lạm phát trong ngưỡng mục tiêu."
            ]
        },
        {
            id: "thoi-su-goi-an-sinh-xa-hoi-20000-ty",
            title: "Gói hỗ trợ an sinh xã hội 20.000 tỷ đồng chính thức được triển khai trên toàn quốc",
            category: "Thời sự",
            author: "Lan Hương",
            authorRole: "Biên tập viên Thời sự",
            publishedAt: "2026-12-22T08:30:00",
            timeLabel: "1 giờ trước",
            readingTime: "5 phút đọc",
            views: 34120,
            featured: true,
            highlight: true,
            image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
            caption: "Chính sách hỗ trợ tập trung vào người lao động, hộ gia đình khó khăn và vùng chịu ảnh hưởng thiên tai.",
            tags: ["An sinh xã hội", "Chính sách mới", "Thời sự"],
            summary: "Chính phủ vừa ban hành Nghị định hướng dẫn triển khai gói hỗ trợ an sinh xã hội trị giá 20.000 tỷ đồng, bảo đảm chi trả minh bạch qua tài khoản định danh.",
            content: [
                "Theo Nghị định mới ban hành, đối tượng thụ hưởng bao gồm người lao động bị giảm giờ làm, hộ nghèo, hộ cận nghèo và các gia đình tại địa phương chịu thiệt hại nặng nề bởi thiên tai.",
                "Điểm mới nổi bật của chương trình năm nay là toàn bộ quy trình rà soát và chi trả được tích hợp trên nền tảng dữ liệu dân cư quốc gia, giúp rút ngắn thời gian xét duyệt xuống còn 3 ngày làm việc.",
                "<blockquote>\"Mục tiêu cao nhất là hỗ trợ đúng người, đúng thời điểm, không để xảy ra tình trạng chậm trễ hay trục lợi chính sách.\"</blockquote>",
                "Các địa phương đã hoàn tất tập huấn cho cán bộ cơ sở và công bố đường dây nóng tiếp nhận phản ánh của người dân 24/7."
            ]
        },
        {
            id: "cong-nghe-ai-tien-phong-y-te-viet-nam",
            title: "Ứng dụng trí tuệ nhân tạo hỗ trợ chẩn đoán sớm bệnh lý tim mạch tại bệnh viện tuyến đầu",
            category: "Công nghệ",
            author: "Hoàng Nam",
            authorRole: "Chuyên mục Công nghệ",
            publishedAt: "2026-12-22T07:50:00",
            timeLabel: "2 giờ trước",
            readingTime: "4 phút đọc",
            views: 21900,
            featured: true,
            highlight: false,
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
            caption: "Hệ thống AI phân tích hình ảnh y khoa giúp rút ngắn thời gian đọc phim xuống còn vài giây.",
            tags: ["AI", "Y tế số", "Chuyển đổi số"],
            summary: "Hệ thống phân tích hình ảnh y khoa do kỹ sư Việt Nam phát triển đạt độ chính xác hơn 96%, hỗ trợ bác sĩ phát hiện sớm tổn thương mạch vành.",
            content: [
                "Sau hơn hai năm thử nghiệm lâm sàng trên 50.000 hồ sơ bệnh án, nền tảng AI hỗ trợ chẩn đoán hình ảnh đã chính thức được đưa vào vận hành tại nhiều bệnh viện đa khoa lớn.",
                "Công cụ cho phép tự động khoanh vùng những dấu hiệu bất thường trên phim chụp CT và MRI, giúp bác sĩ có thêm dữ liệu tham chiếu khách quan trước khi đưa ra phác đồ điều trị.",
                "Đại diện nhóm nghiên cứu cho biết hệ thống được huấn luyện trên bộ dữ liệu đặc thù của người Việt Nam, tuân thủ nghiêm ngặt tiêu chuẩn bảo mật thông tin y tế."
            ]
        },
        {
            id: "the-gioi-hoi-nghi-thuong-dinh-khi-hau",
            title: "Hội nghị thượng đỉnh quốc tế về biến đổi khí hậu thông qua cam kết năng lượng sạch mới",
            category: "Thế giới",
            author: "Thanh Thảo",
            authorRole: "Phóng viên Quốc tế",
            publishedAt: "2026-12-22T07:10:00",
            timeLabel: "3 giờ trước",
            readingTime: "5 phút đọc",
            views: 18750,
            featured: true,
            highlight: false,
            image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80",
            caption: "Năng lượng tái tạo và lưu trữ điện quy mô lớn là tâm điểm thảo luận của hơn 120 quốc gia.",
            tags: ["Biến đổi khí hậu", "Năng lượng xanh", "Quốc tế"],
            summary: "Các quốc gia tham dự hội nghị đã thống nhất gói tài chính khí hậu mới nhằm hỗ trợ các nền kinh tế đang phát triển chuyển dịch sang điện gió và điện mặt trời.",
            content: [
                "Sau nhiều ngày đàm phán căng thẳng, các nhà lãnh đạo thế giới đã đạt được đồng thuận lịch sử về việc tăng gấp ba công suất năng lượng tái tạo vào năm 2030.",
                "Quỹ chuyển dịch xanh trị giá hàng trăm tỷ USD sẽ ưu tiên cấp vốn vay ưu đãi cho các dự án lưới điện thông minh, pin lưu trữ và giao thông điện hóa.",
                "Các tổ chức môi trường đánh giá đây là bước tiến quan trọng, nhưng nhấn mạnh cần có cơ chế giám sát thực thi minh bạch hàng năm."
            ]
        },
        {
            id: "kinh-te-gia-vang-lap-dinh-moi",
            title: "Giá vàng trong nước biến động mạnh theo đà tăng của thị trường quốc tế",
            category: "Kinh tế",
            author: "Quốc Bảo",
            authorRole: "Phóng viên Tài chính",
            publishedAt: "2026-12-22T06:40:00",
            timeLabel: "4 giờ trước",
            readingTime: "3 phút đọc",
            views: 31200,
            featured: false,
            highlight: false,
            image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80",
            caption: "Nhà đầu tư theo dõi sát diễn biến lãi suất và dòng tiền trên thị trường kim loại quý.",
            tags: ["Giá vàng", "Tài chính", "Thị trường"],
            summary: "Chênh lệch giữa giá mua và bán được các doanh nghiệp nới rộng nhằm phòng ngừa rủi ro khi giá thế giới liên tục thử thách vùng kháng cự mới.",
            content: [
                "Mở cửa phiên giao dịch sáng nay, giá vàng miếng và vàng nhẫn đồng loạt điều chỉnh tăng theo xu hướng đi lên của giá vàng giao ngay thế giới.",
                "Các chuyên gia tài chính khuyến cáo nhà đầu tư cá nhân cần thận trọng, tránh tâm lý mua đuổi theo đám đông và nên phân bổ danh mục tài sản hợp lý."
            ]
        },
        {
            id: "the-thao-u23-viet-nam-vao-chung-ket",
            title: "Đội tuyển U23 Việt Nam xuất sắc giành vé vào chung kết giải châu lục",
            category: "Thể thao",
            author: "Đức Anh",
            authorRole: "Phóng viên Thể thao",
            publishedAt: "2026-12-22T05:30:00",
            timeLabel: "5 giờ trước",
            readingTime: "4 phút đọc",
            views: 42800,
            featured: false,
            highlight: false,
            image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
            caption: "Tinh thần thi đấu quả cảm giúp U23 Việt Nam vượt qua đối thủ mạnh ở trận bán kết.",
            tags: ["U23 Việt Nam", "Bóng đá", "Thể thao"],
            summary: "Chiến thắng thuyết phục với lối chơi kỷ luật và những pha phản công sắc bén đưa U23 Việt Nam tiến thẳng vào trận tranh ngôi vô địch.",
            content: [
                "Ngay từ những phút đầu tiên, các học trò của ban huấn luyện đã triển khai thế trận pressing tầm cao đầy tự tin, hóa giải hoàn toàn tuyến giữa đối phương.",
                "Bàn thắng quyết định trong hiệp hai từ một pha phối hợp tam giác mẫu mực đã làm bùng nổ khán đài với hàng nghìn cổ động viên áo đỏ sao vàng.",
                "Toàn đội sẽ có hai ngày hồi phục thể lực trước khi bước vào trận chung kết được người hâm mộ cả nước chờ đợi."
            ]
        },
        {
            id: "cong-nghe-ha-tang-5g-phu-song-toan-quoc",
            title: "Mạng 5G thương mại mở rộng phủ sóng tới 63 tỉnh thành, tốc độ vượt 1 Gbps",
            category: "Công nghệ",
            author: "Hoàng Nam",
            authorRole: "Chuyên mục Công nghệ",
            publishedAt: "2026-12-21T20:00:00",
            timeLabel: "Hôm qua",
            readingTime: "3 phút đọc",
            views: 16400,
            featured: false,
            highlight: false,
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
            caption: "Hạ tầng viễn thông thế hệ mới mở đường cho nhà máy thông minh và đô thị số.",
            tags: ["5G", "Viễn thông", "Công nghệ"],
            summary: "Các nhà mạng lớn đồng loạt nâng cấp trạm phát sóng 5G tại các khu công nghiệp, sân bay và trung tâm đô thị lớn.",
            content: [
                "Việc mở rộng vùng phủ sóng 5G giúp độ trễ kết nối giảm xuống dưới 10 mili-giây, đáp ứng yêu cầu khắt khe của các dây chuyền sản xuất tự động hóa.",
                "Người dùng di động phổ thông cũng có thể trải nghiệm truyền phát video độ phân giải 4K và họp trực tuyến mượt mà ngay cả ở khu vực đông người."
            ]
        },
        {
            id: "van-hoa-le-hoi-ao-dai-di-san",
            title: "Không gian nghệ thuật Áo dài và Di sản thu hút hơn 100.000 lượt khách tham quan",
            category: "Văn hóa",
            author: "Ngọc Mai",
            authorRole: "Phóng viên Văn hóa",
            publishedAt: "2026-12-21T17:30:00",
            timeLabel: "Hôm qua",
            readingTime: "4 phút đọc",
            views: 12300,
            featured: false,
            highlight: false,
            image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
            caption: "Sự kiện tôn vinh giá trị truyền thống kết hợp trình diễn ánh sáng đương đại.",
            tags: ["Văn hóa", "Di sản", "Du lịch"],
            summary: "Hàng trăm mẫu thiết kế thủ công tinh xảo cùng hoạt động trải nghiệm làng nghề mang đến góc nhìn mới mẻ cho giới trẻ và du khách quốc tế.",
            content: [
                "Diễn ra tại khu vực phố đi bộ trung tâm, lễ hội năm nay quy tụ hơn 40 nghệ nhân dệt lụa, thêu tay truyền thống từ các vùng miền.",
                "Sự kết hợp giữa âm nhạc dân tộc và công nghệ trình chiếu 3D mapping đã tạo nên điểm nhấn du lịch văn hóa đặc sắc dịp cuối năm."
            ]
        },
        {
            id: "suc-khoe-phong-benh-ho-hap-mua-lanh",
            title: "Chuyên gia y tế khuyến cáo 5 biện pháp bảo vệ đường hô hấp khi thời tiết chuyển lạnh",
            category: "Sức khỏe",
            author: "BS. Thu Hà",
            authorRole: "Cố vấn Y khoa",
            publishedAt: "2026-12-21T15:00:00",
            timeLabel: "Hôm qua",
            readingTime: "4 phút đọc",
            views: 19850,
            featured: false,
            highlight: false,
            image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80",
            caption: "Giữ ấm cơ thể, bổ sung vitamin và tiêm phòng đầy đủ giúp giảm nguy cơ nhiễm khuẩn hô hấp.",
            tags: ["Sức khỏe", "Y tế", "Phòng bệnh"],
            summary: "Sự chênh lệch nhiệt độ ngày và đêm dễ làm suy giảm sức đề kháng, đặc biệt ở trẻ nhỏ, người cao tuổi và người có bệnh nền.",
            content: [
                "Các bác sĩ khuyên người dân nên giữ ấm vùng cổ, ngực, bàn chân khi ra ngoài vào sáng sớm hoặc đêm muộn, đồng thời duy trì độ ẩm không khí trong phòng hợp lý.",
                "Uống đủ nước ấm, tăng cường rau xanh, trái cây giàu vitamin C và rửa tay thường xuyên là những thói quen đơn giản nhưng mang lại hiệu quả phòng bệnh cao."
            ]
        },
        {
            id: "giao-duc-doi-moi-chuong-trinh-stem",
            title: "Nhiều trường phổ thông đưa robot và lập trình AI vào hoạt động ngoại khóa STEM",
            category: "Giáo dục",
            author: "Tuấn Kiệt",
            authorRole: "Phóng viên Giáo dục",
            publishedAt: "2026-12-21T11:20:00",
            timeLabel: "Hôm qua",
            readingTime: "3 phút đọc",
            views: 14500,
            featured: false,
            highlight: false,
            image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
            caption: "Học sinh thực hành lắp ráp và lập trình mô hình tự động hóa ngay tại phòng lab nhà trường.",
            tags: ["Giáo dục", "STEM", "Trường học"],
            summary: "Mô hình học tập qua dự án thực tế giúp học sinh rèn luyện tư duy logic, kỹ năng làm việc nhóm và sáng tạo công nghệ.",
            content: [
                "Thay vì chỉ tiếp cận kiến thức lý thuyết, học sinh cấp THCS và THPT được tự tay thiết kế cảm biến, lập trình điều khiển và giải quyết các bài toán môi trường gần gũi.",
                "Ngành giáo dục đặt mục tiêu mở rộng mạng lưới phòng thực hành STEM chuẩn hóa tại các địa phương trong năm học tới."
            ]
        },
        {
            id: "phap-luat-siet-chat-an-ninh-mang",
            title: "Cảnh báo thủ đoạn lừa đảo giả mạo ngân hàng và cơ quan chức năng qua cuộc gọi video",
            category: "Pháp luật",
            author: "Văn Hùng",
            authorRole: "Phóng viên Pháp luật",
            publishedAt: "2026-12-21T09:00:00",
            timeLabel: "Hôm qua",
            readingTime: "4 phút đọc",
            views: 27300,
            featured: false,
            highlight: false,
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
            caption: "Người dân tuyệt đối không cung cấp mã OTP, mật khẩu hoặc cài đặt ứng dụng lạ theo hướng dẫn qua điện thoại.",
            tags: ["An ninh mạng", "Pháp luật", "Cảnh báo"],
            summary: "Cơ quan công an khuyến cáo người dân nâng cao cảnh giác trước chiêu trò sử dụng công nghệ giả giọng nói và hình ảnh để chiếm đoạt tài sản.",
            content: [
                "Các đối tượng thường tạo kịch bản khẩn cấp như thông báo khóa tài khoản, vi phạm giao thông hoặc sai lệch thông tin định danh để gây tâm lý hoang mang cho nạn nhân.",
                "Cơ quan chức năng khẳng định không làm việc, xác minh hồ sơ hay yêu cầu chuyển tiền qua điện thoại hoặc đường link không rõ nguồn gốc."
            ]
        },
        {
            id: "the-gioi-du-lich-xanh-xu-huong-toan-cau",
            title: "Du lịch xanh và trải nghiệm bản địa dẫn đầu xu hướng du lịch toàn cầu năm tới",
            category: "Thế giới",
            author: "Thanh Thảo",
            authorRole: "Phóng viên Quốc tế",
            publishedAt: "2026-12-20T18:00:00",
            timeLabel: "2 ngày trước",
            readingTime: "3 phút đọc",
            views: 11200,
            featured: false,
            highlight: false,
            image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
            caption: "Du khách ngày càng ưu tiên các điểm đến thân thiện môi trường và bảo tồn thiên nhiên.",
            tags: ["Du lịch", "Thế giới", "Môi trường"],
            summary: "Báo cáo mới nhất của Tổ chức Du lịch thế giới cho thấy 72% du khách trẻ sẵn sàng chi trả thêm cho dịch vụ lưu trú đạt chứng nhận bền vững.",
            content: [
                "Xu hướng du lịch chậm, khám phá ẩm thực địa phương và giảm thiểu rác thải nhựa đang thay đổi cách các tập đoàn lữ hành thiết kế sản phẩm.",
                "Nhiều quốc gia Đông Nam Á, trong đó có Việt Nam, đang trở thành điểm sáng nhờ cảnh quan thiên nhiên phong phú và chi phí hợp lý."
            ]
        }
    ],

    infoPages: {
        about: {
            title: "Giới thiệu về DailyNews",
            html: `
                <p><strong>DailyNews</strong> là cổng thông tin điện tử tổng hợp tin tức thời sự, kinh tế, công nghệ, thế giới, văn hóa và thể thao với tiêu chí <em>Nhanh chóng — Chính xác — Khách quan</em>.</p>
                <h3>Sứ mệnh của chúng tôi</h3>
                <p>Mang đến cho độc giả trải nghiệm đọc báo hiện đại, trực quan, không bị làm phiền và luôn cập nhật những góc nhìn đa chiều về các sự kiện quan trọng trong nước và quốc tế.</p>
                <h3>Tính năng nổi bật</h3>
                <p>Hỗ trợ chế độ đọc sáng/tối, tìm kiếm tức thì, lưu bài viết yêu thích, nghe đọc bài viết (TTS) và bình luận tương tác trực tiếp.</p>
            `
        },
        editorial: {
            title: "Tòa soạn & Ban biên tập",
            html: `
                <p>Ban biên tập DailyNews quy tụ đội ngũ phóng viên, biên tập viên giàu kinh nghiệm tại Hà Nội, TP. Hồ Chí Minh và mạng lưới cộng tác viên quốc tế.</p>
                <h3>Trụ sở chính</h3>
                <p>123 Phố Tràng Tiền, Quận Hoàn Kiếm, Hà Nội.</p>
                <h3>Văn phòng đại diện phía Nam</h3>
                <p>456 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh.</p>
            `
        },
        contact: {
            title: "Thông tin liên hệ",
            html: `
                <p>Mọi ý kiến đóng góp, gửi tin bài hoặc hợp tác truyền thông xin vui lòng liên hệ:</p>
                <p><strong>Email tòa soạn:</strong> info@dailynews.vn</p>
                <p><strong>Hotline 24/7:</strong> 1900 1234</p>
                <p><strong>Thời gian làm việc:</strong> Thứ 2 – Chủ nhật (07:00 – 22:00)</p>
            `
        },
        careers: {
            title: "Tuyển dụng tại DailyNews",
            html: `
                <p>Chúng tôi luôn tìm kiếm những cây bút sắc bén, biên tập viên đa phương tiện và kỹ sư phần mềm đam mê truyền thông số.</p>
                <h3>Vị trí đang mở</h3>
                <p>• Phóng viên Kinh tế &amp; Tài chính (Hà Nội / TP.HCM)</p>
                <p>• Biên tập viên Video &amp; Podcast</p>
                <p>• Frontend / UI-UX Engineer</p>
                <p>Gửi CV về địa chỉ: <strong>hr@dailynews.vn</strong></p>
            `
        },
        privacy: {
            title: "Chính sách bảo mật",
            html: `
                <p>DailyNews cam kết tôn trọng và bảo vệ quyền riêng tư của độc giả.</p>
                <p>Các dữ liệu cá nhân như bài viết đã lưu, bình luận hoặc email đăng ký bản tin trên phiên bản web tĩnh được lưu trữ cục bộ trên trình duyệt của bạn (localStorage) và không được chia sẻ cho bên thứ ba.</p>
            `
        },
        terms: {
            title: "Điều khoản sử dụng",
            html: `
                <p>Khi truy cập và sử dụng DailyNews, bạn đồng ý tuân thủ các quy định về bản quyền nội dung, văn hóa bình luận lịch sự và không phát tán thông tin sai lệch.</p>
                <p>Mọi trích dẫn lại bài viết từ DailyNews vui lòng ghi rõ nguồn.</p>
            `
        },
        feedback: {
            title: "Khiếu nại & Góp ý",
            html: `
                <p>Nếu bạn phát hiện thông tin chưa chính xác hoặc có góp ý cải thiện chất lượng bài viết, vui lòng gửi phản hồi tới <strong>feedback@dailynews.vn</strong> hoặc gọi <strong>1900 1234</strong>.</p>
                <p>Ban biên tập sẽ tiếp nhận và phản hồi trong vòng 24 giờ làm việc.</p>
            `
        }
    }
};
