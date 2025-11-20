// Application State
let currentUser = null;
let currentView = 'landing';
let cart = [];
let selectedUserType = 'customer';

// Comprehensive Pincode Database with coordinates for 100+ locations across India
const pincodeDatabase = {
  // Delhi NCR
  '110001': { city: 'Delhi', state: 'Delhi', lat: 28.6139, lng: 77.2090 },
  '201301': { city: 'Noida', state: 'Uttar Pradesh', lat: 28.5355, lng: 77.3910 },
  '122001': { city: 'Gurgaon', state: 'Haryana', lat: 28.4595, lng: 77.0266 },
  '110096': { city: 'Delhi East', state: 'Delhi', lat: 28.6692, lng: 77.2482 },
  
  // Punjab
  '141001': { city: 'Ludhiana', state: 'Punjab', lat: 30.9010, lng: 75.8573 },
  '144001': { city: 'Jalandhar', state: 'Punjab', lat: 31.3260, lng: 75.5762 },
  '147001': { city: 'Patiala', state: 'Punjab', lat: 30.3398, lng: 76.3869 },
  '152001': { city: 'Firozpur', state: 'Punjab', lat: 30.9257, lng: 74.6142 },
  '160001': { city: 'Chandigarh', state: 'Chandigarh', lat: 30.7333, lng: 76.7794 },
  
  // Haryana
  '121001': { city: 'Faridabad', state: 'Haryana', lat: 28.4089, lng: 77.3178 },
  '124001': { city: 'Rohtak', state: 'Haryana', lat: 28.8955, lng: 76.6066 },
  '125001': { city: 'Hisar', state: 'Haryana', lat: 29.1492, lng: 75.7217 },
  '132001': { city: 'Karnal', state: 'Haryana', lat: 29.6857, lng: 76.9905 },
  
  // Himachal Pradesh
  '171001': { city: 'Shimla', state: 'Himachal Pradesh', lat: 31.1048, lng: 77.1734 },
  '173001': { city: 'Solan', state: 'Himachal Pradesh', lat: 30.9045, lng: 77.0967 },
  '174001': { city: 'Dharamshala', state: 'Himachal Pradesh', lat: 32.2190, lng: 76.3234 },
  '176001': { city: 'Hamirpur', state: 'Himachal Pradesh', lat: 31.6884, lng: 76.5269 },
  
  // Jammu & Kashmir
  '180001': { city: 'Jammu', state: 'Jammu & Kashmir', lat: 32.7266, lng: 74.8570 },
  '181001': { city: 'Jammu East', state: 'Jammu & Kashmir', lat: 32.7617, lng: 74.9636 },
  '190001': { city: 'Srinagar', state: 'Jammu & Kashmir', lat: 34.0837, lng: 74.7973 },
  '194101': { city: 'Leh', state: 'Jammu & Kashmir', lat: 34.1526, lng: 77.5770 },
  
  // Uttarakhand
  '248001': { city: 'Dehradun', state: 'Uttarakhand', lat: 30.3165, lng: 78.0322 },
  '249001': { city: 'Haridwar', state: 'Uttarakhand', lat: 29.9457, lng: 78.1642 },
  '263001': { city: 'Pithoragarh', state: 'Uttarakhand', lat: 29.5844, lng: 80.2186 },
  '244001': { city: 'Moradabad', state: 'Uttar Pradesh', lat: 28.8389, lng: 78.7378 },
  
  // Uttar Pradesh
  '208001': { city: 'Kanpur', state: 'Uttar Pradesh', lat: 26.4499, lng: 80.3319 },
  '226001': { city: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462 },
  '221001': { city: 'Varanasi', state: 'Uttar Pradesh', lat: 25.3176, lng: 82.9739 },
  '282001': { city: 'Agra', state: 'Uttar Pradesh', lat: 27.1767, lng: 78.0081 },
  '273001': { city: 'Gorakhpur', state: 'Uttar Pradesh', lat: 26.7606, lng: 83.3732 },
  
  // Madhya Pradesh
  '452001': { city: 'Indore', state: 'Madhya Pradesh', lat: 22.7196, lng: 75.8577 },
  '462001': { city: 'Bhopal', state: 'Madhya Pradesh', lat: 23.2599, lng: 77.4126 },
  '474001': { city: 'Gwalior', state: 'Madhya Pradesh', lat: 26.2183, lng: 78.1828 },
  '482001': { city: 'Jabalpur', state: 'Madhya Pradesh', lat: 23.1815, lng: 79.9864 },
  '486001': { city: 'Rewa', state: 'Madhya Pradesh', lat: 24.5337, lng: 81.2961 },
  
  // Chhattisgarh
  '492001': { city: 'Raipur', state: 'Chhattisgarh', lat: 21.2514, lng: 81.6296 },
  '495001': { city: 'Bilaspur', state: 'Chhattisgarh', lat: 22.0797, lng: 82.1391 },
  '497001': { city: 'Jagdalpur', state: 'Chhattisgarh', lat: 19.0828, lng: 82.0347 },
  
  // Maharashtra
  '400001': { city: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lng: 72.8777 },
  '411001': { city: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567 },
  '440001': { city: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lng: 79.0882 },
  '431001': { city: 'Aurangabad', state: 'Maharashtra', lat: 19.8762, lng: 75.3433 },
  '400601': { city: 'Thane', state: 'Maharashtra', lat: 19.2183, lng: 72.9781 },
  
  // Gujarat
  '380001': { city: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lng: 72.5714 },
  '390001': { city: 'Vadodara', state: 'Gujarat', lat: 22.3072, lng: 73.1812 },
  '360001': { city: 'Rajkot', state: 'Gujarat', lat: 22.3039, lng: 70.8022 },
  '395001': { city: 'Surat', state: 'Gujarat', lat: 21.1702, lng: 72.8311 },
  
  // Rajasthan
  '302001': { city: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lng: 75.7873 },
  '313001': { city: 'Udaipur', state: 'Rajasthan', lat: 24.5854, lng: 73.7125 },
  '342001': { city: 'Jodhpur', state: 'Rajasthan', lat: 26.2389, lng: 73.0243 },
  '324001': { city: 'Kota', state: 'Rajasthan', lat: 25.2138, lng: 75.8648 },
  '303001': { city: 'Alwar', state: 'Rajasthan', lat: 27.5530, lng: 76.6346 },
  
  // Karnataka
  '560001': { city: 'Bangalore', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
  '570001': { city: 'Mysore', state: 'Karnataka', lat: 12.2958, lng: 76.6394 },
  '575001': { city: 'Mangalore', state: 'Karnataka', lat: 12.9141, lng: 74.8560 },
  '577001': { city: 'Davangere', state: 'Karnataka', lat: 14.4644, lng: 75.9218 },
  '580001': { city: 'Hubli', state: 'Karnataka', lat: 15.3647, lng: 75.1240 },
  
  // Tamil Nadu
  '600001': { city: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707 },
  '620001': { city: 'Tiruchirappalli', state: 'Tamil Nadu', lat: 10.7905, lng: 78.7047 },
  '625001': { city: 'Madurai', state: 'Tamil Nadu', lat: 9.9252, lng: 78.1198 },
  '627001': { city: 'Tirunelveli', state: 'Tamil Nadu', lat: 8.7139, lng: 77.7567 },
  '641001': { city: 'Coimbatore', state: 'Tamil Nadu', lat: 11.0168, lng: 76.9558 },
  
  // Andhra Pradesh & Telangana
  '500001': { city: 'Hyderabad', state: 'Telangana', lat: 17.3850, lng: 78.4867 },
  '530001': { city: 'Visakhapatnam', state: 'Andhra Pradesh', lat: 17.6868, lng: 83.2185 },
  '532001': { city: 'Srikakulam', state: 'Andhra Pradesh', lat: 18.2949, lng: 83.8964 },
  '515001': { city: 'Anantapur', state: 'Andhra Pradesh', lat: 14.6819, lng: 77.6006 },
  '520001': { city: 'Vijayawada', state: 'Andhra Pradesh', lat: 16.5062, lng: 80.6480 },
  '505001': { city: 'Karimnagar', state: 'Telangana', lat: 18.4386, lng: 79.1288 },
  '506001': { city: 'Warangal', state: 'Telangana', lat: 17.9689, lng: 79.5941 },
  
  // Kerala
  '682001': { city: 'Kochi', state: 'Kerala', lat: 9.9312, lng: 76.2673 },
  '673001': { city: 'Kozhikode', state: 'Kerala', lat: 11.2588, lng: 75.7804 },
  '695001': { city: 'Trivandrum', state: 'Kerala', lat: 8.5241, lng: 76.9366 },
  '670001': { city: 'Kannur', state: 'Kerala', lat: 11.8745, lng: 75.3704 },
  '686001': { city: 'Kottayam', state: 'Kerala', lat: 9.5915, lng: 76.5222 },
  
  // West Bengal
  '700001': { city: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639 },
  '711001': { city: 'Howrah', state: 'West Bengal', lat: 22.5958, lng: 88.2636 },
  '713001': { city: 'Burdwan', state: 'West Bengal', lat: 23.2324, lng: 87.8615 },
  '721001': { city: 'Midnapore', state: 'West Bengal', lat: 22.4248, lng: 87.3119 },
  '734001': { city: 'Darjeeling', state: 'West Bengal', lat: 27.0410, lng: 88.2663 },
  
  // Odisha
  '751001': { city: 'Bhubaneswar', state: 'Odisha', lat: 20.2961, lng: 85.8245 },
  '753001': { city: 'Cuttack', state: 'Odisha', lat: 20.4625, lng: 85.8828 },
  '760001': { city: 'Balasore', state: 'Odisha', lat: 21.4942, lng: 86.9335 },
  '768001': { city: 'Sambalpur', state: 'Odisha', lat: 21.4669, lng: 83.9812 },
  
  // Bihar & Jharkhand
  '800001': { city: 'Patna', state: 'Bihar', lat: 25.5941, lng: 85.1376 },
  '801001': { city: 'Patna East', state: 'Bihar', lat: 25.6093, lng: 85.1956 },
  '813001': { city: 'Dhanbad', state: 'Jharkhand', lat: 23.7957, lng: 86.4304 },
  '834001': { city: 'Ranchi', state: 'Jharkhand', lat: 23.3441, lng: 85.3096 },
  '831001': { city: 'Jamshedpur', state: 'Jharkhand', lat: 22.8046, lng: 86.2029 },
  '826001': { city: 'Deoghar', state: 'Jharkhand', lat: 24.4824, lng: 86.6906 },
  
  // Assam & North East
  '781001': { city: 'Guwahati', state: 'Assam', lat: 26.1445, lng: 91.7362 },
  '783001': { city: 'Jorhat', state: 'Assam', lat: 26.7509, lng: 94.2037 },
  '784001': { city: 'Tezpur', state: 'Assam', lat: 26.6339, lng: 92.7946 },
  '788001': { city: 'Dibrugarh', state: 'Assam', lat: 27.4728, lng: 94.9120 },
  '793001': { city: 'Shillong', state: 'Meghalaya', lat: 25.5788, lng: 91.8933 },
  '795001': { city: 'Imphal', state: 'Manipur', lat: 24.8170, lng: 93.9368 },
  '796001': { city: 'Aizawl', state: 'Mizoram', lat: 23.7271, lng: 92.7176 },
  '797001': { city: 'Kohima', state: 'Nagaland', lat: 25.6751, lng: 94.1086 },
  '798001': { city: 'Agartala', state: 'Tripura', lat: 23.8315, lng: 91.2868 }
};

// Delivery Rate Structure
const deliveryRates = {
  local: { up_to_50g: 15, '51_to_200g': 25, '201_to_500g': 30, additional_500g: 10 },
  up_to_200km: { up_to_50g: 35, '51_to_200g': 35, '201_to_500g': 50, additional_500g: 15 },
  '201_to_1000km': { up_to_50g: 35, '51_to_200g': 40, '201_to_500g': 60, additional_500g: 30 },
  '1001_to_2000km': { up_to_50g: 35, '51_to_200g': 60, '201_to_500g': 80, additional_500g: 40 },
  above_2000km: { up_to_50g: 35, '51_to_200g': 70, '201_to_500g': 90, additional_500g: 50 }
};

// Database Operations (using variables instead of localStorage)
let usersDB = new Map();
let productsDB = new Map();
let ordersDB = new Map();
let storesDB = new Map();
let messagesDB = new Map();

// Initialize sample data
function initializeDatabase() {
  // ONE Demo Store (as per user requirements)
  const demoStore = {
    id: 'store_demo_001',
    name: 'Demo Electronics Store',
    owner: 'Store Owner',
    email: 'demo@store.com',
    pincode: '110001',
    rating: 4.5,
    total_sales: 0,
    active_products: 4,
    pending_orders: 0,
    gst_number: '07DEMO9603R1ZV'
  };

  storesDB.set(demoStore.id, demoStore);

  // CLEAN Product Database - Only 4 curated demo products
  const demoProducts = [
    {
      id: 'demo_prod_001',
      name: 'Wireless Bluetooth Headphones',
      price: 2499,
      weight: 250,
      category: 'Electronics',
      store_id: 'store_demo_001',
      image: '🎧',
      description: 'Premium wireless headphones with noise cancellation and 20-hour battery life',
      stock: 25
    },
    {
      id: 'demo_prod_002',
      name: 'Smartphone Stand - Adjustable',
      price: 399,
      weight: 150,
      category: 'Accessories',
      store_id: 'store_demo_001',
      image: '📱',
      description: 'Ergonomic phone stand for desk use with 360-degree rotation',
      stock: 40
    },
    {
      id: 'demo_prod_003',
      name: 'USB-C Charging Cable - 2m',
      price: 299,
      weight: 80,
      category: 'Accessories',
      store_id: 'store_demo_001',
      image: '🔌',
      description: 'Fast charging USB-C cable, durable nylon braided design',
      stock: 60
    },
    {
      id: 'demo_prod_004',
      name: 'Portable Power Bank 10000mAh',
      price: 1299,
      weight: 220,
      category: 'Electronics',
      store_id: 'store_demo_001',
      image: '🔋',
      description: 'Compact power bank with dual USB ports and LED display',
      stock: 30
    }
  ];

  demoProducts.forEach(product => productsDB.set(product.id, product));

  // Clean start - no sample orders initially
  // Users can place orders through the application
  
  // Demo users for testing (store owner and sample customer)
  const demoUsers = [
    {
      id: 'demo_customer',
      name: 'Demo Customer',
      email: 'customer@demo.com',
      type: 'customer',
      pincode: '400001',
      phone: '9876543210'
    },
    {
      id: 'demo_owner',
      name: 'Store Owner',
      email: 'demo@store.com',
      type: 'store_owner',
      store_id: 'store_demo_001',
      pincode: '110001',
      phone: '9876543211'
    }
  ];

  demoUsers.forEach(user => usersDB.set(user.email, user));
}

// Utility Functions
function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

function formatCurrency(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

// Haversine formula for distance calculation
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// Enhanced delivery fee calculation with universal pincode support
function calculateDeliveryFee(weightGrams, fromPincode, toPincode) {
  const fromLocation = pincodeDatabase[fromPincode];
  const toLocation = pincodeDatabase[toPincode];
  
  let distance = 0;
  let breakdown = '';
  
  if (fromLocation && toLocation) {
    // Both pincodes are in our database - use exact calculation
    distance = calculateDistance(
      fromLocation.lat, fromLocation.lng,
      toLocation.lat, toLocation.lng
    );
    breakdown = `Exact: ${Math.round(distance)}km - ${weightGrams}g`;
  } else {
    // One or both pincodes not in database - estimate based on region
    distance = estimateDistanceByPincode(fromPincode, toPincode);
    breakdown = `Estimated: ~${Math.round(distance)}km - ${weightGrams}g`;
  }
  
  // Determine rate category based on distance
  let rateCategory;
  if (fromPincode === toPincode || distance < 50) {
    rateCategory = 'local';
  } else if (distance <= 200) {
    rateCategory = 'up_to_200km';
  } else if (distance <= 1000) {
    rateCategory = '201_to_1000km';
  } else if (distance <= 2000) {
    rateCategory = '1001_to_2000km';
  } else {
    rateCategory = 'above_2000km';
  }
  
  // Calculate base fee based on weight brackets
  const rates = deliveryRates[rateCategory];
  let baseFee;
  
  if (weightGrams <= 50) {
    baseFee = rates.up_to_50g;
  } else if (weightGrams <= 200) {
    baseFee = rates['51_to_200g'];
  } else if (weightGrams <= 500) {
    baseFee = rates['201_to_500g'];
  } else {
    baseFee = rates['201_to_500g'];
    const additionalWeight = Math.ceil((weightGrams - 500) / 500);
    baseFee += additionalWeight * rates.additional_500g;
  }
  
  // Estimate delivery days
  let estimatedDays;
  if (distance < 50) {
    estimatedDays = '1-2 days';
  } else if (distance < 1000) {
    estimatedDays = '3-5 days';
  } else {
    estimatedDays = '5-7 days';
  }
  
  return {
    fee: baseFee,
    distance: Math.round(distance),
    breakdown: breakdown,
    rateCategory: rateCategory.replace(/_/g, ' '),
    estimatedDays: estimatedDays
  };
}

// Estimate distance for unknown pincodes based on first 2-3 digits (regional matching)
function estimateDistanceByPincode(fromPincode, toPincode) {
  if (fromPincode === toPincode) return 0;
  
  // Extract postal circle codes (first 1-2 digits)
  const fromCircle = fromPincode.substring(0, 2);
  const toCircle = toPincode.substring(0, 2);
  
  // Same postal circle - estimate as regional distance
  if (fromCircle === toCircle) {
    return Math.random() * 200 + 50; // 50-250km within same region
  }
  
  // Different postal circles - estimate based on geographical zones
  const zoneDistances = {
    // North zones: 11, 12, 13, 14, 15, 16, 17, 18, 19
    north: ['11', '12', '13', '14', '15', '16', '17', '18', '19'],
    // West zones: 38, 39, 40, 41, 42, 43, 44, 45, 46
    west: ['38', '39', '40', '41', '42', '43', '44', '45', '46'],
    // South zones: 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69
    south: ['50', '51', '52', '53', '54', '55', '56', '57', '58', '59', '60', '61', '62', '63', '64', '65', '66', '67', '68', '69'],
    // East zones: 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85
    east: ['70', '71', '72', '73', '74', '75', '76', '77', '78', '79', '80', '81', '82', '83', '84', '85']
  };
  
  const fromZone = getZoneFromCircle(fromCircle, zoneDistances);
  const toZone = getZoneFromCircle(toCircle, zoneDistances);
  
  if (fromZone === toZone) {
    return Math.random() * 800 + 200; // 200-1000km within same zone
  } else {
    return Math.random() * 1500 + 800; // 800-2300km across zones
  }
}

function getZoneFromCircle(circle, zoneDistances) {
  for (const [zone, circles] of Object.entries(zoneDistances)) {
    if (circles.includes(circle)) {
      return zone;
    }
  }
  return 'unknown';
}

// Application Data (Legacy)
const appData = {
  storeMetrics: {
    totalSales: "₹45,230",
    activeProducts: 234,
    pendingOrders: 12,
    storeRating: 4.8
  },
  
  recentOrders: [
    {
      orderId: "#ORD001234",
      product: "Samsung Galaxy A54 - Blue",
      price: "₹25,999",
      status: "Processing",
      statusColor: "#10B981"
    },
    {
      orderId: "#ORD001235",
      product: "Puma Running Shoes - Size 9",
      price: "₹3,499",
      status: "Shipped",
      statusColor: "#86EFAC"
    }
  ],
  
  features: [
    {
      title: "Zero Setup Cost",
      description: "No registration fees, no monthly charges. Start selling immediately with zero upfront investment.",
      icon: "₹",
      bgColor: "#DBEAFE"
    },
    {
      title: "India Post Integration",
      description: "Reliable delivery to every pin code in India using government postal services for authenticity.",
      icon: "🚚",
      bgColor: "#DCFCE7"
    },
    {
      title: "GST Verified Stores",
      description: "100% authentic, government verified businesses.",
      icon: "🛡️",
      bgColor: "#E9D5FF"
    },
    {
      title: "Only 2.5% Commission",
      description: "Pay only when you sell. No hidden charges.",
      icon: "₹",
      bgColor: "#FFFFFF"
    },
    {
      title: "AI-Powered Recommendations",
      description: "Smart product suggestions and inventory insights to boost your sales performance.",
      icon: "⭐",
      bgColor: "#FEE2E2"
    },
    {
      title: "Real-time Chat",
      description: "Direct communication between stores and customers for instant query resolution.",
      icon: "💬",
      bgColor: "#FEF3C7"
    },
    {
      title: "Advanced Analytics",
      description: "Detailed insights on sales, customer behavior, and market trends to grow your business.",
      icon: "🛍️",
      bgColor: "#E9D5FF"
    }
  ],
  
  quickActions: [
    {
      title: "Add New Product",
      icon: "🏪",
      color: "#2563EB"
    },
    {
      title: "Bulk Upload Products",
      icon: "🚚",
      color: "#10B981"
    },
    {
      title: "View Analytics",
      icon: "⭐",
      color: "#FFFFFF"
    },
    {
      title: "Customer Messages (3)",
      icon: "💬",
      color: "#FFFFFF"
    }
  ]
};

// Page Navigation Functions
function showPage(pageId) {
  // Hide all pages
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));
  
  // Show target page
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
  }
}

