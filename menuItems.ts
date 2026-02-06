import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  // Hot Drinks
  {
    id: '1',
    name: 'Signature Espresso',
    description: 'Rich, full-bodied espresso with a golden crema',
    price: 2.95,
    category: 'hot-drinks',
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
    isPopular: true
  },
  {
    id: '2',
    name: 'Caffe Americano',
    description: 'Espresso shots topped with hot water for a light layer of crema',
    price: 3.45,
    category: 'hot-drinks',
    image: 'https://images.pexels.com/photos/1549200/pexels-photo-1549200.jpeg'
  },
  {
    id: '3',
    name: 'Cappuccino',
    description: 'Dark, rich espresso balanced with steamed milk and a deep layer of foam',
    price: 4.25,
    category: 'hot-drinks',
    image: 'https://images.pexels.com/photos/434213/pexels-photo-434213.jpeg',
    isPopular: true
  },
  {
    id: '4',
    name: 'Caramel Macchiato',
    description: 'Steamed milk with vanilla syrup, marked with espresso and caramel drizzle',
    price: 5.65,
    category: 'hot-drinks',
    image: 'https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg'
  },

  // Cold Drinks
  {
    id: '5',
    name: 'Iced Coffee',
    description: 'Refreshing coffee served chilled over ice',
    price: 3.75,
    category: 'cold-drinks',
    image: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg'
  },
  {
    id: '6',
    name: 'Cold Brew',
    description: 'Slow-steeped coffee with a smooth, naturally sweet flavor',
    price: 4.45,
    category: 'cold-drinks',
    image: 'https://images.pexels.com/photos/1893555/pexels-photo-1893555.jpeg',
    isPopular: true
  },
  {
    id: '7',
    name: 'Frappé Mocha',
    description: 'Blended coffee with chocolate and topped with whipped cream',
    price: 6.25,
    category: 'cold-drinks',
    image: 'https://images.pexels.com/photos/4553618/pexels-photo-4553618.jpeg'
  },
  {
    id: '8',
    name: 'Iced Caramel Latte',
    description: 'Espresso with milk and caramel syrup served over ice',
    price: 5.95,
    category: 'cold-drinks',
    image: 'https://images.pexels.com/photos/1024359/pexels-photo-1024359.jpeg'
  },

  // Food
  {
    id: '9',
    name: 'Chocolate Croissant',
    description: 'Buttery, flaky pastry filled with rich dark chocolate',
    price: 3.95,
    category: 'food',
    image: 'https://images.pexels.com/photos/1414234/pexels-photo-1414234.jpeg'
  },
  {
    id: '10',
    name: 'Blueberry Muffin',
    description: 'Freshly baked muffin loaded with juicy blueberries',
    price: 2.95,
    category: 'food',
    image: 'https://images.pexels.com/photos/2144112/pexels-photo-2144112.jpeg',
    isPopular: true
  },
  {
    id: '11',
    name: 'Avocado Toast',
    description: 'Fresh avocado on artisan bread with sea salt and herbs',
    price: 7.95,
    category: 'food',
    image: 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg'
  },
  {
    id: '12',
    name: 'Classic Bagel',
    description: 'Toasted everything bagel with cream cheese',
    price: 4.25,
    category: 'food',
    image: 'https://images.pexels.com/photos/4686981/pexels-photo-4686981.jpeg'
  }
];