import { Badge } from "./ui/badge";

interface TagProps {
  children: React.ReactNode;
  variant?: "default" | "pink" | "outline";
}

export function Tag({ children, variant = "default" }: TagProps) {
  const variantClasses = {
    default: "bg-primary/10 text-primary hover:bg-primary/20",
    pink: "bg-accent text-white hover:bg-accent/90",
    outline: "border-primary text-primary hover:bg-primary/10",
  };

  return (
    <Badge className={`${variantClasses[variant]} rounded-full px-3 py-1`}>
      {children}
    </Badge>
  );
}
