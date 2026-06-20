import { UseFormRegister, FieldErrors } from "react-hook-form";
import { cn } from "@/lib/utils";
import { TarotBooking } from "@/types/tarot-types";
import { TarotButton } from "../shared/tarot-button";

interface CustomerInformationProps {
  register: UseFormRegister<TarotBooking>;
  errors: FieldErrors<TarotBooking>;
  onBack: () => void;
  onNext: () => void;
}

export function CustomerInformation({
  register,
  errors,
  onBack,
  onNext,
}: CustomerInformationProps) {
  return (
    <div className="space-y-6">
      <div className="text-center sm:text-left space-y-2">
        <h2 className="font-cormorant text-2xl sm:text-3xl text-tarot-text font-bold tracking-wide">
          Bước 3: Nhập thông tin đặt lịch
        </h2>
        <p className="text-xs sm:text-sm text-tarot-text-muted leading-relaxed font-sans font-light">
          Vui lòng điền đầy đủ các thông tin bên dưới để hoàn tất việc kết nối.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-tarot-text">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label htmlFor="fullName" className="text-xs font-semibold tracking-wider uppercase font-sans">
            Họ và tên <span className="text-tarot-error">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Nguyen Van A"
            className={cn(
              "w-full bg-[#111018] border border-tarot-border p-3 text-sm focus:outline-none focus:border-tarot-primary font-sans rounded-none",
              errors.fullName && "border-tarot-error focus:border-tarot-error"
            )}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-[11px] text-tarot-error font-sans font-medium">{errors.fullName.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-xs font-semibold tracking-wider uppercase font-sans">
            Email <span className="text-tarot-error">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="example@gmail.com"
            className={cn(
              "w-full bg-[#111018] border border-tarot-border p-3 text-sm focus:outline-none focus:border-tarot-primary font-sans rounded-none",
              errors.email && "border-tarot-error focus:border-tarot-error"
            )}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-[11px] text-tarot-error font-sans font-medium">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label htmlFor="phone" className="text-xs font-semibold tracking-wider uppercase font-sans">
            Số điện thoại <span className="text-tarot-error">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="0912345678"
            className={cn(
              "w-full bg-[#111018] border border-tarot-border p-3 text-sm focus:outline-none focus:border-tarot-primary font-sans rounded-none",
              errors.phone && "border-tarot-error focus:border-tarot-error"
            )}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-[11px] text-tarot-error font-sans font-medium">{errors.phone.message}</p>
          )}
        </div>

        {/* Session Type */}
        <div className="space-y-1.5">
          <label htmlFor="sessionType" className="text-xs font-semibold tracking-wider uppercase font-sans">
            Hình thức trải bài <span className="text-tarot-error">*</span>
          </label>
          <select
            id="sessionType"
            className={cn(
              "w-full bg-[#111018] border border-tarot-border p-3 text-sm focus:outline-none focus:border-tarot-primary font-sans rounded-none text-tarot-text",
              errors.sessionType && "border-tarot-error focus:border-tarot-error"
            )}
            {...register("sessionType")}
          >
            <option value="online">Trực tuyến (Zoom / Google Meet)</option>
            <option value="offline">Trực tiếp (Tại quán Cafe - Hà Nội)</option>
          </select>
          {errors.sessionType && (
            <p className="text-[11px] text-tarot-error font-sans font-medium">{errors.sessionType.message}</p>
          )}
        </div>

        {/* Topic */}
        <div className="space-y-1.5 md:col-span-2">
          <label htmlFor="topic" className="text-xs font-semibold tracking-wider uppercase font-sans">
            Chủ đề băn khoăn chính <span className="text-tarot-error">*</span>
          </label>
          <select
            id="topic"
            className={cn(
              "w-full bg-[#111018] border border-tarot-border p-3 text-sm focus:outline-none focus:border-tarot-primary font-sans rounded-none text-tarot-text",
              errors.topic && "border-tarot-error focus:border-tarot-error"
            )}
            {...register("topic")}
          >
            <option value="">-- Vui lòng chọn chủ đề --</option>
            <option value="Tình cảm & Mối quan hệ">Tình cảm & Mối quan hệ</option>
            <option value="Công việc & Sự nghiệp">Công việc & Sự nghiệp</option>
            <option value="Phát triển bản thân & Tự học">Phát triển bản thân & Tự học</option>
            <option value="Quyết định cá nhân">Quyết định cá nhân</option>
            <option value="Khác">Chủ đề khác...</option>
          </select>
          {errors.topic && (
            <p className="text-[11px] text-tarot-error font-sans font-medium">{errors.topic.message}</p>
          )}
        </div>

        {/* Initial Question */}
        <div className="space-y-1.5 md:col-span-2">
          <label htmlFor="initialQuestion" className="text-xs font-semibold tracking-wider uppercase font-sans">
            Câu hỏi ban đầu của bạn (Nếu có)
          </label>
          <textarea
            id="initialQuestion"
            rows={3}
            placeholder="Bạn có băn khoăn gì cụ thể, câu chuyện sơ lược thế nào? (Không bắt buộc kể hết toàn bộ câu chuyện)"
            className="w-full bg-[#111018] border border-tarot-border p-3 text-sm focus:outline-none focus:border-tarot-primary font-sans rounded-none"
            {...register("initialQuestion")}
          />
        </div>

        {/* Additional Note */}
        <div className="space-y-1.5 md:col-span-2">
          <label htmlFor="note" className="text-xs font-semibold tracking-wider uppercase font-sans">
            Ghi chú thêm cho Reader
          </label>
          <textarea
            id="note"
            rows={2}
            placeholder="Ghi chú về thời gian mong muốn khác, hoặc yêu cầu đặc biệt (Không bắt buộc)"
            className="w-full bg-[#111018] border border-tarot-border p-3 text-sm focus:outline-none focus:border-tarot-primary font-sans rounded-none"
            {...register("note")}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-between pt-4 border-t border-tarot-border/40">
        <TarotButton type="button" variant="secondary" onClick={onBack}>
          Quay lại
        </TarotButton>
        <TarotButton type="button" variant="primary" onClick={onNext}>
          Xác nhận thông tin
        </TarotButton>
      </div>
    </div>
  );
}
