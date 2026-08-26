// In-Memory & File-Synchronized Database Engine for Merkato Marketplace
// Implements full relational query capabilities, transactions, and event triggers

export const INITIAL_USERS = [
  {
    id: "user-super-admin-01",
    email: "admin@merkato.et",
    name: "Abebe Kebede",
    phone: "+251 91 123 4567",
    role: "SUPER_ADMIN",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "user-store-owner-01",
    email: "alemayehu@abyssiniacoffee.et",
    name: "Alemayehu Tadesse",
    phone: "+251 92 345 6789",
    role: "STORE_OWNER",
    storeId: "store-abyssinia-coffee",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "user-store-owner-02",
    email: "selam@merkatospice.et",
    name: "Selamawit Haile",
    phone: "+251 93 456 7890",
    role: "STORE_OWNER",
    storeId: "store-merkato-spices",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "user-buyer-01",
    email: "abiabisho34@gmail.com",
    name: "Dawit Yohannes",
    phone: "+251 94 567 8901",
    role: "BUYER",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
  }
];

export const INITIAL_STORES = [
  {
    id: "store-abyssinia-coffee",
    name: "Abyssinia Specialty Coffee & Clay Crafts",
    nameAmharic: "አቢሲኒያ የቡና እና የሸክላ ውጤቶች",
    ownerId: "user-store-owner-01",
    stallNumber: "SB-402",
    districtTera: "Sebategna",
    latitude: 9.0321,
    longitude: 38.7385,
    phone: "+251 92 345 6789",
    isApproved: true,
    rating: 4.95,
    totalSales: 1420,
    bannerUrl: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&auto=format&fit=crop&q=80",
    description: "Direct-from-farm single-origin Yirgacheffe, Sidama, Harar whole beans, organic roasting, and authentic handcrafted Clay Jebena sets."
  },
  {
    id: "store-merkato-spices",
    name: "Merkato Spice Heritage & Berbere Mill",
    nameAmharic: "መርካቶ የቅመም ቅርስ እና የበርበሬ ወፍጮ",
    ownerId: "user-store-owner-02",
    stallNumber: "BB-118",
    districtTera: "Berbere Tera",
    latitude: 9.0305,
    longitude: 38.7402,
    phone: "+251 93 456 7890",
    isApproved: true,
    rating: 4.88,
    totalSales: 980,
    bannerUrl: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&auto=format&fit=crop&q=80",
    description: "Generations-old Sun-dried Berbere blends, Shiro Meda powder, pure Korarima cardamom, aromatic Mitmita, and Mekelesha spice sets."
  },
  {
    id: "store-dubai-tera-electronics",
    name: "Dubai Tera Solar & Digital Hub",
    nameAmharic: "ዱባይ ተራ የሶላር እና ዲጂታል ማዕከል",
    ownerId: "user-store-owner-01",
    stallNumber: "DT-089",
    districtTera: "Dubai Tera",
    latitude: 9.0338,
    longitude: 38.7420,
    phone: "+251 91 889 0012",
    isApproved: true,
    rating: 4.79,
    totalSales: 840,
    bannerUrl: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&auto=format&fit=crop&q=80",
    description: "Wholesale and retail high-efficiency solar panels, hybrid inverters, rechargeable radios, and smart home electronics."
  },
  {
    id: "store-shema-tera-textiles",
    name: "Shema Tera Authentic Habesha Weaving",
    nameAmharic: "ሸማ ተራ ባህላዊ የሀበሻ ልብስ ስራ",
    ownerId: "user-store-owner-02",
    stallNumber: "ST-214",
    districtTera: "Shema Tera",
    latitude: 9.0289,
    longitude: 38.7368,
    phone: "+251 94 112 3344",
    isApproved: true,
    rating: 4.92,
    totalSales: 610,
    bannerUrl: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&auto=format&fit=crop&q=80",
    description: "Handcrafted 100% Ethiopian cotton Habesha Kemis, warm woven Gabi, Netela scarves with intricate Tilf embroidery."
  },
  {
    id: "store-military-tera-leather",
    name: "Highland Tannery & Leatherworks",
    nameAmharic: "ሀይላንድ የቆዳ እና ጫማ ውጤቶች",
    ownerId: "user-store-owner-01",
    stallNumber: "MT-055",
    districtTera: "Military Tera",
    latitude: 9.0275,
    longitude: 38.7390,
    phone: "+251 92 778 9900",
    isApproved: true,
    rating: 4.85,
    totalSales: 430,
    bannerUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80",
    description: "Genuine Ethiopian Highland sheepskin and cowhide boots, weekend duffle bags, wallets, and handcrafted messenger folios."
  },
  {
    id: "store-bomb-tera-tools",
    name: "Bomb Tera Heavy Industrial & Hardware",
    nameAmharic: "ቦምብ ተራ የኢንዱስትሪ እቃዎች እና ሀርድዌር",
    ownerId: "user-store-owner-02",
    stallNumber: "BT-305",
    districtTera: "Bomb Tera",
    latitude: 9.0345,
    longitude: 38.7370,
    phone: "+251 91 334 5566",
    isApproved: true,
    rating: 4.70,
    totalSales: 520,
    bannerUrl: "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=800&auto=format&fit=crop&q=80",
    description: "Heavy-duty electric generators, submersible irrigation water pumps, welding stations, and precision contractor tools."
  }
];

