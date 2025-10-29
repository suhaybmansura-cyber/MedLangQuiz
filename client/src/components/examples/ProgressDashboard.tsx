import ProgressDashboard from '../ProgressDashboard';

export default function ProgressDashboardExample() {
  return (
    <div className="p-6">
      <ProgressDashboard
        xp={1250}
        level={5}
        streak={7}
        lessonsCompleted={12}
        xpToNextLevel={500}
        dailyGoalProgress={65}
      />
    </div>
  );
}
