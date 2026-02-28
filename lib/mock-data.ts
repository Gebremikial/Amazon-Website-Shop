export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  description: string;
  stock: number;
  features: string[];
  sku: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  orderDate: string;
  items: CartItem[];
  total: number;
  status: 'delivered' | 'processing' | 'shipped';
  deliveryDate?: string;
}

const categories = [
  'Electronics',
  'Books',
  'Clothing',
  'Home & Garden',
  'Sports',
  'Toys',
  'Beauty',
  'Food',
  'Office',
  'Automotive'
];

const productNames: Record<string, string[]> = {
  Electronics: [
    'Wireless Headphones',
    'USB-C Hub',
    'Portable Power Bank',
    'Smart Watch',
    'Bluetooth Speaker',
    '4K Webcam',
    'Mechanical Keyboard',
    'Gaming Mouse',
    'Phone Stand',
    'Cable Organizer',
    'LED Monitor Light',
    'Laptop Stand',
    'Wireless Charger',
    'USB Flash Drive',
    'Screen Protector',
    'Cooling Pad',
    'HDMI Cable',
    'Memory Card Reader',
    'Phone Tripod',
    'Ring Light'
  ],
  Books: [
    'The Midnight Library',
    'Atomic Habits',
    'Project Hail Mary',
    'The Design of Everyday Things',
    'Thinking, Fast and Slow',
    'The Three-Body Problem',
    'Educated',
    'Braiding Sweetgrass',
    'Dune',
    'The Name of the Wind',
    'Neuromancer',
    'The Martian',
    'Foundation',
    'Sapiens',
    'Man\'s Search for Meaning',
    'The Great Gatsby',
    'Beloved',
    'Circe',
    'The Song of Achilles',
    'Mexican Gothic'
  ],
  Clothing: [
    'Cotton T-Shirt',
    'Denim Jeans',
    'Wool Sweater',
    'Running Shorts',
    'Fleece Jacket',
    'Oxford Shirt',
    'Cargo Pants',
    'Henley Shirt',
    'Athletic Leggings',
    'Hooded Sweatshirt',
    'Chino Pants',
    'Tank Top',
    'Dress Shirt',
    'Casual Blazer',
    'Performance Socks',
    'Thermal Underwear',
    'Linen Shorts',
    'V-Neck Sweater',
    'Jogger Pants',
    'Silk Scarf'
  ],
  'Home & Garden': [
    'Stainless Steel Knife Set',
    'Ceramic Dinner Plates',
    'Bamboo Cutting Board',
    'Glass Food Containers',
    'Kitchen Towels',
    'Coffee Maker',
    'Bed Sheet Set',
    'Pillow Covers',
    'Bath Towels',
    'Desk Lamp',
    'Area Rug',
    'Throw Pillows',
    'Plant Pots',
    'Watering Can',
    'Garden Pruners',
    'Compost Bin',
    'Wall Clock',
    'Picture Frames',
    'Candles',
    'Storage Boxes'
  ],
  Sports: [
    'Yoga Mat',
    'Adjustable Dumbbells',
    'Resistance Bands',
    'Running Shoes',
    'Tennis Racket',
    'Basketball',
    'Soccer Ball',
    'Bicycle Helmet',
    'Water Bottle',
    'Gym Bag',
    'Skipping Rope',
    'Push-up Bars',
    'Massage Foam Roller',
    'Weight Scale',
    'Workout Gloves',
    'Knee Pads',
    'Baseball Glove',
    'Badminton Set',
    'Jump Rope',
    'Exercise Ball'
  ],
  Toys: [
    'LEGO Building Set',
    'Wooden Puzzles',
    'Action Figures',
    'Board Games',
    'Remote Control Car',
    'Toy Robot',
    'Model Airplane',
    'Marble Run',
    'Building Blocks',
    'Playing Cards',
    'Fidget Spinner',
    'Rubik\'s Cube',
    'Toy Train Set',
    'Doll House',
    'Action Camera',
    'Video Game Console',
    'Trading Cards',
    'Collectible Figures',
    'Puzzle 1000 Pieces',
    'Educational Robot'
  ],
  Beauty: [
    'Face Moisturizer',
    'Shampoo & Conditioner',
    'Vitamin C Serum',
    'Sunscreen SPF 50',
    'Face Mask',
    'Makeup Brush Set',
    'Lipstick Set',
    'Mascara',
    'Foundation',
    'Face Cleanser',
    'Body Lotion',
    'Hair Conditioner',
    'Eye Cream',
    'Lip Balm',
    'Nail Polish Set',
    'Bath Bombs',
    'Body Scrub',
    'Fragrance Mist',
    'Face Exfoliator',
    'Anti-Aging Cream'
  ],
  Food: [
    'Organic Coffee Beans',
    'Green Tea',
    'Honey',
    'Almond Butter',
    'Dark Chocolate',
    'Granola',
    'Nuts Mix',
    'Pasta Set',
    'Olive Oil',
    'Balsamic Vinegar',
    'Cocoa Powder',
    'Cinnamon',
    'Sea Salt',
    'Black Pepper',
    'Vanilla Extract',
    'Gourmet Spice Set',
    'Protein Powder',
    'Dried Fruits',
    'Crackers',
    'Cookies Pack'
  ],
  Office: [
    'Desk Organizer',
    'Notebook Set',
    'Ballpoint Pens',
    'Highlighter Set',
    'File Folders',
    'Tape Dispenser',
    'Stapler',
    'Paper Clips',
    'Sticky Notes',
    'Desk Pad',
    'Monitor Stand',
    'Cable Management',
    'Letter Tray',
    'Pen Holder',
    'Desk Calendar',
    'Label Maker',
    'Document Scanner',
    'Paper Shredder',
    'Bulletin Board',
    'Desk Clock'
  ],
  Automotive: [
    'Car Air Freshener',
    'Seat Covers',
    'Floor Mats',
    'Steering Wheel Cover',
    'Phone Mount',
    'Car Charger',
    'Jump Starter',
    'Tire Pressure Gauge',
    'Car Vacuum',
    'Microfiber Towels',
    'Windshield Wipers',
    'Brake Fluid',
    'Motor Oil',
    'Air Filter',
    'Car Battery',
    'Spark Plugs',
    'Coolant',
    'Transmission Fluid',
    'Antifreeze',
    'Car Polish'
  ]
};

