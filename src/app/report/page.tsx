import { IncidentReportForm } from '@/components/incident-report-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReportIncidentPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Report an Incident
        </h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>New Incident Report</CardTitle>
          <CardDescription>
            Help protect our mangroves. Fill out the form below to report an incident.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <IncidentReportForm />
        </CardContent>
      </Card>
    </div>
  );
}
