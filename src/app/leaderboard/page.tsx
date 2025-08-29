import { LeaderboardTable } from '@/components/leaderboard-table';
import { getUsers } from '@/lib/data';

export default function LeaderboardPage() {
  const users = getUsers().sort((a, b) => b.points - a.points);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Leaderboard
        </h1>
      </div>
      <p className="text-muted-foreground">
        See who is making the biggest impact in mangrove conservation.
      </p>
      <LeaderboardTable users={users} />
    </div>
  );
}
