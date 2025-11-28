import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { ExternalLink, GraduationCap } from "lucide-react";

interface University {
  nameEn: string;
  nameMn: string;
  url: string;
  admissionScore: string;
  majors: string[];
  initials: string;
}

const universities: University[] = [
  {
    nameEn: "National University of Mongolia",
    nameMn: "МУИС",
    url: "https://elselt.num.edu.mn/",
    admissionScore: "490",
    initials: "NUM",
    majors: [
      "Математик",
      "Физик",
      "Хими",
      "Биологи",
      "Хууль зүй",
      "Эдийн засаг",
      "Олон улсын харилцаа",
      "Монгол судлал",
      "Нийгэм судлал",
      "Орчуулагч",
      "Философи",
      "Түүх"
    ]
  },
  {
    nameEn: "Mongolian University of Science and Technology",
    nameMn: "ШУТИС",
    url: "https://www.must.edu.mn/mn/",
    admissionScore: "490",
    initials: "MUST",
    majors: [
      "Мэдээллийн технологи",
      "Програм хангамж",
      "Кибер аюулгүй байдал",
      "Цахилгаан инженерчлэл",
      "Механик инженерчлэл",
      "Барилгын инженерчлэл",
      "Уул уурхайн инженерчлэл",
      "Геологи",
      "Автомат удирдлага",
      "Робот техник"
    ]
  },
  {
    nameEn: "Mongolian National University of Medical Sciences",
    nameMn: "АШУҮИС",
    url: "https://mnums.edu.mn/",
    admissionScore: "490",
    initials: "MNUMS",
    majors: [
      "Анагаах ухаан",
      "Эмч мэс заслын",
      "Сувилагч",
      "Эмнэлгийн лаборатори",
      "Шүдний эмч",
      "Нийгмийн ажилтан",
      "Хоол тэжээл",
      "Эрүүл мэндийн менежмент",
      "Эмнэлгийн технологи"
    ]
  },
  {
    nameEn: "Mongolian University of Life Sciences",
    nameMn: "ХААИС",
    url: "https://www.muls.edu.mn/",
    admissionScore: "490",
    initials: "MULS",
    majors: [
      "Мал эмнэлэг",
      "Агрономич",
      "Мал аж ахуй",
      "Хүнсний технологи",
      "Ойн аж ахуй",
      "Газрын менежмент",
      "Байгаль орчны инженерчлэл",
      "Биотехнологи",
      "Эрүүл ахуй",
      "Зоотехникч"
    ]
  },
  {
    nameEn: "University of Finance & Economics",
    nameMn: "UFE",
    url: "https://admission.ufe.edu.mn/?panelId=1",
    admissionScore: "490",
    initials: "UFE",
    majors: [
      "Эдийн засаг",
      "Санхүү",
      "Нягтлан бодох бүртгэл",
      "Аудит",
      "Татвар",
      "Банк санхүү",
      "Бизнесийн удирдлага",
      "Маркетинг",
      "Даатгал",
      "Хөрөнгийн зах зээл",
      "Статистик",
      "Эдийн засгийн математик"
    ]
  },
  {
    nameEn: "Mongolian National University of Arts and Culture",
    nameMn: "СУИС",
    url: "https://mnuac.edu.mn/",
    admissionScore: "450",
    initials: "MNUAC",
    majors: [
      "Дүрслэх урлаг",
      "График дизайн",
      "Интерьер дизайн",
      "Хувцасны дизайн",
      "Театр урлаг",
      "Кино урлаг",
      "Мультимедиа урлаг",
      "Урлагийн түүх",
      "Соёлын менежмент",
      "Хөгжим судлал"
    ]
  },
  {
    nameEn: "National Defense University",
    nameMn: "Батлан Хамгаалахын ИС",
    url: "https://mndu.gov.mn/",
    admissionScore: "490",
    initials: "NDU",
    majors: [
      "Цэргийн удирдлага",
      "Батлан хамгаалах менежмент",
      "Цэргийн инженерчлэл",
      "Цэргийн эмнэлэг",
      "Харилцаа холбоо",
      "Кибер аюулгүй байдал",
      "Логистик удирдлага",
      "Олон улсын аюулгүй байдал"
    ]
  },
  {
    nameEn: "Mongolian State University of Education",
    nameMn: "МУБИС",
    url: "https://msue.edu.mn/",
    admissionScore: "490",
    initials: "MSUE",
    majors: [
      "Бага боловсролын багш",
      "Математикийн багш",
      "Физикийн багш",
      "Хими биологийн багш",
      "Монгол хэл, уран зохиолын багш",
      "Гадаад хэлний багш",
      "Түүх, нийгмийн багш",
      "Бие даасан багш",
      "Боловсролын менежмент",
      "Багшийн сэтгэл зүй",
      "Хөгжмийн багш"
    ]
  },
  {
    nameEn: "University of the Humanities",
    nameMn: "ХҮИС",
    url: "https://elselt.humanities.edu.mn/",
    admissionScore: "490",
    initials: "UH",
    majors: [
      "Хууль зүй",
      "Олон улсын харилцаа",
      "Улс төр судлал",
      "Социологи",
      "Сэтгэл зүй",
      "Орчуулагч",
      "Гадаад хэл",
      "Нийгмийн ажил",
      "Соёл судлал",
      "Антропологи"
    ]
  },
  {
    nameEn: "Mongolia International University",
    nameMn: "MIU",
    url: "https://www.miu.edu.mn/",
    admissionScore: "490",
    initials: "MIU",
    majors: [
      "Олон улсын бизнес",
      "Менежмент",
      "Маркетинг",
      "Эдийн засаг",
      "Санхүү",
      "Мэдээллийн технологи",
      "Гадаад хэл",
      "Аялал жуулчлалын менежмент",
      "Зочлох үйлчилгээ",
      "Олон улсын харилцаа"
    ]
  },
  {
    nameEn: "Mandakh University",
    nameMn: "Мандах ИС",
    url: "https://mandakh.edu.mn/",
    admissionScore: "490",
    initials: "MU",
    majors: [
      "Эдийн засаг",
      "Санхүү",
      "Хууль зүй",
      "Менежмент",
      "Мэдээллийн технологи",
      "Нягтлан бодох бүртгэл",
      "Маркетинг",
      "Бизнесийн удирдлага",
      "Олон улсын харилцаа"
    ]
  },
  {
    nameEn: "Mongolian State Conservatory",
    nameMn: "Консерватори",
    url: "https://www.conservatory.edu.mn/",
    admissionScore: "N/A",
    initials: "MSC",
    majors: [
      "Дуурь",
      "Сонгодог хөгжим",
      "Монгол хөгжим",
      "Найрал хөгжим",
      "Пиано",
      "Ятга",
      "Морин хуур",
      "Дирижёр",
      "Хөгжмийн зохиолч",
      "Хөгжмийн теоретик"
    ]
  },
  {
    nameEn: "Etugen University",
    nameMn: "Этүгэн ИС",
    url: "https://etugen.edu.mn/",
    admissionScore: "480",
    initials: "EU",
    majors: [
      "Хууль зүй",
      "Эдийн засаг",
      "Менежмент",
      "Мэдээллийн технологи",
      "Санхүү",
      "Бизнесийн удирдлага",
      "Маркетинг",
      "Нягтлан бодох бүртгэл",
      "Гадаад хэл"
    ]
  },
  {
    nameEn: "Citi University",
    nameMn: "Сити ИС",
    url: "https://citi.edu.mn/",
    admissionScore: "450",
    initials: "CU",
    majors: [
      "Бизнесийн удирдлага",
      "Маркетинг",
      "Менежмент",
      "Санхүү",
      "Нягтлан бодох бүртгэл",
      "Эдийн засаг",
      "Хүний нөөцийн менежмент",
      "Аялал жуулчлал",
      "Зочлох үйлчилгээ"
    ]
  },
  {
    nameEn: "Ider University",
    nameMn: "Идэр ИС",
    url: "https://online.ider.edu.mn/",
    admissionScore: "450",
    initials: "IU",
    majors: [
      "Хууль зүй",
      "Эдийн засаг",
      "Менежмент",
      "Санхүү",
      "Нягтлан бодох бүртгэл",
      "Мэдээллийн технологи",
      "Бизнесийн удирдлага",
      "Сэтгэл зүй",
      "Гадаад хэл"
    ]
  },
  {
    nameEn: "Ach Medical University",
    nameMn: "Ач Анагаах ИС",
    url: "https://www.ach.edu.mn/#/index",
    admissionScore: "490",
    initials: "AMU",
    majors: [
      "Анагаах ухаан",
      "Эмч мэс заслын",
      "Сувилагч",
      "Эмнэлгийн лаборатори",
      "Шүдний эмч",
      "Эмнэлгийн технологи",
      "Эрүүл мэндийн менежмент",
      "Эмгэг судлал",
      "Эм зүй"
    ]
  },
  {
    nameEn: "Khovd University",
    nameMn: "Ховд ИС",
    url: "http://khovd.num.edu.mn/ads",
    admissionScore: "430",
    initials: "KU",
    majors: [
      "Хууль зүй",
      "Эдийн засаг",
      "Багш",
      "Менежмент",
      "Математик",
      "Физик",
      "Хими биологи",
      "Монгол хэл, уран зохиол",
      "Гадаад хэл",
      "Нягтлан бодох бүртгэл"
    ]
  },
  {
    nameEn: "Mongolian University of Pharmaceutical Sciences",
    nameMn: "ЭЗШУИС",
    url: "https://www.monos.edu.mn/",
    admissionScore: "450",
    initials: "MUPS",
    majors: [
      "Эм зүй",
      "Эмийн технологи",
      "Эмийн үйлдвэрлэл",
      "Фармакологи",
      "Эмийн чанар хяналт",
      "Эмийн маркетинг",
      "Эмийн менежмент",
      "Эмийн судалгаа",
      "Биотехнологи"
    ]
  },
  {
    nameEn: "Royal International University",
    nameMn: "Рояал ИС",
    url: "https://www.riu.edu.mn/",
    admissionScore: "450",
    initials: "RIU",
    majors: [
      "Олон улсын бизнес",
      "Менежмент",
      "Маркетинг",
      "Гадаад хэл",
      "Аялал жуулчлал",
      "Зочлох үйлчилгээ",
      "Мэдээллийн технологи",
      "Санхүү",
      "Олон улсын харилцаа"
    ]
  },
  {
    nameEn: "Shihihutug University",
    nameMn: "Шихихутуг ИС",
    url: "https://shu.edu.mn/?lang=en",
    admissionScore: "480",
    initials: "SU",
    majors: [
      "Мэдээллийн технологи",
      "Програм хангамж",
      "Компьютер инженерчлэл",
      "Мэдээллийн систем",
      "Веб хөгжүүлэлт",
      "Кибер аюулгүй байдал",
      "Сүлжээний инженерчлэл",
      "Датаны шинжилгээ",
      "Хиймэл оюун ухаан"
    ]
  },
  {
    nameEn: "National Institute of Physical Education",
    nameMn: "ҮБТДС",
    url: "https://nipe.edu.mn/",
    admissionScore: "450",
    initials: "NIPE",
    majors: [
      "Бие даасан багш",
      "Спортын дасгалжуулагч",
      "Спортын менежмент",
      "Спортын анагаах ухаан",
      "Биеийн тамир",
      "Спортын сэтгэл зүй",
      "Спортын тэжээл",
      "Фитнесс",
      "Спортын физиологи"
    ]
  }
];

