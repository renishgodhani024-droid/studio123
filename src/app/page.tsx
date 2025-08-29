import { MapView } from '@/components/map';
import { getIncidents } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const incidents = getIncidents();

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Incident Map
        </h1>
      </div>
      <Card className="col-span-4">
        <CardHeader>
          <CardTitle>Real-Time Incident Locations</CardTitle>
        </CardHeader>
        <CardContent className="pl-2">
          <div className="h-[60vh] w-full rounded-lg overflow-hidden">
            <MapView incidents={incidents} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
