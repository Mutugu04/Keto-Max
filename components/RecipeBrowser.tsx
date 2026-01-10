
import React, { useState } from 'react';
import { MOCK_RECIPES } from '../constants';
import { Recipe } from '../types';

const RecipeBrowser: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [filter, setFilter] = useState('All');
  const [servings, setServings] = useState(2);

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  const filteredRecipes = filter === 'All' 
    ? MOCK_RECIPES 
    : MOCK_RECIPES.filter(r => r.category === filter);

  const scaleValue = (val: number) => Math.round((val / 2) * servings);

  if (selectedRecipe) {
    return (
      <div className="bg-white min-h-screen">
        <div className="relative h-72">
          <img src={selectedRecipe.image} alt={selectedRecipe.title} className="w-full h-full object-cover" />
          <button 
            onClick={() => { setSelectedRecipe(null); setServings(2); }}
            className="absolute top-4 left-4 w-10 h-10 bg-black/40 text-white rounded-full flex items-center justify-center backdrop-blur-md"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
        </div>
        
        <div className="p-6 -mt-8 bg-white rounded-t-[40px] relative shadow-2xl">
          <div className="flex justify-between items-start mb-1">
            <h1 className="text-3xl font-bold text-gray-800 leading-tight">{selectedRecipe.title}</h1>
            <button className="text-forest"><i className="fa-regular fa-heart text-2xl"></i></button>
          </div>
          
          <div className="flex items-center gap-4 mb-6 mt-2">
            <div className="flex items-center gap-1 text-xs font-bold text-forest bg-forest/5 px-3 py-1 rounded-full">
              <i className="fa-solid fa-clock opacity-50"></i> {selectedRecipe.prepTime}m
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber/5 px-3 py-1 rounded-full">
              <i className="fa-solid fa-gauge-high opacity-50"></i> {selectedRecipe.difficulty}
            </div>
          </div>

          <div className="flex items-center justify-between mb-8 bg-gray-50 p-5 rounded-3xl">
            <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Servings</span>
            <div className="flex items-center gap-3">
              {[2, 4, 6].map(s => (
                <button 
                  key={s} 
                  onClick={() => setServings(s)}
                  className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${servings === s ? 'bg-forest text-white shadow-lg' : 'bg-white text-gray-400 border border-gray-100'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 mb-8 text-center">
            <div className="bg-gray-50 p-4 rounded-3xl">
              <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Kcal</div>
              <div className="font-bold text-gray-800">{scaleValue(selectedRecipe.calories)}</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-3xl">
              <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Fat</div>
              <div className="font-bold text-forest">{scaleValue(selectedRecipe.fat)}g</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-3xl">
              <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Prot</div>
              <div className="font-bold text-amber-600">{scaleValue(selectedRecipe.protein)}g</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-3xl">
              <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">Net</div>
              <div className="font-bold text-forest">{scaleValue(selectedRecipe.netCarbs)}g</div>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h3 className="font-bold text-xl mb-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-forest/10 flex items-center justify-center text-forest">
                  <i className="fa-solid fa-basket-shopping text-sm"></i>
                </div>
                Ingredients
              </h3>
              <ul className="space-y-4">
                {selectedRecipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex justify-between items-center pb-3 border-b border-gray-50">
                    <span className="text-sm font-medium text-gray-700">{ing.name}</span>
                    <span className="text-sm font-bold text-forest">
                      {ing.baseQuantity ? (ing.baseQuantity / 2 * servings).toFixed(1) : ''} {ing.unit || ing.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-xl mb-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber/10 flex items-center justify-center text-amber">
                  <i className="fa-solid fa-list-check text-sm"></i>
                </div>
                Instructions
              </h3>
              <ol className="space-y-6">
                {selectedRecipe.instructions.map((step, i) => (
                  <li key={i} className="flex gap-5">
                    <span className="w-8 h-8 rounded-2xl bg-gray-50 text-gray-400 flex items-center justify-center shrink-0 font-bold text-xs">
                      {i+1}
                    </span>
                    <p className="text-sm text-gray-600 leading-relaxed pt-1">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="h-24"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 animate-fade-in">
      <header className="flex justify-between items-center">
        <div>
          <span className="text-[10px] font-bold text-forest uppercase tracking-[0.2em] mb-1 block">Healthy Meals</span>
          <h1 className="text-3xl font-bold text-gray-900">Keto Gallery</h1>
        </div>
      </header>

      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-3 rounded-2xl text-xs font-bold whitespace-nowrap transition-all duration-300 shadow-sm ${
              filter === cat ? 'bg-forest text-white shadow-forest/20' : 'bg-white text-gray-400 border border-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-8">
        {filteredRecipes.map(recipe => (
          <div 
            key={recipe.id} 
            onClick={() => setSelectedRecipe(recipe)}
            className="group bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl border border-gray-50 transition-all cursor-pointer"
          >
            <div className="relative h-64 overflow-hidden">
              <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-6 left-6">
                <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-bold text-forest shadow-lg">
                  {recipe.netCarbs}g Net Carbs
                </div>
              </div>
              <div className="absolute bottom-6 left-6">
                <div className="bg-forest text-white px-4 py-2 rounded-2xl text-[10px] font-bold shadow-lg uppercase tracking-widest">
                  {recipe.category}
                </div>
              </div>
            </div>
            <div className="p-8">
              <h3 className="font-bold text-xl mb-3 text-gray-800 group-hover:text-forest transition-colors">{recipe.title}</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-[11px] text-gray-400 font-bold uppercase tracking-widest">
                  <span>{recipe.prepTime} min</span>
                  <span>{recipe.difficulty}</span>
                </div>
                <div className="w-12 h-12 bg-forest/5 text-forest rounded-2xl flex items-center justify-center group-hover:bg-forest group-hover:text-white transition-all shadow-sm">
                  <i className="fa-solid fa-arrow-right"></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="h-24"></div>
    </div>
  );
};

export default RecipeBrowser;
