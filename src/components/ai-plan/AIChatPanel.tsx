import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { motion, AnimatePresence } from "motion/react";
import {
  Send,
  Sparkles,
  X,
  Download,
  Share2,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  plan?: Plan;
}

interface Plan {
  summary: string;
  timeline: {
    month: string;
    milestone: string;
    status: "pending" | "completed";
  }[];
  weeklyPlan: {
    subject: string;
    hours: number;
    tasks: string[];
  }[];
  documents: {
    name: string;
    deadline: string;
    completed: boolean;
  }[];
  resources: {
    title: string;
    type: string;
    url: string;
    verified: boolean;
  }[];
  sources: string[];
}

interface AIChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AIChatPanel({ isOpen, onClose }: AIChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Сайн байна уу! Би таны элсэлтийн төлөвлөгөө гаргахад туслах AI зөвлөх. Та надад хэлээрэй:\n\n• Зорилтот сургууль\n• Зорилтот мэргэжил\n• Одоогийн оноонууд\n• Хичнээн сар бэлдэх вэ?\n\nЖишээ: 'Би МУИС-ийн Компьютерийн Ухаан сонгож байна, одоо Math 580, English 620, 6 сар байна.'",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickChips = [
    "6 сарын төлөвлөгөө",
    "12 сарын төлөвлөгөө",
    "Math 650+ болгох",
    "Жишээ: МУИС - Инженер",
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const generateMockPlan = (): Plan => {
    return {
      summary:
        "Танд зориулсан 6 сарын төлөвлөгөө: Математик 580 → 650+ (7 хоногт 8-10 цаг), Англи 620 → 650+ (өдөрт 30 мин). Амжилттай хэрэгжүүлбэл зорилгодоо хүрнэ.",
      timeline: [
        { month: "1-р сар", milestone: "Үндсэн суурь хөтөлбөр", status: "pending" },
        { month: "2-р сар", milestone: "Практик бодлого (100+)", status: "pending" },
        { month: "3-р сар", milestone: "Mock exam #1", status: "pending" },
        { month: "4-р сар", milestone: "Сул талаа хөгжүүлэх", status: "pending" },
        { month: "5-р сар", milestone: "Mock exam #2", status: "pending" },
        { month: "6-р сар", milestone: "Эцсийн бэлтгэл + баримт", status: "pending" },
      ],
      weeklyPlan: [
        {
          subject: "Математик",
          hours: 10,
          tasks: [
            "Algebra (3 цаг)",
            "Geometry (3 цаг)",
            "Бодлого бодох (4 цаг)",
          ],
        },
        {
          subject: "Англи хэл",
          hours: 4,
          tasks: ["Reading (2 цаг)", "Listening (1 цаг)", "Vocabulary (1 цаг)"],
        },
        {
          subject: "Бусад",
          hours: 3,
          tasks: ["Physics эргэн харах", "Амралт"],
        },
      ],
      documents: [
        { name: "Transcript (Үнэлгээний хуудас)", deadline: "5-р сарын 15", completed: false },
        { name: "Зөвлөмжийн захидал", deadline: "5-р сарын 20", completed: false },
        { name: "Анкет материал", deadline: "6-р сарын 1", completed: false },
        { name: "Зураг, бичиг баримт", deadline: "6-р сарын 10", completed: false },
      ],
      resources: [
        {
          title: "Khan Academy - Algebra",
          type: "Видео курс",
          url: "https://www.khanacademy.org",
          verified: true,
        },
        {
          title: "МУИС элсэлтийн шаардлага",
          type: "Албан ёсны эх сурвалж",
          url: "#",
          verified: true,
        },
        {
          title: "ЭЕШ-ийн жишиг тест",
          type: "Practice тест",
          url: "#",
          verified: false,
        },
      ],
      sources: [
        "МУИС элсэлтийн хуудас (официал)",
        "ЭЕШ стандарт шаардлага 2025",
      ],
    };
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const plan = generateMockPlan();
      const assistantMessage: Message = {
        role: "assistant",
        content: plan.summary,
        plan,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const handleQuickChip = (chip: string) => {
    setInput(chip);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-['Poppins'] text-white text-lg">
                AI Төлөвлөгөө Зөвлөх
              </h3>
              <p className="text-xs text-blue-100">Танд тусалж байна...</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
            >
              <Download className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
            >
              <Share2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-blue-50/30 to-white">
          {messages.map((message, index) => (
            <div key={index}>
              <div
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-4 ${
                    message.role === "user"
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                      : "bg-white border border-gray-200 shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>

              {/* Plan Display */}
              {message.plan && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 space-y-4"
                >
                  {/* Timeline */}
                  <Card className="border-blue-200">
                    <CardContent className="p-4">
                      <h4 className="font-['Poppins'] mb-3 flex items-center gap-2">
                        📅 Хугацааны шугам
                      </h4>
                      <div className="space-y-2">
                        {message.plan.timeline.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 transition-colors"
                          >
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                item.status === "completed"
                                  ? "bg-green-100 text-green-600"
                                  : "bg-blue-100 text-blue-600"
                              }`}
                            >
                              {item.status === "completed" ? (
                                <CheckCircle2 className="w-5 h-5" />
                              ) : (
                                <span className="text-sm font-semibold">{i + 1}</span>
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-sm">{item.month}</p>
                              <p className="text-xs text-muted-foreground">
                                {item.milestone}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Weekly Plan */}
                  <Card className="border-blue-200">
                    <CardContent className="p-4">
                      <h4 className="font-['Poppins'] mb-3 flex items-center gap-2">
                        📚 Долоо хоногийн хуваарь
                      </h4>
                      <div className="space-y-3">
                        {message.plan.weeklyPlan.map((subject, i) => (
                          <div key={i} className="border-l-4 border-blue-500 pl-3">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-semibold">{subject.subject}</p>
                              <span className="text-sm text-blue-600 font-semibold">
                                {subject.hours} цаг/7 хоног
                              </span>
                            </div>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {subject.tasks.map((task, j) => (
                                <li key={j}>• {task}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Documents Checklist */}
                  <Card className="border-blue-200">
                    <CardContent className="p-4">
                      <h4 className="font-['Poppins'] mb-3 flex items-center gap-2">
                        📋 Шаардлагатай баримт бичиг
                      </h4>
                      <div className="space-y-2">
                        {message.plan.documents.map((doc, i) => (
                          <label
                            key={i}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={doc.completed}
                              className="w-5 h-5 text-blue-600 rounded"
                              onChange={() => {}}
                            />
                            <div className="flex-1">
                              <p className="text-sm font-semibold">{doc.name}</p>
                              <p className="text-xs text-muted-foreground">
                                Deadline: {doc.deadline}
                              </p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Resources */}
                  <Card className="border-blue-200">
                    <CardContent className="p-4">
                      <h4 className="font-['Poppins'] mb-3 flex items-center gap-2">
                        🔗 Эх сурвалж & материал
                      </h4>
                      <div className="space-y-2">
                        {message.plan.resources.map((resource, i) => (
                          <a
                            key={i}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 transition-colors border border-gray-200"
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-semibold">
                                  {resource.title}
                                </p>
                                {resource.verified && (
                                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                                    ✓ Verified
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground">
                                {resource.type}
                              </p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-blue-600" />
                          </a>
                        ))}
                      </div>
                      <div className="mt-3 pt-3 border-t">
                        <p className="text-xs text-muted-foreground">
                          Эх сурвалж: {message.plan.sources.join(", ")}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 rounded-2xl p-4">
                <div className="flex gap-2">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                    className="w-2 h-2 bg-blue-500 rounded-full"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                    className="w-2 h-2 bg-blue-500 rounded-full"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                    className="w-2 h-2 bg-blue-500 rounded-full"
                  />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Chips */}
        {messages.length <= 1 && (
          <div className="px-6 pb-3">
            <div className="flex flex-wrap gap-2">
              {quickChips.map((chip, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickChip(chip)}
                  className="px-3 py-1.5 text-sm bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t bg-white">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Танд хэрхэн туслах вэ? (жишээ: 6 сарын төлөвлөгөө гаргаад өгөөч)"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim()}
              className="px-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            AI нь албан ёсны их сургуулийн шаардлагыг ашиглаж төлөвлөгөө гаргана
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
