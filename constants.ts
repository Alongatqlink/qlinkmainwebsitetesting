import { Product, ProductCategory, Dealer, NewsItem, FaqItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'ranger-200',
    name: 'QLINK Ranger 200',
    category: ProductCategory.CC200,
    tagline: 'Conquer Every Terrain',
    description: 'The Ranger 200 is built for the rugged Nigerian roads. With superior suspension and a powerful engine, it handles heavy loads and rough paths with ease.',
    specs: {
      engine: '4-Stroke, Single Cylinder, Air Cooled',
      displacement: '197cc',
      fuelCapacity: '14 Liters',
      transmission: '5-Speed Manual',
      startingSystem: 'Electric / Kick',
      tyres: 'Off-road Grip 3.00-18',
    },
    features: ['Reinforced Chassis', 'Long Travel Suspension', 'Digital Dashboard', 'LED Headlamps'],
    colors: ['#D50000', '#111111', '#1E88E5'],
    imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
    gallery: [
        'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'pegasus-150',
    name: 'QLINK Pegasus 150',
    category: ProductCategory.CC150,
    tagline: 'Speed Meets Efficiency',
    description: 'Perfect for city commuting and dispatch riders. The Pegasus 150 balances power with exceptional fuel economy.',
    specs: {
      engine: '4-Stroke, OHV',
      displacement: '149cc',
      fuelCapacity: '12 Liters',
      transmission: '5-Speed',
      startingSystem: 'Electric / Kick',
      tyres: 'City Road 2.75-18',
    },
    features: ['Low Fuel Consumption', 'Comfort Seat', 'USB Charger', 'Alloy Wheels'],
    colors: ['#D50000', '#FFFFFF'],
    imageUrl: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
    gallery: []
  },
  {
    id: 'champion-125',
    name: 'QLINK Champion 125',
    category: ProductCategory.CC125,
    tagline: 'The Okada King',
    description: 'Reliable, durable, and easy to maintain. The choice of commercial riders across Nigeria.',
    specs: {
      engine: '4-Stroke, Single Cylinder',
      displacement: '124cc',
      fuelCapacity: '11 Liters',
      transmission: '4-Speed Rotary',
      startingSystem: 'Kick Start',
      tyres: 'Heavy Duty',
    },
    features: ['High Durability Parts', 'Simplified Maintenance', 'Luggage Rack', 'Fuel Efficient'],
    colors: ['#D50000', '#111111'],
    imageUrl: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=800&q=80',
    gallery: []
  },
  {
    id: 'urban-110',
    name: 'QLINK Urban 110',
    category: ProductCategory.CC110,
    tagline: 'Your Daily Companion',
    description: 'Lightweight and agile. Ideal for personal transport and navigating heavy traffic.',
    specs: {
      engine: '4-Stroke, Air Cooled',
      displacement: '107cc',
      fuelCapacity: '9 Liters',
      transmission: 'Semi-Automatic',
      startingSystem: 'Electric',
      tyres: 'Street 2.50-17',
    },
    features: ['Step-through Design', 'Front Basket', 'Automatic Clutch', 'Eco Mode'],
    colors: ['#D50000', '#1E88E5', '#FFFFFF'],
    imageUrl: 'https://images.unsplash.com/photo-1625043484555-47841a752840?auto=format&fit=crop&w=800&q=80',
    gallery: []
  },
  {
    id: 'hauler-tri',
    name: 'QLINK Hauler 250',
    category: ProductCategory.TRICYCLE,
    tagline: 'Power Your Business',
    description: 'A heavy-duty tricycle designed for cargo or passenger transport with maximum stability.',
    specs: {
      engine: '4-Stroke, Water Cooled',
      displacement: '250cc',
      fuelCapacity: '18 Liters',
      transmission: '5-Speed + Reverse',
      startingSystem: 'Electric',
      tyres: 'Heavy Duty 5.00-12',
    },
    features: ['Hydraulic Dumping (Optional)', 'Reinforced Rear Axle', 'Canopy Roof', 'Passenger Seating'],
    colors: ['#FFC107', '#D50000'],
    imageUrl: 'https://images.unsplash.com/photo-1596896672214-87309eb743c4?auto=format&fit=crop&w=800&q=80',
    gallery: []
  }
];

export const DEALERS: Dealer[] = [
  {
    id: 'd1',
    name: 'QLINK Lagos Flagship',
    state: 'Lagos',
    lga: 'Ikeja',
    address: '12 Obafemi Awolowo Way, Ikeja, Lagos',
    phone: '+234 800 123 4567',
    services: ['Sales', 'Service', 'Spares'],
    lat: 6.6018,
    lng: 3.3515
  },
  {
    id: 'd2',
    name: 'Abuja Motors Ltd',
    state: 'Abuja',
    lga: 'Garki',
    address: 'Plot 45, Area 11, Garki, Abuja',
    phone: '+234 802 987 6543',
    services: ['Sales', 'Service'],
    lat: 9.0253,
    lng: 7.4898
  },
  {
    id: 'd3',
    name: 'Kano City Bikes',
    state: 'Kano',
    lga: 'Nassarawa',
    address: '22 Bello Road, Kano',
    phone: '+234 703 555 1212',
    services: ['Sales', 'Spares'],
    lat: 12.0022,
    lng: 8.5920
  },
  {
    id: 'd4',
    name: 'Port Harcourt Riders',
    state: 'Rivers',
    lga: 'Port Harcourt',
    address: '15 Aba Road, Port Harcourt',
    phone: '+234 814 222 3333',
    services: ['Sales', 'Service', 'Spares'],
    lat: 4.8156,
    lng: 7.0498
  }
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'n1',
    title: 'QLINK Launches New Ranger 200',
    date: 'Oct 15, 2023',
    category: 'Launch',
    summary: 'The toughest bike for Nigerian roads is finally here. Experience the power of the Ranger 200.',
    imageUrl: 'https://images.unsplash.com/photo-1558980664-3a0d0dbadb3a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'n2',
    title: 'Free Service Camp in Lagos',
    date: 'Sep 20, 2023',
    category: 'Maintenance',
    summary: 'Join us at our Ikeja dealership for a free 20-point checkup for all QLINK owners.',
    imageUrl: 'https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'n3',
    title: 'QLINK Partners with Logistics Firms',
    date: 'Aug 05, 2023',
    category: 'Event',
    summary: 'Empowering last-mile delivery in Nigeria with our fuel-efficient 125cc series.',
    imageUrl: 'https://images.unsplash.com/photo-1618414679386-72d7071d68b7?auto=format&fit=crop&w=800&q=80'
  }
];

export const FAQS: FaqItem[] = [
  {
    question: 'What is the standard warranty period?',
    answer: 'QLINK offers a 12-month or 10,000km warranty (whichever comes first) on engine components for all new motorcycles purchased from authorized dealers.',
    category: 'Warranty'
  },
  {
    question: 'Where can I buy genuine spare parts?',
    answer: 'Genuine parts are available at all authorized QLINK Service Centers. Avoid counterfeit parts to ensure the longevity of your vehicle.',
    category: 'Maintenance'
  },
  {
    question: 'Which oil should I use for my QLINK bike?',
    answer: 'We recommend using SAE 20W-50 multi-grade oil tailored for the Nigerian climate. Check your owner\'s manual for specific model requirements.',
    category: 'Maintenance'
  },
  {
    question: 'Is the Champion 125 suitable for commercial (Okada) use?',
    answer: 'Yes, the Champion 125 is specifically engineered for commercial use with reinforced suspension and high fuel efficiency.',
    category: 'Commercial'
  }
];