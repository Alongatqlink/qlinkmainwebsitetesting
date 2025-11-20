export enum ProductCategory {
  CC200 = '200cc Series',
  CC150 = '150cc Series',
  CC125 = '125cc Series',
  CC110 = '110cc Series',
  TRICYCLE = 'Tricycles'
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price?: string;
  tagline: string;
  description: string;
  specs: {
    engine: string;
    displacement: string;
    fuelCapacity: string;
    transmission: string;
    startingSystem: string;
    tyres: string;
  };
  features: string[];
  colors: string[];
  imageUrl: string;
  gallery: string[];
}

export interface Dealer {
  id: string;
  name: string;
  state: string;
  lga: string; // Local Government Area
  address: string;
  phone: string;
  services: string[]; // Sales, Service, Spares
  lat: number;
  lng: number;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: 'Launch' | 'Event' | 'Maintenance';
  summary: string;
  imageUrl: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'Warranty' | 'Product' | 'Maintenance' | 'Commercial';
}