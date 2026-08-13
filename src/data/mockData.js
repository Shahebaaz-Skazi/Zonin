export const PUNE_PHASES = {
  B1: [
    { id: 'B1-A1', name: 'Wakad Phase 1 & 2', city: 'PCMC', shops: 42, riders: 18, color: '#E94560' },
    { id: 'B1-A2', name: 'Pimple Saudagar Phase', city: 'PCMC', shops: 38, riders: 15, color: '#00B894' },
    { id: 'B1-A3', name: 'Chinchwad Station & Market', city: 'PCMC', shops: 65, riders: 24, color: '#FDCB6E' },
    { id: 'B1-A4', name: 'Kalewadi Main & Rahatani', city: 'PCMC', shops: 54, riders: 22, color: '#00CEC9' },
    { id: 'B1-A5', name: 'Nigdi Pradhikaran', city: 'PCMC', shops: 31, riders: 12, color: '#6C5CE7' },
    { id: 'B1-A6', name: 'Akurdi & Dange Chowk', city: 'PCMC', shops: 49, riders: 19, color: '#FD79A8' },
    { id: 'B1-A7', name: 'Ravet & Punawale', city: 'PCMC', shops: 28, riders: 11, color: '#E84393' },
    { id: 'B1-A8', name: 'Old Sangvi & New Sangvi', city: 'PCMC', shops: 36, riders: 14, color: '#0984E3' },
    { id: 'B1-A9', name: 'Bhosari MIDC & Village', city: 'PCMC', shops: 58, riders: 20, color: '#D63031' },
    { id: 'B1-A10', name: 'Thergaon & Padwal Nagar', city: 'PCMC', shops: 33, riders: 13, color: '#F1C40F' },
  ],
  B2: [
    { id: 'B2-A1', name: 'Baner & Balewadi', city: 'PMC', shops: 52, riders: 25, color: '#E94560' },
    { id: 'B2-A2', name: 'Aundh & IT Park', city: 'PMC', shops: 46, riders: 21, color: '#00B894' },
    { id: 'B2-A3', name: 'Kothrud & Karve Nagar', city: 'PMC', shops: 78, riders: 32, color: '#6C5CE7' },
    { id: 'B2-A4', name: 'Shivaji Nagar & FC Road', city: 'PMC', shops: 60, riders: 26, color: '#FD79A8' },
    { id: 'B2-A5', name: 'Deccan & Prabhat Road', city: 'PMC', shops: 44, riders: 18, color: '#0984E3' },
    { id: 'B2-A6', name: 'Viman Nagar & Nagar Road', city: 'PMC', shops: 55, riders: 23, color: '#00CEC9' },
    { id: 'B2-A7', name: 'Kharadi & EON IT Park', city: 'PMC', shops: 62, riders: 28, color: '#E84393' },
    { id: 'B2-A8', name: 'Hadapsar & Solapur Road', city: 'PMC', shops: 70, riders: 30, color: '#D63031' },
    { id: 'B2-A9', name: 'Magarpatta City & Amanora', city: 'PMC', shops: 40, riders: 19, color: '#F1C40F' },
    { id: 'B2-A10', name: 'Camp & MG Road', city: 'PMC', shops: 68, riders: 27, color: '#16A085' },
    { id: 'B2-A11', name: 'Swargate & Saras Baug', city: 'PMC', shops: 51, riders: 22, color: '#27AE60' },
    { id: 'B2-A12', name: 'Katraj & Bharti Vidyapeeth', city: 'PMC', shops: 64, riders: 25, color: '#2980B9' },
    { id: 'B2-A13', name: 'Bibwewadi & Market Yard', city: 'PMC', shops: 85, riders: 35, color: '#8E44AD' },
    { id: 'B2-A14', name: 'Sinhagad Road & Vadgaon', city: 'PMC', shops: 59, riders: 24, color: '#2C3E50' },
    { id: 'B2-A15', name: 'Pashan & Sus Road', city: 'PMC', shops: 32, riders: 14, color: '#E67E22' },
    { id: 'B2-A16', name: 'Bavdhan & Chandani Chowk', city: 'PMC', shops: 37, riders: 16, color: '#F39C12' },
    { id: 'B2-A17', name: 'Koregaon Park & Kalyani Nagar', city: 'PMC', shops: 48, riders: 22, color: '#C0392B' },
  ]
};

