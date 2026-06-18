export interface SparePart {
  id: string;
  name: string;
  brand: string;
  compatibility: string;
  price: number;
  available: boolean;
  category: 'Engine' | 'Transmission' | 'Braking' | 'Electrical' | 'Filters' | 'Accessories';
  partNumber: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  estimate: number;
  duration: string;
  description: string;
  features: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  reviewText: string;
  bikeModel: string;
}

export const BIKE_BRANDS = [
  'Honda',
  'Yamaha',
  'Suzuki',
  'TVS',
  'Hero',
  'Bajaj',
  'Royal Enfield'
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'general',
    name: 'General Service Pack',
    estimate: 850,
    duration: '3-4 Hours',
    description: 'Complete multi-point checkup covering oil change, spark plug tuning, brake adjustment, and wash.',
    features: ['Engine Oil replacement', 'Air Filter cleaning', 'Spark Plug check & clean', 'Brake shoe adjustment', 'Complete lubricating & washing']
  },
  {
    id: 'diagnostics',
    name: 'Advanced Engine Diagnostics & Tuning',
    estimate: 1200,
    duration: '2 Hours',
    description: 'ECU check, compression testing, mechanical tuning and fuel injection system overhaul.',
    features: ['Computerized ECU scanning', 'Fuel injector cleaning', 'Throttle body cleaning', 'Compression inspection', 'CO2 emission check']
  },
  {
    id: 'clutch',
    name: 'Transmission & CVT Overhaul',
    estimate: 1500,
    duration: '4-5 Hours',
    description: 'Full transmission system check, gear and belt replacements for scooters and geared motorcycles.',
    features: ['CVT Belt replacement (for scooters)', 'Clutch plate inspection', 'Gearbox oil replacement', 'Clutch spring adjustments', 'Acceleration calibration']
  },
  {
    id: 'brakes',
    name: 'Premium Braking System Refurbish',
    estimate: 600,
    duration: '1 Hour',
    description: 'Brake pads/shoes replacement, fluid top-up or flush, and drum/disc cleaning.',
    features: ['Front & Rear pad replacement', 'Brake caliper greasing', 'DOT 4 Fluid bleed & fill', 'Brake disc rotor cleaning', 'Lever feedback optimization']
  },
  {
    id: 'electrical',
    name: 'Complete Electrical Wiring & Ignition Pack',
    estimate: 750,
    duration: '2-3 Hours',
    description: 'Full wiring loom check, battery state evaluation, and ignition coil troubleshooting.',
    features: ['Wiring harness inspection', 'Short circuit diagnosis', 'Battery load test', 'Spark plug coil optimization', 'Fuses & switch health check']
  }
];

export const SPARE_PARTS_INVENTORY: SparePart[] = [
  {
    id: 'part-1',
    name: 'OEM Premium Brake Pads',
    brand: 'Honda',
    compatibility: 'Activa 5G/6G, Dio, Grazia',
    price: 340,
    available: true,
    category: 'Braking',
    partNumber: 'BP-HON-A6G-09'
  },
  {
    id: 'part-2',
    name: 'High-Performance Spark Fuel Plug',
    brand: 'Yamaha',
    compatibility: 'YZF R15, FZ-S, MT-15',
    price: 180,
    available: true,
    category: 'Electrical',
    partNumber: 'SP-YAM-R15-4'
  },
  {
    id: 'part-3',
    name: 'CVT Drive Belt (Genuine)',
    brand: 'TVS',
    compatibility: 'Jupiter, Ntorq 125, Wego',
    price: 650,
    available: true,
    category: 'Transmission',
    partNumber: 'CB-TVS-NTQ-88'
  },
  {
    id: 'part-4',
    name: 'Heavy Duty O-Ring Chain & Sprocket Kit',
    brand: 'Suzuki',
    compatibility: 'Gixser 155, Intruder',
    price: 1850,
    available: true,
    category: 'Transmission',
    partNumber: 'CK-SUZ-GX15-11'
  },
  {
    id: 'part-5',
    name: 'Premium Synthesised 10W-30 Engine Oil (1L)',
    brand: 'Hero',
    compatibility: 'Splendor, Passion, Glamour',
    price: 450,
    available: true,
    category: 'Engine',
    partNumber: 'EO-HER-SPL-1L'
  },
  {
    id: 'part-6',
    name: 'Complete Ignition Coil Assembly',
    brand: 'Royal Enfield',
    compatibility: 'Classic 350, Bullet, Meteor',
    price: 1100,
    available: false,
    category: 'Electrical',
    partNumber: 'IC-RE-CL350-02'
  },
  {
    id: 'part-7',
    name: 'Genuine Cartridge Air Filter',
    brand: 'Honda',
    compatibility: 'Unicorn, CB Shine, SP 125',
    price: 260,
    available: true,
    category: 'Filters',
    partNumber: 'AF-HON-SHN-04'
  },
  {
    id: 'part-8',
    name: 'Heavy-Duty Rear Shock Absorber Pair',
    brand: 'TVS',
    compatibility: 'Apache RTR 160/180/200',
    price: 2400,
    available: true,
    category: 'Accessories',
    partNumber: 'SA-TVS-AP-160'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Ammar Khan',
    rating: 5,
    date: '2026-05-15',
    reviewText: 'Been getting my Dominar 400 and Activa serviced here for the last 3 years. These guys have incredible precision. General service engine refinement makes the scoot float like brand new!',
    bikeModel: 'Activa 6G & Dominar 400'
  },
  {
    id: 'rev-2',
    name: 'Megha Hegde',
    rating: 5,
    date: '2026-06-02',
    reviewText: 'My Ntorq had an elusive transmission vibration which two other workshops failed to diagnose. AK Automobiles diagnosed it in 15 minutes as a faulty clutch roller, replaced with OEM parts! Extremely transparent mechanics.',
    bikeModel: 'TVS Ntorq 125'
  },
  {
    id: 'rev-3',
    name: 'David Pinto',
    rating: 4,
    date: '2026-06-10',
    reviewText: 'Genuine parts store has fantastic rates. Picked up chain sprocket and brake pads for my FZ at wholesale prices. Serviced on the spot. Highly recommended for HSR layout residents.',
    bikeModel: 'Yamaha FZ-S v3'
  }
];
