import { UserProfile } from '@/components/user-profile';
import { getCurrentUser, getIncidentsByUserId } from '@/lib/data';

export default function ProfilePage() {
  // In a real app, you'd get the logged-in user's ID
  const currentUser = getCurrentUser();
  const userIncidents = getIncidentsByUserId(currentUser.id);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          My Profile
        </h1>
      </div>
      <UserProfile user={currentUser} incidents={userIncidents} />
    </div>
  );
}
