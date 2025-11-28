import { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { UniversityCard } from "../UniversityCard";
import { UniversityExplorer } from "../UniversityExplorer";
import { Search, SlidersHorizontal } from "lucide-react";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

interface UniversitiesPageProps {
  onNavigate?: (page: string) => void;
}

export function UniversitiesPage({ onNavigate }: UniversitiesPageProps) {
  // Use the new UniversityExplorer component instead of the old implementation
  return <UniversityExplorer />;
}