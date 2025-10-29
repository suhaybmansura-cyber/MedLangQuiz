import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import LessonCard from "./LessonCard";
import type { Lesson } from "@shared/schema";

interface CategorySectionProps {
  titleAr: string;
  titleEn: string;
  icon: string;
  lessons: Lesson[];
  onStartLesson: (lessonId: string) => void;
}

export default function CategorySection({
  titleAr,
  titleEn,
  icon,
  lessons,
  onStartLesson,
}: CategorySectionProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const completedLessons = lessons.filter(l => l.completed).length;
  const totalLessons = lessons.length;

  return (
    <div className="space-y-3" dir="rtl">
      <Card className="p-4 hover-elevate cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl" data-testid={`icon-category-${titleEn.toLowerCase()}`}>{icon}</div>
            <div>
              <h3 className="text-lg font-bold" data-testid={`text-category-ar-${titleEn.toLowerCase()}`}>{titleAr}</h3>
              <p className="text-sm text-muted-foreground font-english" dir="ltr">
                {titleEn}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground" data-testid={`text-progress-${titleEn.toLowerCase()}`}>
              {completedLessons}/{totalLessons}
            </span>
            {isExpanded ? (
              <ChevronUp className="h-5 w-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
        </div>
      </Card>

      {isExpanded && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onStart={onStartLesson}
            />
          ))}
        </div>
      )}
    </div>
  );
}
