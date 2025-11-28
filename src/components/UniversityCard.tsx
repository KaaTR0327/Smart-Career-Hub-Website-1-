import { Card, CardContent } from "./ui/card";
import { Tag } from "./Tag";
import { MapPin, Award } from "lucide-react";
import { Button } from "./ui/button";

interface UniversityCardProps {
  name: string;
  location: string;
  logo?: string;
  mathScore: number;
  englishScore: number;
  tags?: string[];
  description?: string;
}

export function UniversityCard({
  name,
  location,
  logo,
  mathScore,
  englishScore,
  tags = [],
  description,
}: UniversityCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          {/* Logo */}
          <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
            {logo ? (
              <img src={logo} alt={name} className="w-12 h-12 object-contain" />
            ) : (
              <Award className="w-8 h-8 text-primary" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-['Poppins'] font-semibold">{name}</h3>
            </div>

            <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
              <MapPin className="w-4 h-4" />
              <span>{location}</span>
            </div>

            {description && (
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {description}
              </p>
            )}

            {/* Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {tags.map((tag, index) => (
                  <Tag key={index} variant={tag === "Scholarship" ? "pink" : "default"}>
                    {tag}
                  </Tag>
                ))}
              </div>
            )}

            {/* Score Requirements */}
            <div className="flex gap-4 mb-4 text-sm">
              <div>
                <span className="text-muted-foreground">Математик: </span>
                <span className="font-semibold text-primary">{mathScore}+</span>
              </div>
              <div>
                <span className="text-muted-foreground">Англи: </span>
                <span className="font-semibold text-primary">{englishScore}+</span>
              </div>
            </div>

            <Button variant="outline" className="w-full">
              Дэлгэрэнгүй
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
