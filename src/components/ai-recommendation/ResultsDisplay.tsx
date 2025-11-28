import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ExternalLink, GraduationCap, TrendingUp, AlertCircle, CheckCircle2, Award } from "lucide-react";
import { majorsDatabase, mbtiDescriptions, type Major } from "../../data/majorDatabase";

interface ResultsDisplayProps {
  riasecScores: Record<string, number>;
  mbtiType: string;
  onReset: () => void;
}

export function ResultsDisplay({ riasecScores, mbtiType, onReset }: ResultsDisplayProps) {
  // Get top 2 RIASEC codes
  const topRIASEC = Object.entries(riasecScores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([code]) => code);

  // Calculate fit scores for each major
  const calculateFitScore = (major: Major): number => {
    let score = 0;
    
    // RIASEC match (60% weight)
    const riasecMatch = major.riasecCodes.filter(code => topRIASEC.includes(code)).length;
    score += (riasecMatch / 2) * 60;
    
    // MBTI match (40% weight)
    const mbtiMatch = major.mbtiTypes.includes(mbtiType) ? 1 : 0;
    score += mbtiMatch * 40;
    
    // Bonus for exact RIASEC match
    if (riasecMatch === 2) {
      score += 10;
    }
    
    return Math.min(Math.round(score), 100);
  };

  // Get top 10 recommended majors
  const recommendedMajors = majorsDatabase
    .map(major => ({
      ...major,
      fitScore: calculateFitScore(major)
    }))
    .sort((a, b) => b.fitScore - a.fitScore)
    .slice(0, 10);

  const riasecNames: Record<string, string> = {
    R: "Realistic (Бодит)",
    I: "Investigative (Судлаач)",
    A: "Artistic (Урлагч)",
    S: "Social (Нийгмийн)",
    E: "Enterprising (Санаачлагч)",
    C: "Conventional (Зохион байгуулагч)"
  };

  const riasecColors: Record<string, string> = {
    R: "bg-blue-500",
    I: "bg-purple-500",
    A: "bg-pink-500",
    S: "bg-green-500",
    E: "bg-orange-500",
    C: "bg-teal-500"
  };

  return (
    <div className="space-y-8">
      {/* Header with Results Summary */}
      <div className="text-center space-y-6">
        <div>
          <h2 className="font-['Poppins'] text-primary mb-3">
            Your AI-Powered Career Recommendations
          </h2>
          <p className="text-muted-foreground">
            Таны хариултад үндэслэн тохирох мэргэжлүүдийг санал болгож байна
          </p>
        </div>

        {/* Results Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* RIASEC Result */}
          <Card className="border-2 border-primary/20">
            <CardHeader className="bg-gradient-to-br from-primary/10 to-accent/10">
              <CardTitle className="flex items-center gap-2">
                <Award className="w-6 h-6 text-primary" />
                RIASEC Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Таны хамгийн өндөр оноо:</p>
                  <div className="flex gap-2">
                    {topRIASEC.map(code => (
                      <Badge key={code} className={`${riasecColors[code]} text-white px-4 py-2`}>
                        {code} - {riasecNames[code]}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  {Object.entries(riasecScores)
                    .sort(([, a], [, b]) => b - a)
                    .map(([code, score]) => (
                      <div key={code} className="flex items-center gap-3">
                        <span className="text-sm w-20">{code}:</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`${riasecColors[code]} h-2 rounded-full`}
                            style={{ width: `${(score / 25) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm w-12 text-right">{score}/25</span>
                      </div>
                    ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* MBTI Result */}
          <Card className="border-2 border-accent/20">
            <CardHeader className="bg-gradient-to-br from-accent/10 to-primary/10">
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-accent" />
                MBTI Type
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="text-center">
                  <div className="inline-block bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-xl mb-3">
                    <span className="font-['Poppins']">{mbtiType}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {mbtiDescriptions[mbtiType] || "Танилцуулга боловсруулж байна..."}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recommended Majors */}
      <div>
        <h3 className="font-['Poppins'] text-center mb-6">
          Top 10 Recommended Majors
        </h3>

        <div className="grid gap-6">
          {recommendedMajors.map((major, index) => (
            <Card 
              key={index} 
              className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/20"
            >
              <CardHeader className="bg-gradient-to-r from-secondary/50 to-secondary/30">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center">
                        {index + 1}
                      </div>
                      <CardTitle>{major.name}</CardTitle>
                    </div>
                    <p className="text-sm text-muted-foreground">{major.description}</p>
                  </div>
                  
                  {/* Fit Score */}
                  <div className="text-center flex-shrink-0">
                    <div className="relative w-20 h-20">
                      <svg className="w-20 h-20 transform -rotate-90">
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          stroke="currentColor"
                          strokeWidth="6"
                          fill="none"
                          className="text-gray-200"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          stroke="currentColor"
                          strokeWidth="6"
                          fill="none"
                          strokeDasharray={`${2 * Math.PI * 34}`}
                          strokeDashoffset={`${2 * Math.PI * 34 * (1 - major.fitScore / 100)}`}
                          className="text-primary transition-all duration-1000"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-['Poppins'] text-primary">{major.fitScore}%</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Fit Score</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6 space-y-4">
                {/* Match Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      RIASEC: {major.riasecCodes.join(" + ")}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      MBTI: {major.mbtiTypes.join(", ")}
                    </Badge>
                  </div>
                </div>

                {/* Why this fits */}
                <div className="bg-primary/5 rounded-lg p-4">
                  <h4 className="font-['Poppins'] text-sm mb-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    Why This Major Fits You
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {major.fitScore >= 80 && "Таны хариултууд энэ мэргэжилтэй өндөр хувиар таарч байна. "}
                    {major.fitScore >= 60 && major.fitScore < 80 && "Энэ мэргэжил таны чадвар, сонирхолтой сайн нийцэж байна. "}
                    {major.fitScore < 60 && "Энэ мэргэжил таны зарим чадварт тохирч байна. "}
                    Таны RIASEC код ({topRIASEC.join(", ")}) болон MBTI төрөл ({mbtiType}) нь энэ салбарт амжилттай ажиллахад тохиромжтой.
                  </p>
                </div>

                {/* Strengths & Weaknesses */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-['Poppins'] text-sm mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      Strengths
                    </h4>
                    <ul className="space-y-1">
                      {major.strengths.map((strength, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-green-500 mt-1">•</span>
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-['Poppins'] text-sm mb-2 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-orange-500" />
                      Weaknesses
                    </h4>
                    <ul className="space-y-1">
                      {major.weaknesses.map((weakness, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-orange-500 mt-1">•</span>
                          {weakness}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Career Path */}
                <div className="bg-accent/5 rounded-lg p-4">
                  <h4 className="font-['Poppins'] text-sm mb-2">Career Path in Mongolia</h4>
                  <p className="text-sm text-muted-foreground">{major.careerPath}</p>
                </div>

                {/* Universities */}
                <div>
                  <h4 className="font-['Poppins'] text-sm mb-3 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    Matching Universities
                  </h4>
                  <div className="grid gap-2">
                    {major.universities.map((uni, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
                      >
                        <div>
                          <p className="font-medium text-sm">{uni.nameMn}</p>
                          <p className="text-xs text-muted-foreground">{uni.name}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground">Босго оноо</p>
                            <p className="font-['Poppins'] text-primary">{uni.score}</p>
                          </div>
                          <Button
                            asChild
                            size="sm"
                            variant="outline"
                            className="gap-2"
                          >
                            <a href={uni.url} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <div className="flex justify-center pt-8">
        <Button 
          onClick={onReset}
          variant="outline"
          size="lg"
          className="px-12"
        >
          Take Test Again
        </Button>
      </div>
    </div>
  );
}
