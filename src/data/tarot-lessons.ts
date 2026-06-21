import { TarotLesson, TarotLessonSuit } from "@/types/tarot-types";

type CardSeed = {
  nameEnglish: string;
  nameVietnamese: string;
  arcana: "major" | "minor";
  suit?: TarotLessonSuit;
  rank?: string;
  cardNumber?: number;
};

const majorArcana: CardSeed[] = [
  ["The Fool", "Kẻ Khờ", 0],
  ["The Magician", "Nhà Ảo Thuật", 1],
  ["The High Priestess", "Nữ Tư Tế", 2],
  ["The Empress", "Hoàng Hậu", 3],
  ["The Emperor", "Hoàng Đế", 4],
  ["The Hierophant", "Giáo Hoàng", 5],
  ["The Lovers", "Những Người Yêu", 6],
  ["The Chariot", "Cỗ Xe", 7],
  ["Strength", "Sức Mạnh", 8],
  ["The Hermit", "Ẩn Sĩ", 9],
  ["Wheel of Fortune", "Bánh Xe Số Phận", 10],
  ["Justice", "Công Lý", 11],
  ["The Hanged Man", "Người Treo Ngược", 12],
  ["Death", "Cái Chết", 13],
  ["Temperance", "Tiết Chế", 14],
  ["The Devil", "Ác Quỷ", 15],
  ["The Tower", "Tòa Tháp", 16],
  ["The Star", "Ngôi Sao", 17],
  ["The Moon", "Mặt Trăng", 18],
  ["The Sun", "Mặt Trời", 19],
  ["Judgement", "Phán Xét", 20],
  ["The World", "Thế Giới", 21],
].map(([nameEnglish, nameVietnamese, cardNumber]) => ({
  nameEnglish: String(nameEnglish),
  nameVietnamese: String(nameVietnamese),
  arcana: "major",
  cardNumber: Number(cardNumber),
}));

const ranks = [
  ["Ace", "Át"],
  ["Two", "Hai"],
  ["Three", "Ba"],
  ["Four", "Bốn"],
  ["Five", "Năm"],
  ["Six", "Sáu"],
  ["Seven", "Bảy"],
  ["Eight", "Tám"],
  ["Nine", "Chín"],
  ["Ten", "Mười"],
  ["Page", "Tiểu Đồng"],
  ["Knight", "Hiệp Sĩ"],
  ["Queen", "Nữ Hoàng"],
  ["King", "Vua"],
] as const;

