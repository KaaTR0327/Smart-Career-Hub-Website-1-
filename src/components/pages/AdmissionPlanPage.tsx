import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { TimelineItem } from "../TimelineItem";
import { Checkbox } from "../ui/checkbox";
import { Progress } from "../ui/progress";
import { Target, BookOpen, FileText, Award } from "lucide-react";

interface AdmissionPlanPageProps {
  onNavigate?: (page: string) => void;
}

export function AdmissionPlanPage({ onNavigate }: AdmissionPlanPageProps) {
  const milestones = [
    {
      title: "Математикийн онооны зорилго",
      description: "650+ оноо авах зорилт тавих",
      date: "Одоо - 3 сарын дараа",
      completed: true,
    },
    {
      title: "Англи хэлний онооны зорилго",
      description: "650+ оноо авах зорилт тавих",
      date: "Одоо - 4 сарын дараа",
      completed: true,
    },
    {
      title: "ЭЕШ-ийн бэлтгэл эхлүүлэх",
      description: "Бэлтгэл хичээлд суух, даалгавар хийх",
      date: "5 сарын дараа",
      completed: false,
    },
    {
      title: "Их сургууль сонгох",
      description: "3-5 их сургууль сонгож, шаардлагыг судлах",
      date: "6 сарын дараа",
      completed: false,
    },
    {
      title: "ЭЕШ-ийн шалгалт өгөх",
      description: "Шалгалтад сайн бэлтгэлтэй орж, оноо авах",
      date: "8 сарын дараа",
      completed: false,
    },
    {
      title: "Их сургуульд элсэх",
      description: "Үр дүнгээр их сургуульд элсэх",
      date: "9 сарын дараа",
      completed: false,
    },
  ];

  const checklist = [
    { id: 1, task: "Математикийн бэлтгэл ном авах", done: true },
    { id: 2, task: "Англи хэлний курст бүртгүүлэх", done: true },
    { id: 3, task: "Их сургуулийн жагсаалт гаргах", done: false },
    { id: 4, task: "ЭЕШ-ийн өмнөх оны даалгаварууд бодох", done: false },
    { id: 5, task: "Тэтгэлгийн боломжуудыг судлах", done: false },
    { id: 6, task: "Их сургуульд зочлох", done: false },
  ];

  const resources = [
    {
      title: "ЭЕШ-ийн даалгавар",
      description: "2020-2024 оны ЭЕШ-ийн даалгаварууд",
      icon: FileText,
    },
    {
      title: "Математикийн бэлтгэл",
      description: "Математик сайжруулах материал",
      icon: BookOpen,
    },
    {
      title: "Тэтгэлгийн мэдээлэл",
      description: "Их сургуулиудын тэтгэлгийн мэдээлэл",
      icon: Award,
    },
  ];

  const completedTasks = checklist.filter((item) => item.done).length;
  const progressPercentage = (completedTasks / checklist.length) * 100;

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-['Poppins'] mb-3">
              Их сургуульд орохын төлөвлөгөө
            </h1>
            <p className="text-muted-foreground">
              Алхам алхмаар явж, зорилгодоо хүрцгээе
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Timeline */}
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Target className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-['Poppins']">Хугацааны шугам</h2>
                  </div>

                  <div className="space-y-2">
                    {milestones.map((milestone, index) => (
                      <TimelineItem
                        key={index}
                        {...milestone}
                        isLast={index === milestones.length - 1}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Score Targets */}
              <Card className="border-primary/20">
                <CardContent className="p-8">
                  <h3 className="font-['Poppins'] mb-6">Оноо зорилгууд</h3>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold">Математик</span>
                        <span className="text-primary font-semibold">650+</span>
                      </div>
                      <Progress value={70} className="h-3" />
                      <p className="text-sm text-muted-foreground mt-1">
                        Одоогийн: 455 → Зорилго: 650
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold">Англи хэл</span>
                        <span className="text-primary font-semibold">650+</span>
                      </div>
                      <Progress value={60} className="h-3" />
                      <p className="text-sm text-muted-foreground mt-1">
                        Одоогийн: 390 → Зорилго: 650
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold">Монгол хэл</span>
                        <span className="text-primary font-semibold">600+</span>
                      </div>
                      <Progress value={80} className="h-3" />
                      <p className="text-sm text-muted-foreground mt-1">
                        Одоогийн: 480 → Зорилго: 600
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Checklist */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-['Poppins'] mb-4">Хийх ажлууд</h3>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Явц</span>
                      <span className="font-semibold text-primary">
                        {completedTasks}/{checklist.length}
                      </span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    {checklist.map((item) => (
                      <div key={item.id} className="flex items-start gap-3">
                        <Checkbox
                          id={`task-${item.id}`}
                          checked={item.done}
                          className="mt-1"
                        />
                        <label
                          htmlFor={`task-${item.id}`}
                          className={`text-sm cursor-pointer flex-1 ${
                            item.done
                              ? "line-through text-muted-foreground"
                              : ""
                          }`}
                        >
                          {item.task}
                        </label>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Resources */}
              <Card className="bg-secondary/30">
                <CardContent className="p-6">
                  <h3 className="font-['Poppins'] mb-4">Хэрэгтэй материал</h3>

                  <div className="space-y-3">
                    {resources.map((resource, index) => (
                      <button
                        key={index}
                        className="w-full p-3 rounded-xl bg-background hover:bg-secondary/50 transition-colors text-left group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <resource.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-sm group-hover:text-primary transition-colors">
                              {resource.title}
                            </div>
                            <div className="text-xs text-muted-foreground mt-0.5">
                              {resource.description}
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="bg-gradient-to-br from-primary to-[#7E22CE] border-none">
                <CardContent className="p-6 text-center">
                  <Award className="w-10 h-10 text-white mx-auto mb-3" />
                  <h4 className="font-['Poppins'] text-white mb-2">
                    Их сургууль сонгох уу?
                  </h4>
                  <p className="text-white/90 text-sm mb-4">
                    Танд тохирох сургуулиудыг харцгаая
                  </p>
                  <Button
                    variant="secondary"
                    className="w-full"
                    onClick={() => onNavigate?.("universities")}
                  >
                    Сургуулиуд үзэх
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
