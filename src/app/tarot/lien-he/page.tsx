"use client";

import * as React from "react";
import { Mail, Phone, Clock, CheckCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/tarot/shared/section-heading";
import { TarotCard } from "@/components/tarot/shared/tarot-card";
import { TarotButton } from "@/components/tarot/shared/tarot-button";

export default function TarotContactPage() {
  const [formState, setFormState] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormState(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    const tempErrors: Record<string, string> = {};
    if (!formState.name.trim()) tempErrors.name = "Vui lòng nhập họ và tên";
    if (!formState.email.trim()) {
      tempErrors.email = "Vui lòng nhập email";
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      tempErrors.email = "Email không hợp lệ";
    }
    if (!formState.subject.trim()) tempErrors.subject = "Vui lòng chọn hoặc nhập tiêu đề";
    if (!formState.message.trim()) tempErrors.message = "Vui lòng nhập nội dung liên hệ";

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    setIsSubmitting(true);
    // Mock submit API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="py-12 md:py-20 bg-[#050505] text-[#f5f5f5] flex-1 flex flex-col justify-center">
      <Container>
        <SectionHeading
          eyebrow="Kết Nối Với Chúng Tôi"
          title="Liên Hệ Trao Đổi & Hỗ Trợ"
          description="Bạn có câu hỏi về các gói dịch vụ, chính sách hợp tác nghiên cứu hoặc cần hỗ trợ đặt lịch hẹn? Hãy gửi tin nhắn cho chúng tôi."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-[1000px] mx-auto items-stretch">
          
          {/* Left Column: Contact details info */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-cormorant text-2xl text-[#f5f5f5] font-bold uppercase tracking-wider text-center lg:text-left">
              Thông tin liên hệ
            </h3>

            <div className="space-y-4 font-sans text-xs sm:text-sm text-[#b3b3b3]">
              {/* Email */}
              <div className="p-4 border border-[#242424] bg-[#101010] flex gap-3">
                <Mail className="h-5 w-5 text-[#f5f5f5] flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold text-[#f5f5f5] block uppercase tracking-wider">Email</span>
                  <a href="mailto:friday.tarot@gmail.com" className="hover:text-[#f5f5f5] transition-colors font-light">
                    friday.tarot@gmail.com
                  </a>
                </div>
              </div>

              {/* Hotline */}
              <div className="p-4 border border-[#242424] bg-[#101010] flex gap-3">
                <Phone className="h-5 w-5 text-[#f5f5f5] flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold text-[#f5f5f5] block uppercase tracking-wider">Số điện thoại (Hotline)</span>
                  <a href="tel:0912345678" className="hover:text-[#f5f5f5] transition-colors font-light">
                    +84 912 345 678 (Zalo)
                  </a>
                </div>
              </div>

              {/* Time support */}
              <div className="p-4 border border-[#242424] bg-[#101010] flex gap-3">
                <Clock className="h-5 w-5 text-[#f5f5f5] flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold text-[#f5f5f5] block uppercase tracking-wider">Thời gian phản hồi dự kiến</span>
                  <p className="font-light leading-relaxed">Chúng tôi cam kết trả lời tất cả các truy vấn gửi về trong vòng 24 giờ làm việc.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <TarotCard hoverEffect={false} className="border-[#242424] p-6 md:p-8 bg-[#101010] h-full flex flex-col justify-center">
              {isSuccess ? (
                <div className="text-center py-10 space-y-4">
                  <div className="h-12 w-12 rounded-full bg-white/6 border border-white/30 flex items-center justify-center text-[#f5f5f5] mx-auto">
                    <CheckCircle className="h-6 w-6 stroke-[2]" />
                  </div>
                  <h4 className="font-cormorant text-2xl text-[#f5f5f5] font-bold">Gửi tin nhắn thành công!</h4>
                  <p className="text-xs sm:text-sm text-[#b3b3b3] leading-relaxed font-sans font-light max-w-sm mx-auto">
                    Cảm ơn bạn đã liên hệ. Tin nhắn của bạn đã được chuyển tới Tarot Reader. Chúng tôi sẽ phản hồi sớm nhất qua email của bạn.
                  </p>
                  <TarotButton variant="secondary" className="text-xs py-2 px-5 mt-2" onClick={() => setIsSuccess(false)}>
                    Gửi tin nhắn khác
                  </TarotButton>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <h3 className="font-cormorant text-2xl text-[#f5f5f5] font-bold uppercase tracking-wider mb-2">
                    Gửi tin nhắn cho Reader
                  </h3>

                  {/* Name */}
                  <div className="space-y-1">
                    <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-wider font-sans text-[#b3b3b3]">
                      Họ và tên
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="Nguyen Van A"
                      className="w-full bg-[#050505] border border-[#242424] p-3 text-xs sm:text-sm text-[#f5f5f5] focus:outline-none focus:border-white font-sans rounded-none"
                    />
                    {errors.name && (
                      <p className="text-[10px] text-[#f5f5f5] font-sans font-semibold">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-wider font-sans text-[#b3b3b3]">
                      Địa chỉ Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="example@gmail.com"
                      className="w-full bg-[#050505] border border-[#242424] p-3 text-xs sm:text-sm text-[#f5f5f5] focus:outline-none focus:border-white font-sans rounded-none"
                    />
                    {errors.email && (
                      <p className="text-[10px] text-[#f5f5f5] font-sans font-semibold">{errors.email}</p>
                    )}
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label htmlFor="subject" className="text-[10px] font-bold uppercase tracking-wider font-sans text-[#b3b3b3]">
                      Chủ đề liên hệ
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={formState.subject}
                      onChange={handleInputChange}
                      placeholder="Hỏi về dịch vụ, Hợp tác nghiên cứu..."
                      className="w-full bg-[#050505] border border-[#242424] p-3 text-xs sm:text-sm text-[#f5f5f5] focus:outline-none focus:border-white font-sans rounded-none"
                    />
                    {errors.subject && (
                      <p className="text-[10px] text-[#f5f5f5] font-sans font-semibold">{errors.subject}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-wider font-sans text-[#b3b3b3]">
                      Nội dung tin nhắn
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Nhập chi tiết nội dung bạn muốn gửi..."
                      className="w-full bg-[#050505] border border-[#242424] p-3 text-xs sm:text-sm text-[#f5f5f5] focus:outline-none focus:border-white font-sans rounded-none"
                    />
                    {errors.message && (
                      <p className="text-[10px] text-[#f5f5f5] font-sans font-semibold">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit button */}
                  <div className="pt-2">
                    <TarotButton type="submit" variant="primary" fullWidth disabled={isSubmitting}>
                      {isSubmitting ? "Đang gửi..." : "Gửi tin nhắn"}
                    </TarotButton>
                  </div>
                </form>
              )}
            </TarotCard>
          </div>

        </div>
      </Container>
    </div>
  );
}
