export type IncidentType = 'Cutting' | 'Dumping' | 'Pollution' | 'Other';

export type IncidentStatus = 'pending' | 'validated' | 'rejected';

export interface Incident {
  id: string;
  type: IncidentType;
  description: string;
  latitude: number;
  longitude: number;
  date: string;
  status: IncidentStatus;
  photoUrl: string;
  dataAiHint?: string;
  userId: string;
  validationReason?: string;
}

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  dataAiHint?: string;
  points: number;
  reports: number;
}
