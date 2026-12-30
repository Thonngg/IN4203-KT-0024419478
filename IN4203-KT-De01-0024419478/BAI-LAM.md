# BÀI LÀM – ỨNG DỤNG ĐỒNG THÁP HOMESTAY

## 1. Tìm kiếm homestay
- **Tên chức năng:** Tìm kiếm homestay theo tên, khu vực hoặc địa chỉ.
- **Giúp ai:** Giúp khách du lịch nhanh chóng tìm nơi lưu trú phù hợp.
- **Kiến thức bài học sử dụng:** Giao diện React Native; `TextInput`; `useState`; xử lý chuỗi và lọc mảng bằng `filter()`.
- **Cách dùng thử:** Mở ứng dụng, nhập tên homestay hoặc một phần tên khu vực/địa chỉ vào ô tìm kiếm. Danh sách sẽ lọc theo từ khóa. Xóa từ khóa để hiển thị lại danh sách.

## 2. Lọc homestay theo khu vực
- **Tên chức năng:** Lọc danh sách homestay theo khu vực.
- **Giúp ai:** Giúp khách chọn nơi lưu trú ở khu vực muốn tham quan.
- **Kiến thức bài học sử dụng:** Xử lý sự kiện `onPress`; quản lý trạng thái với `useState`; điều kiện và `filter()`.
- **Cách dùng thử:** Tại trang chủ, nhấn một nút khu vực trong mục “Khu vực nổi bật”. Danh sách chỉ hiển thị homestay thuộc khu vực đã chọn. Nhấn “Xem tất cả” để bỏ lọc.

## 3. Sắp xếp homestay
- **Tên chức năng:** Sắp xếp theo mặc định, gần trường hoặc giá rẻ.
- **Giúp ai:** Giúp khách dễ chọn homestay theo khoảng cách hoặc ngân sách.
- **Kiến thức bài học sử dụng:** Mảng và hàm `sort()`; xử lý dữ liệu; tính khoảng cách từ tọa độ; `useMemo`.
- **Cách dùng thử:** Tại trang chủ, nhấn “Gần Trường” để sắp xếp theo khoảng cách đến vị trí trường được khai báo trong dữ liệu; nhấn “Giá rẻ” để sắp xếp theo giá mỗi đêm; nhấn “Mặc định” để trở về thứ tự ban đầu.

## 4. Quản lý danh sách yêu thích
- **Tên chức năng:** Thêm/bỏ homestay khỏi danh sách yêu thích và lọc homestay đã thích.
- **Giúp ai:** Giúp khách lưu lại những homestay quan tâm để xem nhanh hơn.
- **Kiến thức bài học sử dụng:** `useState` quản lý mảng trạng thái; xử lý sự kiện `onPress`, `onLongPress`; `includes()` và `filter()`.
- **Cách dùng thử:** Ở trang chủ, nhấn giữ một thẻ homestay hoặc nhấn biểu tượng trái tim trên thẻ để thay đổi trạng thái yêu thích. Nhấn “Đã thích” để chỉ xem các homestay đã đánh dấu. Có thể dùng “Hoàn tác” trên thông báo sau thao tác.

## 5. Xem chi tiết homestay
- **Tên chức năng:** Xem thông tin chi tiết homestay.
- **Giúp ai:** Giúp khách xem hình ảnh, thông tin, tiện ích, khoảng cách và nội dung giới thiệu trước khi đặt phòng.
- **Kiến thức bài học sử dụng:** Component và props trong React Native; điều hướng màn hình bằng React Navigation; truyền tham số giữa các màn hình; `ScrollView`.
- **Cách dùng thử:** Tại trang chủ, nhấn vào một thẻ homestay. Màn hình chi tiết hiển thị thông tin của homestay đã chọn. Dùng nút quay lại để trở về trang chủ.

