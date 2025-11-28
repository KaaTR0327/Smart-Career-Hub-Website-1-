import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import { useState } from "react";

const riasecQuestions = {
  R: [
    "Би техник төхөөрөмж, механизмтай ажиллах дуртай",
    "Би гараараа юм хийх, засварлах дуртай",
    "Би гадаа байх, бие махбодийн ажил хийх дуртай",
    "Би машин, багаж хэрэгсэл ашиглах дуртай",
    "Би практик, бодит асуудал шийдэх дуртай"
  ],
  I: [
    "Би судалгаа хийх, шинжилгээ хийх дуртай",
    "Би шинжлэх ухааны асуудал шийдэх дуртай",
    "Би математик, логик бодлого бодох дуртай",
    "Би тогтмол суралцаж, мэдлэгээ өргөжүүлэх дуртай",
    "Би асуудлын үндэс шалтгааныг олох дуртай"
  ],
  A: [
    "Би бүтээлч санаа гаргах, урлагаар илэрхийлэх дуртай",
    "Би дизайн, өнгө, хэлбэрээр ажиллах дуртай",
    "Би өвөрмөц, шинэлэг юм бүтээх дуртай",
    "Би урлаг, хөгжим, уран зохиолд сонирхолтой",
    "Би өөрийн бүтээлч санаагаа хэрэгжүүлэх дуртай"
  ],
  S: [
    "Би хүмүүст туслах, заах, дэмжлэг үзүүлэх дуртай",
    "Би бусадтай харилцах, хамтран ажиллах дуртай",
    "Би хүмүүсийн асуудлыг ойлгох, шийдэх дуртай",
    "Би бусдыг өөрчлөхөд нь туслах дуртай",
    "Би нийгмийн үйлчилгээ, сайн дурын ажил хийх дуртай"
  ],
  E: [
    "Би удирдах, манлайлах, зорилго тавих дуртай",
    "Би санхүү, бизнесийн төсөл хийх дуртай",
    "Би хүмүүсийг ятгах, худалдах, хэлэлцээр хийх дуртай",
    "Би эрсдэл хүлээх, шинэ бизнес эхлүүлэх дуртай",
    "Би өрсөлдөөн, амжилтад хүрэх дуртай"
  ],
  C: [
    "Би зохион байгуулалттай, тодорхой ажиллах дуртай",
    "Би дэлгэрэнгүй, нарийвчилсан бүртгэл хөтлөх дуртай",
    "Би дүрэм журам, дэс дараалал дагаж ажиллах дуртай",
    "Би өгөгдөл, тоо бодолттой ажиллах дуртай",
    "Би төлөвлөгөөт, системтэй ажиллах дуртай"
  ]
};

const categories = [
  { code: "R", name: "Realistic (Бодит)", color: "bg-blue-500" },
  { code: "I", name: "Investigative (Судлаач)", color: "bg-purple-500" },
  { code: "A", name: "Artistic (Урлагч)", color: "bg-pink-500" },
  { code: "S", name: "Social (Нийгмийн)", color: "bg-green-500" },
  { code: "E", name: "Enterprising (Санаачлагч)", color: "bg-orange-500" },
  { code: "C", name: "Conventional (Зохион байгуулагч)", color: "bg-teal-500" }
];

interface RIASECTestProps {
  onComplete: (scores: Record<string, number>) => void;
}

export function RIASECTest({ onComplete }: RIASECTestProps) {
  const [answers, setAnswers] = useState<Record<string, number[]>>({
    R: Array(5).fill(0),
    I: Array(5).fill(0),
    A: Array(5).fill(0),
    S: Array(5).fill(0),
    E: Array(5).fill(0),
    C: Array(5).fill(0)
  });

  const handleAnswer = (category: string, questionIndex: number, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [category]: prev[category].map((val, idx) => idx === questionIndex ? value : val)
    }));
  };

  const calculateScores = () => {
    const scores: Record<string, number> = {};
    Object.keys(answers).forEach(category => {
      scores[category] = answers[category].reduce((sum, val) => sum + val, 0);
    });
    onComplete(scores);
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
        <h2 className="font-['Poppins'] text-primary mb-3">RIASEC Personality Test</h2>
        <p className="text-muted-foreground">
          Доорх 30 асуултад 1-5 хүртэлх онооноор хариулна уу. (1 = Огт биш, 5 = Маш их тохирно)
        </p>
      </div>

      {/* Questions by Category */}
      <div className="grid gap-6">
        {categories.map(({ code, name, color }) => (
          <Card key={code} className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
            <CardHeader className={`${color} text-white`}>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  {code}
                </div>
                {name}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {riasecQuestions[code as keyof typeof riasecQuestions].map((question, idx) => (
                <div key={idx} className="space-y-3">
                  <p className="font-medium">{idx + 1}. {question}</p>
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
          onClick={calculateScores}
          disabled={!isComplete()}
          size="lg"
          className="bg-gradient-to-r from-primary to-accent hover:from-primary-dark hover:to-accent text-white px-12"
        >
          Calculate RIASEC Score
        </Button>
      </div>
    </div>
  );
}
