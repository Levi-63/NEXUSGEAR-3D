// Product catalog

export const PRODUCTS = [
  {
    id: 'hp-nx1',
    name: 'SteelSeries Arctis Nova Pro',
    tagline: 'Premium 360° Spatial Audio Headset',
    category: 'headphones',
    price: 349,
    rating: 4.8,
    reviews: 3421,
    image: 'https://images.unsplash.com/photo-1641169707717-5704974b69dd?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Premium gaming headset with 360° spatial audio, retractable noise-canceling mic, and customizable illumination. Dual battery system for seamless play.',
    specs: ['360° Spatial Audio', 'Noise-Canceling Mic', 'Dual Battery', 'Wireless + Wired', 'PS5/Xbox/PC', '40h Battery'],
    colors: [
      { name: 'Black', hex: '#0A0A0C' },
      { name: 'White', hex: '#F5F5F5' },
      { name: 'Blue', hex: '#003DA5' },
    ],
    rgbColors: ['#00E5FF', '#39FF14', '#FF003C', '#FFB800', '#B026FF', '#FFFFFF'],
    addons: [
      { id: 'hp-cushion', name: 'Gel-Infused Ear Cushions', desc: 'Extended comfort upgrade', price: 34 },
      { id: 'hp-stand', name: 'Headset Stand & Dock', desc: 'Magnetic charging dock', price: 79 },
    ],
    featured: true,
  },
  {
    id: 'ms-vx7',
    name: 'Razer DeathAdder V3',
    tagline: '30000 DPI Hyperspeed Wireless Mouse',
    category: 'mouse',
    price: 70,
    rating: 4.9,
    reviews: 5432,
    image: 'https://images.unsplash.com/photo-1629121291243-7b5e885cce9b?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Lightweight ergonomic mouse with Razer Hyperspeed wireless, 30K DPI Focus Pro sensor, and optical switches. Under 63g for competitive gaming.',
    specs: ['30K DPI Sensor', '8000Hz Polling', '63g Weight', '650h Battery', 'Optical Switches', '6 Buttons'],
    colors: [
      { name: 'Black', hex: '#0A0A0C' },
      { name: 'White', hex: '#F5F5F5' },
      { name: 'Green', hex: '#00FF41' },
    ],
    rgbColors: ['#00FF41', '#00E5FF', '#FF003C', '#FFB800', '#B026FF'],
    addons: [
      { id: 'ms-grip', name: 'Grip Tape Sheets', desc: 'Enhanced side grip set', price: 14 },
      { id: 'ms-dock', name: 'Razer Charging Dock', desc: 'Wireless charging pad', price: 29 },
    ],
    featured: true,
  },
  {
    id: 'kb-mx9',
    name: 'Corsair K95 Platinum XT',
    tagline: 'Mechanical RGB Keyboard with Macro Keys',
    category: 'keyboard',
    price: 229,
    rating: 4.7,
    reviews: 2876,
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Premium full-size mechanical keyboard with Cherry MX switches, per-key RGB lighting, macro keys and aluminum frame.',
    specs: ['Cherry MX Switches', 'Per-Key RGB', 'Aluminum Frame', '6 Macro Keys', 'USB Passthrough', 'Wrist Rest'],
    colors: [
      { name: 'Carbon Black', hex: '#0A0A0C' },
      { name: 'Gunmetal', hex: '#3A3A45' },
      { name: 'White', hex: '#E8E4D9' },
    ],
    rgbColors: ['#00E5FF', '#39FF14', '#FF003C', '#FFB800', '#B026FF', '#FFFFFF'],
    addons: [
      { id: 'kb-caps', name: 'Premium Keycap Set', desc: 'Double-shot ABS keycaps', price: 49 },
      { id: 'kb-wrist', name: 'Aluminum Wrist Rest', desc: 'Premium desk comfort', price: 49 },
    ],
    featured: true,
  },
  {
    id: 'cs-tw5',
    name: 'NZXT H510 Elite',
    tagline: 'Tempered Glass Mid-Tower ATX Case',
    category: 'case',
    price: 149,
    rating: 4.6,
    reviews: 4521,
    image: 'https://images.unsplash.com/photo-1643509242569-911eebc68fc7?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Mid-tower ATX case with dual tempered glass panels, integrated cable management, and support for up to 6 fans.',
    specs: ['ATX / mATX / Mini-ITX', 'Tempered Glass', 'Built-in Hub', '6x Fan Support', 'USB-C + USB-A', 'Vertical GPU'],
    colors: [
      { name: 'Matte Black', hex: '#0A0A0C' },
      { name: 'Matte White', hex: '#F5F5F5' },
    ],
    rgbColors: ['#00E5FF', '#39FF14', '#FF003C', '#FFB800', '#B026FF'],
    addons: [
      { id: 'cs-fan', name: 'PWM Fan 120mm', desc: 'Quiet cooling fans', price: 19 },
      { id: 'cs-riser', name: 'GPU Riser Cable Kit', desc: 'PCIe 4.0 compatible', price: 59 },
    ],
    featured: true,
  },
  {
    id: 'hp-lite',
    name: 'HyperX Cloud Stinger 2',
    tagline: 'Comfortable Gaming Headset',
    category: 'headphones',
    price: 99,
    rating: 4.4,
    reviews: 2187,
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Lightweight gaming headset with immersive stereo sound, detachable boom mic and comfortable design. Works on PC, PS5, Xbox and Switch.',
    specs: ['40mm Drivers', '2.4GHz + 3.5mm', '20h Battery', 'Boom Mic', '190g Weight'],
    colors: [
      { name: 'Black', hex: '#0A0A0C' },
      { name: 'White', hex: '#F5F5F5' },
    ],
    rgbColors: ['#FF0000', '#39FF14', '#00E5FF'],
    addons: [
      { id: 'hp-stand2', name: 'Desk Headset Stand', desc: 'Aluminum stand mount', price: 19 },
    ],
    featured: false,
  },
  {
    id: 'ms-mini',
    name: 'Logitech G502 HERO',
    tagline: 'Precision Gaming Mouse with 25K DPI',
    category: 'mouse',
    price: 80,
    rating: 4.5,
    reviews: 4320,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Professional-grade gaming mouse with HERO 25K sensor, customizable RGB lighting and programmable buttons. Industry favorite for esports.',
    specs: ['25K DPI HERO', '16000 Hz Polling', '121g Weight', 'USB Wired', '11 Programmable Buttons', 'Adjustable Weight'],
    colors: [
      { name: 'Black', hex: '#0A0A0C' },
      { name: 'White', hex: '#F5F5F5' },
    ],
    rgbColors: ['#FF0000', '#FF003C', '#39FF14'],
    addons: [
      { id: 'ms-cable', name: 'Replacement Cable', desc: 'Braided mouse cable', price: 12 },
    ],
    featured: false,
  },
  {
    id: 'kb-arc',
    name: 'Ducky One 3 Mini',
    tagline: '60% Mechanical Keyboard Hot-Swap',
    category: 'keyboard',
    price: 129,
    rating: 4.5,
    reviews: 1820,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907198a?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Premium 60% compact mechanical keyboard with hot-swap switches, per-key RGB and premium aluminum case. Designed for competitive gaming.',
    specs: ['60% Layout', 'Hot-Swap PCB', 'Per-Key RGB', 'Aluminum Case', 'Cherry Profile', 'USB-C Cable'],
    colors: [
      { name: 'Black', hex: '#0A0A0C' },
      { name: 'White', hex: '#F5F5F5' },
    ],
    rgbColors: ['#FF0000', '#B026FF', '#FFFFFF'],
    addons: [
      { id: 'kb-cable2', name: 'Premium USB-C Cable', desc: 'Braided cable with connectors', price: 29 },
    ],
    featured: false,
  },
  {
    id: 'cs-mini',
    name: 'Phanteks Eclipse P400A Digital',
    tagline: 'Mid-Tower ATX Case with RGB Fans',
    category: 'case',
    price: 109,
    rating: 4.7,
    reviews: 3256,
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    description: 'Modern mid-tower case with tempered glass front and mesh top, includes 3x RGB fans. Excellent airflow and cable management.',
    specs: ['ATX / mATX / ITX', 'Tempered Glass', 'Digital RGB Fans', '360mm AIO Ready', 'USB 3.1 Type-C', 'Tool-Free Design'],
    colors: [
      { name: 'Black', hex: '#0A0A0C' },
      { name: 'White', hex: '#F5F5F5' },
    ],
    rgbColors: ['#FF0000', '#39FF14', '#00E5FF'],
    addons: [
      { id: 'cs-psu', name: 'Premium RGB Fan Kit', desc: '3x 120mm RGB fans', price: 49 },
    ],
    featured: false,
  },
];

export const CATEGORIES = [
  { key: 'headphones', label: 'Headsets', icon: 'headset' },
  { key: 'mouse', label: 'Mouse', icon: 'mouse' },
  { key: 'keyboard', label: 'Keyboards', icon: 'keyboard' },
  { key: 'case', label: 'PC Cases', icon: 'case' },
];

export function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

export function filterProducts(category) {
  if (!category || category === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}
