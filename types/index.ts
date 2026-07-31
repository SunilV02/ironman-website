export interface Race {
  id: string;
  name: string;
  type: "sprint" | "olympic" | "70.3" | "full" | "running" | "cycling";
  date: string;
  location: string;
  country: string;
  status: "completed" | "upcoming" | "goal";
  distance: {
    swim?: number;
    bike?: number;
    run?: number;
    total?: number;
  };
  time?: string;
  placement?: string;
  notes?: string;
  url?: string;
}

export interface Milestone {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: "completed" | "active" | "upcoming";
  date?: string;
  targetDate?: string;
  icon: string;
  category: "training" | "race" | "life" | "goal";
  stats?: { label: string; value: string }[];
}

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  content: string;
  category: "training" | "race" | "life" | "reflection";
  stats?: { label: string; value: string }[];
  tags: string[];
  image?: string;
  lesson?: string;
}

export interface StravaActivity {
  id: string;
  type: "Run" | "Ride" | "Swim" | "WeightTraining";
  name: string;
  date: string;
  distance: number;
  duration: number;
  elevation?: number;
  calories?: number;
  heartRate?: number;
  pace?: string;
  speed?: number;
  map?: string;
}

export interface TrainingStats {
  weekly: {
    runs: number;
    rides: number;
    swims: number;
    totalHours: number;
    totalDistance: number;
    streak: number;
  };
  monthly: {
    runDistance: number;
    rideDistance: number;
    swimDistance: number;
    elevation: number;
    calories: number;
  };
  allTime: {
    totalActivities: number;
    longestRun: number;
    longestRide: number;
    longestSwim: number;
    totalHours: number;
  };
  currentLoad: number;
  fitnessScore: number;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  unit: string;
  deadline?: string;
  category: "swim" | "bike" | "run" | "overall";
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlockedAt?: string;
  icon: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  locked: boolean;
}
