export type MenuItem = {
  id: string;
  name: string; // English, as on the restaurant's menu
  description?: string;
  price: number; // JOD, lowest option price when options exist
  category: string;
  options?: { name: string; price: number }[]; // full prices, not additions
  choices?: { label: string; values: string[] }[]; // required, no price change
  mealUpgrade?: boolean; // offers MEAL_UPGRADE
  textChoice?: string; // Arabic label of a free-text field, e.g. which sandwiches go in a box
  spicy?: boolean; // shows a chili icon
  drawing: Drawing; // line drawing used until a photo exists
  image?: string; // optional; public/images/menu/<id>.webp is picked up by itself
};

export type Drawing =
  | 'burger-1' | 'burger-2' | 'burger-3' | 'toast' | 'chicken' | 'wrap' | 'boneless' | 'fries' | 'curly'
  | 'sticks' | 'balls' | 'nuggets' | 'zinger-box' | 'salad' | 'long' | 'box' | 'cookie-dark' | 'cookie-white';

export const MEAL_UPGRADE = { name: 'Add French Fries & a Soft Drink', price: 1.25 };

export const categories = [
  'Beef Burgers',
  'Chicken Burgers',
  'Chicken Wraps',
  'Boneless',
  'Appetizers',
  'Breakfast',
  'Sharing Box',
  'Dessert',
] as const;

const sizes = (single: number, double: number, triple: number) => [
  { name: 'Single', price: single },
  { name: 'Double', price: double },
  { name: 'Triple', price: triple },
];
const heat = [{ label: 'Spicy or Classic', values: ['Spicy', 'Classic'] }];
const drink = [{ label: 'Drink', values: ['Black Tea', 'Green Tea', 'Americano', 'Americano with Milk'] }];
const sauces = ['Sweet Chili', 'Honey Mustard', 'Creamy Garlic', 'Barbecue', 'Dynamite', 'Buffalo', 'Ranch'];

