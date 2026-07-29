// Product Catalog Data with 3D parameters and detailed hardware specs

export const PRODUCTS = [
  {
    id: 'hp-nx1',
    name: 'SteelSeries Arctis Nova Pro',
    tagline: '360° Spatial Audio Gaming Headset',
    category: 'headphones',
    price: 349,
    rating: 4.9,
    reviews: 3421,
    image: 'https://images.unsplash.com/photo-1641169707717-5704974b69dd?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Ultra-premium wireless gaming headset with Hi-Res spatial audio, retractable noise-cancelling microphone, and customizable RGB ear cup illumination.',
    specs: [
      { label: 'Audio Driver', value: '40mm Neodymium' },
      { label: 'Frequency Response', value: '10Hz – 40,000Hz' },
      { label: 'Battery Life', value: '40 Hours (Dual Battery System)' },
      { label: 'Connectivity', value: '2.4GHz Quantum 2.0 + Bluetooth 5.0' },
      { label: 'Microphone', value: 'ClearCast Gen 2 Retractable' },
      { label: 'Weight', value: '338 grams' }
    ],
    colors: [
      { name: 'Matte Black', hex: '#0a0a0c' },
      { name: 'Pure White', hex: '#f5f5f5' },
      { name: 'Cyber Blue', hex: '#003da5' }
    ],
    rgbColors: ['#00E5FF', '#39FF14', '#FF003C', '#FFB800', '#B026FF', '#FFFFFF'],
    addons: [
      { id: 'hp-cushion', name: 'Gel-Infused Cooling Ear Pads', desc: 'Breathable memory foam with cooling layer', price: 34 },
      { id: 'hp-stand', name: 'Magnetic RGB Headset Stand & Dock', desc: 'Dual USB hub and magnetic charging mount', price: 79 }
    ],
    featured: true,
    defaultEngraving: 'NEXUS-01'
  },
  {
    id: 'ms-vx7',
    name: 'Razer DeathAdder V3 Pro',
    tagline: '30,000 DPI Ultra-Lightweight Wireless Mouse',
    category: 'mouse',
    price: 149,
    rating: 4.9,
    reviews: 5432,
    image: 'https://images.unsplash.com/photo-1629121291243-7b5e885cce9b?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Industry-leading esports gaming mouse featuring Focus Pro 30K Optical Sensor, 8000Hz hyper-polling rate, and under 63g ergonomic chassis.',
    specs: [
      { label: 'Optical Sensor', value: 'Focus Pro 30K DPI' },
      { label: 'Max Acceleration', value: '70G / 750 IPS' },
      { label: 'Polling Rate', value: 'Up to 8000Hz' },
      { label: 'Switches', value: 'Optical Mouse Switches Gen-3' },
      { label: 'Battery Life', value: '90 Hours' },
      { label: 'Weight', value: '63 grams' }
    ],
    colors: [
      { name: 'Cyber Dark', hex: '#0a0a0c' },
      { name: 'Ghost White', hex: '#f5f5f5' },
      { name: 'Razer Neon', hex: '#00ff41' }
    ],
    rgbColors: ['#00FF41', '#00E5FF', '#FF003C', '#FFB800', '#B026FF'],
    addons: [
      { id: 'ms-grip', name: 'Polyurethane Grip Tape Sheets', desc: 'Pre-cut anti-slip textured grip tape', price: 14 },
      { id: 'ms-dock', name: 'Chroma Wireless Charging Puck & Dock', desc: 'Quick magnetic induction charger', price: 29 }
    ],
    featured: true,
    defaultEngraving: 'AIMBOT-GOD'
  },
  {
    id: 'kb-mx9',
    name: 'Corsair K95 RGB Platinum XT',
    tagline: 'Per-Key RGB Mechanical Gaming Keyboard',
    category: 'keyboard',
    price: 229,
    rating: 4.8,
    reviews: 2876,
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Anodized aircraft-grade aluminum frame, Cherry MX Speed mechanical switches, 19-zone LightEdge RGB strip, and dedicated macro keys for Elgato Stream Deck.',
    specs: [
      { label: 'Key Switches', value: 'Cherry MX Speed RGB Silver' },
      { label: 'Frame Material', value: 'Anodized Aluminum' },
      { label: 'Macro Keys', value: '6 Dedicated Macro / Stream Deck Keys' },
      { label: 'Passthrough', value: 'USB 2.0 Type-A' },
      { label: 'Keycaps', value: 'Double-Shot PBT 1.5mm' },
      { label: 'Polling Rate', value: '4000Hz Hyper-Processing' }
    ],
    colors: [
      { name: 'Carbon Black', hex: '#0a0a0c' },
      { name: 'Gunmetal Steel', hex: '#3a3a45' },
      { name: 'Arctic White', hex: '#e8e4d9' }
    ],
    rgbColors: ['#00E5FF', '#39FF14', '#FF003C', '#FFB800', '#B026FF', '#FFFFFF'],
    addons: [
      { id: 'kb-caps', name: 'Artisan Metallic Keycap Set', desc: 'Custom QWER metallic accent caps', price: 49 },
      { id: 'kb-wrist', name: 'Ergonomic Magnetic Leatherette Rest', desc: 'Memory foam wrist cushion', price: 39 }
    ],
    featured: true,
    defaultEngraving: 'OVERCLOCK'
  },
  {
    id: 'cs-tw5',
    name: 'NZXT H510 Elite Cyber Chassis',
    tagline: 'Tempered Glass ATX Gaming Case',
    category: 'case',
    price: 169,
    rating: 4.7,
    reviews: 4521,
    image: 'https://images.unsplash.com/photo-1643509242569-911eebc68fc7?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Mid-tower ATX case featuring dual flush-fit tempered glass panels, integrated Smart Device V2 with RGB lighting controller, and vertical GPU mounting.',
    specs: [
      { label: 'Motherboard Support', value: 'ATX, Micro-ATX, Mini-ITX' },
      { label: 'Panels', value: 'Dual Flush Tempered Glass' },
      { label: 'Included Fans', value: '2x Aer RGB 2 140mm + 1x 120mm' },
      { label: 'Front I/O Ports', value: 'USB 3.1 Gen2 Type-C, USB 3.1 Type-A, Audio' },
      { label: 'GPU Clearance', value: 'Up to 381mm (Vertical Mount Ready)' },
      { label: 'Dust Filters', value: 'Magnetic Removable Filters' }
    ],
    colors: [
      { name: 'Matte Stealth Black', hex: '#0a0a0c' },
      { name: 'Matte Frost White', hex: '#f5f5f5' }
    ],
    rgbColors: ['#00E5FF', '#39FF14', '#FF003C', '#FFB800', '#B026FF'],
    addons: [
      { id: 'cs-fan', name: 'Aer RGB 2 120mm PWM Fan Kit', desc: 'High static pressure fluid dynamic bearing fan', price: 29 },
      { id: 'cs-riser', name: 'PCIe 4.0 Vertical GPU Riser Cable', desc: 'Gold-plated shielded high speed flex cable', price: 59 }
    ],
    featured: true,
    defaultEngraving: 'RIG-BEAST'
  }
];

export const CATEGORIES = [
  { key: 'headphones', label: 'Audio Headsets', icon: 'Headphones' },
  { key: 'mouse', label: 'Esports Mouse', icon: 'Mouse' },
  { key: 'keyboard', label: 'Keyboards', icon: 'Keyboard' },
  { key: 'case', label: 'PC Cases', icon: 'Box' }
];

export function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

export function filterProducts(category) {
  if (!category || category === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}
