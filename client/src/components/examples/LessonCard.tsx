import LessonCard from '../LessonCard';

export default function LessonCardExample() {
  const lesson = {
    id: '1',
    titleAr: 'تشريح القلب',
    titleEn: 'Cardiac Anatomy',
    category: 'anatomy',
    icon: 'heart',
    xp: 50,
    questionsCount: 10,
    completed: false,
    locked: false,
    progress: 30,
  };

  return (
    <div className="p-4 max-w-md">
      <LessonCard lesson={lesson} onStart={(id) => console.log('Start lesson:', id)} />
    </div>
  );
}
