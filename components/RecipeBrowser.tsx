
import React, { useState } from 'react';
import { MOCK_RECIPES, MARKET_INFO } from '../constants';
import { Recipe } from '../types';

const RecipeBrowser: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [filter, setFilter] = useState('All');
  const [servings, setServings] = useState(2);

  const categories = ['All', 'Nigerian/African', 'Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  const filteredRecipes = filter === 'All' 
    ? MOCK_RECIPES 
    : MOCK_RECIPES.filter(r => r.category === filter);

  const scaleValue = (val: number) => Math.round((val / 2) * servings);
  const scaleCost = (val: number) => Math.round((val / 2) * servings);

  if (selectedRecipe) {
    const isLocal = selectedRecipe.category === 'Nigerian/African';
    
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
          {selectedRecipe.videoUrl && (
            <button className="absolute bottom-12 right-4 w-12 h-12 bg-lime text-forest rounded-full shadow-lg flex items-center justify-center">
              <i className="fa-solid fa-play"></i>
            </button>
          )}
        </div>
        
        <div className="p-6 -mt-8 bg-white rounded-t-[32px] relative shadow-2xl">
          <div className="flex justify-between items-start mb-1">
            <h1 className="text-2xl font-bold text-gray-800">{selectedRecipe.title}</h1>
            <button className="text-forest"><i className="fa-regular fa-heart text-xl"></i></button>
          </div>
          
          {selectedRecipe.localNames && (
            <div className="flex flex-wrap gap-2 mb-4">
              {Object.entries(selectedRecipe.localNames).map(([lang, name]) => (
                <span key={lang} className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded uppercase">
                  {lang}: {name}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1 text-xs font-bold text-forest">
              <i className="fa-solid fa-clock opacity-50"></i> {selectedRecipe.prepTime}m
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
              <i className="fa-solid fa-gauge-high opacity-50"></i> {selectedRecipe.difficulty}
            </div>
            {selectedRecipe.costPerServing && (
              <div className="flex items-center gap-1 text-xs font-bold text-green-700">
                <i className="fa-solid fa-naira-sign opacity-50"></i> {scaleCost(selectedRecipe.costPerServing).toLocaleString()}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mb-8 bg-forest/5 p-4 rounded-2xl">
            <span className="text-sm font-bold text-forest">Serving Size</span>
            <div className="flex items-center gap-3">
              {[2, 4, 6, 8].map(s => (
                <button 
                  key={s} 
                  onClick={() => setServings(s)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${servings === s ? 'bg-forest text-white shadow-md' : 'bg-white text-forest border border-forest/10'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 mb-8 text-center border-b border-gray-100 pb-8">
            <div className="bg-gray-50 p-3 rounded-2xl">
              <div className="text-[10px] font-bold text-gray-400 uppercase">Kcal</div>
              <div className="font-bold text-gray-700">{scaleValue(selectedRecipe.calories)}</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-2xl">
              <div className="text-[10px] font-bold text-gray-400 uppercase">Fat</div>
              <div className="font-bold text-lime-600">{scaleValue(selectedRecipe.fat)}g</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-2xl">
              <div className="text-[10px] font-bold text-gray-400 uppercase">Prot</div>
              <div className="font-bold text-amber-600">{scaleValue(selectedRecipe.protein)}g</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-2xl">
              <div className="text-[10px] font-bold text-gray-400 uppercase">Net</div>
              <div className="font-bold text-forest">{scaleValue(selectedRecipe.netCarbs)}g</div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <i className="fa-solid fa-basket-shopping text-forest"></i> Ingredients
              </h3>
              <ul className="space-y-4">
                {selectedRecipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex flex-col gap-1 border-b border-gray-50 pb-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-gray-700">
                        {ing.name}
                        {ing.baseQuantity ? (
                          <span className="text-forest ml-2">{(ing.baseQuantity / 2 * servings).toFixed(1)} {ing.unit}</span>
                        ) : (
                          <span className="text-gray-400 ml-2">({ing.amount})</span>
                        )}
                      </span>
                      {ing.alternative && (
                        <span className="text-[10px] bg-amber/10 text-amber-700 px-2 py-0.5 rounded font-bold">Swap: {ing.alternative}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <i className="fa-solid fa-list-check text-forest"></i> Instructions
              </h3>
              <ol className="space-y-6">
                {selectedRecipe.instructions.map((step, i) => (
                  <li key={i} className="flex gap-4 group">
                    <span className="w-6 h-6 rounded-full bg-forest/10 text-forest flex items-center justify-center shrink-0 font-bold text-xs group-hover:bg-forest group-hover:text-white transition-colors">
                      {i+1}
                    </span>
                    <p className="text-sm text-gray-600 leading-relaxed pt-0.5">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            {isLocal && (
              <div className="bg-white border-2 border-forest/10 p-6 rounded-3xl space-y-4">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <i className="fa-solid fa-location-dot text-forest"></i> Where to Buy
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {MARKET_INFO.online.map((link, i) => (
                    <a 
                      key={i} href={link.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-forest/5 transition-colors"
                    >
                      <i className="fa-solid fa-globe text-xs text-gray-400"></i>
                      <span className="text-xs font-bold text-gray-600">{link.name}</span>
                    </a>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Local Market Tips</p>
                  <p className="text-xs text-gray-500 italic">"Try Mile 12 (Lagos) for bulk veggies or Kurmi Market (Kano) for authentic spices."</p>
                </div>
              </div>
            )}
          </div>

          <div className="h-24"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Explore Recipes</h1>
        <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
          <i className="fa-solid fa-sliders text-sm"></i>
        </button>
      </header>

      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap border transition-all ${
              filter === cat ? 'bg-forest text-white border-forest shadow-lg' : 'bg-white text-gray-400 border-gray-100 hover:border-forest/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6">
        {filteredRecipes.map(recipe => (
          <div 
            key={recipe.id} 
            onClick={() => setSelectedRecipe(recipe)}
            className="group bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl border border-gray-50 transition-all cursor-pointer"
          >
            <div className="relative h-52">
              <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 left-4 flex gap-2">
                <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-[10px] font-bold text-forest shadow-sm">
                  {recipe.netCarbs}g Net Carbs
                </div>
                {recipe.category === 'Nigerian/African' && (
                  <div className="bg-forest text-white px-3 py-1.5 rounded-full text-[10px] font-bold shadow-sm">
                    Local Favorite
                  </div>
                )}
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2 text-gray-800">{recipe.title}</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                  <span>{recipe.prepTime} min</span>
                  <span>{recipe.difficulty}</span>
                  <span>{recipe.calories} kCal</span>
                </div>
                <div className="w-8 h-8 bg-forest/5 text-forest rounded-full flex items-center justify-center group-hover:bg-forest group-hover:text-white transition-colors">
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeBrowser;
