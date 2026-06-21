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
    <div className="w-full py-4 border-b border-[#242424]/60 bg-[#101010] mb-8">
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
                      ? "bg-white border-white text-black"
                      : isActive
                      ? "bg-white border-white text-black "
                      : "bg-[#050505] border-[#242424] text-[#b3b3b3]"
                  )}
                >
                  {isCompleted ? <Check className="h-4.5 w-4.5 stroke-[3]" /> : step.num}
                </div>
                
                <span
                  className={cn(
                    "text-[10px] sm:text-xs font-semibold tracking-wider uppercase hidden sm:inline-block",
                    isActive ? "text-[#f5f5f5] font-bold" : "text-[#b3b3b3] font-light"
                  )}
                >
                  {step.label}
                </span>
              </div>

              {/* Progress Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 mx-4 h-[1px] bg-[#242424] hidden sm:block relative overflow-hidden">
                  <div
                    className={cn(
                      "absolute inset-0 bg-white transition-transform duration-500 origin-left scale-x-0",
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
