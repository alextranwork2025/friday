import Link from "next/link";
import { Container } from "@/components/ui/container";

function CompassIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88" />
    </svg>
  );
}

export function TarotFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#050408] border-t border-tarot-border text-tarot-text">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/tarot" className="flex items-center gap-2">
              <CompassIcon className="h-7 w-7 text-tarot-gold animate-pulse" />
              <span className="font-cormorant text-xl tracking-wider font-semibold">
                FRIDAY TAROT
              </span>
            </Link>
            <p className="text-xs text-tarot-text-muted leading-relaxed font-sans max-w-sm">
              Friday Tarot hướng đến việc thực hành Tarot học thuật, hiện đại và có phương pháp. Định vị Tarot là công cụ phản tư cá nhân để làm rõ câu hỏi và khai mở những góc nhìn nội tại.
            </p>
            {/* Trust disclaimer badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#111018] border border-tarot-border text-[9px] uppercase tracking-wider text-tarot-gold font-bold">
              🛡️ Không Mê Tín • Bảo Mật Tuyệt Đối
            </div>
          </div>

          {/* Nav Links Column 1 */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-tarot-gold">
              Điều hướng
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-tarot-text-muted font-medium">
              <li>
                <Link href="/tarot" className="hover:text-tarot-text transition-colors">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/tarot/gioi-thieu" className="hover:text-tarot-text transition-colors">
                  Giới thiệu Reader
                </Link>
              </li>
              <li>
                <Link href="/tarot/lien-he" className="hover:text-tarot-text transition-colors">
                  Liên hệ trao đổi
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-tarot-text transition-colors">
                  Trở lại Friday BA
                </Link>
              </li>
            </ul>
          </div>

          {/* Nav Links Column 2 */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-tarot-gold">
              Dịch vụ Tarot
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-tarot-text-muted font-medium">
              <li>
                <Link href="/tarot/dich-vu#mot-cau-hoi" className="hover:text-tarot-text transition-colors">
                  Phiên Một Câu Hỏi
                </Link>
              </li>
              <li>
                <Link href="/tarot/dich-vu#chuyen-sau" className="hover:text-tarot-text transition-colors">
                  Phiên Chuyên Sâu
                </Link>
              </li>
              <li>
                <Link href="/tarot/dich-vu#tong-quan" className="hover:text-tarot-text transition-colors">
                  Phiên Tổng Quan
                </Link>
              </li>
              <li>
                <Link href="/tarot/dat-lich" className="hover:text-tarot-text transition-colors text-tarot-primary">
                  Đặt lịch trực tuyến
                </Link>
              </li>
            </ul>
          </div>

          {/* Nav Links Column 3 */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-tarot-gold">
              Pháp lý & Đạo đức
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-tarot-text-muted font-medium">
              <li>
                <Link href="/tarot/chinh-sach#dao-duc" className="hover:text-tarot-text transition-colors">
                  Bộ nguyên tắc thực hành
                </Link>
              </li>
              <li>
                <Link href="/tarot/chinh-sach#mien-tru" className="hover:text-tarot-text transition-colors">
                  Miễn trừ trách nhiệm
                </Link>
              </li>
              <li>
                <Link href="/tarot/chinh-sach#dat-lich" className="hover:text-tarot-text transition-colors">
                  Quy định đổi & hủy lịch
                </Link>
              </li>
              <li>
                <Link href="/tarot/chinh-sach#bao-mat" className="hover:text-tarot-text transition-colors">
                  Chính sách bảo mật
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Global medical and professional disclaimer */}
        <div className="border-t border-tarot-border/60 mt-12 pt-8 space-y-6">
          <div className="p-4 bg-[#09080d] border border-tarot-border/40 rounded-none text-[11px] text-tarot-text-muted leading-relaxed font-sans">
            <strong className="text-tarot-gold uppercase tracking-wider block mb-1">
              Tuyên bố miễn trừ trách nhiệm pháp lý (Disclaimer)
            </strong>
            Tarot là công cụ hỗ trợ tư duy phản tư, giúp khám phá các góc nhìn đa chiều đối với các vấn đề cá nhân. Nội dung các phiên trải bài không thay thế và không được coi là sự thay thế cho các chẩn đoán bệnh lý, tư vấn y tế chuyên nghiệp, trị liệu tâm lý, tham vấn pháp lý hoặc định hướng đầu tư tài chính. Mọi quyết định và hành động của bạn sau phiên trải bài hoàn toàn thuộc quyền tự quyết và trách nhiệm cá nhân của bạn.
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-tarot-text-muted uppercase tracking-widest font-semibold">
            <p>
              &copy; {currentYear} Friday Tarot. Thiết kế bởi Senior UX/UI. Bảo lưu mọi quyền.
            </p>
            <p className="text-tarot-gold">
              Học thuật • Tinh tế • Phương pháp
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
