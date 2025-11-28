import { useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/pages/HomePage";
import { CareerTestPage } from "./components/pages/CareerTestPage";
import { TestResultsPage } from "./components/pages/TestResultsPage";
import { UniversitiesPage } from "./components/pages/UniversitiesPage";
import { AdmissionPlanPage } from "./components/pages/AdmissionPlanPage";
import { BlogPage } from "./components/pages/BlogPage";
import { LoginPage } from "./components/pages/LoginPage";
import { SignupPage } from "./components/pages/SignupPage";
import { AIRecommendationPage } from "./components/pages/AIRecommendationPage";

type PageType =
  | "home"
  | "test"
  | "results"
  | "universities"
  | "plan"
  | "blog"
  | "login"
  | "signup"
  | "ai-recommendation";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("home");

  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageType);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;
      case "test":
        return <CareerTestPage onNavigate={handleNavigate} />;
      case "results":
        return <TestResultsPage onNavigate={handleNavigate} />;
      case "universities":
        return <UniversitiesPage onNavigate={handleNavigate} />;
      case "plan":
        return <AdmissionPlanPage onNavigate={handleNavigate} />;
      case "blog":
        return <BlogPage onNavigate={handleNavigate} />;
      case "login":
        return <LoginPage onNavigate={handleNavigate} />;
      case "signup":
        return <SignupPage onNavigate={handleNavigate} />;
      case "ai-recommendation":
        return <AIRecommendationPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  const showHeaderFooter = currentPage !== "login" && currentPage !== "signup";

  return (
    <div className="min-h-screen flex flex-col">
      {showHeaderFooter && <Header onNavigate={handleNavigate} />}
      <main className="flex-1">{renderPage()}</main>
      {showHeaderFooter && <Footer />}
    </div>
  );
}