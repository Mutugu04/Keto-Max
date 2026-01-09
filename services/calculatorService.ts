
import { UserProfile, UserCategory, Aggressiveness, Gender, ActivityLevel } from '../types';

export const calculateBMR = (user: { age: number; weightKg: number; heightCm: number; gender: Gender }) => {
  // Mifflin-St Jeor
  let bmr = (10 * user.weightKg) + (6.25 * user.heightCm) - (5 * user.age);
  return user.gender === Gender.MALE ? bmr + 5 : bmr - 161;
};

export const activityMultipliers: Record<ActivityLevel, number> = {
  [ActivityLevel.SEDENTARY]: 1.2,
  [ActivityLevel.LIGHTLY_ACTIVE]: 1.375,
  [ActivityLevel.MODERATELY_ACTIVE]: 1.55,
  [ActivityLevel.VERY_ACTIVE]: 1.725,
  [ActivityLevel.ATHLETE]: 1.9,
};

export const getBaselineForCategory = (category: UserCategory): number => {
  switch (category) {
    case UserCategory.SEDENTARY_DESK: return 4000;
    case UserCategory.MODERATE_OFFICE: return 6000;
    case UserCategory.ACTIVE_PROFESSIONAL: return 8500;
    case UserCategory.PHYSICAL_LABORER: return 12500;
    default: return 5000;
  }
};

export const calculateDailySteps = (user: UserProfile) => {
  const bmr = calculateBMR(user);
  const tdee = bmr * activityMultipliers[user.activityLevel];
  
  // Loss rate in kg/week
  const weeklyGoalKg = user.aggressiveness || 0.5;
  const targetDeficitPerDay = (weeklyGoalKg * 7700) / 7;
  
  const dietDeficit = tdee - user.calorieTarget;
  const activityDeficitNeeded = Math.max(0, targetDeficitPerDay - dietDeficit);
  
  const caloriesPerStep = 0.04 * (user.weightKg / 70);
  const additionalStepsNeeded = activityDeficitNeeded / caloriesPerStep;
  const baselineSteps = getBaselineForCategory(user.userCategory || UserCategory.SEDENTARY_DESK);
  
  const totalDailyTarget = Math.round(baselineSteps + additionalStepsNeeded);
  const distanceKm = (totalDailyTarget * 0.000762).toFixed(2); // Avg step is 0.762m
  
  return {
    additionalStepsNeeded: Math.round(additionalStepsNeeded),
    totalDailyTarget,
    weeklyTarget: totalDailyTarget * 7,
    distanceKm,
    estimatedCaloriesFromSteps: Math.round(totalDailyTarget * caloriesPerStep),
    weeksToGoal: Math.ceil(Math.abs(user.weightKg - user.targetWeightKg) / weeklyGoalKg)
  };
};

export const getSafetyWarnings = (user: UserProfile) => {
  const warnings: string[] = [];
  const bmi = user.weightKg / ((user.heightCm / 100) ** 2);
  const targetBmi = user.targetWeightKg / ((user.heightCm / 100) ** 2);

  if (targetBmi < 18.5) warnings.push("Target weight is below healthy BMI range.");
  if ((user.aggressiveness || 0) > 1.0) warnings.push("Weight loss rate exceeding 1kg/week is not recommended.");
  
  const minCals = user.gender === Gender.FEMALE ? 1200 : 1500;
  if (user.calorieTarget < minCals) warnings.push(`Calorie intake below ${minCals} is risky for ${user.gender.toLowerCase()} health.`);
  
  // Protein check (approx 1.2g per kg lean mass, here simplified)
  if (user.macros.protein < user.weightKg * 1.0) warnings.push("Ensure adequate protein intake to prevent muscle loss.");

  return warnings;
};

export const getPersonalizedRecommendations = (category: UserCategory) => {
  switch (category) {
    case UserCategory.SEDENTARY_DESK:
      return [
        "Take a 5-minute walk every hour",
        "Use standing desk for 2 hours daily",
        "Walk during phone calls",
        "Park farther from office",
        "Take stairs instead of elevator"
      ];
    case UserCategory.MODERATE_OFFICE:
      return [
        "Walking meetings when possible",
        "Lunch walk (15-20 minutes)",
        "Morning or evening dedicated walks",
        "Weekend activity goals"
      ];
    case UserCategory.ACTIVE_PROFESSIONAL:
    case UserCategory.PHYSICAL_LABORER:
      return [
        "Focus on workout intensity",
        "Strength training recommendations",
        "Recovery day suggestions",
        "Nutrition timing around workouts"
      ];
    default:
      return [];
  }
};
