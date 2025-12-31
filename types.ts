
export interface User {
  email: string;
  isAdmin?: boolean;
}

export interface Training {
  id: string;
  title: string;
  description: string;
  topics: string[];
  icon: 'Monitor' | 'FileUp' | 'ClipboardList';
  color: 'blue' | 'teal' | 'purple';
}

export interface TimeSlot {
  id: string;
  trainingId: string;
  date: string; // ISO string (YYYY-MM-DD)
  time: string; // HH:mm AM/PM
  trainer: string;
  capacity: number;
  enrolledCount: number;
}

export interface Booking {
  id: string;
  userEmail: string;
  trainingId: string;
  slotId: string;
  date: string;
  time: string;
  timestamp: number;
}
