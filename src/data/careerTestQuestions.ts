3// RIASEC Model + Big Five + Work Style Assessment

export interface Question {
  id: number;
  question: string;
  type: "likert" | "choice" | "scenario" | "strength";
  category: string;
  dimension: string; // RIASEC or Big5 or WorkStyle
  options: {
    value: number | string;
    label: string;
    emoji?: string;
    description?: string;
    score?: Record<string, number>; // For complex scoring
  }[];
}

export const careerTestQuestions: Question[] = [
  // RIASEC - Realistic (R)
  {
    id: 1,
    question: "Та практик, техникийн ажил, гараараа юм хийх дуртай юу?",
    type: "likert",
    category: "interests",
    dimension: "realistic",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // RIASEC - Investigative (I)
  {
    id: 2,
    question: "Судалгаа хийх, шинжлэх ухааны асуудал шийдвэрлэх танд хэр таалагддаг вэ?",
    type: "likert",
    category: "interests",
    dimension: "investigative",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // RIASEC - Artistic (A)
  {
    id: 3,
    question: "Бүтээлч ажил хийх, уран сайхны зүйл бүтээх танд таалагддаг уу?",
    type: "likert",
    category: "interests",
    dimension: "artistic",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // RIASEC - Social (S)
  {
    id: 4,
    question: "Хүмүүст тусламж үзүүлэх, заах, зөвлөх танд хэр таалагддаг вэ?",
    type: "likert",
    category: "interests",
    dimension: "social",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // RIASEC - Enterprising (E)
  {
    id: 5,
    question: "Удирдах, манлайлах, бизнес эрхлэх танд таалагддаг уу?",
    type: "likert",
    category: "interests",
    dimension: "enterprising",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // RIASEC - Conventional (C)
  {
    id: 6,
    question: "Баримт бичиг боловсруулах, эмх цэгцтэй ажиллах танд таалагддаг уу?",
    type: "likert",
    category: "interests",
    dimension: "conventional",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // Work Style - Environment
  {
    id: 7,
    question: "Ямар ажлын орчин танд илүү тохиромжтой вэ?",
    type: "choice",
    category: "workstyle",
    dimension: "environment",
    options: [
      {
        value: "office",
        label: "Оффис, компьютер",
        emoji: "💼",
        description: "Төлөвлөгөөтэй, тогтвортой орчин",
      },
      {
        value: "outdoor",
        label: "Гадна, хөдөлгөөнтэй",
        emoji: "🌳",
        description: "Эрч хүчтэй, идэвхтэй орчин",
      },
    ],
  },

  // Work Style - Team vs Solo
  {
    id: 8,
    question: "Та хэрхэн ажиллах дуртай вэ?",
    type: "choice",
    category: "workstyle",
    dimension: "collaboration",
    options: [
      {
        value: "team",
        label: "Багаар",
        emoji: "👥",
        description: "Хамтран ажиллах, харилцах",
      },
      {
        value: "solo",
        label: "Ганцаараа",
        emoji: "🎯",
        description: "Бие даан ажиллах",
      },
    ],
  },

  // Big Five - Openness
  {
    id: 9,
    question: "Шинэ зүйл туршиж үзэх, судалж мэдэх танд хэр таалагддаг вэ?",
    type: "likert",
    category: "personality",
    dimension: "openness",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // Big Five - Conscientiousness
  {
    id: 10,
    question: "Та төлөвлөгөөтэй, зохион байгуулалттай ажиллах дуртай юу?",
    type: "likert",
    category: "personality",
    dimension: "conscientiousness",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // Big Five - Extraversion
  {
    id: 11,
    question: "Олон хүнтэй харилцах, идэвхтэй байх танд хэр таалагддаг вэ?",
    type: "likert",
    category: "personality",
    dimension: "extraversion",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // Scenario - Problem Solving
  {
    id: 12,
    question: "Танд хүндрэл тулгарвал та ямар зам сонгох вэ?",
    type: "scenario",
    category: "approach",
    dimension: "problem_solving",
    options: [
      {
        value: "analytical",
        label: "Дүн шинжилгээ хийх",
        emoji: "🔍",
        description: "Мэдээлэл цуглуулж, логик дүгнэлт гаргах",
      },
      {
        value: "creative",
        label: "Шинэ арга олох",
        emoji: "💡",
        description: "Бүтээлчээр бодож, туршилт хийх",
      },
      {
        value: "collaborative",
        label: "Хамт шийдэх",
        emoji: "🤝",
        description: "Бусадтай зөвлөлдөж хамтран шийдэх",
      },
    ],
  },

  // Strength - Core Skills
  {
    id: 13,
    question: "Танд хамгийн амархан өгөгддөг зүйл юу вэ?",
    type: "strength",
    category: "skills",
    dimension: "core_strength",
    options: [
      { value: "math", label: "Математик, тооцоо", emoji: "🔢" },
      { value: "language", label: "Хэл, зохиол, харилцаа", emoji: "✍️" },
      { value: "art", label: "Зураг, дизайн, урлаг", emoji: "🎨" },
      { value: "science", label: "Шинжлэх ухаан, судалгаа", emoji: "🔬" },
      { value: "sports", label: "Спорт, биеийн тамир", emoji: "⚽" },
      { value: "tech", label: "Технологи, компьютер", emoji: "💻" },
    ],
  },

  // Work Values
  {
    id: 14,
    question: "Ажилдаа танд хамгийн чухал зүйл юу вэ?",
    type: "scenario",
    category: "values",
    dimension: "work_values",
    options: [
      {
        value: "income",
        label: "Өндөр орлого",
        emoji: "💰",
        description: "Сайн цалин, санхүүгийн тогтвортой байдал",
      },
      {
        value: "impact",
        label: "Нийгэмд үр нөлөө",
        emoji: "🌍",
        description: "Хүмүүст тусалж, өөрчлөлт авчрах",
      },
      {
        value: "growth",
        label: "Хувийн хөгжил",
        emoji: "📈",
        description: "Суралцаж, ур чадвараа дээшлүүлэх",
      },
      {
        value: "balance",
        label: "Амьдралын тэнцвэр",
        emoji: "⚖️",
        description: "Уян хатан цаг, ажил амьдрал тэнцвэртэй",
      },
    ],
  },

  // Learning Style
  {
    id: 15,
    question: "Та хэрхэн сурах дуртай вэ?",
    type: "choice",
    category: "learning",
    dimension: "learning_style",
    options: [
      {
        value: "visual",
        label: "Харж, үзэж сурах",
        emoji: "👁️",
        description: "Зураг, видео, диаграм",
      },
      {
        value: "hands_on",
        label: "Хийж сурах",
        emoji: "🛠️",
        description: "Туршилт, практик дадлага",
      },
    ],
  },

  // Technology Interest
  {
    id: 16,
    question: "Технологи, програмчлал сонирхолтой юу?",
    type: "likert",
    category: "interests",
    dimension: "technology",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // Healthcare Interest
  {
    id: 17,
    question: "Эрүүл мэнд, эмнэлэг, анагаах ухаан сонирхолтой юу?",
    type: "likert",
    category: "interests",
    dimension: "healthcare",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // Business Interest
  {
    id: 18,
    question: "Бизнес, менежмент, маркетинг сонирхолтой юу?",
    type: "likert",
    category: "interests",
    dimension: "business",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // Risk Taking
  {
    id: 19,
    question: "Эрсдэл хүлээх, шинэ зүйл туршиж үзэхэд та хэр бэлэн байдаг вэ?",
    type: "likert",
    category: "personality",
    dimension: "risk_taking",
    options: [
      { value: 1, label: "Огт үгүй" },
      { value: 2, label: "Бага зэрэг" },
      { value: 3, label: "Дунд зэрэг" },
      { value: 4, label: "Их" },
      { value: 5, label: "Маш их" },
    ],
  },

  // Final - Career Goal
  {
    id: 20,
    question: "Ирээдүйд та ямар хүн болохыг хүсч байна вэ?",
    type: "scenario",
    category: "goals",
    dimension: "career_vision",
    options: [
      {
        value: "expert",
        label: "Мэргэжилтэн",
        emoji: "🎓",
        description: "Өөрийн салбартаа гүнзгий мэдлэгтэй",
      },
      {
        value: "leader",
        label: "Манлайлагч",
        emoji: "👔",
        description: "Баг, компани удирдах",
      },
      {
        value: "entrepreneur",
        label: "Бизнес эрхлэгч",
        emoji: "🚀",
        description: "Өөрийн бизнес байгуулах",
      },
      {
        value: "helper",
        label: "Туслагч",
        emoji: "❤️",
        description: "Хүмүүст тусалж, нийгэмд хувь нэмэр оруулах",
      },
    ],
  },
];
