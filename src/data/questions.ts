import { Question } from '../types';

export const QUESTION_BANK: Question[] = [
  // --- NHẬN BIẾT TÊN THIẾT BỊ (20 CÂU) ---
  {
    id: 'q_rec_1',
    type: 'recognition',
    hardwareId: 'mouse',
    questionText: 'Bạn này dùng để di chuyển con trỏ trên màn hình. Bạn tên là gì?',
    options: ['Bàn phím', 'Chuột máy tính', 'Loa', 'Máy in'],
    correctAnswer: 1,
    explanation: 'Chính xác! Chuột máy tính giúp em di chuyển con trỏ và nhấp chọn đối tượng!',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_2',
    type: 'recognition',
    hardwareId: 'keyboard',
    questionText: 'Thiết bị này có rất nhiều phím chứa các chữ cái và chữ số. Tên bạn ấy là gì?',
    options: ['Màn hình', 'Tai nghe', 'Bàn phím', 'USB'],
    correctAnswer: 2,
    explanation: 'Giỏi lắm! Bàn phím dùng để gõ chữ, gõ số và gõ lệnh vào máy tính.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_3',
    type: 'recognition',
    hardwareId: 'monitor',
    questionText: 'Bộ phận giống như chiếc ti vi giúp em xem phim và bài học tên là gì?',
    options: ['Màn hình', 'Thân máy', 'Micro', 'Webcam'],
    correctAnswer: 0,
    explanation: 'Đúng rồi! Màn hình hiển thị chữ viết, hình ảnh rực rỡ cho em xem.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_4',
    type: 'recognition',
    hardwareId: 'speaker',
    questionText: 'Thiết bị giúp phát âm thanh bài hát ra không khí cho mọi người cùng nghe là gì?',
    options: ['Máy in', 'Loa máy tính', 'Chuột', 'Thân máy'],
    correctAnswer: 1,
    explanation: 'Tuyệt vời! Loa máy tính là thiết bị xuất âm thanh.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_5',
    type: 'recognition',
    hardwareId: 'printer',
    questionText: 'Thiết bị nào giúp em đưa bức tranh vẽ trên máy tính ra tờ giấy thật?',
    options: ['Máy in', 'Bàn phím', 'Webcam', 'Micro'],
    correctAnswer: 0,
    explanation: 'Chính xác! Máy in đưa văn bản và hình ảnh ra giấy.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_6',
    type: 'recognition',
    hardwareId: 'webcam',
    questionText: 'Chiếc camera nhỏ giúp thầy cô nhìn thấy mặt em khi học online tên là gì?',
    options: ['Loa', 'Webcam', 'Tai nghe', 'USB'],
    correctAnswer: 1,
    explanation: 'Xuất sắc! Webcam thu hình ảnh khuôn mặt em truyền vào máy tính.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_7',
    type: 'recognition',
    hardwareId: 'microphone',
    questionText: 'Khi em muốn hát hoặc phát biểu trong lớp học trực tuyến, em nói vào thiết bị nào?',
    options: ['Màn hình', 'Máy in', 'Micro', 'Chuột'],
    correctAnswer: 2,
    explanation: 'Đúng rồi! Micro thu giọng nói của em đưa vào máy tính.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_8',
    type: 'recognition',
    hardwareId: 'headphones',
    questionText: 'Thiết bị đeo vào tai giúp em nghe nhạc một mình không làm phiền người khác là gì?',
    options: ['Tai nghe', 'Loa', 'Bàn phím', 'Thân máy'],
    correctAnswer: 0,
    explanation: 'Chuẩn xác! Tai nghe phát âm thanh riêng tư cho mình em nghe.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_9',
    type: 'recognition',
    hardwareId: 'usb',
    questionText: 'Thiết bị nhỏ xinh bằng ngón tay giúp lưu giữ tài liệu mang đi xa là gì?',
    options: ['Màn hình', 'Máy in', 'Thẻ USB', 'Micro'],
    correctAnswer: 2,
    explanation: 'Đúng rồi! USB là thiết bị lưu trữ dữ liệu di động.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_10',
    type: 'recognition',
    hardwareId: 'case',
    questionText: 'Chiếc hộp lớn chứa bộ não CPU và các bộ phận quan trọng nhất máy tính tên là gì?',
    options: ['Thân máy', 'Màn hình', 'Loa', 'Chuột'],
    correctAnswer: 0,
    explanation: 'Tuyệt quá! Thân máy là trung tâm điều khiển chứa CPU của máy tính.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_11',
    type: 'recognition',
    hardwareId: 'mouse',
    questionText: 'Khi xem con trỏ hình mũi tên di chuyển trên màn hình, em biết nó được điều khiển bởi:',
    options: ['Bàn phím', 'Loa', 'Chuột máy tính', 'Tai nghe'],
    correctAnswer: 2,
    explanation: 'Chính xác! Chuột di chuyển làm con trỏ mũi tên di chuyển theo.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_12',
    type: 'recognition',
    hardwareId: 'keyboard',
    questionText: 'Phím dài nhất nằm ở hàng dưới cùng của bàn phím có tên gọi là gì?',
    options: ['Phím Enter', 'Phím Space (Dấu cách)', 'Phím Shift', 'Phím Esc'],
    correctAnswer: 1,
    explanation: 'Chính xác! Phím Space (dấu cách) giúp em tạo khoảng trống giữa các từ.',
    difficulty: 'medium'
  },
  {
    id: 'q_rec_13',
    type: 'recognition',
    hardwareId: 'monitor',
    questionText: 'Nếu không có bộ phận nào, em sẽ KHÔNG THỂ nhìn thấy kết quả học tập trên máy tính?',
    options: ['Loa', 'Màn hình', 'Micro', 'Máy in'],
    correctAnswer: 1,
    explanation: 'Đúng rồi! Màn hình hiển thị toàn bộ hình ảnh và chữ viết.',
    difficulty: 'medium'
  },
  {
    id: 'q_rec_14',
    type: 'recognition',
    hardwareId: 'speaker',
    questionText: 'Để nghe cô giáo giảng bài rõ ràng trong lớp học, máy tính cần kết nối với:',
    options: ['Máy in', 'Loa hoặc Tai nghe', 'USB', 'Chuột'],
    correctAnswer: 1,
    explanation: 'Chính xác! Loa và tai nghe là các thiết bị phát âm thanh.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_15',
    type: 'recognition',
    hardwareId: 'printer',
    questionText: 'Khi giáo viên muốn in đề thi ra giấy cho cả lớp, cô cần sử dụng thiết bị nào?',
    options: ['Máy in', 'Bàn phím', 'Màn hình', 'Webcam'],
    correctAnswer: 0,
    explanation: 'Rất giỏi! Máy in giúp in văn bản ra giấy.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_16',
    type: 'recognition',
    hardwareId: 'webcam',
    questionText: 'Khuôn mặt bạn An xuất hiện trên màn hình máy tính của cô giáo nhờ thiết bị nào?',
    options: ['Micro', 'Loa', 'Webcam', 'Bàn phím'],
    correctAnswer: 2,
    explanation: 'Đúng rồi! Webcam thu hình ảnh khuôn mặt An gửi đến cô giáo.',
    difficulty: 'medium'
  },
  {
    id: 'q_rec_17',
    type: 'recognition',
    hardwareId: 'microphone',
    questionText: 'Thiết bị nào giúp máy tính nhận biết tiếng hò reo cổ vũ của em?',
    options: ['Màn hình', 'Micro', 'Máy in', 'USB'],
    correctAnswer: 1,
    explanation: 'Chính xác! Micro nhận sóng âm thanh tiếng hò reo.',
    difficulty: 'medium'
  },
  {
    id: 'q_rec_18',
    type: 'recognition',
    hardwareId: 'headphones',
    questionText: 'Em muốn nghe nhạc khi em gái đang ngủ trong phòng, em nên chọn:',
    options: ['Loa công suất lớn', 'Tai nghe', 'Máy in', 'Bàn phím'],
    correctAnswer: 1,
    explanation: 'Tuyệt vời! Đeo tai nghe giúp giữ trật tự cho em gái ngủ ngon.',
    difficulty: 'easy'
  },
  {
    id: 'q_rec_19',
    type: 'recognition',
    hardwareId: 'usb',
    questionText: 'Muốn chép một bài thuyết trình từ máy tính ở trường về nhà, em dùng:',
    options: ['Máy in', 'Thẻ USB', 'Micro', 'Màn hình'],
    correctAnswer: 1,
    explanation: 'Chính xác! USB giúp lưu dữ liệu và mang đi dễ dàng.',
    difficulty: 'medium'
  },
  {
    id: 'q_rec_20',
    type: 'recognition',
    hardwareId: 'case',
    questionText: 'Nút nguồn (Power) dùng để bật máy tính thường nằm ở bộ phận nào?',
    options: ['Trên thân máy', 'Trên tai nghe', 'Trên máy in', 'Trên USB'],
    correctAnswer: 0,
    explanation: 'Đúng rồi! Nút bật nguồn nằm ở phía trước thân máy.',
    difficulty: 'medium'
  },

  // --- CÂU HỎI VỀ CHỨC NĂNG (20 CÂU) ---
  {
    id: 'q_func_1',
    type: 'function',
    hardwareId: 'mouse',
    questionText: 'Hành động "nhấp đúp chuột" (double-click) có nghĩa là gì?',
    options: ['Bấm nút trái chuột 1 lần', 'Bấm nhanh nút trái chuột 2 lần liên tiếp', 'Kéo chuột đi xa', 'Giữ nút chuột 5 giây'],
    correctAnswer: 1,
    explanation: 'Giỏi lắm! Nhấp đúp chuột là bấm nhanh nút trái 2 lần để mở tệp hoặc phần mềm.',
    difficulty: 'medium'
  },
  {
    id: 'q_func_2',
    type: 'function',
    hardwareId: 'keyboard',
    questionText: 'Chức năng chính của bàn phím máy tính là gì?',
    options: ['Phát âm thanh', 'Nhập chữ, số và ký hiệu vào máy tính', 'In tranh ra giấy', 'Hiển thị phim hoạt hình'],
    correctAnswer: 1,
    explanation: 'Đúng rồi! Bàn phím dùng để nhập văn bản và câu lệnh.',
    difficulty: 'easy'
  },
  {
    id: 'q_func_3',
    type: 'function',
    hardwareId: 'monitor',
    questionText: 'Chức năng chính của màn hình là gì?',
    options: ['Gõ chữ vào máy tính', 'Hiển thị thông tin hình ảnh cho em xem', 'Thu âm giọng nói', 'Lưu trữ tệp tin'],
    correctAnswer: 1,
    explanation: 'Chính xác! Màn hình hiển thị kết quả xử lý dạng hình ảnh.',
    difficulty: 'easy'
  },
  {
    id: 'q_func_4',
    type: 'function',
    hardwareId: 'speaker',
    questionText: 'Chức năng chính của loa là gì?',
    options: ['Thu hình ảnh', 'Phát ra âm thanh tiếng động, âm nhạc', 'Nhập ký tự', 'Chép dữ liệu'],
    correctAnswer: 1,
    explanation: 'Tuyệt vời! Loa xuất âm thanh ra bên ngoài.',
    difficulty: 'easy'
  },
  {
    id: 'q_func_5',
    type: 'function',
    hardwareId: 'printer',
    questionText: 'Máy in dùng để làm công việc gì?',
    options: ['In tài liệu và hình ảnh ra giấy', 'Thu tiếng hát', 'Quay phim', 'Nhập câu lệnh'],
    correctAnswer: 0,
    explanation: 'Đúng rồi! Máy in chuyển dữ liệu số thành sản phẩm in trên giấy.',
    difficulty: 'easy'
  },
  {
    id: 'q_func_6',
    type: 'function',
    hardwareId: 'webcam',
    questionText: 'Webcam thực hiện công việc nào sau đây?',
    options: ['Gõ chữ', 'Thu hình ảnh/video gửi vào máy tính', 'Phát nhạc', 'In tài liệu'],
    correctAnswer: 1,
    explanation: 'Rất chính xác! Webcam thu nhận hình ảnh truyền vào máy tính.',
    difficulty: 'easy'
  },
  {
    id: 'q_func_7',
    type: 'function',
    hardwareId: 'microphone',
    questionText: 'Micro giúp em thực hiện công việc nào?',
    options: ['Nghe nhạc một mình', 'Thu tiếng nói của em vào máy tính', 'Hiển thị bài học', 'Di chuyển con trỏ'],
    correctAnswer: 1,
    explanation: 'Giỏi quá! Micro thu âm thanh truyền vào máy tính.',
    difficulty: 'easy'
  },
  {
    id: 'q_func_8',
    type: 'function',
    hardwareId: 'headphones',
    questionText: 'Tai nghe khác với Loa ở điểm quan trọng nào?',
    options: ['Tai nghe không phát âm thanh', 'Tai nghe chỉ phát âm thanh riêng cho người đeo', 'Tai nghe dùng để gõ chữ', 'Tai nghe in được giấy'],
    correctAnswer: 1,
    explanation: 'Chính xác! Tai nghe giúp nghe riêng tư không làm phiền người bên cạnh.',
    difficulty: 'medium'
  },
  {
    id: 'q_func_9',
    type: 'function',
    hardwareId: 'usb',
    questionText: 'Thẻ USB thực hiện nhiệm vụ gì?',
    options: ['Hiển thị chữ viết', 'Lưu trữ tệp và di chuyển dữ liệu', 'Thu giọng nói', 'Phát bài hát'],
    correctAnswer: 1,
    explanation: 'Đúng rồi! USB giúp lưu trữ và truyền file giữa các máy.',
    difficulty: 'easy'
  },
  {
    id: 'q_func_10',
    type: 'function',
    hardwareId: 'case',
    questionText: 'Bộ vi xử lý CPU nằm trong thân máy có nhiệm vụ gì?',
    options: ['Làm đẹp cho máy tính', 'Là bộ não xử lý mọi thông tin và tính toán', 'Phát ra ánh sáng cầu vồng', 'In giấy màu'],
    correctAnswer: 1,
    explanation: 'Chính xác! CPU là bộ não điều khiển toàn bộ máy tính.',
    difficulty: 'medium'
  },
  {
    id: 'q_func_11',
    type: 'function',
    hardwareId: 'mouse',
    questionText: 'Con lăn (wheel) ở giữa hai nút chuột có tác dụng gì?',
    options: ['Để cuộn trang màn hình lên hoặc xuống', 'Để tắt máy tính', 'Để thu âm thanh', 'Để gõ chữ'],
    correctAnswer: 0,
    explanation: 'Tuyệt vời! Con lăn giúp em cuộn xem hết trang web hoặc tài liệu dài.',
    difficulty: 'medium'
  },
  {
    id: 'q_func_12',
    type: 'function',
    hardwareId: 'keyboard',
    questionText: 'Muốn gõ từ "MÁY TÍNH" bằng chữ IN HOA, em cần nhấn phím nào?',
    options: ['Phím Caps Lock hoặc Shift', 'Phím Space', 'Phím Enter', 'Phím Backspace'],
    correctAnswer: 0,
    explanation: 'Chính xác! Phím Caps Lock giúp bật gõ chữ in hoa.',
    difficulty: 'medium'
  },
  {
    id: 'q_func_13',
    type: 'function',
    hardwareId: 'keyboard',
    questionText: 'Khi gõ sai một chữ cái, em bấm phím nào để xóa chữ sai đó?',
    options: ['Phím Space', 'Phím Backspace hoặc Delete', 'Phím Enter', 'Phím Tab'],
    correctAnswer: 1,
    explanation: 'Giỏi lắm! Phím Backspace dùng để xóa ký tự đứng trước con trỏ.',
    difficulty: 'medium'
  },
  {
    id: 'q_func_14',
    type: 'function',
    hardwareId: 'monitor',
    questionText: 'Nếu màn hình bị tối đen hoàn toàn, em sẽ gặp khó khăn gì?',
    options: ['Không thể nhìn thấy kết quả công việc trên máy tính', 'Không nghe được bài hát', 'Không thể bấm phím', 'Không thể cắm điện'],
    correctAnswer: 0,
    explanation: 'Đúng rồi! Màn hình bị tối thì em không thể nhìn thấy bất kỳ thông tin nào.',
    difficulty: 'easy'
  },
  {
    id: 'q_func_15',
    type: 'function',
    hardwareId: 'printer',
    questionText: 'Máy in sử dụng nguyên liệu gì để in được hình ảnh lên giấy?',
    options: ['Nước suối', 'Mực in', 'Xăng', 'Dầu ăn'],
    correctAnswer: 1,
    explanation: 'Chính xác! Máy in cần có mực in để tạo nên chữ và tranh.',
    difficulty: 'easy'
  },
  {
    id: 'q_func_16',
    type: 'function',
    hardwareId: 'webcam',
    questionText: 'Khi tham gia buổi học zoom, thiết bị nào đưa hình ảnh khuôn mặt em lên màn hình?',
    options: ['Loa', 'Webcam', 'Chuột', 'Máy in'],
    correctAnswer: 1,
    explanation: 'Chuẩn xác! Webcam ghi lại hình ảnh trực tiếp.',
    difficulty: 'easy'
  },
  {
    id: 'q_func_17',
    type: 'function',
    hardwareId: 'microphone',
    questionText: 'Muốn thu âm bài hát do chính em trình bày vào máy tính, em cần thiết bị nào?',
    options: ['Micro', 'Màn hình', 'Máy in', 'Thẻ USB'],
    correctAnswer: 0,
    explanation: 'Rất giỏi! Micro thu lại giọng hát ngọt ngào của em.',
    difficulty: 'easy'
  },
  {
    id: 'q_func_18',
    type: 'function',
    hardwareId: 'headphones',
    questionText: 'Trên dây tai nghe thường có các nút bấm dùng để làm gì?',
    options: ['Tăng giảm âm lượng và bật/tắt micro', 'Gõ chữ', 'Tắt màn hình', 'In giấy'],
    correctAnswer: 0,
    explanation: 'Đúng rồi! Nút bấm trên tai nghe giúp điều chỉnh âm lượng nhanh.',
    difficulty: 'medium'
  },
  {
    id: 'q_func_19',
    type: 'function',
    hardwareId: 'usb',
    questionText: 'Trước khi rút USB ra khỏi máy tính, em nên thực hiện thao tác gì?',
    options: ['Rút thẳng thật mạnh', 'Chọn ngắt kết nối an toàn (Eject) trên máy tính', 'Tắt nguồn nhà', 'Dội nước vào USB'],
    correctAnswer: 1,
    explanation: 'Tuyệt vời! Ngắt kết nối an toàn bảo vệ tệp tin không bị lỗi.',
    difficulty: 'medium'
  },
  {
    id: 'q_func_20',
    type: 'function',
    hardwareId: 'case',
    questionText: 'Thân máy chứa linh kiện nào giúp lưu giữ các chương trình và dữ liệu học tập?',
    options: ['Ổ cứng (Hard Drive / SSD)', 'Bàn phím', 'Loa', 'Giấy in'],
    correctAnswer: 0,
    explanation: 'Chính xác! Ổ cứng nằm trong thân máy là kho chứa dữ liệu chính.',
    difficulty: 'medium'
  },

  // --- PHÂN LOẠI NHẬP / XUẤT / LƯU TRỮ (10 CÂU) ---
  {
    id: 'q_class_1',
    type: 'classification',
    hardwareId: 'keyboard',
    questionText: 'Bàn phím và Chuột thuộc nhóm thiết bị nào?',
    options: ['Thiết bị Nhập (Input)', 'Thiết bị Xuất (Output)', 'Thiết bị Lưu trữ (Storage)', 'Thiết bị Giải trí'],
    correctAnswer: 0,
    explanation: 'Đúng rồi! Bàn phím và Chuột đưa thông tin từ bên ngoài VÀO máy tính.',
    difficulty: 'easy'
  },
  {
    id: 'q_class_2',
    type: 'classification',
    hardwareId: 'monitor',
    questionText: 'Màn hình và Loa thuộc nhóm thiết bị nào?',
    options: ['Thiết bị Nhập (Input)', 'Thiết bị Xuất (Output)', 'Thiết bị Lưu trữ (Storage)', 'Thiết bị Đo lường'],
    correctAnswer: 1,
    explanation: 'Chính xác! Màn hình và Loa đưa thông tin từ máy tính RA ngoài.',
    difficulty: 'easy'
  },
  {
    id: 'q_class_3',
    type: 'classification',
    hardwareId: 'usb',
    questionText: 'Thẻ USB thuộc nhóm thiết bị nào?',
    options: ['Thiết bị Nhập', 'Thiết bị Xuất', 'Thiết bị Lưu trữ (Storage)', 'Thiết bị Kết nối'],
    correctAnswer: 2,
    explanation: 'Giỏi lắm! USB dùng để cất giữ, lưu trữ dữ liệu.',
    difficulty: 'easy'
  },
  {
    id: 'q_class_4',
    type: 'classification',
    hardwareId: 'microphone',
    questionText: 'Micro là thiết bị thuộc loại nào?',
    options: ['Thiết bị Nhập âm thanh', 'Thiết bị Xuất âm thanh', 'Thiết bị Lưu trữ', 'Thiết bị Giặt đồ'],
    correctAnswer: 0,
    explanation: 'Đúng rồi! Micro thu giọng nói đưa VÀO máy tính nên là thiết bị Nhập.',
    difficulty: 'easy'
  },
  {
    id: 'q_class_5',
    type: 'classification',
    hardwareId: 'printer',
    questionText: 'Máy in là thiết bị thuộc nhóm nào?',
    options: ['Thiết bị Nhập', 'Thiết bị Xuất (Output)', 'Thiết bị Lưu trữ', 'Thiết bị Tính tiền'],
    correctAnswer: 1,
    explanation: 'Chính xác! Máy in đưa thông tin RA tờ giấy nên là thiết bị Xuất.',
    difficulty: 'easy'
  },
  {
    id: 'q_class_6',
    type: 'classification',
    hardwareId: 'webcam',
    questionText: 'Webcam đưa hình ảnh của em VÀO máy tính, vậy Webcam là:',
    options: ['Thiết bị Nhập (Input)', 'Thiết bị Xuất (Output)', 'Thiết bị Lưu trữ', 'Thiết bị Trang trí'],
    correctAnswer: 0,
    explanation: 'Rất giỏi! Webcam gửi hình ảnh vào máy tính nên là thiết bị Nhập.',
    difficulty: 'easy'
  },
  {
    id: 'q_class_7',
    type: 'classification',
    hardwareId: 'headphones',
    questionText: 'Tai nghe đưa âm thanh từ máy tính RA tai em, vậy Tai nghe là:',
    options: ['Thiết bị Nhập', 'Thiết bị Xuất (Output)', 'Thiết bị Lưu trữ', 'Thiết bị Chiếu sáng'],
    correctAnswer: 1,
    explanation: 'Tuyệt vời! Tai nghe xuất âm thanh ra bên ngoài.',
    difficulty: 'easy'
  },
  {
    id: 'q_class_8',
    type: 'classification',
    hardwareId: 'mouse',
    questionText: 'Thiết bị nào sau đây KHÔNG PHẢI là thiết bị xuất?',
    options: ['Màn hình', 'Loa', 'Chuột máy tính', 'Máy in'],
    correctAnswer: 2,
    explanation: 'Chính xác! Chuột là thiết bị Nhập, không phải thiết bị Xuất.',
    difficulty: 'medium'
  },
  {
    id: 'q_class_9',
    type: 'classification',
    hardwareId: 'keyboard',
    questionText: 'Thiết bị nào sau đây KHÔNG PHẢI là thiết bị nhập?',
    options: ['Bàn phím', 'Micro', 'Webcam', 'Màn hình'],
    correctAnswer: 3,
    explanation: 'Chuẩn xác! Màn hình là thiết bị Xuất hình ảnh.',
    difficulty: 'medium'
  },
  {
    id: 'q_class_10',
    type: 'classification',
    hardwareId: 'case',
    questionText: 'Bộ phận vừa làm nhiệm vụ xử lý thông tin vừa lưu trữ chính trong máy tính là:',
    options: ['Thân máy', 'Bàn phím', 'Máy in', 'Tai nghe'],
    correctAnswer: 0,
    explanation: 'Giỏi quá! Thân máy chứa CPU xử lý và ổ cứng lưu trữ.',
    difficulty: 'medium'
  },

  // --- ĐÚNG / SAI (10 CÂU) ---
  {
    id: 'q_tf_1',
    type: 'true_false',
    questionText: 'Chuột máy tính là thiết bị dùng để nghe âm thanh phát ra từ máy tính. Đúng hay Sai?',
    options: ['Đúng', 'Sai'],
    correctAnswer: 1,
    explanation: 'Sai rồi! Chuột dùng để điều khiển con trỏ. Thiết bị phát âm thanh là Loa hoặc Tai nghe.',
    difficulty: 'easy'
  },
  {
    id: 'q_tf_2',
    type: 'true_false',
    questionText: 'Màn hình máy tính giúp em nhìn thấy chữ viết và tranh ảnh. Đúng hay Sai?',
    options: ['Đúng', 'Sai'],
    correctAnswer: 0,
    explanation: 'Đúng chính xác! Màn hình xuất thông tin dạng hình ảnh cho em xem.',
    difficulty: 'easy'
  },
  {
    id: 'q_tf_3',
    type: 'true_false',
    questionText: 'Em có thể gõ chữ trực tiếp lên màn hình thường mà không cần dùng Bàn phím. Đúng hay Sai?',
    options: ['Đúng', 'Sai'],
    correctAnswer: 1,
    explanation: 'Đúng rồi! Màn hình thường không cảm ứng được, em phải gõ chữ bằng Bàn phím.',
    difficulty: 'easy'
  },
  {
    id: 'q_tf_4',
    type: 'true_false',
    questionText: 'USB là thiết bị nhỏ gọn dùng để lưu trữ bài học mang đi mọi nơi. Đúng hay Sai?',
    options: ['Đúng', 'Sai'],
    correctAnswer: 0,
    explanation: 'Rất chính xác! USB là thiết bị lưu trữ di động tiện lợi.',
    difficulty: 'easy'
  },
  {
    id: 'q_tf_5',
    type: 'true_false',
    questionText: 'Máy in là thiết bị nhập thông tin vào máy tính. Đúng hay Sai?',
    options: ['Đúng', 'Sai'],
    correctAnswer: 1,
    explanation: 'Sai! Máy in là thiết bị Xuất thông tin ra tờ giấy.',
    difficulty: 'easy'
  },
  {
    id: 'q_tf_6',
    type: 'true_false',
    questionText: 'Nên vừa ăn bánh uống nước vừa gõ bàn phím máy tính. Đúng hay Sai?',
    options: ['Đúng', 'Sai'],
    correctAnswer: 1,
    explanation: 'Sai rồi! Nước và vụn bánh làm hỏng bàn phím rất nhanh.',
    difficulty: 'easy'
  },
  {
    id: 'q_tf_7',
    type: 'true_false',
    questionText: 'Webcam thu hình ảnh khuôn mặt em gửi vào máy tính. Đúng hay Sai?',
    options: ['Đúng', 'Sai'],
    correctAnswer: 0,
    explanation: 'Chính xác! Webcam là thiết bị nhập hình ảnh.',
    difficulty: 'easy'
  },
  {
    id: 'q_tf_8',
    type: 'true_false',
    questionText: 'Micro là thiết bị xuất âm thanh ra loa. Đúng hay Sai?',
    options: ['Đúng', 'Sai'],
    correctAnswer: 1,
    explanation: 'Sai! Micro là thiết bị Nhập âm thanh vào máy tính.',
    difficulty: 'medium'
  },
  {
    id: 'q_tf_9',
    type: 'true_false',
    questionText: 'Thân máy chứa bộ vi xử lý CPU được xem là bộ não của máy tính. Đúng hay Sai?',
    options: ['Đúng', 'Sai'],
    correctAnswer: 0,
    explanation: 'Đúng tuyệt đối! CPU là bộ não điều khiển máy tính.',
    difficulty: 'easy'
  },
  {
    id: 'q_tf_10',
    type: 'true_false',
    questionText: 'Đeo tai nghe mở âm lượng tối đa liên tục trong nhiều giờ tốt cho tai em. Đúng hay Sai?',
    options: ['Đúng', 'Sai'],
    correctAnswer: 1,
    explanation: 'Sai! Mở tai nghe quá to làm tổn thương thính giác của em.',
    difficulty: 'easy'
  },

  // --- SỬ DỤNG AN TOÀN & BẢO QUẢN (10 CÂU) ---
  {
    id: 'q_safe_1',
    type: 'usage_safety',
    questionText: 'Cách sử dụng chuột máy tính đúng và an toàn là:',
    options: ['Cầm chuột nhẹ nhàng, không kéo đứt dây', 'Đập mạnh chuột xuống bàn', 'Bỏ chuột vào chậu nước rửa', 'Giật dây chuột thật mạnh'],
    correctAnswer: 0,
    explanation: 'Chính xác! Giữ chuột sạch vẽ nhẹ nhàng để chuột bền lâu.',
    difficulty: 'easy'
  },
  {
    id: 'q_safe_2',
    type: 'usage_safety',
    questionText: 'Khi ngồi học trước màn hình máy tính, khoảng cách an toàn cho mắt em là bao nhiêu?',
    options: ['Ghé sát mắt 10 cm', 'Khoảng 50 cm đến 80 cm (bằng một cánh tay)', 'Ngồi xa 5 mét', 'Nhắm mắt khi gõ'],
    correctAnswer: 1,
    explanation: 'Rất giỏi! Giữ khoảng cách tầm 50-80cm giúp mắt em không bị mỏi.',
    difficulty: 'easy'
  },
  {
    id: 'q_safe_3',
    type: 'usage_safety',
    questionText: 'Khi tay em đang dính nước hoặc ướt, em KHÔNG NÊN làm gì?',
    options: ['Chạm vào ổ điện và thiết bị máy tính', 'Lau khô tay bằng khăn', 'Nhờ người lớn cắm phích điện', 'Tắt quạt'],
    correctAnswer: 0,
    explanation: 'Tuyệt đối không chạm vào thiết bị điện khi tay ướt để tránh bị điện giật!',
    difficulty: 'easy'
  },
  {
    id: 'q_safe_4',
    type: 'usage_safety',
    questionText: 'Để vệ sinh bàn phím máy tính bị bụi bẩn, em nên:',
    options: ['Dùng cọ chổi mềm lau nhẹ khi tắt máy', 'Xịt vòi nước mạnh vào bàn phím', 'Đổ xà phòng lên bàn phím', 'Dùng dao cạo phím'],
    correctAnswer: 0,
    explanation: 'Đúng rồi! Dùng chổi cọ mềm hoặc khăn khô lau nhẹ nhàng.',
    difficulty: 'medium'
  },
  {
    id: 'q_safe_5',
    type: 'usage_safety',
    questionText: 'Tư thế ngồi học máy tính đúng cách là như thế nào?',
    options: ['Lưng thẳng, hai chân chạm đất, mắt nhìn thẳng màn hình', 'Nằm bò ra bàn', 'Nằm ngửa ra sàn', 'Vừa nhảy vừa học'],
    correctAnswer: 0,
    explanation: 'Tuyệt vời! Ngồi thẳng lưng bảo vệ cột sống và mắt của em.',
    difficulty: 'easy'
  },

  // --- CÂU HỎI TỔNG HỢP (10 CÂU) ---
  {
    id: 'q_gen_1',
    type: 'recognition',
    questionText: 'Nhà thám hiểm nhí cần gõ tên bài hát "Bắc Kim Thang" vào máy tính. Em dùng thiết bị nào?',
    options: ['Chuột', 'Bàn phím', 'Loa', 'Máy in'],
    correctAnswer: 1,
    explanation: 'Chính xác! Bàn phím giúp em gõ chữ thành tên bài hát.',
    difficulty: 'easy'
  },
  {
    id: 'q_gen_2',
    type: 'recognition',
    questionText: 'Bộ 4 thiết bị cơ bản nhất để tạo thành một chiếc máy tính để bàn hoàn chỉnh gồm:',
    options: ['Thân máy, Màn hình, Bàn phím, Chuột', 'Máy in, Loa, USB, Tai nghe', 'Micro, Webcam, Loa, Chuột', 'Màn hình, USB, Tai nghe, Bàn phím'],
    correctAnswer: 0,
    explanation: 'Rất chính xác! 4 thành phần chính là Thân máy, Màn hình, Bàn phím và Chuột.',
    difficulty: 'medium'
  },
  {
    id: 'q_gen_3',
    type: 'classification',
    questionText: 'Nhóm thiết bị nào dưới đây TOÀN LÀ THIẾT BỊ NHẬP?',
    options: ['Bàn phím, Chuột, Micro, Webcam', 'Màn hình, Loa, Máy in', 'USB, Ổ cứng', 'Màn hình, Bàn phím, Tai nghe'],
    correctAnswer: 0,
    explanation: 'Chính xác! Bàn phím, Chuột, Micro, Webcam đều là thiết bị Nhập.',
    difficulty: 'medium'
  },
  {
    id: 'q_gen_4',
    type: 'classification',
    questionText: 'Nhóm thiết bị nào dưới đây TOÀN LÀ THIẾT BỊ XUẤT?',
    options: ['Màn hình, Loa, Tai nghe, Máy in', 'Chuột, Bàn phím, Micro', 'USB, Thân máy', 'Webcam, Loa, Chuột'],
    correctAnswer: 0,
    explanation: 'Giỏi lắm! Màn hình, Loa, Tai nghe và Máy in đều xuất thông tin ra ngoài.',
    difficulty: 'medium'
  },
  {
    id: 'q_gen_5',
    type: 'function',
    questionText: 'Thiết bị nào giúp biến thông tin số trong máy tính thành âm thanh truyền ra không khí?',
    options: ['Bàn phím', 'Loa và Tai nghe', 'Máy in', 'Màn hình'],
    correctAnswer: 1,
    explanation: 'Đúng rồi! Loa và Tai nghe biến tín hiệu thành sóng âm thanh.',
    difficulty: 'easy'
  }
];

