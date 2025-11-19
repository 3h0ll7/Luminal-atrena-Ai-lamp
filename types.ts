export interface LampState {
  isOn: boolean;
  color: string; // Hex code
  brightness: number; // 0-100
  temperature: number; // 0 (Cool) - 100 (Warm)
  mode: 'manual' | 'ai';
}

export interface AIResponse {
  color: string;
  brightness: number;
  message: string;
  thoughtProcess?: string;
}

export enum LightingMood {
  FOCUS = 'Focus',
  RELAX = 'Relax',
  PARTY = 'Party',
  ROMANCE = 'Romance',
  CYBERPUNK = 'Cyberpunk'
}