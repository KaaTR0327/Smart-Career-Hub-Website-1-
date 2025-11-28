export interface Major {
  name: string;
  riasecCodes: string[]; // Primary RIASEC codes
  mbtiTypes: string[]; // Best matching MBTI types
  universities: {
    name: string;
    nameMn: string;
    score: number;
    url: string;
  }[];
  careerPath: string;
  strengths: string[];
  weaknesses: string[];
  description: string;
}

export const universities = [
  { name: "National University of Mongolia", nameMn: "МУИС", score: 490, url: "https://elselt.num.edu.mn/" },
  { name: "MUST", nameMn: "ШУТИС", score: 490, url: "https://www.must.edu.mn/mn/" },
  { name: "Medical University", nameMn: "АШУҮИС", score: 490, url: "https://mnums.edu.mn/" },
  { name: "Life Sciences", nameMn: "ХААИС", score: 490, url: "https://www.muls.edu.mn/" },
  { name: "UFE", nameMn: "UFE", score: 490, url: "https://admission.ufe.edu.mn/?panelId=1" },
  { name: "Arts & Culture", nameMn: "СУИС", score: 450, url: "https://mnuac.edu.mn/" },
  { name: "Education", nameMn: "МУБИС", score: 490, url: "https://msue.edu.mn/" },
  { name: "Humanities", nameMn: "ХҮИС", score: 490, url: "https://elselt.humanities.edu.mn/" },
  { name: "MIU", nameMn: "MIU", score: 490, url: "https://www.miu.edu.mn/" },
  { name: "Mandakh", nameMn: "Мандах", score: 490, url: "https://mandakh.edu.mn/" },
  { name: "Etugen", nameMn: "Этүгэн", score: 480, url: "https://etugen.edu.mn/" },
  { name: "Citi", nameMn: "Сити", score: 450, url: "https://citi.edu.mn/" },
  { name: "Ider", nameMn: "Идэр", score: 450, url: "https://online.ider.edu.mn/" },
  { name: "Ach Medical", nameMn: "Ач", score: 490, url: "https://www.ach.edu.mn/#/index" },
  { name: "Pharmaceutical", nameMn: "ЭЗШУИС", score: 450, url: "https://www.monos.edu.mn/" },
  { name: "Royal", nameMn: "Рояал", score: 450, url: "https://www.riu.edu.mn/" },
  { name: "Shihihutug", nameMn: "Шихихутуг", score: 480, url: "https://shu.edu.mn/?lang=en" },
  { name: "Physical Education", nameMn: "ҮБТДС", score: 450, url: "https://nipe.edu.mn/" },
];