export const MOCK_SHOPS = [
  {
    id: 'shop-1',
    name: 'Ganesh Kirana & Provision Stores',
    owner: 'Suresh Pawar',
    phase: 'B1-A4',
    locality: 'Kalewadi Main Chowk',
    rating: 4.4,
    reviews: 184,
    distance: '0.4 km',
    open: true,
    nextOpen: 'Open now',
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&auto=format&fit=crop&q=60',
    tags: ['Atta', 'Ghee', 'Spices', 'Loose Rice'],
    verified: true
  },
  {
    id: 'shop-2',
    name: 'Saee Oils & Grain Traders',
    owner: 'Mahesh Patil',
    phase: 'B1-A4',
    locality: 'Rahatani Phata',
    rating: 4.6,
    reviews: 240,
    distance: '0.7 km',
    open: true,
    nextOpen: 'Open now',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=60',
    tags: ['Cold Pressed Oils', 'Loose Dals', 'Jaggery'],
    verified: true
  },
  {
    id: 'shop-3',
    name: 'Mahalaxmi Super Market',
    owner: 'Ramesh Kulkarni',
    phase: 'B1-A4',
    locality: 'Shastri Nagar, Kalewadi',
    rating: 4.2,
    reviews: 96,
    distance: '0.9 km',
    open: true,
    nextOpen: 'Open now',
    image: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=500&auto=format&fit=crop&q=60',
    tags: ['Daily Needs', 'Snacks', 'Poha & Rava'],
    verified: true
  },
  {
    id: 'shop-4',
    name: 'Chintamani Kirana',
    owner: 'Vikas Joshi',
    phase: 'B1-A4',
    locality: 'Pimple Gurav Link Road',
    rating: 4.5,
    reviews: 130,
    distance: '1.2 km',
    open: false,
    nextOpen: 'Opens at 5:00 PM',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=500&auto=format&fit=crop&q=60',
    tags: ['MDH Spices', 'Fortune Oil', 'Tata Salt'],
    verified: true
  }
];

export const CATEGORIES = [
  { id: 'cat-1', name: 'Atta & Grains', icon: '🌾', count: '45 items' },
  { id: 'cat-2', name: 'Oils & Ghee', icon: '🛢️', count: '32 items' },
  { id: 'cat-3', name: 'Spices & Masala', icon: '🌶️', count: '88 items' },
  { id: 'cat-4', name: 'Dals & Pulses', icon: '🍲', count: '54 items' },
  { id: 'cat-5', name: 'Rice & Poha', icon: '🍚', count: '38 items' },
  { id: 'cat-6', name: 'Sugar & Salt', icon: '🧂', count: '20 items' },
  { id: 'cat-7', name: 'Snacks & Namkeen', icon: '🥨', count: '65 items' },
  { id: 'cat-8', name: 'Household Needs', icon: '🧹', count: '40 items' },
];

