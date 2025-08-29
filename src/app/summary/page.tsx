import { WeeklySummary } from '@/components/weekly-summary';

export default function SummaryPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Weekly Incident Summary
        </h1>
      </div>
      <p className="text-muted-foreground">
        An AI-generated summary of validated incident reports for the past week.
      </p>
      <WeeklySummary />
    </div>
  );
}