export const majorsDatabase: Major[] = [
  // Realistic (R) majors
  {
    name: "Авто инженер",
    riasecCodes: ["R", "I"],
    mbtiTypes: ["ISTP", "ESTP", "ISTJ"],
    universities: [universities[1], universities[0], universities[10]],
    careerPath: "Автомашины үйлдвэрлэл, засвар үйлчилгээ, авто импорт компаниуд, механик инженерийн байгууллагууд",
    strengths: ["Техникийн мэдлэг", "Практик чадвар", "Бодит асуудал шийдэх"],
    weaknesses: ["Урт хугацааны загвар зохиох", "Багаар ажиллах"],
    description: "Автомашины систем, хөдөлгүүр, механикийн тухай судлах"
  },
  {
    name: "Механик инженер",
    riasecCodes: ["R", "I"],
    mbtiTypes: ["ISTP", "INTJ", "ISTJ"],
    universities: [universities[1], universities[0], universities[10]],
    careerPath: "Үйлдвэрлэлийн компани, инженерийн зөвлөх үйлчилгээ, барилга, уул уурхай",
    strengths: ["Инженерийн сэтгэлгээ", "Техникийн зураг зохион бүтээх", "Систем оновчлох"],
    weaknesses: ["Хүмүүстэй харилцах", "Маркетинг"],
    description: "Механик систем, машин төхөөрөмжийн дизайн, үйлдвэрлэлийн инженерчлэл"
  },
  {
    name: "Цахилгаан инженер",
    riasecCodes: ["R", "I"],
    mbtiTypes: ["INTJ", "INTP", "ISTJ"],
    universities: [universities[1], universities[0], universities[16]],
    careerPath: "Цахилгаан станц, шугам сүлжээ, барилга, үйлдвэрийн автоматжуулалт",
    strengths: ["Цахилгааны системийн мэдлэг", "Техникийн шийдэл", "Аюулгүй байдал"],
    weaknesses: ["Урлагийн чиглэл", "Хүмүүсийн удирдлага"],
    description: "Цахилгаан хангамж, тоног төхөөрөмж, автоматжуулалтын систем"
  },
  {
    name: "Барилгын инженер",
    riasecCodes: ["R", "C"],
    mbtiTypes: ["ISTJ", "ESTJ", "INTJ"],
    universities: [universities[1], universities[0], universities[10]],
    careerPath: "Барилгын компани, зураг төсөл, гүүрний дизайн, хот төлөвлөлт",
    strengths: ["Бүтцийн тооцоо", "Зураг төсөл", "Төслийн удирдлага"],
    weaknesses: ["Богино хугацааны ажил", "Уран сайхан"],
    description: "Барилга байгууламж, гүүр, инфраструктурын төлөвлөлт, загвар"
  },
  {
    name: "Уул уурхайн инженер",
    riasecCodes: ["R", "I"],
    mbtiTypes: ["ISTP", "ISTJ", "ESTP"],
    universities: [universities[1], universities[0]],
    careerPath: "Уул уурхайн компани, олборлолт, геологийн хайгуул, экспорт компаниуд",
    strengths: ["Геологийн мэдлэг", "Механик систем", "Байгаль орчны менежмент"],
    weaknesses: ["Оффисын ажил", "Хүмүүнлэгийн ажил"],
    description: "Ашигт малтмал олборлох технологи, уурхайн аюулгүй байдал"
  },
  
  // Investigative (I) majors
  {
    name: "Эмч",
    riasecCodes: ["I", "S"],
    mbtiTypes: ["INTJ", "INFJ", "ISTJ"],
    universities: [universities[2], universities[13], universities[0]],
    careerPath: "Эмнэлэг, хувийн эмнэлэг, судалгааны төв, боловсролын байгууллага",
    strengths: ["Эмнэлгийн мэдлэг", "Өвчтөнтэй харилцах", "Шийдвэр гаргах"],
    weaknesses: ["Цагийн хязгаарлалт", "Стресстэй тэсвэрлэх"],
    description: "Хүний анатоми, физиологи, өвчин эмгэг, эмчилгээний арга"
  },
  {
    name: "Data Scientist",
    riasecCodes: ["I", "C"],
    mbtiTypes: ["INTJ", "INTP", "ISTJ"],
    universities: [universities[1], universities[0], universities[16], universities[8]],
    careerPath: "Технологийн компани, банк санхүү, маркетинг агентлаг, судалгааны төв",
    strengths: ["Датаны шинжилгээ", "Програмчлал", "Статистик загвар"],
    weaknesses: ["Бие даан ажиллах", "Харилцаа холбоо"],
    description: "Том датаг шинжлэх, загварчлах, бизнест дэмжлэг үзүүлэх ухаалаг шийдэл"
  },
  {
    name: "Программист",
    riasecCodes: ["I", "C"],
    mbtiTypes: ["INTJ", "INTP", "ENTP"],
    universities: [universities[1], universities[16], universities[8], universities[9]],
    careerPath: "IT компани, стартап, банк санхүү, зөвлөх үйлчилгээ",
    strengths: ["Кодлох чадвар", "Логик сэтгэлгээ", "Асуудал шийдэх"],
    weaknesses: ["Нийгмийн харилцаа", "Урт хугацааны төлөвлөлт"],
    description: "Програм хангамж хөгжүүлэх, веб, мобайл апп, систем програмчлал"
  },
  {
    name: "Кибер аюулгүй байдлын шинжээч",
    riasecCodes: ["I", "R"],
    mbtiTypes: ["INTJ", "ISTP", "INTP"],
    universities: [universities[1], universities[16], universities[0]],
    careerPath: "IT аюулгүй байдлын компани, банк, засгийн газар, зөвлөх үйлчилгээ",
    strengths: ["Хакерын сэтгэлгээ", "Сүлжээний мэдлэг", "Асуудал шийдэх"],
    weaknesses: ["Багаар ажиллах", "Илтгэх"],
    description: "Систем хамгаалах, халдлага илрүүлэх, аюулгүй байдлын тогтолцоо"
  },
  {
    name: "Биологич",
    riasecCodes: ["I", "R"],
    mbtiTypes: ["INTJ", "INTP", "INFJ"],
    universities: [universities[0], universities[3], universities[2]],
    careerPath: "Судалгааны төв, биотехнологийн компани, боловсролын байгууллага, эмнэлэг",
    strengths: ["Судалгааны мэдлэг", "Лабораторийн ажил", "Шинжилгээний сэтгэлгээ"],
    weaknesses: ["Бизнесийн ойлголт", "Олон нийттэй харилцах"],
    description: "Амьд организм, ген, экологи, биотехнологи судлах"
  },
  {
    name: "AI Engineer",
    riasecCodes: ["I", "C"],
    mbtiTypes: ["INTJ", "INTP", "ENTP"],
    universities: [universities[1], universities[16], universities[0], universities[8]],
    careerPath: "AI компани, технологийн гигант, судалгааны төв, стартап",
    strengths: ["Machine learning", "Математик загвар", "Програмчлал"],
    weaknesses: ["Бизнес харилцаа", "Багаар ажиллах"],
    description: "Хиймэл оюун ухаан, машин сургалт, нейрон сүлжээ хөгжүүлэх"
  },

  // Artistic (C) majors
  {
    name: "График дизайнер",
    riasecCodes: ["A", "E"],
    mbtiTypes: ["INFP", "ENFP", "ISFP"],
    universities: [universities[5], universities[8], universities[14]],
    careerPath: "Дизайны агентлаг, маркетинг компани, freelance, хэвлэл мэдээлэл",
    strengths: ["Визуал дизайн", "Бүтээлч сэтгэлгээ", "Програм ашиглах"],
    weaknesses: ["Техникийн зураг", "Тооцоолол"],
    description: "Брэнд дизайн, зар сурталчилгаа, хэвлэх материал, дижитал контент"
  },
  {
    name: "UI/UX дизайнер",
    riasecCodes: ["A", "I"],
    mbtiTypes: ["INFJ", "INFP", "INTJ"],
    universities: [universities[5], universities[1], universities[8], universities[16]],
    careerPath: "IT компани, дизайн агентлаг, стартап, гүйцэтгэх удирдлага",
    strengths: ["Хэрэглэгчийн туршлага", "Визуал дизайн", "Прототайп хийх"],
    weaknesses: ["Backend програмчлал", "Дата шинжилгээ"],
    description: "Вебсайт болон апп-н хэрэглэгчийн интерфэйс, туршлага дизайнлах"
  },
  {
    name: "Анимейшн дизайнер",
    riasecCodes: ["A", "I"],
    mbtiTypes: ["INFP", "ISFP", "ENFP"],
    universities: [universities[5], universities[8]],
    careerPath: "Анимейшн студи, зар сурталчилгаа, кино үйлдвэрлэл, тоглоомын компани",
    strengths: ["3D/2D анимейшн", "Бүтээлч", "Storytelling"],
    weaknesses: ["Хүнд тооцоолол", "Дата шинжилгээ"],
    description: "Хөдөлгөөнт дүрс, 3D анимейшн, визуал эффект, character design"
  },
  {
    name: "Fashion Designer",
    riasecCodes: ["A", "E"],
    mbtiTypes: ["ISFP", "ESFP", "ENFP"],
    universities: [universities[5], universities[8], universities[14]],
    careerPath: "Хувцасны брэнд, бүтээлч дизайнер, өөрийн брэнд үүсгэх, загвар зөвлөх",
    strengths: ["Загварын мэдрэмж", "Даашинзны ойлголт", "Өнгө материал"],
    weaknesses: ["Техникийн чиглэл", "Өндөр математик"],
    description: "Хувцас, загвар, нэхмэлийн дизайн, трендийн шинжилгээ"
  },
  {
    name: "Interior Designer",
    riasecCodes: ["A", "R"],
    mbtiTypes: ["ISFP", "ESFP", "INFP"],
    universities: [universities[5], universities[1], universities[8]],
    careerPath: "Дизайны студи, барилгын компани, зөвлөх үйлчилгээ, өөрийн бизнес",
    strengths: ["Орон зайн төлөвлөлт", "Өнгө материал", "3D загвар"],
    weaknesses: ["Хүнд инженерчлэл", "Тооцоолол"],
    description: "Дотор орчны дизайн, тавилга, гэрэлтүүлэг, материал сонголт"
  },
  {
    name: "Game Designer",
    riasecCodes: ["A", "I"],
    mbtiTypes: ["ENFP", "INFP", "ENTP"],
    universities: [universities[1], universities[5], universities[16], universities[8]],
    careerPath: "Тоглоомын студи, мобайл тоглоомын компани, indie developer",
    strengths: ["Бүтээлч сэтгэлгээ", "Тоглоомын механик", "Storytelling"],
    weaknesses: ["Стресстэй тэсвэрлэх", "Цагийн хязгаарлалт"],
    description: "Тоглоомын механик, түвшин дизайн, хүйс зохион бүтээх"
  },

  // Social (S) majors
  {
    name: "Багш (Бага боловсрол)",
    riasecCodes: ["S", "A"],
    mbtiTypes: ["ENFJ", "ESFJ", "INFJ"],
    universities: [universities[6], universities[0], universities[7]],
    careerPath: "Бага сургууль, хувийн сургууль, боловсролын төв, багшийн сургалт",
    strengths: ["Хүүхэдтэй харилцах", "Заах арга зүй", "Тэвчээртэй"],
    weaknesses: ["Техникийн ажил", "Бизнес удирдлага"],
    description: "Хүүхдийн сурах сэтгэлгээ, заах арга зүй, ангийн удирдлага"
  },
  {
    name: "Сэтгэл зүйч",
    riasecCodes: ["S", "I"],
    mbtiTypes: ["INFJ", "ENFJ", "INFP"],
    universities: [universities[0], universities[7], universities[6]],
    careerPath: "Сэтгэл зүйн клиник, эмнэлэг, байгууллагын зөвлөх, өөрийн практик",
    strengths: ["Хүнийг сонсох", "Зөвлөгөө өгөх", "Сэтгэл зүйн шинжилгээ"],
    weaknesses: ["Техникийн ажил", "Дата шинжилгээ"],
    description: "Хүний сэтгэл зүй, зан төлөв, эмчилгээ, зөвлөгөө үзүүлэх"
  },
  {
    name: "Сувилагч",
    riasecCodes: ["S", "I"],
    mbtiTypes: ["ISFJ", "ESFJ", "INFJ"],
    universities: [universities[2], universities[13], universities[0]],
    careerPath: "Эмнэлэг, эрүүл мэндийн төв, хөгшрөлтийн газар, гэрийн эмнэлэг",
    strengths: ["Өвчтөнд анхаарах", "Эмнэлгийн арчилгаа", "Хариуцлагатай"],
    weaknesses: ["Удирдах албан тушаал", "Бизнес менежмент"],
    description: "Өвчтөний асаргаа, эмчилгээний туслалцаа, эрүүл мэндийн боловсрол"
  },
  {
    name: "HR Specialist",
    riasecCodes: ["S", "E"],
    mbtiTypes: ["ENFJ", "ESFJ", "ENFP"],
    universities: [universities[4], universities[8], universities[9], universities[11]],
    careerPath: "Компанийн HR, зөвлөх үйлчилгээ, recruitment agency, сургалтын төв",
    strengths: ["Хүмүүстэй харилцах", "Сонгон шалгаруулалт", "Багийн бүтээн байгуулалт"],
    weaknesses: ["Техникийн ажил", "Дата анализ"],
    description: "Хүний нөөц удирдах, сонгон шалгаруулалт, ажилчдын хөгжил"
  },

  // Enterprising (E) majors
  {
    name: "Бизнесийн удирдлага",
    riasecCodes: ["E", "C"],
    mbtiTypes: ["ENTJ", "ESTJ", "ENTP"],
    universities: [universities[4], universities[8], universities[9], universities[11], universities[14]],
    careerPath: "Бизнесийн удирдлага, стартап үүсгэх, зөвлөх үйлчилгээ, байгууллагын захирал",
    strengths: ["Удирдах чадвар", "Стратеги төлөвлөх", "Шийдвэр гаргах"],
    weaknesses: ["Техникийн дэлгэрэнгүй", "Нарийн зураг"],
    description: "Компанийн удирдлага, стратеги, үйл ажиллагааны менежмент"
  },
  {
    name: "Маркетинг",
    riasecCodes: ["E", "A"],
    mbtiTypes: ["ENFP", "ENTP", "ENTJ"],
    universities: [universities[4], universities[8], universities[9], universities[11]],
    careerPath: "Маркетинг агентлаг, брэнд менежмент, дижитал маркетинг, контент стратеги",
    strengths: ["Бүтээлч сэтгэлгээ", "Зах зээлийн мэдрэмж", "Харилцаа холбоо"],
    weaknesses: ["Өндөр техникийн мэдлэг", "Нарийн дата шинжилгээ"],
    description: "Брэнд менежмент, зар сурталчилгаа, контент маркетинг, дижитал стратеги"
  },
  {
    name: "Хуульч",
    riasecCodes: ["E", "I"],
    mbtiTypes: ["INTJ", "ENTJ", "ISTJ"],
    universities: [universities[7], universities[0], universities[9], universities[10], universities[12]],
    careerPath: "Хуулийн фирм, шүүх, прокурор, өмгөөлөгч, компанийн хуульч",
    strengths: ["Хууль эрх зүйн мэдлэг", "Маргааныг шийдэх", "Хэлэлцээрийн ур чадвар"],
    weaknesses: ["Бүтээлч ажил", "Дизайн"],
    description: "Хууль эрх зүй, гэрээ хэлэлцээр, шүүх маргаан, өмгөөлөл"
  },
  {
    name: "Санхүүгийн менежмент",
    riasecCodes: ["E", "C"],
    mbtiTypes: ["ENTJ", "ESTJ", "INTJ"],
    universities: [universities[4], universities[8], universities[9]],
    careerPath: "Банк санхүү, хөрөнгө оруулалт, санхүүгийн зөвлөх, аудит компани",
    strengths: ["Санхүүгийн шинжилгээ", "Хөрөнгө оруулалт", "Эрсдэлийн удирдлага"],
    weaknesses: ["Бүтээлч дизайн", "Урлагийн ажил"],
    description: "Санхүүгийн менежмент, хөрөнгө оруулалт, төсөв, санхүүгийн зөвлөгөө"
  },
  {
    name: "Product Manager",
    riasecCodes: ["E", "I"],
    mbtiTypes: ["ENTJ", "ENTP", "INTJ"],
    universities: [universities[1], universities[8], universities[16], universities[4]],
    careerPath: "Технологийн компани, стартап, бүтээгдэхүүн хөгжүүлэлт, зөвлөх үйлчилгээ",
    strengths: ["Стратеги төлөвлөх", "Багаар ажиллах", "Техникийн ойлголт"],
    weaknesses: ["Гүн техникийн программчлал", "Дизайн дэлгэрэнгүй"],
    description: "Бүтээгдэхүүний хөгжүүлэлт, стратеги, roadmap, багийн удирдлага"
  },

  // Conventional (C) majors
  {
    name: "Нягтлан бодогч",
    riasecCodes: ["C", "E"],
    mbtiTypes: ["ISTJ", "ESTJ", "INTJ"],
    universities: [universities[4], universities[8], universities[9], universities[10], universities[11]],
    careerPath: "Аудит компани, компанийн бүртгэл, санхүүгийн удирдлага, зөвлөх үйлчилгээ",
    strengths: ["Дэлгэрэнгүй анхаарал", "Тооцоолол", "Дүрэм журам"],
    weaknesses: ["Бүтээлч сэтгэлгээ", "Маркетинг"],
    description: "Санхүүгийн бүртгэл, тайлан, татварын зөвлөгөө, аудит"
  },
  {
    name: "Санхүүч",
    riasecCodes: ["C", "E"],
    mbtiTypes: ["ISTJ", "ESTJ", "INTJ"],
    universities: [universities[4], universities[8], universities[9]],
    careerPath: "Банк, санхүүгийн байгууллага, хөрөнгө оруулалт, даатгал",
    strengths: ["Санхүүгийн тооцоолол", "Эрсдэлийн үнэлгээ", "Тайлан"],
    weaknesses: ["Дизайн", "Урлагийн ажил"],
    description: "Санхүүгийн удирдлага, төсөв, хөрөнгө оруулалт, эрсдэлийн удирдлага"
  },
  {
    name: "Аудитор",
    riasecCodes: ["C", "I"],
    mbtiTypes: ["ISTJ", "INTJ", "ESTJ"],
    universities: [universities[4], universities[8], universities[9]],
    careerPath: "Аудитын компани, засгийн газрын байгууллага, компанийн дотоод аудит",
    strengths: ["Нарийвчилсан анализ", "Дүрэм журам", "Тайлан"],
    weaknesses: ["Бүтээлч ажил", "Харилцаа холбоо"],
    description: "Санхүүгийн болон үйл ажиллагааны аудит, шалгалт, дүгнэлт"
  },
  {
    name: "QA Tester",
    riasecCodes: ["C", "I"],
    mbtiTypes: ["ISTJ", "INTJ", "INTP"],
    universities: [universities[1], universities[16], universities[8]],
    careerPath: "IT компани, програм хангамжийн компани, банк, тоглоомын студи",
    strengths: ["Дэлгэрэнгүй тест хийх", "Алдаа олох", "Баримт бичих"],
    weaknesses: ["Урт хугацааны стратеги", "Удирдлага"],
    description: "Програм хангамжийн чанар хянах, тест, алдаа илрүүлэх, баримтжуулах"
  },
  {
    name: "Дата аналитик",
    riasecCodes: ["C", "I"],
    mbtiTypes: ["ISTJ", "INTJ", "INTP"],
    universities: [universities[1], universities[4], universities[8], universities[16]],
    careerPath: "Банк санхүү, маркетинг компани, IT компани, зөвлөх үйлчилгээ",
    strengths: ["Өгөгдлийн шинжилгээ", "SQL", "Визуализаци"],
    weaknesses: ["Хүмүүстэй харилцах", "Урлагийн ажил"],
    description: "Өгөгдөл цуглуулах, шинжлэх, тайлан, бизнест дэмжлэг үзүүлэх"
  },
];