function showLanding() {
  showPage('landing-page');
}

function showDualInterface() {
  showPage('dual-interface-page');
}

function showStoreOwner() {
  // Update toggle buttons
  document.getElementById('store-toggle').classList.add('active');
  document.getElementById('customer-toggle').classList.remove('active');
  
  // Show store dashboard
  showPage('store-dashboard');
}

function showCustomer() {
  // Update toggle buttons
  document.getElementById('customer-toggle').classList.add('active');
  document.getElementById('store-toggle').classList.remove('active');
  
  // Show customer dashboard
  showPage('customer-dashboard');
}

// Render Functions
function renderFeatures() {
  const featuresGrid = document.getElementById('features-grid');
  if (!featuresGrid) return;
  
  featuresGrid.innerHTML = appData.features.map(feature => `
    <div class="feature-card">
      <div class="feature-icon" style="background-color: ${feature.bgColor}">
        ${feature.icon}
      </div>
      <h3 class="feature-title">${feature.title}</h3>
      <p class="feature-description">${feature.description}</p>
    </div>
  `).join('');
}

function renderMetrics() {
  const metricsGrid = document.getElementById('metrics-grid');
  if (!metricsGrid) return;
  
  const metrics = [
    {
      label: "Total Sales",
      value: appData.storeMetrics.totalSales,
      icon: "₹",
      bgColor: "#10B981"
    },
    {
      label: "Active Products",
      value: appData.storeMetrics.activeProducts,
      icon: "🏪",
      bgColor: "#DBEAFE"
    },
    {
      label: "Pending Orders",
      value: appData.storeMetrics.pendingOrders,
      icon: "🛍️",
      bgColor: "#FB923C"
    },
    {
      label: "Store Rating",
      value: appData.storeMetrics.storeRating,
      icon: "⭐",
      bgColor: "#A78BFA"
    }
  ];
  
  metricsGrid.innerHTML = metrics.map(metric => `
    <div class="metric-card">
      <div class="metric-icon" style="background-color: ${metric.bgColor}">
        ${metric.icon}
      </div>
      <div class="metric-value">${metric.value}</div>
      <div class="metric-label">${metric.label}</div>
    </div>
  `).join('');
}