export const menu: MenuItem[] = [
  // Beef Burgers
  { id: 'sunset-smash-burger', name: 'Sunset Smash Burger', price: 6, category: 'Beef Burgers', options: [{ name: 'Triple', price: 6 }], mealUpgrade: true, drawing: 'burger-3' },
  { id: 'creamy-mushroom-burger', name: 'Creamy Mushroom Burger', price: 6, category: 'Beef Burgers', options: [{ name: 'Triple', price: 6 }], mealUpgrade: true, drawing: 'burger-3' },
  { id: 'bun-gravy-mushroom', name: 'Bun Gravy Mushroom', price: 4, category: 'Beef Burgers', options: sizes(4, 4.75, 5.25), mealUpgrade: true, drawing: 'burger-1' },
  { id: 'bun-bell-classic', name: 'Bun Bell Classic', price: 3.25, category: 'Beef Burgers', options: sizes(3.25, 4, 4.5), mealUpgrade: true, drawing: 'burger-2' },
  { id: 'bun-smokey', name: 'Bun Smokey', price: 4, category: 'Beef Burgers', options: sizes(4, 4.75, 5.25), mealUpgrade: true, drawing: 'burger-2' },
  { id: 'classic-toast', name: 'Classic Toast', price: 2.25, category: 'Beef Burgers', options: sizes(2.25, 3.5, 4), mealUpgrade: true, drawing: 'toast' },
  { id: 'spicy-toast', name: 'Spicy Toast', price: 2.25, category: 'Beef Burgers', options: sizes(2.25, 3.5, 4), mealUpgrade: true, spicy: true, drawing: 'toast' },

  // Chicken Burgers
  { id: 'pesto-chicken-sandwich', name: 'Pesto Chicken Sandwich', price: 4, category: 'Chicken Burgers', mealUpgrade: true, drawing: 'chicken' },
  { id: 'grand-dynamite-chicken', name: 'Grand Dynamite Chicken', price: 3.75, category: 'Chicken Burgers', mealUpgrade: true, drawing: 'chicken' },
  { id: 'grand-ranch-chicken', name: 'Grand Ranch Chicken', price: 3.75, category: 'Chicken Burgers', mealUpgrade: true, drawing: 'chicken' },
  { id: 'grand-honey-mustard-chicken', name: 'Grand Honey Mustard Chicken', price: 3.75, category: 'Chicken Burgers', mealUpgrade: true, drawing: 'chicken' },

  // Chicken Wraps
  { id: 'ranch-chicken-wrap', name: 'Ranch Chicken Wrap', price: 2.75, category: 'Chicken Wraps', choices: heat, mealUpgrade: true, drawing: 'wrap' },
  { id: 'honey-mustard-chicken-wrap', name: 'Honey Mustard Chicken Wrap', price: 2.75, category: 'Chicken Wraps', choices: heat, mealUpgrade: true, drawing: 'wrap' },
  { id: 'dynamite-chicken-wrap', name: 'Dynamite Chicken Wrap', price: 2.75, category: 'Chicken Wraps', choices: heat, mealUpgrade: true, drawing: 'wrap' },

  // Boneless
  { id: 'boneless', name: 'Boneless', price: 2.5, category: 'Boneless', options: [{ name: '3 Pieces', price: 2.5 }, { name: '6 Pieces', price: 4 }], choices: [{ label: 'Sauce', values: sauces }], drawing: 'boneless' },

  // Appetizers
  { id: 'french-fries', name: 'French Fries', price: 1, category: 'Appetizers', drawing: 'fries' },
  { id: 'curly-fries', name: 'Curly Fries', price: 1.5, category: 'Appetizers', drawing: 'curly' },
  { id: 'mozzarella-sticks', name: 'Mozzarella Sticks (4 Sticks)', price: 1.75, category: 'Appetizers', drawing: 'sticks' },
  { id: 'cheesy-jalapeno-balls', name: 'Cheesy Jalapeño Balls (6 Balls)', price: 1.75, category: 'Appetizers', drawing: 'balls' },
  { id: 'chicken-nuggets', name: 'Chicken Nuggets', price: 1.5, category: 'Appetizers', options: [{ name: '4 Nuggets', price: 1.5 }, { name: '6 Nuggets', price: 2 }, { name: '9 Nuggets', price: 3 }], drawing: 'nuggets' },
  { id: 'zinger-box', name: 'Zinger Box', price: 3.5, category: 'Appetizers', drawing: 'zinger-box' },
  { id: 'bun-bell-caesar-salad', name: 'Bun Bell Caesar Salad', price: 2.5, category: 'Appetizers', options: [{ name: 'Regular', price: 2.5 }, { name: 'With Chicken', price: 3 }], drawing: 'salad' },

  // Breakfast: each is a meal that includes one drink
  { id: 'veggie-long', name: 'Veggie Long', price: 2.25, category: 'Breakfast', choices: drink, drawing: 'long' },
  { id: 'classic-long', name: 'Classic Long', price: 2.25, category: 'Breakfast', choices: drink, drawing: 'long' },
  { id: 'turkey-long', name: 'Turkey Long', price: 2.5, category: 'Breakfast', choices: drink, drawing: 'long' },
  { id: 'halloumi-long', name: 'Halloumi Long', price: 2.5, category: 'Breakfast', choices: drink, drawing: 'long' },

  // Sharing Box: always the regular price here. The dine-in weekend offer lives in offers.ts
  {
    id: 'sharing-box-4', name: 'Sharing Box (4 Sandwiches)', description: '4 Sandwiches, 2 Fries, 4 Nuggets, 1L Matrix', price: 15, category: 'Sharing Box',
    options: [{ name: 'Regular', price: 15 }, { name: 'Add Zinger Box', price: 17 }], textChoice: 'شو الـ 4 ساندويشات اللي بدك إياها؟', drawing: 'box',
  },
  {
    id: 'sharing-box-6', name: 'Sharing Box (6 Sandwiches)', description: '6 Sandwiches, 4 Fries, 1L Matrix', price: 22, category: 'Sharing Box',
    options: [{ name: 'Regular', price: 22 }, { name: 'Add Zinger Box + 9 Nuggets', price: 24 }], textChoice: 'شو الـ 6 ساندويشات اللي بدك إياها؟', drawing: 'box',
  },

  // Dessert
  { id: 'double-chocolate-cookies', name: 'Double Chocolate Cookies', price: 1, category: 'Dessert', drawing: 'cookie-dark' },
  { id: 'white-chocolate-cookies', name: 'White Chocolate Cookies', price: 1, category: 'Dessert', drawing: 'cookie-white' },
];

export const itemById = new Map(menu.map((item) => [item.id, item]));
