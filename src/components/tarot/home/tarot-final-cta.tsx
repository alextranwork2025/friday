import Link from "next/link";
import { Container } from "@/components/ui/container";
import { TarotButton } from "../shared/tarot-button";

export function TarotFinalCta() {
  return (
    <section className="bg-[#050505] py-20 md:py-28">
      <Container>
        <div className="border border-[#3a3a3a] bg-[#0d0d0d] p-8 text-center md:p-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#b3b3b3]">
            Bắt đầu từ lá đầu tiên
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-cormorant text-4xl font-semibold leading-tight text-[#f5f5f5] md:text-6xl">
            Bắt đầu hành trình với lá bài đầu tiên.
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/tarot/hoc-78-la/the-fool">
              <TarotButton>Học bài The Fool</TarotButton>
            </Link>
            <Link href="/tarot/dat-lich">
              <TarotButton variant="secondary">Xem lịch trải bài</TarotButton>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
