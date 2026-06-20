import { TarotHero } from "@/components/tarot/home/tarot-hero";
import { TarotPhilosophy } from "@/components/tarot/home/tarot-philosophy";
import { TarotAcademic } from "@/components/tarot/home/tarot-academic";
import { TarotReaderIntro } from "@/components/tarot/home/tarot-reader-intro";
import { TarotTopics } from "@/components/tarot/home/tarot-topics";
import { TarotProcess } from "@/components/tarot/home/tarot-process";
import { TarotServices } from "@/components/tarot/home/tarot-services";
import { TarotFeaturedArticles } from "@/components/tarot/home/tarot-featured-articles";
import { TarotTestimonials } from "@/components/tarot/home/tarot-testimonials";
import { TarotFaq } from "@/components/tarot/home/tarot-faq";
import { TarotBookingCta } from "@/components/tarot/home/tarot-booking-cta";

export default function TarotPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Section 1: Hero */}
      <TarotHero />

      {/* Section 2: Philosophy */}
      <TarotPhilosophy />

      {/* Section 3: Academic */}
      <TarotAcademic />

      {/* Section 4: Reader Intro */}
      <TarotReaderIntro />

      {/* Section 5: Topics */}
      <TarotTopics />

      {/* Section 6: Process */}
      <TarotProcess />

      {/* Section 7: Services */}
      <TarotServices />

      {/* Section 8: Featured Articles */}
      <TarotFeaturedArticles />

      {/* Section 9: Testimonials */}
      <TarotTestimonials />

      {/* Section 10: FAQ */}
      <TarotFaq />

      {/* Section 11: Booking CTA */}
      <TarotBookingCta />
    </div>
  );
}
