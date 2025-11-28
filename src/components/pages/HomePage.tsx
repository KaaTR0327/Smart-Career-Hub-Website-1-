import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { BlogCard } from "../BlogCard";
import { AIChatPanel } from "../ai-plan/AIChatPanel";
import { motion } from "motion/react";
import {
  Target,
  Search,
  TrendingUp,
  BookOpen,
  Users,
  Award,
  Star,
  Shield,
  CheckCircle,
  Sparkles,
  MessageSquare,
  Building2,
  GraduationCap,
  Lock,
  BadgeCheck,
} from "lucide-react";

interface HomePageProps {
  onNavigate?: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [showAIChat, setShowAIChat] = useState(false);

  const features = [
    {
      icon: Target,
      title: "Мэргэжлийн тест",
      description: "15 минутын тест бөглөж өөрт тохирох мэргэжлээ олоорой",
    },
    {
      icon: Search,
      title: "Их сургуулийн жагсаалт",
      description: "Монголын бүх их сургуулийн мэдээлэл нэг дороос",
    },
    {
      icon: TrendingUp,
      title: "AI Төлөвлөгөө",
      description: "AI тусламжтайгаар хувь хүний төлөвлөгөө гаргах",
    },
  ];

  const teamMembers = [
    {
      name: "Д.Баттулга",
      role: "Захирал & Карьер Зөвлөх",
      quote: "Сурагч бүрт тохирох мэргэжлийг олоход туслахыг зорино.",
      image: "https://images.unsplash.com/photo-1561065533-316e3142d586?w=400&h=400&fit=crop",
    },
    {
      name: "С.Ууганбаяр",
      role: "Боловсролын Зөвлөх",
      quote: "Боловсролын зөв мэдээлэл өгч, ирээдүйг бүтээх.",
      image: "https://images.unsplash.com/photo-1758685845906-6f705cde4fb7?w=400&h=400&fit=crop",
    },
    {
      name: "Б.Сэргэлэн",
      role: "AI & Технологийн ахлагч",
      quote: "Технологийг ашиглан карьерын зөв шийдвэр гаргуулах.",
      image: "https://images.unsplash.com/photo-1739298061740-5ed03045b280?w=400&h=400&fit=crop",
    },
  ];

  const testimonials = [
    {
      name: "Болд",
      role: "МУИС-ийн оюутан",
      content:
        "CareerBloom-ийн тест миний сонирхолд нийцсэн мэргэжлийг олоход туслалаа. Одоо би програм хангамжийн инженер болж суралцаж байна!",
      rating: 5,
    },
    {
      name: "Сарнай",
      role: "ШУТИС-ийн оюутан",
      content:
        "Их сургуулиудыг харьцуулах, шаардлагатай оноог мэдэх нь маш их тусалсан. Баярлалаа!",
      rating: 5,
    },
    {
      name: "Төмөр",
      role: "Ахлах ангийн сурагч",
      content:
        "AI төлөвлөгөө маш их тусалж байна. Юу хэзээ хийх ёстойгоо мэдэж байгаа нь их сайхан.",
      rating: 5,
    },
  ];

  const blogPosts = [
    {
      title: "Програмчлалын мэргэжил сонирхож байна уу?",
      excerpt:
        "Программ хангамжийн инженер болохын тулд ямар ур чадвар хэрэгтэйг судалцгаая.",
      author: "Баттулга",
      date: "2025-11-10",
      tags: ["IT", "Мэргэжил"],
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop",
    },
    {
      title: "Тэтгэлэгтэй суралцах боломжууд",
      excerpt:
        "Монголын их сургуулиудын тэтгэлгийн мэдээлэл болон хэрхэн түүнийг авах тухай зөвлөгөө.",
      author: "Ууганбаяр",
      date: "2025-11-08",
      tags: ["Тэтгэлэг", "Санхүү"],
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop",
    },
    {
      title: "ЭЕШ-д бэлдэх 5 зөвлөмж",
      excerpt:
        "ЭЕШ-ийн шалгалтад өндөр оноо авахад тань туслах практик зөвлөгөөнүүд.",
      author: "Сэргэлэн",
      date: "2025-11-05",
      tags: ["ЭЕШ", "Сургалт"],
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Face */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50/50 py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-6">
                🎓 Trusted by 10,000+ сурагчид
              </div>
              <h1 className="font-['Poppins'] text-4xl md:text-5xl mb-6 bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                Өөрийн мэргэжлийг олоход туслах ухаалаг сайт
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Тест бөглөж, сургууль, мэргэжил, AI тусламжаар хувь хүний төлөвлөгөө
                авна.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={() => onNavigate?.("test")}
                  className="px-8 h-14 text-base bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all"
                  style={{
                    boxShadow: "0 4px 14px rgba(59, 130, 246, 0.4)",
                  }}
                >
                  Тест бөглөх
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setShowAIChat(true)}
                  className="px-8 h-14 text-base border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  AI-төлөвлөгөө авах
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-6 mt-8">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="w-5 h-5 text-blue-600" />
                  Verified universities
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Student success stories
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Lock className="w-5 h-5 text-gray-600" />
                  Data privacy
                </div>
              </div>
            </motion.div>

            {/* Right: Hero Face/Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Halo/Ring Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full blur-3xl opacity-20 scale-110" />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full animate-pulse opacity-30" />
                
                {/* Main Image */}
                <div className="relative w-80 h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1561065533-316e3142d586?w=400&h=400&fit=crop"
                    alt="Happy Student"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Verification Badge */}
                <div className="absolute bottom-8 -right-4 bg-white rounded-2xl shadow-xl p-3 border-4 border-blue-100">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <BadgeCheck className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-800">
                        Trusted by
                      </p>
                      <p className="text-xs text-blue-600 font-bold">50+ Schools</p>
                    </div>
                  </div>
                </div>

