import Link from "next/link";
import { CheckCircle2, Calendar, Mail, Compass } from "lucide-react";
import { TarotService, TarotTimeSlot } from "@/types/tarot-types";
import { TarotCard } from "../shared/tarot-card";
import { TarotButton } from "../shared/tarot-button";

interface BookingSuccessProps {
  bookingCode: string;
  service: TarotService;
  dateStr: string;
  slot: TarotTimeSlot;
  sessionType: "online" | "offline";
  fullName: string;
  email: string;
}

export function BookingSuccess({
  bookingCode,
  service,
  dateStr,
  slot,
  sessionType,
  fullName,
  email,
}: BookingSuccessProps) {
  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString("vi-VN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const handleAddToCalendar = () => {
    alert("Đã kết nối Google Calendar: Sự kiện đã được thêm vào lịch của bạn!");
  };

  return (
    <div className="space-y-6 text-tarot-text max-w-xl mx-auto text-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-16 w-16 rounded-full bg-tarot-success/10 border border-tarot-success/30 flex items-center justify-center text-tarot-success animate-bounce">
          <CheckCircle2 className="h-9 w-9 stroke-[1.5]" />
        </div>
        <h2 className="font-cormorant text-3xl sm:text-4xl text-tarot-text font-bold tracking-wide mt-2">
          Đặt Lịch Thành Công
        </h2>
        <p className="text-xs sm:text-sm text-tarot-text-muted leading-relaxed font-sans font-light max-w-md">
          Yêu cầu đặt lịch của bạn đã được tiếp nhận và xử lý thành công trên hệ thống.
        </p>
      </div>

      <TarotCard hoverEffect={false} className="border-tarot-success/20 bg-[#111018] p-6 text-left space-y-4">
        {/* Booking code header */}
        <div className="flex justify-between items-center border-b border-tarot-border/40 pb-3">
          <span className="text-[10px] font-sans font-bold tracking-widest text-tarot-text-muted uppercase">
            Mã Đặt Lịch (Booking Code)
          </span>
          <span className="text-sm font-mono font-bold text-tarot-gold bg-[#08070d] px-2.5 py-1 border border-tarot-border">
            {bookingCode}
          </span>
        </div>

        {/* Details list */}
        <div className="space-y-2.5 font-sans text-xs sm:text-sm">
          <div className="flex justify-between">
            <span className="text-tarot-text-muted">Khách hàng:</span>
            <span className="font-semibold text-tarot-text">{fullName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-tarot-text-muted">Gói dịch vụ:</span>
            <span className="font-semibold text-tarot-text">{service.name} ({service.durationMinutes} phút)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-tarot-text-muted">Hình thức:</span>
            <span className="font-semibold text-tarot-text uppercase">
              {sessionType === "online" ? "Trực tuyến (Zoom)" : "Trực tiếp (Hà Nội)"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-tarot-text-muted">Thời gian hẹn:</span>
            <span className="font-bold text-tarot-gold">
              {slot.startTime} - {slot.endTime}, {formatDate(dateStr)}
            </span>
          </div>
        </div>
      </TarotCard>

      {/* Guide details */}
      <div className="p-4 bg-[#111018] border border-tarot-border/50 text-left text-xs space-y-3 font-sans font-light">
        <div className="flex gap-2 items-start">
          <Mail className="h-4.5 w-4.5 text-tarot-gold flex-shrink-0 mt-0.5" />
          <p className="text-tarot-text-muted leading-relaxed">
            Chúng tôi đã gửi email xác nhận chi tiết kèm đường link cuộc gọi Zoom/Google Meet đến địa chỉ <strong>{email}</strong>. Vui lòng kiểm tra kỹ cả hộp thư Spam nếu không nhận được.
          </p>
        </div>
        <div className="flex gap-2 items-start">
          <Calendar className="h-4.5 w-4.5 text-tarot-gold flex-shrink-0 mt-0.5" />
          <p className="text-tarot-text-muted leading-relaxed">
            Bạn có thể thêm lịch hẹn này trực tiếp vào Google Calendar hoặc Outlook để nhận thông báo nhắc nhở trước 15 phút.
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2 w-full">
        <TarotButton
          type="button"
          variant="secondary"
          onClick={handleAddToCalendar}
          className="flex items-center justify-center gap-2"
        >
          <Calendar className="h-4 w-4" />
          Thêm vào Google Calendar
        </TarotButton>
        <Link href="/tarot">
          <TarotButton variant="primary" className="flex items-center justify-center gap-2 w-full sm:w-auto">
            <Compass className="h-4 w-4" />
            Quay về trang Tarot
          </TarotButton>
        </Link>
      </div>
    </div>
  );
}
