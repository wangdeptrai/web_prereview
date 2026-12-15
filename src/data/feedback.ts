import type { FeedbackReview } from '../types/hubs';

// Đánh giá mẫu phục vụ bài tập môn học (theo yêu cầu giảng viên)
export const SAMPLE_FEEDBACK_REVIEWS: FeedbackReview[] = [
  {
    id: 'review-1',
    name: 'Nguyễn Minh Anh',
    faculty: 'Khoa Sư phạm Tiếng Anh',
    rating: 5,
    comment: 'Trước đây mình hay phải đi qua cả C3 lẫn B2 mới tìm được bàn. Giờ mở web là biết phòng nào còn chỗ, tiết kiệm được kha khá thời gian.',
    createdAt: '2026-12-01T09:00:00.000Z',
    isDemoSample: true,
  },
  {
    id: 'review-2',
    name: 'Trần Đức Huy',
    faculty: 'Khoa Ngôn ngữ & Văn hóa Hàn Quốc',
    rating: 5,
    comment: 'Quét QR check-in nhanh, không cần cài app. Lọc bàn có ổ cắm là tính năng mình dùng nhiều nhất.',
    createdAt: '2026-12-02T09:00:00.000Z',
    isDemoSample: true,
  },
  {
    id: 'review-3',
    name: 'Lê Thu Trang',
    faculty: 'Khoa Ngôn ngữ & Văn hóa Nhật Bản',
    rating: 4,
    comment: 'Giao diện dễ hiểu, sơ đồ chỗ ngồi rõ ràng. Mong sau này có thêm nhắc nhở trước khi hết giờ đặt.',
    createdAt: '2026-12-03T09:00:00.000Z',
    isDemoSample: true,
  },
  {
    id: 'review-4',
    name: 'Phạm Gia Bảo',
    faculty: 'Khoa Ngôn ngữ & Văn hóa Trung Quốc',
    rating: 5,
    comment: 'Nhóm mình hay họp ở Homies, đặt trước bàn 6 người nên không còn cảnh đến nơi thì hết chỗ.',
    createdAt: '2026-12-04T09:00:00.000Z',
    isDemoSample: true,
  },
  {
    id: 'review-5',
    name: 'Vũ Khánh Linh',
    faculty: 'Khoa Ngôn ngữ & Văn hóa Pháp',
    rating: 4,
    comment: 'Quy định check-in 15 phút hợp lý, hết tình trạng để balo giữ chỗ cả buổi.',
    createdAt: '2026-12-05T09:00:00.000Z',
    isDemoSample: true,
  },
];
