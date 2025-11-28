import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import { useState } from "react";

const mbtiQuestions = {
  EI: [
    { question: "Би олон хүнтэй цуг байхад эрч хүч авдаг", reverse: false },
    { question: "Би ганцаараа байхдаа эрч хүчээ сэргээдэг", reverse: true },
    { question: "Би танил бус хүмүүстэй амархан найзалдаг", reverse: false },
    { question: "Би хамт олонд байхаас илүү ганцаараа байх дуртай", reverse: true },
    { question: "Би санаагаа бусадтай хуваалцах дуртай", reverse: false },
    { question: "Би санаагаа эхлээд өөртөө боддог", reverse: true },
    { question: "Би идэвхтэй, хөдөлгөөнтэй ажил дуртай", reverse: false },
    { question: "Би тайван, ганцаардсан орчинд ажиллах дуртай", reverse: true }
  ],
  SN: [
    { question: "Би практик, бодит зүйлд анхаардаг", reverse: true },
    { question: "Би ирээдүй, боломжид анхаардаг", reverse: false },
    { question: "Би дэлгэрэнгүй мэдээлэл цуглуулах дуртай", reverse: true },
    { question: "Би том дүр төрх, утга агуулга анхаардаг", reverse: false },
    { question: "Би туршлага, баримтад тулгуурладаг", reverse: true },
    { question: "Би санаа, төсөөлөлд тулгуурладаг", reverse: false },
    { question: "Би баттай, тодорхой мэдээлэл дуртай", reverse: true },
    { question: "Би шинэ боломж, санаа олох дуртай", reverse: false }
  ],
  TF: [
    { question: "Би шийдвэр гаргахдаа логик ашигладаг", reverse: false },
    { question: "Би шийдвэр гаргахдаа сэтгэл хөдлөлөө анхаардаг", reverse: true },
    { question: "Би үнэн зөв байдалд чухалчилдаг", reverse: false },
    { question: "Би хүмүүсийн мэдрэмжид чухалчилдаг", reverse: true },
    { question: "Би шүүмжлэл шинжилгээ өгөх дуртай", reverse: false },
    { question: "Би бусдыг дэмжих, магтах дуртай", reverse: true },
    { question: "Би үр дүнд төвлөрдөг", reverse: false },
    { question: "Би хүмүүсийн харилцаанд төвлөрдөг", reverse: true }
  ],
  JP: [
    { question: "Би төлөвлөгөөт, зохион байгуулалттай ажилладаг", reverse: false },
    { question: "Би уян хатан, аль болох нээлттэй байдаг", reverse: true },
    { question: "Би цагаа урьдчилан төлөвлөдөг", reverse: false },
    { question: "Би аль болох хожуу төлөвлөдөг", reverse: true },
    { question: "Би ажлаа эхлээд дуусгах дуртай", reverse: false },
    { question: "Би сонголт нээлттэй байлгах дуртай", reverse: true },
    { question: "Би дүрэм журам дагаж ажилладаг", reverse: false },
    { question: "Би тохиолдлын дагуу шийдэх дуртай", reverse: true }
  ]
};

const categories = [
  { code: "EI", name: "Extroversion (E) vs Introversion (I)", description: "Энерги авах арга" },
  { code: "SN", name: "Sensing (S) vs Intuition (N)", description: "Мэдээлэл авах арга" },
  { code: "TF", name: "Thinking (T) vs Feeling (F)", description: "Шийдвэр гаргах арга" },
  { code: "JP", name: "Judging (J) vs Perceiving (P)", description: "Амьдралын хандлага" }
];

interface MBTITestProps {
  onComplete: (mbtiType: string) => void;
}

export function MBTITest({ onComplete }: MBTITestProps) {
  const [answers, setAnswers] = useState<Record<string, number[]>>({
    EI: Array(8).fill(0),
    SN: Array(8).fill(0),
    TF: Array(8).fill(0),
    JP: Array(8).fill(0)
  });

  const handleAnswer = (category: string, questionIndex: number, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [category]: prev[category].map((val, idx) => idx === questionIndex ? value : val)
    }));
  };

  const calculateMBTI = () => {
    let mbtiType = "";
    
    Object.keys(mbtiQuestions).forEach(category => {
      const questions = mbtiQuestions[category as keyof typeof mbtiQuestions];
      let score = 0;
      
      answers[category].forEach((answer, idx) => {
        if (questions[idx].reverse) {
          score += (6 - answer); // Reverse scoring
        } else {
          score += answer;
        }
      });
      
      // Determine preference
      if (category === "EI") {
        mbtiType += score > 20 ? "E" : "I";
      } else if (category === "SN") {
        mbtiType += score > 20 ? "N" : "S";
      } else if (category === "TF") {
        mbtiType += score > 20 ? "T" : "F";
      } else if (category === "JP") {
        mbtiType += score > 20 ? "J" : "P";
      }
    });
    
    onComplete(mbtiType);
  };

  const isComplete = () => {
    return Object.values(answers).every(categoryAnswers => 
      categoryAnswers.every(val => val > 0)
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-['Poppins'] text-primary mb-3">MBTI Personality Test</h2>
        <p className="text-muted-foreground">
          Доорх 32 асуултад 1-5 хүртэлх онооноор хариулна уу. (1 = Огт биш, 5 = Маш их тохирно)
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="bg-secondary rounded-lg p-4">
        <div className="flex justify-between text-sm mb-2">
          <span>Явц</span>
          <span>{Object.values(answers).flat().filter(v => v > 0).length} / 32</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
            style={{ width: `${(Object.values(answers).flat().filter(v => v > 0).length / 32) * 100}%` }}
          />
        </div>
      </div>

      {/* Questions by Category */}
      <div className="grid gap-6">
        {categories.map(({ code, name, description }) => (
          <Card key={code} className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
              <CardTitle className="flex flex-col gap-1">
                <span>{name}</span>
                <span className="text-sm text-muted-foreground">{description}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {mbtiQuestions[code as keyof typeof mbtiQuestions].map((item, idx) => (
                <div key={idx} className="space-y-3">
                  <p className="font-medium">{idx + 1}. {item.question}</p>
                  <RadioGroup
                    value={answers[code][idx]?.toString()}
                    onValueChange={(value) => handleAnswer(code, idx, parseInt(value))}
                    className="flex gap-4"
                  >
                    {[1, 2, 3, 4, 5].map((value) => (
                      <div key={value} className="flex items-center space-x-2">
                        <RadioGroupItem value={value.toString()} id={`${code}-${idx}-${value}`} />
                        <Label htmlFor={`${code}-${idx}-${value}`} className="cursor-pointer text-sm">
                          {value}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <Button
          onClick={calculateMBTI}
          disabled={!isComplete()}
          size="lg"
          className="bg-gradient-to-r from-primary to-accent hover:from-primary-dark hover:to-accent text-white px-12"
        >
          Determine MBTI Type
        </Button>
      </div>
    </div>
  );
}
