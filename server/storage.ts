import { type User, type InsertUser, type Lesson, type Question, type UserProgress } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserProgress(userId: string, xp: number, level: number, streak: number): Promise<void>;
  
  getAllLessons(): Promise<Lesson[]>;
  getLessonById(id: string): Promise<Lesson | undefined>;
  
  getQuestionsByLessonId(lessonId: string): Promise<Question[]>;
  
  getUserProgress(userId: string, lessonId: string): Promise<UserProgress | undefined>;
  updateLessonProgress(progress: UserProgress): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private lessons: Map<string, Lesson>;
  private questions: Map<string, Question[]>;
  private userProgress: Map<string, UserProgress>;

  constructor() {
    this.users = new Map();
    this.lessons = new Map();
    this.questions = new Map();
    this.userProgress = new Map();
    
    this.initializeMockData();
  }

  private initializeMockData() {
    const anatomyLessons: Lesson[] = [
      {
        id: 'lesson-1',
        titleAr: 'تشريح القلب',
        titleEn: 'Cardiac Anatomy',
        category: 'anatomy',
        icon: 'heart',
        xp: 50,
        questionsCount: 5,
        completed: false,
        locked: false,
        progress: 0,
      },
      {
        id: 'lesson-2',
        titleAr: 'الجهاز التنفسي',
        titleEn: 'Respiratory System',
        category: 'anatomy',
        icon: 'lungs',
        xp: 60,
        questionsCount: 5,
        completed: false,
        locked: false,
        progress: 0,
      },
      {
        id: 'lesson-3',
        titleAr: 'الجهاز الهضمي',
        titleEn: 'Digestive System',
        category: 'anatomy',
        icon: 'stomach',
        xp: 55,
        questionsCount: 5,
        completed: false,
        locked: true,
        progress: 0,
      },
    ];

    const pharmacologyLessons: Lesson[] = [
      {
        id: 'lesson-4',
        titleAr: 'المضادات الحيوية',
        titleEn: 'Antibiotics',
        category: 'pharmacology',
        icon: 'pills',
        xp: 70,
        questionsCount: 5,
        completed: false,
        locked: false,
        progress: 0,
      },
      {
        id: 'lesson-5',
        titleAr: 'مسكنات الألم',
        titleEn: 'Analgesics',
        category: 'pharmacology',
        icon: 'pills',
        xp: 65,
        questionsCount: 5,
        completed: false,
        locked: true,
        progress: 0,
      },
    ];

    const pathologyLessons: Lesson[] = [
      {
        id: 'lesson-6',
        titleAr: 'أمراض القلب',
        titleEn: 'Cardiac Pathology',
        category: 'pathology',
        icon: 'microscope',
        xp: 65,
        questionsCount: 5,
        completed: false,
        locked: false,
        progress: 0,
      },
    ];

    [...anatomyLessons, ...pharmacologyLessons, ...pathologyLessons].forEach(lesson => {
      this.lessons.set(lesson.id, lesson);
    });

    const cardiacQuestions: Question[] = [
      {
        id: 'q1',
        lessonId: 'lesson-1',
        type: 'multiple-choice',
        questionText: 'Which chamber of the heart receives oxygenated blood from the lungs?',
        options: ['Right atrium', 'Left atrium', 'Right ventricle', 'Left ventricle'],
        correctAnswer: 'Left atrium',
        explanationAr: 'الأذين الأيسر يستقبل الدم المؤكسج من الرئتين عبر الأوردة الرئوية.',
        explanationEn: 'The left atrium receives oxygenated blood from the lungs via the pulmonary veins.',
      },
      {
        id: 'q2',
        lessonId: 'lesson-1',
        type: 'true-false',
        questionText: 'The mitral valve is located between the left atrium and left ventricle.',
        correctAnswer: 'True',
        explanationAr: 'الصمام التاجي يقع بين الأذين الأيسر والبطين الأيسر ويمنع تدفق الدم العكسي.',
        explanationEn: 'The mitral valve is located between the left atrium and left ventricle and prevents backflow.',
      },
      {
        id: 'q3',
        lessonId: 'lesson-1',
        type: 'multiple-choice',
        questionText: 'Which blood vessel carries deoxygenated blood from the right ventricle to the lungs?',
        options: ['Pulmonary artery', 'Pulmonary vein', 'Aorta', 'Vena cava'],
        correctAnswer: 'Pulmonary artery',
        explanationAr: 'الشريان الرئوي ينقل الدم غير المؤكسج من البطين الأيمن إلى الرئتين للأكسجة.',
        explanationEn: 'The pulmonary artery carries deoxygenated blood from the right ventricle to the lungs for oxygenation.',
      },
      {
        id: 'q4',
        lessonId: 'lesson-1',
        type: 'multiple-choice',
        questionText: 'What is the function of the aortic valve?',
        options: [
          'Prevents backflow from aorta to left ventricle',
          'Prevents backflow from left atrium to left ventricle',
          'Prevents backflow from pulmonary artery to right ventricle',
          'Prevents backflow from right atrium to right ventricle'
        ],
        correctAnswer: 'Prevents backflow from aorta to left ventricle',
        explanationAr: 'الصمام الأبهري يمنع رجوع الدم من الأبهر إلى البطين الأيسر بعد انقباض القلب.',
        explanationEn: 'The aortic valve prevents backflow of blood from the aorta to the left ventricle after cardiac contraction.',
      },
      {
        id: 'q5',
        lessonId: 'lesson-1',
        type: 'true-false',
        questionText: 'The heart has four chambers: two atria and two ventricles.',
        correctAnswer: 'True',
        explanationAr: 'القلب يحتوي على أربع حجرات: أذينين وبطينين، مما يسمح بفصل الدم المؤكسج وغير المؤكسج.',
        explanationEn: 'The heart has four chambers: two atria and two ventricles, allowing separation of oxygenated and deoxygenated blood.',
      },
    ];

    const respiratoryQuestions: Question[] = [
      {
        id: 'q6',
        lessonId: 'lesson-2',
        type: 'multiple-choice',
        questionText: 'Where does gas exchange occur in the respiratory system?',
        options: ['Bronchi', 'Trachea', 'Alveoli', 'Larynx'],
        correctAnswer: 'Alveoli',
        explanationAr: 'الحويصلات الهوائية هي المكان الذي يحدث فيه تبادل الغازات بين الهواء والدم.',
        explanationEn: 'Alveoli are where gas exchange occurs between air and blood.',
      },
      {
        id: 'q7',
        lessonId: 'lesson-2',
        type: 'true-false',
        questionText: 'The diaphragm is the primary muscle involved in breathing.',
        correctAnswer: 'True',
        explanationAr: 'الحجاب الحاجز هو العضلة الرئيسية المسؤولة عن عملية التنفس من خلال تغيير حجم التجويف الصدري.',
        explanationEn: 'The diaphragm is the primary muscle responsible for breathing by changing thoracic cavity volume.',
      },
      {
        id: 'q8',
        lessonId: 'lesson-2',
        type: 'multiple-choice',
        questionText: 'Which structure prevents food from entering the trachea?',
        options: ['Epiglottis', 'Uvula', 'Soft palate', 'Vocal cords'],
        correctAnswer: 'Epiglottis',
        explanationAr: 'لسان المزمار يغطي القصبة الهوائية أثناء البلع لمنع دخول الطعام إليها.',
        explanationEn: 'The epiglottis covers the trachea during swallowing to prevent food from entering.',
      },
      {
        id: 'q9',
        lessonId: 'lesson-2',
        type: 'true-false',
        questionText: 'The right lung has three lobes while the left lung has two lobes.',
        correctAnswer: 'True',
        explanationAr: 'الرئة اليمنى تحتوي على ثلاثة فصوص بينما الرئة اليسرى تحتوي على فصين لإفساح المجال للقلب.',
        explanationEn: 'The right lung has three lobes while the left lung has two lobes to accommodate the heart.',
      },
      {
        id: 'q10',
        lessonId: 'lesson-2',
        type: 'multiple-choice',
        questionText: 'What is the normal respiratory rate for adults at rest?',
        options: ['8-10 breaths/min', '12-20 breaths/min', '25-30 breaths/min', '35-40 breaths/min'],
        correctAnswer: '12-20 breaths/min',
        explanationAr: 'المعدل الطبيعي للتنفس عند البالغين في حالة الراحة هو 12-20 نفس في الدقيقة.',
        explanationEn: 'The normal respiratory rate for adults at rest is 12-20 breaths per minute.',
      },
    ];

    const antibioticsQuestions: Question[] = [
      {
        id: 'q11',
        lessonId: 'lesson-4',
        type: 'multiple-choice',
        questionText: 'Which antibiotic class inhibits bacterial cell wall synthesis?',
        options: ['Penicillins', 'Tetracyclines', 'Macrolides', 'Fluoroquinolones'],
        correctAnswer: 'Penicillins',
        explanationAr: 'البنسلينات تثبط تكوين الجدار الخلوي البكتيري مما يؤدي إلى موت البكتيريا.',
        explanationEn: 'Penicillins inhibit bacterial cell wall synthesis leading to bacterial death.',
      },
      {
        id: 'q12',
        lessonId: 'lesson-4',
        type: 'true-false',
        questionText: 'Antibiotics are effective against viral infections.',
        correctAnswer: 'False',
        explanationAr: 'المضادات الحيوية تعمل فقط ضد البكتيريا وليس ضد الفيروسات.',
        explanationEn: 'Antibiotics only work against bacteria, not viruses.',
      },
      {
        id: 'q13',
        lessonId: 'lesson-4',
        type: 'multiple-choice',
        questionText: 'What is the mechanism of action of fluoroquinolones?',
        options: [
          'Inhibit DNA gyrase',
          'Inhibit protein synthesis',
          'Inhibit cell wall synthesis',
          'Inhibit folic acid synthesis'
        ],
        correctAnswer: 'Inhibit DNA gyrase',
        explanationAr: 'الفلوروكينولونات تثبط إنزيم DNA gyrase الضروري لتكاثر الحمض النووي البكتيري.',
        explanationEn: 'Fluoroquinolones inhibit DNA gyrase, essential for bacterial DNA replication.',
      },
      {
        id: 'q14',
        lessonId: 'lesson-4',
        type: 'true-false',
        questionText: 'Completing the full course of antibiotics helps prevent antibiotic resistance.',
        correctAnswer: 'True',
        explanationAr: 'إكمال الجرعة الكاملة من المضادات الحيوية يساعد على قتل جميع البكتيريا ومنع تطور المقاومة.',
        explanationEn: 'Completing the full antibiotic course helps kill all bacteria and prevent resistance development.',
      },
      {
        id: 'q15',
        lessonId: 'lesson-4',
        type: 'multiple-choice',
        questionText: 'Which antibiotic should be avoided in children due to tooth discoloration?',
        options: ['Amoxicillin', 'Tetracycline', 'Azithromycin', 'Cephalexin'],
        correctAnswer: 'Tetracycline',
        explanationAr: 'التتراسيكلين يمكن أن يسبب تصبغ الأسنان لدى الأطفال ويجب تجنبه.',
        explanationEn: 'Tetracycline can cause tooth discoloration in children and should be avoided.',
      },
    ];

    const pathologyQuestions: Question[] = [
      {
        id: 'q16',
        lessonId: 'lesson-6',
        type: 'multiple-choice',
        questionText: 'What is the most common cause of myocardial infarction?',
        options: [
          'Coronary artery atherosclerosis',
          'Viral infection',
          'Autoimmune disease',
          'Congenital defect'
        ],
        correctAnswer: 'Coronary artery atherosclerosis',
        explanationAr: 'تصلب الشرايين التاجية هو السبب الأكثر شيوعاً لاحتشاء عضلة القلب.',
        explanationEn: 'Coronary artery atherosclerosis is the most common cause of myocardial infarction.',
      },
      {
        id: 'q17',
        lessonId: 'lesson-6',
        type: 'true-false',
        questionText: 'Heart failure always means the heart has stopped beating.',
        correctAnswer: 'False',
        explanationAr: 'فشل القلب يعني أن القلب لا يضخ الدم بكفاءة، لكنه لا يزال ينبض.',
        explanationEn: 'Heart failure means the heart is not pumping efficiently, but it is still beating.',
      },
      {
        id: 'q18',
        lessonId: 'lesson-6',
        type: 'multiple-choice',
        questionText: 'Which condition is characterized by inflammation of the heart muscle?',
        options: ['Myocarditis', 'Pericarditis', 'Endocarditis', 'Valvulitis'],
        correctAnswer: 'Myocarditis',
        explanationAr: 'التهاب عضلة القلب هو التهاب يصيب عضلة القلب نفسها.',
        explanationEn: 'Myocarditis is inflammation of the heart muscle itself.',
      },
      {
        id: 'q19',
        lessonId: 'lesson-6',
        type: 'true-false',
        questionText: 'Hypertension is a risk factor for cardiovascular disease.',
        correctAnswer: 'True',
        explanationAr: 'ارتفاع ضغط الدم هو عامل خطر رئيسي لأمراض القلب والأوعية الدموية.',
        explanationEn: 'Hypertension is a major risk factor for cardiovascular disease.',
      },
      {
        id: 'q20',
        lessonId: 'lesson-6',
        type: 'multiple-choice',
        questionText: 'What is the classic ECG finding in acute myocardial infarction?',
        options: ['ST elevation', 'U waves', 'Delta waves', 'Prolonged PR interval'],
        correctAnswer: 'ST elevation',
        explanationAr: 'ارتفاع قطعة ST في تخطيط القلب هو العلامة الكلاسيكية لاحتشاء عضلة القلب الحاد.',
        explanationEn: 'ST elevation on ECG is the classic sign of acute myocardial infarction.',
      },
    ];

    this.questions.set('lesson-1', cardiacQuestions);
    this.questions.set('lesson-2', respiratoryQuestions);
    this.questions.set('lesson-4', antibioticsQuestions);
    this.questions.set('lesson-6', pathologyQuestions);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      xp: 0,
      level: 1,
      streak: 0,
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserProgress(userId: string, xp: number, level: number, streak: number): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.xp = xp;
      user.level = level;
      user.streak = streak;
      this.users.set(userId, user);
    }
  }

  async getAllLessons(): Promise<Lesson[]> {
    return Array.from(this.lessons.values());
  }

  async getLessonById(id: string): Promise<Lesson | undefined> {
    return this.lessons.get(id);
  }

  async getQuestionsByLessonId(lessonId: string): Promise<Question[]> {
    return this.questions.get(lessonId) || [];
  }

  async getUserProgress(userId: string, lessonId: string): Promise<UserProgress | undefined> {
    const key = `${userId}-${lessonId}`;
    return this.userProgress.get(key);
  }

  async updateLessonProgress(progress: UserProgress): Promise<void> {
    const key = `${progress.userId}-${progress.lessonId}`;
    this.userProgress.set(key, progress);
    
    const lesson = this.lessons.get(progress.lessonId);
    if (lesson) {
      lesson.completed = progress.completed;
      lesson.progress = Math.round((progress.score / 100) * 100);
      this.lessons.set(progress.lessonId, lesson);
      
      if (progress.completed) {
        const nextLessonId = this.getNextLessonId(progress.lessonId);
        if (nextLessonId) {
          const nextLesson = this.lessons.get(nextLessonId);
          if (nextLesson) {
            nextLesson.locked = false;
            this.lessons.set(nextLessonId, nextLesson);
          }
        }
      }
    }
  }

  private getNextLessonId(currentLessonId: string): string | null {
    const lessonOrder = [
      'lesson-1', 'lesson-2', 'lesson-3',
      'lesson-4', 'lesson-5',
      'lesson-6'
    ];
    const currentIndex = lessonOrder.indexOf(currentLessonId);
    if (currentIndex >= 0 && currentIndex < lessonOrder.length - 1) {
      return lessonOrder[currentIndex + 1];
    }
    return null;
  }
}

export const storage = new MemStorage();
