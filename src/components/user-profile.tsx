import type { User, Incident } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Axe, CheckCircle, Clock, Trash2, Biohazard, HelpCircle, Award, Star, Shield } from 'lucide-react';

interface UserProfileProps {
  user: User;
  incidents: Incident[];
}

const incidentIcons = {
  Cutting: Axe,
  Dumping: Trash2,
  Pollution: Biohazard,
  Other: HelpCircle,
};

const getBadge = (points: number) => {
    if (points > 100) return { icon: Award, label: "Elite Guardian", color: "text-yellow-500" };
    if (points > 50) return { icon: Shield, label: "Senior Sentinel", color: "text-gray-500" };
    if (points > 10) return { icon: Star, label: "Mangrove Monitor", color: "text-yellow-700" };
    return null;
}

export function UserProfile({ user, incidents }: UserProfileProps) {
  const userBadge = getBadge(user.points);
  
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 flex flex-col md:flex-row items-center gap-6">
          <Avatar className="h-24 w-24 border-2 border-primary">
            <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="avatar person" />
            <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold font-headline">{user.name}</h2>
            {userBadge && (
                <div className={`mt-2 flex items-center justify-center md:justify-start gap-2 font-semibold ${userBadge.color}`}>
                    <userBadge.icon className="w-5 h-5" />
                    <span>{userBadge.label}</span>
                </div>
            )}
          </div>
          <div className="flex gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold">{user.points}</p>
              <p className="text-sm text-muted-foreground">Points</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{user.reports}</p>
              <p className="text-sm text-muted-foreground">Reports</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>My Reported Incidents</CardTitle>
          <CardDescription>A log of all your contributions to mangrove protection.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {incidents.length > 0 ? (
              incidents.map((incident) => {
                const Icon = incidentIcons[incident.type];
                return (
                  <div key={incident.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <img
                      src={incident.photoUrl}
                      alt={incident.description}
                      className="w-24 h-24 object-cover rounded-md"
                      width={96}
                      height={96}
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                           <h3 className="font-semibold flex items-center gap-2">
                            <Icon className="w-4 h-4 text-muted-foreground" />
                            {incident.type}
                           </h3>
                           <p className="text-sm text-muted-foreground mt-1">
                            Reported on {new Date(incident.date).toLocaleDateString()}
                           </p>
                        </div>
                        <Badge variant={incident.status === 'validated' ? 'default' : 'secondary'} className="capitalize">
                            {incident.status === 'validated' ? <CheckCircle className="mr-1 h-3 w-3" /> : <Clock className="mr-1 h-3 w-3" />}
                            {incident.status}
                        </Badge>
                      </div>
                      <p className="text-sm mt-2">{incident.description}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-center text-muted-foreground py-8">
                You haven&apos;t reported any incidents yet.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
