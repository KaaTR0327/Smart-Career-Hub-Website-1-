import { Facebook, Instagram, Twitter } from "lucide-react";
import logo from "figma:asset/64ffe9ceec7ceb72463c010c25aa403ef99a971e.png";

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="CareerBloom" className="h-24 drop-shadow-lg" />
            </div>
            <p className="text-muted-foreground max-w-md">
              Сурагч бүр өөрт тохирох мэргэжил, сургууль, зөвлөгөөг нэг дороос авах боломжтой ухаалаг сайт.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 rounded-lg hover:bg-primary/10 transition-colors">
                <Facebook className="h-5 w-5 text-muted-foreground" />
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-primary/10 transition-colors">
                <Instagram className="h-5 w-5 text-muted-foreground" />
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-primary/10 transition-colors">
                <Twitter className="h-5 w-5 text-muted-foreground" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-['Poppins'] font-semibold mb-4">Холбоосууд</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Тест бөглөх</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Сургуулиуд</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Төлөвлөгөө</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Зөвлөгөө</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-['Poppins'] font-semibold mb-4">Холбоо барих</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>careerhub@example.mn</li>
              <li>+976 7777-7777</li>
              <li>Улаанбаатар, Монгол</li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 CareerBloom. Бүх эрх хуулиар хамгаалагдсан.</p>
        </div>
      </div>
    </footer>
  );
}