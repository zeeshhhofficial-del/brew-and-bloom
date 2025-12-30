
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Coffee' | 'Snacks' | 'Pizza' | 'Continental' | 'Desserts';
  image: string;
  popular?: boolean;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
}
