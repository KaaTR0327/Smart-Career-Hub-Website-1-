import { Card, CardContent } from "../ui/card";
import { motion } from "motion/react";

interface Option {
  value: number | string;
  label: string;
  emoji?: string;
  description?: string;
}

interface QuestionCardProps {
  question: string;
  options: Option[];
  currentAnswer?: number | string;
  onAnswer: (value: number | string) => void;
  questionNumber: number;
  type: "likert" | "choice" | "scenario";
}

export function QuestionCard({
  question,
  options,
  currentAnswer,
  onAnswer,
  questionNumber,
  type,
}: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card
        className="shadow-xl border-none"
        style={{
          boxShadow:
            "0 10px 40px rgba(59, 130, 246, 0.1), 0 4px 12px rgba(0, 0, 0, 0.05)",
        }}
      >
        <CardContent className="p-8 md:p-12">
          <div className="mb-8">
            <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-semibold mb-6 shadow-lg">
              Асуулт {questionNumber}
            </div>
            <h2 className="font-['Poppins'] text-xl md:text-2xl">{question}</h2>
          </div>

          <div className={type === "choice" ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "space-y-3"}>
            {options.map((option, index) => (
              <motion.button
                key={option.value}
                onClick={() => onAnswer(option.value)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`w-full p-4 rounded-xl border-2 transition-all text-left flex items-center justify-between group relative overflow-hidden ${
                  currentAnswer === option.value
                    ? "border-blue-500 bg-blue-50 shadow-lg scale-105"
                    : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-md"
                }`}
                style={{
                  transform: currentAnswer === option.value ? "translateY(-2px)" : "",
                  boxShadow:
                    currentAnswer === option.value
                      ? "0 8px 24px rgba(59, 130, 246, 0.2)"
                      : "",
                }}
              >
                <div className="flex items-center gap-3 flex-1">
                  {option.emoji && (
                    <span className="text-2xl flex-shrink-0">{option.emoji}</span>
                  )}
                  <div className="flex-1">
                    <span className="font-semibold block">{option.label}</span>
                    {option.description && (
                      <span className="text-xs text-muted-foreground block mt-1">
                        {option.description}
                      </span>
                    )}
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                    currentAnswer === option.value
                      ? "border-blue-500 bg-blue-500"
                      : "border-gray-300 group-hover:border-blue-400"
                  }`}
                >
                  {currentAnswer === option.value && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-3 h-3 rounded-full bg-white"
                    />
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
