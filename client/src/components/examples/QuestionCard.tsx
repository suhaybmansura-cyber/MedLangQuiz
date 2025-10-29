import QuestionCard from '../QuestionCard';

export default function QuestionCardExample() {
  const question = {
    id: '1',
    lessonId: '1',
    type: 'multiple-choice' as const,
    questionText: 'Which chamber of the heart receives oxygenated blood from the lungs?',
    options: [
      'Right atrium',
      'Left atrium',
      'Right ventricle',
      'Left ventricle'
    ],
    correctAnswer: 'Left atrium',
    explanationAr: 'الأذين الأيسر يستقبل الدم المؤكسج من الرئتين عبر الأوردة الرئوية.',
    explanationEn: 'The left atrium receives oxygenated blood from the lungs via the pulmonary veins.',
  };

  return (
    <div className="p-4">
      <QuestionCard
        question={question}
        questionNumber={3}
        totalQuestions={10}
        onAnswer={(isCorrect) => console.log('Answer result:', isCorrect)}
      />
    </div>
  );
}
