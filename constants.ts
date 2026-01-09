
import { Recipe, Exercise } from './types';
import { NIGERIAN_RECIPES, NIGERIAN_FOOD_DATABASE } from './nigerianData';

export const MOCK_RECIPES: Recipe[] = [
  ...NIGERIAN_RECIPES,
  {
    id: '2',
    title: 'Avocado & Egg Salad',
    image: 'https://picsum.photos/seed/salad/400/300',
    prepTime: 10,
    difficulty: 'Easy',
    calories: 450,
    fat: 38,
    protein: 18,
    carbs: 8,
    netCarbs: 3,
    category: 'Breakfast',
    ingredients: [
      { name: 'Avocado', amount: '1 whole', baseQuantity: 1, unit: 'whole' },
      { name: 'Eggs', amount: '2 large', baseQuantity: 2, unit: 'pcs' },
      { name: 'Olive Oil', amount: '1 tbsp', baseQuantity: 1, unit: 'tbsp' }
    ],
    instructions: ['Boil eggs.', 'Mash avocado.', 'Combine with salt and pepper.']
  }
];

export const ALL_FOODS = [...NIGERIAN_FOOD_DATABASE];

export const MOCK_EXERCISES: Exercise[] = [
  // --- TECH NECK RELIEF ---
  {
    id: 'tn1',
    title: 'Chin Tucks',
    duration: 5,
    caloriesBurned: 5,
    targetMuscles: ['Deep Neck Flexors'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Tech Neck Relief'
  },
  {
    id: 'tn2',
    title: 'Neck Rotations',
    duration: 3,
    caloriesBurned: 3,
    targetMuscles: ['Cervical Spine'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Tech Neck Relief'
  },
  {
    id: 'tn3',
    title: 'Upper Trapezius Stretch',
    duration: 2,
    caloriesBurned: 2,
    targetMuscles: ['Upper Back', 'Shoulders'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Tech Neck Relief'
  },
  {
    id: 'tn4',
    title: 'Levator Scapulae Stretch',
    duration: 2,
    caloriesBurned: 2,
    targetMuscles: ['Neck', 'Scapula'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Tech Neck Relief'
  },

  // --- BACK PAIN PREVENTION ---
  {
    id: 'bp1',
    title: 'Cat-Cow Chair Stretch',
    duration: 5,
    caloriesBurned: 8,
    targetMuscles: ['Lumbar Spine', 'Mid Back'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Back Pain Prevention'
  },
  {
    id: 'bp2',
    title: 'Seated Spinal Twist',
    duration: 4,
    caloriesBurned: 5,
    targetMuscles: ['Thoracic Spine'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Back Pain Prevention'
  },
  {
    id: 'bp3',
    title: 'Hip Flexor Stretch',
    duration: 5,
    caloriesBurned: 10,
    targetMuscles: ['Hips', 'Psoas'],
    difficulty: 'Medium',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Back Pain Prevention'
  },
  {
    id: 'bp4',
    title: 'Glute Squeezes',
    duration: 3,
    caloriesBurned: 5,
    targetMuscles: ['Glutes'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Back Pain Prevention'
  },

  // --- WRIST & CARPAL TUNNEL ---
  {
    id: 'wc1',
    title: 'Wrist Circles',
    duration: 2,
    caloriesBurned: 3,
    targetMuscles: ['Wrists', 'Forearms'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Wrist & Carpal Tunnel'
  },
  {
    id: 'wc2',
    title: 'Prayer Stretch',
    duration: 2,
    caloriesBurned: 2,
    targetMuscles: ['Wrist Flexors'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Wrist & Carpal Tunnel'
  },
  {
    id: 'wc3',
    title: 'Finger Spreads',
    duration: 2,
    caloriesBurned: 2,
    targetMuscles: ['Fingers', 'Hands'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Wrist & Carpal Tunnel'
  },
  {
    id: 'wc4',
    title: 'Tendon Glides',
    duration: 3,
    caloriesBurned: 3,
    targetMuscles: ['Tendons', 'Hands'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKVUn7iM8FMEU24/giphy.gif',
    category: 'Desk',
    subCategory: 'Wrist & Carpal Tunnel'
  },

  // --- EYE STRAIN ---
  {
    id: 'es1',
    title: '20-20-20 Rule',
    duration: 1,
    caloriesBurned: 0,
    targetMuscles: ['Eye Ciliary Muscles'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKMGW1LgO379E9a/giphy.gif',
    category: 'Desk',
    subCategory: 'Eye Strain'
  },
  {
    id: 'es2',
    title: 'Eye Circles',
    duration: 1,
    caloriesBurned: 0,
    targetMuscles: ['Eye Muscles'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKMGW1LgO379E9a/giphy.gif',
    category: 'Desk',
    subCategory: 'Eye Strain'
  },
  {
    id: 'es3',
    title: 'Palming',
    duration: 1,
    caloriesBurned: 0,
    targetMuscles: ['Optic Nerve Relief'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKMGW1LgO379E9a/giphy.gif',
    category: 'Desk',
    subCategory: 'Eye Strain'
  },
  {
    id: 'es4',
    title: 'Focus Shifting',
    duration: 2,
    caloriesBurned: 0,
    targetMuscles: ['Focusing Muscles'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7TKMGW1LgO379E9a/giphy.gif',
    category: 'Desk',
    subCategory: 'Eye Strain'
  },

  // --- SEATED STRENGTH ---
  {
    id: 'ss1',
    title: 'Chair Dips',
    duration: 10,
    caloriesBurned: 25,
    targetMuscles: ['Triceps', 'Chest'],
    difficulty: 'Medium',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/uVOTxRsk71vpa/giphy.gif',
    category: 'Desk',
    subCategory: 'Seated Strength'
  },
  {
    id: 'ss2',
    title: 'Seated Leg Raises',
    duration: 8,
    caloriesBurned: 20,
    targetMuscles: ['Quads', 'Core'],
    difficulty: 'Medium',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/uVOTxRsk71vpa/giphy.gif',
    category: 'Desk',
    subCategory: 'Seated Strength'
  },
  {
    id: 'ss3',
    title: 'Desk Push-Ups',
    duration: 12,
    caloriesBurned: 30,
    targetMuscles: ['Pectorals', 'Triceps'],
    difficulty: 'Medium',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/uVOTxRsk71vpa/giphy.gif',
    category: 'Desk',
    subCategory: 'Seated Strength'
  },
  {
    id: 'ss4',
    title: 'Isometric Ab Squeeze',
    duration: 3,
    caloriesBurned: 10,
    targetMuscles: ['Core', 'Abs'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/uVOTxRsk71vpa/giphy.gif',
    category: 'Desk',
    subCategory: 'Seated Strength'
  },
  {
    id: 'ss5',
    title: 'Calf Raises',
    duration: 5,
    caloriesBurned: 15,
    targetMuscles: ['Gastrocnemius'],
    difficulty: 'Easy',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/uVOTxRsk71vpa/giphy.gif',
    category: 'Desk',
    subCategory: 'Seated Strength'
  },

  // --- QUICK ENERGY BOOSTERS ---
  {
    id: 'qe1',
    title: 'Desk Marching',
    duration: 1,
    caloriesBurned: 20,
    targetMuscles: ['Full Body', 'Cardio'],
    difficulty: 'Medium',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/uVOTxRsk71vpa/giphy.gif',
    category: 'Desk',
    subCategory: 'Quick Energy Boosters'
  },

  {
    id: 'e3',
    title: 'Bodyweight Squats',
    duration: 15,
    caloriesBurned: 120,
    targetMuscles: ['Quads', 'Glutes'],
    difficulty: 'Medium',
    videoUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHYwdWp2ZXl2ZDJ2eXYyeXYyeXYyeXYyeXYyeXYyeXYyeXYmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/uVOTxRsk71vpa/giphy.gif',
    category: 'Home'
  }
];

export const MARKET_INFO = {
  online: [
    { name: 'Jumia Food', url: 'https://food.jumia.com.ng' },
    { name: 'Konga Food', url: 'https://www.konga.com/category/konga-groceries' },
    { name: 'FoodLocker', url: 'https://www.foodlocker.com' }
  ],
  localMarkets: [
    { city: 'Lagos', name: 'Mile 12 Market', specialty: 'Vegetables & Grains' },
    { city: 'Lagos', name: 'Balogun Market', specialty: 'Meat & Spices' },
    { city: 'Kano', name: 'Kurmi Market', specialty: 'Traditional spices & Kilishi' },
    { city: 'Kano', name: 'Sabon Gari Market', specialty: 'General Groceries' }
  ]
};
