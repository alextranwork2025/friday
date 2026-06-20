import { cn } from "@/lib/utils";
import { TarotTimeSlot } from "@/types/tarot-types";

interface TimeSlotSelectorProps {
  slots: TarotTimeSlot[];
  selectedSlotId: string | null;
  onSelectSlot: (slotId: string) => void;
}

export function TimeSlotSelector({
  slots,
  selectedSlotId,
  onSelectSlot,
}: TimeSlotSelectorProps) {
  if (slots.length === 0) {
    return (
      <div className="text-center py-10 border border-dashed border-tarot-border text-tarot-text-muted font-sans text-xs">
        Không có khung giờ nào khả dụng cho ngày này. Vui lòng chọn một ngày khác.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-widest text-tarot-gold font-sans text-center sm:text-left">
        Khung Giờ Còn Trống
      </h3>

      <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto sm:mx-0">
        {slots.map((slot) => {
          const isSelected = selectedSlotId === slot.id;
          const isAvailable = slot.available;

          return (
            <button
              key={slot.id}
              type="button"
              disabled={!isAvailable}
              onClick={() => onSelectSlot(slot.id)}
              className={cn(
                "py-3 px-4 border text-xs font-semibold tracking-wider font-sans text-center transition-all duration-300 focus:outline-none",
                !isAvailable
                  ? "border-tarot-border/30 bg-tarot-surface/30 text-tarot-text-muted/30 line-through cursor-not-allowed"
                  : isSelected
                  ? "border-tarot-gold bg-tarot-gold text-tarot-background font-bold"
                  : "border-tarot-border bg-tarot-surface text-tarot-text hover:border-tarot-primary hover:text-tarot-gold cursor-pointer"
              )}
            >
              {slot.startTime} - {slot.endTime}
            </button>
          );
        })}
      </div>

      <div className="flex gap-4 items-center justify-center sm:justify-start text-[10px] text-tarot-text-muted font-sans mt-2">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 border border-tarot-border bg-tarot-surface" />
          <span>Còn trống</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 border border-tarot-border/30 bg-tarot-surface/30 opacity-50 line-through" />
          <span>Đã được đặt</span>
        </div>
      </div>
    </div>
  );
}
