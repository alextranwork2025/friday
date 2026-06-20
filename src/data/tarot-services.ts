import { TarotService } from "@/types/tarot-types";

export const tarotServices: TarotService[] = [
  {
    id: "service-1",
    name: "Phiên Một Câu Hỏi",
    slug: "mot-cau-hoi",
    shortDescription: "Phù hợp cho một băn khoăn cụ thể hoặc vấn đề phát sinh tức thời.",
    description: "Phiên trải bài ngắn tập trung giải đáp nhanh một câu hỏi cụ thể trong cuộc sống, công việc, hoặc mối quan hệ. Giúp bạn nhìn nhận nhanh bối cảnh hiện tại để đưa ra định hướng ngắn hạn.",
    durationMinutes: 30,
    price: 250000,
    currency: "VND",
    features: [
      "Thời lượng: 30 phút trao đổi trực tuyến",
      "Trọng tâm: Giải quyết 1 câu hỏi cụ thể",
      "Sử dụng 1 trải bài chuyên biệt (3 - 5 lá bài)",
      "Nhận file tổng hợp tóm tắt góc nhìn sau phiên trải bài",
      "Bảo mật tuyệt đối thông tin phiên đọc"
    ]
  },
  {
    id: "service-2",
    name: "Phiên Chuyên Sâu",
    slug: "chuyen-sau",
    shortDescription: "Phân tích đa chiều các vấn đề phức tạp có nhiều lớp nguyên nhân.",
    description: "Phiên trải bài toàn diện đi sâu vào phân tích các mối quan hệ phức tạp, sự nghiệp bế tắc, hoặc hành trình phát triển cá nhân. Thích hợp khi bạn cần bóc tách các lớp nguyên nhân sâu xa và tìm kiếm hành động cụ thể.",
    durationMinutes: 60,
    price: 500000,
    currency: "VND",
    features: [
      "Thời lượng: 60 phút đối thoại trực tuyến",
      "Giải quyết 2 - 3 câu hỏi liên quan cùng chủ đề",
      "Phân tích chuyên sâu bối cảnh và nguyên nhân ẩn giấu",
      "Thiết kế 1 - 2 trải bài tùy biến theo câu chuyện của bạn",
      "Gợi ý hành động thực tế và câu hỏi tự phản tư",
      "Nhận tài liệu tổng hợp chi tiết và hình ảnh trải bài",
      "Bảo mật thông tin & Hỗ trợ giải đáp nhanh sau phiên đọc"
    ],
    recommended: true
  },
  {
    id: "service-3",
    name: "Phiên Tổng Quan",
    slug: "tong-quan",
    shortDescription: "Nhìn lại bức tranh toàn cảnh cuộc sống khi chưa rõ câu hỏi cụ thể.",
    description: "Dành cho những giai đoạn bạn cảm thấy chênh vênh, mất định hướng tổng thể hoặc muốn nhìn nhận toàn diện các khía cạnh cuộc sống (Công việc, Tình cảm, Bản thân, Tài chính). Phù hợp để lập bản đồ ưu tiên cho tương lai gần.",
    durationMinutes: 90,
    price: 750000,
    currency: "VND",
    features: [
      "Thời lượng: 90 phút trao đổi trực tuyến",
      "Khảo sát toàn diện 4 khía cạnh cốt lõi của cuộc sống",
      "Thực hiện trải bài lớn (10 - 12 lá bài)",
      "Tìm kiếm thông điệp chủ đạo cho hành trình tiếp theo",
      "Nhận diện điểm nghẽn năng lượng và bài học hiện tại",
      "Nhận file tài liệu tổng hợp đầy đủ kèm kế hoạch phản tư tự học",
      "Bảo mật thông tin & Hỗ trợ giải đáp chi tiết sau phiên"
    ]
  }
];
