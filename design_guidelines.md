# Medical Learning Platform Design Guidelines

## Design Approach

**Reference-Based Strategy**: Primary inspiration from Duolingo's gamified learning experience, with Material Design principles for robust RTL support and accessibility. The platform prioritizes engagement through visual feedback, progress visualization, and joyful interactions that make medical learning feel rewarding rather than intimidating.

**Key Design Principles**:
- Gamified progression creates motivation through visible achievement
- Clear visual hierarchy guides learners through complex medical content
- Friendly, approachable aesthetics reduce medical content anxiety
- Instant feedback reinforces learning through visual celebration
- RTL-first design ensures seamless Arabic interface experience

---

## Core Design Elements

### Typography System

**Arabic Text (Interface)**:
- Primary: Cairo or Tajawal (Google Fonts) - excellent RTL readability
- Headlines: Bold 700, 32-40px for lesson titles
- Subheadings: SemiBold 600, 20-24px for section headers
- Body: Regular 400, 16-18px for instructions and labels
- Small: Medium 500, 14px for metadata and hints

**English Text (Questions & Content)**:
- Primary: Inter or Nunito (Google Fonts) - friendly, readable
- Question text: SemiBold 600, 18-20px
- Answer options: Regular 400, 16-18px
- Explanations: Regular 400, 15-17px
- Medical terms: Medium 500, 16px (for emphasis)

### Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: gap-8 to gap-12
- Card margins: m-4
- Icon spacing: mr-2 or ml-2 (flip for RTL)

**Grid Structure**:
- Main container: max-w-7xl mx-auto
- Lesson view: Two-column desktop (sidebar + content), single-column mobile
- Dashboard: 3-column grid (lg:grid-cols-3 md:grid-cols-2) for progress cards
- Question cards: Single centered column, max-w-2xl

**RTL Layout Requirements**:
- Apply `dir="rtl"` to Arabic sections, `dir="ltr"` for English questions
- Flip all horizontal spacing (mr becomes ml, justify-end becomes justify-start)
- Progress bars fill from right to left
- Navigation menus align to the right edge

---

## Component Library

### Navigation & Structure

**Top Navigation Bar**:
- Fixed header with user avatar (left), streak flame icon, XP counter, settings icon
- Height: h-16 with subtle shadow
- Arabic menu items aligned right: الرئيسية، الدروس، التقدم، الإنجازات

**Sidebar (Desktop)**:
- Right-aligned sidebar (w-72) with lesson tree
- Collapsible sections by medical topic
- Visual progress indicators (circular progress or checkmarks)
- Current lesson highlighted with border accent
- Locked lessons shown with lock icon (opacity-50)

**Bottom Navigation (Mobile)**:
- Fixed bottom bar with 4 icons: Home, Lessons, Progress, Profile
- Icon labels in Arabic below icons

### Learning Interface Components

**Lesson Card**:
- Rounded-2xl cards with soft shadows (shadow-lg)
- Icon at top representing medical category (Font Awesome medical icons)
- Arabic lesson title (bold)
- Progress bar showing completion percentage
- XP badge showing potential points
- Start/Continue button at bottom

**Question Container**:
- Centered card (max-w-2xl) with generous padding (p-8)
- Question number indicator (سؤال 3 من 10) at top
- English question text prominently displayed
- Progress bar showing question position
- Timer indicator if timed mode (optional feature)

**Answer Options**:
- Full-width buttons (w-full) with left-aligned text for LTR English
- Height: h-16 to h-20 for comfortable touch targets
- Hover state: slight scale (hover:scale-102)
- Selected state: border accent (border-2)
- Correct answer: checkmark icon (right side)
- Incorrect answer: X icon with shake animation

**Feedback Panel**:
- Slide-up panel (transition-transform) after answer submission
- Correct: Celebratory icon, "صحيح! ممتاز" in Arabic, +XP animation
- Incorrect: Gentle correction, explanation in Arabic and English
- "متابعة" (Continue) button to proceed

