import { useState } from "react";
import { BlogCard } from "../BlogCard";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent } from "../ui/card";
import { Tag } from "../Tag";
import { Search, TrendingUp } from "lucide-react";

interface BlogPageProps {
  onNavigate?: (page: string) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const blogPosts = [
    {
      title: "Програмчлалын мэргэжил сонирхож байна уу?",
      excerpt:
        "Программ хангамжийн инженер болохын тулд ямар ур чадвар хэрэгтэйг судалцгаая. Python, JavaScript гэх мэт хэлнүүдийг эзэмших, логик сэтгэлгээг хөгжүүлэх...",
      author: "Баттулга",
      date: "2025-11-10",
      tags: ["IT", "Мэргэжил"],
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop",
    },
    {
      title: "Тэтгэлэгтэй суралцах боломжууд",
      excerpt:
        "Монголын их сургуулиудын тэтгэлгийн мэдээлэл болон хэрхэн түүнийг авах тухай зөвлөгөө. Шалгуур үзүүлэлт, хэрхэн бэлдэх талаар...",
      author: "Ууганбаяр",
      date: "2025-11-08",
      tags: ["Тэтгэлэг", "Санхүү"],
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop",
    },
    {
      title: "ЭЕШ-д бэлдэх 5 зөвлөмж",
      excerpt:
        "ЭЕШ-ийн шалгалтад өндөр оноо авахад тань туслах практик зөвлөгөөнүүд. Төлөвлөлт хийх, систематик судлах арга барил...",
      author: "Сэргэлэн",
      date: "2025-11-05",
      tags: ["ЭЕШ", "Сургалт"],
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop",
    },
    {
      title: "Эмнэлгийн мэргэжил - Амьдрал аврах ажил",
      excerpt:
        "Эмч болох замдаа юу анхаарах хэрэгтэй вэ? Эмнэлгийн их сургуулиудад элсэх шаардлага, биологи, хими судлах чухал...",
      author: "Намуунаа",
      date: "2025-11-02",
      tags: ["Эмнэлэг", "Мэргэжил"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
    },
    {
      title: "Инженер мэргэжлийн ирээдүй",
      excerpt:
        "Инженерчлэлийн салбар хөгжиж байна. Барилга, цахилгаан, механик инженерүүдэд ирээдүйд хэрэгтэй...",
      author: "Төмөрбаатар",
      date: "2025-10-28",
      tags: ["Инженерчлэл", "Карьер"],
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=600&fit=crop",
    },
    {
      title: "Бизнесийн мэргэжил сонгох нь",
      excerpt:
        "Менежмент, маркетинг, санхүү - бизнесийн мэргэжлүүд ямар онцлогтой вэ? Ямар төрлийн хүмүүст тохиромжтой...",
      author: "Болормаа",
      date: "2025-10-25",
      tags: ["Бизнес", "Мэргэжил"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    },
    {
      title: "Гадаадад суралцах боломж",
      excerpt:
        "Олон улсын их сургуулиудын тэтгэлэг, элсэлтийн шаардлага. IELTS, TOEFL-ийн бэлтгэл, мөнгөн тусламж хүсэх...",
      author: "Ариунаа",
      date: "2025-10-20",
      tags: ["Олон улс", "Тэтгэлэг"],
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=600&fit=crop",
    },
    {
      title: "Хууль зүйн мэргэжил - Шударга ёсыг хамгаалах",
      excerpt:
        "Хуульч болох замдаа юу мэдэх хэрэгтэй вэ? Хууль зүйн их сургуулиуд, суралцах хугацаа, ажлын байрны боломж...",
      author: "Ганзориг",
      date: "2025-10-15",
      tags: ["Хууль зүй", "Карьер"],
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop",
    },
    {
      title: "Сэтгэл зүйч мэргэжилтэн болох",
      excerpt:
        "Хүмүүст туслах, сэтгэл зүйн дэмжлэг үзүүлэх мэргэжил. Суралцах хугацаа, шаардлагатай ур чадварууд...",
      author: "Сарангэрэл",
      date: "2025-10-10",
      tags: ["Сэтгэл зүй", "Эрүүл мэнд"],
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop",
    },
  ];

  const popularTags = [
    "IT",
    "Мэргэжил",
    "ЭЕШ",
    "Тэтгэлэг",
    "Карьер",
    "Сургалт",
    "Эмнэлэг",
    "Инженерчлэл",
  ];

  const trendingPosts = [
    { title: "Програмчлалын мэргэжил сонирхож байна уу?", views: "2,345" },
    { title: "ЭЕШ-д бэлдэх 5 зөвлөмж", views: "1,892" },
    { title: "Тэтгэлэгтэй суралцах боломжууд", views: "1,654" },
  ];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-['Poppins'] mb-4">Зөвлөгөө & Нийтлэл</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Мэргэжил сонгох, их сургуульд элсэх талаар туршлага, мэдлэг хуваалцъя
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Нийтлэл хайх..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts.map((post, index) => (
                <BlogCard key={index} {...post} />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* CTA Card */}
            <Card className="bg-gradient-to-br from-primary to-[#7E22CE] border-none">
              <CardContent className="p-6 text-center">
                <h3 className="font-['Poppins'] text-white mb-2">
                  Туршлагаа хуваалцъя
                </h3>
                <p className="text-white/90 text-sm mb-4">
                  Та ч өөрийн туршлагаа бусад сурагчидтай хуваалцаарай
                </p>
                <Button variant="secondary" className="w-full">
                  Нийтлэл бичих
                </Button>
              </CardContent>
            </Card>

            {/* Popular Tags */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-['Poppins'] mb-4">Алдартай сэдвүүд</h3>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag, index) => (
                    <Tag key={index} variant="pink">
                      {tag}
                    </Tag>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Trending Posts */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="font-['Poppins']">Эрэлттэй нийтлэлүүд</h3>
                </div>
                <div className="space-y-4">
                  {trendingPosts.map((post, index) => (
                    <button
                      key={index}
                      className="w-full text-left p-3 rounded-lg hover:bg-secondary/50 transition-colors group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-semibold">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                            {post.title}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {post.views} үзэлт
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