export const GAME_MATCHING_PAIRS = [
  { hardwareId: 'mouse', hardwareName: 'Chuột máy tính', icon: 'Mouse', functionText: 'Điều khiển con trỏ & nhấp chọn' },
  { hardwareId: 'keyboard', hardwareName: 'Bàn phím', icon: 'Keyboard', functionText: 'Gõ chữ, số và gửi lệnh vào máy' },
  { hardwareId: 'monitor', hardwareName: 'Màn hình', icon: 'Monitor', functionText: 'Hiển thị hình ảnh & phim hoạt hình' },
  { hardwareId: 'speaker', hardwareName: 'Loa máy tính', icon: 'Volume2', functionText: 'Phát âm thanh ra ngoài phòng' },
  { hardwareId: 'printer', hardwareName: 'Máy in', icon: 'Printer', functionText: 'In bài học & tranh vẽ ra giấy' },
  { hardwareId: 'webcam', hardwareName: 'Webcam', icon: 'Camera', functionText: 'Thu hình ảnh khuôn mặt em' },
  { hardwareId: 'microphone', hardwareName: 'Micro', icon: 'Mic', functionText: 'Thu tiếng hát & giọng nói của em' },
  { hardwareId: 'usb', hardwareName: 'Thẻ USB', icon: 'HardDrive', functionText: 'Lưu trữ & di chuyển bài học' }
];
