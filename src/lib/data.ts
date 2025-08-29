import type { User, Incident } from './types';
import { format } from 'date-fns';

let users: User[] = [
  { id: 'user-1', name: 'Alex Ray', avatarUrl: 'https://picsum.photos/id/1005/100/100', points: 120, reports: 12, dataAiHint: "avatar person" },
  { id: 'user-2', name: 'Jordan Lee', avatarUrl: 'https://picsum.photos/id/1012/100/100', points: 90, reports: 9, dataAiHint: "avatar person" },
  { id: 'user-3', name: 'Casey Smith', avatarUrl: 'https://picsum.photos/id/1027/100/100', points: 70, reports: 7, dataAiHint: "avatar person" },
  { id: 'user-4', name: 'Taylor Green', avatarUrl: 'https://picsum.photos/id/1011/100/100', points: 50, reports: 5, dataAiHint: "avatar person" },
  { id: 'user-5', name: 'Morgan Blue', avatarUrl: 'https://picsum.photos/id/1014/100/100', points: 20, reports: 2, dataAiHint: "avatar person" },
];

let incidents: Incident[] = [
  {
    id: 'inc-1',
    type: 'Cutting',
    description: 'Large area of mangroves illegally cleared near the river mouth.',
    latitude: 1.289,
    longitude: 103.845,
    date: '2023-10-26T10:00:00Z',
    status: 'validated',
    photoUrl: 'https://picsum.photos/id/1015/400/300',
    dataAiHint: "mangrove cut",
    userId: 'user-1',
    validationReason: 'Satellite imagery confirms recent deforestation in the area.'
  },
  {
    id: 'inc-2',
    type: 'Dumping',
    description: 'Construction debris and plastic waste dumped in the water.',
    latitude: 1.314,
    longitude: 103.95,
    date: '2023-10-25T14:30:00Z',
    status: 'validated',
    photoUrl: 'https://picsum.photos/id/1016/400/300',
    dataAiHint: "waste pollution",
    userId: 'user-2',
    validationReason: 'Photo evidence is clear and location matches known dumping sites.'
  },
  {
    id: 'inc-3',
    type: 'Pollution',
    description: 'Visible oil slick and chemical smell reported.',
    latitude: 1.405,
    longitude: 103.902,
    date: '2023-10-24T09:00:00Z',
    status: 'rejected',
    photoUrl: 'https://picsum.photos/id/1018/400/300',
    dataAiHint: "oil slick",
    userId: 'user-3',
    validationReason: 'Image is too blurry to confirm presence of oil slick.'
  },
  {
    id: 'inc-4',
    type: 'Cutting',
    description: 'A few trees were cut down for firewood.',
    latitude: 1.3521,
    longitude: 103.8198,
    date: '2023-10-23T18:00:00Z',
    status: 'validated',
    photoUrl: 'https://picsum.photos/id/1019/400/300',
    dataAiHint: "tree stump",
    userId: 'user-1',
    validationReason: 'Clear evidence of recent cutting.'
  },
];

// --- API Functions ---

export const getUsers = (): User[] => {
  return users;
};

export const getCurrentUser = (): User => {
  // In a real app, this would be determined by authentication
  return users[0];
};

export const getIncidents = (): Incident[] => {
  return incidents;
};

export const getIncidentsByUserId = (userId: string): Incident[] => {
  return incidents.filter((incident) => incident.userId === userId).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const addIncident = (data: Omit<Incident, 'id' | 'date' | 'userId'>, userId: string) => {
    const newIncident: Incident = {
        id: `inc-${Date.now()}`,
        date: new Date().toISOString(),
        userId,
        ...data,
    };
    incidents.unshift(newIncident); // Add to the beginning of the array
    const user = users.find(u => u.id === userId);
    if (user) {
        user.reports += 1;
    }
};

export const updateUserPoints = (userId: string, pointsToAdd: number) => {
    const user = users.find(u => u.id === userId);
    if(user) {
        user.points += pointsToAdd;
    }
};
