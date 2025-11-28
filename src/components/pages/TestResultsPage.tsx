import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { RadarChart } from "../career-test/RadarChart";
import { StrengthBar } from "../career-test/StrengthBar";
import { motion } from "motion/react";
import {
  Sparkles,
  TrendingUp,
  Award,
  Target,
  BookOpen,
  ArrowRight,
  Download,
  Share2,
} from "lucide-react";

interface TestResultsPageProps {
  onNavigate?: (page: string) => void;
}

interface CareerMatch {
  title: string;
  match: number;
  description: string;
  skills: string[];
  demand: string;
  salary: string;
  icon: string;
}

export function TestResultsPage({ onNavigate }: TestResultsPageProps) {
  const [loading, setLoading] = useState(true);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    // Simulate AI processing
    setTimeout(() => {
      setLoading(false);
      setTimeout(() => setShowResults(true), 500);
    }, 2000);
  }, []);

  // Mock radar chart data (would be calculated from answers)
  const radarData = [
    { label: "Realistic", value: 65, color: "#3b82f6" },
    { label: "Investigative", value: 82, color: "#3b82f6" },
    { label: "Artistic", value: 55, color: "#3b82f6" },
    { label: "Social", value: 70, color: "#3b82f6" },
    { label: "Enterprising", value: 75, color: "#3b82f6" },
    { label: "Conventional", value: 60, color: "#3b82f6" },
  ];

  const careerMatches: CareerMatch[] = [
    {
      title: "Програм хангамжийн инженер",
      match: 92,
      description:
        "Таны техникийн сонирхол, логик сэтгэлгээ болон шинийг судлах хүсэл энэ мэргэжилд маш тохиромжтой.",
      skills: ["Програмчлал", "Логик бодлого", "Шинэ технологи"],
      demand: "Маш өндөр эрэлттэй (↑ 25% 5 жилд)",
      salary: "₮2.5М - ₮8М сар",
      icon: "💻",
    },
    {
      title: "Өгөгдлийн шинжээч (Data Scientist)",
      match: 88,
      description:
        "Математик, статистик чадвар болон судалгааны сонирхол чинь энэ салбарт давуу тал болно.",
      skills: ["Математик", "Програмчлал", "Дүн шинжилгээ"],
      demand: "Өндөр эрэлттэй (↑ 30% 5 жилд)",
      salary: "₮2М - ₮7М сар",
      icon: "📊",
    },
    {
      title: "Бизнес менежер",
      match: 78,
      description:
        "Манлайлах чадвар болон хүмүүстэй харилцах ур чадвар танд давуу тал өгнө.",
      skills: ["Удирдлага", "Харилцаа", "Бизнес стратеги"],
      demand: "Тогтвортой эрэлттэй (↑ 15% 5 жилд)",
      salary: "₮1.8М - ₮6М сар",
      icon: "💼",
    },
  ];

  const personalityTraits = [
    { label: "Нээлттэй байдал", value: 85, icon: "🌟", color: "#3b82f6" },
    { label: "Эмх цэгцтэй байдал", value: 78, icon: "📋", color: "#8b5cf6" },
    { label: "Нийтэч байдал", value: 70, icon: "👥", color: "#06b6d4" },
    { label: "Санаачилга", value: 82, icon: "🚀", color: "#10b981" },
  ];

  const recommendedMajors = [
    { name: "Компьютерийн ухаан", match: 95 },
    { name: "Програм хангамж", match: 92 },
    { name: "Өгөгдлийн шинжлэх ухаан", match: 88 },
    { name: "Бизнес удирдлага", match: 78 },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50/50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto mb-4"
          />
          <h2 className="font-['Poppins'] text-xl mb-2">
            AI үр дүн шинжилж байна...
          </h2>
          <p className="text-muted-foreground">
            Таны хариултыг боловсруулж, тохирох мэргэжлүүдийг тодорхойлж байна
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50/50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-sm font-semibold mb-4 shadow-lg">
              <Sparkles className="w-4 h-4" />
              Тест амжилттай дууслаа!
            </div>
            <h1 className="font-['Poppins'] mb-4">Таны карьерын үр дүн</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              AI шинжилгээний үндсэн дээр таны хувьд хамгийн тохиромжтой мэргэжлүүдийг
              олж тодорхойлсон байна
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3 justify-center mt-6">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Татаж авах
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Хуваалцах
              </Button>
            </div>
          </motion.div>

          {/* Personality Summary */}
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="mb-8 shadow-lg border-none overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <Award className="w-6 h-6" />
                    </div>
                    <h2 className="font-['Poppins'] text-2xl">
                      Таны зан чанарын профайл
                    </h2>
                  </div>
                  <p className="text-blue-100">
                    Таны хариултын үндсэн дээр бүрдүүлсэн зан чанарын ерөнхий дүгнэлт
                  </p>
                </div>
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-['Poppins'] mb-4">Давуу талууд</h3>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                          <span className="text-xl">✅</span>
                          <div>
                            <p className="font-semibold text-green-900">
                              Логик сэтгэлгээ
                            </p>
                            <p className="text-sm text-green-700">
                              Математик, дүн шинжилгээнд давуу
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                          <span className="text-xl">✅</span>
                          <div>
                            <p className="font-semibold text-green-900">
                              Шинийг судлах
                            </p>
                            <p className="text-sm text-green-700">
                              Технологи, инновацид нээлттэй
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                          <span className="text-xl">✅</span>
                          <div>
                            <p className="font-semibold text-green-900">
                              Удирдлагын чадвар
                            </p>
                            <p className="text-sm text-green-700">
                              Баг манлайлах, зохион байгуулах
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-['Poppins'] mb-4">Хөгжүүлэх талууд</h3>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                          <span className="text-xl">💡</span>
                          <div>
                            <p className="font-semibold text-blue-900">
                              Харилцааны ур чадвар
                            </p>
                            <p className="text-sm text-blue-700">
                              Олон түмэнтэй илтгэл хийх
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                          <span className="text-xl">💡</span>
                          <div>
                            <p className="font-semibold text-blue-900">
                              Уран бүтээлч сэтгэлгээ
                            </p>
                            <p className="text-sm text-blue-700">
                              Дизайн, урлагийн хичээл авах
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-['Poppins'] mb-4">Зан чанарын хэмжүүр</h3>
                    {personalityTraits.map((trait, index) => (
                      <motion.div
                        key={trait.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        <StrengthBar
                          label={trait.label}
                          value={trait.value}
                          color={trait.color}
                          icon={trait.icon}
                        />
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* RIASEC Radar Chart */}
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="mb-8 shadow-lg border-none">
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <h2 className="font-['Poppins'] text-2xl mb-2">
                      Сонирхлын профайл (RIASEC)
                    </h2>
                    <p className="text-muted-foreground">
                      Holland-ийн мэргэжлийн сонголтын онолд үндэслэсэн
                    </p>
                  </div>
                  <RadarChart data={radarData} />
                  <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <span className="font-semibold">Realistic:</span> Техник, гараар
                      хийх
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <span className="font-semibold">Investigative:</span> Судалгаа,
                      шинжлэх
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <span className="font-semibold">Artistic:</span> Бүтээлч, урлаг
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <span className="font-semibold">Social:</span> Хүмүүст тусалах
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <span className="font-semibold">Enterprising:</span> Удирдах,
                      бизнес
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <span className="font-semibold">Conventional:</span> Эмх цэгц,
                      зохион байгуулалт
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Career Matches */}
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-['Poppins'] text-2xl">
                      Танд тохирох топ 3 мэргэжил
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      AI шинжилгээ болон таны хариултад үндэслэсэн
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {careerMatches.map((career, index) => (
                  <motion.div
                    key={career.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                  >
                    <Card
                      className="shadow-lg border-none hover:shadow-xl transition-all cursor-pointer overflow-hidden"
                      style={{
                        borderLeft: `4px solid ${
                          index === 0
                            ? "#3b82f6"
                            : index === 1
                            ? "#8b5cf6"
                            : "#06b6d4"
                        }`,
                      }}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="text-4xl">{career.icon}</div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-['Poppins'] text-xl">
                                {career.title}
                              </h3>
                              <div className="flex items-center gap-2">
                                <div
                                  className="px-3 py-1 rounded-full text-sm font-semibold"
                                  style={{
                                    backgroundColor:
                                      career.match >= 90
                                        ? "#dcfce7"
                                        : career.match >= 80
                                        ? "#dbeafe"
                                        : "#fef3c7",
                                    color:
                                      career.match >= 90
                                        ? "#166534"
                                        : career.match >= 80
                                        ? "#1e40af"
                                        : "#92400e",
                                  }}
                                >
                                  {career.match}% Таарч байна
                                </div>
                              </div>
                            </div>
                            <p className="text-muted-foreground mb-4">
                              {career.description}
                            </p>
                            <div className="grid md:grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="font-semibold mb-1 flex items-center gap-1">
                                  <TrendingUp className="w-4 h-4 text-blue-600" />
                                  Эрэлт хэрэгцээ
                                </p>
                                <p className="text-muted-foreground">{career.demand}</p>
                              </div>
                              <div>
                                <p className="font-semibold mb-1 flex items-center gap-1">
                                  💰 Цалингийн түвшин
                                </p>
                                <p className="text-muted-foreground">{career.salary}</p>
                              </div>
                              <div>
                                <p className="font-semibold mb-1 flex items-center gap-1">
                                  ⚡ Шаардлагатай ур чадвар
                                </p>
                                <div className="flex flex-wrap gap-1">
                                  {career.skills.map((skill) => (
                                    <span
                                      key={skill}
                                      className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Recommended Majors */}
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="mt-8"
            >
              <Card className="shadow-lg border-none">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="font-['Poppins'] text-2xl">
                        Санал болгож буй мэргэжлүүд
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Их дээд сургуульд элсэх боломжтой чиглэлүүд
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {recommendedMajors.map((major, index) => (
                      <motion.div
                        key={major.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1 + index * 0.1 }}
                        className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">{major.name}</span>
                          <span className="text-sm font-semibold text-blue-600">
                            {major.match}%
                          </span>
                        </div>
                        <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${major.match}%` }}
                            transition={{ duration: 1, delay: 1.2 + index * 0.1 }}
                            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-6 flex justify-center">
                    <Button
                      onClick={() => onNavigate?.("universities")}
                      size="lg"
                      className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                    >
                      Сургуулиудыг үзэх
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Action Plan CTA */}
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="mt-8"
            >
              <Card className="shadow-lg border-none bg-gradient-to-r from-blue-500 to-blue-600 text-white overflow-hidden">
                <CardContent className="p-8 relative">
                  <div className="relative z-10">
                    <h2 className="font-['Poppins'] text-2xl mb-3">
                      Элсэлтийн төлөвлөгөө бэлтгэх
                    </h2>
                    <p className="mb-6 text-blue-100">
                      Таны зорилгод хүрэх бүх алхмуудыг дэлгэрэнгүй төлөвлөгөөнд
                      оруулсан байна
                    </p>
                    <Button
                      onClick={() => onNavigate?.("plan")}
                      variant="secondary"
                      size="lg"
                    >
                      Төлөвлөгөө үзэх
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>
                  <div className="absolute top-0 right-0 text-[200px] opacity-10">
                    🎯
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
