import { useState } from "react";
import { BookOpen, TrendingUp, Award } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import CategorySection from "@/components/CategorySection";
import ProgressDashboard from "@/components/ProgressDashboard";
import AchievementBadge from "@/components/AchievementBadge";
import type { Lesson } from "@shared/schema";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("lessons");

  // todo: remove mock functionality
  const mockLessons: Lesson[] = [
    {
      id: '1',
      titleAr: 'تشريح القلب',
      titleEn: 'Cardiac Anatomy',
      category: 'anatomy',
      icon: 'heart',
      xp: 50,
      questionsCount: 10,
      completed: true,
      locked: false,
      progress: 100,
    },
    {
      id: '2',
      titleAr: 'الجهاز التنفسي',
      titleEn: 'Respiratory System',
      category: 'anatomy',
      icon: 'lungs',
      xp: 60,
      questionsCount: 12,
      completed: false,
      locked: false,
      progress: 40,
    },
    {
      id: '3',
      titleAr: 'الجهاز الهضمي',
      titleEn: 'Digestive System',
      category: 'anatomy',
      icon: 'stomach',
      xp: 55,
      questionsCount: 11,
      completed: false,
      locked: true,
      progress: 0,
    },
    {
      id: '4',
      titleAr: 'المضادات الحيوية',
      titleEn: 'Antibiotics',
      category: 'pharmacology',
      icon: 'pills',
      xp: 70,
      questionsCount: 15,
      completed: false,
      locked: false,
      progress: 0,
    },
    {
      id: '5',
      titleAr: 'أمراض القلب',
      titleEn: 'Cardiac Pathology',
      category: 'pathology',
      icon: 'microscope',
      xp: 65,
      questionsCount: 13,
      completed: false,
      locked: false,
      progress: 20,
    },
  ];

  const categories = [
    {
      titleAr: 'علم التشريح',
      titleEn: 'Anatomy',
      icon: '🫀',
      lessons: mockLessons.filter(l => l.category === 'anatomy'),
    },
    {
      titleAr: 'علم الأدوية',
      titleEn: 'Pharmacology',
      icon: '💊',
      lessons: mockLessons.filter(l => l.category === 'pharmacology'),
    },
    {
      titleAr: 'علم الأمراض',
      titleEn: 'Pathology',
      icon: '🔬',
      lessons: mockLessons.filter(l => l.category === 'pathology'),
    },
  ];

  const handleStartLesson = (lessonId: string) => {
    console.log('Starting lesson:', lessonId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header xp={1250} streak={7} level={5} username="أحمد" />
      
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
              <CategorySection
                key={category.titleEn}
                titleAr={category.titleAr}
                titleEn={category.titleEn}
                icon={category.icon}
                lessons={category.lessons}
                onStartLesson={handleStartLesson}
              />
            ))}
          </TabsContent>

          <TabsContent value="progress">
            <ProgressDashboard
              xp={1250}
              level={5}
              streak={7}
              lessonsCompleted={12}
              xpToNextLevel={500}
              dailyGoalProgress={65}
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
                  unlocked={true}
                />
                <AchievementBadge
                  icon={BookOpen}
                  titleAr="قارئ نهم"
                  titleEn="Avid Learner"
                  unlocked={true}
                />
                <AchievementBadge
                  icon={TrendingUp}
                  titleAr="متسلق الجبال"
                  titleEn="Peak Performer"
                  unlocked={false}
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