const suitLabels: Record<TarotLessonSuit, { en: string; vi: string }> = {
  wands: { en: "Wands", vi: "Gậy" },
  cups: { en: "Cups", vi: "Cốc" },
  swords: { en: "Swords", vi: "Kiếm" },
  pentacles: { en: "Pentacles", vi: "Tiền" },
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const minorCards = (suit: TarotLessonSuit): CardSeed[] =>
  ranks.map(([rankEn, rankVi]) => ({
    nameEnglish: `${rankEn} of ${suitLabels[suit].en}`,
    nameVietnamese: `${rankVi} ${suitLabels[suit].vi}`,
    arcana: "minor",
    suit,
    rank: rankEn,
  }));

const baseCards: CardSeed[] = [
  ...majorArcana,
  ...minorCards("wands"),
  ...minorCards("cups"),
  ...minorCards("swords"),
  ...minorCards("pentacles"),
];

const placeholderLesson = (seed: CardSeed, order: number): TarotLesson => {
  const group =
    seed.arcana === "major" ? "Major Arcana" : `Bộ ${suitLabels[seed.suit ?? "wands"].vi}`;
  const slug = slugify(seed.nameEnglish);

  return {
    id: `lesson-${String(order).padStart(2, "0")}`,
    order,
    slug,
    nameEnglish: seed.nameEnglish,
    nameVietnamese: seed.nameVietnamese,
    arcana: seed.arcana,
    suit: seed.suit,
    rank: seed.rank,
    cardNumber: seed.cardNumber,
    durationMinutes: order <= 3 ? 5 : 4,
    excerpt: `${seed.nameEnglish} mở ra một góc nhìn biểu tượng thuộc ${group.toLowerCase()}, giúp người học quan sát câu hỏi bằng cấu trúc rõ ràng hơn.`,
    summary: `Bài học về ${seed.nameEnglish} đang được biên tập theo hướng học thuật. Phiên bản hiện tại cung cấp metadata, câu hỏi gợi mở và cấu trúc để bạn theo dõi tiến độ học 78 lá.`,
    uprightKeywords: ["quan sát", "bối cảnh", "biểu tượng", "lựa chọn"],
    reversedKeywords: ["cản trở", "quá mức", "trì hoãn", "xem lại"],
    symbols: [
      {
        title: "Hình ảnh trung tâm",
        description:
          "Quan sát nhân vật, vật thể hoặc bố cục chính trước khi diễn giải.",
      },
      {
        title: "Không gian xung quanh",
        description:
          "Bối cảnh cho biết năng lượng đang mở rộng, thu hẹp hay cần cân bằng.",
      },
    ],
    meanings: {
      general:
        "Lá bài gợi ý nhìn lại vấn đề qua biểu tượng, nhịp chuyển động và vị trí của người hỏi trong câu chuyện hiện tại.",
      love:
        "Trong tình cảm, lá bài khuyến khích đặt câu hỏi rõ ràng hơn thay vì vội kết luận về người khác.",
      career:
        "Trong công việc, lá bài nhắc người hỏi phân biệt giữa dữ kiện, giả định và mong muốn cá nhân.",
      personalGrowth:
        "Trong phát triển bản thân, lá bài giúp nhận diện bài học đang lặp lại và cách phản ứng quen thuộc.",
      reversed:
        "Khi xuất hiện ngược, lá bài không nhất thiết là dấu hiệu tiêu cực; nó có thể cho thấy năng lượng đang bị chặn, dùng quá mức hoặc cần được nhìn lại.",
    },
    reflectionQuestions: [
      "Tôi đang nhìn vấn đề này từ góc độ nào?",
      "Điều gì cần được gọi tên rõ hơn trước khi hành động?",
    ],
    quiz: [
      {
        id: `${slug}-quiz-1`,
        question: "Khi học một lá Tarot, điều nào nên được ưu tiên trước?",
        options: [
          "Ghi nhớ một đáp án cố định",
          "Quan sát biểu tượng và bối cảnh",
          "Dự đoán kết quả chắc chắn",
        ],
        correctAnswer: 1,
        explanation:
          "Cách học học thuật bắt đầu bằng quan sát biểu tượng, sau đó mới đặt lá bài vào bối cảnh câu hỏi.",
      },
    ],
    image: `/tarot/card-placeholders/${slug}.svg`,
    status: order <= 3 ? "published" : "coming_soon",
  };
};

const lessonOverrides: Record<string, Partial<TarotLesson>> = {
  "the-fool": {
    excerpt:
      "The Fool đại diện cho khoảnh khắc bắt đầu một hành trình mới, nơi tự do cần đi cùng sự tỉnh táo.",
    summary:
      "The Fool mang năng lượng của khởi đầu, tò mò và bước vào điều chưa biết. Lá bài không cổ vũ hành động thiếu suy nghĩ; nó đặt ra câu hỏi về cân bằng giữa lòng can đảm và khả năng chuẩn bị.",
    uprightKeywords: [
      "khởi đầu",
      "tự do",
      "niềm tin",
      "khám phá",
      "tự phát",
      "điều chưa biết",
    ],
    reversedKeywords: [
      "bốc đồng",
      "thiếu chuẩn bị",
      "do dự",
      "sợ bắt đầu",
      "liều lĩnh",
      "trốn tránh trách nhiệm",
    ],
    symbols: [
      {
        title: "Vách đá",
        description:
          "Ranh giới giữa vùng an toàn và trải nghiệm mới, nhắc người học nhận diện mức độ sẵn sàng.",
      },
      {
        title: "Chú chó",
        description:
          "Bản năng, sự bảo vệ hoặc lời cảnh báo trước khi bước vào điều chưa biết.",
      },
      {
        title: "Bông hồng trắng",
        description:
          "Sự trong sáng của động cơ ban đầu và khả năng tiếp cận trải nghiệm bằng tâm thế cởi mở.",
      },
      {
        title: "Túi hành lý",
        description:
          "Những trải nghiệm đã được mang theo nhưng chưa chắc đã được nhìn lại đầy đủ.",
      },
    ],
    meanings: {
      general:
        "The Fool nói về điểm khởi hành. Lá bài gợi ý một cánh cửa mới đang mở ra, nhưng cũng nhắc người hỏi tự kiểm tra mức độ chuẩn bị và động cơ của mình.",
      love:
        "Trong tình cảm, The Fool có thể nói đến một mối quan hệ mới, sự cởi mở hoặc mong muốn trải nghiệm tình yêu mà không bị giới hạn bởi quá khứ.",
      career:
        "Trong công việc, lá bài xuất hiện khi người hỏi cân nhắc một dự án, vai trò hoặc con đường nghề nghiệp mới. Cơ hội hấp dẫn nhưng vẫn cần đánh giá nguồn lực thực tế.",
      personalGrowth:
        "Trong phát triển bản thân, The Fool khuyến khích thử nghiệm và học hỏi, đồng thời chấp nhận rằng không phải mọi câu trả lời đều xuất hiện trước khi hành trình bắt đầu.",
      reversed:
        "The Fool ngược có thể cho thấy sự do dự quá mức hoặc hành động bốc đồng khi chưa đánh giá đầy đủ hậu quả. Năng lượng khởi đầu vẫn có mặt, nhưng cần được điều chỉnh.",
    },
    reflectionQuestions: [
      "Tôi đang muốn bắt đầu điều gì?",
      "Điều gì khiến tôi sợ bước vào một trải nghiệm mới?",
      "Tôi cần thêm lòng can đảm hay thêm sự chuẩn bị?",
    ],
    quiz: [
      {
        id: "the-fool-quiz-1",
        question: "The Fool thường đại diện cho điều nào?",
        options: ["Sự hoàn thành", "Một khởi đầu mới", "Sự kiểm soát tuyệt đối"],
        correctAnswer: 1,
        explanation:
          "The Fool mang năng lượng của sự khởi đầu, khám phá và bước vào điều chưa biết.",
      },
      {
        id: "the-fool-quiz-2",
        question: "The Fool không nên được hiểu theo hướng nào?",
        options: [
          "Tò mò trước trải nghiệm mới",
          "Cân bằng can đảm với chuẩn bị",
          "Cứ hành động mà không cần suy nghĩ",
        ],
        correctAnswer: 2,
        explanation:
          "The Fool không cổ vũ sự liều lĩnh; lá bài hỏi người học về mức độ sẵn sàng.",
      },
    ],
  },
  "the-magician": {
    excerpt:
      "The Magician nói về khả năng tập trung ý chí, công cụ và kỹ năng để biến tiềm năng thành hành động.",
    summary:
      "The Magician đại diện cho khoảnh khắc người học nhận ra mình đã có nhiều công cụ hơn tưởng tượng. Lá bài nhấn mạnh sự chủ động, khả năng kết nối ý tưởng với hành động và trách nhiệm khi sử dụng năng lực cá nhân.",
    uprightKeywords: ["ý chí", "kỹ năng", "tập trung", "khởi tạo", "công cụ"],
    reversedKeywords: ["phân tán", "thao túng", "thiếu rõ ràng", "lạm dụng năng lực"],
    symbols: [
      {
        title: "Bàn công cụ",
        description:
          "Các chất liệu sẵn có để tạo nên hành động: tư duy, cảm xúc, nguồn lực và khả năng giao tiếp.",
      },
      {
        title: "Một tay hướng lên, một tay hướng xuống",
        description:
          "Khả năng nối ý tưởng với thực tế, biến nhận thức thành việc có thể làm.",
      },
      {
        title: "Ký hiệu vô cực",
        description:
          "Tiềm năng chưa đóng lại, nhưng cần được định hướng bằng mục tiêu rõ ràng.",
      },
    ],
    meanings: {
      general:
        "The Magician hỏi người học: bạn đang có công cụ nào và định dùng chúng vào mục đích gì? Lá bài khuyến khích hành động có chủ đích thay vì chờ tín hiệu hoàn hảo.",
      love:
        "Trong tình cảm, lá bài nhắc đến giao tiếp rõ ràng, chủ động bày tỏ và tránh dùng sự hấp dẫn cá nhân để kiểm soát người khác.",
      career:
        "Trong công việc, The Magician cho thấy thời điểm thuận lợi để triển khai kỹ năng, trình bày ý tưởng hoặc bắt đầu một dự án có cấu trúc.",
      personalGrowth:
        "Trong phát triển bản thân, lá bài khuyến khích nhận diện năng lực đã có và luyện khả năng tập trung vào một ưu tiên cụ thể.",
      reversed:
        "Khi ngược, The Magician có thể nói về sự phân tán, thiếu trung thực với động cơ hoặc dùng kỹ năng theo hướng thao túng. Điều cần xem lại là mục đích sử dụng năng lực.",
    },
    reflectionQuestions: [
      "Tôi đang có những công cụ nào nhưng chưa sử dụng?",
      "Mục tiêu của tôi có đủ rõ để hành động không?",
      "Tôi đang thuyết phục hay đang thao túng?",
    ],
    quiz: [
      {
        id: "the-magician-quiz-1",
        question: "The Magician nhấn mạnh điều gì nhất?",
        options: ["Chủ động dùng công cụ sẵn có", "Từ bỏ mọi kế hoạch", "Chờ người khác quyết định"],
        correctAnswer: 0,
        explanation:
          "The Magician là lá bài của ý chí, kỹ năng và khả năng chuyển tiềm năng thành hành động.",
      },
      {
        id: "the-magician-quiz-2",
        question: "Mặt ngược của The Magician có thể gợi ý điều gì?",
        options: ["Sự tập trung lành mạnh", "Lạm dụng kỹ năng hoặc thao túng", "Hoàn tất một chu kỳ"],
        correctAnswer: 1,
        explanation:
          "Khi năng lực không đi cùng mục đích rõ ràng, The Magician có thể chuyển thành thao túng hoặc phân tán.",
      },
    ],
  },
  "the-high-priestess": {
    excerpt:
      "The High Priestess đại diện cho tri thức nội tâm, sự im lặng quan sát và những điều chưa cần vội nói ra.",
    summary:
      "The High Priestess mời người học chậm lại để lắng nghe tầng thông tin tinh tế hơn: trực giác, dấu hiệu lặp lại và cảm giác chưa thành lời. Lá bài không yêu cầu rút lui khỏi thực tế, mà đề nghị quan sát kỹ trước khi kết luận.",
    uprightKeywords: ["trực giác", "im lặng", "quan sát", "ẩn tri", "tiếp nhận"],
    reversedKeywords: ["ngắt kết nối", "bí mật", "né tránh", "quá thụ động"],
    symbols: [
      {
        title: "Tấm màn",
        description:
          "Ranh giới giữa điều đã biết và điều đang chờ được hiểu sâu hơn.",
      },
      {
        title: "Hai cột",
        description:
          "Sự cân bằng giữa đối cực: lý trí và trực giác, hành động và tiếp nhận.",
      },
      {
        title: "Cuốn sách",
        description:
          "Tri thức không chỉ nằm ở dữ kiện bên ngoài mà còn ở khả năng đọc bối cảnh.",
      },
    ],
    meanings: {
      general:
        "The High Priestess khuyên người học lắng nghe phần thông tin chưa rõ ràng. Có thể chưa đến lúc hành động ngay; điều quan trọng là quan sát mẫu hình và cảm giác bên trong.",
      love:
        "Trong tình cảm, lá bài có thể nói đến nhu cầu lắng nghe trực giác, giữ ranh giới và tránh ép một câu trả lời khi dữ kiện còn thiếu.",
      career:
        "Trong công việc, The High Priestess nhắc đến nghiên cứu, quan sát văn hóa ngầm hoặc đọc những tín hiệu chưa được nói thẳng.",
      personalGrowth:
        "Trong phát triển bản thân, lá bài khuyến khích xây dựng niềm tin vào khả năng cảm nhận, nhưng vẫn cần kiểm chứng bằng thực tế.",
      reversed:
        "Khi ngược, lá bài có thể cho thấy người hỏi đang phớt lờ trực giác, giữ bí mật quá lâu hoặc dùng im lặng để né tránh đối thoại cần thiết.",
    },
    reflectionQuestions: [
      "Tôi đang biết điều gì nhưng chưa dám thừa nhận?",
      "Dữ kiện nào cần được quan sát thêm?",
      "Tôi đang im lặng vì bình tĩnh hay vì né tránh?",
    ],
    quiz: [
      {
        id: "the-high-priestess-quiz-1",
        question: "The High Priestess thường gắn với năng lực nào?",
        options: ["Trực giác và quan sát", "Hành động bốc đồng", "Kiểm soát tuyệt đối"],
        correctAnswer: 0,
        explanation:
          "Lá bài này tập trung vào trực giác, tri thức nội tâm và khả năng đọc điều chưa được nói ra.",
      },
      {
        id: "the-high-priestess-quiz-2",
        question: "Khi xuất hiện ngược, The High Priestess có thể nhắc điều gì?",
        options: ["Hoàn tất hành trình", "Phớt lờ trực giác hoặc né tránh đối thoại", "Bắt đầu một dự án vật chất"],
        correctAnswer: 1,
        explanation:
          "Mặt ngược thường nói về sự ngắt kết nối với trực giác hoặc im lặng không còn lành mạnh.",
      },
    ],
  },
};

export const tarotLessons: TarotLesson[] = baseCards.map((seed, index) => {
  const lesson = placeholderLesson(seed, index + 1);
  return {
    ...lesson,
    ...lessonOverrides[lesson.slug],
    meanings: {
      ...lesson.meanings,
      ...lessonOverrides[lesson.slug]?.meanings,
    },
  };
});

export const publishedTarotLessons = tarotLessons.filter(
  (lesson) => lesson.status === "published"
);

export const featuredTarotLessons = [
  "the-fool",
  "the-magician",
  "the-high-priestess",
  "the-lovers",
  "death",
  "the-world",
]
  .map((slug) => tarotLessons.find((lesson) => lesson.slug === slug))
  .filter((lesson): lesson is TarotLesson => Boolean(lesson));

export const tarotLessonGroups = [
  {
    id: "major",
    label: "Major Arcana",
    description:
      "22 nguyên mẫu lớn mô tả các bước chuyển hóa, khủng hoảng và nhận thức quan trọng.",
    count: 22,
  },
  {
    id: "wands",
    label: "Bộ Gậy",
    description:
      "Nhóm bài về ý chí, cảm hứng, hành động và năng lượng khởi tạo.",
    count: 14,
  },
  {
    id: "cups",
    label: "Bộ Cốc",
    description:
      "Nhóm bài về cảm xúc, kết nối, trực giác và đời sống quan hệ.",
    count: 14,
  },
  {
    id: "swords",
    label: "Bộ Kiếm",
    description:
      "Nhóm bài về tư duy, xung đột, quyết định và ngôn ngữ nội tâm.",
    count: 14,
  },
  {
    id: "pentacles",
    label: "Bộ Tiền",
    description:
      "Nhóm bài về vật chất, công việc, cơ thể, thói quen và nguồn lực.",
    count: 14,
  },
] as const;

export const getTarotLessonBySlug = (slug: string) =>
  tarotLessons.find((lesson) => lesson.slug === slug);

export const getAdjacentTarotLessons = (order: number) => ({
  previous: tarotLessons.find((lesson) => lesson.order === order - 1),
  next: tarotLessons.find((lesson) => lesson.order === order + 1),
});
