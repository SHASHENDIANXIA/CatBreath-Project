
export enum HealthStatus {
  NORMAL = 'Normal',
  SLIGHTLY_HIGH = 'Slightly High',
  ALERT = 'Alert',
  ATTENTION = 'Attention',
  RELAXED = 'Relaxed',
  ACTIVE = 'Active'
}

export interface Measurement {
  id: string;
  bpm: number;
  status: HealthStatus;
  date: string;
  state: 'Resting' | 'Active' | 'Sleeping';
  note?: string;
}

export interface CatProfile {
  name: string;
  age: string;
  weight: string;
  breed: string;
  imageUrl: string;
}

export type ViewType = 'splash' | 'dashboard' | 'camera' | 'result' | 'history';
