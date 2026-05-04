import React from 'react';

type ToppingCategory = 'Italian' | 'Spicy' | 'Veggie' | 'Meat';

interface Topping {
  name: string;
  description: string;
  category: ToppingCategory;
}

const allToppings: Topping[] = [
    { name: "Pepperoni", description: "Classic spicy cured sausage.", category: "Meat" },
    { name: "Mushrooms", description: "Earthy and robust flavor.", category: "Veggie" },
    { name: "Pine Nuts", description: "Adds a delicate crunch and nutty taste.", category: "Italian" },
    { name: "Jalapeños", description: "For a noticeable kick of heat.", category: "Spicy" },
    { name: "Mozzarella", description: "The quintessential melty base cheese.", category: "Italian" },
    { name: "Sausage", description: "A flavorful, seasoned meat option.", category: "Meat" },
    { name: "Bell Peppers", description: "Sweet and vibrant color.", category: "Veggie" },
    { name: "Olives", description: "Briny depth to complement the dough.", category: "Italian" },
];

const ToppingsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = React.useState<ToppingCategory | null>(null);

  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-lg shadow mt-8">
      <h2 className="text-2xl font-bold mb-4 border-b pb-2 text-red-600 dark:text-red-400">🍕 Pizza Topping Ideas</h2>
      <p className="mb-6 text-gray-600 dark:text-gray-300">Find the perfect pairing for your dough base.</p>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-3 mb-8 border-b pb-4">
        {['Italian', 'Spicy', 'Veggie', 'Meat'] as ToppingCategory[]}.map(category => (
            <button 
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition duration-150 ${selectedCategory === category 
                    ? 'bg-red-600 text-white shadow-lg' 
                    : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'} ${selectedCategory === category ? '' : 'text-gray-800 dark:text-gray-200'}`}
            >
                {category}
            </button>
        ))}
      </div>

      {/* Topping Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {allToppings.map((topping) => (
          <div key={topping.name} className={`p-4 border rounded-lg shadow-sm ${selectedCategory === topping.category ? 'border-red-500 ring-2 ring-red-100 dark:ring-red-800' : 'border-gray-200 dark:border-gray-700'} bg-white dark:bg-gray-800`}>
            <h3 className="text-xl font-semibold mb-1">{topping.name}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{topping.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToppingsSection;