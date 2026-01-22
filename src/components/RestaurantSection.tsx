import React from 'react';
import Image from 'next/image';
import { Star, Clock, Heart } from 'lucide-react';

const restaurants = [
  {
    id: 1,
    name: "The Green Kitchen",
    cuisine: "Salads, Healthy",
    rating: 4.9,
    reviews: "500+",
    time: "15-20 min",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400",
    featured: true
  },
  {
    id: 2,
    name: "Burger Craft",
    cuisine: "Burgers, American",
    rating: 4.7,
    reviews: "1.2k",
    time: "20-30 min",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=400",
    featured: false
  },
  {
    id: 3,
    name: "Pasta Paradiso",
    cuisine: "Italian, Pasta",
    rating: 4.8,
    reviews: "800+",
    time: "25-35 min",
    image: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=400",
    featured: true
  },
  {
    id: 4,
    name: "Sushi Zen",
    cuisine: "Japanese, Sushi",
    rating: 4.9,
    reviews: "300+",
    time: "30-40 min",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400",
    featured: false
  },
  {
    id: 5,
    name: "Taco Fiesta",
    cuisine: "Mexican, Tacos",
    rating: 4.6,
    reviews: "900+",
    time: "15-25 min",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=400",
    featured: false
  },
  {
    id: 6,
    name: "Sweet Delights",
    cuisine: "Desserts, Bakery",
    rating: 4.8,
    reviews: "150+",
    time: "10-20 min",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400",
    featured: false
  }
];

const RestaurantSection = () => {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Featured Restaurants</h2>
          <p className="text-gray-500">Handpicked premium dining options</p>
        </div>
        <button className="text-primary font-bold text-sm hover:underline">Explore More</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {restaurants.map((restaurant) => (
          <div key={restaurant.id} className="group cursor-pointer">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-4">
              <Image
                src={restaurant.image}
                alt={restaurant.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-full text-gray-400 hover:text-red-500 transition-colors">
                <Heart className="h-5 w-5" />
              </button>
              {restaurant.featured && (
                <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-white text-xs font-bold rounded-lg shadow-lg">
                  Top Rated
                </div>
              )}
              <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 backdrop-blur text-gray-900 text-xs font-bold rounded-lg shadow-md flex items-center gap-1">
                <Clock className="h-3 w-3 text-primary" /> {restaurant.time}
              </div>
            </div>

            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                  {restaurant.name}
                </h3>
                <p className="text-sm text-gray-500">{restaurant.cuisine}</p>
              </div>
              <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg">
                <Star className="h-4 w-4 text-green-600 fill-green-600" />
                <span className="text-sm font-bold text-green-700">{restaurant.rating}</span>
                <span className="text-[10px] text-green-600/70 font-medium">({restaurant.reviews})</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-secondary rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="relative z-10">
          <h3 className="text-3xl font-bold mb-4">Are you a restaurant owner?</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join our platform and reach more customers. We have over 50+ locations and thousands of happy eaters waiting for your delicious meals.
          </p>
          <button className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            Register Your Restaurant
          </button>
        </div>
      </div>
    </section>
  );
};

export default RestaurantSection;
