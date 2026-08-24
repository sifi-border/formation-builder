export type Role = 'GK' | 'DF' | 'MF' | 'FW';

export interface FormationSlot {
  role: Role;
  x: number; // 0-100, percentage of pitch width
  y: number; // 0-100, 0 = attacking end (top), 100 = own goal (bottom)
}

export interface Formation {
  id: string; // e.g. '4-4-2'
  label: string;
  slots: FormationSlot[]; // exactly 11 entries, GK first
}

export interface Player {
  id: string;
  number: number;
  name: string;
  role: Role;
  x: number;
  y: number;
  photoUrl?: string;
}
