import { UseFormRegister, FieldErrors, UseFormWatch } from "react-hook-form";
import { cn } from "@/lib/utils";
import { TarotBooking, TarotService, TarotTimeSlot } from "@/types/tarot-types";
import { TarotButton } from "../shared/tarot-button";

interface BookingSummaryProps {
  service: TarotService;
  dateStr: string;
  slot: TarotTimeSlot;
  register: UseFormRegister<TarotBooking>;
  errors: FieldErrors<TarotBooking>;
  watch: UseFormWatch<TarotBooking>;
  onBack: () => void;
  isSubmitting: boolean;
}

export function BookingSummary({
  service,
  dateStr,
  slot,
  register,
  errors,
  watch,
  onBack,
  isSubmitting,
}: BookingSummaryProps) {
  const watchValues = watch();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString("vi-VN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  return (
    <div className="space-y-6 text-tarot-text">
      <div className="text-center sm:text-left space-y-2">
        <h2 className="font-cormorant text-2xl sm:text-3xl text-tarot-text font-bold tracking-wide">
          Bước 4: Xác nhận thông tin trải bài
        </h2>
        <p className="text-xs sm:text-sm text-tarot-text-muted leading-relaxed font-sans font-light">
          Vui lòng kiểm tra kỹ lại tất cả các thông tin trước khi hoàn tất đặt lịch.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Service and time summary */}
        <div className="border border-tarot-border bg-tarot-surface p-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-tarot-gold font-sans border-b border-tarot-border/40 pb-2">
            Chi tiết phiên trải bài
          </h3>
          <div className="space-y-3 font-sans text-xs sm:text-sm">
            <div className="flex justify-between">
              <span className="text-tarot-text-muted">Gói dịch vụ:</span>
              <span className="font-bold text-tarot-text">{service.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-tarot-text-muted">Thời lượng:</span>
              <span className="font-semibold text-tarot-text">{service.durationMinutes} Phút</span>
            </div>
            <div className="flex justify-between">
              <span className="text-tarot-text-muted">Hình thức:</span>
              <span className="font-semibold text-tarot-text uppercase">
                {watchValues.sessionType === "online" ? "Trực tuyến" : "Trực tiếp"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-tarot-text-muted">Ngày hẹn:</span>
              <span className="font-semibold text-tarot-text">{formatDate(dateStr)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-tarot-text-muted">Giờ hẹn:</span>
              <span className="font-bold text-tarot-gold">
                {slot.startTime} - {slot.endTime}
              </span>
            </div>
            <div className="border-t border-tarot-border/40 pt-3 flex justify-between items-baseline">
              <span className="text-tarot-text-muted text-xs">Tổng phí dịch vụ:</span>
              <span className="text-tarot-gold text-lg sm:text-xl font-bold font-sans">
                {formatPrice(service.price)}
              </span>
            </div>
          </div>
        </div>

        {/* Customer details summary */}
        <div className="border border-tarot-border bg-tarot-surface p-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-tarot-gold font-sans border-b border-tarot-border/40 pb-2">
            Thông tin khách hàng
          </h3>
          <div className="space-y-3 font-sans text-xs sm:text-sm">
            <div className="flex justify-between">
              <span className="text-tarot-text-muted">Họ và tên:</span>
              <span className="font-semibold text-tarot-text">{watchValues.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-tarot-text-muted">Email:</span>
              <span className="font-semibold text-tarot-text">{watchValues.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-tarot-text-muted">Số điện thoại:</span>
              <span className="font-semibold text-tarot-text">{watchValues.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-tarot-text-muted">Chủ đề chính:</span>
              <span className="font-semibold text-tarot-text">{watchValues.topic}</span>
            </div>
            {watchValues.initialQuestion && (
              <div className="space-y-1">
                <span className="text-tarot-text-muted text-[11px] block">Câu hỏi ban đầu:</span>
                <p className="p-2.5 bg-[#08070d] border border-tarot-border/40 text-[11px] font-sans font-light italic leading-relaxed text-tarot-text break-words">
                  "{watchValues.initialQuestion}"
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Policy Agreement */}
      <div className="space-y-2 pt-2">
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 bg-[#111018] border border-tarot-border rounded-none text-tarot-gold focus:ring-tarot-gold focus:ring-offset-[#08070d] focus:outline-none"
            {...register("acceptedPolicy")}
          />
          <span className="text-[11px] sm:text-xs text-tarot-text-muted font-sans font-light leading-relaxed">
            Tôi đồng ý rằng Tarot tại đây chỉ là công cụ phản tư học thuật, không thay thế cho các chẩn đoán hoặc tư vấn chuyên môn. Tôi đã đọc và chấp thuận{" "}
            <a href="/tarot/chinh-sach" target="_blank" className="text-tarot-gold hover:underline">
              Chính sách trải bài & Đổi hủy lịch
            </a>
            .
          </span>
        </label>
        {errors.acceptedPolicy && (
          <p className="text-[11px] text-tarot-error font-sans font-medium">{errors.acceptedPolicy.message}</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex justify-between pt-4 border-t border-tarot-border/40">
        <TarotButton type="button" variant="secondary" onClick={onBack} disabled={isSubmitting}>
          Quay lại
        </TarotButton>
        <TarotButton
          type="submit"
          variant="gold"
          disabled={isSubmitting}
          className="relative min-w-[150px]"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center gap-2">
              {/* Spinner */}
              <div className="h-4 w-4 rounded-full border-2 border-tarot-background border-t-transparent animate-spin" />
              <span>Đang gửi...</span>
            </div>
          ) : (
            <span>Xác nhận & Đặt lịch</span>
          )}
        </TarotButton>
      </div>
    </div>
  );
}
