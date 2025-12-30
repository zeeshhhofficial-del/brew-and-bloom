
import { MenuItem, Review, GalleryImage } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Cappuccino',
    description: 'Freshly roasted Arabica beans with velvety steamed milk.',
    price: 245,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=400',
    popular: true
  },
  {
    id: '2',
    name: 'Peri-Peri Chicken Pizza',
    description: 'Thin crust loaded with spicy peri-peri chicken and mozzarella.',
    price: 495,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400',
    popular: true
  },
  {
    id: '3',
    name: 'Loaded Loaded Nachos',
    description: 'Cheesy nachos with salsa, jalapeños, and sour cream.',
    price: 325,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=400',
    popular: true
  },
  {
    id: '4',
    name: 'Blueberry Cheesecake',
    description: 'Creamy New York style cheesecake with fresh blueberry compote.',
    price: 285,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '5',
    name: 'Garden Pesto Pasta',
    description: 'Penne tossed in house-made basil pesto with sun-dried tomatoes.',
    price: 425,
    category: 'Continental',
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '6',
    name: 'Hazelnut Frappe',
    description: 'Blended cold coffee with premium hazelnut syrup and whipped cream.',
    price: 295,
    category: 'Coffee',
    // Added missing image property to fix TypeScript error
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=400'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    user: 'Ananya Sharma',
    rating: 5,
    comment: 'Great ambience and even better coffee! The peri-peri pizza is a must-try.',
    date: '2 days ago',
    avatar: 'https://i.pravatar.cc/150?u=ananya'
  },
  {
    id: 'r2',
    user: 'Rahul Deshmukh',
    rating: 4.5,
    comment: 'Perfect place to work from or hangout. Staff is very friendly. Best café in KP!',
    date: '1 week ago',
    avatar: 'https://i.pravatar.cc/150?u=rahul'
  },
  {
    id: 'r3',
    user: 'Priya Kulkarni',
    rating: 5,
    comment: 'The mocktails are refreshing and the presentation is top-notch. Love the vibe here!',
    date: '3 weeks ago',
    avatar: 'https://i.pravatar.cc/150?u=priya'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 'g1', url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600', title: 'Modern Ambience', category: 'Interiors' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600', title: 'Fresh Brews', category: 'Coffee' },
  { id: 'g3', url: 'https://images.unsplash.com/photo-1559925393-8be0ec41b501?auto=format&fit=crop&q=80&w=600', title: 'Evening Glow', category: 'Interiors' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=600', title: 'Signature Dish', category: 'Food' },
  { id: 'g5', url: 'https://images.unsplash.com/photo-1521017432531-fbd92d744264?auto=format&fit=crop&q=80&w=600', title: 'Cozy Nooks', category: 'Interiors' },
  { id: 'g6', url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=600', title: 'Art Lattee', category: 'Coffee' }
];
