import { useState } from "react";
import { MessageCircle, X, Sparkles, HelpCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";

interface AIAssistantProps {
  currentQuestion: string;
  questionType: string;
}

export function AIAssistant({ currentQuestion, questionType }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);

  const getAIResponse = () => {
    // AI responses based on question type
    const responses = {
      personality: "Энэ асуулт таны зан чанар, хандлагыг тодорхойлоход туслана. Өөрийнхөө хувьд хамгийн тохирох хариултыг сонгоорой.",
      interests: "Энэ асуулт таны сонирхол, хобби, таалагддаг үйл ажиллагааг олж мэдэхэд чиглэсэн байна.",
      workstyle: "Ажлын орчин, арга барил таны ажлын үр дүнд ихээхэн нөлөөлдөг. Өөрт илүү тохирохыг сонгоорой.",
      scenario: "Энэ нөхцөл байдалд өөрийгөө төсөөлж, хамгийн их сонирхож буй сонголтоо хийгээрэй.",
      strength: "Өөрийнхөө давуу тал, ур чадвараа тодорхойлох нь чухал. Амархан өгөгддөг зүйлээ сонгоорой.",
    };

    return responses[questionType as keyof typeof responses] || responses.personality;
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        style={{
          boxShadow: "0 0 20px rgba(59, 130, 246, 0.4), 0 4px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6 animate-pulse" />
        )}
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
      </button>

      {/* AI Assistant Panel */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 z-50 w-80 shadow-2xl border-blue-200 animate-in slide-in-from-bottom-4 duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-['Poppins'] text-sm">AI Карьер Зөвлөх</h3>
                <p className="text-xs text-muted-foreground">Танд туслахад бэлэн байна</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                <div className="flex gap-2 items-start">
                  <HelpCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-blue-900">{getAIResponse()}</p>
                </div>
              </div>

              <div className="space-y-2">
                <button className="w-full text-left p-2 rounded-lg hover:bg-secondary transition-colors text-sm">
                  💡 Жишээ харуулах
                </button>
                <button className="w-full text-left p-2 rounded-lg hover:bg-secondary transition-colors text-sm">
                  🎯 Энэ асуулт яагаад чухал вэ?
                </button>
                <button className="w-full text-left p-2 rounded-lg hover:bg-secondary transition-colors text-sm">
                  📊 Үр дүн дээр ямар нөлөөтэй вэ?
                </button>
              </div>

              <div className="pt-3 border-t">
                <p className="text-xs text-muted-foreground text-center">
                  AI зөвлөгөө нь танд илүү сайн хариулт өгөхөд туслана
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