export const mbtiDescriptions: Record<string, string> = {
  INTJ: "Стратегич, тусгаар, аналитик - системийн сэтгэлгээтэй, урт хугацааны төлөвлөгөөтэй",
  INTP: "Логик, судлаач, сониуч - онолын сэтгэлгээтэй, шинжлэх ухааны төрөлтэй",
  ENTJ: "Удирдагч, шийдэмгий, зохион байгуулагч - стратеги төлөвлөгч, удирдлагын төрөлтэй",
  ENTP: "Бүтээлч, маргагч, сэтгэлгээтэй - шинэлэг санаа гаргагч, уян хатан",
  INFJ: "Туслагч, найрсаг, ойлголцох - гүн ойлголттой, илэрхийлэх чадвартай",
  INFP: "Буяны төрөлтэй, бүтээлч, утга агуулгатай - үнэт зүйлд тулгуурладаг",
  ENFJ: "Удирдагч, найрсаг, сэдэлт - бусдыг урамшуулагч, харилцаанд чадварлаг",
  ENFP: "Эелдэг, бүтээлч, нийгэмтэй - сонирхолтой, уян хатан сэтгэлгээтэй",
  ISTJ: "Логик, дэс дараатай, найдвартай - үүрэг хариуцлагатай, тодорхой",
  ISFJ: "Анхааралтай, хариуцлагатай, тэвчээртэй - бусдыг дэмжих, нарийн анхаарал",
  ESTJ: "Зохион байгуулагч, практик, шийдэмгий - удирдах чадвартай, дэс дараатай",
  ESFJ: "Нийгмийн, найрсаг, анхааралтай - бусдыг дэмжих, хамтран ажиллах",
  ISTP: "Техникч, практик, тусгаар - гараар хийх ажилд чадварлаг, шийдэл олох",
  ISFP: "Урлагч, эелдэг, уян хатан - туршлагад үндэслэх, одоогийн мөчид амьдрах",
  ESTP: "Идэвхтэй, практик, оновчтой - асуудлыг хурдан шийдэх, эрсдэл хүлээх",
  ESFP: "Нээлттэй, найрсаг, хөгжилтэй - хамтдаа байх, шинэ туршлага эрэх"
};
