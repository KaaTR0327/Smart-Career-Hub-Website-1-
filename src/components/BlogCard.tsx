import { Card, CardContent } from "./ui/card";
import { Tag } from "./Tag";
import { Calendar, User } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BlogCardProps {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  tags?: string[];
  image?: string;
  onClick?: () => void;
}

export function BlogCard({
  title,
  excerpt,
  author,
  date,
  tags = [],
  image,
  onClick,
}: BlogCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all cursor-pointer group" onClick={onClick}>
      {/* Image */}
      {image && (
        <div className="aspect-video overflow-hidden bg-secondary">
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      <CardContent className="p-6">
        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.map((tag, index) => (
              <Tag key={index} variant="pink">
                {tag}
              </Tag>
            ))}
          </div>
        )}

        {/* Title */}
        <h3 className="font-['Poppins'] font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {excerpt}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" />
            <span>{author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{date}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
