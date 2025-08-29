'use client';

import * as React from 'react';
import { summarizeWeeklyIncidents } from '@/ai/flows/summarize-weekly-incidents';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, FileText } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

export function WeeklySummary() {
  const [summary, setSummary] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setSummary(null);
    try {
      const result = await summarizeWeeklyIncidents({});
      setSummary(result.summary);
      toast({
        title: 'Summary Generated',
        description: 'The weekly incident summary is ready.',
      });
    } catch (error) {
      toast({
        title: 'Error Generating Summary',
        description: 'Could not generate the weekly summary. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Button
        onClick={handleGenerateSummary}
        disabled={isLoading}
        className="bg-accent hover:bg-accent/90 text-accent-foreground"
      >
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <FileText className="mr-2 h-4 w-4" />
        )}
        Generate This Week's Summary
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Summary Report</CardTitle>
          <CardDescription>
            A concise overview of validated incidents.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          )}
          {summary && (
            <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                {summary.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                ))}
            </div>
          )}
          {!isLoading && !summary && (
            <p className="text-muted-foreground">
              Click the button to generate the weekly summary.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
