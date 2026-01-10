
import { FoodItem, Recipe } from './types';

export const KETO_FOOD_DATABASE: FoodItem[] = [
  { id: 'k1', name: 'Avocado', calories: 160, fat: 15, protein: 2, carbs: 9, netCarbs: 2, servingSize: '100g', category: 'Fat' },
  { id: 'k2', name: 'Eggs (Boiled)', calories: 78, fat: 5, protein: 6, carbs: 0.6, netCarbs: 0.6, servingSize: '1 large', category: 'Protein' },
  { id: 'k3', name: 'Salmon Fillet', calories: 208, fat: 13, protein: 20, carbs: 0, netCarbs: 0, servingSize: '100g', category: 'Protein' },
  { id: 'k4', name: 'Ribeye Steak', calories: 291, fat: 22, protein: 24, carbs: 0, netCarbs: 0, servingSize: '100g', category: 'Protein' },
  { id: 'k5', name: 'Macadamia Nuts', calories: 718, fat: 76, protein: 8, carbs: 14, netCarbs: 5, servingSize: '100g', category: 'Snack' },
  { id: 'k6', name: 'Spinach', calories: 23, fat: 0.4, protein: 2.9, carbs: 3.6, netCarbs: 1.4, servingSize: '100g', category: 'Vegetable' },
  { id: 'k7', name: 'Cheddar Cheese', calories: 402, fat: 33, protein: 25, carbs: 1.3, netCarbs: 1.3, servingSize: '100g', category: 'Fat' },
];

export const KETO_RECIPES: Recipe[] = [
  {
    id: 'b1',
    title: 'Avocado & Bacon Omelette',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800',
    prepTime: 15,
    difficulty: 'Easy',
    calories: 420,
    fat: 35,
    protein: 22,
    carbs: 6,
    netCarbs: 3,
    category: 'Breakfast',
    ingredients: [
      { name: 'Eggs', amount: '3 large', baseQuantity: 3, unit: 'pcs' },
      { name: 'Bacon', amount: '2 strips', baseQuantity: 2, unit: 'strips' },
      { name: 'Avocado', amount: '1/2 medium', baseQuantity: 0.5, unit: 'whole' },
      { name: 'Heavy Cream', amount: '1 tbsp', baseQuantity: 1, unit: 'tbsp' }
    ],
    instructions: [
      'Fry bacon until crispy, then set aside.',
      'Whisk eggs with cream and pour into the same pan.',
      'When eggs are set, add sliced avocado and crumbled bacon.',
      'Fold and serve hot.'
    ]
  },
  {
    id: 'l1',
    title: 'Chicken Caesar Salad (No Croutons)',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&q=80&w=800',
    prepTime: 20,
    difficulty: 'Easy',
    calories: 380,
    fat: 28,
    protein: 32,
    carbs: 5,
    netCarbs: 3,
    category: 'Lunch',
    ingredients: [
      { name: 'Grilled Chicken Breast', amount: '150g', baseQuantity: 150, unit: 'g' },
      { name: 'Romaine Lettuce', amount: '2 cups', baseQuantity: 2, unit: 'cups' },
      { name: 'Parmesan Cheese', amount: '1/4 cup', baseQuantity: 0.25, unit: 'cup' },
      { name: 'Caesar Dressing', amount: '2 tbsp', baseQuantity: 2, unit: 'tbsp' }
    ],
    instructions: [
      'Chop the romaine lettuce into bite-sized pieces.',
      'Slice the grilled chicken breast.',
      'Toss lettuce, chicken, and dressing in a large bowl.',
      'Top with shaved parmesan cheese.'
    ]
  },
  {
    id: 'd1',
    title: 'Garlic Butter Ribeye & Asparagus',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=800',
    prepTime: 25,
    difficulty: 'Medium',
    calories: 650,
    fat: 52,
    protein: 48,
    carbs: 4,
    netCarbs: 2,
    category: 'Dinner',
    ingredients: [
      { name: 'Ribeye Steak', amount: '250g', baseQuantity: 250, unit: 'g' },
      { name: 'Asparagus', amount: '1 bunch', baseQuantity: 1, unit: 'bunch' },
      { name: 'Salted Butter', amount: '2 tbsp', baseQuantity: 2, unit: 'tbsp' },
      { name: 'Minced Garlic', amount: '1 tsp', baseQuantity: 1, unit: 'tsp' }
    ],
    instructions: [
      'Season steak generously with salt and pepper.',
      'Sear steak in a hot cast-iron skillet for 3-4 mins per side.',
      'Add butter and garlic, basting the steak for the last 2 mins.',
      'Remove steak and sauté asparagus in the remaining garlic butter.'
    ]
  },
  {
    id: 's1',
    title: 'Keto Cheese & Pepperoni Crisps',
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=800',
    prepTime: 10,
    difficulty: 'Easy',
    calories: 210,
    fat: 18,
    protein: 12,
    carbs: 2,
    netCarbs: 2,
    category: 'Snacks',
    ingredients: [
      { name: 'Shredded Mozzarella', amount: '1/2 cup', baseQuantity: 0.5, unit: 'cup' },
      { name: 'Pepperoni Slices', amount: '10 pcs', baseQuantity: 10, unit: 'pcs' }
    ],
    instructions: [
      'Preheat oven to 400°F (200°C).',
      'Place small piles of cheese on a parchment-lined baking sheet.',
      'Press a pepperoni slice into each pile.',
      'Bake for 5-7 minutes until edges are golden and crispy.'
    ]
  }
];
