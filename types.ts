
export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
}

export enum ActivityLevel {
  SEDENTARY = 'Sedentary',
  LIGHTLY_ACTIVE = 'Lightly Active',
  MODERATELY_ACTIVE = 'Moderately Active',
  VERY_ACTIVE = 'Very Active',
  ATHLETE = 'Athlete',
}

export enum UserCategory {
  SEDENTARY_DESK = 'Sedentary Desk Worker',
  MODERATE_OFFICE = 'Moderate Office Worker',
  ACTIVE_PROFESSIONAL = 'Active Professional',
  PHYSICAL_LABORER = 'Physical Laborer',
}

export enum Aggressiveness {
  CONSERVATIVE = 0.25,
  MODERATE = 0.5,
  AGGRESSIVE = 0.75,
  MAXIMUM = 1.0,
}

export enum WorkType {
  OFFICE = 'Office/Desk',
  MANUAL = 'Manual Labor',
  MIXED = 'Mixed',
}

export enum Goal {
  WEIGHT_LOSS = 'Weight Loss',
  MUSCLE_GAIN = 'Muscle Gain',
  DIABETES_MGMT = 'Diabetes Management',
  GENERAL_HEALTH = 'General Health',
}

export enum FastingProtocol {
  NONE = 'None',
  P16_8 = '16:8',
  P18_6 = '18:6',
  P20_4 = '20:4',
  OMAD = 'OMAD',
}

export interface UserProfile {
  name: string;
  age: number;
  gender: Gender;
  heightCm: number;
  weightKg: number;
  targetWeightKg: number;
  goal: Goal;
  activityLevel: ActivityLevel;
  workType: WorkType;
  restrictions: string[];
  location: string;
  fastingPreference: FastingProtocol;
  calorieTarget: number;
  macros: {
    fat: number;
    protein: number;
    carbs: number;
  };
  dailyStepTarget: number;
  weeksToGoal: number;
  userCategory?: UserCategory;
  aggressiveness?: Aggressiveness;
  // App Preferences
  useMetric?: boolean;
  notificationsEnabled?: boolean;
  darkMode?: boolean;
}

export interface FoodItem {
  id: string;
  name: string;
  localNames?: { hausa?: string; yoruba?: string; igbo?: string };
  calories: number;
  fat: number;
  protein: number;
  carbs: number;
  netCarbs: number;
  servingSize: string;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack' | 'Protein' | 'Vegetable' | 'Fat' | 'Drink';
  marketInfo?: {
    location?: string;
    seasonalNote?: string;
    estimatedPriceNaira?: string;
  };
}

export interface Recipe {
  id: string;
  title: string;
  localNames?: { hausa?: string; yoruba?: string; igbo?: string };
  image: string;
  prepTime: number;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  calories: number;
  fat: number;
  protein: number;
  carbs: number;
  netCarbs: number;
  ingredients: { name: string; amount: string; alternative?: string; unit?: string; baseQuantity?: number }[];
  instructions: string[];
  category: string;
  costPerServing?: number;
  videoUrl?: string;
  marketLinks?: { name: string; url: string }[];
}

export interface Exercise {
  id: string;
  title: string;
  duration: number;
  caloriesBurned: number;
  targetMuscles: string[];
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  videoUrl: string;
  category: 'Desk' | 'Home' | 'Gym' | 'Walking';
  subCategory?: string;
}

export interface DailyLog {
  date: string;
  foods: FoodItem[];
  waterGlasses: number;
  steps: number;
  fastingStartTime?: string;
  isFasting: boolean;
  weight?: number;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: number;
  feedback?: 'up' | 'down';
  isPinned?: boolean;
}