export function UniversityExplorer() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-secondary/30 py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-['Poppins'] text-primary mb-4">
            University Explorer
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Монголын их сургуулиудын бүрэн жагсаалт - Элсэлтийн оноо, мэргэжлүүд болон шаардлагатай мэдээлэл
          </p>
        </div>

        {/* University Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((university, index) => (
            <Card 
              key={index} 
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-border/50"
            >
              <CardHeader className="bg-gradient-to-br from-primary/5 to-accent/5 pb-4">
                {/* Logo Placeholder */}
                <div className="flex items-start gap-4 mb-3">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-white text-sm font-['Poppins']">
                      {university.initials}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-['Poppins'] text-foreground mb-1 line-clamp-2">
                      {university.nameMn}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {university.nameEn}
                    </p>
                  </div>
                </div>

                {/* Admission Score */}
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Босго оноо:</span>
                    <span className="font-['Poppins'] text-primary">
                      {university.admissionScore}
                    </span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-6 space-y-4">
                {/* Available Majors */}
                <div>
                  <h4 className="font-['Poppins'] text-sm mb-3 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    Available Majors
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {university.majors.map((major, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full"
                      >
                        {major}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Required YEC Score */}
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Required YEC Score:</span>
                    <span className="text-muted-foreground">—</span>
                  </div>
                </div>

                {/* View Website Button */}
                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary-dark hover:to-accent text-white shadow-md hover:shadow-lg transition-all"
                >
                  <a href={university.url} target="_blank" rel="noopener noreferrer">
                    View Website
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