export const CATALOG_PRODUCTS = [
  {
    id: 'p-1',
    name: 'Aashirvaad Shudh Chakki Atta',
    category: 'cat-1',
    brand: 'Aashirvaad',
    variant: '5 kg Pack',
    price: 280,
    mrp: 310,
    discount: '10% OFF',
    inStock: true,
    stockCount: 24,
    unit: '5 kg',
    image: 'https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?w=300&auto=format&fit=crop&q=60',
    desc: '100% pure whole wheat flour milled in traditional stone chakkis.'
  },
  {
    id: 'p-2',
    name: 'Ganesh Fresh Chakki Atta (Local)',
    category: 'cat-1',
    brand: 'Ganesh',
    variant: '5 kg Loose/Bag',
    price: 245,
    mrp: 270,
    discount: '₹25 Cheaper than apps',
    inStock: true,
    stockCount: 40,
    unit: '5 kg',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&auto=format&fit=crop&q=60',
    desc: 'Freshly ground Lokwan wheat from local mill.'
  },
  {
    id: 'p-3',
    name: 'Tata Sampann Unpolished Toor Dal',
    category: 'cat-4',
    brand: 'Tata Sampann',
    variant: '1 kg Pouch',
    price: 158,
    mrp: 180,
    discount: '12% OFF',
    inStock: true,
    stockCount: 18,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1585994191611-72ec0b4d4512?w=300&auto=format&fit=crop&q=60',
    desc: 'Rich in protein, unpolished natural yellow arhar dal.'
  },
  {
    id: 'p-4',
    name: 'Loose Yellow Moong Dal (Premium)',
    category: 'cat-4',
    brand: 'Local Kirana Loose',
    variant: '500 g Bag',
    price: 48,
    mrp: 60,
    discount: 'Kirana Special',
    inStock: true,
    stockCount: 50,
    unit: '500 g',
    image: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=300&auto=format&fit=crop&q=60',
    desc: 'Cleaned loose moong dal without polish.'
  },
  {
    id: 'p-5',
    name: 'MDH Garam Masala',
    category: 'cat-3',
    brand: 'MDH',
    variant: '100 g Box',
    price: 82,
    mrp: 90,
    discount: '₹8 OFF',
    inStock: true,
    stockCount: 30,
    unit: '100 g',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&auto=format&fit=crop&q=60',
    desc: 'Aromatic authentic Indian spice blend.'
  },
  {
    id: 'p-6',
    name: 'Dhara Kachi Ghani Mustard Oil',
    category: 'cat-2',
    brand: 'Dhara',
    variant: '1 L Pouch',
    price: 145,
    mrp: 165,
    discount: '₹20 OFF',
    inStock: true,
    stockCount: 15,
    unit: '1 L',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&auto=format&fit=crop&q=60',
    desc: 'Cold pressed mustard oil with strong natural aroma.'
  },
  {
    id: 'p-7',
    name: 'Fortune Sunlite Sunflower Oil',
    category: 'cat-2',
    brand: 'Fortune',
    variant: '1 L Pouch',
    price: 135,
    mrp: 150,
    discount: '₹15 OFF',
    inStock: true,
    stockCount: 22,
    unit: '1 L',
    image: 'https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?w=300&auto=format&fit=crop&q=60',
    desc: 'Refined sunflower oil rich in Vitamin E.'
  },
  {
    id: 'p-8',
    name: 'Local Indrayani Rice (Mawa)',
    category: 'cat-5',
    brand: 'Local Kirana Loose',
    variant: '5 kg Bag',
    price: 310,
    mrp: 360,
    discount: 'Pune Favorite',
    inStock: true,
    stockCount: 25,
    unit: '5 kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&auto=format&fit=crop&q=60',
    desc: 'Aromatic Pune Indrayani sticky rice directly from Mawal farmers.'
  }
];

export const DEMO_PRELOADED_CART = [
  { ...CATALOG_PRODUCTS[0], quantity: 1 }, // Aashirvaad Atta 5kg - ₹280
  { ...CATALOG_PRODUCTS[2], quantity: 1 }, // Tata Dal 1kg - ₹158
  { ...CATALOG_PRODUCTS[4], quantity: 1 }, // MDH Garam Masala 100g - ₹82
  { ...CATALOG_PRODUCTS[6], quantity: 1 }, // Fortune Oil 1L - ₹135
  { ...CATALOG_PRODUCTS[3], quantity: 1 }, // Loose Moong Dal 500g - ₹48
];

export const MOCK_CUSTOMER_PROFILE = {
  name: 'Arjun Phadke',
  phone: '+91 98221 45678',
  email: 'arjun.p@zonin.in',
  savedAddresses: [
    {
      id: 'addr-1',
      label: 'Home',
      flat: 'Flat 204, Shri Sai Apartments',
      building: 'Near Shanti Heights',
      locality: 'Kalewadi Main Road',
      phase: 'B1-A4',
      city: 'PCMC, Pune',
      pincode: '411017',
      isDefault: true
    },
    {
      id: 'addr-2',
      label: 'Work',
      flat: '4th Floor, Tech Park One',
      building: 'Tower B, Yerwada',
      locality: 'Yerwada',
      phase: 'B2-A4',
      city: 'PMC, Pune',
      pincode: '411006',
      isDefault: false
    }
  ]
};

export const MOCK_SHOP_OWNER = {
  name: 'Suresh Pawar',
  shopName: 'Ganesh Kirana & Provision Stores',
  phone: '+91 94220 12345',
  phase: 'B1-A4',
  address: 'Shop No. 4, Kalewadi Main Chowk, PCMC Pune - 411017',
  gstin: '27AABCU9603R1ZM',
  rating: 4.4,
  ordersToday: 7,
  earningsToday: 3840,
  avgPrepTime: '12 min',
  kycStatus: 'APPROVED',
  isOnline: true
};

export const MOCK_RIDER_PROFILE = {
  name: 'Ravi Kamble',
  phone: '+91 99700 88990',
  vehicle: 'Honda Activa 6G (MH-14 EV 4521)',
  phase: 'B1-A4',
  rating: 4.8,
  deliveriesToday: 9,
  earningsToday: 540,
  streak: 5,
  isOnline: true
};
