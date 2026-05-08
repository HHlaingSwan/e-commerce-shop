export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  rating: number;
  stock: number;
  category: string;
};

export const demoProducts: Product[] = [
  {
    id: 'p-001',
    name: 'Aurora Desk Lamp',
    price: 48.99,
    description: 'Dimmable LED lamp with warm and cool light modes for focused work.',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    stock: 32,
    category: 'Home',
  },
  {
    id: 'p-002',
    name: 'Everyday Canvas Tote',
    price: 24.5,
    description: 'Durable cotton tote with a structured base and interior pocket.',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
    rating: 4.5,
    stock: 58,
    category: 'Accessories',
  },
  {
    id: 'p-003',
    name: 'BrewMaster Kettle',
    price: 72,
    description: 'Gooseneck electric kettle with precise temperature control.',
    image:
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    stock: 18,
    category: 'Kitchen',
  },
  {
    id: 'p-004',
    name: 'Cloud Knit Hoodie',
    price: 64.99,
    description: 'Soft heavyweight hoodie made for relaxed daily wear.',
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    stock: 27,
    category: 'Clothing',
  },
  {
    id: 'p-005',
    name: 'Focus Wireless Headphones',
    price: 129.99,
    description: 'Noise-isolating headphones with long battery life and balanced sound.',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    stock: 14,
    category: 'Electronics',
  },
  {
    id: 'p-006',
    name: 'Minimal Ceramic Planter',
    price: 31.75,
    description: 'Matte ceramic planter with drainage tray for desks and shelves.',
    image:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    rating: 4.4,
    stock: 46,
    category: 'Home',
  },
  {
    id: 'p-007',
    name: 'Trail Stainless Bottle',
    price: 38,
    description: 'Insulated steel bottle that keeps drinks cold or hot for hours.',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    stock: 39,
    category: 'Outdoor',
  },
  {
    id: 'p-008',
    name: 'Studio Notebook Set',
    price: 18.25,
    description: 'Three lay-flat notebooks with smooth dotted pages.',
    image:
      'https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?auto=format&fit=crop&w=800&q=80',
    rating: 4.3,
    stock: 64,
    category: 'Stationery',
  },
];

export type product = Product;
