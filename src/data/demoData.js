export const RESTAURANT_INFO = {
  name: 'Shree Ganesh Family Dhaba',
  tagline: 'Pure Veg & Family Restaurant',
  address: 'Main Station Road, Rahata Taluka',
  phone: '+91 98230 11223',
  gstin: '27AABCS1429B1Z5',
};

export const MENU_CATEGORIES = [
  'All',
  'Starters & Snacks',
  'Main Course',
  'Roti & Rice',
  'Chai & Drinks',
  'Sweets',
];

export const INITIAL_MENU = [
  { id: 'm1', name: 'Paneer Butter Masala', price: 180, category: 'Main Course', isVeg: true, popular: true },
  { id: 'm2', name: 'Dal Tadka', price: 120, category: 'Main Course', isVeg: true, popular: true },
  { id: 'm3', name: 'Shev Bhaji', price: 130, category: 'Main Course', isVeg: true, popular: true },
  { id: 'm4', name: 'Mix Veg Curry', price: 140, category: 'Main Course', isVeg: true, popular: false },
  { id: 'm5', name: 'Chicken Masala', price: 220, category: 'Main Course', isVeg: false, popular: true },
  { id: 'm6', name: 'Butter Naan', price: 35, category: 'Roti & Rice', isVeg: true, popular: true },
  { id: 'm7', name: 'Tandoori Roti', price: 20, category: 'Roti & Rice', isVeg: true, popular: false },
  { id: 'm8', name: 'Jeera Rice', price: 100, category: 'Roti & Rice', isVeg: true, popular: false },
  { id: 'm9', name: 'Veg Biryani', price: 150, category: 'Roti & Rice', isVeg: true, popular: true },
  { id: 'm10', name: 'Samosa (2 pcs)', price: 30, category: 'Starters & Snacks', isVeg: true, popular: true },
  { id: 'm11', name: 'Kanda Bhaji', price: 60, category: 'Starters & Snacks', isVeg: true, popular: false },
  { id: 'm12', name: 'Masala Papad', price: 35, category: 'Starters & Snacks', isVeg: true, popular: false },
  { id: 'm13', name: 'Masala Chai', price: 15, category: 'Chai & Drinks', isVeg: true, popular: true },
  { id: 'm14', name: 'Sweet Lassi', price: 50, category: 'Chai & Drinks', isVeg: true, popular: true },
  { id: 'm15', name: 'Cold Coffee', price: 70, category: 'Chai & Drinks', isVeg: true, popular: false },
  { id: 'm16', name: 'Gulab Jamun (2 pcs)', price: 45, category: 'Sweets', isVeg: true, popular: true },
];

export const INITIAL_TABLES = [
  {
    id: 'T1',
    name: 'Table 1',
    seats: 4,
    status: 'occupied',
    guests: 3,
    items: [
      { id: 'm1', name: 'Paneer Butter Masala', price: 180, qty: 1 },
      { id: 'm6', name: 'Butter Naan', price: 35, qty: 4 },
      { id: 'm14', name: 'Sweet Lassi', price: 50, qty: 2 },
    ],
  },
  { id: 'T2', name: 'Table 2', seats: 4, status: 'free', guests: 0, items: [] },
  {
    id: 'T3',
    name: 'Table 3',
    seats: 6,
    status: 'occupied',
    guests: 5,
    items: [
      { id: 'm3', name: 'Shev Bhaji', price: 130, qty: 2 },
      { id: 'm2', name: 'Dal Tadka', price: 120, qty: 1 },
      { id: 'm7', name: 'Tandoori Roti', price: 20, qty: 8 },
      { id: 'm8', name: 'Jeera Rice', price: 100, qty: 1 },
    ],
  },
  { id: 'T4', name: 'Table 4', seats: 2, status: 'free', guests: 0, items: [] },
  {
    id: 'T5',
    name: 'Table 5',
    seats: 4,
    status: 'bill-ready',
    guests: 2,
    items: [
      { id: 'm9', name: 'Veg Biryani', price: 150, qty: 2 },
      { id: 'm12', name: 'Masala Papad', price: 35, qty: 2 },
      { id: 'm16', name: 'Gulab Jamun (2 pcs)', price: 45, qty: 1 },
    ],
  },
  { id: 'T6', name: 'Table 6', seats: 4, status: 'free', guests: 0, items: [] },
  { id: 'T7', name: 'Table 7', seats: 8, status: 'free', guests: 0, items: [] },
  { id: 'T8', name: 'Family Cabin', seats: 8, status: 'free', guests: 0, items: [] },
];

