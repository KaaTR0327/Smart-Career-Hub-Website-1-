import { CheckCircle2, Circle } from "lucide-react";

interface TimelineItemProps {
  title: string;
  description: string;
  date?: string;
  completed?: boolean;
  isLast?: boolean;
}

export function TimelineItem({
  title,
  description,
  date,
  completed = false,
  isLast = false,
}: TimelineItemProps) {
  return (
    <div className="flex gap-4 relative">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-5 top-12 w-0.5 h-full bg-border" />
      )}

      {/* Icon */}
      <div className="relative z-10">
        {completed ? (
          <CheckCircle2 className="w-10 h-10 text-primary" />
        ) : (
          <Circle className="w-10 h-10 text-muted-foreground" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        {date && (
          <div className="text-sm text-muted-foreground mb-1">{date}</div>
        )}
        <h4 className="font-['Poppins'] font-semibold mb-2">{title}</h4>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