export const INITIAL_WAREHOUSES = [
  {
    id: "wh-sb-01",
    storeId: "store-abyssinia-coffee",
    name: "Sebategna Central Coffee Depot",
    code: "WH-SB1",
    location: "Sebategna Block B, Ground Level Storage",
    capacity: 2500,
    currentLoad: 1820
  },
  {
    id: "wh-sb-02",
    storeId: "store-abyssinia-coffee",
    name: "Sebategna Basement Ceramic Storehouse",
    code: "WH-SB2",
    location: "Sebategna Clayworks Alley, Basement Unit 4",
    capacity: 1000,
    currentLoad: 410
  },
  {
    id: "wh-bb-01",
    storeId: "store-merkato-spices",
    name: "Berbere Tera Spice Mill Warehouse",
    code: "WH-BB1",
    location: "Berbere Tera Main Market Corridor #12",
    capacity: 3000,
    currentLoad: 2450
  },
  {
    id: "wh-dt-01",
    storeId: "store-dubai-tera-electronics",
    name: "Dubai Tera Commercial Storage Unit A",
    code: "WH-DT1",
    location: "Dubai Tera Mall, 3rd Floor Secure Vault",
    capacity: 1500,
    currentLoad: 890
  },
  {
    id: "wh-st-01",
    storeId: "store-shema-tera-textiles",
    name: "Shema Tera Artisan Weaving Loft",
    code: "WH-ST1",
    location: "Shema Tera Textile Center, Upper Mezzanine",
    capacity: 800,
    currentLoad: 320
  },
  {
    id: "wh-mt-01",
    storeId: "store-military-tera-leather",
    name: "Military Tera Leather Vault",
    code: "WH-MT1",
    location: "Military Tera North Wing #08",
    capacity: 1200,
    currentLoad: 490
  },
  {
    id: "wh-bt-01",
    storeId: "store-bomb-tera-tools",
    name: "Bomb Tera Heavy Depot Yard",
    code: "WH-BT1",
    location: "Bomb Tera Machinery Yard Gate 2",
    capacity: 4000,
    currentLoad: 3100
  }
];

