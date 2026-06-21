import { Check } from "lucide-react";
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
        <h2 className="font-cormorant text-2xl sm:text-3xl text-[#f5f5f5] font-bold tracking-wide">
          Bước 1: Chọn gói dịch vụ trải bài
        </h2>
        <p className="text-xs sm:text-sm text-[#b3b3b3] leading-relaxed font-sans font-light">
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
                glow="line"
                className={cn(
                  "h-full flex flex-col justify-between items-stretch border-[#242424] p-6",
                  isSelected && "border-white bg-[#161616] "
                )}
              >
                <div className="space-y-4">
                  {/* Select indicator */}
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-widest text-[#f5f5f5] font-bold">
                      {service.durationMinutes} Phút
                    </span>
                    <div
                      className={cn(
                        "h-5 w-5 rounded-full border flex items-center justify-center transition-colors",
                        isSelected
                          ? "bg-white border-white text-black"
                          : "border-[#242424]"
                      )}
                    >
                      {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-cormorant text-xl text-[#f5f5f5] font-bold">
                      {service.name}
                    </h3>
                    <p className="text-[11px] text-[#b3b3b3] leading-relaxed font-sans font-light">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="text-[#f5f5f5] font-sans font-bold text-base sm:text-lg border-t border-[#242424]/30 pt-3">
                    {formatPrice(service.price)}
                  </div>
                </div>
              </TarotCard>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end pt-4 border-t border-[#242424]/40">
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
