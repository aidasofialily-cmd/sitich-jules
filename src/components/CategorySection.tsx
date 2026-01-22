import React from 'react';
import { Pizza, Fish, Beef, Leaf, CakeSlice, Coffee, Utensils, Flame } from 'lucide-react';

const categories = [
  { name: 'Pizza', icon: Pizza, count: '12 Places' },
  { name: 'Sushi', icon: Fish, count: '8 Places' },
  { name: 'Burgers', icon: Beef, count: '15 Places' },
  { name: 'Salads', icon: Leaf, count: '10 Places' },
  { name: 'Desserts', icon: CakeSlice, count: '6 Places' },
  { name: 'Drinks', icon: Coffee, count: '4 Places' },
  { name: 'Pasta', icon: Utensils, count: '7 Places' },
  { name: 'Tacos', icon: Flame, count: '5 Places' },
];

const CategorySection = () => {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Popular Categories</h2>
          <p className="text-gray-500">Explore food by your favorite cuisine</p>
        </div>
        <button className="text-primary font-bold text-sm hover:underline">View All</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <div
              key={category.name}
              className="flex flex-col items-center p-4 bg-white border border-gray-100 rounded-2xl hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="p-3 bg-gray-50 rounded-xl mb-3 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <Icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-bold text-gray-900">{category.name}</h3>
              <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">{category.count}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CategorySection;
