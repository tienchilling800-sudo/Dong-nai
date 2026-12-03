ĐẤT ĐỒNG NAI — WEBSITE LỊCH SỬ

CÁCH MỞ
- Mở index.html trong trình duyệt để xem ngay.
- Kết nối Internet để tải Google Maps, phông chữ và ảnh từ các nguồn được ghi bên dưới ảnh.

ĐƯA LÊN VERCEL
- Đưa toàn bộ thư mục dat-dong-nai vào GitHub.
- Khi tạo project trên Vercel, chọn Framework Preset: Other.
- Đặt Root Directory là dat-dong-nai; để Build Command và Install Command trống; Output Directory là dấu chấm (.).
- Không cần API key, backend hay bước build.

NỘI DUNG
- Tìm hiểu hiển thị nội dung từ 14 tệp .doc đã chuyển đổi bằng WPS Office. Các dòng ghi chú "Ngược dòng lịch sử+1" và mục thuyết minh STEM ở cuối hồ sơ Trảng Bom đã được loại bỏ; nguồn liên kết được mở sẵn ở cuối nội dung.
- Giải đố có bộ 20 câu mỗi địa danh. Chọn 5, 10, 15 hoặc 20 câu; thứ tự câu hỏi và đáp án được xáo lại khi bắt đầu lượt mới. Chỉ sau khi bấm Nộp bài mới thấy đáp án và điểm.
- Ảnh tự chuyển sau 12 giây. Bấm mũi tên sẽ bắt đầu lại bộ đếm 12 giây. Chỉ thêm ảnh hiện tại khi nội dung ảnh xác nhận đúng địa điểm; nơi chưa có ảnh xác minh vẫn để khung trống.
- Bản đồ địa danh mở theo tên/địa chỉ được đối chiếu với tư liệu. Với căn cứ hoặc trận địa là vùng rộng, ghim bản đồ chỉ định hướng khu vực, không khẳng định tọa độ một công trình cụ thể.
- Bản đồ trang đầu dùng đường bao tỉnh Đồng Nai liền khối, không vẽ các ranh giới bên trong. Hình dạng được dựng từ GeoJSON trong Vietnamese Provinces Database (giấy phép MIT).

CHỈNH SỬA
- data.js: tên địa danh, vị trí và thông tin bản đồ.
- documents.js: nội dung 14 tài liệu và danh sách nguồn.
- quiz-bank.js: câu hỏi trắc nghiệm.
- gallery.js: ảnh, chú thích và nguồn ảnh.
- styles.css: màu sắc và bố cục.
- app.js: cách hiển thị, băng chuyền ảnh và tương tác.
- index.html: khung trang và thứ tự nạp script.

NGUỒN ẢNH BỔ SUNG
- Căn cứ U1: Báo Đồng Nai, ảnh khu di tích U1.
- Khu ủy Miền Đông: Trường Đại học Thủ Dầu Một, ảnh hành trình về nguồn tại khu di tích.
- Nhà lao Tân Hiệp: Travelviet, ảnh tượng đài di tích.
- Các ảnh sân bay Biên Hòa, chiến thắng Trảng Bom và Tổng kho Long Bình tiếp tục ghi nguồn trực tiếp dưới ảnh.

LƯU Ý
- Ảnh và bản đồ tải từ bên ngoài nên cần Internet.
- Câu hỏi được tạo từ văn bản trong các hồ sơ hiện có; một số ý trong bộ câu hỏi có thể kiểm tra cùng một sự kiện theo cách hỏi khác nhau.