                {/* Floating Stats */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-8 -left-4 bg-white rounded-xl shadow-lg p-3 border border-blue-100"
                >
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <div>
                      <p className="text-xs text-gray-600">Success Rate</p>
                      <p className="text-sm font-bold text-gray-800">95%</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto"
          >
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-['Poppins'] font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                10,000+
              </div>
              <div className="text-sm text-muted-foreground mt-2">Хэрэглэгч</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-['Poppins'] font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                50+
              </div>
              <div className="text-sm text-muted-foreground mt-2">Их сургууль</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-['Poppins'] font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                100+
              </div>
              <div className="text-sm text-muted-foreground mt-2">Мэргэжил</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-['Poppins'] text-3xl md:text-4xl mb-4">
              Бидний тухай
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Бид сурагч бүрт мэргэжил, сургууль сонголт хийхэд цэгцтэй, баталгаатай
              мэдээлэл болон AI тусламж үзүүлдэг. Бидний зорилго — таны потенциалыг
              онцолсон бодит төлөвлөгөө гаргах.
            </p>
          </motion.div>

          {/* Team Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-shadow border-none">
                  <CardContent className="p-0">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div className="p-6">
                      <h3 className="font-['Poppins'] text-xl mb-1">
                        {member.name}
                      </h3>
                      <p className="text-sm text-blue-600 font-semibold mb-3">
                        {member.role}
                      </p>
                      <p className="text-sm text-muted-foreground italic">
                        "{member.quote}"
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">
                  Verified Universities
                </p>
                <p className="text-sm text-muted-foreground">
                  Албан ёсны мэдээлэл
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl border border-green-100">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Success Stories</p>
                <p className="text-sm text-muted-foreground">
                  Амжилттай төгсөгчид
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Data Privacy</p>
                <p className="text-sm text-muted-foreground">
                  Хамгаалагдсан мэдээлэл
                </p>
              </div>
            </div>
          </motion.div>

          <div className="text-center mt-8">
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
            >
              Манай багтай танилц
            </Button>
          </div>
        </div>
      </section>

      {/* AI-Powered Admission Plan Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-sm font-semibold mb-4">
                <Sparkles className="w-4 h-4" />
                AI-Powered
              </div>
              <h2 className="font-['Poppins'] text-3xl md:text-4xl mb-4">
                AI-тай төлөвлөгөө
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                AI-танд таны одоогийн оноо, зорилго, хугацааг хэл — бид таны
                төлөвлөгөөг цаг хугацааны дагуу гаргаж өгөх болно.
              </p>
            </div>

            <Card className="overflow-hidden border-none shadow-2xl">
              <div className="grid md:grid-cols-2">
                {/* Left: Description */}
                <div className="p-8 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                  <h3 className="font-['Poppins'] text-2xl mb-4">
                    Хувь хүний төлөвлөгөө
                  </h3>
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                      <p>
                        Зорилтот сургууль болон мэргэжилд тохируулсан төлөвлөгөө
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                      <p>Долоо хоногийн судалтын хуваарь</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                      <p>Шаардлагатай баримт бичгийн жагсаалт</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                      <p>Эх сурвалж болон материал холбоос</p>
                    </div>
                  </div>
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={() => setShowAIChat(true)}
                    className="w-full bg-white text-blue-600 hover:bg-blue-50"
                  >
                    <MessageSquare className="w-5 h-5 mr-2" />
                    AI-тай төлөвлөх
                  </Button>
                </div>

                {/* Right: Preview/Screenshot */}
                <div className="p-8 bg-white">
                  <div className="space-y-4">
                    <div className="border-2 border-blue-200 rounded-xl p-4 bg-blue-50">
                      <p className="text-sm font-semibold text-blue-900 mb-2">
                        📅 Хугацааны шугам
                      </p>
                      <div className="space-y-2">
                        {["1-р сар: Үндсэн суурь", "2-р сар: Practice 100+"].map(
                          (item, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-2 text-xs text-muted-foreground"
                            >
                              <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px]">
                                {i + 1}
                              </div>
                              {item}
                            </div>
                          )
                        )}
                      </div>
                    </div>
                    <div className="border-2 border-green-200 rounded-xl p-4 bg-green-50">
                      <p className="text-sm font-semibold text-green-900 mb-2">
                        📚 Долоо хоногийн хуваарь
                      </p>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <p>• Математик: 10 цаг</p>
                        <p>• Англи хэл: 4 цаг</p>
                      </div>
                    </div>
                    <div className="border-2 border-purple-200 rounded-xl p-4 bg-purple-50">
                      <p className="text-sm font-semibold text-purple-900 mb-2">
                        📋 Баримт бичиг
                      </p>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <p>☐ Transcript</p>
                        <p>☐ Зөвлөмжийн захидал</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap gap-3 justify-center mt-8">
              <button
                onClick={() => setShowAIChat(true)}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors text-sm font-semibold"
              >
                Set target university
              </button>
              <button
                onClick={() => setShowAIChat(true)}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors text-sm font-semibold"
              >
                I want 6 months plan
              </button>
              <button
                onClick={() => setShowAIChat(true)}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors text-sm font-semibold"
              >
                Focus on Math
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['Poppins'] text-3xl md:text-4xl mb-4">
              Хэрхэн ажилладаг вэ?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              3 хялбар алхамаар өөрт тохирох мэргэжил болон сургуулиа олоорой
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: BookOpen,
                number: "1",
                title: "Тест өгөх",
                description: "15 минут зарцуулж 20 асуултад хариулна",
              },
              {
                icon: Target,
                number: "2",
                title: "Үр дүн авах",
                description: "Танд тохирох топ 3 мэргэжлийг шууд харна",
              },
              {
                icon: TrendingUp,
                number: "3",
                title: "Төлөвлөх",
                description: "AI тусламжтай хувийн төлөвлөгөө гаргаад эхэлцгээе",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative text-center"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                {index < 2 && (
                  <div className="absolute top-10 left-1/2 w-full h-0.5 bg-blue-200 hidden md:block" />
                )}
                <div className="font-['Poppins'] font-bold text-lg mb-2">
                  {step.number}. {step.title}
                </div>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-blue-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['Poppins'] text-3xl md:text-4xl mb-4">
              Бидний онцлог
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Танд хэрэгтэй бүх зүйл нэг дороос
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-none shadow-lg hover:shadow-xl transition-shadow h-full">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4">
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-['Poppins'] text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['Poppins'] text-3xl md:text-4xl mb-4">
              Хэрэглэгчдийн сэтгэгдэл
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              CareerBloom хэрэглэгчид юу хэлж байна вэ?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-sm mb-4 leading-relaxed">
                      {testimonial.content}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-blue-50/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12 max-w-5xl mx-auto">
            <div>
              <h2 className="font-['Poppins'] text-3xl md:text-4xl mb-2">
                Сүүлийн нийтлэлүүд
              </h2>
              <p className="text-muted-foreground">
                Мэргэжил сонгоход тань туслах зөвлөгөө
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => onNavigate?.("blog")}
              className="border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
            >
              Бүгдийг үзэх
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <BlogCard {...post} onClick={() => onNavigate?.("blog")} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-500 to-blue-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Award className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="font-['Poppins'] text-3xl md:text-4xl text-white mb-4">
              Өөрийн мэргэжлээ олоход бэлэн үү?
            </h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto text-lg">
              Тест өгч эхлээд, таны хувьд хамгийн тохиромжтой мэргэжил, сургуулиа
              олоорой
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="px-8 h-14 text-base"
                onClick={() => onNavigate?.("test")}
              >
                Тест бөглөх
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 h-14 text-base border-2 border-white text-white hover:bg-white/10"
                onClick={() => setShowAIChat(true)}
              >
                <Sparkles className="w-5 h-5 mr-2" />
                AI-төлөвлөгөө авах
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AI Chat Panel */}
      <AIChatPanel isOpen={showAIChat} onClose={() => setShowAIChat(false)} />
    </div>
  );
}
