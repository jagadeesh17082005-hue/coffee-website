export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'hot-drinks' | 'cold-drinks' | 'food';
  image: string;
  isPopular?: boolean;
}

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
}