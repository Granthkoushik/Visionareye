export type DriverState = 'normal' | 'fatigue' | 'distracted' | 'asleep';

export interface AlertnessMetrics {
  alertnessScore: number; // 0 to 100
  perclos: number; // Percentage of eye closure: 0.0 to 1.0
  blinkRate: number; // Blinks per minute
  headTilt: number; // Angle in degrees
  sensorStatus: 'active' | 'warning' | 'alert';
  eyeState: 'open' | 'closed' | 'scanning';
}

export interface SpecCategory {
  title: string;
  items: { label: string; value: string }[];
}

export interface DemoRequest {
  fullName: string;
  email: string;
  companyName: string;
  fleetSize: string;
  phone: string;
  notes?: string;
}
