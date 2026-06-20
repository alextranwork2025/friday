"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { tarotServices } from "@/data/tarot-services";
import { getMockTimeSlots } from "@/data/tarot-time-slots";
import { TarotBooking } from "@/types/tarot-types";
import { BookingStepper } from "./booking-stepper";
import { ServiceSelector } from "./service-selector";
import { BookingCalendar } from "./booking-calendar";
import { TimeSlotSelector } from "./time-slot-selector";
import { CustomerInformation } from "./customer-information";
import { BookingSummary } from "./booking-summary";
import { TarotButton } from "../shared/tarot-button";

// Regex phone Vietnamese
const phoneRegex = /^(0[3|5|7|8|9])([0-9]{8})$/;

// Zod Schema
const bookingSchema = z.object({
  serviceId: z.string().min(1, "Vui lòng chọn gói dịch vụ"),
  bookingDate: z.string().min(1, "Vui lòng chọn ngày hẹn"),
  timeSlotId: z.string().min(1, "Vui lòng chọn khung giờ"),
  fullName: z.string().min(2, "Họ và tên phải từ 2 ký tự trở lên"),
  email: z.string().email("Email không đúng định dạng"),
  phone: z.string().regex(phoneRegex, "Số điện thoại Việt Nam không hợp lệ (phải gồm 10 chữ số)"),
  topic: z.string().min(1, "Vui lòng chọn chủ đề băn khoăn chính"),
  initialQuestion: z.string().optional(),
  sessionType: z.enum(["online", "offline"]),
  note: z.string().optional(),
  acceptedPolicy: z.boolean().refine((val) => val === true, {
    message: "Bạn phải đồng ý với chính sách để hoàn tất"
  })
});

export function BookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = React.useState(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Read service query parameter from URL (if pre-selected from landing page)
  const initialServiceSlug = searchParams.get("service");
  const preSelectedService = tarotServices.find(s => s.slug === initialServiceSlug);

  // React Hook Form
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors }
  } = useForm<TarotBooking>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      serviceId: preSelectedService?.id || "",
      bookingDate: "",
      timeSlotId: "",
      fullName: "",
      email: "",
      phone: "",
      topic: "",
      initialQuestion: "",
      sessionType: "online",
      note: "",
      acceptedPolicy: false
    }
  });

  const selectedServiceId = watch("serviceId");
  const selectedDate = watch("bookingDate");
  const selectedSlotId = watch("timeSlotId");

  // Get dynamic time slots
  const allTimeSlots = React.useMemo(() => getMockTimeSlots(), []);
  
  // Filter slots for current date
  const filteredSlots = React.useMemo(() => {
    if (!selectedDate) return [];
    return allTimeSlots.filter(s => s.date === selectedDate);
  }, [selectedDate, allTimeSlots]);

  const selectedService = tarotServices.find(s => s.id === selectedServiceId);
  const selectedSlot = allTimeSlots.find(s => s.id === selectedSlotId);

  // Stepper handlers
  const handleServiceSelect = (serviceId: string) => {
    setValue("serviceId", serviceId);
    setValue("timeSlotId", ""); // Reset slot if service changes
  };

  const handleDateSelect = (dateStr: string) => {
    setValue("bookingDate", dateStr);
    setValue("timeSlotId", ""); // Reset slot if date changes
  };

  const handleSlotSelect = (slotId: string) => {
    setValue("timeSlotId", slotId);
  };

  const goNext = async () => {
    if (step === 1) {
      const isValid = await trigger("serviceId");
      if (isValid) setStep(2);
    } else if (step === 2) {
      const isDateValid = await trigger("bookingDate");
      const isSlotValid = await trigger("timeSlotId");
      if (isDateValid && isSlotValid) setStep(3);
    } else if (step === 3) {
      const isValid = await trigger(["fullName", "email", "phone", "topic", "sessionType"]);
      if (isValid) setStep(4);
    }
  };

  const goBack = () => {
    if (step > 1) setStep(step - 1);
  };

  // Submit Handler
  const onSubmit = async (data: TarotBooking) => {
    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);

    // Generate random booking code
    const randomCode = `FT-${Math.floor(100000 + Math.random() * 900000)}`;

    // Build URL search params to redirect to Success page
    const params = new URLSearchParams();
    params.set("code", randomCode);
    params.set("serviceId", data.serviceId);
    params.set("date", data.bookingDate);
    params.set("slotId", data.timeSlotId);
    params.set("name", data.fullName);
    params.set("email", data.email);
    params.set("type", data.sessionType);

    router.push(`/tarot/dat-lich/thanh-cong?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-[800px] mx-auto bg-tarot-surface border border-tarot-border p-6 md:p-10 shadow-2xl">
      <BookingStepper currentStep={step} />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {step === 1 && (
          <ServiceSelector
            selectedServiceId={selectedServiceId}
            onSelect={handleServiceSelect}
            onNext={goNext}
          />
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center sm:text-left space-y-2">
              <h2 className="font-cormorant text-2xl sm:text-3xl text-tarot-text font-bold tracking-wide">
                Bước 2: Chọn ngày và khung giờ hẹn
              </h2>
              <p className="text-xs sm:text-sm text-tarot-text-muted leading-relaxed font-sans font-light">
                Chọn ngày trống trên lịch, sau đó nhấp chọn khung giờ phù hợp với bạn.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-2">
              {/* Calendar Grid */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-tarot-gold font-sans text-center sm:text-left">
                  Lịch đặt hẹn tháng này
                </h3>
                <BookingCalendar
                  selectedDate={selectedDate}
                  onSelectDate={handleDateSelect}
                />
                {errors.bookingDate && (
                  <p className="text-[11px] text-tarot-error text-center sm:text-left font-sans font-medium">
                    {errors.bookingDate.message}
                  </p>
                )}
              </div>

              {/* Time slots Grid */}
              <div className="space-y-3">
                {selectedDate ? (
                  <>
                    <TimeSlotSelector
                      slots={filteredSlots}
                      selectedSlotId={selectedSlotId}
                      onSelectSlot={handleSlotSelect}
                    />
                    {errors.timeSlotId && (
                      <p className="text-[11px] text-tarot-error font-sans font-medium text-center sm:text-left">
                        {errors.timeSlotId.message}
                      </p>
                    )}
                  </>
                ) : (
                  <div className="text-center py-16 border border-dashed border-tarot-border text-tarot-text-muted font-sans text-xs flex items-center justify-center h-full">
                    Vui lòng chọn ngày để hiển thị các khung giờ trống
                  </div>
                )}
              </div>
            </div>

            {/* Stepper buttons */}
            <div className="flex justify-between pt-4 border-t border-tarot-border/40">
              <TarotButton type="button" variant="secondary" onClick={goBack}>
                Quay lại
              </TarotButton>
              <TarotButton
                type="button"
                variant="primary"
                disabled={!selectedDate || !selectedSlotId}
                onClick={goNext}
              >
                Tiếp tục
              </TarotButton>
            </div>
          </div>
        )}

        {step === 3 && (
          <CustomerInformation
            register={register}
            errors={errors}
            onBack={goBack}
            onNext={goNext}
          />
        )}

        {step === 4 && selectedService && selectedSlot && (
          <BookingSummary
            service={selectedService}
            dateStr={selectedDate}
            slot={selectedSlot}
            register={register}
            errors={errors}
            watch={watch}
            onBack={goBack}
            isSubmitting={isSubmitting}
          />
        )}
      </form>
    </div>
  );
}
