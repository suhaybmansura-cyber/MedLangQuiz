import { Flame, Trophy } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  xp: number;
  streak: number;
  level: number;
  username: string;
}

export default function Header({ xp, streak, level, username }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background" dir="rtl">
      <div className="flex h-16 items-center justify-between px-4 md:px-6 gap-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10" data-testid="avatar-user">
            <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
              {username.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold" data-testid="text-username">{username}</span>
            <span className="text-xs text-muted-foreground" data-testid="text-level">المستوى {level}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-card border border-card-border" data-testid="container-xp">
            <Trophy className="h-4 w-4 text-chart-3" />
            <span className="text-sm font-semibold" data-testid="text-xp">{xp}</span>
            <span className="text-xs text-muted-foreground">XP</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-card border border-card-border" data-testid="container-streak">
            <Flame className="h-4 w-4 text-destructive" />
            <span className="text-sm font-semibold" data-testid="text-streak">{streak}</span>
            <span className="text-xs text-muted-foreground">يوم</span>
          </div>
        </div>
      </div>
    </header>
  );
}