function renderQuickActions() {
  const actionsGrid = document.getElementById('actions-grid');
  if (!actionsGrid) return;
  
  actionsGrid.innerHTML = appData.quickActions.map(action => `
    <a href="#" class="action-btn" onclick="handleActionClick('${action.title}'); return false;">
      <div class="action-icon" style="background-color: ${action.color}; color: ${action.color === '#FFFFFF' ? '#1E293B' : 'white'};">
        ${action.icon}
      </div>
      <div class="action-title">${action.title}</div>
    </a>
  `).join('');
}

function renderRecentOrders() {
  const ordersList = document.getElementById('orders-list');
  if (!ordersList) return;
  
  ordersList.innerHTML = appData.recentOrders.map(order => `
    <div class="order-card">
      <div class="order-header">
        <div class="order-id">${order.orderId}</div>
        <div class="order-status" style="background-color: ${order.statusColor}">
          ${order.status}
        </div>
      </div>
      <div class="order-product">${order.product}</div>
      <div class="order-price">${order.price}</div>
    </div>
  `).join('');
}

// Event Handlers
function handleActionClick(actionTitle) {
  alert(`${actionTitle} clicked! This would navigate to the respective section in a full application.`);
}

// Initialize Application
function initApp() {
  // Render all dynamic content
  renderFeatures();
  renderMetrics();
  renderQuickActions();
  renderRecentOrders();
  
  // Show landing page by default
  showLanding();
  
  console.log('StoreConnect India app initialized successfully!');
}

