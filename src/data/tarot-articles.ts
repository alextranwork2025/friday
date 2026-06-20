import { TarotArticle } from "@/types/tarot-types";

export const tarotArticles: TarotArticle[] = [
  {
    id: "art-1",
    slug: "tarot-la-gi-va-khong-phai-la-gi",
    title: "Tarot là gì và không phải là gì? Cách tiếp cận học thuật và phản tư",
    excerpt: "Làm rõ những hiểu lầm phổ biến về Tarot. Tại sao Tarot không phải là công cụ bói toán siêu nhiên mà là một hệ thống biểu tượng tâm lý học.",
    category: "Nhập môn Tarot",
    coverImage: "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?q=80&w=600&auto=format&fit=crop",
    publishedAt: "2026-06-15",
    readingTime: 6,
    featured: true,
    contentHtml: `
      <p>Trong tâm thức đại chúng, Tarot thường bị gắn liền với hình ảnh những quả cầu pha lê, căn phòng tối mờ, và những lời tiên tri huyền bí về tương lai. Tuy nhiên, dưới góc nhìn học thuật và tâm lý học hiện đại, Tarot là một hệ thống biểu tượng phong phú, hoạt động như một tấm gương phản chiếu tâm trí.</p>
      
      <h2>Tarot là gì?</h2>
      <p>Tarot là bộ bài gồm 78 lá, xuất hiện từ giữa thế kỷ 15 tại châu Âu ban đầu như một trò chơi bài. Trải qua nhiều thế kỷ phát triển, Tarot đã tích hợp các biểu tượng thần thoại, chiêm tinh, số học, và triết học phương Tây để trở thành một bản đồ trực quan về hành trình phát triển của tâm lý con người.</p>
      
      <blockquote>
        "Tarot không nói cho bạn biết điều gì chắc chắn sẽ xảy ra. Nó chỉ ra những lực lượng, khuôn mẫu tâm lý, và động lực đang vận hành trong hiện tại của bạn."
      </blockquote>

      <h2>Tarot KHÔNG PHẢI là gì?</h2>
      <ul>
        <li><strong>Không phải là lời phán quyết định mệnh:</strong> Tarot không thể cam kết tương lai 100% vì tương lai được định hình bởi lựa chọn của bạn trong hiện tại.</li>
        <li><strong>Không mang màu sắc mê tín hay hù dọa:</strong> Không có lá bài nào là "xấu hoàn toàn" hay "tốt hoàn toàn". Ngay cả lá Death hay The Devil cũng chỉ đại diện cho sự thay đổi cấu trúc tâm lý hoặc sự ràng buộc thói quen.</li>
        <li><strong>Không thay thế các tư vấn chuyên môn:</strong> Tarot không phải là liệu pháp y khoa, pháp lý, hay tài chính chuyên nghiệp.</li>
      </ul>

      <h2>Phương pháp tiếp cận phản tư học thuật</h2>
      <p>Khi đọc bài Tarot học thuật, chúng ta không cố gắng đoán xem ai đó có quay lại hay không hay khi nào bạn giàu. Thay vào đó, chúng ta phân tích các biểu tượng trên lá bài để làm rõ: <em>Nhận thức hiện tại của bạn đang bị che mờ bởi điều gì? Bạn đang lặp lại những khuôn mẫu hành vi nào? Những lựa chọn tiềm năng nào đang bị bỏ qua?</em></p>
    `
  },
  {
    id: "art-2",
    slug: "cau-truc-bo-bai-tarot-78-la",
    title: "Cấu trúc một bộ bài Tarot 78 lá: Bản đồ biểu tượng toàn diện",
    excerpt: "Tìm hiểu sự khác biệt giữa Major Arcana (Ẩn chính) và Minor Arcana (Ẩn phụ), cùng vai trò của các nguyên tố Đất, Nước, Lửa, Khí.",
    category: "Cấu trúc bộ bài",
    coverImage: "https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=600&auto=format&fit=crop",
    publishedAt: "2026-06-10",
    readingTime: 8,
    featured: true,
    contentHtml: `
      <p>Để hiểu Tarot một cách hệ thống, ta cần bắt đầu bằng việc nắm vững cấu trúc của nó. Một bộ bài Tarot tiêu chuẩn (như chuẩn Rider-Waite-Smith) luôn gồm đúng 78 lá bài, được chia thành hai phần lớn: Ẩn chính (Major Arcana) và Ẩn phụ (Minor Arcana).</p>
      
      <h2>Major Arcana - 22 Lá Ẩn Chính</h2>
      <p>Được đánh số từ 0 (The Fool) đến 21 (The World). Major Arcana đại diện cho các nguyên mẫu tâm lý lớn (Archetypes), các bước tiến trình lớn trong cuộc đời, và những bài học nhân quả mang tính dài hạn. Khi các lá bài này xuất hiện, chúng chỉ ra những chuyển dịch sâu sắc bên trong thế giới tinh thần của bạn.</p>

      <h2>Minor Arcana - 56 Lá Ẩn Phụ</h2>
      <p>Đại diện cho các tình huống, trạng thái cảm xúc, và hành động cụ thể hàng ngày. Minor Arcana được chia thành 4 nhóm tương ứng với 4 nguyên tố cổ điển:</p>
      <ul>
        <li><strong>Wands (Gậy - Nguyên tố Lửa):</strong> Đại diện cho đam mê, ý chí, hành động, và năng lượng sáng tạo.</li>
        <li><strong>Cups (Cốc - Nguyên tố Nước):</strong> Đại diện cho cảm xúc, tình cảm, trực giác, và các mối quan hệ.</li>
        <li><strong>Swords (Kiếm - Nguyên tố Khí):</strong> Đại diện cho tư duy lý trí, giao tiếp, quyết định, và các xung đột trí tuệ.</li>
        <li><strong>Pentacles (Xu - Nguyên tố Đất):</strong> Đại diện cho thế giới vật chất, tài chính, công việc, sức khỏe, và sự ổn định thực tế.</li>
      </ul>
      
      <p>Mỗi nhóm gồm các lá số từ Ace đến 10, cộng thêm 4 lá Hoàng gia (Page, Knight, Queen, King). Hiểu cấu trúc này giúp người đọc bài kết nối bức tranh cuộc sống thường nhật của khách hàng với những tiến trình tâm lý sâu xa hơn.</p>
    `
  },
  {
    id: "art-3",
    slug: "major-arcana-ke-cau-chuyen-gi",
    title: "Major Arcana kể câu chuyện gì? Hành trình của gã khờ (The Fool's Journey)",
    excerpt: "Khám phá khái niệm 'Hành trình của Gã khờ' - cách 22 lá ẩn chính mô tả sự phát triển tâm lý từ ngây thơ đến khai sáng toàn vẹn.",
    category: "Major Arcana",
    coverImage: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=600&auto=format&fit=crop",
    publishedAt: "2026-06-05",
    readingTime: 10,
    featured: false,
    contentHtml: `
      <p>Trong lý thuyết Tarot học thuật, 22 lá ẩn chính không phải là những mảnh ghép rời rạc. Chúng tạo thành một tiến trình liên tục được gọi là **Hành trình của Gã khờ (The Fool's Journey)**, một khái niệm chịu ảnh hưởng sâu sắc bởi phân tâm học Carl Jung và lý thuyết thần thoại của Joseph Campbell.</p>
      
      <h2>Khởi đầu: Lá bài số 0 - The Fool</h2>
      <p>Gã khờ bước đi với chiếc túi nhỏ trên vai, ánh mắt hướng lên trời, đứng ngay sát bờ vực. Lá bài này đại diện cho trạng thái ngây thơ nguyên bản, chưa có trải nghiệm và không có nỗi sợ hãi. Đó là điểm bắt đầu của mọi hành trình.</p>

      <h2>Các chặng phát triển tâm lý</h2>
      <p>Hành trình của Fool được chia thành 3 giai đoạn lớn:</p>
      <ol>
        <li><strong>Giai đoạn 1: Phát triển bản ngã xã hội (Lá 1 đến Lá 7):</strong> Fool gặp gỡ cha mẹ nguyên mẫu (The Empress & The Emperor), học hỏi luật lệ xã hội (The Hierophant), đưa ra lựa chọn đầu đời (The Lovers) và chinh phục mục tiêu cá nhân (The Chariot).</li>
        <li><strong>Giai đoạn 2: Nhìn vào thế giới nội tâm (Lá 8 đến Lá 14):</strong> Fool phải học cách kiên nhẫn (Strength), rút lui chiêm nghiệm (The Hermit), chấp nhận quy luật biến đổi (Wheel of Fortune), nhìn nhận công lý khách quan (Justice), học cách buông bỏ (The Hanged Man) và đối mặt với cái chết của cái cũ (Death).</li>
        <li><strong>Giai đoạn 3: Khai sáng tâm linh (Lá 15 đến Lá 21):</strong> Fool đối mặt với bóng tối ràng buộc (The Devil), sự đổ vỡ cấu trúc cũ (The Tower), tìm kiếm hy vọng (The Star), đi qua ảo ảnh mập mờ (The Moon), đón nhận ánh sáng chân lý (The Sun), tự phán xét và tái sinh (Judgement), và cuối cùng hòa nhập trọn vẹn với vũ trụ (The World).</li>
      </ol>
    `
  },
  {
    id: "art-4",
    slug: "vi-sao-cau-hoi-quan-trong-hon-so-luong-la-bai",
    title: "Vì sao cách đặt câu hỏi quan trọng hơn số lượng lá bài?",
    excerpt: "Nghệ thuật đặt câu hỏi mở trong Tarot giúp khai mở bối cảnh tư duy thay vì tìm kiếm những câu trả lời Đúng/Sai mang tính thụ động.",
    category: "Trải bài",
    coverImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop",
    publishedAt: "2026-05-28",
    readingTime: 5,
    featured: false,
    contentHtml: `
      <p>Có một hiểu lầm phổ biến khi mọi người tìm đến Tarot: 'Trải bài càng nhiều lá thì câu trả lời càng chi tiết'. Trong thực tế thực hành phản tư, chìa khóa để có một phiên trải bài chất lượng không nằm ở số lượng lá bài, mà nằm ở <strong>cách bạn định hình câu hỏi ban đầu</strong>.</p>
      
      <h2>Hạn chế của câu hỏi Có/Không hoặc Tiên đoán</h2>
      <p>Những câu hỏi như: <em>'Tôi có đỗ phỏng vấn không?'</em> hoặc <em>'Người yêu cũ có quay lại không?'</em> vô tình đặt bạn vào vị trí thụ động, chờ đợi số phận quyết định. Hơn nữa, nó thu hẹp tư duy vào hai lựa chọn Đúng/Sai, bỏ qua toàn bộ bối cảnh phức tạp xung quanh vấn đề.</p>

      <h2>Nghệ thuật đặt câu hỏi phản tư (Open-ended Questions)</h2>
      <p>Thay vì hỏi về kết quả tương lai, hãy hỏi về <strong>quy trình</strong> và <strong>động lực hành động</strong> của bản thân:</p>
      <ul>
        <li>Thay vì: <em>'Tôi có bị đuổi việc không?'</em> ➔ Hãy đặt câu hỏi: <em>'Yếu tố nào đang ảnh hưởng đến hiệu suất và mối quan hệ của tôi tại nơi làm việc?'</em></li>
        <li>Thay vì: <em>'Anh ấy có yêu tôi thật lòng không?'</em> ➔ Hãy đặt câu hỏi: <em>'Tôi cần làm rõ ranh giới cảm xúc và kỳ vọng nào trong mối quan hệ này?'</em></li>
        <li>Thay vì: <em>'Khi nào tôi tìm được định hướng?'</em> ➔ Hãy đặt câu hỏi: <em>'Điều gì đang cản trở tôi đưa ra quyết định vào lúc này?'</em></li>
      </ul>
      <p>Đặt câu hỏi đúng giúp Tarot chỉ ra chính xác điểm nghẽn nhận thức của bạn và gợi mở giải pháp cụ thể.</p>
    `
  },
  {
    id: "art-5",
    slug: "dao-duc-cua-mot-tarot-reader",
    title: "Đạo đức nghề nghiệp của một Tarot Reader thực hành học thuật",
    excerpt: "Nguyên tắc bảo mật thông tin, không phán xét, không hù dọa và ranh giới chuyên môn giữa Tarot và tham vấn tâm lý học.",
    category: "Đạo đức Tarot",
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=600&auto=format&fit=crop",
    publishedAt: "2026-05-20",
    readingTime: 7,
    featured: false,
    contentHtml: `
      <p>Tarot là một công cụ kết nối rất sâu sắc vào thế giới tinh thần của người hỏi (Querent). Do đó, người thực hành Tarot chuyên nghiệp phải tuân thủ nghiêm ngặt các nguyên tắc đạo đức để bảo vệ ranh giới và an toàn tâm lý của khách hàng.</p>
      
      <h2>1. Nguyên tắc bảo mật tuyệt đối</h2>
      <p>Tất cả nội dung trao đổi, câu chuyện đời tư, và kết quả trải bài trong phiên đọc phải được giữ bí mật hoàn toàn. Người đọc bài không được chia sẻ thông tin này với bên thứ ba hoặc đăng tải lên mạng xã hội nếu không có sự đồng ý bằng văn bản của khách hàng.</p>

      <h2>2. Không phán xét và không áp đặt quyết định</h2>
      <p>Vai trò của Tarot Reader là phân tích biểu tượng và đưa ra các góc nhìn tham khảo, chứ không phải đóng vai 'quan tòa' phán xét cuộc sống của khách hàng hay đưa ra quyết định thay họ. Khách hàng luôn là người nắm quyền tự quyết tối cao đối với cuộc đời mình.</p>

      <h2>3. Không hù dọa về mặt tâm linh</h2>
      <p>Tránh tuyệt đối việc sử dụng ngôn từ hù dọa về quả báo, vận hạn đen tối, hay yêu cầu cúng bái giải hạn. Mọi lá bài xuất hiện đều mang tính thông điệp xây dựng và hướng tới hành động tích cực.</p>

      <h2>4. Ranh giới chuyên môn rõ ràng</h2>
      <p>Tarot Reader cần nhận thức rõ giới hạn năng lực chuyên môn của mình. Khi khách hàng có biểu hiện khủng hoảng tâm lý nặng nề hoặc cần lời khuyên về bệnh lý y khoa, pháp lý, đầu tư tài chính - Tarot Reader có nghĩa vụ từ chối trả lời và hướng dẫn họ tìm đến các chuyên gia được cấp phép trong lĩnh vực tương ứng.</p>
    `
  },
  {
    id: "art-6",
    slug: "cach-chuan-bi-truoc-phien-trai-bai",
    title: "Cách chuẩn bị tâm thế trước một phiên trải bài Tarot phản tư",
    excerpt: "Một số gợi ý nhỏ về cách chuẩn bị câu hỏi, dọn dẹp tâm trí và thiết lập không gian để đạt được sự tập trung tốt nhất.",
    category: "Trải bài",
    coverImage: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=600&auto=format&fit=crop",
    publishedAt: "2026-05-15",
    readingTime: 5,
    featured: false,
    contentHtml: `
      <p>Một phiên trải bài Tarot phản tư không đơn giản là việc lật các lá bài lên và nghe diễn giải. Đó là một cuộc đối thoại sâu sắc giữa bạn và thế giới nội tâm của mình. Để gặt hái được nhiều giá trị nhất, việc chuẩn bị tâm thế trước phiên đọc là vô cùng quan trọng.</p>
      
      <h2>1. Làm rõ băn khoăn cốt lõi</h2>
      <p>Hãy dành 10 - 15 phút trước giờ hẹn để viết ra giấy những gì đang thực sự làm bạn bận tâm. Đừng ngần ngại liệt kê tất cả các cảm xúc lộn xộn, sau đó cố gắng rút gọn lại xem đâu là gốc rễ của sự băn khoăn đó.</p>

      <h2>2. Dọn dẹp tâm trí và giảm bớt kỳ vọng áp đặt</h2>
      <p>Nếu bạn bước vào phiên đọc bài với mong muốn mãnh liệt nghe được một câu trả lời cụ thể (ví dụ: 'Anh ấy phải nói yêu tôi'), bạn sẽ dễ bỏ sót những thông điệp thực sự cần thiết khác. Hãy giữ một tâm trí cởi mở (Open-mind) để đón nhận mọi góc nhìn phản chiếu khách quan.</p>

      <h2>3. Thiết lập không gian yên tĩnh</h2>
      <p>Vì các phiên trải bài thường được thực hiện trực tuyến (Online) qua video call, bạn hãy đảm bảo mình ở trong một căn phòng riêng tư, không bị ngắt quãng bởi tiếng ồn, đồng nghiệp hay người thân. Một ly nước ấm và cuốn sổ tay để ghi chép lại các từ khóa quan trọng sẽ giúp bạn tập trung và tĩnh tâm hơn.</p>
    `
  }
];
