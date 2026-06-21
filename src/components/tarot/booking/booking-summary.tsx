import { UseFormRegister, FieldErrors, UseFormWatch } from "react-hook-form";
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
    <div className="space-y-6 text-[#f5f5f5]">
      <div className="text-center sm:text-left space-y-2">
        <h2 className="font-cormorant text-2xl sm:text-3xl text-[#f5f5f5] font-bold tracking-wide">
          Bước 4: Xác nhận thông tin trải bài
        </h2>
        <p className="text-xs sm:text-sm text-[#b3b3b3] leading-relaxed font-sans font-light">
          Vui lòng kiểm tra kỹ lại tất cả các thông tin trước khi hoàn tất đặt lịch.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Service and time summary */}
        <div className="border border-[#242424] bg-[#101010] p-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#f5f5f5] font-sans border-b border-[#242424]/40 pb-2">
            Chi tiết phiên trải bài
          </h3>
          <div className="space-y-3 font-sans text-xs sm:text-sm">
            <div className="flex justify-between">
              <span className="text-[#b3b3b3]">Gói dịch vụ:</span>
              <span className="font-bold text-[#f5f5f5]">{service.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#b3b3b3]">Thời lượng:</span>
              <span className="font-semibold text-[#f5f5f5]">{service.durationMinutes} Phút</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#b3b3b3]">Hình thức:</span>
              <span className="font-semibold text-[#f5f5f5] uppercase">
                {watchValues.sessionType === "online" ? "Trực tuyến" : "Trực tiếp"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#b3b3b3]">Ngày hẹn:</span>
              <span className="font-semibold text-[#f5f5f5]">{formatDate(dateStr)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#b3b3b3]">Giờ hẹn:</span>
              <span className="font-bold text-[#f5f5f5]">
                {slot.startTime} - {slot.endTime}
              </span>
            </div>
            <div className="border-t border-[#242424]/40 pt-3 flex justify-between items-baseline">
              <span className="text-[#b3b3b3] text-xs">Tổng phí dịch vụ:</span>
              <span className="text-[#f5f5f5] text-lg sm:text-xl font-bold font-sans">
                {formatPrice(service.price)}
              </span>
            </div>
          </div>
        </div>

        {/* Customer details summary */}
        <div className="border border-[#242424] bg-[#101010] p-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#f5f5f5] font-sans border-b border-[#242424]/40 pb-2">
            Thông tin khách hàng
          </h3>
          <div className="space-y-3 font-sans text-xs sm:text-sm">
            <div className="flex justify-between">
              <span className="text-[#b3b3b3]">Họ và tên:</span>
              <span className="font-semibold text-[#f5f5f5]">{watchValues.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#b3b3b3]">Email:</span>
              <span className="font-semibold text-[#f5f5f5]">{watchValues.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#b3b3b3]">Số điện thoại:</span>
              <span className="font-semibold text-[#f5f5f5]">{watchValues.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#b3b3b3]">Chủ đề chính:</span>
              <span className="font-semibold text-[#f5f5f5]">{watchValues.topic}</span>
            </div>
            {watchValues.initialQuestion && (
              <div className="space-y-1">
                <span className="text-[#b3b3b3] text-[11px] block">Câu hỏi ban đầu:</span>
                <p className="p-2.5 bg-[#050505] border border-[#242424]/40 text-[11px] font-sans font-light italic leading-relaxed text-[#f5f5f5] break-words">
                  &ldquo;{watchValues.initialQuestion}&rdquo;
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
            className="mt-1 h-4 w-4 bg-[#101010] border border-[#242424] rounded-none text-[#f5f5f5] focus:ring-white focus:ring-offset-[#050505] focus:outline-none"
            {...register("acceptedPolicy")}
          />
          <span className="text-[11px] sm:text-xs text-[#b3b3b3] font-sans font-light leading-relaxed">
            Tôi đồng ý rằng Tarot tại đây chỉ là công cụ phản tư học thuật, không thay thế cho các chẩn đoán hoặc tư vấn chuyên môn. Tôi đã đọc và chấp thuận{" "}
            <a href="/tarot/chinh-sach" target="_blank" className="text-[#f5f5f5] hover:underline">
              Chính sách trải bài & Đổi hủy lịch
            </a>
            .
          </span>
        </label>
        {errors.acceptedPolicy && (
          <p className="text-[11px] text-[#f5f5f5] font-sans font-medium">{errors.acceptedPolicy.message}</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex justify-between pt-4 border-t border-[#242424]/40">
        <TarotButton type="button" variant="secondary" onClick={onBack} disabled={isSubmitting}>
          Quay lại
        </TarotButton>
        <TarotButton
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          className="relative min-w-[150px]"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center gap-2">
              {/* Spinner */}
              <div className="h-4 w-4 rounded-full border-2 border-[#050505] border-t-transparent " />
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
