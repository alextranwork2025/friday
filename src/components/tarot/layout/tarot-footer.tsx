import Link from "next/link";
import { Compass, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";

export function TarotFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#000000] border-t border-[#242424] text-[#f5f5f5]">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/tarot" className="flex items-center gap-2">
              <Compass className="h-7 w-7 text-[#f5f5f5]" strokeWidth={1.5} />
              <span className="font-cormorant text-xl tracking-wider font-semibold">
                FRIDAY TAROT
              </span>
            </Link>
            <p className="text-xs text-[#b3b3b3] leading-relaxed font-sans max-w-sm">
              Friday Tarot kết hợp hành trình học 78 lá với dịch vụ trải bài phản tư. Tarot được tiếp cận như một hệ thống biểu tượng giúp làm rõ câu hỏi và mở rộng góc nhìn nội tại.
            </p>
            {/* Trust disclaimer badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#101010] border border-[#242424] text-[9px] uppercase tracking-wider text-[#f5f5f5] font-bold">
              <ShieldCheck className="h-3 w-3" strokeWidth={1.5} />
              Không Mê Tín • Bảo Mật Tuyệt Đối
            </div>
          </div>

          {/* Nav Links Column 1 */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#f5f5f5]">
              Điều hướng
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-[#b3b3b3] font-medium">
              <li>
                <Link href="/tarot" className="hover:text-[#f5f5f5] transition-colors">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/tarot/hoc-78-la" className="hover:text-[#f5f5f5] transition-colors">
                  Hành trình 78 lá
                </Link>
              </li>
              <li>
                <Link href="/tarot/gioi-thieu" className="hover:text-[#f5f5f5] transition-colors">
                  Giới thiệu Reader
                </Link>
              </li>
              <li>
                <Link href="/tarot/lien-he" className="hover:text-[#f5f5f5] transition-colors">
                  Liên hệ trao đổi
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-[#f5f5f5] transition-colors">
                  Trở lại Alex Tran
                </Link>
              </li>
            </ul>
          </div>

          {/* Nav Links Column 2 */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#f5f5f5]">
              Dịch vụ Tarot
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-[#b3b3b3] font-medium">
              <li>
                <Link href="/tarot/dich-vu#mot-cau-hoi" className="hover:text-[#f5f5f5] transition-colors">
                  Phiên Một Câu Hỏi
                </Link>
              </li>
              <li>
                <Link href="/tarot/dich-vu#chuyen-sau" className="hover:text-[#f5f5f5] transition-colors">
                  Phiên Chuyên Sâu
                </Link>
              </li>
              <li>
                <Link href="/tarot/dich-vu#tong-quan" className="hover:text-[#f5f5f5] transition-colors">
                  Phiên Tổng Quan
                </Link>
              </li>
              <li>
                <Link href="/tarot/dat-lich" className="hover:text-[#f5f5f5] transition-colors text-[#f5f5f5]">
                  Đặt lịch trực tuyến
                </Link>
              </li>
            </ul>
          </div>

          {/* Nav Links Column 3 */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#f5f5f5]">
              Pháp lý & Đạo đức
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-[#b3b3b3] font-medium">
              <li>
                <Link href="/tarot/chinh-sach#dao-duc" className="hover:text-[#f5f5f5] transition-colors">
                  Bộ nguyên tắc thực hành
                </Link>
              </li>
              <li>
                <Link href="/tarot/chinh-sach#mien-tru" className="hover:text-[#f5f5f5] transition-colors">
                  Miễn trừ trách nhiệm
                </Link>
              </li>
              <li>
                <Link href="/tarot/chinh-sach#dat-lich" className="hover:text-[#f5f5f5] transition-colors">
                  Quy định đổi & hủy lịch
                </Link>
              </li>
              <li>
                <Link href="/tarot/chinh-sach#bao-mat" className="hover:text-[#f5f5f5] transition-colors">
                  Chính sách bảo mật
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Global medical and professional disclaimer */}
        <div className="border-t border-[#242424]/60 mt-12 pt-8 space-y-6">
          <div className="p-4 bg-[#0a0a0a] border border-[#242424]/40 rounded-none text-[11px] text-[#b3b3b3] leading-relaxed font-sans">
            <strong className="text-[#f5f5f5] uppercase tracking-wider block mb-1">
              Tuyên bố miễn trừ trách nhiệm pháp lý (Disclaimer)
            </strong>
            Tarot là công cụ hỗ trợ tư duy phản tư, giúp khám phá các góc nhìn đa chiều đối với các vấn đề cá nhân. Nội dung các phiên trải bài không thay thế và không được coi là sự thay thế cho các chẩn đoán bệnh lý, tư vấn y tế chuyên nghiệp, trị liệu tâm lý, tham vấn pháp lý hoặc định hướng đầu tư tài chính. Mọi quyết định và hành động của bạn sau phiên trải bài hoàn toàn thuộc quyền tự quyết và trách nhiệm cá nhân của bạn.
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#b3b3b3] uppercase tracking-widest font-semibold">
            <p>
              &copy; {currentYear} Friday Tarot. Thiết kế bởi Senior UX/UI. Bảo lưu mọi quyền.
            </p>
            <p className="text-[#f5f5f5]">
              Học thuật • Tinh tế • Phương pháp
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
