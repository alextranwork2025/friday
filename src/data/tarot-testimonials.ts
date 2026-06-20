export type Testimonial = {
  id: string;
  name: string;
  topic: string;
  content: string;
  date: string;
};

export const tarotTestimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "H. N. (Hà Nội)",
    topic: "Tình cảm & Mối quan hệ",
    content: "Tôi tìm đến Tarot khi mối quan hệ gặp bế tắc lớn. Thay vì nhận được lời phán xét hay khuyên nên đi hay ở, Reader giúp tôi phân tích biểu tượng để nhìn thấy những kỳ vọng ngầm và nỗi sợ bị bỏ rơi từ sâu thẳm bản thân. Phiên trải bài giúp tôi bình tĩnh đối thoại thẳng thắn với đối phương.",
    date: "Tháng 5, 2026"
  },
  {
    id: "test-2",
    name: "Minh T. (TP. HCM)",
    topic: "Công việc & Định hướng",
    content: "Cách tiếp cận học thuật và không mê tín thực sự thuyết phục tôi. Reader bóc tách trải bài 10 lá về công việc rất logic, làm rõ những điểm nghẽn về năng lực và sự mất động lực. Đây thực sự là một cuộc đối thoại phản tư chất lượng, không hề hù dọa hay cam kết tương lai vô căn cứ.",
    date: "Tháng 6, 2026"
  },
  {
    id: "test-3",
    name: "Linh Đ. (Đà Nẵng)",
    topic: "Phát triển bản thân",
    content: "Một khoảng lặng cần thiết để nhìn nhận lại bản thân. Tôi ấn tượng với cách Reader kết nối các lá bài ẩn chính với các nguyên mẫu tâm lý học của Jung. Nó giúp tôi gọi tên được những khuôn mẫu hành vi lặp đi lặp lại của mình bấy lâu nay.",
    date: "Tháng 4, 2026"
  },
  {
    id: "test-4",
    name: "Quốc A. (Hải Phòng)",
    topic: "Quyết định cá nhân",
    content: "Tôi phải chọn giữa việc tiếp tục dự án khởi nghiệp hay quay lại làm công sở. Trải bài phân tích rủi ro và cơ hội của hai lựa chọn rất rõ ràng. Reader giữ thái độ trung lập, không quyết định hộ mà đặt những câu hỏi gợi mở để tự tôi tìm ra câu trả lời.",
    date: "Tháng 5, 2026"
  }
];
