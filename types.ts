
export interface MenuItem {
  id: number;
  name: string;
  price: string;
  desc: string;
  img: string;
  tag?: string;
  type: 'Grills' | 'Mains' | 'Cocktails';
}

export interface GalleryItem {
  img: string;
  cat: string;
  title: string;
}

export interface EventService {
  title: string;
  description: string;
  icon: string;
  img: string;
  featured?: boolean;
}
