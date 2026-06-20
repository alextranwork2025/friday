import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface BookingStepperProps {
  currentStep: number;
}

export function BookingStepper({ currentStep }: BookingStepperProps) {
  const steps = [
    { num: 1, label: "Gói Dịch Vụ" },
    { num: 2, label: "Ngày & Giờ" },
    { num: 3, label: "Thông Tin" },
    { num: 4, label: "Xác Nhận" }
  ];

  return (
    <div className="w-full py-4 border-b border-tarot-border/60 bg-tarot-surface mb-8">
      <div className="max-w-[720px] mx-auto px-4 flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.num;
          const isActive = currentStep === step.num;
          
          return (
            <div key={step.num} className="flex items-center flex-1 last:flex-initial">
              {/* Step circle */}
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "h-8 w-8 rounded-full border flex items-center justify-center text-xs font-bold font-sans transition-all duration-300",
                    isCompleted
                      ? "bg-tarot-gold border-tarot-gold text-tarot-background"
                      : isActive
                      ? "bg-tarot-primary border-tarot-primary text-tarot-background shadow-[0_0_10px_rgba(155,123,255,0.4)]"
                      : "bg-[#08070d] border-tarot-border text-tarot-text-muted"
                  )}
                >
                  {isCompleted ? <Check className="h-4.5 w-4.5 stroke-[3]" /> : step.num}
                </div>
                
                <span
                  className={cn(
                    "text-[10px] sm:text-xs font-semibold tracking-wider uppercase hidden sm:inline-block",
                    isActive ? "text-tarot-text font-bold" : "text-tarot-text-muted font-light"
                  )}
                >
                  {step.label}
                </span>
              </div>

              {/* Progress Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 mx-4 h-[1px] bg-tarot-border hidden sm:block relative overflow-hidden">
                  <div
                    className={cn(
                      "absolute inset-0 bg-tarot-gold transition-transform duration-500 origin-left scale-x-0",
                      isCompleted && "scale-x-100"
                    )}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