// Run initialization when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Additional utility functions
function handleFormSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  console.log('Form submitted:', Object.fromEntries(formData));
}

function toggleMobileMenu() {
  const menu = document.querySelector('.mobile-menu');
  if (menu) {
    menu.classList.toggle('active');
  }
}

// Smooth scroll for anchor links
function smoothScroll(targetId) {
  const target = document.getElementById(targetId);
  if (target) {
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Analytics tracking (placeholder)
function trackEvent(eventName, eventData = {}) {
  console.log('Analytics Event:', eventName, eventData);
  // In a real app, this would send data to analytics service
}

// Global error handler
window.addEventListener('error', function(event) {
  console.error('Application error:', event.error);
  // In a real app, this would send error data to monitoring service
});

// Authentication Functions
function showSignIn() {
  showPage('signin-page');
}

function showSignUp() {
  showPage('signup-page');
  populatePincodeDropdown();
}

function populatePincodeDropdown() {
  const dropdown = document.getElementById('signup-pincode');
  if (!dropdown) return;
  
  // Convert dropdown to work with any pincode input
  dropdown.innerHTML = '<option value="">Enter Your Pincode (110001-855117)</option>';
  
  // Add all supported cities from our database
  Object.entries(pincodeDatabase).forEach(([pincode, location]) => {
    dropdown.innerHTML += `<option value="${pincode}">${pincode} - ${location.city}, ${location.state}</option>`;
  });
  
  // Add option for manual entry
  dropdown.innerHTML += '<option value="manual">Enter Different Pincode</option>';
  
  dropdown.addEventListener('change', function() {
    if (this.value === 'manual') {
      const customPincode = prompt('Enter your 6-digit pincode (any valid Indian pincode):');
      if (customPincode && /^[1-8][0-9]{5}$/.test(customPincode)) {
        // Check if pincode already exists in dropdown
        const existingOption = Array.from(this.options).find(opt => opt.value === customPincode);
        if (!existingOption) {
          const newOption = document.createElement('option');
          newOption.value = customPincode;
          newOption.textContent = `${customPincode} - ${pincodeDatabase[customPincode]?.city || 'Your Location'}`;
          newOption.selected = true;
          this.insertBefore(newOption, this.lastElementChild);
        } else {
          existingOption.selected = true;
        }
        this.value = customPincode;
      } else if (customPincode) {
        alert('Please enter a valid 6-digit Indian pincode (110001-855117)');
        this.value = '';
      } else {
        this.value = '';
      }
    }
  });
}

function selectUserType(type) {
  selectedUserType = type;
  document.getElementById('user-type').value = type;
  
  // Update button states
  document.querySelectorAll('.user-type-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById(`${type === 'customer' ? 'customer' : 'store'}-type`).classList.add('active');
  
  // Show/hide store fields
  const storeFields = document.getElementById('store-fields');
  if (type === 'store_owner') {
    storeFields.style.display = 'block';
    // Make store fields required
    document.getElementById('store-name').required = true;
    document.getElementById('gst-number').required = true;
  } else {
    storeFields.style.display = 'none';
    // Make store fields optional
    document.getElementById('store-name').required = false;
    document.getElementById('gst-number').required = false;
  }
}

// Form Event Handlers
document.addEventListener('DOMContentLoaded', function() {
  initializeDatabase();
  
  // Sign In Form
  const signinForm = document.getElementById('signin-form');
  if (signinForm) {
    signinForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('signin-email').value;
      const password = document.getElementById('signin-password').value;
      
      const user = usersDB.get(email);
      if (user) {
        currentUser = user;
        if (user.type === 'customer') {
          showCustomerMain();
        } else {
          showStoreMain();
        }
      } else {
        alert('Invalid credentials. Please try again.');
      }
    });
  }
  
  // Sign Up Form
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const userData = {
        id: generateId(),
        name: document.getElementById('signup-name').value,
        email: document.getElementById('signup-email').value,
        type: document.getElementById('user-type').value,
        pincode: document.getElementById('signup-pincode').value,
        phone: document.getElementById('signup-phone').value
      };
      
      if (userData.type === 'store_owner') {
        const storeData = {
          id: generateId(),
          name: document.getElementById('store-name').value,
          owner: userData.name,
          email: userData.email,
          pincode: userData.pincode,
          rating: 0,
          total_sales: 0,
          active_products: 0,
          pending_orders: 0,
          gst_number: document.getElementById('gst-number').value,
          description: document.getElementById('store-description').value
        };
        
        storesDB.set(storeData.id, storeData);
        userData.store_id = storeData.id;
      }
      
      usersDB.set(userData.email, userData);
      currentUser = userData;
      
      if (userData.type === 'customer') {
        showCustomerMain();
      } else {
        showStoreMain();
      }
    });
  }
  
  // Add Product Form
  const addProductForm = document.getElementById('add-product-form');
  if (addProductForm) {
    addProductForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const productData = {
        id: generateId(),
        name: document.getElementById('product-name').value,
        description: document.getElementById('product-description').value,
        price: parseInt(document.getElementById('product-price').value),
        weight: parseInt(document.getElementById('product-weight').value),
        category: document.getElementById('product-category').value,
        image: document.getElementById('product-image').value || '📦',
        stock: parseInt(document.getElementById('product-stock').value),
        store_id: currentUser.store_id
      };
      
      productsDB.set(productData.id, productData);
      closeModal('add-product-modal');
      addProductForm.reset();
      renderStoreProducts();
      
      // Update store metrics
      const store = storesDB.get(currentUser.store_id);
      store.active_products = Array.from(productsDB.values()).filter(p => p.store_id === store.id).length;
      storesDB.set(store.id, store);
      renderStoreMetrics();
    });
  }
});

