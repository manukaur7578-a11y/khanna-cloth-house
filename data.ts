
import { Product, Shop } from './types';

export const SHOPS: Shop[] = [
  {
    id: 's1',
    name: 'Khanna Silk Emporium',
    owner: 'Arun Gupta',
    address: 'Main Bazaar, Khanna, Punjab',
    rating: 4.8,
    image: 'https://picsum.photos/seed/khanna1/400/300',
    description: 'The oldest textile shop in Khanna, specializing in authentic Phulkari and bridal wear.'
  },
  {
    id: 's2',
    name: 'Punjab Handloom House',
    owner: 'Harpreet Singh',
    address: 'G.T. Road, Khanna',
    rating: 4.5,
    image: 'https://picsum.photos/seed/khanna2/400/300',
    description: 'Premium cotton suits and traditional Punjabi juttis for every occasion.'
  },
  {
    id: 's3',
    name: 'Vogue Boutique Khanna',
    owner: 'Riya Sharma',
    address: 'Civil Lines, Khanna',
    rating: 4.6,
    image: 'https://picsum.photos/seed/khanna3/400/300',
    description: 'Modern fusion wear and designer lehengas with a touch of local craftsmanship.'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Hand-Embroidered Phulkari Dupatta',
    price: 2499,
    shopId: 's1',
    shopName: 'Khanna Silk Emporium',
    category: 'Traditional',
    image: 'https://picsum.photos/seed/p1/400/500',
    description: 'Exquisite hand-embroidered Phulkari work on premium chiffon. Perfect for festive wear.',
    sizes: ['Free Size']
  },
  {
    id: 'p2',
    name: 'Classic Punjabi Jutti - Tan',
    price: 1200,
    shopId: 's2',
    shopName: 'Punjab Handloom House',
    category: 'Footwear',
    image: 'https://picsum.photos/seed/p2/400/500',
    description: 'Genuine leather handcrafted juttis with intricate gold thread work.',
    sizes: ['7', '8', '9', '10']
  },
  {
    id: 'p3',
    name: 'Cotton Chikankari Kurta',
    price: 1850,
    shopId: 's3',
    shopName: 'Vogue Boutique Khanna',
    category: 'Summer Wear',
    image: 'https://picsum.photos/seed/p3/400/500',
    description: 'Breathable cotton kurta with delicate hand-stitched Chikankari patterns.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'p4',
    name: 'Bridal Velvet Lehanga',
    price: 45000,
    shopId: 's1',
    shopName: 'Khanna Silk Emporium',
    category: 'Bridal',
    image: 'https://picsum.photos/seed/p4/400/500',
    description: 'Deep maroon velvet lehenga with heavy Zardozi work, custom made for your big day.',
    sizes: ['Custom']
  },
  {
    id: 'p5',
    name: 'Turban Cloth (Premium Full Voile)',
    price: 850,
    shopId: 's2',
    shopName: 'Punjab Handloom House',
    category: 'Traditional',
    image: 'https://picsum.photos/seed/p5/400/500',
    description: 'High-quality 7.5-meter full voile cloth for turbans, available in vibrant colors.',
    sizes: ['7.5m', '5m']
  },
  {
    id: 'p6',
    name: 'Silk Palazzo Suit Set',
    price: 3200,
    shopId: 's3',
    shopName: 'Vogue Boutique Khanna',
    category: 'Fusion',
    image: 'https://picsum.photos/seed/p6/400/500',
    description: 'Elegant silk blend suit with wide palazzo pants and a designer dupatta.',
    sizes: ['M', 'L', 'XL']
  }
];
