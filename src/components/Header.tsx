import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
// @ts-ignore: module provided by Figma plugin/asset loader at build time
import logo from "figma:asset/64ffe9ceec7ceb72463c010c25aa403ef99a971e.png";

interface HeaderProps {
  onNavigate?: (page: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const navItems = [
    { label: "Тест бөглөх", href: "test" },
    { label: "AI Зөвлөмж", href: "ai-recommendation" },
    { label: "Сургуулиуд", href: "universities" },
    { label: "Төлөвлөгөө", href: "plan" },
    { label: "Зөвлөгөө", href: "blog" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-background via-background to-primary/5 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-lg">
      <div className="container mx-auto flex h-28 items-center justify-between px-4">
        <button
          onClick={() => onNavigate?.("home")}
          className="flex items-center gap-2 transition-all hover:scale-105 hover:drop-shadow-xl"
        >
          <img src={logo} alt="CareerBloom" className="h-24 drop-shadow-lg" />
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => onNavigate?.(item.href)}
              className="text-sm transition-colors hover:text-primary"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="ghost"
            onClick={() => onNavigate?.("login")}
          >
            Нэвтрэх
          </Button>
          <Button onClick={() => onNavigate?.("signup")}>
            Бүртгүүлэх
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <button className="inline-flex items-center justify-center rounded-md p-2 hover:bg-accent hover:text-accent-foreground transition-colors">
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent>
            <div className="flex flex-col gap-4 mt-8">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => onNavigate?.(item.href)}
                  className="text-left py-2 transition-colors hover:text-primary"
                >
                  {item.label}
                </button>
              ))}
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => onNavigate?.("login")}
                >
                  Нэвтрэх
                </Button>
                <Button onClick={() => onNavigate?.("signup")}>
                  Бүртгүүлэх
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}