export const INITIAL_PRODUCTS = [
  // Products from AliExpress Screenshot
  {
    id: "prod-ali-skull-hat",
    storeId: "store-shema-tera-textiles",
    title: "Sy Skull Hat Embroidered Knitted Hat Trendy Brand Street Pullover Hat",
    titleAmharic: "የጥልፍ ስራ የራስ ቆብ ለወንዶች እና ለሴቶች",
    description: "Trendy street brand pullover skull beanie with premium cotton knit embroidery. Elastic fit, breathable, windproof.",
    category: "Apparel & Accessories",
    basePrice: 535.49,
    salePrice: 410.34,
    savingsText: "Save ETB125.15",
    coinDiscount: "Extra 5% off with coins",
    rating: 5.0,
    reviewCount: 491,
    isFlashDeal: true,
    flashEndHours: 9,
    maxOrderLimit: 5,
    minOrderLimit: 1,
    sku: "ALI-HAT-SKL-001",
    imageUrl: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-st-01", stockQty: 180, lowStockThreshold: 20, allocatedQty: 12 }
    ]
  },
  {
    id: "prod-ali-beard-growth-oil",
    storeId: "store-merkato-spices",
    title: "Powerful Beard Growth Oil for Men Hair Growth Essential Oil Natural Herb Fast Action",
    titleAmharic: "የጢም ማሳደጊያ ተፈጥሯዊ የቅባት ቅልቅል",
    description: "Organic botanical formula with biotin, argan oil, and ginseng extract to stimulate facial hair follicles and thicken beard growth.",
    category: "Beauty & Health",
    basePrice: 599.00,
    salePrice: 535.49,
    savingsText: "Extra 5% off with coins",
    coinDiscount: "Extra 5% off with coins",
    rating: 5.0,
    reviewCount: 176,
    isFlashDeal: false,
    maxOrderLimit: 10,
    minOrderLimit: 1,
    sku: "ALI-BEA-OIL-002",
    imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-bb-01", stockQty: 95, lowStockThreshold: 15, allocatedQty: 4 }
    ]
  },
  {
    id: "prod-ali-mini-flashlight",
    storeId: "store-dubai-tera-electronics",
    title: "230 High Lumens Type-C Mini Flashlight with Lanyard Plug Waterproof Pocket Torch",
    titleAmharic: "አነስተኛ ኃይለኛ የኪስ ቶርች በታይፕ-ሲ ቻርጅ የሚደረግ",
    description: "Ultra-compact EDC key-chain flashlight. 230 Lumens output, USB-C fast charging, IPX6 water resistance, magnetic base.",
    category: "Electronics",
    basePrice: 199.00,
    salePrice: 144.86,
    savingsText: "Top SuperDeal",
    coinDiscount: "Extra 2% off with coins",
    rating: 5.0,
    reviewCount: 500,
    isFlashDeal: true,
    flashEndHours: 6,
    maxOrderLimit: 8,
    minOrderLimit: 1,
    sku: "ALI-ELE-FLS-003",
    imageUrl: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-dt-01", stockQty: 320, lowStockThreshold: 40, allocatedQty: 25 }
    ]
  },
  {
    id: "prod-ali-facial-beard-serum",
    storeId: "store-merkato-spices",
    title: "50ml Facial Hair Growth Beard Growth Essential Oil Man Mustache Grooming Serum",
    titleAmharic: "50 ሚሊ የፂም እና የፊት ፀጉር ማሳደጊያ ሰረም",
    description: "Nourishing 50ml essential grooming serum for thicker mustache and beard growth without irritation. 100% pure herbal extracts.",
    category: "Beauty & Health",
    basePrice: 535.49,
    salePrice: 476.59,
    savingsText: "Save ETB58.90",
    coinDiscount: "Extra 4% off with coins",
    rating: 5.0,
    reviewCount: 268,
    isFlashDeal: false,
    maxOrderLimit: 10,
    minOrderLimit: 1,
    sku: "ALI-BEA-SRM-004",
    imageUrl: "https://images.unsplash.com/photo-1608248597359-05244589d81d?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-bb-01", stockQty: 110, lowStockThreshold: 20, allocatedQty: 8 }
    ]
  },
  {
    id: "prod-ali-men-grooming-set",
    storeId: "store-dubai-tera-electronics",
    title: "Men Grooming Tool Set High Power Trimming Device with Precision Clipper Heads",
    titleAmharic: "የወንዶች የፀጉር እና የፂም መላጫ መሳሪያ ስብስብ",
    description: "Cordless titanium blade hair clipper and detail trimmer with LCD battery indicator, 4 limit combs, cleaning brush, and lubricating oil.",
    category: "Beauty & Health",
    basePrice: 3450.00,
    salePrice: 2970.92,
    savingsText: "Extra 3% off with coins",
    coinDiscount: "Extra 3% off with coins",
    rating: 5.0,
    reviewCount: 8,
    isFlashDeal: false,
    maxOrderLimit: 4,
    minOrderLimit: 1,
    sku: "ALI-GRO-SET-005",
    imageUrl: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-dt-01", stockQty: 45, lowStockThreshold: 10, allocatedQty: 3 }
    ]
  },
  {
    id: "prod-ali-crestar-clogs",
    storeId: "store-military-tera-leather",
    title: "Crestar Fashion Clogs Slippers For Women Classic Suede Casual Platform Mules",
    titleAmharic: "የሴቶች ፋሽን ክሎግስ ጫማ ከስዌድ ቆዳ የተሰራ",
    description: "Classic cork footbed suede leather clogs with adjustable metallic buckle. Ergonomic arch support and anti-slip rubber outsole.",
    category: "Shoes & Bags",
    basePrice: 7363.04,
    salePrice: 3313.37,
    savingsText: "Save ETB4,049.67",
    coinDiscount: "Extra 5% off with coins",
    rating: 5.0,
    reviewCount: 800,
    isFlashDeal: true,
    flashEndHours: 11,
    maxOrderLimit: 3,
    minOrderLimit: 1,
    sku: "ALI-SHO-CLG-006",
    imageUrl: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-mt-01", stockQty: 60, lowStockThreshold: 12, allocatedQty: 5 }
    ]
  },
  {
    id: "prod-ali-shockproof-phone-case",
    storeId: "store-dubai-tera-electronics",
    title: "Shockproof Bumper Matte Kickstand Holder Case for iPhone 15/16 Pro Max Heavy Duty",
    titleAmharic: "ለአይፎን ስልኮች ጠንካራ መከላከያ ከስታንድ ጋር",
    description: "Military-grade drop tested armor case with 360-degree rotating magnetic kickstand ring holder and camera sliding cover.",
    category: "Electronics",
    basePrice: 884.47,
    salePrice: 619.13,
    savingsText: "Save ETB265.34",
    coinDiscount: "Extra 2% off with coins",
    rating: 5.0,
    reviewCount: 4000,
    isFlashDeal: false,
    maxOrderLimit: 10,
    minOrderLimit: 1,
    sku: "ALI-PHO-CSE-007",
    imageUrl: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-dt-01", stockQty: 450, lowStockThreshold: 50, allocatedQty: 30 }
    ]
  },
  {
    id: "prod-ali-ai-smart-glasses",
    storeId: "store-dubai-tera-electronics",
    title: "8K HD AI Motorcycle Smart Glasses AI Translation Hands-Free Camera Sunglasses",
    titleAmharic: "8K ስማርት መነፅር ከድምጽ ተርጓሚ እና ካሜራ ጋር",
    description: "Polarized UV400 smart audio & video sunglasses with built-in dual microphone, open-ear Bluetooth speakers, and real-time voice translation.",
    category: "Electronics",
    basePrice: 2757.83,
    salePrice: 1360.84,
    savingsText: "⚡ New shoppers save ETB1,396.99",
    coinDiscount: "Extra 5% off with coins",
    rating: 5.0,
    reviewCount: 378,
    isFlashDeal: true,
    flashEndHours: 8,
    maxOrderLimit: 2,
    minOrderLimit: 1,
    sku: "ALI-ELE-GLS-008",
    imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-dt-01", stockQty: 28, lowStockThreshold: 8, allocatedQty: 2 }
    ]
  },
  {
    id: "prod-ali-human-hair-wig",
    storeId: "store-shema-tera-textiles",
    title: "13x4 HD Lace Human Hair Wig Brazilian Straight Human Hair Frontal Wigs for Black Women",
    titleAmharic: "የብራዚል የሰው ፀጉር ዊግ 13x4 ሌስ",
    description: "100% Unprocessed virgin Brazilian human hair wig with pre-plucked natural hairline, bleached knots, and 180% dense HD transparent lace.",
    category: "Beauty & Health",
    basePrice: 10790.20,
    salePrice: 3992.37,
    savingsText: "Save ETB6,797.83",
    coinDiscount: "Extra 4% off with coins",
    rating: 5.0,
    reviewCount: 1000,
    isFlashDeal: true,
    flashEndHours: 14,
    maxOrderLimit: 2,
    minOrderLimit: 1,
    sku: "ALI-WIG-BRZ-009",
    imageUrl: "https://images.unsplash.com/photo-1562887189-e5d078343de4?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-st-01", stockQty: 35, lowStockThreshold: 6, allocatedQty: 1 }
    ]
  },
  {
    id: "prod-ali-pearl-acrylic-bag",
    storeId: "store-military-tera-leather",
    title: "Pearl Bead Bag With Feather Fur Designer Brand Clear Acrylic Box Evening Clutch",
    titleAmharic: "የሉል እና የላባ ዲዛይነር የሴቶች የእጅ ቦርሳ",
    description: "Hand-strung faux pearl beaded handbag with genuine marabou feather trim, magnetic acrylic frame, and detachable metallic shoulder chain.",
    category: "Shoes & Bags",
    basePrice: 8500.00,
    salePrice: 7114.57,
    savingsText: "Exclusive Luxury Edition",
    coinDiscount: "Extra 3% off with coins",
    rating: 5.0,
    reviewCount: 196,
    isFlashDeal: false,
    maxOrderLimit: 2,
    minOrderLimit: 1,
    sku: "ALI-BAG-PRL-010",
    imageUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-mt-01", stockQty: 15, lowStockThreshold: 4, allocatedQty: 0 }
    ]
  },
  {
    id: "prod-ali-diamond-watch-women",
    storeId: "store-dubai-tera-electronics",
    title: "New Luxury Shiny Diamond Watch for Women Elegant Bracelet Quartz Wristwatch",
    titleAmharic: "የሴቶች የዳይመንድ እና የወርቅ ቀለም ክላሲክ ሰዓት",
    description: "Starlight crystal bezel with stainless steel mesh strap, scratch-resistant mineral crystal glass, and Japanese quartz movement.",
    category: "Jewelry & Watches",
    basePrice: 894.27,
    salePrice: 643.82,
    savingsText: "⚡ New shoppers save ETB250.45",
    coinDiscount: "Extra 5% off with coins",
    rating: 5.0,
    reviewCount: 339,
    isFlashDeal: false,
    maxOrderLimit: 5,
    minOrderLimit: 1,
    sku: "ALI-WAT-DMD-011",
    imageUrl: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-dt-01", stockQty: 85, lowStockThreshold: 15, allocatedQty: 6 }
    ]
  },
  {
    id: "prod-ali-rfid-smart-wallet",
    storeId: "store-military-tera-leather",
    title: "Rfid Smart Wallet Card Holder Metal Thin Slim Men Women Minimalist Pop-up Card Case",
    titleAmharic: "ቀጭን የብረት የኪስ ዋሌት ከካርድ መከላከያ ጋር",
    description: "Aviation aluminum card protector with quick-eject sliding trigger button. Blocks RFID skimming frequencies to secure bank cards.",
    category: "Shoes & Bags",
    basePrice: 350.00,
    salePrice: 208.57,
    savingsText: "Extra 5% off with coins",
    coinDiscount: "Extra 5% off with coins",
    rating: 5.0,
    reviewCount: 288,
    isFlashDeal: true,
    flashEndHours: 5,
    maxOrderLimit: 10,
    minOrderLimit: 1,
    sku: "ALI-WAL-RFD-012",
    imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-mt-01", stockQty: 210, lowStockThreshold: 30, allocatedQty: 18 }
    ]
  },
  {
    id: "prod-ali-powerbank-diy-shell",
    storeId: "store-dubai-tera-electronics",
    title: "T21 Battery Storage Box 21*18650 with Flashlight Power Bank DIY Fast Charging Shell",
    titleAmharic: "T21 ትልቅ አቅም ያለው የፓወር ባንክ ኬዝ ከቶርች ጋር",
    description: "High capacity 21-cell battery bank enclosure supporting QC3.0 and PD fast charging with dual LED emergency lights and digital display.",
    category: "Electronics",
    basePrice: 4110.45,
    salePrice: 2283.77,
    savingsText: "Save ETB1,826.68",
    coinDiscount: "Extra 3% off with coins",
    rating: 5.0,
    reviewCount: 500,
    isFlashDeal: false,
    maxOrderLimit: 3,
    minOrderLimit: 1,
    sku: "ALI-BAT-T21-013",
    imageUrl: "https://images.unsplash.com/photo-1609592807904-8973b069d12d?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-dt-01", stockQty: 64, lowStockThreshold: 10, allocatedQty: 4 }
    ]
  },
  {
    id: "prod-ali-cross-pendant-set",
    storeId: "store-shema-tera-textiles",
    title: "3pcs Set Men's Fashion Alloy Jewelry Cross Pendant Chain Hip Hop Streetwear",
    titleAmharic: "3 በ 1 የወንዶች የፋሽን መስቀል ሀብል ስብስብ",
    description: "Triple layered stainless steel hip hop chain set with polished cross pendant. Non-tarnish and hypoallergenic.",
    category: "Jewelry & Watches",
    basePrice: 469.31,
    salePrice: 310.47,
    savingsText: "⚡ New shoppers save ETB158.84",
    coinDiscount: "Extra 4% off with coins",
    rating: 5.0,
    reviewCount: 500,
    isFlashDeal: false,
    maxOrderLimit: 10,
    minOrderLimit: 1,
    sku: "ALI-JEW-CRS-014",
    imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-st-01", stockQty: 140, lowStockThreshold: 20, allocatedQty: 10 }
    ]
  },
  {
    id: "prod-ali-facial-hair-remover",
    storeId: "store-dubai-tera-electronics",
    title: "Facial Hair Remover for Women - as Seen on TV Painless Flawless Electric Trimmer",
    titleAmharic: "የሴቶች የፊት ፀጉር ማስወገጃ ኤሌክትሪክ መሳሪያ",
    description: "18K gold-plated hypoallergenic head for painless precision hair removal on lip, chin, and cheeks with built-in LED light.",
    category: "Beauty & Health",
    basePrice: 260.00,
    salePrice: 187.43,
    savingsText: "Extra 6% off with coins",
    coinDiscount: "Extra 6% off with coins",
    rating: 5.0,
    reviewCount: 399,
    isFlashDeal: false,
    maxOrderLimit: 6,
    minOrderLimit: 1,
    sku: "ALI-BEA-RMV-015",
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-dt-01", stockQty: 175, lowStockThreshold: 25, allocatedQty: 15 }
    ]
  },
  {
    id: "prod-ali-anti-spy-glass",
    storeId: "store-dubai-tera-electronics",
    title: "1-5Pcs Anti spy Tempered Glass For iPhone 17Pro Max 16 15 Privacy Screen Protector",
    titleAmharic: "አንቲ ስፓይ የአይፎን ስክሪን ፕሮቴክተር (28 ዲግሪ ግላዊነት)",
    description: "28-degree privacy angle tempered glass protector with 9H hardness, oleophobic coating, and edge-to-edge full coverage.",
    category: "Electronics",
    basePrice: 652.77,
    salePrice: 530.30,
    savingsText: "Save ETB122.47",
    coinDiscount: "Extra 2% off with coins",
    rating: 5.0,
    reviewCount: 10000,
    isFlashDeal: false,
    maxOrderLimit: 20,
    minOrderLimit: 1,
    sku: "ALI-PHO-SPY-016",
    imageUrl: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-dt-01", stockQty: 800, lowStockThreshold: 100, allocatedQty: 45 }
    ]
  },

  // Ethiopian Specialty Heritage Products
  {
    id: "prod-yirgacheffe-grade1",
    storeId: "store-abyssinia-coffee",
    title: "Yirgacheffe Single-Origin Grade 1 Roasted Coffee Beans (1kg)",
    titleAmharic: "ይርጋጨፌ ደረጃ 1 ጥሬ / የተቆላ ቡና (1 ኪ.ግ)",
    description: "Exquisite floral jasmine notes with bright bergamot acidity and sweet honey finish. Harvested from 2,100m high-altitude volcanic soils in Gedeo zone.",
    category: "Coffee & Spices",
    basePrice: 950.00,
    salePrice: 780.00,
    savingsText: "Save ETB170.00",
    coinDiscount: "Extra 5% off with coins",
    rating: 4.95,
    reviewCount: 940,
    isFlashDeal: true,
    flashEndHours: 8,
    maxOrderLimit: 3,
    minOrderLimit: 1,
    sku: "MRK-COF-YRG-001",
    imageUrl: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-sb-01", stockQty: 45, lowStockThreshold: 15, allocatedQty: 4 }
    ]
  },
  {
    id: "prod-jebena-clay-set",
    storeId: "store-abyssinia-coffee",
    title: "Handmade Traditional Clay Jebena & Sini Cup Set (12-Piece)",
    titleAmharic: "ባህላዊ የሸክላ ጀበና እና የሲኒ ስብስብ (12 እቃዎች)",
    description: "Authentic pit-fired black clay Jebena pot with traditional straw Rekebot mat and 6 decorative gold-rimmed Cini ceramic cups.",
    category: "Coffee & Spices",
    basePrice: 1650.00,
    salePrice: 1390.00,
    savingsText: "Save ETB260.00",
    coinDiscount: "Extra 3% off with coins",
    rating: 4.90,
    reviewCount: 312,
    isFlashDeal: true,
    flashEndHours: 12,
    maxOrderLimit: 2,
    minOrderLimit: 1,
    sku: "MRK-CER-JEB-003",
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-sb-02", stockQty: 8, lowStockThreshold: 10, allocatedQty: 1 }
    ]
  },
  {
    id: "prod-berbere-special-blend",
    storeId: "store-merkato-spices",
    title: "Premium Sun-Dried Berbere Spice Blend (2kg Gourmet Tin)",
    titleAmharic: "ልዩ የፀሐይ ደረቅ በርበሬ ቅመም (2 ኪ.ግ)",
    description: "Artisanal blend of organic Mareko red peppers roasted with ginger, garlic, korarima, rue, and cloves. Rich crimson color and deep aroma.",
    category: "Coffee & Spices",
    basePrice: 1200.00,
    salePrice: 990.00,
    savingsText: "Save ETB210.00",
    coinDiscount: "Extra 5% off with coins",
    rating: 4.88,
    reviewCount: 650,
    isFlashDeal: true,
    flashEndHours: 6,
    maxOrderLimit: 4,
    minOrderLimit: 1,
    sku: "MRK-SPC-BER-004",
    imageUrl: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-bb-01", stockQty: 88, lowStockThreshold: 25, allocatedQty: 6 }
    ]
  },
  {
    id: "prod-habesha-kemis-royal",
    storeId: "store-shema-tera-textiles",
    title: "Handwoven Royal Tibeb Habesha Kemis with Netela Scarf",
    titleAmharic: "በእጅ የተሸመነ የጥበብ ሀበሻ ቀሚስ ከነጠላ ጋር",
    description: "Mastercrafted 100% fine Shewa cotton featuring vibrant gold and emerald embroidered Tibeb neckline and sleeve borders. Includes double-layer Netela.",
    category: "Apparel & Accessories",
    basePrice: 8500.00,
    salePrice: 7200.00,
    savingsText: "⚡ New shoppers save ETB1,300.00",
    coinDiscount: "Extra 5% off with coins",
    rating: 4.98,
    reviewCount: 420,
    isFlashDeal: true,
    flashEndHours: 18,
    maxOrderLimit: 2,
    minOrderLimit: 1,
    sku: "MRK-TEX-KEM-006",
    imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-st-01", stockQty: 5, lowStockThreshold: 6, allocatedQty: 0 }
    ]
  },
  {
    id: "prod-highland-leather-boots",
    storeId: "store-military-tera-leather",
    title: "Handcrafted Highland Leather Heritage Safari Boots",
    titleAmharic: "በእጅ የተሰራ የሀበሻ የቆዳ ጫማ",
    description: "Full-grain Ethiopian calf leather with Goodyear welted rubber lug sole. Hand-burnished cognac brown with reinforced double stitching.",
    category: "Shoes & Bags",
    basePrice: 4800.00,
    salePrice: 3990.00,
    savingsText: "Save ETB810.00",
    coinDiscount: "Extra 4% off with coins",
    rating: 4.89,
    reviewCount: 290,
    isFlashDeal: true,
    flashEndHours: 14,
    maxOrderLimit: 2,
    minOrderLimit: 1,
    sku: "MRK-LEA-BOT-010",
    imageUrl: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-mt-01", stockQty: 12, lowStockThreshold: 10, allocatedQty: 2 }
    ]
  },
  {
    id: "prod-solar-inverter-kit",
    storeId: "store-dubai-tera-electronics",
    title: "5kVA Smart Hybrid Solar Inverter + Pure Sine Wave Kit",
    titleAmharic: "5kVA ስማርት ሃይብሪድ የሶላር ኢንቨርተር ኪት",
    description: "Dual MPPT 48V solar charger controller, compatible with lithium & lead-acid banks. LCD monitoring display and surge protection.",
    category: "Electronics",
    basePrice: 42000.00,
    salePrice: 37500.00,
    savingsText: "Save ETB4,500.00",
    coinDiscount: "Extra 2% off with coins",
    rating: 4.82,
    reviewCount: 145,
    isFlashDeal: true,
    flashEndHours: 10,
    maxOrderLimit: 2,
    minOrderLimit: 1,
    sku: "MRK-ELE-INV-008",
    imageUrl: "https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80",
    inventories: [
      { warehouseId: "wh-dt-01", stockQty: 6, lowStockThreshold: 5, allocatedQty: 1 }
    ]
  }
];

