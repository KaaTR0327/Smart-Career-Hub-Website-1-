import { useState } from "react";
import { RIASECTest } from "../ai-recommendation/RIASECTest";
import { MBTITest } from "../ai-recommendation/MBTITest";
import { ResultsDisplay } from "../ai-recommendation/ResultsDisplay";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Sparkles, Check } from "lucide-react";

interface AIRecommendationPageProps {
  onNavigate?: (page: string) => void;
}

type TestStage = "welcome" | "riasec" | "mbti" | "results";

export function AIRecommendationPage({ onNavigate }: AIRecommendationPageProps) {
  const [stage, setStage] = useState<TestStage>("welcome");
  const [riasecScores, setRiasecScores] = useState<Record<string, number>>({});
  const [mbtiType, setMbtiType] = useState<string>("");

  const handleRIASECComplete = (scores: Record<string, number>) => {
    setRiasecScores(scores);
    setStage("mbti");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMBTIComplete = (type: string) => {
    setMbtiType(type);
    setStage("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setStage("welcome");
    setRiasecScores({});
    setMbtiType("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderContent = () => {
    switch (stage) {
      case "welcome":
        return <WelcomeScreen onStart={() => setStage("riasec")} />;
      case "riasec":
        return <RIASECTest onComplete={handleRIASECComplete} />;
      case "mbti":
        return <MBTITest onComplete={handleMBTIComplete} />;
      case "results":
        return (
          <ResultsDisplay 
            riasecScores={riasecScores} 
            mbtiType={mbtiType}
            onReset={handleReset}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-secondary/20 to-white py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Progress Indicator */}
        {stage !== "welcome" && (
          <div className="mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              {["riasec", "mbti", "results"].map((s, idx) => (
                <div key={s} className="flex items-center">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      stage === s 
                        ? "bg-gradient-to-r from-primary to-accent text-white scale-110" 
                        : ["riasec", "mbti", "results"].indexOf(stage) > idx
                        ? "bg-primary text-white"
                        : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {["riasec", "mbti", "results"].indexOf(stage) > idx ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <span>{idx + 1}</span>
                    )}
                  </div>
                  {idx < 2 && (
                    <div 
                      className={`w-16 h-1 mx-2 transition-all ${
                        ["riasec", "mbti", "results"].indexOf(stage) > idx
                          ? "bg-primary"
                          : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-4 text-sm">
              <span className={stage === "riasec" ? "text-primary" : "text-muted-foreground"}>
                RIASEC Test
              </span>
              <span className={stage === "mbti" ? "text-primary" : "text-muted-foreground"}>
                MBTI Test
              </span>
              <span className={stage === "results" ? "text-primary" : "text-muted-foreground"}>
                Results
              </span>
            </div>
          </div>
        )}

        {/* Main Content */}
        {renderContent()}
      </div>
    </div>
  );
}

function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="text-center space-y-8 py-12">
      {/* Hero Section */}
      <div className="space-y-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent mb-4">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <h1 className="font-['Poppins'] text-primary">
          AI Major Recommendation System
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Хиймэл оюун ухаанд суурилсан системээр таны зан чанар, сонирхлыг үндэслэн хамгийн тохирох мэргэжлүүдийг санал болгоно
        </p>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        <Card className="p-6 text-left">
          <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
            <span className="text-2xl">📊</span>
          </div>
          <h3 className="font-['Poppins'] mb-2">RIASEC Personality Test</h3>
          <p className="text-sm text-muted-foreground">
            6 категорийн 30 асуултаар таны хувийн шинж чанарыг тодорхойлно
          </p>
        </Card>

        <Card className="p-6 text-left">
          <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
            <span className="text-2xl">🧠</span>
          </div>
          <h3 className="font-['Poppins'] mb-2">MBTI Type Analysis</h3>
          <p className="text-sm text-muted-foreground">
            32 асуултаар таны сэтгэлгээний хэв маягийг тодорхойлно
          </p>
        </Card>

        <Card className="p-6 text-left">
          <div className="w-12 h-12 rounded-lg bg-pink-500/10 flex items-center justify-center mb-4">
            <span className="text-2xl">🎯</span>
          </div>
          <h3 className="font-['Poppins'] mb-2">Top 10 Recommendations</h3>
          <p className="text-sm text-muted-foreground">
            Таны шинж чанарт хамгийн тохирох 10 мэргэжлийг санал болгоно
          </p>
        </Card>

        <Card className="p-6 text-left">
          <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
            <span className="text-2xl">🏛️</span>
          </div>
          <h3 className="font-['Poppins'] mb-2">University Matching</h3>
          <p className="text-sm text-muted-foreground">
            Монголын их сургуулиуд болон элсэлтийн шаардлагатай холбоно
          </p>
        </Card>
      </div>

      {/* What You'll Get */}
      <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 max-w-3xl mx-auto">
        <h3 className="font-['Poppins'] mb-4">Та юу мэдэх вэ?</h3>
        <div className="grid md:grid-cols-2 gap-4 text-left">
          <div className="flex items-start gap-3">
            <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm">Таны RIASEC код болон MBTI төрөл</span>
          </div>
          <div className="flex items-start gap-3">
            <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm">Топ 10 тохирох мэргэжил (Fit Score-тай)</span>
          </div>
          <div className="flex items-start gap-3">
            <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm">Мэргэжил бүрийн давуу болон сул талууд</span>
          </div>
          <div className="flex items-start gap-3">
            <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm">Тохирох их сургуулиуд болон босго оноо</span>
          </div>
          <div className="flex items-start gap-3">
            <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm">Монголд карьерын замнал</span>
          </div>
          <div className="flex items-start gap-3">
            <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm">Яагаад энэ мэргэжил танд тохирч байна</span>
          </div>
        </div>
      </Card>

      {/* CTA */}
      <div className="space-y-4">
        <Button
          onClick={onStart}
          size="lg"
          className="bg-gradient-to-r from-primary to-accent hover:from-primary-dark hover:to-accent text-white px-12"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          Start AI Recommendation Test
        </Button>
        <p className="text-sm text-muted-foreground">
          Тестыг бөглөхөд ойролцоогоор 15-20 минут шаардагдана
        </p>
      </div>
    </div>
  );
}
