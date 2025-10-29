import CategorySection from '../CategorySection';

export default function CategorySectionExample() {
  const lessons = [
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
  ];

  return (
    <div className="p-6">
      <CategorySection
        titleAr="علم التشريح"
        titleEn="Anatomy"
        icon="🫀"
        lessons={lessons}
        onStartLesson={(id) => console.log('Start lesson:', id)}
      />
    </div>
  );
}
