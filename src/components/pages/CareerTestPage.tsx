import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { ArrowLeft, ArrowRight, Save } from "lucide-react";
import { QuestionCard } from "../career-test/QuestionCard";
import { ProgressBar } from "../career-test/ProgressBar";
import { AIAssistant } from "../career-test/AIAssistant";
import { careerTestQuestions } from "../../data/careerTestQuestions";
import { motion } from "motion/react";

interface CareerTestPageProps {
  onNavigate?: (page: string) => void;
  onComplete?: (answers: Record<number, number | string>) => void;
}

export function CareerTestPage({ onNavigate, onComplete }: CareerTestPageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number | string>>({});
  const [saved, setSaved] = useState(false);

  const questions = careerTestQuestions;
  const currentQ = questions[currentQuestion];
  const isLastQuestion = currentQuestion === questions.length - 1;
  const currentAnswer = answers[currentQ.id];

  // Auto-save functionality
  useEffect(() => {
    const timer = setTimeout(() => {
      if (Object.keys(answers).length > 0) {
        localStorage.setItem("careerTestAnswers", JSON.stringify(answers));
        localStorage.setItem("careerTestProgress", currentQuestion.toString());
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [answers, currentQuestion]);

  // Load saved progress
  useEffect(() => {
    const savedAnswers = localStorage.getItem("careerTestAnswers");
    const savedProgress = localStorage.getItem("careerTestProgress");
    
    if (savedAnswers) {
      setAnswers(JSON.parse(savedAnswers));
    }
    if (savedProgress) {
      setCurrentQuestion(parseInt(savedProgress));
    }
  }, []);

  const handleAnswer = (value: number | string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: value,
    }));
  };

  const handleNext = () => {
    if (isLastQuestion) {
      // Save final results and navigate
      localStorage.setItem("careerTestResults", JSON.stringify(answers));
      onComplete?.(answers);
      onNavigate?.("results");
    } else {
      setCurrentQuestion((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      onNavigate?.("home");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50/50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
              Ухаалаг Мэргэжлийн Тест
            </div>
            <h1 className="font-['Poppins'] mb-3 bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
              Танд тохирох карьер олоход туслана
            </h1>
            <p className="text-muted-foreground">
              15 минут — 20 асуулт. AI зөвлөгөө болон үр дүнгийн дүн шинжилгээ.
            </p>

            {/* Auto-save indicator */}
            {saved && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2 mt-4 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs"
              >
                <Save className="w-3 h-3" />
                Автоматаар хадгалагдлаа
              </motion.div>
            )}
          </motion.div>

          {/* Progress Bar */}
          <ProgressBar current={currentQuestion + 1} total={questions.length} />

          {/* Question Card */}
          <QuestionCard
            question={currentQ.question}
            options={currentQ.options}
            currentAnswer={currentAnswer}
            onAnswer={handleAnswer}
            questionNumber={currentQuestion + 1}
            type={currentQ.type}
          />

          {/* Navigation Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex gap-4 mt-8"
          >
            <Button
              variant="outline"
              size="lg"
              onClick={handleBack}
              className="flex-1 h-12 text-base border-2 hover:border-blue-300 hover:bg-blue-50"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              {currentQuestion === 0 ? "Буцах" : "Өмнөх"}
            </Button>
            <Button
              size="lg"
              onClick={handleNext}
              disabled={!currentAnswer}
              className="flex-1 h-12 text-base bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                boxShadow: currentAnswer
                  ? "0 4px 12px rgba(59, 130, 246, 0.3)"
                  : "",
              }}
            >
              {isLastQuestion ? "Үр дүн харах" : "Дараах"}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>

          {/* Question Type Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center mt-6 text-sm text-muted-foreground"
          >
            {currentQ.category === "personality" && "🧠 Зан чанар үнэлгээ"}
            {currentQ.category === "interests" && "🎯 Сонирхлын чиглэл"}
            {currentQ.category === "workstyle" && "💼 Ажлын хэв маяг"}
            {currentQ.category === "approach" && "🔍 Асуудал шийдвэрлэх арга"}
            {currentQ.category === "skills" && "⚡ Давуу тал таних"}
            {currentQ.category === "values" && "💎 Үнэт зүйлс"}
            {currentQ.category === "learning" && "📚 Суралцах арга"}
            {currentQ.category === "goals" && "🎓 Карьерын зорилт"}
          </motion.div>
        </div>
      </div>

      {/* AI Assistant */}
      <AIAssistant
        currentQuestion={currentQ.question}
        questionType={currentQ.category}
      />
    </div>
  );
}
