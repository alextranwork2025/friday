import * as React from "react";
import { Container } from "@/components/ui/container";
import { BookingForm } from "@/components/tarot/booking/booking-form";

export const metadata = {
  title: "Đặt Lịch Trải Bài Tarot | Friday Tarot",
  description: "Chọn khung giờ trực tuyến khả dụng và đặt lịch trải bài Tarot học thuật cá nhân cùng Tarot Reader trong không gian bảo mật, riêng tư."
};

export default function TarotBookingPage() {
  return (
    <div className="py-12 md:py-20 bg-[#08070d] flex-1 flex flex-col justify-center">
      <Container className="max-w-[900px] w-full">
        <React.Suspense
          fallback={
            <div className="text-center text-tarot-text-muted font-sans text-xs py-10">
              Đang tải biểu mẫu đặt lịch...
            </div>
          }
        >
          <BookingForm />
        </React.Suspense>
      </Container>
    </div>
  );
}
