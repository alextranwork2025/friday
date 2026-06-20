import { Check, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { tarotServices } from "@/data/tarot-services";
import { TarotCard } from "../shared/tarot-card";
import { TarotButton } from "../shared/tarot-button";

interface ServiceSelectorProps {
  selectedServiceId: string | null;
  onSelect: (serviceId: string) => void;
  onNext: () => void;
}

export function ServiceSelector({
  selectedServiceId,
  onSelect,
  onNext,
}: ServiceSelectorProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(price);
  };

  return (
    <div className="space-y-6">
      <div className="text-center sm:text-left space-y-2">
        <h2 className="font-cormorant text-2xl sm:text-3xl text-tarot-text font-bold tracking-wide">
          Bước 1: Chọn gói dịch vụ trải bài
        </h2>
        <p className="text-xs sm:text-sm text-tarot-text-muted leading-relaxed font-sans font-light">
          Vui lòng chọn 1 trong 3 gói dịch vụ dưới đây phù hợp nhất với chủ đề bạn đang băn khoăn.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tarotServices.map((service) => {
          const isSelected = selectedServiceId === service.id;
          return (
            <div
              key={service.id}
              onClick={() => onSelect(service.id)}
              className="cursor-pointer h-full"
            >
              <TarotCard
                hoverEffect
                glow={isSelected ? "gold" : "purple"}
                className={cn(
                  "h-full flex flex-col justify-between items-stretch border-tarot-border p-6",
                  isSelected && "border-tarot-gold bg-tarot-card-hover shadow-[0_0_15px_rgba(216,190,122,0.1)]"
                )}
              >
                <div className="space-y-4">
                  {/* Select indicator */}
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-widest text-tarot-gold font-bold">
                      {service.durationMinutes} Phút
                    </span>
                    <div
                      className={cn(
                        "h-5 w-5 rounded-full border flex items-center justify-center transition-colors",
                        isSelected
                          ? "bg-tarot-gold border-tarot-gold text-tarot-background"
                          : "border-tarot-border"
                      )}
                    >
                      {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-cormorant text-xl text-tarot-text font-bold">
                      {service.name}
                    </h3>
                    <p className="text-[11px] text-tarot-text-muted leading-relaxed font-sans font-light">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="text-tarot-text font-sans font-bold text-base sm:text-lg border-t border-tarot-border/30 pt-3">
                    {formatPrice(service.price)}
                  </div>
                </div>
              </TarotCard>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end pt-4 border-t border-tarot-border/40">
        <TarotButton
          variant="primary"
          disabled={!selectedServiceId}
          onClick={onNext}
        >
          Tiếp tục
        </TarotButton>
      </div>
    </div>
  );
}