## 6. Đặt phòng và tính chi phí
- **Tên chức năng:** Nhập thông tin đặt phòng, chọn số đêm/số khách và tính tổng chi phí.
- **Giúp ai:** Giúp khách ước tính chi phí lưu trú và nhập thông tin đặt phòng.
- **Kiến thức bài học sử dụng:** `TextInput`, `Switch`, `useState`; xử lý sự kiện; kiểm tra dữ liệu bằng điều kiện và biểu thức chính quy; tính toán số học; hiển thị `Modal`.
- **Cách dùng thử:** Từ màn hình chi tiết, nhấn nút đặt phòng. Chọn số đêm và số khách; nhập họ tên và số điện thoại gồm 10 chữ số, bắt đầu bằng 0; tùy chọn ăn sáng, ghi chú hoặc mã giảm giá. Nhấn “Xác nhận đặt phòng”. Nếu thông tin không hợp lệ, ứng dụng hiển thị lỗi; nếu hợp lệ, màn hình xác nhận hiển thị thông tin và tổng tiền. Nhấn “Đồng ý” để hoàn tất bước xác nhận trên giao diện.

## 7. Làm mới danh sách homestay
- **Tên chức năng:** Tải lại danh sách homestay bằng thao tác kéo xuống.
- **Giúp ai:** Giúp khách yêu cầu ứng dụng tải lại danh sách đang hiển thị.
- **Kiến thức bài học sử dụng:** `RefreshControl`; xử lý bất đồng bộ với `Promise`; quản lý trạng thái tải bằng `useState`.
- **Cách dùng thử:** Ở trang chủ, kéo danh sách homestay xuống. Biểu tượng làm mới xuất hiện trong lúc ứng dụng gọi hàm lấy dữ liệu, sau đó danh sách được cập nhật.

## 8. Banner khuyến mãi dạng slide
- **Tên chức năng:** Hiển thị banner khuyến mãi dạng trượt tự động, hỗ trợ vuốt ngang và chọn slide bằng các chấm chỉ báo.
- **Giúp ai:** Giúp khách xem nhanh nội dung giới thiệu/khuyến mãi và chuyển đến khu vực được giới thiệu.
- **Kiến thức bài học sử dụng:** Component tái sử dụng; `FlatList` với `horizontal` và `pagingEnabled`; `useRef`, `useState`, `useEffect`, `useCallback`; `Animated`; xử lý sự kiện cuộn và nhấn.
- **Cách dùng thử:** Ở trang chủ, chờ banner tự chuyển slide hoặc vuốt ngang để đổi slide. Nhấn vào chấm chỉ báo để chuyển đến slide tương ứng. Nhấn vào banner có khu vực liên kết để lọc danh sách homestay theo khu vực đó.

## 9. Chia sẻ thông tin homestay
- **Tên chức năng:** Chia sẻ thông tin homestay từ màn hình chi tiết.
- **Giúp ai:** Giúp khách gửi tên, khu vực và giá mỗi đêm của homestay cho người khác.
- **Kiến thức bài học sử dụng:** Xử lý sự kiện `onPress`; API `Share` của React Native.
- **Cách dùng thử:** Mở màn hình chi tiết homestay và nhấn nút “Chia sẻ”.

## 10. Hộp thoại hỗ trợ hướng dẫn
- **Trạng thái trong mã nguồn được cung cấp:** Chưa có chức năng hộp thoại hỗ trợ hướng dẫn được triển khai. Vì vậy, chưa thể mô tả thao tác sử dụng hoặc khẳng định chức năng này hoạt động.
- **Yêu cầu cập nhật:** Khi triển khai, hộp thoại cần có nút mở/đóng, nội dung hướng dẫn theo từng bước và nút “Tiếp”/“Quay lại” để người dùng chuyển qua các bước dạng slide. Có thể sử dụng `Modal`, `useState` và `Pressable` trong React Native.

## Ghi chú phạm vi
- Dữ liệu homestay được khai báo trong `data/homestays.ts`. Hàm `fetchHomestays()` trong `services/api.ts` mô phỏng tải dữ liệu bằng thời gian chờ rồi trả về dữ liệu mẫu.
- Nút “Chỉ đường” hiện vẫn còn trong `screens/DetailScreen.tsx` của mã nguồn trong tệp ZIP. Chức năng này chưa được gỡ khỏi mã nguồn; tài liệu không ghi nhận nó là chức năng chính cần trình bày.
- Chức năng đặt phòng hiện xác nhận trên giao diện. Mã nguồn được cung cấp không thể hiện việc gửi đơn đến máy chủ hoặc lưu đặt phòng vào cơ sở dữ liệu.
- Thư mục dự án không có tài liệu đề/bài giảng, vì vậy không đủ dữ liệu để xác định số thứ tự hoặc tên chính xác của từng bài học. Phần kiến thức trên ghi theo kỹ thuật thực tế có trong mã nguồn.