function generateProducts(): Product[] {
  const products: Product[] = [];
  let id = 1;

  categories.forEach(category => {
    const names = productNames[category] || [];
    names.forEach((name, index) => {
      const basePrice = Math.floor(Math.random() * 200) + 10;
      const discountPercent = Math.floor(Math.random() * 40);
      products.push({
        id: `PROD-${String(id).padStart(4, '0')}`,
        name: name,
        price: Math.round(basePrice * (1 - discountPercent / 100)),
        originalPrice: discountPercent > 0 ? basePrice : undefined,
        rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
        reviewCount: Math.floor(Math.random() * 1000) + 50,
        image: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 9000000) + 1000000}?w=400&h=400&fit=crop`,
        category: category,
        description: `High-quality ${name.toLowerCase()}. Perfect for everyday use with premium materials and excellent durability. Rated highly by customers for reliability and value.`,
        stock: Math.floor(Math.random() * 500) + 1,
        features: [
          'Premium quality materials',
          'Easy to use',
          'Durable design',
          `Perfect for ${category.toLowerCase()}`,
          'Great value'
        ],
        sku: `SKU-${String(id).padStart(5, '0')}`
      });
      id++;
    });
  });

  return products;
}

export const mockProducts: Product[] = generateProducts();

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    orderDate: '2024-02-15',
    items: [
      {
        product: mockProducts[0],
        quantity: 1
      }
    ],
    total: mockProducts[0].price,
    status: 'delivered',
    deliveryDate: '2024-02-18'
  },
  {
    id: 'ORD-002',
    orderDate: '2024-02-10',
    items: [
      {
        product: mockProducts[5],
        quantity: 2
      },
      {
        product: mockProducts[12],
        quantity: 1
      }
    ],
    total: mockProducts[5].price * 2 + mockProducts[12].price,
    status: 'delivered',
    deliveryDate: '2024-02-14'
  }
];

export function getProductsByCategory(category: string): Product[] {
  return mockProducts.filter(p => p.category === category);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return mockProducts.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery)
  );
}

export function getProductById(id: string): Product | undefined {
  return mockProducts.find(p => p.id === id);
}

export function getCategories(): string[] {
  return categories;
}
