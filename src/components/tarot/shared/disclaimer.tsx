import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface DisclaimerProps {
  className?: string;
  variant?: "info" | "warning";
}

export function Disclaimer({ className, variant = "info" }: DisclaimerProps) {
  return (
    <div
      className={cn(
        "p-4 border text-xs leading-relaxed flex gap-3",
        variant === "info"
          ? "bg-[#111018] border-tarot-border text-tarot-text-muted"
          : "bg-tarot-error/5 border-tarot-error/20 text-tarot-error",
        className
      )}
    >
      <ShieldAlert className="h-5 w-5 flex-shrink-0 text-tarot-gold" />
      <div className="space-y-1">
        <span className="font-bold text-tarot-gold uppercase tracking-wider">
          Lưu ý quan trọng & Miễn trừ trách nhiệm
        </span>
        <p className="font-sans text-[11px]">
          Tarot tại Friday Tarot được tiếp cận như một hệ thống biểu tượng phân tích tâm lý và phương pháp đối thoại phản tư cá nhân. Trải bài Tarot không có khả năng khẳng định chắc chắn tương lai, không thay thế bất kỳ tư vấn chuyên môn nào về Y tế, Tâm thần học, Pháp lý, hay Đầu tư tài chính. Khách hàng vui lòng chịu trách nhiệm hoàn toàn đối với các lựa chọn của mình.
        </p>
      </div>
    </div>
  );
}