export const INITIAL_ORDERS = [
  {
    id: "order-mrk-8491",
    orderNumber: "MRK-2026-8491",
    buyerId: "user-buyer-01",
    buyerName: "Dawit Yohannes",
    buyerPhone: "+251 94 567 8901",
    storeId: "store-abyssinia-coffee",
    storeName: "Abyssinia Specialty Coffee & Clay Crafts",
    status: "SUBMITTED",
    paymentMethod: "TELEBIRR",
    paymentStatus: "PENDING_VERIFICATION",
    paymentProofRef: "TB-8849204851",
    subtotal: 1560,
    vatAmount: 234, // 15% VAT
    deliveryFee: 150,
    deliveryZone: "Bole Medhanialem",
    totalAmount: 1944,
    customerNotes: "Please deliver between 2 PM and 5 PM at Atlas traffic light.",
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    items: [
      {
        productId: "prod-yirgacheffe-grade1",
        title: "Yirgacheffe Single-Origin Grade 1 Green / Roasted Beans (1kg)",
        warehouseId: "wh-sb-01",
        warehouseName: "Sebategna Central Coffee Depot",
        quantity: 2,
        unitPrice: 780,
        subtotal: 1560
      }
    ]
  },
  {
    id: "order-mrk-8488",
    orderNumber: "MRK-2026-8488",
    buyerId: "user-buyer-01",
    buyerName: "Dawit Yohannes",
    buyerPhone: "+251 94 567 8901",
    storeId: "store-merkato-spices",
    storeName: "Merkato Spice Heritage & Berbere Mill",
    status: "VENDOR_VERIFICATION",
    paymentMethod: "CBE_BIRR",
    paymentStatus: "APPROVED",
    paymentProofRef: "CBE-TXN-9912048",
    subtotal: 1980,
    vatAmount: 297,
    deliveryFee: 180,
    deliveryZone: "Kazanchis ECA Area",
    totalAmount: 2457,
    customerNotes: "Double pack in airtight foil for storage.",
    createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    items: [
      {
        productId: "prod-berbere-special-blend",
        title: "Premium Sun-Dried Berbere Spice Blend (2kg Gourmet Tin)",
        warehouseId: "wh-bb-01",
        warehouseName: "Berbere Tera Spice Mill Warehouse",
        quantity: 2,
        unitPrice: 990,
        subtotal: 1980
      }
    ]
  },
  {
    id: "order-mrk-8475",
    orderNumber: "MRK-2026-8475",
    buyerId: "user-buyer-01",
    buyerName: "Dawit Yohannes",
    buyerPhone: "+251 94 567 8901",
    storeId: "store-shema-tera-textiles",
    storeName: "Shema Tera Authentic Habesha Weaving",
    status: "ADMIN_APPROVAL",
    paymentMethod: "CHAPA",
    paymentStatus: "APPROVED",
    paymentProofRef: "CHP-99381-ETH",
    subtotal: 7200,
    vatAmount: 1080,
    deliveryFee: 0,
    deliveryZone: "Merkato Direct Stall Pickup (ST-214)",
    totalAmount: 8280,
    customerNotes: "Buyer picking up directly at stall with OTP.",
    createdAt: new Date(Date.now() - 1000 * 60 * 600).toISOString(),
    items: [
      {
        productId: "prod-habesha-kemis-royal",
        title: "Handwoven Royal Tibeb Habesha Kemis with Netela Scarf",
        warehouseId: "wh-st-01",
        warehouseName: "Shema Tera Artisan Weaving Loft",
        quantity: 1,
        unitPrice: 7200,
        subtotal: 7200
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: "notif-01",
    userId: "user-store-owner-01",
    role: "STORE_OWNER",
    storeId: "store-abyssinia-coffee",
    title: "⚠️ Low Stock Alert: Clay Jebena Sets",
    message: "Stock in 'Sebategna Basement Ceramic Storehouse' is down to 8 units (Threshold: 10). Reorder soon.",
    type: "LOW_STOCK",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString()
  },
  {
    id: "notif-02",
    userId: "user-store-owner-01",
    role: "STORE_OWNER",
    storeId: "store-abyssinia-coffee",
    title: "📦 New Order #MRK-2026-8491 Received",
    message: "Dawit Yohannes placed an order for 2x Yirgacheffe Grade 1 (ETB 1,944 via Telebirr). Awaiting your verification.",
    type: "ORDER_STATUS",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString()
  },
  {
    id: "notif-03",
    userId: "user-buyer-01",
    role: "BUYER",
    title: "🔥 Flash Deal Live: Yirgacheffe Grade 1 Coffee",
    message: "Save 18% on single-origin specialty coffee today only in Sebategna Tera. Limited to 3 units per buyer.",
    type: "FLASH_DEAL",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString()
  },
  {
    id: "notif-04",
    userId: "user-super-admin-01",
    role: "SUPER_ADMIN",
    title: "🏦 Payment Settlement Audit Ready",
    message: "12 Telebirr & CBE Birr orders settled today. Total marketplace transaction volume: ETB 48,250.",
    type: "SYSTEM_ALERT",
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 300).toISOString()
  }
];

export const DELIVERY_ZONES = [
  { id: "zone-stall", name: "Merkato In-Store Stall Pickup", fee: 0, time: "Ready in 30 mins" },
  { id: "zone-piassa", name: "Piassa / Arada / Churchill", fee: 100, time: "1 - 2 Hours" },
  { id: "zone-mexico", name: "Mexico / Lideta / Sarbet", fee: 120, time: "2 - 3 Hours" },
  { id: "zone-kazanchis", name: "Kazanchis / ECA / Bambis", fee: 150, time: "2 - 3 Hours" },
  { id: "zone-bole", name: "Bole (Medhanialem, Atlas, Airport)", fee: 180, time: "2 - 4 Hours" },
  { id: "zone-cmc", name: "CMC / Summit / Ayat / Megenagna", fee: 250, time: "3 - 5 Hours" },
  { id: "zone-kality", name: "Kality / Akaki / Lebu / Jemo", fee: 280, time: "3 - 6 Hours" }
];

// Active State in-memory store with helper mutations
class MerkatoDatabase {
  constructor() {
    this.users = [...INITIAL_USERS];
    this.stores = [...INITIAL_STORES];
    this.warehouses = [...INITIAL_WAREHOUSES];
    this.products = [...INITIAL_PRODUCTS];
    this.orders = [...INITIAL_ORDERS];
    this.notifications = [...INITIAL_NOTIFICATIONS];
    this.cart = []; // userId -> items
  }

  // Users
  getUserById(id) {
    return this.users.find(u => u.id === id);
  }

  getUserByEmail(email) {
    return this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  // Products
  getProducts(filters = {}) {
    let list = [...this.products];
    if (filters.category && filters.category !== "All") {
      list = list.filter(p => p.category === filters.category);
    }
    if (filters.districtTera && filters.districtTera !== "All") {
      const storeIds = this.stores
        .filter(s => s.districtTera.toLowerCase() === filters.districtTera.toLowerCase())
        .map(s => s.id);
      list = list.filter(p => storeIds.includes(p.storeId));
    }
    if (filters.storeId) {
      list = list.filter(p => p.storeId === filters.storeId);
    }
    if (filters.isFlashDeal) {
      list = list.filter(p => p.isFlashDeal);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) ||
        (p.titleAmharic && p.titleAmharic.includes(q)) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    return list.map(p => this.enrichProduct(p));
  }

  getProductById(id) {
    const product = this.products.find(p => p.id === id);
    if (!product) return null;
    return this.enrichProduct(product);
  }

  enrichProduct(product) {
    const store = this.stores.find(s => s.id === product.storeId);
    const totalStock = product.inventories.reduce((sum, inv) => sum + (inv.stockQty - (inv.allocatedQty || 0)), 0);
    const hasLowStock = product.inventories.some(inv => inv.stockQty <= inv.lowStockThreshold);
    return {
      ...product,
      storeName: store ? store.name : "Merkato Vendor",
      storeStall: store ? `${store.districtTera} (Stall #${store.stallNumber})` : "Merkato",
      storeRating: store ? store.rating : 4.8,
      storeDistrict: store ? store.districtTera : "Merkato",
      totalAvailableStock: Math.max(0, totalStock),
      hasLowStock
    };
  }

  // Warehouse & Inventory (Module C)
  updateInventoryStock(productId, warehouseId, newQty, newThreshold) {
    const product = this.products.find(p => p.id === productId);
    if (!product) throw new Error("Product not found");

    let inv = product.inventories.find(i => i.warehouseId === warehouseId);
    if (inv) {
      if (typeof newQty === "number") inv.stockQty = Math.max(0, newQty);
      if (typeof newThreshold === "number") inv.lowStockThreshold = newThreshold;
    } else {
      inv = { warehouseId, stockQty: newQty || 0, lowStockThreshold: newThreshold || 10, allocatedQty: 0 };
      product.inventories.push(inv);
    }

    // Check threshold for automatic alert
    if (inv.stockQty <= inv.lowStockThreshold) {
      const wh = this.warehouses.find(w => w.id === warehouseId);
      this.addNotification({
        role: "STORE_OWNER",
        storeId: product.storeId,
        title: `⚠️ Critical Stock Alert: ${product.title.slice(0, 30)}...`,
        message: `Inventory in ${wh ? wh.name : "warehouse"} dropped to ${inv.stockQty} (Alert threshold: ${inv.lowStockThreshold}).`,
        type: "LOW_STOCK"
      });
    }

    return this.enrichProduct(product);
  }

  // Order Lifecycle (Module H)
  createOrder(orderData) {
    const orderNumber = `MRK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: `order-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: "SUBMITTED",
      paymentStatus: orderData.paymentMethod === "CASH_ON_DELIVERY" ? "PENDING_VERIFICATION" : "PENDING_VERIFICATION",
      ...orderData
    };

    // Deduct / allocate stock across item warehouses
    for (const item of newOrder.items) {
      const product = this.products.find(p => p.id === item.productId);
      if (product) {
        const inv = product.inventories.find(i => i.warehouseId === item.warehouseId) || product.inventories[0];
        if (inv) {
          inv.stockQty = Math.max(0, inv.stockQty - item.quantity);
          inv.allocatedQty = (inv.allocatedQty || 0) + item.quantity;
          
          if (inv.stockQty <= inv.lowStockThreshold) {
            this.addNotification({
              role: "STORE_OWNER",
              storeId: product.storeId,
              title: `⚠️ Low Stock Warning after Order ${orderNumber}`,
              message: `Item '${product.title.slice(0, 25)}' stock reduced to ${inv.stockQty}.`,
              type: "LOW_STOCK"
            });
          }
        }
      }
    }

    this.orders.unshift(newOrder);

    // Notify Vendor
    this.addNotification({
      role: "STORE_OWNER",
      storeId: newOrder.storeId,
      title: `🛍️ New Order ${orderNumber} (${newOrder.paymentMethod})`,
      message: `Total ETB ${newOrder.totalAmount.toLocaleString()} from ${newOrder.buyerName}. Requires vendor verification.`,
      type: "ORDER_STATUS"
    });

    // Notify Buyer
    this.addNotification({
      userId: newOrder.buyerId,
      role: "BUYER",
      title: `✅ Order Placed: ${orderNumber}`,
      message: `Your Merkato order has been received and sent to ${newOrder.storeName} for packing.`,
      type: "ORDER_STATUS"
    });

    return newOrder;
  }

  updateOrderStatus(orderId, nextStatus, updatedByRole = "STORE_OWNER") {
    const order = this.orders.find(o => o.id === orderId || o.orderNumber === orderId);
    if (!order) throw new Error("Order not found");

    order.status = nextStatus;
    order.updatedAt = new Date().toISOString();

    if (nextStatus === "VENDOR_VERIFICATION" || nextStatus === "ADMIN_APPROVAL") {
      order.paymentStatus = "APPROVED";
    } else if (nextStatus === "REJECTED") {
      order.paymentStatus = "REJECTED";
      // Restock allocated inventory
      for (const item of order.items) {
        const prod = this.products.find(p => p.id === item.productId);
        if (prod) {
          const inv = prod.inventories.find(i => i.warehouseId === item.warehouseId) || prod.inventories[0];
          if (inv) {
            inv.stockQty += item.quantity;
            inv.allocatedQty = Math.max(0, (inv.allocatedQty || 0) - item.quantity);
          }
        }
      }
    } else if (nextStatus === "DELIVERED") {
      order.paymentStatus = "APPROVED";
      // Clear allocated
      for (const item of order.items) {
        const prod = this.products.find(p => p.id === item.productId);
        if (prod) {
          const inv = prod.inventories.find(i => i.warehouseId === item.warehouseId) || prod.inventories[0];
          if (inv) {
            inv.allocatedQty = Math.max(0, (inv.allocatedQty || 0) - item.quantity);
          }
        }
      }
    }

    // Trigger user notification
    this.addNotification({
      userId: order.buyerId,
      role: "BUYER",
      title: `📦 Order ${order.orderNumber} Updated: ${nextStatus.replace(/_/g, " ")}`,
      message: `Your order status is now '${nextStatus}'. Updated by ${updatedByRole}.`,
      type: "ORDER_STATUS"
    });

    return order;
  }

  // Notifications (Module B)
  addNotification(notif) {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      isRead: false,
      createdAt: new Date().toISOString(),
      ...notif
    };
    this.notifications.unshift(newNotif);
    return newNotif;
  }

  getNotifications(filter = {}) {
    let list = [...this.notifications];
    if (filter.role) {
      list = list.filter(n => !n.role || n.role === filter.role || filter.role === "SUPER_ADMIN");
    }
    if (filter.storeId) {
      list = list.filter(n => !n.storeId || n.storeId === filter.storeId);
    }
    if (filter.userId) {
      list = list.filter(n => !n.userId || n.userId === filter.userId);
    }
    return list;
  }

  markNotificationRead(id) {
    const n = this.notifications.find(item => item.id === id);
    if (n) n.isRead = true;
    return n;
  }

  markAllNotificationsRead(role, userId) {
    this.notifications.forEach(n => {
      if (!role || n.role === role || n.userId === userId) {
        n.isRead = true;
      }
    });
    return true;
  }
}

export const db = new MerkatoDatabase();
