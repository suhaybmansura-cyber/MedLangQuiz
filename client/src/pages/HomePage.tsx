import { useState } from "react";
import { BookOpen, TrendingUp, Award } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import CategorySection from "@/components/CategorySection";
import ProgressDashboard from "@/components/ProgressDashboard";
import AchievementBadge from "@/components/AchievementBadge";
import { fetchLessons } from "@/lib/api";
import { useUserStore } from "@/lib/userStore";
import type { Lesson } from "@shared/schema";

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("lessons");
  const { username, xp, level, streak } = useUserStore();

  const { data: lessons = [], isLoading } = useQuery({
    queryKey: ['/api/lessons'],
    queryFn: fetchLessons,
  });

  const categories = [
    {
      titleAr: 'علم التشريح',
      titleEn: 'Anatomy',
      icon: '🫀',
      lessons: lessons.filter((l: Lesson) => l.category === 'anatomy'),
    },
    {
      titleAr: 'علم الأدوية',
      titleEn: 'Pharmacology',
      icon: '💊',
      lessons: lessons.filter((l: Lesson) => l.category === 'pharmacology'),
    },
    {
      titleAr: 'علم الأمراض',
      titleEn: 'Pathology',
      icon: '🔬',
      lessons: lessons.filter((l: Lesson) => l.category === 'pathology'),
    },
  ];

  const handleStartLesson = (lessonId: string) => {
    setLocation(`/lesson/${lessonId}`);
  };

  const completedLessons = lessons.filter((l: Lesson) => l.completed).length;
  const xpToNextLevel = level * 500;
  const dailyGoalXP = 100;
  const todayXP = xp % dailyGoalXP;
  const dailyGoalProgress = Math.min((todayXP / dailyGoalXP) * 100, 100);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">🫀</div>
          <p className="text-lg text-muted-foreground" dir="rtl">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header xp={xp} streak={streak} level={level} username={username} />
      
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} dir="rtl">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="lessons" className="gap-2" data-testid="tab-lessons">
              <BookOpen className="h-4 w-4" />
              <span>الدروس</span>
            </TabsTrigger>
            <TabsTrigger value="progress" className="gap-2" data-testid="tab-progress">
              <TrendingUp className="h-4 w-4" />
              <span>التقدم</span>
            </TabsTrigger>
            <TabsTrigger value="achievements" className="gap-2" data-testid="tab-achievements">
              <Award className="h-4 w-4" />
              <span>الإنجازات</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="lessons" className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-2" data-testid="text-main-title">تعلم الطب</h1>
              <p className="text-muted-foreground">اختر درسًا لبدء رحلة التعلم</p>
            </div>
            
            {categories.map((category) => (
              category.lessons.length > 0 && (
                <CategorySection
                  key={category.titleEn}
                  titleAr={category.titleAr}
                  titleEn={category.titleEn}
                  icon={category.icon}
                  lessons={category.lessons}
                  onStartLesson={handleStartLesson}
                />
              )
            ))}
          </TabsContent>

          <TabsContent value="progress">
            <ProgressDashboard
              xp={xp}
              level={level}
              streak={streak}
              lessonsCompleted={completedLessons}
              xpToNextLevel={xpToNextLevel}
              dailyGoalProgress={dailyGoalProgress}
            />
          </TabsContent>

          <TabsContent value="achievements">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-2" data-testid="text-achievements-title">الإنجازات</h2>
                <p className="text-muted-foreground">اجمع الشارات واحتفل بإنجازاتك</p>
              </div>
              
              <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
                <AchievementBadge
                  icon={Award}
                  titleAr="أول نصر"
                  titleEn="First Victory"
                  unlocked={completedLessons >= 1}
                />
                <AchievementBadge
                  icon={BookOpen}
                  titleAr="قارئ نهم"
                  titleEn="Avid Learner"
                  unlocked={completedLessons >= 3}
                />
                <AchievementBadge
                  icon={TrendingUp}
                  titleAr="متسلق الجبال"
                  titleEn="Peak Performer"
                  unlocked={completedLessons >= 5}
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
