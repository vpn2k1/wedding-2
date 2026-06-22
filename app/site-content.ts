export const locales = ["en", "vn"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const siteContent = {
  en: {
    languageName: "English",
    metadata: {
      title: "Wedding | Luxury Wedding & Event Planner",
      description:
        "Luxury editorial wedding and event planning for destination celebrations, private estates, and intimate cultural gatherings.",
    },
    nav: [
      { href: "#services", label: "Services" },
      { href: "#portfolio", label: "Portfolio" },
      { href: "#journal", label: "Journal" },
      { href: "#faq", label: "FAQ" },
      { href: "#contact", label: "Contact" },
    ],
    hero: {
      eyebrow: "Luxury Wedding & Event Planning",
      title: "Celebrations composed with restraint, romance, and editorial precision.",
      copy:
        "Wedding designs destination weddings, private dinners, and brand moments for clients who want atmosphere, discretion, and a deeply personal point of view.",
      primaryCta: "Begin an inquiry",
      secondaryCta: "View portfolio",
      statLabel: "events across 9 countries",
      statValue: "62",
      imageLabel:
        "Editorial wedding tablescape with candlelight, white florals, and tailored stationery",
    },
    intro: {
      label: "Our point of view",
      title: "Not a package. A house style built around your story.",
      copy:
        "We balance hospitality, visual direction, logistics, and cultural nuance so the event feels inevitable: elegant, easy to inhabit, and impossible to mistake for anyone else's.",
    },
    services: {
      label: "Services",
      title: "Planning for celebrations that need both beauty and command.",
      items: [
        {
          title: "Full-service wedding planning",
          copy:
            "Concept, budget architecture, vendor curation, guest experience, production calendars, and wedding-week orchestration.",
        },
        {
          title: "Destination event production",
          copy:
            "Venue scouting, travel rhythms, local creative teams, permits, hospitality touchpoints, and site-specific contingency planning.",
        },
        {
          title: "Editorial design direction",
          copy:
            "Mood, palette, tablescape, stationery, florals, wardrobe cues, lighting, and photography briefs aligned into one visual language.",
        },
      ],
    },
    portfolio: {
      label: "Selected portfolio",
      title: "Atmospheres with a sense of place.",
      items: [
        {
          place: "Capri cliffside welcome dinner",
          type: "Destination wedding",
          detail: "Linen, lemon trees, candlelit seafood courses, and a 38-person guest list.",
        },
        {
          place: "Hue garden ceremony",
          type: "Cultural celebration",
          detail: "Imperial textures, lotus whites, and a tea ceremony designed for three generations.",
        },
        {
          place: "Paris maison reception",
          type: "Private estate event",
          detail: "A salon-style dinner with couture florals and a midnight jazz room.",
        },
      ],
    },
    process: {
      label: "Process",
      title: "A calm route from first conversation to final glass.",
      steps: [
        "Discovery and event thesis",
        "Creative direction and budget model",
        "Vendor curation and production planning",
        "Guest journey, rehearsal, and event-day direction",
      ],
    },
    journal: {
      label: "Journal",
      title: "Notes on hosting, taste, and modern ceremony.",
      posts: [
        "How to make a destination wedding feel intimate",
        "The quiet luxury of a disciplined palette",
        "Building a guest weekend without over-programming it",
      ],
    },
    faq: {
      label: "FAQ",
      title: "Before we begin.",
      items: [
        {
          question: "Do you plan outside Vietnam?",
          answer:
            "Yes. We work with destination teams across Asia and Europe, and build each project around local production realities.",
        },
        {
          question: "Can you work with our existing venue or photographer?",
          answer:
            "Yes. We can lead the full creative and logistical plan while integrating trusted vendors you already love.",
        },
        {
          question: "How far ahead should we inquire?",
          answer:
            "For full-service weddings, 9 to 15 months is ideal. Smaller private events can move faster depending on location and scope.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Tell us what you are imagining.",
      copy:
        "This demo form is static. Connect it to a CRM or email provider before using it for real inquiries.",
      name: "Name",
      email: "Email",
      date: "Event date",
      message: "A few notes about the celebration",
      cta: "Email the studio",
    },
  },
  vn: {
    languageName: "Tiếng Việt",
    metadata: {
      title: "Wedding | Wedding & Event Planner Cao Cấp",
      description:
        "Dịch vụ thiết kế và lập kế hoạch cưới, sự kiện cao cấp theo phong cách editorial cho tiệc điểm đến, private estate và nghi lễ thân mật.",
    },
    nav: [
      { href: "#services", label: "Dịch vụ" },
      { href: "#portfolio", label: "Portfolio" },
      { href: "#journal", label: "Bài viết" },
      { href: "#faq", label: "FAQ" },
      { href: "#contact", label: "Liên hệ" },
    ],
    hero: {
      eyebrow: "Luxury Wedding & Event Planning",
      title:
        "Những buổi tiệc được biên tập bằng sự tinh tế, lãng mạn và chính xác.",
      copy:
        "Wedding thiết kế cưới điểm đến, private dinner và sự kiện thương hiệu cho những khách hàng cần không khí, sự kín đáo và một góc nhìn rất riêng.",
      primaryCta: "Gửi yêu cầu tư vấn",
      secondaryCta: "Xem portfolio",
      statLabel: "sự kiện tại 9 quốc gia",
      statValue: "62",
      imageLabel:
        "Bàn tiệc cưới editorial với ánh nến, hoa trắng và bộ thiệp được may đo",
    },
    intro: {
      label: "Góc nhìn",
      title:
        "Không phải một gói dịch vụ. Là phong cách được xây quanh câu chuyện của bạn.",
      copy:
        "Chúng tôi cân bằng hospitality, định hướng hình ảnh, vận hành và sắc thái văn hoá để sự kiện trở nên tự nhiên: thanh lịch, dễ tận hưởng và không thể nhầm với ai khác.",
    },
    services: {
      label: "Dịch vụ",
      title: "Kế hoạch cho những buổi tiệc cần cả thẩm mỹ lẫn năng lực điều phối.",
      items: [
        {
          title: "Lập kế hoạch cưới trọn gói",
          copy:
            "Concept, kiến trúc ngân sách, tuyển chọn vendor, trải nghiệm khách mời, timeline sản xuất và điều phối tuần lễ cưới.",
        },
        {
          title: "Sản xuất sự kiện điểm đến",
          copy:
            "Tìm địa điểm, nhịp di chuyển, đội ngũ địa phương, giấy phép, hospitality và phương án dự phòng theo từng không gian.",
        },
        {
          title: "Định hướng thiết kế editorial",
          copy:
            "Mood, bảng màu, bàn tiệc, stationery, hoa, gợi ý trang phục, ánh sáng và brief hình ảnh trong một ngôn ngữ thị giác thống nhất.",
        },
      ],
    },
    portfolio: {
      label: "Portfolio chọn lọc",
      title: "Không khí có ký ức về nơi chốn.",
      items: [
        {
          place: "Welcome dinner trên vách đá Capri",
          type: "Destination wedding",
          detail: "Linen, cây chanh, hải sản dưới ánh nến và danh sách 38 khách.",
        },
        {
          place: "Lễ vườn tại Huế",
          type: "Cultural celebration",
          detail:
            "Chất liệu cung đình, sắc sen trắng và lễ trà được thiết kế cho ba thế hệ.",
        },
        {
          place: "Tiệc tại maison Paris",
          type: "Private estate event",
          detail: "Một bữa tối kiểu salon với hoa couture và phòng jazz lúc nửa đêm.",
        },
      ],
    },
    process: {
      label: "Quy trình",
      title: "Một lộ trình bình tĩnh từ buổi trò chuyện đầu đến ly rượu cuối.",
      steps: [
        "Khám phá câu chuyện và luận điểm sự kiện",
        "Định hướng sáng tạo và mô hình ngân sách",
        "Tuyển chọn vendor và kế hoạch sản xuất",
        "Guest journey, rehearsal và điều phối ngày sự kiện",
      ],
    },
    journal: {
      label: "Journal",
      title: "Ghi chú về hosting, gu thẩm mỹ và nghi lễ hiện đại.",
      posts: [
        "Làm sao để wedding điểm đến vẫn thật thân mật",
        "Quiet luxury trong một bảng màu có kỷ luật",
        "Thiết kế cuối tuần cho khách mời mà không quá dày lịch",
      ],
    },
    faq: {
      label: "FAQ",
      title: "Trước khi bắt đầu.",
      items: [
        {
          question: "Wedding có nhận dự án ngoài Việt Nam không?",
          answer:
            "Có. Chúng tôi làm việc với đội ngũ tại châu Á và châu Âu, đồng thời thiết kế từng dự án theo thực tế sản xuất địa phương.",
        },
        {
          question: "Có thể làm việc cùng venue hoặc photographer có sẵn không?",
          answer:
            "Có. Chúng tôi có thể dẫn dắt sáng tạo và vận hành tổng thể, đồng thời tích hợp những vendor bạn đã tin tưởng.",
        },
        {
          question: "Nên liên hệ trước bao lâu?",
          answer:
            "Với cưới trọn gói, 9 đến 15 tháng là lý tưởng. Sự kiện riêng nhỏ hơn có thể triển khai nhanh hơn tuỳ địa điểm và phạm vi.",
        },
      ],
    },
    contact: {
      label: "Liên hệ",
      title: "Hãy kể chúng tôi nghe điều bạn đang hình dung.",
      copy:
        "Form demo này là tĩnh. Cần kết nối CRM hoặc email provider trước khi dùng cho inquiry thật.",
      name: "Tên",
      email: "Email",
      date: "Ngày sự kiện",
      message: "Một vài ghi chú về buổi tiệc",
      cta: "Email studio",
    },
  },
} as const;