### Progress & Gamification

**XP Display**:
- Animated counter with +XP particles when earned
- Circular progress ring showing level completion
- Level number inside circle

**Streak Tracker**:
- Flame icon with number of consecutive days
- Calendar grid showing activity heatmap
- Motivational message in Arabic when streak maintained

**Achievement Badges**:
- Grid of circular badge containers (grid-cols-3 md:grid-cols-4)
- Locked badges shown as outlines (opacity-40)
- Unlocked badges with color and glow effect
- Badge names in Arabic with English subtitle
- Modal popup showing badge details on click

**Progress Dashboard**:
- Hero metrics: Total XP, Current Level, Streak, Lessons Completed
- Weekly activity chart (bar graph)
- Topic mastery breakdown (stacked progress bars by category)
- Recent achievements carousel

### Medical Content Presentation

**Anatomy Diagrams**:
- Interactive SVG overlays for anatomy questions
- Clickable regions with hover highlights
- Labels toggle between Arabic and English

**Drug Cards** (for Pharmacology):
- Flashcard-style flip animation
- Front: Drug name (English)
- Back: Classification, mechanism, Arabic explanation

**Case Study Cards**:
- Patient scenario in bilingual format
- Tabbed interface for History, Examination, Investigation
- Question below scenario
- Expandable explanation section

### Forms & Inputs

**Text Input (Fill-in-Blank)**:
- Inline underlined inputs within sentence context
- Placeholder: "اكتب الإجابة هنا"
- Auto-complete suggestions dropdown (if applicable)
- Real-time validation with subtle feedback

**Multiple Choice**:
- Radio button style with custom styling
- Full-width clickable area
- Selected state with accent border

### Overlays & Modals

**Lesson Complete Modal**:
- Centered modal (max-w-md) with confetti animation background
- Large XP gained number with animated counter
- Star rating (1-3 stars based on performance)
- Statistics: Accuracy, Speed, Streak status
- Buttons: Review Mistakes (secondary), Continue (primary)

**Achievement Unlock Animation**:
- Full-screen overlay with badge zoom-in animation
- Badge description in Arabic
- "مشاركة" (Share) button for social media

**Daily Goal Reminder**:
- Toast notification (top-right for RTL)
- Progress toward daily goal
- Quick start button

---

## Animations

**Essential Animations Only**:
- Answer selection: Scale feedback (transform duration-150)
- Correct answer: Confetti burst (3-second duration)
- XP gain: Number count-up with floating particles
- Level up: Badge shine animation
- Progress bars: Smooth fill animation (transition-all duration-500)
- Modal entrance: Fade + scale (transition duration-300)

**Avoid**: Excessive scroll animations, distracting background movements, auto-playing content

---

## Images

**Hero Section**: Not applicable - dashboard/learning interface takes priority over marketing hero

**Content Images**:
- Medical illustrations: Use placeholder medical diagrams for anatomy, pathology lessons
- Achievement badges: Custom SVG icons via Font Awesome medical set
- Empty states: Friendly illustrations when no progress yet (可以用 unDraw style medical illustrations)

**Lesson Category Icons**:
- Anatomy: Skeleton icon
- Pharmacology: Pills icon
- Pathology: Microscope icon
- Physiology: Heart icon
- Each rendered as large (text-6xl) Font Awesome icons in lesson selection

---

## Accessibility & RTL Considerations

- All Arabic text flows RTL with proper text alignment
- English question content remains LTR within RTL container
- ARIA labels in Arabic for screen readers
- Keyboard navigation supports RTL direction (arrow keys reversed)
- Focus indicators visible on all interactive elements
- Color-blind friendly feedback (icons + colors, not color alone)
- Touch targets minimum 44x44px
- High contrast text throughout (WCAG AA minimum)

---

This design creates an engaging, culturally appropriate medical learning experience that motivates through gamification while maintaining clarity and educational rigor.