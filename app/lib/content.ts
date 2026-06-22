export const locales = ["en", "vi"] as const;

export type Locale = (typeof locales)[number];

export type PageKey =
  | "home"
  | "about"
  | "services"
  | "portfolio"
  | "press"
  | "blog"
  | "contact"
  | "faq"
  | "admin";

export type ImageAsset = {
  src: string;
  alt: string;
};

type LocalizedText = Record<Locale, string>;

export type Service = {
  slug: string;
  category: string;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  benefits: Record<Locale, string[]>;
  process: Record<Locale, string[]>;
  image: ImageAsset;
  seo: {
    title: LocalizedText;
    description: LocalizedText;
  };
};

export type PortfolioWork = {
  slug: string;
  type: "Wedding Works" | "Styling & Decoration" | "Destination Wedding";
  couple: string;
  location: string;
  title: LocalizedText;
  story: LocalizedText;
  concept: LocalizedText;
  vendorInfo: LocalizedText;
  hero: ImageAsset;
  gallery: ImageAsset[];
  seo: {
    title: LocalizedText;
    description: LocalizedText;
  };
};

export type BlogPost = {
  slug: string;
  category: string;
  date: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: Record<Locale, string[]>;
  image: ImageAsset;
  seo: {
    title: LocalizedText;
    description: LocalizedText;
  };
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localizedPath(locale: Locale, path = "") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized === "/" ? "" : normalized}`;
}

const images = {
  hero: "/mockdata/hero.jpg",
  table: "/mockdata/table.jpg",
  bride: "/mockdata/couple.jpg",
  garden: "/mockdata/tuscany.jpg",
  dinner: "/mockdata/venue.jpg",
  estate: "/mockdata/london.jpg",
  detail: "/mockdata/stationery.jpg",
  florals: "/mockdata/paris.jpg",
  ceremony: "/mockdata/hero.jpg",
  stationery: "/mockdata/stationery.jpg",
} as const;

export const copy = {
  en: {
    langName: "English",
    brand: "Wedding",
    studio: "Bespoke Wedding Planning",
    nav: [
      ["About", "/about"],
      ["Services", "/services"],
      ["Portfolio", "/portfolio"],
      ["Press", "/press"],
      ["Blog", "/blog"],
      ["Contact", "/contact"],
    ],
    cta: "Book a Consultation",
    viewWorks: "View Our Works",
    pages: {
      home: {
        title: "Wedding | Luxury Wedding & Event Planner",
        description:
          "Luxury editorial wedding and event planning for destination celebrations, intimate ceremonies, and private estate events.",
        eyebrow: "Curating unforgettable moments",
        headline: "Timeless elegance for the modern romantic.",
        intro:
          "We create bespoke wedding atmospheres that balance editorial sophistication with deep emotional resonance.",
        aboutTitle: "A wedding is not just an event; it is an intimate narrative of your legacy.",
        about:
          "Wedding balances hospitality, visual direction, logistics, and cultural nuance so the event feels inevitable: elegant, easy to inhabit, and impossible to mistake for anyone else's.",
        servicesTitle: "Tailored services for quietly remarkable celebrations.",
        portfolioTitle: "Selected works with a sense of place.",
        praiseTitle: "Words carried home by our clients.",
        blogTitle: "The journal: notes on hosting, taste, and ceremony.",
        finalCta: "Ready to begin your journey?",
      },
      about: {
        title: "About Wedding",
        description:
          "The story, values, team, and milestones behind Wedding's luxury wedding planning practice.",
        headline: "We plan events that feel intimate even when the world is watching.",
        story:
          "Founded between Saigon and Paris, Wedding was built for couples who care as much about feeling as they do about finish. Our work is quiet, polished, culturally fluent, and deeply human.",
        mission:
          "Our mission is to make complex celebrations feel effortless for hosts, guests, families, and creative partners.",
        values: ["Discretion", "Emotional clarity", "Editorial restraint", "Operational calm"],
        style: "We work like editors: removing noise until every detail earns its place.",
        office: "Studios in Ho Chi Minh City and Paris. Events across Vietnam, Southeast Asia, and Europe.",
      },
      services: {
        title: "Services",
        description:
          "Full-service wedding planning, destination wedding production, and editorial styling for refined celebrations.",
        headline: "Planning services shaped around the scale and soul of the event.",
      },
      portfolio: {
        title: "Portfolio | Our Works",
        description:
          "Explore Wedding wedding works, styling and decoration projects, and destination celebrations.",
        headline: "Our Works",
        filters: ["All", "Wedding Works", "Styling & Decoration", "Destination Wedding"],
      },
      press: {
        title: "Press & Praise",
        description: "Media mentions, client testimonials, and praise for Wedding.",
        headline: "Press & Praise",
      },
      blog: {
        title: "Blog",
        description: "Wedding planning guides, design notes, and hosting essays by Wedding.",
        headline: "Journal",
        search: "Search articles",
      },
      contact: {
        title: "Contact Wedding",
        description: "Send an inquiry for wedding planning, destination events, or editorial styling.",
        headline: "Tell us what you are imagining.",
      },
      faq: {
        title: "FAQ",
        description: "Frequently asked questions about Wedding's planning process, timelines, and fees.",
        headline: "Before We Begin",
      },
      admin: {
        title: "CMS Admin",
        description: "A lightweight CMS-ready admin scaffold for portfolio, blog, service, press, and testimonial content.",
        headline: "CMS Admin Scaffold",
      },
    },
    contact: {
      company: "Wedding Studio",
      phone: "+84 28 7300 2026",
      email: "hello@elegance-events.example",
      address: "District 1, Ho Chi Minh City | By appointment",
      social: "Instagram / Pinterest / LinkedIn",
      map: "Serving Vietnam, Asia-Pacific, and Europe",
      form: {
        name: "Name",
        email: "Email",
        phone: "Phone",
        weddingDate: "Wedding Date",
        location: "Location",
        guestCount: "Guest Count",
        budgetRange: "Budget Range",
        serviceInterested: "Service Interested",
        message: "Message",
        submit: "Send Inquiry",
        success: "Thank you. Your inquiry has been received.",
        error: "Please complete the required fields.",
      },
    },
  },
  vi: {
    langName: "Tiếng Việt",
    brand: "Wedding",
    studio: "Wedding & Event Planner Cao Cấp",
    nav: [
      ["Giới thiệu", "/about"],
      ["Dịch vụ", "/services"],
      ["Portfolio", "/portfolio"],
      ["Báo chí", "/press"],
      ["Blog", "/blog"],
      ["Liên hệ", "/contact"],
    ],
    cta: "Đặt Lịch Tư Vấn",
    viewWorks: "Xem Dự Án",
    pages: {
      home: {
        title: "Wedding | Wedding & Event Planner Cao Cấp",
        description:
          "Dịch vụ lập kế hoạch cưới và sự kiện cao cấp theo phong cách editorial cho tiệc điểm đến, nghi lễ thân mật và private estate.",
        eyebrow: "Kiến tạo những khoảnh khắc không thể quên",
        headline:
          "Vẻ thanh lịch vượt thời gian cho những người yêu hiện đại.",
        intro:
          "Chúng tôi kiến tạo những bầu không khí cưới riêng tư, nơi thẩm mỹ editorial gặp chiều sâu cảm xúc.",
        aboutTitle: "Một đám cưới không chỉ là sự kiện, mà là di sản cảm xúc của bạn.",
        about:
          "Wedding cân bằng hospitality, định hướng hình ảnh, vận hành và sắc thái văn hoá để sự kiện trở nên tự nhiên: thanh lịch, dễ tận hưởng và không thể nhầm với ai khác.",
        servicesTitle: "Dịch vụ được cá nhân hóa cho những buổi tiệc đáng nhớ.",
        portfolioTitle: "Dự án chọn lọc có ký ức về nơi chốn.",
        praiseTitle: "Những lời khen được khách hàng giữ lại.",
        blogTitle: "Tạp chí: ghi chú về hosting, gu thẩm mỹ và nghi lễ.",
        finalCta: "Sẵn sàng bắt đầu hành trình của bạn?",
      },
      about: {
        title: "Giới thiệu Wedding",
        description:
          "Câu chuyện thương hiệu, giá trị, đội ngũ và cột mốc của Wedding.",
        headline: "Chúng tôi tạo nên những sự kiện vẫn thật thân mật dù cả thế giới đang nhìn vào.",
        story:
          "Ra đời giữa Sài Gòn và Paris, Wedding dành cho những cặp đôi quan tâm đến cảm xúc nhiều như sự hoàn thiện. Công việc của chúng tôi kín đáo, chỉn chu, am hiểu văn hoá và giàu tính con người.",
        mission:
          "Sứ mệnh của chúng tôi là làm cho những buổi tiệc phức tạp trở nên nhẹ nhàng với chủ tiệc, khách mời, gia đình và các đối tác sáng tạo.",
        values: ["Kín đáo", "Rõ cảm xúc", "Tối giản editorial", "Vận hành bình tĩnh"],
        style: "Chúng tôi làm việc như biên tập viên: loại bỏ nhiễu để từng chi tiết đều có lý do tồn tại.",
        office: "Studio tại TP. Hồ Chí Minh và Paris. Phục vụ Việt Nam, Đông Nam Á và châu Âu.",
      },
      services: {
        title: "Dịch vụ",
        description:
          "Lập kế hoạch cưới trọn gói, sản xuất destination wedding và styling editorial cho sự kiện cao cấp.",
        headline: "Dịch vụ được thiết kế theo quy mô và linh hồn của từng buổi tiệc.",
      },
      portfolio: {
        title: "Portfolio | Our Works",
        description:
          "Khám phá wedding works, styling & decoration và destination wedding của Wedding.",
        headline: "Our Works",
        filters: ["Tất cả", "Wedding Works", "Styling & Decoration", "Destination Wedding"],
      },
      press: {
        title: "Press & Praise",
        description: "Bài báo, media mention và testimonial dành cho Wedding.",
        headline: "Press & Praise",
      },
      blog: {
        title: "Blog",
        description: "Hướng dẫn planning, ghi chú thiết kế và bài viết hosting từ Wedding.",
        headline: "Journal",
        search: "Tìm bài viết",
      },
      contact: {
        title: "Liên hệ Wedding",
        description: "Gửi yêu cầu tư vấn cho wedding planning, destination event hoặc editorial styling.",
        headline: "Hãy kể chúng tôi nghe điều bạn đang hình dung.",
      },
      faq: {
        title: "FAQ",
        description: "Câu hỏi thường gặp về quy trình, timeline và phí dịch vụ Wedding.",
        headline: "Trước Khi Bắt Đầu",
      },
      admin: {
        title: "CMS Admin",
        description: "Khung admin sẵn sàng kết nối CMS cho portfolio, blog, service, press và testimonial.",
        headline: "Khung CMS Admin",
      },
    },
    contact: {
      company: "Wedding Studio",
      phone: "+84 28 7300 2026",
      email: "hello@elegance-events.example",
      address: "Quận 1, TP. Hồ Chí Minh | Theo lịch hẹn",
      social: "Instagram / Pinterest / LinkedIn",
      map: "Phục vụ Việt Nam, châu Á - Thái Bình Dương và châu Âu",
      form: {
        name: "Họ tên",
        email: "Email",
        phone: "Số điện thoại",
        weddingDate: "Ngày cưới",
        location: "Địa điểm",
        guestCount: "Số khách",
        budgetRange: "Ngân sách dự kiến",
        serviceInterested: "Dịch vụ quan tâm",
        message: "Lời nhắn",
        submit: "Gửi Yêu Cầu",
        success: "Cảm ơn bạn. Yêu cầu tư vấn đã được ghi nhận.",
        error: "Vui lòng hoàn thiện các trường bắt buộc.",
      },
    },
  },
} as const;

export const services: Service[] = [
  {
    slug: "wedding-planning",
    category: "Wedding Works",
    title: {
      en: "Wedding Planning",
      vi: "Lập Kế Hoạch Cưới",
    },
    summary: {
      en: "Full-service planning from event thesis to wedding-week orchestration.",
      vi: "Planning trọn gói từ luận điểm sự kiện đến điều phối tuần lễ cưới.",
    },
    description: {
      en: "For couples who want a complete planning partner across creative direction, budget, vendors, guest experience, timelines, and production management.",
      vi: "Dành cho cặp đôi cần một đối tác toàn diện về định hướng sáng tạo, ngân sách, vendor, trải nghiệm khách mời, timeline và sản xuất.",
    },
    benefits: {
      en: ["One creative and operational lead", "Vendor curation with budget discipline", "A calmer wedding week for family and guests"],
      vi: ["Một đầu mối sáng tạo và vận hành", "Tuyển chọn vendor có kỷ luật ngân sách", "Tuần lễ cưới nhẹ nhàng hơn cho gia đình và khách mời"],
    },
    process: {
      en: ["Discovery", "Creative direction", "Vendor and budget model", "Production and event-day direction"],
      vi: ["Khám phá câu chuyện", "Định hướng sáng tạo", "Vendor và mô hình ngân sách", "Sản xuất và điều phối ngày cưới"],
    },
    image: {
      src: images.ceremony,
      alt: "Elegant outdoor wedding ceremony with white florals",
    },
    seo: {
      title: { en: "Wedding Planning Service", vi: "Dịch Vụ Lập Kế Hoạch Cưới" },
      description: {
        en: "Full-service luxury wedding planning by Wedding.",
        vi: "Dịch vụ lập kế hoạch cưới cao cấp trọn gói bởi Wedding.",
      },
    },
  },
  {
    slug: "destination-wedding",
    category: "Destination Wedding",
    title: {
      en: "Destination Wedding",
      vi: "Destination Wedding",
    },
    summary: {
      en: "Venue scouting, travel rhythms, local teams, hospitality, and contingency planning.",
      vi: "Tìm địa điểm, nhịp di chuyển, đội ngũ địa phương, hospitality và phương án dự phòng.",
    },
    description: {
      en: "We shape multi-day celebrations around the destination itself, bringing together site-specific logistics and a guest journey that feels generous but never over-programmed.",
      vi: "Chúng tôi thiết kế tiệc nhiều ngày xoay quanh chính điểm đến, kết hợp logistics địa phương với hành trình khách mời tinh tế nhưng không quá dày lịch.",
    },
    benefits: {
      en: ["Local production support", "Guest travel and hospitality planning", "Weather and permit contingencies"],
      vi: ["Hỗ trợ sản xuất địa phương", "Kế hoạch di chuyển và hospitality", "Phương án thời tiết và giấy phép"],
    },
    process: {
      en: ["Destination brief", "Venue and vendor scouting", "Guest journey design", "On-site production"],
      vi: ["Brief điểm đến", "Tìm venue và vendor", "Thiết kế guest journey", "Sản xuất tại chỗ"],
    },
    image: {
      src: images.estate,
      alt: "Destination wedding reception in an elegant estate courtyard",
    },
    seo: {
      title: { en: "Destination Wedding Planning", vi: "Dịch Vụ Destination Wedding" },
      description: {
        en: "Destination wedding planning across Vietnam, Asia-Pacific, and Europe.",
        vi: "Lập kế hoạch destination wedding tại Việt Nam, châu Á - Thái Bình Dương và châu Âu.",
      },
    },
  },
  {
    slug: "styling-decoration",
    category: "Styling & Decoration",
    title: {
      en: "Styling & Decoration",
      vi: "Styling & Decoration",
    },
    summary: {
      en: "Editorial mood, palette, florals, tablescape, stationery, lighting, and photography briefs.",
      vi: "Mood editorial, bảng màu, hoa, bàn tiệc, stationery, ánh sáng và brief hình ảnh.",
    },
    description: {
      en: "For clients with a planning structure in place who need a distinctive visual language across ceremony, dinner, stationery, florals, lighting, and photography direction.",
      vi: "Dành cho khách hàng đã có cấu trúc planning nhưng cần một ngôn ngữ thị giác riêng cho ceremony, dinner, stationery, hoa, ánh sáng và hình ảnh.",
    },
    benefits: {
      en: ["Cohesive visual direction", "Vendor-ready styling documentation", "Polished guest-facing details"],
      vi: ["Định hướng thị giác thống nhất", "Tài liệu styling sẵn sàng cho vendor", "Chi tiết tiếp xúc khách mời được chỉn chu"],
    },
    process: {
      en: ["Mood study", "Palette and materials", "Design deck", "Installation supervision"],
      vi: ["Nghiên cứu mood", "Bảng màu và chất liệu", "Design deck", "Giám sát lắp đặt"],
    },
    image: {
      src: images.florals,
      alt: "Luxury wedding floral styling in white and champagne tones",
    },
    seo: {
      title: { en: "Wedding Styling and Decoration", vi: "Dịch Vụ Styling & Decoration" },
      description: {
        en: "Editorial wedding styling and decoration for refined celebrations.",
        vi: "Styling và decoration theo phong cách editorial cho tiệc cưới cao cấp.",
      },
    },
  },
];

export const portfolioWorks: PortfolioWork[] = [
  {
    slug: "capri-cliffside-welcome",
    type: "Destination Wedding",
    couple: "Linh & Adrien",
    location: "Capri, Italy",
    title: { en: "Capri Cliffside Welcome Dinner", vi: "Welcome Dinner Trên Vách Đá Capri" },
    story: {
      en: "A 38-person gathering built around golden hour, lemon trees, candlelit seafood courses, and a slow walk down to the water.",
      vi: "Một buổi tiệc 38 khách xoay quanh golden hour, cây chanh, hải sản dưới ánh nến và lối đi chậm xuống bờ nước.",
    },
    concept: {
      en: "Sun-warmed ivory, citrus, handwritten menus, and a relaxed European table.",
      vi: "Ivory ấm nắng, citrus, menu viết tay và bàn tiệc châu Âu thư thái.",
    },
    vendorInfo: {
      en: "Photography: Studio Lumiere. Florals: Fiori Alta. Catering: Mare Table.",
      vi: "Photography: Studio Lumiere. Florals: Fiori Alta. Catering: Mare Table.",
    },
    hero: { src: images.dinner, alt: "Candlelit destination wedding dinner by the sea" },
    gallery: [
      { src: images.dinner, alt: "Sea-view wedding dinner table" },
      { src: images.stationery, alt: "Handwritten wedding menu and stationery" },
      { src: images.table, alt: "Champagne wedding table setting" },
    ],
    seo: {
      title: { en: "Capri Cliffside Welcome Dinner", vi: "Welcome Dinner Capri" },
      description: {
        en: "A destination wedding welcome dinner designed by Wedding in Capri.",
        vi: "Welcome dinner destination wedding tại Capri bởi Wedding.",
      },
    },
  },
  {
    slug: "hue-garden-ceremony",
    type: "Wedding Works",
    couple: "Mai & Quang",
    location: "Hue, Vietnam",
    title: { en: "Hue Garden Ceremony", vi: "Lễ Vườn Tại Huế" },
    story: {
      en: "A cultural celebration designed for three generations, pairing a tea ceremony with an intimate garden dinner.",
      vi: "Một nghi lễ văn hoá cho ba thế hệ, kết hợp lễ trà với bữa tối thân mật trong vườn.",
    },
    concept: {
      en: "Imperial textures, lotus whites, lacquer red accents, and archival family photographs.",
      vi: "Chất liệu cung đình, sắc sen trắng, điểm đỏ sơn mài và ảnh gia đình lưu trữ.",
    },
    vendorInfo: {
      en: "Photography: An Nam Studio. Florals: Sen Atelier. Venue: Private garden.",
      vi: "Photography: An Nam Studio. Florals: Sen Atelier. Venue: Private garden.",
    },
    hero: { src: images.garden, alt: "Garden wedding ceremony with white flowers" },
    gallery: [
      { src: images.garden, alt: "White garden wedding ceremony" },
      { src: images.bride, alt: "Bride in an elegant gown" },
      { src: images.florals, alt: "Lotus inspired wedding florals" },
    ],
    seo: {
      title: { en: "Hue Garden Ceremony", vi: "Lễ Vườn Huế" },
      description: {
        en: "A refined cultural wedding celebration in Hue, Vietnam.",
        vi: "Một tiệc cưới văn hoá tinh tế tại Huế, Việt Nam.",
      },
    },
  },
  {
    slug: "paris-maison-reception",
    type: "Styling & Decoration",
    couple: "Camille & Minh",
    location: "Paris, France",
    title: { en: "Paris Maison Reception", vi: "Tiệc Tại Maison Paris" },
    story: {
      en: "A salon-style private estate reception with couture florals, mirrored candlelight, and a midnight jazz room.",
      vi: "Một reception private estate kiểu salon với hoa couture, ánh nến phản chiếu và phòng jazz lúc nửa đêm.",
    },
    concept: {
      en: "Black tie ease, sculptural florals, warm stone, and editorial portrait corners.",
      vi: "Black tie nhẹ nhàng, hoa điêu khắc, đá ấm và các góc chân dung editorial.",
    },
    vendorInfo: {
      en: "Photography: Maison Argent. Florals: Atelier Rive. Music: Minuit Jazz.",
      vi: "Photography: Maison Argent. Florals: Atelier Rive. Music: Minuit Jazz.",
    },
    hero: { src: images.estate, alt: "Elegant Paris estate wedding reception" },
    gallery: [
      { src: images.estate, alt: "Paris private estate reception" },
      { src: images.detail, alt: "Luxury wedding detail styling" },
      { src: images.table, alt: "Editorial reception table with candles" },
    ],
    seo: {
      title: { en: "Paris Maison Reception", vi: "Tiệc Maison Paris" },
      description: {
        en: "A Paris private estate wedding reception styled by Wedding.",
        vi: "Reception private estate tại Paris được styling bởi Wedding.",
      },
    },
  },
];

export const testimonials = [
  {
    quote: {
      en: "Wedding gave our families something rare: a wedding that felt deeply personal and completely calm.",
      vi: "Wedding mang đến cho gia đình chúng tôi một điều hiếm có: một đám cưới rất riêng và hoàn toàn bình tĩnh.",
    },
    name: "Mai & Quang",
    image: { src: images.bride, alt: "Bride portrait from Wedding celebration" },
  },
  {
    quote: {
      en: "Every decision felt edited, intentional, and quietly luxurious.",
      vi: "Mỗi quyết định đều được biên tập kỹ, có chủ ý và sang trọng một cách kín đáo.",
    },
    name: "Camille & Minh",
    image: { src: images.detail, alt: "Editorial wedding detail photograph" },
  },
];

export const pressMentions = [
  {
    outlet: "Vogue Weddings",
    title: {
      en: "A modern Vietnamese garden ceremony with old-world restraint",
      vi: "Một lễ vườn Việt Nam hiện đại với tinh thần old-world",
    },
    year: "2026",
  },
  {
    outlet: "The Lane",
    title: {
      en: "Destination wedding details that feel intimate, not theatrical",
      vi: "Chi tiết destination wedding thân mật thay vì phô diễn",
    },
    year: "2025",
  },
  {
    outlet: "Harper's Bazaar Bride",
    title: {
      en: "Wedding on the art of quiet luxury wedding planning",
      vi: "Wedding và nghệ thuật planning cưới quiet luxury",
    },
    year: "2025",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "destination-wedding-intimate",
    category: "Planning",
    date: "2026-05-14",
    title: {
      en: "How to make a destination wedding feel intimate",
      vi: "Làm sao để destination wedding vẫn thật thân mật",
    },
    excerpt: {
      en: "The guest journey, venue rhythm, and hosting details that keep a faraway celebration emotionally close.",
      vi: "Guest journey, nhịp venue và chi tiết hosting giúp một buổi tiệc phương xa vẫn gần gũi về cảm xúc.",
    },
    body: {
      en: [
        "Intimacy begins before the first flight. Guests should understand why the place matters and how the weekend will hold them.",
        "We prefer fewer scheduled moments with stronger hospitality around them: arrival notes, thoughtful transfers, generous pauses, and dinners that do not feel rushed.",
      ],
      vi: [
        "Sự thân mật bắt đầu trước chuyến bay đầu tiên. Khách mời cần hiểu vì sao nơi chốn có ý nghĩa và cuối tuần đó sẽ ôm lấy họ như thế nào.",
        "Chúng tôi ưu tiên ít hoạt động hơn nhưng hospitality mạnh hơn: thư chào, di chuyển chu đáo, khoảng nghỉ rộng và những bữa tối không bị vội.",
      ],
    },
    image: { src: images.dinner, alt: "Destination wedding dinner table at sunset" },
    seo: {
      title: { en: "How to Make a Destination Wedding Feel Intimate", vi: "Destination Wedding Thân Mật" },
      description: {
        en: "Planning notes for a more intimate destination wedding.",
        vi: "Ghi chú planning để destination wedding thân mật hơn.",
      },
    },
  },
  {
    slug: "disciplined-palette",
    category: "Design",
    date: "2026-04-08",
    title: {
      en: "The quiet luxury of a disciplined palette",
      vi: "Quiet luxury trong một bảng màu có kỷ luật",
    },
    excerpt: {
      en: "Why restraint often makes the most memorable wedding environments.",
      vi: "Vì sao sự tiết chế thường tạo nên không gian cưới đáng nhớ nhất.",
    },
    body: {
      en: [
        "A disciplined palette is not a lack of imagination. It is a way to make texture, candlelight, flowers, and people more visible.",
        "Ivory, champagne, black, and warm stone can carry an entire evening when proportion and material are handled with care.",
      ],
      vi: [
        "Một bảng màu có kỷ luật không phải thiếu tưởng tượng. Đó là cách làm cho chất liệu, ánh nến, hoa và con người hiện rõ hơn.",
        "Ivory, champagne, đen và đá ấm có thể nâng cả buổi tối nếu tỷ lệ và chất liệu được xử lý đủ tinh.",
      ],
    },
    image: { src: images.table, alt: "Ivory and champagne wedding table palette" },
    seo: {
      title: { en: "Quiet Luxury Wedding Palette", vi: "Bảng Màu Cưới Quiet Luxury" },
      description: {
        en: "A wedding design essay on disciplined palettes and quiet luxury.",
        vi: "Bài viết thiết kế cưới về bảng màu có kỷ luật và quiet luxury.",
      },
    },
  },
  {
    slug: "guest-weekend",
    category: "Hosting",
    date: "2026-03-22",
    title: {
      en: "Building a guest weekend without over-programming it",
      vi: "Thiết kế weekend cho khách mời mà không quá dày lịch",
    },
    excerpt: {
      en: "A refined weekend leaves room for discovery, rest, and unplanned conversation.",
      vi: "Một cuối tuần tinh tế luôn chừa chỗ cho khám phá, nghỉ ngơi và những cuộc trò chuyện không lên lịch.",
    },
    body: {
      en: [
        "The temptation is to fill every hour. The better move is to decide which moments deserve ceremony and which moments deserve air.",
        "A welcome dinner, one shared local ritual, and a generous wedding day often carry more emotion than a packed itinerary.",
      ],
      vi: [
        "Cám dỗ thường là lấp đầy từng giờ. Lựa chọn tốt hơn là quyết định khoảnh khắc nào cần nghi lễ và khoảnh khắc nào cần khoảng thở.",
        "Một welcome dinner, một trải nghiệm địa phương chung và một ngày cưới rộng rãi thường chứa nhiều cảm xúc hơn một lịch trình chật kín.",
      ],
    },
    image: { src: images.garden, alt: "Guests gathering at an elegant garden wedding" },
    seo: {
      title: { en: "Guest Weekend Planning", vi: "Lên Kế Hoạch Guest Weekend" },
      description: {
        en: "How to design a refined wedding guest weekend.",
        vi: "Cách thiết kế weekend cho khách mời cưới thật tinh tế.",
      },
    },
  },
];

export const faqs = [
  {
    q: {
      en: "Do you plan outside Vietnam?",
      vi: "Wedding có nhận dự án ngoài Việt Nam không?",
    },
    a: {
      en: "Yes. We work with destination teams across Asia-Pacific and Europe, and shape each project around local production realities.",
      vi: "Có. Chúng tôi làm việc với đội ngũ tại châu Á - Thái Bình Dương và châu Âu, đồng thời thiết kế từng dự án theo thực tế sản xuất địa phương.",
    },
  },
  {
    q: {
      en: "How far ahead should we inquire?",
      vi: "Nên liên hệ trước bao lâu?",
    },
    a: {
      en: "For full-service weddings, 9 to 15 months is ideal. Private events and styling scopes can move faster depending on location.",
      vi: "Với cưới trọn gói, 9 đến 15 tháng là lý tưởng. Sự kiện riêng và styling có thể triển khai nhanh hơn tuỳ địa điểm.",
    },
  },
  {
    q: {
      en: "Can you work with our existing venue or photographer?",
      vi: "Có thể làm việc cùng venue hoặc photographer có sẵn không?",
    },
    a: {
      en: "Yes. We can lead the full creative and logistical plan while integrating trusted vendors you already love.",
      vi: "Có. Chúng tôi có thể dẫn dắt sáng tạo và vận hành tổng thể, đồng thời tích hợp những vendor bạn đã tin tưởng.",
    },
  },
  {
    q: {
      en: "Do you offer partial planning?",
      vi: "Wedding có nhận planning một phần không?",
    },
    a: {
      en: "Occasionally. We usually recommend a clear styling, production, or consultation scope so responsibilities stay precise.",
      vi: "Thỉnh thoảng. Chúng tôi thường đề xuất phạm vi styling, production hoặc consultation rõ ràng để trách nhiệm luôn chính xác.",
    },
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getWork(slug: string) {
  return portfolioWorks.find((work) => work.slug === slug);
}

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function pageMetadata(locale: Locale, key: PageKey) {
  const page = copy[locale].pages[key];
  return {
    title: page.title,
    description: page.description,
  };
}

export const heroImage: ImageAsset = {
  src: images.hero,
  alt: "Luxury wedding couple walking through an editorial celebration",
};