function logout() {
  currentUser = null;
  cart = [];
  showLanding();
}

// Main Dashboard Functions
function showCustomerMain() {
  showPage('customer-main');
  showCustomerSection('browse');
  renderProducts();
  updateCartCount();
}

function showStoreMain() {
  showPage('store-main');
  showStoreSection('dashboard');
  renderStoreMetrics();
  renderStoreOrders();
}

// Customer Navigation
function showCustomerSection(section) {
  // Update nav buttons
  document.querySelectorAll('.customer-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  
  document.getElementById(`${section}-section`).classList.add('active');
  document.getElementById(`${section}-nav`).classList.add('active');
  
  // Load section content
  switch(section) {
    case 'browse':
      renderProducts();
      break;
    case 'cart':
      renderCart();
      break;
    case 'orders':
      renderCustomerOrders();
      break;
    case 'profile':
      renderCustomerProfile();
      break;
  }
}

// Store Navigation
function showStoreSection(section) {
  // Update nav buttons
  document.querySelectorAll('.store-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  
  const targetSection = section === 'orders' ? 'store-orders-section' : `${section}-section`;
  const targetNav = section === 'orders' ? 'store-orders-nav' : `${section}-nav`;
  
  document.getElementById(targetSection).classList.add('active');
  document.getElementById(targetNav).classList.add('active');
  
  // Load section content
  switch(section) {
    case 'dashboard':
      renderStoreMetrics();
      renderStoreOrders();
      break;
    case 'products':
      renderStoreProducts();
      break;
    case 'orders':
      renderStoreOrdersList();
      break;
    case 'messages':
      renderStoreMessages();
      break;
  }
}

// Product Rendering
function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  
  const products = Array.from(productsDB.values());
  const filteredProducts = filterAndSortProducts(products);
  
  if (filteredProducts.length === 0) {
    grid.innerHTML = '<div class="empty-state"><div class="empty-icon">📦</div><p>No products found</p></div>';
    return;
  }
  
  grid.innerHTML = filteredProducts.map(product => {
    const store = storesDB.get(product.store_id);
    const isDemo = store?.id === 'store_demo_001';
    return `
      <div class="product-card" onclick="showProductDetails('${product.id}')">
        <div class="product-image">${product.image}</div>
        <div class="product-info">
          ${isDemo ? '<div class="demo-badge">✨ Demo Store</div>' : ''}
          <div class="product-name">${product.name}</div>
          <div class="product-price">${formatCurrency(product.price)}</div>
          <div class="product-store">by ${store?.name || 'Unknown Store'}</div>
          <div class="product-weight">${product.weight}g</div>
          <div class="product-actions" onclick="event.stopPropagation()">
            <button class="btn btn-primary btn-sm" onclick="addToCart('${product.id}')">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterAndSortProducts(products) {
  const searchTerm = document.getElementById('product-search')?.value.toLowerCase() || '';
  const categoryFilter = document.getElementById('category-filter')?.value || '';
  const sortFilter = document.getElementById('sort-filter')?.value || 'name';
  
  let filtered = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                         product.description.toLowerCase().includes(searchTerm);
    const matchesCategory = !categoryFilter || product.category === categoryFilter;
    const inStock = product.stock > 0;
    
    return matchesSearch && matchesCategory && inStock;
  });
  
  // Sort products
  filtered.sort((a, b) => {
    switch(sortFilter) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'weight':
        return a.weight - b.weight;
      default:
        return a.name.localeCompare(b.name);
    }
  });
  
  return filtered;
}

function searchProducts() {
  renderProducts();
}

// Cart Functions
function addToCart(productId) {
  const product = productsDB.get(productId);
  if (!product || product.stock <= 0) {
    alert('Product not available');
    return;
  }
  
  const existingItem = cart.find(item => item.product_id === productId);
  
  if (existingItem) {
    if (existingItem.quantity < product.stock) {
      existingItem.quantity++;
    } else {
      alert('Maximum stock reached');
      return;
    }
  } else {
    cart.push({
      product_id: productId,
      quantity: 1,
      added_at: new Date().toISOString()
    });
  }
  
  updateCartCount();
  alert('Added to cart!');
}

function updateCartCount() {
  const countElement = document.getElementById('cart-count');
  if (countElement) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    countElement.textContent = totalItems;
  }
}

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const cartSummary = document.getElementById('cart-summary');
  
  if (!cartItems || !cartSummary) return;
  
  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="empty-state"><div class="empty-icon">🛒</div><p>Your cart is empty</p></div>';
    cartSummary.innerHTML = '';
    return;
  }
  
  let subtotal = 0;
  let totalWeight = 0;
  
  cartItems.innerHTML = cart.map(item => {
    const product = productsDB.get(item.product_id);
    if (!product) return '';
    
    const itemTotal = product.price * item.quantity;
    subtotal += itemTotal;
    totalWeight += product.weight * item.quantity;
    
    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <div class="product-name">${product.name}</div>
          <div class="product-price">${formatCurrency(product.price)} each</div>
          <div class="product-weight">Weight: ${product.weight}g each</div>
        </div>
        <div class="cart-item-actions">
          <div class="quantity-controls">
            <button class="quantity-btn" onclick="updateCartQuantity('${item.product_id}', -1)">-</button>
            <span>${item.quantity}</span>
            <button class="quantity-btn" onclick="updateCartQuantity('${item.product_id}', 1)">+</button>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="removeFromCart('${item.product_id}')">Remove</button>
        </div>
      </div>
    `;
  }).join('');
  
  cartSummary.innerHTML = `
    <div class="summary-row">
      <span>Subtotal:</span>
      <span>${formatCurrency(subtotal)}</span>
    </div>
    <div class="summary-row">
      <span>Total Weight:</span>
      <span>${totalWeight}g</span>
    </div>
    <div class="summary-row summary-total">
      <span>Total:</span>
      <span>${formatCurrency(subtotal)}</span>
    </div>
    <button class="btn btn-primary btn-full-width" onclick="proceedToCheckout()">Proceed to Checkout</button>
  `;
}

function updateCartQuantity(productId, change) {
  const item = cart.find(item => item.product_id === productId);
  const product = productsDB.get(productId);
  
  if (item && product) {
    item.quantity += change;
    
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else if (item.quantity > product.stock) {
      item.quantity = product.stock;
      alert('Maximum stock reached');
    }
    
    updateCartCount();
    renderCart();
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.product_id !== productId);
  updateCartCount();
  renderCart();
}

function proceedToCheckout() {
  if (cart.length === 0) {
    alert('Your cart is empty');
    return;
  }
  
  showCheckout();
}

// Checkout Functions
function showCheckout() {
  const modal = document.getElementById('checkout-modal');
  const content = document.getElementById('checkout-content');
  
  let subtotal = 0;
  let totalWeight = 0;
  
  const orderItems = cart.map(item => {
    const product = productsDB.get(item.product_id);
    if (!product) return null;
    
    subtotal += product.price * item.quantity;
    totalWeight += product.weight * item.quantity;
    
    return {
      ...item,
      product: product,
      itemTotal: product.price * item.quantity
    };
  }).filter(Boolean);
  
  content.innerHTML = `
    <div class="checkout-form">
      <h4>Delivery Details</h4>
      <div class="form-group">
        <input type="text" id="delivery-address" class="form-control" placeholder="Full Address" required>
      </div>
      <div class="form-group">
        <label class="form-label">Delivery Pincode (Universal Coverage)</label>
        <input type="text" id="delivery-pincode-input" class="form-control" placeholder="Enter 6-digit pincode (110001-855117)" pattern="[1-8][0-9]{5}" maxlength="6" required style="margin-bottom: 8px;">
        <select id="delivery-pincode" class="form-control" required>
          <option value="">Or select from popular locations</option>
          ${Object.entries(pincodeDatabase).map(([pincode, location]) => 
            `<option value="${pincode}">${pincode} - ${location.city}, ${location.state}</option>`
          ).join('')}
        </select>
        <small style="color: var(--text-secondary); margin-top: 4px; display: block;">✓ Any valid Indian pincode accepted for delivery</small>
      </div>
      
      <div id="delivery-calculation" style="display: none;"></div>
      
      <h4>Order Summary</h4>
      <div class="order-items">
        ${orderItems.map(item => `
          <div class="summary-row">
            <span>${item.product.name} x ${item.quantity}</span>
            <span>${formatCurrency(item.itemTotal)}</span>
          </div>
        `).join('')}
      </div>
      
      <div class="summary-row">
        <span>Subtotal:</span>
        <span>${formatCurrency(subtotal)}</span>
      </div>
      
      <div class="summary-row">
        <span>Total Weight:</span>
        <span>${totalWeight}g</span>
      </div>
      
      <div id="final-total" class="summary-total"></div>
      
      <button class="btn btn-primary btn-full-width" onclick="placeOrder()" id="place-order-btn" disabled>
        Place Order
      </button>
    </div>
  `;
  
  modal.style.display = 'block';
  
  // Add event listeners for both pincode input methods
  const pincodeInput = document.getElementById('delivery-pincode-input');
  const pincodeSelect = document.getElementById('delivery-pincode');
  
  pincodeInput.addEventListener('input', function() {
    if (this.value.length === 6 && /^[1-8][0-9]{5}$/.test(this.value)) {
      pincodeSelect.value = ''; // Clear dropdown selection
      calculateDeliveryForCheckout(totalWeight, subtotal, this.value);
    }
  });
  
  pincodeSelect.addEventListener('change', function() {
    if (this.value) {
      pincodeInput.value = this.value; // Sync with input
      calculateDeliveryForCheckout(totalWeight, subtotal, this.value);
    }
  });
}

function calculateDeliveryForCheckout(totalWeight, subtotal, pincode = null) {
  const deliveryPincode = pincode || document.getElementById('delivery-pincode-input')?.value || document.getElementById('delivery-pincode')?.value;
  
  if (!deliveryPincode || !currentUser) return;
  
  // Validate pincode format
  if (!/^[1-8][0-9]{5}$/.test(deliveryPincode)) {
    document.getElementById('delivery-calculation').innerHTML = `
      <div class="delivery-breakdown" style="background: #FEE2E2; color: #DC2626;">
        <p>⚠️ Invalid pincode format. Please enter a valid 6-digit Indian pincode (110001-855117)</p>
      </div>
    `;
    document.getElementById('delivery-calculation').style.display = 'block';
    document.getElementById('place-order-btn').disabled = true;
    return;
  }
  
  // Find a store in the cart to calculate from
  const firstProduct = productsDB.get(cart[0].product_id);
  const store = storesDB.get(firstProduct.store_id);
  
  const deliveryInfo = calculateDeliveryFee(totalWeight, store.pincode, deliveryPincode);
  const total = subtotal + deliveryInfo.fee;
  
  document.getElementById('delivery-calculation').innerHTML = `
    <div class="delivery-breakdown">
      <h4>📦 Delivery Information</h4>
      <div class="breakdown-item">
        <span><strong>From:</strong></span>
        <span>${store.pincode} (${pincodeDatabase[store.pincode]?.city || 'Store Location'})</span>
      </div>
      <div class="breakdown-item">
        <span><strong>To:</strong></span>
        <span>${deliveryPincode} (${pincodeDatabase[deliveryPincode]?.city || 'Delivery Location'})</span>
      </div>
      <div class="breakdown-item">
        <span><strong>Distance:</strong></span>
        <span>${deliveryInfo.distance} km</span>
      </div>
      <div class="breakdown-item">
        <span><strong>Package Weight:</strong></span>
        <span>${totalWeight}g</span>
      </div>
      <div class="breakdown-item">
        <span><strong>Rate Category:</strong></span>
        <span>${deliveryInfo.rateCategory}</span>
      </div>
      <div class="breakdown-item">
        <span><strong>Delivery Fee:</strong></span>
        <span>${formatCurrency(deliveryInfo.fee)}</span>
      </div>
      <div class="breakdown-item">
        <span><strong>Estimated Delivery:</strong></span>
        <span>${deliveryInfo.estimatedDays}</span>
      </div>
      <div class="breakdown-item" style="font-size: 12px; color: var(--text-secondary);">
        <span colspan="2">${deliveryInfo.breakdown}</span>
      </div>
    </div>
  `;
  
  document.getElementById('delivery-calculation').style.display = 'block';
  
  document.getElementById('final-total').innerHTML = `
    <div class="summary-row">
      <span>Delivery Fee:</span>
      <span>${formatCurrency(deliveryInfo.fee)}</span>
    </div>
    <div class="summary-row">
      <span><strong>Total:</strong></span>
      <span><strong>${formatCurrency(total)}</strong></span>
    </div>
  `;
  
  document.getElementById('place-order-btn').disabled = false;
}

function placeOrder() {
  const deliveryAddress = document.getElementById('delivery-address').value;
  const deliveryPincode = document.getElementById('delivery-pincode-input')?.value || document.getElementById('delivery-pincode')?.value;
  
  if (!deliveryAddress || !deliveryPincode) {
    alert('Please fill in all delivery details');
    return;
  }
  
  // Validate pincode format
  if (!/^[1-8][0-9]{5}$/.test(deliveryPincode)) {
    alert('Please enter a valid 6-digit Indian pincode (110001-855117)');
    return;
  }
  
  // Show processing message
  const orderButton = document.getElementById('place-order-btn');
  const originalText = orderButton.textContent;
  orderButton.textContent = 'Processing Order...';
  orderButton.disabled = true;
  
  // Process each cart item as separate orders (since they might be from different stores)
  const orderIds = [];
  
  cart.forEach(item => {
    const product = productsDB.get(item.product_id);
    const store = storesDB.get(product.store_id);
    const deliveryInfo = calculateDeliveryFee(product.weight * item.quantity, store.pincode, deliveryPincode);
    
    const orderId = 'ORD' + Date.now() + Math.random().toString(36).substr(2, 5);
    
    const order = {
      id: orderId,
      product_id: product.id,
      customer_id: currentUser.id,
      store_id: product.store_id,
      quantity: item.quantity,
      status: 'Processing',
      delivery_pincode: deliveryPincode,
      delivery_address: deliveryAddress,
      delivery_fee: deliveryInfo.fee,
      distance: deliveryInfo.distance,
      order_date: new Date().toISOString().split('T')[0],
      total_amount: (product.price * item.quantity) + deliveryInfo.fee,
      weight: product.weight * item.quantity
    };
    
    ordersDB.set(orderId, order);
    orderIds.push(orderId);
    
    // Update product stock
    product.stock -= item.quantity;
    productsDB.set(product.id, product);
    
    // Update store metrics
    store.pending_orders = (store.pending_orders || 0) + 1;
    store.total_sales += product.price * item.quantity;
    storesDB.set(store.id, store);
  });
  
  // Clear cart
  cart = [];
  updateCartCount();
  
  closeModal('checkout-modal');
  
  // Show success message with delivery details
  const totalAmount = orderIds.reduce((sum, orderId) => {
    const order = ordersDB.get(orderId);
    return sum + order.total_amount;
  }, 0);
  
  alert(`🎉 Order placed successfully!\n\nOrder IDs: ${orderIds.join(', ')}\nTotal Amount: ${formatCurrency(totalAmount)}\nDelivery to: ${deliveryPincode}\n\nYou can track your orders in 'My Orders' section.`);
  
  // Switch to orders view
  showCustomerSection('orders');
}

// Store Functions
function renderStoreMetrics() {
  const grid = document.getElementById('store-metrics-grid');
  if (!grid || !currentUser || !currentUser.store_id) return;
  
  const store = storesDB.get(currentUser.store_id);
  if (!store) return;
  
  const metrics = [
    {
      label: "Total Sales",
      value: formatCurrency(store.total_sales),
      icon: "₹",
      bgColor: "#10B981"
    },
    {
      label: "Active Products",
      value: store.active_products,
      icon: "🏪",
      bgColor: "#DBEAFE"
    },
    {
      label: "Pending Orders",
      value: store.pending_orders,
      icon: "🛍️",
      bgColor: "#FB923C"
    },
    {
      label: "Store Rating",
      value: store.rating.toFixed(1),
      icon: "⭐",
      bgColor: "#A78BFA"
    }
  ];
  
  grid.innerHTML = metrics.map(metric => `
    <div class="metric-card">
      <div class="metric-icon" style="background-color: ${metric.bgColor}">
        ${metric.icon}
      </div>
      <div class="metric-value">${metric.value}</div>
      <div class="metric-label">${metric.label}</div>
    </div>
  `).join('');
}

function renderStoreProducts() {
  const container = document.getElementById('store-products');
  if (!container || !currentUser || !currentUser.store_id) return;
  
  const storeProducts = Array.from(productsDB.values()).filter(p => p.store_id === currentUser.store_id);
  
  if (storeProducts.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">📦</div><p>No products added yet</p></div>';
    return;
  }
  
  container.innerHTML = storeProducts.map(product => `
    <div class="store-product-card">
      <div class="product-details">
        <div class="product-name">${product.name}</div>
        <div class="product-price">${formatCurrency(product.price)} | ${product.weight}g | Stock: ${product.stock}</div>
        <div class="product-category">${product.category}</div>
      </div>
      <div class="product-actions-store">
        <button class="btn btn-secondary btn-sm" onclick="editProduct('${product.id}')">Edit</button>
        <button class="btn btn-secondary btn-sm" onclick="deleteProduct('${product.id}')">Delete</button>
      </div>
    </div>
  `).join('');
}

function showAddProduct() {
  document.getElementById('add-product-modal').style.display = 'block';
}

function editProduct(productId) {
  // Implementation for edit product
  alert('Edit product functionality would be implemented here');
}

function deleteProduct(productId) {
  if (confirm('Are you sure you want to delete this product?')) {
    productsDB.delete(productId);
    renderStoreProducts();
    
    // Update store metrics
    const store = storesDB.get(currentUser.store_id);
    store.active_products = Array.from(productsDB.values()).filter(p => p.store_id === store.id).length;
    storesDB.set(store.id, store);
    renderStoreMetrics();
  }
}

function renderStoreOrders() {
  const container = document.getElementById('store-recent-orders');
  if (!container || !currentUser || !currentUser.store_id) return;
  
  const storeOrders = Array.from(ordersDB.values())
    .filter(order => order.store_id === currentUser.store_id)
    .slice(0, 5); // Show recent 5 orders
  
  if (storeOrders.length === 0) {
    container.innerHTML = '<div class="empty-state"><p>No orders yet</p></div>';
    return;
  }
  
  container.innerHTML = storeOrders.map(order => {
    const product = productsDB.get(order.product_id);
    return `
      <div class="order-card">
        <div class="order-header">
          <div class="order-id">${order.id}</div>
          <div class="order-status status-${order.status.toLowerCase()}">${order.status}</div>
        </div>
        <div class="order-product">${product?.name || 'Unknown Product'} (Qty: ${order.quantity})</div>
        <div class="order-price">${formatCurrency(order.total_amount)}</div>
        <div class="order-details" style="font-size: 12px; color: var(--text-secondary); margin-top: 4px;">
          Distance: ${order.distance}km | Weight: ${order.weight}g | Fee: ${formatCurrency(order.delivery_fee)}
        </div>
        <div class="order-actions">
          <button class="btn btn-primary btn-sm" onclick="updateOrderStatus('${order.id}')">Update Status</button>
        </div>
      </div>
    `;
  }).join('');
}

function renderStoreOrdersList() {
  const container = document.getElementById('store-orders-list');
  if (!container || !currentUser || !currentUser.store_id) return;
  
  const storeOrders = Array.from(ordersDB.values())
    .filter(order => order.store_id === currentUser.store_id);
  
  if (storeOrders.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">📋</div><p>No orders yet</p></div>';
    return;
  }
  
  container.innerHTML = storeOrders.map(order => {
    const product = productsDB.get(order.product_id);
    return `
      <div class="order-card">
        <div class="order-header">
          <div class="order-id">${order.id}</div>
          <div class="order-status status-${order.status.toLowerCase()}">${order.status}</div>
        </div>
        <div class="order-product">${product?.name || 'Unknown Product'} (Qty: ${order.quantity})</div>
        <div class="order-details">
          <div><strong>Total Amount:</strong> ${formatCurrency(order.total_amount)} (Product + ₹${order.delivery_fee} delivery)</div>
          <div><strong>Delivery:</strong> ${order.distance}km | ${order.weight}g | ${formatCurrency(order.delivery_fee)} fee</div>
          <div><strong>Address:</strong> ${order.delivery_address}, ${order.delivery_pincode}</div>
          <div><strong>Order Date:</strong> ${order.order_date}</div>
        </div>
        <div class="order-actions">
          <button class="btn btn-primary btn-sm" onclick="updateOrderStatus('${order.id}')">Update Status</button>
        </div>
      </div>
    `;
  }).join('');
}

function updateOrderStatus(orderId) {
  const order = ordersDB.get(orderId);
  if (!order) return;
  
  const statuses = ['Processing', 'Shipped', 'Delivered'];
  const currentIndex = statuses.indexOf(order.status);
  
  if (currentIndex < statuses.length - 1) {
    order.status = statuses[currentIndex + 1];
    ordersDB.set(orderId, order);
    
    renderStoreOrders();
    renderStoreOrdersList();
    
    alert(`Order ${orderId} status updated to ${order.status}`);
  } else {
    alert('Order is already delivered');
  }
}

function renderCustomerOrders() {
  const container = document.getElementById('customer-orders');
  if (!container || !currentUser) return;
  
  const customerOrders = Array.from(ordersDB.values())
    .filter(order => order.customer_id === currentUser.id);
  
  if (customerOrders.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">📋</div><p>No orders yet</p></div>';
    return;
  }
  
  container.innerHTML = customerOrders.map(order => {
    const product = productsDB.get(order.product_id);
    const store = storesDB.get(order.store_id);
    return `
      <div class="order-card">
        <div class="order-header">
          <div class="order-id">${order.id}</div>
          <div class="order-status status-${order.status.toLowerCase()}">${order.status}</div>
        </div>
        <div class="order-product">${product?.name || 'Unknown Product'} (Qty: ${order.quantity})</div>
        <div class="order-store">from ${store?.name || 'Unknown Store'}</div>
        <div class="order-details">
          <div><strong>Total Paid:</strong> ${formatCurrency(order.total_amount)} (includes ₹${order.delivery_fee} delivery)</div>
          <div><strong>Delivery:</strong> ${order.distance}km distance | ${order.weight}g weight</div>
          <div><strong>Order Date:</strong> ${order.order_date}</div>
        </div>
      </div>
    `;
  }).join('');
}

function renderCustomerProfile() {
  const container = document.getElementById('customer-profile');
  if (!container || !currentUser) return;
  
  const location = pincodeDatabase[currentUser.pincode];
  
  container.innerHTML = `
    <div class="profile-card">
      <h4>👤 Profile Information</h4>
      <div class="profile-field">
        <strong>Name:</strong> ${currentUser.name}
      </div>
      <div class="profile-field">
        <strong>Email:</strong> ${currentUser.email}
      </div>
      <div class="profile-field">
        <strong>Phone:</strong> ${currentUser.phone}
      </div>
      <div class="profile-field">
        <strong>Location:</strong> ${currentUser.pincode} - ${location?.city || 'Your Location'}, ${location?.state || 'India'}
      </div>
      <div class="profile-field">
        <strong>Account Type:</strong> ${currentUser.type.replace('_', ' ')}
      </div>
      <div class="pincode-universal">
        📍 Universal delivery coverage - Shop from anywhere in India!
      </div>
    </div>
  `;
}

function renderStoreMessages() {
  const container = document.getElementById('store-messages');
  if (!container) return;
  
  container.innerHTML = '<div class="empty-state"><div class="empty-icon">💬</div><p>No messages yet</p></div>';
}

// Product Details Modal
function showProductDetails(productId) {
  const product = productsDB.get(productId);
  const store = storesDB.get(product.store_id);
  
  if (!product) return;
  
  const modal = document.getElementById('product-modal');
  const content = document.getElementById('product-details');
  
  let deliveryInfo = '';
  if (currentUser && currentUser.pincode) {
    const delivery = calculateDeliveryFee(product.weight, store.pincode, currentUser.pincode);
    deliveryInfo = `
      <div class="delivery-info">
        <h4>Delivery Information</h4>
        <p>Distance: ${delivery.distance}km</p>
        <p>Delivery Fee: ${formatCurrency(delivery.fee)}</p>
        <p>Estimated: 3-7 business days</p>
      </div>
    `;
  }
  
  content.innerHTML = `
    <div class="product-detail-card">
      <div class="product-image-large">${product.image}</div>
      <h3>${product.name}</h3>
      <div class="product-price-large">${formatCurrency(product.price)}</div>
      <div class="product-meta">
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Weight:</strong> ${product.weight}g</p>
        <p><strong>Store:</strong> ${store.name}</p>
        <p><strong>Stock:</strong> ${product.stock} available</p>
      </div>
      <div class="product-description">
        <h4>Description</h4>
        <p>${product.description}</p>
      </div>
      ${deliveryInfo}
      <div class="product-actions">
        <button class="btn btn-primary btn-full-width" onclick="addToCart('${product.id}'); closeModal('product-modal');">Add to Cart</button>
      </div>
    </div>
  `;
  
  modal.style.display = 'block';
}

// Modal Functions
function closeModal(modalId) {
  document.getElementById(modalId).style.display = 'none';
}

// Initialize app when DOM loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Close modals when clicking outside
window.addEventListener('click', function(event) {
  if (event.target.classList.contains('modal')) {
    event.target.style.display = 'none';
  }
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    showPage,
    showLanding,
    showDualInterface,
    showStoreOwner,
    showCustomer,
    handleActionClick,
    appData,
    calculateDeliveryFee,
    calculateDistance
  };
}