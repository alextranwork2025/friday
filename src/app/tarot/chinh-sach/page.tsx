import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/tarot/shared/section-heading";
import { Disclaimer } from "@/components/tarot/shared/disclaimer";
import { AlertCircle, ShieldAlert, Award, CreditCard } from "lucide-react";

export const metadata = {
  title: "Chính Sách & Quy Định | Friday Tarot",
  description: "Các quy định về miễn trừ trách nhiệm pháp lý, quy tắc đạo đức thực hành Tarot học thuật, chính sách thanh toán, hủy đổi lịch hẹn tại Friday Tarot."
};

export default function TarotPolicyPage() {
  return (
    <div className="py-12 md:py-20 bg-[#08070d] text-tarot-text">
      <Container className="max-w-[900px]">
        <SectionHeading
          eyebrow="Pháp lý & Đạo đức"
          title="Chính Sách & Quy Định Hoạt Động"
          description="Vui lòng đọc kỹ các điều khoản dưới đây trước khi tiến hành đặt lịch trải bài tại Friday Tarot."
          align="center"
        />

        <div className="space-y-12 font-sans text-xs sm:text-sm text-tarot-text-muted leading-relaxed font-light">
          
          {/* Summary Box */}
          <Disclaimer variant="info" className="p-5" />

          {/* Section 1: Ethical & Medical Exclusions */}
          <section id="dao-duc" className="space-y-4 border-t border-tarot-border pt-8">
            <div className="flex gap-2 items-center text-tarot-gold">
              <ShieldAlert className="h-5 w-5" />
              <h3 className="font-cormorant text-xl sm:text-2xl font-bold uppercase tracking-wider">
                1. Ranh giới thực hành & Miễn trừ trách nhiệm
              </h3>
            </div>
            <div className="space-y-3">
              <p>
                Friday Tarot tiếp cận bộ bài Tarot dưới góc nhìn học thuật và biểu tượng học tâm lý, lấy triết lý phản tư làm nòng cốt. Do đó, chúng tôi thiết lập các giới hạn thực hành nghiêm chỉnh như sau:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Không thay thế chuyên môn:</strong> Nội dung trao đổi và diễn giải trải bài không có giá trị chẩn đoán y tế, tư vấn trị liệu tâm lý chuyên sâu, tham vấn pháp luật, hay cố vấn danh mục đầu tư tài chính. Khách hàng đang gặp các vấn đề trên được khuyên tìm đến bác sĩ hoặc chuyên gia được cấp phép tương ứng.
                </li>
                <li>
                  <strong>Không đọc bài xâm phạm:</strong> Chúng tôi từ chối đọc bài để tìm hiểu đời tư, suy nghĩ hoặc bối cảnh riêng tư của bên thứ ba (người yêu cũ, đồng nghiệp, đối thủ cạnh tranh...) khi không có sự đồng ý của họ, trừ khi câu hỏi tập trung vào cách ứng xử của chính bạn đối với mối quan hệ đó.
                </li>
                <li>
                  <strong>Không dự báo định mệnh cố định:</strong> Tarot không phán xét số mệnh bất biến hay tiên đoán ngày mất, tai nạn bất khả kháng. Chúng tôi tin vào ý chí tự do (Free Will) của con người và quyền tự quyết định tương lai của chính bạn.
                </li>
                <li>
                  <strong>Quy định độ tuổi:</strong> Dịch vụ trải bài chỉ cung cấp cho khách hàng từ đủ 18 tuổi trở lên. Khách hàng dưới 18 tuổi cần có sự đồng ý hoặc giám hộ của cha mẹ/người bảo hộ hợp pháp.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 2: Privacy Policy */}
          <section id="bao-mat" className="space-y-4 border-t border-tarot-border pt-8">
            <div className="flex gap-2 items-center text-tarot-gold">
              <Award className="h-5 w-5" />
              <h3 className="font-cormorant text-xl sm:text-2xl font-bold uppercase tracking-wider">
                2. Chính sách bảo mật thông tin
              </h3>
            </div>
            <div className="space-y-3">
              <p>
                Sự riêng tư của bạn là ưu tiên hàng đầu tại Friday Tarot. Tất cả các nội dung trao đổi trước, trong và sau phiên trải bài bao gồm:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Họ tên, số điện thoại, email, thông tin liên lạc.</li>
                <li>Bối cảnh chi tiết câu chuyện đời tư cá nhân.</li>
                <li>Kết quả các lá bài được rút và tài liệu tóm tắt cuộc hội thoại.</li>
              </ul>
              <p>
                đều được cam kết giữ kín tuyệt đối. Chúng tôi không bao giờ chia sẻ thông tin này cho bất kỳ cá nhân hay tổ chức nào khác, trừ khi có sự yêu cầu rõ ràng từ pháp luật hoặc sự đồng ý bằng văn bản của chính khách hàng.
              </p>
            </div>
          </section>

          {/* Section 3: Booking & Cancellation Policy */}
          <section id="dat-lich" className="space-y-4 border-t border-tarot-border pt-8">
            <div className="flex gap-2 items-center text-tarot-gold">
              <CreditCard className="h-5 w-5" />
              <h3 className="font-cormorant text-xl sm:text-2xl font-bold uppercase tracking-wider">
                3. Chính sách thanh toán, hủy & đổi lịch
              </h3>
            </div>
            <div className="space-y-3">
              <p>
                Để đảm bảo công bằng cho lịch làm việc của Reader cũng như cơ hội của các khách hàng khác, quy định về lịch hẹn được áp dụng như sau:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Chính sách đổi lịch:</strong> Khách hàng được quyền yêu cầu đổi giờ hẹn miễn phí trước giờ bắt đầu tối thiểu 12 tiếng. Yêu cầu đổi lịch dưới 12 tiếng chỉ được hỗ trợ tối đa 1 lần nếu có lý do bất khả kháng (sức khỏe, tai nạn).
                </li>
                <li>
                  <strong>Chính sách hủy lịch & Hoàn phí:</strong> Bạn có thể yêu cầu hủy lịch và nhận lại 100% phí đã thanh toán trước giờ hẹn tối thiểu 24 tiếng. Hủy lịch trước từ 12 - 24 tiếng được hoàn phí 50%. Mọi yêu cầu hủy lịch dưới 12 tiếng hoặc vắng mặt không báo trước sẽ không được hỗ trợ hoàn phí.
                </li>
                <li>
                  <strong>Quy định đến muộn:</strong> Nếu khách hàng truy cập Zoom/Google Meet hoặc đến điểm hẹn muộn, phiên trải bài vẫn kết thúc đúng giờ đã định ban đầu để không ảnh hưởng đến khách hàng tiếp theo. Thời gian muộn quá 15 phút mà không có thông báo trước sẽ bị coi là vắng mặt và phiên hẹn tự động hủy mà không hoàn phí.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4: General Disclaimer */}
          <div className="p-4 border border-tarot-border/60 bg-[#111018] rounded-none flex gap-3 text-tarot-text-muted mt-8">
            <AlertCircle className="h-5 w-5 flex-shrink-0 text-tarot-gold" />
            <p className="text-[11px] leading-relaxed">
              Việc bạn click nút xác nhận đặt lịch trải bài đồng nghĩa với việc bạn xác nhận đã đọc, hiểu rõ và đồng ý tuân thủ toàn bộ các chính sách và nguyên tắc đạo đức hoạt động nêu trên của Friday Tarot.
            </p>
          </div>

        </div>
      </Container>
    </div>
  );
}
