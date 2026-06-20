"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Container } from "@/components/ui/container";
import { BookingSuccess } from "@/components/tarot/booking/booking-success";
import { tarotServices } from "@/data/tarot-services";
import { getMockTimeSlots } from "@/data/tarot-time-slots";

function SuccessContent() {
  const searchParams = useSearchParams();
  
  const code = searchParams.get("code") || "FT-000000";
  const serviceId = searchParams.get("serviceId") || "service-2";
  const dateStr = searchParams.get("date") || new Date().toISOString().split("T")[0];
  const slotId = searchParams.get("slotId") || "";
  const name = searchParams.get("name") || "Khách Hàng";
  const email = searchParams.get("email") || "example@gmail.com";
  const sessionType = (searchParams.get("type") as "online" | "offline") || "online";

  const service = tarotServices.find((s) => s.id === serviceId) || tarotServices[1];
  
  const allSlots = getMockTimeSlots();
  const slot = allSlots.find((s) => s.id === slotId) || {
    id: "slot",
    date: dateStr,
    startTime: "09:00",
    endTime: "10:00",
    available: false,
  };

  return (
    <BookingSuccess
      bookingCode={code}
      service={service}
      dateStr={dateStr}
      slot={slot}
      sessionType={sessionType}
      fullName={name}
      email={email}
    />
  );
}

export default function TarotBookingSuccessPage() {
  return (
    <div className="py-16 md:py-24 bg-[#08070d] flex-1 flex items-center justify-center">
      <Container className="max-w-[700px]">
        <React.Suspense
          fallback={
            <div className="text-center text-tarot-text-muted font-sans text-xs py-10">
              Đang tải xác nhận đặt lịch...
            </div>
          }
        >
          <SuccessContent />
        </React.Suspense>
      </Container>
    </div>
  );
}