export const INITIAL_KOTS = [
  {
    id: 'KOT-104',
    source: 'Table 1',
    type: 'Dine-In',
    time: '4 mins ago',
    status: 'cooking',
    items: [
      { name: 'Paneer Butter Masala', qty: 1 },
      { name: 'Butter Naan', qty: 4 },
      { name: 'Sweet Lassi', qty: 2 },
    ],
  },
  {
    id: 'KOT-105',
    source: 'Table 3',
    type: 'Dine-In',
    time: 'Just now',
    status: 'pending',
    items: [
      { name: 'Shev Bhaji', qty: 2 },
      { name: 'Dal Tadka', qty: 1 },
      { name: 'Tandoori Roti', qty: 8 },
    ],
  },
  {
    id: 'KOT-103',
    source: 'Parcel #12',
    type: 'Parcel',
    time: '9 mins ago',
    status: 'ready',
    items: [
      { name: 'Samosa (2 pcs)', qty: 3 },
      { name: 'Masala Chai', qty: 4 },
    ],
  },
];

export const INITIAL_ONLINE_ORDERS = [
  {
    id: 'ZOM-4821',
    platform: 'Zomato',
    customer: 'Ramesh Patil',
    phone: '98220-XXXXX',
    time: '1 min ago',
    status: 'new',
    total: 310,
    items: [
      { name: 'Paneer Butter Masala', qty: 1, price: 180 },
      { name: 'Butter Naan', qty: 2, price: 35 },
      { name: 'Kanda Bhaji', qty: 1, price: 60 },
    ],
  },
  {
    id: 'SWG-9034',
    platform: 'Swiggy',
    customer: 'Sneha Kulkarni',
    phone: '97650-XXXXX',
    time: '8 mins ago',
    status: 'preparing',
    total: 270,
    items: [
      { name: 'Veg Biryani', qty: 1, price: 150 },
      { name: 'Dal Tadka', qty: 1, price: 120 },
    ],
  },
];

export const INITIAL_INVENTORY = [
  { id: 'i1', name: 'Paneer (Fresh)', qty: 4.5, unit: 'kg', minQty: 3 },
  { id: 'i2', name: 'Wheat Flour (Atta)', qty: 22, unit: 'kg', minQty: 10 },
  { id: 'i3', name: 'Basmati Rice', qty: 18, unit: 'kg', minQty: 8 },
  { id: 'i4', name: 'Cooking Oil', qty: 4, unit: 'Litre', minQty: 5 },
  { id: 'i5', name: 'Milk', qty: 12, unit: 'Litre', minQty: 6 },
  { id: 'i6', name: 'Sugar', qty: 9, unit: 'kg', minQty: 4 },
  { id: 'i7', name: 'Tea Leaves (Chai Patti)', qty: 1.2, unit: 'kg', minQty: 1.5 },
  { id: 'i8', name: 'Onions & Tomatoes', qty: 15, unit: 'kg', minQty: 8 },
];

export const INITIAL_BILLS = [
  {
    id: 'BILL-1001',
    time: '11:15 AM',
    source: 'Table 2',
    type: 'Dine-In',
    paymentMode: 'UPI / PhonePe',
    subtotal: 290,
    gst: 15,
    discount: 0,
    total: 305,
    items: [
      { name: 'Shev Bhaji', qty: 1, price: 130 },
      { name: 'Jeera Rice', qty: 1, price: 100 },
      { name: 'Tandoori Roti', qty: 3, price: 20 },
    ],
  },
  {
    id: 'BILL-1002',
    time: '12:40 PM',
    source: 'Parcel #10',
    type: 'Parcel',
    paymentMode: 'Cash',
    subtotal: 195,
    gst: 10,
    discount: 0,
    total: 205,
    items: [
      { name: 'Veg Biryani', qty: 1, price: 150 },
      { name: 'Gulab Jamun (2 pcs)', qty: 1, price: 45 },
    ],
  },
  {
    id: 'BILL-1003',
    time: '01:25 PM',
    source: 'Table 4',
    type: 'Dine-In',
    paymentMode: 'UPI / PhonePe',
    subtotal: 410,
    gst: 21,
    discount: 0,
    total: 431,
    items: [
      { name: 'Chicken Masala', qty: 1, price: 220 },
      { name: 'Butter Naan', qty: 4, price: 35 },
      { name: 'Sweet Lassi', qty: 1, price: 50 },
    ],
  },
  {
    id: 'BILL-1004',
    time: '02:50 PM',
    source: 'Parcel #11',
    type: 'Parcel',
    paymentMode: 'Cash',
    subtotal: 150,
    gst: 8,
    discount: 0,
    total: 158,
    items: [
      { name: 'Samosa (2 pcs)', qty: 3, price: 30 },
      { name: 'Masala Chai', qty: 4, price: 15 },
    ],
  },
];
