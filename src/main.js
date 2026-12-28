// ==========================================================================
// VINDSOL HEAT PUMPS - TECHNICAL DATA ARCHIVE, RBAC & QUOTATION ENGINE
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // ------------------------------------------------------------------------
  // 1. DATA MODELS & LOCALSTORAGE PERSISTENCE ARCHITECTURE
  // ------------------------------------------------------------------------
  const defaultProducts = [
    // 1. AIR SOURCE HEAT PUMPS
    {
      id: "doc-1",
      title: "Domestic Hot Water Heat Pumps (DHW)",
      filename: "Heat pump quotation 11kw 750 lts domestic 2025.pdf",
      mainCategory: "air_source",
      subCategory: "dhw",
      category: "air_source",
      kicker: "AIR SOURCE • DOMESTIC RANGE",
      rating: "4.9",
      reviews: "142 Factory Reviews",
      priceRange: "₹ 45,000 - ₹ 85,000 <span class=\"price-unit\">/ Unit</span>",
      image: "/assets/products/vindsol_domestic_monoblock.jpg",
      images: [
        "/assets/products/vindsol_domestic_monoblock.jpg",
        "/assets/extracted_heat_pump_quotation_11_kw_750_lts_domestic_2025_img1.jpg",
        "/assets/extracted_heat_pump_quotation_11_kw_750_lts_domestic_2025_img2.jpg"
      ],
      tag: "Domestic Hot Water (DHW)",
      badgeClass: "badge-accent",
      stock: 18,
      unitPrice: 55000,
      specs: ["11 kW Heating Capacity", "750 LPD Output", "COP: 4.2 - 5.83x", "R290 Eco Refrigerant"],
      checkSpecs: [
        "Integrated Storage Tank: 150L to 1000L",
        "Saginomiya Electronic Expansion Valve",
        "Ultra-Quiet Operation (<48 dBA)",
        "COP Rating up to 5.83x"
      ],
      description: "Vindsol residential / Domestic heat pump is the most efficient system for hot water generation in an environmentally friendly way up to 55°C without using auxiliary heating from electrical elements. Developed for easy retrofit installation for existing geysers or new villa installations. Available in compact Mono-block design with built-in Copper Tube-in-Tube heat exchanger and circulating pump."
    },
    {
      id: "doc-3",
      title: "Commercial Industrial Heat Pumps",
      filename: "VINDSOL EVI HEAT PUMP.pdf",
      mainCategory: "air_source",
      subCategory: "commercial_industrial",
      category: "air_source",
      kicker: "AIR SOURCE • COMMERCIAL RANGE",
      rating: "4.9",
      reviews: "98 Factory Reviews",
      priceRange: "₹ 1,20,000 - ₹ 3,50,000 <span class=\"price-unit\">/ System</span>",
      image: "/assets/products/vindsol_commercial_vtype.jpg",
      images: [
        "/assets/products/vindsol_commercial_vtype.jpg",
        "/assets/products/vindsol_sapphire_commercial.png"
      ],
      tag: "Commercial EVI Sub-Zero",
      badgeClass: "badge-primary",
      stock: 12,
      unitPrice: 180000,
      specs: ["35 kW - 150 kW", "EVI Sub-Zero -25°C", "Max Temp: 65°C", "Copeland Scroll Compressor"],
      checkSpecs: [
        "Thermal Capacity: 35kW to 150kW",
        "Copeland Scroll Multi-Compressor V-Type",
        "Up to 75% Electricity Bill Savings",
        "Ideal for Hotels, Hospitals & Hostels"
      ],
      description: "Large commercial air source heat pumps for non-domestic premises including schools, sports centers, hotels, hospitals, factories, and residential apartment blocks. Assures 24-hour comfortable hot water with multi-compressor V-type structure and sub-zero EVI heating down to -25°C."
    },
    {
      id: "doc-4",
      title: "High Temp Industrial Skid (VHTP-80C)",
      filename: "Vindsol High Temp datasheet.pdf",
      mainCategory: "air_source",
      subCategory: "commercial_industrial",
      category: "air_source",
      kicker: "AIR SOURCE • INDUSTRIAL RANGE",
      rating: "5.0",
      reviews: "42 Factory Reviews",
      priceRange: "₹ 3,50,000 - ₹ 7,50,000 <span class=\"price-unit\">/ Skid</span>",
      image: "/assets/products/vindsol_industrial_hightemp.jpg",
      images: [
        "/assets/products/vindsol_industrial_hightemp.jpg"
      ],
      tag: "Industrial 80°C High Temp",
      badgeClass: "badge-gold",
      stock: 4,
      unitPrice: 350000,
      specs: ["Max Temp: 80°C", "50 kW - 500 kW", "PLC Skid", "Boiler Replacement"],
      checkSpecs: [
        "Ultra High Hot Water Temp up to 80°C",
        "Replaces Diesel & Electric Boilers",
        "Heavy Duty Industrial PLC Skid",
        "Rapid ROI Payback within 18 Months"
      ],
      description: "High-temperature industrial heat pump skid for replacing expensive diesel and electric boilers in textile, food processing, paper, and chemical industries. Achieves rapid ROI payback within 18 months."
    },
    {
      id: "doc-6",
      title: "Swimming Pool Heat Pumps",
      filename: "VINDSOL Swimming Pool Heat Pump Spec sheet.xlsx",
      mainCategory: "air_source",
      subCategory: "pool",
      category: "air_source",
      kicker: "AIR SOURCE • SWIMMING POOLS",
      rating: "5.0",
      reviews: "88 Factory Reviews",
      priceRange: "₹ 85,000 - ₹ 2,10,000 <span class=\"price-unit\">/ System</span>",
      image: "/assets/products/vindsol_commercial_pool_35kw.jpg",
      images: [
        "/assets/products/vindsol_commercial_pool_35kw.jpg",
        "/assets/products/vindsol_spa_pool.png"
      ],
      tag: "Swimming Pool Heat Pump",
      badgeClass: "badge-accent",
      stock: 9,
      unitPrice: 165000,
      specs: ["100% Pure Titanium PVC Shell", "28°C Heated Pool Water", "Anti-Corrosion", "COP 4.25 - 6.0x"],
      checkSpecs: [
        "100% Pure Titanium PVC Shell Heat Exchanger",
        "Maintains 28°C Heated Pool Water All Year",
        "Chlorine & Salt Water Anti-Corrosion",
        "COP 4.25 - 6.0x High Energy Efficiency"
      ],
      description: "Vindsol swimming pool water heater is specially designed and engineered for water temperature control of swimming pools and spas in hot summer and cold winter. Works as chiller in summer and heat pump in winter, cutting pool heating costs by up to 80%."
    },
    {
      id: "doc-5",
      title: "Spa and Pool Heat Pumps",
      filename: "VINDSOL Swimming Pool Heat Pump Spec sheet.xlsx",
      mainCategory: "air_source",
      subCategory: "spa_pool",
      category: "air_source",
      kicker: "AIR SOURCE • SPA & POOL",
      rating: "4.8",
      reviews: "64 Factory Reviews",
      priceRange: "₹ 75,000 - ₹ 1,60,000 <span class=\"price-unit\">/ Unit</span>",
      image: "/assets/products/vindsol_spa_pool.png",
      images: [
        "/assets/products/vindsol_spa_pool.png"
      ],
      tag: "Spa & Pool Heat Pump",
      badgeClass: "badge-accent",
      stock: 15,
      unitPrice: 120000,
      specs: ["Model: VCSP-15 to VCSP-300", "Anti-Corrosion Titanium", "70% Energy Cut", "Wi-Fi Smart Control"],
      checkSpecs: [
        "Compact Footprint for Jacuzzi & Spa Pools",
        "100% Pure Titanium Exchanger Tube",
        "Digital Touch Panel with Wi-Fi Control",
        "Cuts Spa Heating Costs by over 70%"
      ],
      description: "Ideal choice for heating small pools, Jacuzzis, and residential spa pools. Maintains year-round 32°C-38°C spa water comfort with digital touch thermostat and ultra-quiet fan."
    },

    // 2. THERMODYNAMICS HEAT PUMP
    {
      id: "doc-8",
      title: "All-in-one Thermodynamics Solar Heat Pump",
      filename: "Vindsol Thermodynamics 8 single Pages Catalogue.pdf",
      mainCategory: "thermodynamics",
      subCategory: "all_in_one_thermo",
      category: "thermodynamics",
      kicker: "THERMODYNAMICS • ALL-IN-ONE SOLAR",
      rating: "5.0",
      reviews: "116 Factory Reviews",
      priceRange: "₹ 95,000 - ₹ 1,45,000 <span class=\"price-unit\">/ System</span>",
      image: "/assets/products/vindsol_all_in_one_thermodynamic.png",
      images: [
        "/assets/products/vindsol_all_in_one_thermodynamic.png"
      ],
      tag: "MiNi2 All-in-one Solar",
      badgeClass: "badge-gold",
      stock: 30,
      unitPrice: 95000,
      specs: ["200L / 300L Integrated Tank", "1x Black Aluminum Solar Panel", "COP: 4.5 (24/7 Day & Night)", "Smart LCD Touch Controller"],
      checkSpecs: [
        "Integrated Floor Standing Hot Water Cylinder",
        "Anodized Aluminum Thermodynamic Collector Panel",
        "Generates Hot Water 24/7 (Sun, Rain & Night)",
        "Zero Defrost Cycles & Maintenance Free"
      ],
      description: "Combines the advantages of heat pumps and solar collectors. Through eco-refrigerant circulating in an outdoor thermodynamic solar panel, it extracts thermal energy from sun, rain, wind, and ambient air 24 hours a day, day or night."
    },
    {
      id: "doc-9",
      title: "Commercial Thermodynamic Solar Heat Pumps",
      filename: "Vindsol Thermodynamics 8 single Pages Catalogue.pdf",
      mainCategory: "thermodynamics",
      subCategory: "commercial_thermo",
      category: "thermodynamics",
      kicker: "THERMODYNAMICS • COMMERCIAL SOLAR",
      rating: "4.9",
      reviews: "54 Factory Reviews",
      priceRange: "₹ 2,45,000 - ₹ 5,80,000 <span class=\"price-unit\">/ System</span>",
      image: "/assets/products/vindsol_commercial_thermodynamic.png",
      images: [
        "/assets/products/vindsol_commercial_thermodynamic.png"
      ],
      tag: "Multi-Panel Commercial Solar",
      badgeClass: "badge-gold",
      stock: 14,
      unitPrice: 245000,
      specs: ["1,000L - 10,000L Output", "Multi-Panel Collector Array", "Dual Scroll Compressor Skid", "Smart PLC Microprocessor"],
      checkSpecs: [
        "Multi-Panel Outdoor Solar Collector Array",
        "High Capacity Commercial Heating Skid",
        "Ideal for Hotels, Hospitals & Institutions",
        "Unbeatable ROI Payback & 24x7 Hot Water"
      ],
      description: "Commercial Thermodynamic Solar Heat Pump systems capable of heating large hot water volumes for hotel resorts, shopping centers, industries, and hospitals. High reliability with zero glass vacuum tubes to break."
    },

    // 3. QUARTZ BLUE GLASS LINED STORAGE TANK
    {
      id: "doc-10",
      title: "Quartz Blue Glass Lined Storage Tank",
      filename: "Vindsol Quartz Blue Storage Tank Datasheet.pdf",
      mainCategory: "glass_lined_tank",
      subCategory: "residential_tank",
      category: "glass_lined_tank",
      kicker: "QUARTZ BLUE • STORAGE TANKS",
      rating: "4.9",
      reviews: "78 Factory Reviews",
      priceRange: "₹ 48,000 - ₹ 95,000 <span class=\"price-unit\">/ Unit</span>",
      image: "/assets/products/vindsol_quartz_blue_tank.png",
      images: [
        "/assets/products/vindsol_quartz_blue_tank.png",
        "/assets/products/vindsol_quartz_blue_tank_2.jpg",
        "/assets/products/vindsol_quartz_blue_tank_schematic.png",
        "/assets/products/vindsol_quartz_blue_tank_breakdown.jpg"
      ],
      tag: "Quartz Blue Enamel Buffer Tank",
      badgeClass: "badge-primary",
      stock: 16,
      unitPrice: 48000,
      specs: ["500L Capacity", "8 Bar Pressurized", "Quartz Blue Enamel", "50mm High Density PUF"],
      checkSpecs: [
        "High-Grade Quartz Blue Enamel Glass Lining",
        "8 Bar Heavy Pressurized Rating",
        "50mm CFC-Free High Density PUF Insulation",
        "Magnesium Anode Rod Corrosion Protection"
      ],
      description: "Premium Quartz Blue glass-lined enamel buffer storage tank specially built for pressurized heat pumps and thermodynamic solar heating systems. Features superior corrosion resistance and minimum thermal loss."
    },
    {
      id: "doc-11",
      title: "Commercial Quartz Blue Heavy Vessel",
      filename: "Vindsol Quartz Blue Commercial Vessels.pdf",
      mainCategory: "glass_lined_tank",
      subCategory: "commercial_tank",
      category: "glass_lined_tank",
      kicker: "QUARTZ BLUE • COMMERCIAL VESSELS",
      rating: "5.0",
      reviews: "36 Factory Reviews",
      priceRange: "₹ 1,45,000 - ₹ 3,80,000 <span class=\"price-unit\">/ Vessel</span>",
      image: "/assets/products/vindsol_quartz_blue_tank.png",
      images: [
        "/assets/products/vindsol_quartz_blue_tank.png",
        "/assets/products/vindsol_quartz_blue_tank_2.jpg",
        "/assets/products/vindsol_quartz_blue_tank_schematic.png",
        "/assets/products/vindsol_quartz_blue_tank_breakdown.jpg"
      ],
      tag: "Quartz Blue Heavy Vessel",
      badgeClass: "badge-gold",
      stock: 6,
      unitPrice: 145000,
      specs: ["2000L - 5000L", "Dual Anode Protection", "10 Bar Rated", "Heavy Flange Outlets"],
      checkSpecs: [
        "Heavy Duty Commercial Storage 2000L to 5000L",
        "10 Bar High Pressure Steel Structure",
        "Dual Heavy Magnesium Anode Protection",
        "High Efficiency Thermal Buffer for Commercial Loops"
      ],
      description: "Industrial-grade Quartz Blue glass-lined hot water storage vessel engineered for high volume daily thermal buffer requirements in commercial hotels, hospitals, and hostels."
    },

    // 4. SAFETY ACCESSORIES FOR HOT WATER TANK
    {
      id: "doc-12",
      title: "Temperature & Pressure (T&P) Relief Valve",
      filename: "Vindsol Safety Accessories Spec Sheet.pdf",
      mainCategory: "safety_accessories",
      subCategory: "tp_relief",
      category: "safety_accessories",
      kicker: "SAFETY ACCESSORIES • RELIEF VALVES",
      rating: "5.0",
      reviews: "150 Factory Reviews",
      priceRange: "₹ 4,500 <span class=\"price-unit\">/ Unit</span>",
      image: "/assets/products/vindsol_tp_relief_valve.jpg",
      images: [
        "/assets/products/vindsol_tp_relief_valve.jpg",
        "/assets/products/vindsol_tp_relief_valve_2.jpg",
        "/assets/products/vindsol_tp_relief_valve_work.jpg",
        "/assets/products/vindsol_tp_relief_valve_installation.jpg"
      ],
      tag: "T&P Relief Valve",
      badgeClass: "badge-accent",
      stock: 45,
      unitPrice: 4500,
      specs: ["3/4\" & 1\" Heavy Duty Brass", "Rating: 7 Bar / 99°C", "Thermostatic Element", "CE & AHRI Rated"],
      checkSpecs: [
        "Heavy Duty Forged Brass Body Construction",
        "Dual Action: Temperature 99°C & Pressure 7 Bar",
        "Thermostatic Element for Fast Discharge",
        "Certified to Global CE & AHRI Standards"
      ],
      description: "Vindsol Temperature & Pressure (T&P) Relief Valve engineered for pressurized hot water storage tanks, providing dual thermal and pressure protection by discharging water if temperatures reach 99°C or pressure exceeds 7 Bar."
    },
    {
      id: "doc-13",
      title: "Vacuum Relief Valve",
      filename: "Vindsol Safety Accessories Spec Sheet.pdf",
      mainCategory: "safety_accessories",
      subCategory: "vacuum_relief",
      category: "safety_accessories",
      kicker: "SAFETY ACCESSORIES • VACUUM VALVES",
      rating: "4.9",
      reviews: "112 Factory Reviews",
      priceRange: "₹ 3,800 <span class=\"price-unit\">/ Unit</span>",
      image: "/assets/products/vindsol_vacuum_relief_valve.jpg",
      images: [
        "/assets/products/vindsol_vacuum_relief_valve.jpg",
        "/assets/products/vindsol_vacuum_relief_valve_2.jpg",
        "/assets/products/vindsol_vacuum_relief_valve_3.jpg"
      ],
      tag: "Vacuum Relief Valve",
      badgeClass: "badge-accent",
      stock: 28,
      unitPrice: 3800,
      specs: ["1/2\" & 3/4\" Brass Construction", "Vacuum Pressure Release", "Prevents Structural Implosion", "Max Temp: 110°C"],
      checkSpecs: [
        "Automatic Air Intake on Vacuum Formation",
        "Prevents Storage Tank Implosion & Collapse",
        "High Temperature Resistance up to 110°C",
        "Essential Safety Device for Closed Loop Systems"
      ],
      description: "Vindsol Vacuum Relief Valve designed to automatically admit air into the hot water storage tank whenever a vacuum condition occurs, preventing structural tank implosion during rapid water drainage or cold supply drops."
    }
  ];

  const defaultQuotes = [
    {
      ref: "REF: VIND-2026-894",
      date: "August 05, 2026",
      clientName: "Rajesh Kumar",
      phone: "+91 98765 43210",
      city: "Bangalore",
      modelName: "Domestic Hot Water Heat Pumps (DHW)",
      qty: 1,
      total: 68145,
      status: "Survey Scheduled"
    },
    {
      ref: "REF: VIND-2026-412",
      date: "August 04, 2026",
      clientName: "Taj Resorts & Hotels",
      phone: "+91 98111 22334",
      city: "Goa",
      modelName: "Commercial Industrial Heat Pumps",
      qty: 2,
      total: 430700,
      status: "Pending"
    }
  ];

  const defaultTickets = [
    {
      id: "VIND-SUP-402",
      customer: "Rajesh Kumar (rajesh.kumar@example.com)",
      summary: "Annual preventive maintenance inspection request for EcoDomestic unit.",
      date: "2026-08-05",
      status: "In Progress"
    },
    {
      id: "VIND-SUP-398",
      customer: "Manipal Hospital Facilities",
      summary: "EVI Controller firmware upgrade consultation.",
      date: "2026-08-03",
      status: "Open"
    }
  ];

  const defaultRegisteredUsers = [
    {
      username: 'customer',
      password: 'user123',
      name: 'Rajesh Kumar',
      city: 'Bangalore',
      phone: '+91 98765 43210'
    }
  ];

  function loadProducts() {
    const stored = localStorage.getItem('vindsol_products_db');
    if (stored) {
      try {
        let parsed = JSON.parse(stored);
        let updated = false;
        
        // Remove legacy doc-2 so only one domestic product exists under air source
        parsed = parsed.filter(item => item.id !== 'doc-2');

        defaultProducts.forEach(defItem => {
          const match = parsed.find(item => item.id === defItem.id);
          if (match) {
            match.mainCategory = defItem.mainCategory;
            match.subCategory = defItem.subCategory;
            match.category = defItem.mainCategory;
            match.image = defItem.image;
            match.images = defItem.images;
            match.title = defItem.title;
            match.filename = defItem.filename;
            match.specs = defItem.specs;
            match.checkSpecs = defItem.checkSpecs;
            match.kicker = defItem.kicker;
            match.rating = defItem.rating;
            match.reviews = defItem.reviews;
            match.priceRange = defItem.priceRange;
            match.tag = defItem.tag;
            match.description = defItem.description;
            updated = true;
          } else {
            parsed.push(defItem);
            updated = true;
          }
        });

        parsed.forEach(item => {
          if (!item.mainCategory) {
            if (item.category === 'domestic') { item.mainCategory = 'air_source'; item.subCategory = 'dhw'; }
            else if (item.category === 'commercial') { item.mainCategory = 'air_source'; item.subCategory = 'commercial_industrial'; }
            else if (item.category === 'industrial') { item.mainCategory = 'air_source'; item.subCategory = 'commercial_industrial'; }
            else if (item.category === 'pool') { item.mainCategory = 'air_source'; item.subCategory = 'pool'; }
            else if (item.category === 'solar') { item.mainCategory = 'thermodynamics'; item.subCategory = 'solar_hybrid'; }
            else { item.mainCategory = 'air_source'; item.subCategory = 'dhw'; }
          }
          item.category = item.mainCategory;
        });

        localStorage.setItem('vindsol_products_db', JSON.stringify(parsed));
        return parsed;
      } catch (e) {}
    }
    localStorage.setItem('vindsol_products_db', JSON.stringify(defaultProducts));
    return defaultProducts;
  }

  function saveProducts(products) {
    localStorage.setItem('vindsol_products_db', JSON.stringify(products));
  }

  function loadQuotes() {
    const stored = localStorage.getItem('vindsol_quotes_db');
    if (stored) {
      try {
        let parsed = JSON.parse(stored);
        parsed.forEach(q => {
          if (q.modelName === "Vindsol New Air ssource HP 2026") {
            q.modelName = "Domestic Hot Water Heat Pumps (DHW)";
          }
          if (q.modelName === "VINDSOL EVI HEAT PUMP Series") {
            q.modelName = "Commercial Industrial Heat Pumps";
          }
        });
        return parsed;
      } catch(e) {}
    }
    localStorage.setItem('vindsol_quotes_db', JSON.stringify(defaultQuotes));
    return defaultQuotes;
  }

  function saveQuotes(quotes) {
    localStorage.setItem('vindsol_quotes_db', JSON.stringify(quotes));
  }

  function loadTickets() {
    const stored = localStorage.getItem('vindsol_tickets_db');
    if (stored) {
      try { return JSON.parse(stored); } catch(e) {}
    }
    localStorage.setItem('vindsol_tickets_db', JSON.stringify(defaultTickets));
    return defaultTickets;
  }

  function saveTickets(tickets) {
    localStorage.setItem('vindsol_tickets_db', JSON.stringify(tickets));
  }

  function loadRegisteredUsers() {
    const stored = localStorage.getItem('vindsol_registered_users_db');
    if (stored) {
      try { return JSON.parse(stored); } catch (e) {}
    }
    localStorage.setItem('vindsol_registered_users_db', JSON.stringify(defaultRegisteredUsers));
    return defaultRegisteredUsers;
  }

  function saveRegisteredUsers(users) {
    localStorage.setItem('vindsol_registered_users_db', JSON.stringify(users));
  }

  function loadAuth() {
    const stored = localStorage.getItem('vindsol_auth_user');
    if (stored) {
      try { return JSON.parse(stored); } catch (e) {}
    }
    // Default initial visitor state is GUEST (NO DEFAULT LOGGED IN ACCOUNT!)
    return { role: 'guest' };
  }

  function saveAuth(user) {
    localStorage.setItem('vindsol_auth_user', JSON.stringify(user));
  }

  let vindsolProductsData = loadProducts();
  let vindsolQuotesData = loadQuotes();
  let vindsolTicketsData = loadTickets();
  let registeredUsers = loadRegisteredUsers();
  let currentUser = loadAuth();

  const blogArticles = [
    {
      id: "blog-1",
      title: "How Air Source Heat Pumps Save up to 75% Electricity Costs",
      category: "engineering",
      readTime: "6 min read",
      date: "August 12, 2026",
      author: "Er. Deepak Kumar",
      excerpt: "Analyze the thermodynamic coefficient of performance (COP) that allows Vindsol systems to deliver 5x heat energy for every unit of electricity.",
      image: "/assets/products/vindsol_domestic_monoblock.jpg",
      content: `
        <p>Rising energy tariffs in commercial and residential sectors have forced developers and homeowners to seek out energy-efficient heating alternatives. Traditional electrical geysers operate with a maximum Coefficient of Performance (COP) of 1.0—meaning 1 kW of electrical energy yields exactly 1 kW of thermal energy. In contrast, Vindsol air source heat pumps regularly achieve COPs between 4.0 and 5.8.</p>
        
        <h3>The Thermodynamics of Heat Transfer</h3>
        <p>A heat pump doesn't generate heat directly through electrical resistance. Instead, it acts as a thermal elevator, using a small amount of electricity to power a compressor and transfer ambient heat from the atmosphere into water. Using R290 or R410A eco-refrigerant, the system boils at sub-zero temperatures, absorbs latent heat from ambient air, and releases it into the domestic or commercial hot water loop through high-efficiency tube-in-tube or plate heat exchangers.</p>
        
        <h3>Analyzing the Savings</h3>
        <p>For a typical family demanding 500 liters of hot water daily, heating water from 15°C to 55°C requires approximately 23.2 kWh of energy. With standard geysers, this equates to 23.2 units of electricity per day. At an average residential tariff of ₹8.00 per unit, the daily cost is ₹185.60, or roughly ₹67,744 annually.</p>
        <p>By upgrading to a Vindsol 11 kW Domestic Heat Pump with an average operational COP of 4.5, the electricity demand drops to only 5.15 kWh per day. The daily cost falls to ₹41.20, resulting in an annual geyser bill of just ₹15,038. This yields a direct financial savings of <strong>₹52,706 per year</strong>, translating to a full payback of the capital investment in under 18 months.</p>
      `
    },
    {
      id: "blog-2",
      title: "Choosing the Right Heat Pump for Bangalore's Climate",
      category: "residential",
      readTime: "4 min read",
      date: "August 09, 2026",
      author: "Vindsol Engineering Support",
      excerpt: "Understanding heat load calculations, scaling factors, and night-time ambient temperatures for optimized geyser retrofit sizing in Bangalore villas.",
      image: "/assets/products/vindsol_quartz_blue_tank.png",
      content: `
        <p>Bangalore's climate, characterized by pleasant warm days and relatively cool nights (especially during winter months where temperatures dip to 12°C), presents unique operating parameters for air source heat pumps. Optimizing heat pump sizing ensures consistent 24/7 hot water supply without over-sizing equipment or consuming excess energy.</p>

        <h3>Atmospheric Heat Load Calculations</h3>
        <p>When selecting a heat pump in Bangalore, the primary metric to assess is the daily hot water requirement (LPD) at a target temperature of 55°C. A typical villa with 4 to 6 bathrooms has a peak morning demand of 300 to 500 Liters Per Day. Since the heat pump operates most efficiently during the day when ambient temperatures are higher (26°C - 30°C), storing heated water in a highly insulated buffer tank is crucial.</p>
        
        <h3>The Importance of Buffer Vessel Insulation</h3>
        <p>Vindsol buffer tanks feature European Quartz Blue enamel glass-lining with 50mm CFC-free high-density polyurethane foam (PUF) insulation. This ensures that heat loss is restricted to less than 1.5°C over a 12-hour night cycle. Consequently, water heated during the afternoon remains piping hot for morning geyser retrofits without demanding late-night compressor cycles when ambient air is coldest.</p>
      `
    },
    {
      id: "blog-3",
      title: "Why Titanium Heat Exchangers are Essential for Swimming Pools & Spas",
      category: "pool",
      readTime: "5 min read",
      date: "August 05, 2026",
      author: "Vindsol R&D Division",
      excerpt: "Investigating the chemistry of saltwater pool chlorination and why traditional copper exchangers fail while titanium ensures lifetime durability.",
      image: "/assets/products/vindsol_commercial_pool_35kw.jpg",
      content: `
        <p>Swimming pool heating requires moving high volumes of chemically treated pool water across a heat exchange interface. Traditional heating options, such as gas boilers or electrical heaters, utilize copper or stainless-steel heat exchangers. However, pool water chemistry poses aggressive corrosive challenges that quickly destroy these materials.</p>

        <h3>The Aggressive Nature of Pool Chemistry</h3>
        <p>To keep swimming pools sanitized, chlorine, bromine, or salt chlorinators are used. Saltwater pools maintain a salinity level of approximately 3,000 to 4,000 ppm. When combined with high flow rates and scaling minerals (calcium carbonate), copper heat exchangers undergo galvanic corrosion, leading to microscopic pinhole leaks. Once water penetrates the refrigerant side, it destroys the compressor, causing catastrophic system failure.</p>
        
        <h3>The Titanium Advantage</h3>
        <p>Titanium is highly resistant to chemical corrosion, oxidation, scale buildup, and high concentrations of chlorine and salt. Vindsol swimming pool and spa heat pumps utilize a <strong>100% pure titanium tube inside a heavy-duty PVC shell</strong> heat exchanger. This ensures that scaling minerals cannot adhere to the heat transfer surface, maintaining a constant COP of 5.5x throughout the system's operational lifespan and backed by our lifetime corrosion warranty.</p>
      `
    },
    {
      id: "blog-4",
      title: "Thermodynamic Solar: Generating Hot Water 24/7 (Even at Night)",
      category: "commercial",
      readTime: "7 min read",
      date: "August 01, 2026",
      author: "Er. Deepak Kumar",
      excerpt: "Discover the technology behind thermodynamic solar collectors that absorb heat from ambient air, wind, and rain day and night.",
      image: "/assets/products/vindsol_all_in_one_thermodynamic.png",
      content: `
        <p>Traditional solar water heaters rely on direct sunlight (solar irradiance) to heat water via evacuated glass tubes. While highly effective during hot sunny days, they fail during overcast skies, monsoon rains, and overnight hours. Vindsol's Thermodynamic Solar technology breaks free from these solar limitations.</p>

        <h3>How Thermodynamic Collectors Work</h3>
        <p>Unlike traditional solar panels, thermodynamic panels do not contain glass, vacuum tubes, or water loops. Instead, they consist of a single anodized black aluminum collector mounted outdoors. An eco-friendly refrigerant fluid circulates through the panel at a sub-zero temperature (-20°C). Because the panel is significantly colder than the ambient outdoor air, it absorbs heat from its surroundings—regardless of whether it's day or night, raining, windy, or cloudy.</p>
        <p>As the refrigerant fluid absorbs thermal energy, it changes state from a liquid to a gas. This gas is then compressed by a high-efficiency scroll compressor, raising its temperature to over 90°C. The hot gas passes through an internal condenser coil, transferring its heat directly to the water cylinder and producing hot water up to 55°C with a constant COP of 4.5 to 5.0.</p>
      `
    },
    {
      id: "blog-5",
      title: "Preventive Maintenance: Key to Decades of Heat Pump Efficiency",
      category: "engineering",
      readTime: "4 min read",
      date: "July 28, 2026",
      author: "Vindsol Service Team",
      excerpt: "Practical guidance on air coil cleaning, scale flushing in tube-in-tube exchangers, and refrigerant pressure monitoring for optimum ROI.",
      image: "/assets/products/vindsol_tp_relief_valve.jpg",
      content: `
        <p>Vindsol heat pumps are engineered to run reliably for decades. However, because they rely on ambient air flow to extract heat, keeping components clean is vital for maintaining peak efficiency and achieving the projected 75% electricity bill savings.</p>

        <h3>Annual Service Checklist</h3>
        <p>To ensure your heat pump operates at a high Coefficient of Performance (COP), the following preventive steps should be scheduled annually:</p>
        <ul>
          <li><strong>Evaporator Coil Cleaning:</strong> Dust, leaves, and pollen can accumulate on the outdoor aluminum fins. Cleaning the coil with low-pressure water restores air flow, preventing icing issues and drop in COP.</li>
          <li><strong>Water Filter Flushing:</strong> Debris in closed-loop plumbing can reduce flow rates. Cleaning the Y-strainer on the inlet water line ensures optimal heat exchange.</li>
          <li><strong>Scale Removal:</strong> In regions with hard water (high TDS), calcium scaling can accumulate in the copper tube-in-tube exchanger. A mild citric acid wash dissolves this scale, restoring heat transfer rates and protecting compressor life.</li>
        </ul>
      `
    }
  ];

  // DOM element selections for Blog, Support, and Admin tickets
  const blogPostsGrid = document.getElementById('blog-posts-grid');
  const blogSearchInput = document.getElementById('blog-search-input');
  const blogCatFilters = document.getElementById('blog-category-filters');
  const blogModal = document.getElementById('blog-modal-overlay');
  const closeBlogModalBtn = document.getElementById('close-blog-modal-btn');
  const blogModalBody = document.getElementById('blog-modal-body');

  const supportTicketsListBox = document.getElementById('support-tickets-list-box');
  const supportTicketsCount = document.getElementById('support-active-tickets-count');
  const warrantyClientName = document.getElementById('warranty-client-name');
  const warrantyStatusBadge = document.getElementById('warranty-status-badge');
  const supportTicketForm = document.getElementById('support-ticket-form');

  const adminTicketsTbody = document.getElementById('admin-tickets-tbody');
  const btnExportTicketsCsv = document.getElementById('btn-export-tickets-csv');

  // ------------------------------------------------------------------------
  // 2. ROLE-BASED ACCESS UI HANDLERS
  // ------------------------------------------------------------------------
  function updateAuthUI() {
    if (window.lucide) window.lucide.createIcons();
    renderSupportDashboard();
  }

  updateAuthUI();

  // Auth Modal Controls & Forms
  const authModal = document.getElementById('auth-modal-overlay');
  const closeAuthBtn = document.getElementById('close-auth-modal-btn');

  const tabBtnSignin = document.getElementById('tab-btn-signin');
  const tabBtnRegister = document.getElementById('tab-btn-register');
  const generalSigninForm = document.getElementById('general-signin-form');
  const customerRegisterForm = document.getElementById('customer-register-form');
  const signinErrorMsg = document.getElementById('signin-error-msg');
  const guestContinueBtn = document.getElementById('auth-guest-continue-btn');

  const toggleAdminLoginBtn = document.getElementById('toggle-admin-login-btn');
  const discreetAdminForm = document.getElementById('discreet-admin-form');
  const adminSubError = document.getElementById('admin-sub-error');

  if (closeAuthBtn && authModal) {
    closeAuthBtn.addEventListener('click', () => {
      authModal.classList.remove('active');
      sessionStorage.setItem('vindsol_prompt_closed', 'true');
    });
  }

  if (tabBtnSignin && tabBtnRegister) {
    tabBtnRegister.addEventListener('click', () => {
      tabBtnRegister.classList.add('active');
      tabBtnSignin.classList.remove('active');
      if (customerRegisterForm) customerRegisterForm.style.display = 'block';
      if (generalSigninForm) generalSigninForm.style.display = 'none';
    });

    tabBtnSignin.addEventListener('click', () => {
      tabBtnSignin.classList.add('active');
      tabBtnRegister.classList.remove('active');
      if (generalSigninForm) generalSigninForm.style.display = 'block';
      if (customerRegisterForm) customerRegisterForm.style.display = 'none';
    });
  }

  // Toggle Discreet Admin Login
  if (toggleAdminLoginBtn && discreetAdminForm) {
    toggleAdminLoginBtn.addEventListener('click', () => {
      discreetAdminForm.style.display = (discreetAdminForm.style.display === 'none') ? 'block' : 'none';
      if (window.lucide) window.lucide.createIcons();
    });
  }

  // Discreet Admin Login Submit
  if (discreetAdminForm) {
    discreetAdminForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const userVal = document.getElementById('admin-sub-username').value.trim();
      const passVal = document.getElementById('admin-sub-password').value.trim();

      if (userVal === 'admin' && passVal === 'admin123') {
        currentUser = { role: 'admin', username: 'admin', name: 'Administrator' };
        saveAuth(currentUser);
        updateAuthUI();
        if (adminSubError) adminSubError.style.display = 'none';
        if (authModal) authModal.classList.remove('active');
        window.location.hash = 'admin';
      } else {
        if (adminSubError) adminSubError.style.display = 'block';
      }
    });
  }

  // Sign In submit handler (Customer & Admin)
  if (generalSigninForm) {
    generalSigninForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const userVal = document.getElementById('auth-username').value.trim();
      const passVal = document.getElementById('auth-password').value.trim();

      // Admin Login Check
      if (userVal === 'admin' && passVal === 'admin123') {
        currentUser = { role: 'admin', username: 'admin', name: 'Administrator' };
        saveAuth(currentUser);
        updateAuthUI();
        if (signinErrorMsg) signinErrorMsg.style.display = 'none';
        if (authModal) authModal.classList.remove('active');
        window.location.hash = 'admin';
        return;
      }

      // Customer Login Check
      const foundUser = registeredUsers.find(u => u.username.toLowerCase() === userVal.toLowerCase() && u.password === passVal);
      if (foundUser) {
        currentUser = {
          role: 'customer',
          username: foundUser.username,
          name: foundUser.name,
          city: foundUser.city,
          phone: foundUser.phone
        };
        saveAuth(currentUser);
        updateAuthUI();
        if (signinErrorMsg) signinErrorMsg.style.display = 'none';
        if (authModal) authModal.classList.remove('active');
        renderProfileModal();
        alert(`Welcome back, ${foundUser.name}!`);
      } else {
        if (signinErrorMsg) signinErrorMsg.style.display = 'block';
      }
    });
  }

  // First-Time Customer Registration Submit
  if (customerRegisterForm) {
    customerRegisterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const city = document.getElementById('reg-city').value.trim();
      const phone = document.getElementById('reg-phone').value.trim();
      const username = document.getElementById('reg-username').value.trim();
      const password = document.getElementById('reg-password').value.trim();

      if (registeredUsers.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        alert('Username already exists! Please choose a different username or use Customer Login.');
        return;
      }

      const newUser = { username, password, name, city, phone };
      registeredUsers.push(newUser);
      saveRegisteredUsers(registeredUsers);

      currentUser = { role: 'customer', username, name, city, phone };
      saveAuth(currentUser);
      updateAuthUI();

      if (authModal) authModal.classList.remove('active');
      renderProfileModal();
      alert(`Account created successfully! Welcome to Vindsol Heat Pumps, ${name}.`);
    });
  }

  if (guestContinueBtn) {
    guestContinueBtn.addEventListener('click', () => {
      sessionStorage.setItem('vindsol_prompt_closed', 'true');
      if (authModal) authModal.classList.remove('active');
    });
  }

  // ------------------------------------------------------------------------
  // 3. VISITOR BROWSE DELAY (EXACT 30 SECONDS INTERRUPTION-FREE)
  // ------------------------------------------------------------------------
  function setupVisitorLoginPrompt() {
    if (currentUser && currentUser.role === 'admin') return;
    if (currentUser && currentUser.role === 'customer') return;
    if (sessionStorage.getItem('vindsol_prompt_closed')) return;

    let prompted = false;

    function triggerPrompt() {
      if (prompted) return;
      if (sessionStorage.getItem('vindsol_prompt_closed')) return;
      if (currentUser && (currentUser.role === 'admin' || currentUser.role === 'customer')) return;
      
      prompted = true;
      if (authModal && !authModal.classList.contains('active')) {
        authModal.classList.add('active');
      }
    }

    // Wait for EXACTLY 30 seconds before inviting the visitor to create an account or sign in
    setTimeout(triggerPrompt, 30000);
  }

  setupVisitorLoginPrompt();

  // ------------------------------------------------------------------------
  // 4. RENDER PRODUCTS & DOCUMENTS CARDS (WITH LIVE STOCK BADGES)
  // ------------------------------------------------------------------------
  const homeDocsGrid = document.getElementById('home-docs-grid');
  const catalogDocsGrid = document.getElementById('catalog-docs-grid');

  function renderDocCards(container, items, isHomeShowcase = false) {
    if (!container) return;
    container.innerHTML = '';

    items.forEach(doc => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.setAttribute('data-category', doc.category);
      card.setAttribute('data-doc-id', doc.id);

      const kickerText = doc.kicker || (
        doc.mainCategory === 'air_source' ? (doc.subCategory === 'dhw' ? 'AIR SOURCE • DOMESTIC RANGE' : (doc.subCategory === 'pool' || doc.subCategory === 'spa_pool' ? 'AIR SOURCE • SWIMMING POOLS' : 'AIR SOURCE • COMMERCIAL RANGE')) :
        doc.mainCategory === 'thermodynamics' ? (doc.subCategory === 'all_in_one_thermo' ? 'THERMODYNAMICS • ALL-IN-ONE SOLAR' : 'THERMODYNAMICS • COMMERCIAL SOLAR') :
        doc.mainCategory === 'glass_lined_tank' ? 'QUARTZ BLUE • GLASSLINED TANKS' : 'SAFETY ACCESSORIES • TANK VALVES'
      );

      const ratingScore = doc.rating || "4.9";
      const reviewText = doc.reviews || "142 Factory Reviews";

      let displayPrice = doc.priceRange;
      if (!displayPrice) {
        if (doc.subCategory === 'dhw') displayPrice = '₹ 45,000 - ₹ 85,000 <span class="price-unit">/ Unit</span>';
        else if (doc.subCategory === 'commercial_industrial') displayPrice = '₹ 1,20,000 - ₹ 3,50,000 <span class="price-unit">/ System</span>';
        else if (doc.subCategory === 'pool' || doc.subCategory === 'spa_pool') displayPrice = '₹ 85,000 - ₹ 2,10,000 <span class="price-unit">/ System</span>';
        else if (doc.mainCategory === 'thermodynamics') displayPrice = doc.subCategory === 'all_in_one_thermo' ? '₹ 95,000 - ₹ 1,45,000 <span class="price-unit">/ System</span>' : '₹ 2,45,000 - ₹ 5,80,000 <span class="price-unit">/ System</span>';
        else if (doc.mainCategory === 'glass_lined_tank') displayPrice = '₹ 48,000 - ₹ 1,45,000 <span class="price-unit">/ Unit</span>';
        else displayPrice = '₹ 3,80,000 - ₹ 4,500 <span class="price-unit">/ Unit</span>';
      }

      let checklistItems = doc.checkSpecs;
      if (!checklistItems || checklistItems.length === 0) {
        if (doc.subCategory === 'dhw') {
          checklistItems = [
            "Integrated Storage Tank: 150L to 1000L",
            "Saginomiya Electronic Expansion Valve",
            "Ultra-Quiet Operation (<48 dBA)",
            "COP Rating up to 5.83x"
          ];
        } else if (doc.subCategory === 'commercial_industrial') {
          checklistItems = [
            "Thermal Capacity: 35kW to 150kW",
            "Copeland Scroll Multi-Compressor V-Type",
            "Up to 75% Electricity Bill Savings",
            "Ideal for Hotels, Hospitals & Hostels"
          ];
        } else if (doc.subCategory === 'pool' || doc.subCategory === 'spa_pool') {
          checklistItems = [
            "100% Pure Titanium PVC Shell Heat Exchanger",
            "Maintains 28°C Heated Pool Water All Year",
            "Chlorine & Salt Water Anti-Corrosion",
            "COP 4.25 - 6.0x High Energy Efficiency"
          ];
        } else {
          checklistItems = doc.specs.slice(0, 4);
        }
      }

      const checklistHtml = checklistItems.map(item => `
        <li>
          <span class="check-icon">✓</span>
          <span>${item}</span>
        </li>
      `).join('');

      let trendBadgeHtml = '';
      let salesProofHtml = '';

      if (isHomeShowcase) {
        if (doc.id === 'doc-1') {
          trendBadgeHtml = `<span class="trend-badge trend-badge-bestseller"><i data-lucide="trophy"></i> #1 BEST SELLER</span>`;
          salesProofHtml = `<div class="sales-proof-bar"><i data-lucide="flame"></i> 48 Villa Installations this month in Bangalore & Goa</div>`;
        } else if (doc.id === 'doc-8') {
          trendBadgeHtml = `<span class="trend-badge trend-badge-trending"><i data-lucide="sun"></i> ⚡ 2026 TREND</span>`;
          salesProofHtml = `<div class="sales-proof-bar"><i data-lucide="zap"></i> 100% Zero-Electricity 24x7 Solar Thermal</div>`;
        } else if (doc.id === 'doc-3') {
          trendBadgeHtml = `<span class="trend-badge trend-badge-commercial"><i data-lucide="zap"></i> ⭐ TOP RATED</span>`;
          salesProofHtml = `<div class="sales-proof-bar"><i data-lucide="building-2"></i> Preferred choice for 120+ Hotel Resorts Pan-India</div>`;
        } else if (doc.id === 'doc-6' || doc.id === 'doc-7') {
          trendBadgeHtml = `<span class="trend-badge trend-badge-resort"><i data-lucide="waves"></i> 🏆 RESORT CHOICE</span>`;
          salesProofHtml = `<div class="sales-proof-bar"><i data-lucide="sparkles"></i> 100% Pure Titanium Anti-Corrosion Warranty</div>`;
        } else if (doc.id === 'doc-10') {
          trendBadgeHtml = `<span class="trend-badge trend-badge-bestseller"><i data-lucide="shield-check"></i> 🛡️ HIGH DEMAND</span>`;
          salesProofHtml = `<div class="sales-proof-bar"><i data-lucide="check-circle"></i> 8 Bar Heavy Duty Enamel Pressurized Vessel</div>`;
        }
      }

      card.innerHTML = `
        <div class="product-image-container popout-trigger-box">
          ${trendBadgeHtml}
          <img src="${doc.image}" alt="${doc.title}" />
        </div>
        <div class="product-card-body">
          <div class="product-kicker">${kickerText}</div>
          <h3 class="product-card-title">${doc.title}</h3>
          
          <div class="product-rating-box">
            <span class="rating-stars">★★★★★</span>
            <span class="rating-count"><strong>${ratingScore}</strong> (${reviewText})</span>
          </div>

          ${salesProofHtml}

          <div class="product-price-range">
            ${displayPrice}
          </div>

          <ul class="product-checklist">
            ${checklistHtml}
          </ul>

          <div class="product-card-actions">
            <button class="btn-view-details touch-doc-btn" data-doc-id="${doc.id}">
              View Details →
            </button>
            <button class="btn-get-quote trigger-quote-wizard-btn" data-doc-id="${doc.id}">
              Get Quote
            </button>
          </div>
          <button class="btn-download-catalog download-pdf-btn" data-doc-id="${doc.id}">
            <i data-lucide="download"></i> Download Catalogue PDF
          </button>
        </div>
      `;

      container.appendChild(card);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // ------------------------------------------------------------------------
  // 5. INTERACTIVE PRODUCT DOCUMENT TOUCH DETAIL MODAL
  // ------------------------------------------------------------------------
  const docModal = document.getElementById('doc-modal-overlay');
  const closeDocModalBtn = document.getElementById('close-doc-modal-btn');
  const docModalBody = document.getElementById('doc-modal-body');

  function openDocDetailModal(docId) {
    const doc = vindsolProductsData.find(d => d.id === docId);
    if (!doc || !docModalBody) return;

    const gallery = (doc.images && doc.images.length > 0) ? doc.images : [doc.image];
    const initialImg = gallery[0];

    const galleryThumbsHtml = (gallery.length > 1) ? `
      <div style="display: flex; gap: 8px; justify-content: center; margin-top: 12px; flex-wrap: wrap;">
        ${gallery.map((img, idx) => `
          <div class="modal-thumb-box ${idx === 0 ? 'active' : ''}" data-img-src="${img}" style="width: 58px; height: 58px; border-radius: var(--radius-sm); border: 2px solid ${idx === 0 ? 'var(--color-primary)' : 'var(--color-border)'}; cursor: pointer; overflow: hidden; background: #FFFFFF; padding: 3px; transition: all var(--transition-fast);">
            <img src="${img}" alt="Product View ${idx + 1}" style="width: 100%; height: 100%; object-fit: contain;" />
          </div>
        `).join('')}
      </div>
    ` : '';

    const specsListHtml = doc.specs.map(s => `
      <div style="background: #F4F7F5; padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--color-border); font-weight: 600; font-size: 0.9rem;">
        ⚡ ${s}
      </div>
    `).join('');

    let stockBadge = '';
    if (doc.stock > 5) stockBadge = `<span class="stock-pill stock-pill-ok">In Stock: ${doc.stock} Available</span>`;
    else if (doc.stock > 0) stockBadge = `<span class="stock-pill stock-pill-low">Low Stock: ${doc.stock} Left</span>`;
    else stockBadge = `<span class="stock-pill stock-pill-out">Out of Stock</span>`;

    docModalBody.innerHTML = `
      <div style="display: grid; grid-template-columns: 1.1fr 1.2fr; gap: 32px; align-items: start;">
        <div>
          <div class="popout-trigger-box" id="main-modal-img-container" style="background: #FFFFFF; padding: 16px; border-radius: var(--radius-md); border: 1.5px solid var(--color-border); box-shadow: 0 4px 16px rgba(0,0,0,0.04); text-align: center; cursor: zoom-in;">
            <img id="main-modal-product-img" src="${initialImg}" alt="${doc.title}" style="max-width: 100%; height: 240px; object-fit: contain; background: #FFFFFF; filter: contrast(1.04) brightness(1.02); transition: all 0.3s ease;" />
          </div>
          ${galleryThumbsHtml}
          <div style="margin-top: 16px; font-size: 0.85rem; color: var(--color-text-muted);">
            <p><strong>Official File Name:</strong> ${doc.filename}</p>
            <p style="margin-top: 4px;"><strong>Base Price:</strong> ₹ ${(doc.unitPrice || 55000).toLocaleString('en-IN')}</p>
            <p style="margin-top: 4px;"><strong>Stock Availability:</strong> ${stockBadge}</p>
          </div>
        </div>

        <div>
          <span class="badge ${doc.badgeClass}" style="margin-bottom: 12px;">${doc.tag}</span>
          <h2 style="font-family: var(--font-heading); color: var(--color-primary); font-size: 1.8rem; margin-bottom: 12px;">${doc.title}</h2>
          <p style="font-size: 0.95rem; color: var(--color-text-muted); line-height: 1.6; margin-bottom: 24px;">${doc.description}</p>
          
          <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--color-primary); text-transform: uppercase; margin-bottom: 12px;">Technical Highlights & Specs</h4>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 24px;">
            ${specsListHtml}
          </div>

          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <button class="btn btn-primary trigger-quote-wizard-btn" style="flex: 1;" ${doc.stock <= 0 ? 'disabled style="opacity:0.6; cursor:not-allowed;"' : ''}>
              <i data-lucide="file-text"></i>
              <span>${doc.stock > 0 ? 'Generate Quote for This Model' : 'Out of Stock'}</span>
            </button>
          </div>
        </div>
      </div>
    `;

    if (docModal) docModal.classList.add('active');

    // Interactive Image Pop-Out Lightbox Trigger
    const mainImgBox = docModalBody.querySelector('#main-modal-img-container');
    if (mainImgBox) {
      mainImgBox.addEventListener('click', () => {
        if (mainImgEl) openLightbox(mainImgEl.src);
      });
    }

    // Interactive Thumbnail Switcher Event Handler
    const thumbBoxes = docModalBody.querySelectorAll('.modal-thumb-box');
    const mainImgEl = docModalBody.querySelector('#main-modal-product-img');
    thumbBoxes.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbBoxes.forEach(t => {
          t.style.borderColor = 'var(--color-border)';
          t.classList.remove('active');
        });
        thumb.style.borderColor = 'var(--color-primary)';
        thumb.classList.add('active');
        const newSrc = thumb.getAttribute('data-img-src');
        if (mainImgEl) mainImgEl.src = newSrc;
      });
    });

    const triggerBtns = docModalBody.querySelectorAll('.trigger-quote-wizard-btn');
    triggerBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (docModal) docModal.classList.remove('active');
        openQuoteWizard();
      });
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // ------------------------------------------------------------------------
  // 5B. FULL-SCREEN POP-OUT LIGHTBOX & HIGH-CLARITY ZOOM ENGINE
  // ------------------------------------------------------------------------
  const lightboxModal = document.getElementById('lightbox-modal-overlay');
  const closeLightboxBtn = document.getElementById('close-lightbox-btn');
  const lightboxImg = document.getElementById('lightbox-img');
  const lbZoomInBtn = document.getElementById('lb-zoom-in');
  const lbZoomOutBtn = document.getElementById('lb-zoom-out');
  const lbZoomResetBtn = document.getElementById('lb-zoom-reset');
  const lbToggleContrastBtn = document.getElementById('lb-toggle-contrast');

  let currentLbZoom = 1;

  function updateLbZoom() {
    if (!lightboxImg) return;
    lightboxImg.style.transform = `scale(${currentLbZoom})`;
  }

  function openLightbox(imgSrc) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = imgSrc;
    currentLbZoom = 1;
    updateLbZoom();
    
    // Automatically apply High Clarity text boost if viewing technical diagram/quotation image
    if (imgSrc.includes('extracted') || imgSrc.includes('quotation') || imgSrc.includes('img1') || imgSrc.includes('img2')) {
      lightboxImg.classList.add('high-clarity');
    } else {
      lightboxImg.classList.remove('high-clarity');
    }

    lightboxModal.classList.add('active');
    if (window.lucide) window.lucide.createIcons();
  }

  function closeLightbox() {
    if (lightboxModal) lightboxModal.classList.remove('active');
  }

  if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.id === 'lightbox-content-box') {
        closeLightbox();
      }
    });
  }

  if (lbZoomInBtn) {
    lbZoomInBtn.addEventListener('click', () => {
      currentLbZoom = Math.min(currentLbZoom + 0.4, 3.5);
      updateLbZoom();
    });
  }

  if (lbZoomOutBtn) {
    lbZoomOutBtn.addEventListener('click', () => {
      currentLbZoom = Math.max(currentLbZoom - 0.4, 0.6);
      updateLbZoom();
    });
  }

  if (lbZoomResetBtn) {
    lbZoomResetBtn.addEventListener('click', () => {
      currentLbZoom = 1;
      updateLbZoom();
    });
  }

  if (lbToggleContrastBtn) {
    lbToggleContrastBtn.addEventListener('click', () => {
      if (lightboxImg) lightboxImg.classList.toggle('high-clarity');
    });
  }

  if (lightboxImg) {
    lightboxImg.addEventListener('click', () => {
      if (currentLbZoom === 1) {
        currentLbZoom = 1.8;
      } else {
        currentLbZoom = 1;
      }
      updateLbZoom();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal && lightboxModal.classList.contains('active')) {
      closeLightbox();
    }
  });

  document.addEventListener('click', (e) => {
    const touchBtn = e.target.closest('.touch-doc-btn');
    const docCard = e.target.closest('.doc-card-touchable');

    if (touchBtn) {
      const docId = touchBtn.getAttribute('data-doc-id');
      openDocDetailModal(docId);
    } else if (docCard && !e.target.closest('button')) {
      const docId = docCard.getAttribute('data-doc-id');
      openDocDetailModal(docId);
    }
  });

  if (closeDocModalBtn) {
    closeDocModalBtn.addEventListener('click', () => {
      if (docModal) docModal.classList.remove('active');
    });
  }

  // ------------------------------------------------------------------------
  // 6. DYNAMIC QUOTATION GENERATOR WIZARD
  // ------------------------------------------------------------------------
  const quoteModal = document.getElementById('quote-modal-overlay');
  const closeQuoteModalBtn = document.getElementById('close-quote-modal-btn');
  const openQuoteWizardBtns = document.querySelectorAll('.open-quote-wizard-btn');

  const quoteStep1 = document.getElementById('quote-step-1');
  const quoteStep2 = document.getElementById('quote-step-2');
  const quoteCollectionForm = document.getElementById('quote-collection-form');
  const editQuoteBtn = document.getElementById('edit-quote-btn');



  const qName = document.getElementById('q-name');
  const qPhone = document.getElementById('q-phone');
  const qCity = document.getElementById('q-city');
  const qCapSlider = document.getElementById('q-cap-slider');
  const qCapVal = document.getElementById('q-cap-val');
  const qProductSelect = document.getElementById('q-product-select');
  const qQtySlider = document.getElementById('q-qty-slider');
  const qQtyVal = document.getElementById('q-qty-val');

  function populateQuoteProductDropdown() {
    if (!qProductSelect) return;
    qProductSelect.innerHTML = '';

    const categories = [
      { key: 'air_source', label: '1. Air Source Heat Pump' },
      { key: 'thermodynamics', label: '2. Thermodynamics Heat Pump' },
      { key: 'glass_lined_tank', label: '3. Quartz Blue Glass Lined Storage Tank' },
      { key: 'safety_accessories', label: '4. Safety Accessories for Hot Water Tank' }
    ];

    categories.forEach(cat => {
      const prods = vindsolProductsData.filter(p => p.mainCategory === cat.key || p.category === cat.key);
      if (prods.length > 0) {
        const group = document.createElement('optgroup');
        group.label = cat.label;
        prods.forEach(p => {
          const option = document.createElement('option');
          const stockText = p.stock > 0 ? `In Stock: ${p.stock} units` : `Out of Stock`;
          const priceText = `₹ ${(p.unitPrice || 55000).toLocaleString('en-IN')}`;
          option.value = `${p.unitPrice || 55000}|${p.title}|${p.id}`;
          option.textContent = `${p.title} (${priceText}) — ${stockText}`;
          if (p.stock <= 0) {
            option.disabled = true;
          }
          group.appendChild(option);
        });
        qProductSelect.appendChild(group);
      }
    });
  }

  // Step 2 Outputs
  const outQRef = document.getElementById('out-q-ref');
  const outQName = document.getElementById('out-q-name');
  const outQPhone = document.getElementById('out-q-phone');
  const outQCity = document.getElementById('out-q-city');
  const outQModel = document.getElementById('out-q-model');
  const outQCap = document.getElementById('out-q-cap');
  const outQQty = document.getElementById('out-q-qty');
  const outQUnitPrice = document.getElementById('out-q-unitprice');
  const outQBase = document.getElementById('out-q-base');
  const outQInstallUnit = document.getElementById('out-q-install-unit');
  const outQInstall = document.getElementById('out-q-install');
  const outQGst = document.getElementById('out-q-gst');
  const outQTotal = document.getElementById('out-q-total');
  const outQSavings = document.getElementById('out-q-savings');
  const outQPayback = document.getElementById('out-q-payback');
  const confirmQuoteBtn = document.getElementById('confirm-quote-submit-btn');

  let currentCalculatedQuote = null;

  if (qCapSlider && qCapVal) {
    qCapSlider.addEventListener('input', () => {
      const val = parseInt(qCapSlider.value, 10);
      qCapVal.textContent = `${val.toLocaleString('en-IN')} Liters / Day`;
    });
  }

  if (qQtySlider && qQtyVal) {
    qQtySlider.addEventListener('input', () => {
      const qty = parseInt(qQtySlider.value, 10);
      qQtyVal.textContent = `${qty} ${qty > 1 ? 'Units' : 'Unit'}`;
    });
  }

  function calculateAndGenerateQuotation() {
    if (!qProductSelect) return;

    const selectedOption = qProductSelect.value.split('|');
    const unitPrice = parseFloat(selectedOption[0]) || 55000;
    const modelName = selectedOption[1] || 'Vindsol EcoDomestic';
    const prodId = selectedOption[2] || '';

    const clientName = qName.value.trim() || (currentUser && currentUser.name ? currentUser.name : 'Valued Client');
    const phone = qPhone.value.trim() || (currentUser && currentUser.phone ? currentUser.phone : '+91 98765 43210');
    const city = qCity.value.trim() || (currentUser && currentUser.city ? currentUser.city : 'Bangalore');
    const capacityLpd = parseInt(qCapSlider.value, 10);
    const qty = parseInt(qQtySlider.value, 10);

    const baseEquipment = unitPrice * qty;
    const installKit = Math.round(baseEquipment * 0.05);
    const gstTax = Math.round((baseEquipment + installKit) * 0.18);
    const totalQuote = baseEquipment + installKit + gstTax;

    const estAnnualSavings = Math.round(capacityLpd * 84 * qty);
    const paybackYears = (totalQuote / estAnnualSavings).toFixed(1);
    const randomRef = `REF: VIND-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    currentCalculatedQuote = {
      ref: randomRef,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      clientName,
      phone,
      city,
      modelName,
      prodId,
      qty,
      total: totalQuote,
      status: "Survey Scheduled"
    };

    if (outQRef) outQRef.textContent = randomRef;
    if (outQName) outQName.textContent = clientName;
    if (outQPhone) outQPhone.textContent = phone;
    if (outQCity) outQCity.textContent = city;
    if (outQModel) outQModel.textContent = modelName;
    if (outQCap) outQCap.textContent = `${capacityLpd.toLocaleString('en-IN')} LPD`;
    if (outQQty) outQQty.textContent = `${qty} ${qty > 1 ? 'Units' : 'Unit'}`;

    if (outQUnitPrice) outQUnitPrice.textContent = `₹ ${unitPrice.toLocaleString('en-IN')}`;
    if (outQBase) outQBase.textContent = `₹ ${baseEquipment.toLocaleString('en-IN')}`;
    if (outQInstallUnit) outQInstallUnit.textContent = `₹ ${(installKit / qty).toLocaleString('en-IN')}`;
    if (outQInstall) outQInstall.textContent = `₹ ${installKit.toLocaleString('en-IN')}`;
    if (outQGst) outQGst.textContent = `₹ ${gstTax.toLocaleString('en-IN')}`;
    if (outQTotal) outQTotal.textContent = `₹ ${totalQuote.toLocaleString('en-IN')}`;

    if (outQSavings) outQSavings.textContent = `₹ ${estAnnualSavings.toLocaleString('en-IN')} / year`;
    if (outQPayback) outQPayback.textContent = `${paybackYears} Years`;
  }

  // App Tiles selector logic in Step 1
  const appTileBtns = document.querySelectorAll('.app-tile-btn');
  const qAppTypeInput = document.getElementById('q-app-type');
  const embeddedPoolBox = document.getElementById('embedded-pool-calc-box');

  const embPoolL = document.getElementById('emb-pool-l');
  const embPoolW = document.getElementById('emb-pool-w');
  const embPoolD = document.getElementById('emb-pool-d');
  const embPoolT = document.getElementById('emb-pool-t');
  const embPoolVolText = document.getElementById('emb-pool-vol-text');
  const embPoolKwText = document.getElementById('emb-pool-kw-text');
  const embPoolRecText = document.getElementById('emb-pool-rec-text');

  function updateEmbeddedPoolCalc() {
    if (!embPoolL || !embPoolW || !embPoolD || !embPoolVolText) return;
    const l = parseFloat(embPoolL.value) || 10;
    const w = parseFloat(embPoolW.value) || 5;
    const d = parseFloat(embPoolD.value) || 1.5;
    const targetT = parseFloat(embPoolT.value) || 28;

    const volumeLiters = Math.round(l * w * d * 1000);
    const deltaT = Math.max(targetT - 18, 5);
    const reqKw = Math.round(((volumeLiters / 1000) * deltaT * 1.163 / 18) * 10) / 10;

    embPoolVolText.textContent = `${volumeLiters.toLocaleString('en-IN')} L`;
    embPoolKwText.textContent = `${reqKw} kW`;

    let recName = "Vindsol VCSP-150 (15 kW)";
    if (reqKw > 45) recName = "Vindsol Multi-Module VCSP Array (60+ kW)";
    else if (reqKw > 28) recName = "Vindsol VCSP-350 (35 kW)";
    else if (reqKw > 15) recName = "Vindsol VCSP-250 (25 kW)";

    embPoolRecText.textContent = recName;

    // Auto-select Swimming pool heat pump in product dropdown if available
    if (qProductSelect) {
      for (let opt of qProductSelect.options) {
        if (opt.value.includes('Pool') || opt.value.includes('VCSP') || opt.value.includes('doc-7')) {
          opt.selected = true;
          break;
        }
      }
    }
  }

  [embPoolL, embPoolW, embPoolD, embPoolT].forEach(inp => {
    if (inp) inp.addEventListener('input', updateEmbeddedPoolCalc);
  });

  appTileBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      appTileBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const app = btn.getAttribute('data-app');
      if (qAppTypeInput) qAppTypeInput.value = app;

      if (embeddedPoolBox) {
        if (app === 'pool') {
          embeddedPoolBox.style.display = 'block';
          updateEmbeddedPoolCalc();
        } else {
          embeddedPoolBox.style.display = 'none';
        }
      }
    });
  });

  function openQuoteWizard(initialDocId) {
    populateQuoteProductDropdown();
    if (currentUser && currentUser.role === 'customer') {
      if (qName && currentUser.name) qName.value = currentUser.name;
      if (qPhone && currentUser.phone) qPhone.value = currentUser.phone;
      if (qCity && currentUser.city) qCity.value = currentUser.city;
    }

    if (initialDocId === 'doc-7') {
      appTileBtns.forEach(b => {
        if (b.getAttribute('data-app') === 'pool') b.classList.add('active');
        else b.classList.remove('active');
      });
      if (qAppTypeInput) qAppTypeInput.value = 'pool';
      if (embeddedPoolBox) {
        embeddedPoolBox.style.display = 'block';
        updateEmbeddedPoolCalc();
      }
    } else {
      if (embeddedPoolBox) embeddedPoolBox.style.display = 'none';
    }

    if (quoteModal) quoteModal.classList.add('active');
    if (quoteStep1) quoteStep1.style.display = 'block';
    if (quoteStep2) quoteStep2.style.display = 'none';
  }

  openQuoteWizardBtns.forEach(b => b.addEventListener('click', openQuoteWizard));
  const openFloatingQuoteBtn = document.getElementById('open-quote-floating-btn');
  if (openFloatingQuoteBtn) openFloatingQuoteBtn.addEventListener('click', openQuoteWizard);

  if (closeQuoteModalBtn) {
    closeQuoteModalBtn.addEventListener('click', () => {
      if (quoteModal) quoteModal.classList.remove('active');
    });
  }

  if (quoteCollectionForm) {
    quoteCollectionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      calculateAndGenerateQuotation();
      if (quoteStep1) quoteStep1.style.display = 'none';
      if (quoteStep2) quoteStep2.style.display = 'block';
      if (window.lucide) window.lucide.createIcons();
    });
  }

  if (editQuoteBtn) {
    editQuoteBtn.addEventListener('click', () => {
      if (quoteStep2) quoteStep2.style.display = 'none';
      if (quoteStep1) quoteStep1.style.display = 'block';
      if (window.lucide) window.lucide.createIcons();
    });
  }

  if (confirmQuoteBtn) {
    confirmQuoteBtn.addEventListener('click', () => {
      if (currentCalculatedQuote) {
        vindsolQuotesData.unshift(currentCalculatedQuote);
        saveQuotes(vindsolQuotesData);

        if (currentCalculatedQuote.prodId) {
          const matchProd = vindsolProductsData.find(p => p.id === currentCalculatedQuote.prodId);
          if (matchProd && matchProd.stock > 0) {
            matchProd.stock = Math.max(0, matchProd.stock - currentCalculatedQuote.qty);
            saveProducts(vindsolProductsData);
          }
        }

        renderAllViews();
        alert('Quotation Confirmed! Our engineering team has received your order configuration.');
      }
      if (quoteModal) quoteModal.classList.remove('active');
    });
  }

  // ------------------------------------------------------------------------
  // 7. AUTHENTIC VINDSOL ADMIN CONTROL WEB APP & SIDEBAR WORKSPACE
  // ------------------------------------------------------------------------
  const adminNavItems = document.querySelectorAll('.admin-nav-item');
  const adminPanelContents = document.querySelectorAll('.admin-panel-content');
  const adminTopSignoutBtn = document.getElementById('admin-top-signout-btn');

  adminNavItems.forEach(btn => {
    btn.addEventListener('click', (e) => {
      adminNavItems.forEach(b => b.classList.remove('active'));
      adminPanelContents.forEach(c => c.classList.remove('active'));

      const targetPanel = e.currentTarget.getAttribute('data-admin-panel');
      e.currentTarget.classList.add('active');

      const content = document.getElementById(`panel-${targetPanel}`);
      if (content) content.classList.add('active');
      if (window.lucide) window.lucide.createIcons();
    });
  });

  if (adminTopSignoutBtn) {
    adminTopSignoutBtn.addEventListener('click', () => {
      currentUser = { role: 'guest' };
      saveAuth(currentUser);
      updateAuthUI();
      window.location.hash = 'home';
    });
  }

  // Open Add Product Modal from Catalog Panel
  const openAddProdBtn = document.getElementById('admin-open-add-prod-btn');
  if (openAddProdBtn) {
    openAddProdBtn.addEventListener('click', () => openAddEditProductModal());
  }

  // Preset Sample Inquiries matching Screenshot 1
  const defaultInquiries = [
    {
      ref: "QT-8421",
      customer: "Sheraton Grand Resort",
      phone: "+91 98450 12345",
      location: "Bengaluru",
      model: "Commercial Industrial Heat Pumps",
      amount: "₹ 2,59,600",
      status: "New Lead",
      badgeClass: "badge-primary"
    },
    {
      ref: "SP-8425",
      customer: "Amul Dairy Processing Plant",
      phone: "+91 98765 11223",
      location: "Anand, GJ",
      model: "High Temp Industrial Skid (VHTP-80C)",
      amount: "Custom Engineering Estimate",
      status: "Custom Review Required",
      badgeClass: "badge-accent",
      hasSpecsBtn: true
    },
    {
      ref: "QT-8422",
      customer: "Dr. Ramesh Kumar (Fortis)",
      phone: "+91 97110 56789",
      location: "Mysuru",
      model: "High Temp Industrial Skid (VHTP-80C)",
      amount: "₹ 2,18,300",
      status: "In Progress",
      badgeClass: "badge-gold"
    }
  ];

  function renderAdminInquiriesTable() {
    const tbody = document.getElementById('admin-inquiries-tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    // Combine custom quote submissions with default inquiries
    const quotesList = vindsolQuotesData.map((q, i) => ({
      ref: q.ref,
      customer: q.clientName,
      phone: q.phone,
      location: q.city,
      model: `${q.modelName} (${q.qty} Units)`,
      amount: `₹ ${q.total.toLocaleString('en-IN')}`,
      status: q.status || "New Lead",
      badgeClass: "badge-primary"
    }));

    const allInquiries = [...quotesList, ...defaultInquiries];

    // Update Summary Metric Cards in Screenshot 1
    const totalInquiriesEl = document.getElementById('admin-val-total-inquiries');
    const pendingActionEl = document.getElementById('admin-val-pending-action');
    const quotesDeliveredEl = document.getElementById('admin-val-quotes-delivered');
    const pipelineValEl = document.getElementById('admin-val-pipeline');

    if (totalInquiriesEl) totalInquiriesEl.textContent = allInquiries.length;
    if (pendingActionEl) pendingActionEl.textContent = allInquiries.filter(i => i.status.includes('Review') || i.status.includes('New') || i.status.includes('Pending')).length;
    if (quotesDeliveredEl) quotesDeliveredEl.textContent = 32 + allInquiries.length;
    if (pipelineValEl) pipelineValEl.textContent = `₹ ${(68.4 + (allInquiries.length * 2.5)).toFixed(1)} L`;

    allInquiries.forEach((item, idx) => {
      const tr = document.createElement('tr');

      let specsBtnHtml = '';
      if (item.hasSpecsBtn) {
        specsBtnHtml = `<button class="admin-action-icon-btn" title="View Technical Specs" style="color: var(--color-accent); border-color: var(--color-accent);" onclick="alert('Viewing pasteurization 85°C heat load specs...')"><i data-lucide="file-text"></i></button>`;
      }

      tr.innerHTML = `
        <td><strong style="color: var(--color-primary); font-family: var(--font-heading);">${item.ref}</strong></td>
        <td><strong style="color: var(--color-text-main);">${item.customer}</strong></td>
        <td style="color: var(--color-text-muted); font-weight: 600;">${item.phone}</td>
        <td>${item.location}</td>
        <td style="font-size: 0.88rem; font-weight: 600; max-width: 280px; overflow: hidden; text-overflow: ellipsis;">${item.model}</td>
        <td><strong style="color: var(--color-primary);">${item.amount}</strong></td>
        <td><span class="badge ${item.badgeClass}" style="font-size: 0.76rem;">${item.status}</span></td>
        <td style="text-align: right; white-space: nowrap;">
          <button class="admin-action-icon-btn download-quotation-btn" data-ref="${item.ref}" title="Download Official Quotation PDF" style="color: var(--color-primary); border-color: var(--color-primary);">
            <i data-lucide="download"></i>
          </button>
          ${specsBtnHtml}
          <button class="admin-action-icon-btn" title="View Lead Details" onclick="alert('Viewing inquiry details...')"><i data-lucide="eye"></i></button>
          <button class="admin-action-icon-btn" title="Update Lead Status" onclick="alert('Updating lead status...')"><i data-lucide="edit-3"></i></button>
        </td>
      `;

      tbody.appendChild(tr);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  function renderAdminCatalogTable() {
    const tbody = document.getElementById('admin-catalog-tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    vindsolProductsData.forEach(p => {
      const tr = document.createElement('tr');

      let catBadgeText = 'AIR SOURCE • RESIDENTIAL';
      if (p.subCategory === 'commercial_industrial') catBadgeText = 'AIR SOURCE • COMMERCIAL';
      else if (p.subCategory === 'pool' || p.subCategory === 'spa_pool') catBadgeText = 'AIR SOURCE • POOLS & SPA';
      else if (p.mainCategory === 'thermodynamics') catBadgeText = 'THERMODYNAMICS • SOLAR';
      else if (p.mainCategory === 'glass_lined_tank') catBadgeText = 'QUARTZ BLUE • TANKS';
      else if (p.mainCategory === 'safety_accessories') catBadgeText = 'SAFETY ACCESSORIES';

      let copVal = "2.92x - 5.83x";
      if (p.subCategory === 'commercial_industrial') copVal = "4.25x - 5.20x";
      else if (p.subCategory === 'pool') copVal = "4.25x - 6.00x";
      else if (p.mainCategory === 'thermodynamics') copVal = "4.80x - 5.10x";
      else copVal = "N/A (Storage Vessel)";

      let displayPrice = p.priceRange || `₹ ${(p.unitPrice || 55000).toLocaleString('en-IN')}`;

      tr.innerHTML = `
        <td>
          <div class="popout-trigger-box" style="width: 40px; height: 40px; border-radius: 8px; overflow: hidden; border: 1px solid var(--color-border); padding: 2px; background: #FFFFFF;">
            <img src="${p.image}" alt="${p.title}" style="width: 100%; height: 100%; object-fit: contain;" />
          </div>
        </td>
        <td><strong style="color: var(--color-primary); font-family: var(--font-heading); max-width: 240px; overflow: hidden; text-overflow: ellipsis; display: block;">${p.title}</strong></td>
        <td><span class="badge badge-primary" style="font-size: 0.72rem;">${catBadgeText}</span></td>
        <td><strong style="color: var(--color-accent);">${displayPrice}</strong></td>
        <td><strong style="color: #2563EB;">${copVal}</strong></td>
        <td><span class="stock-pill stock-pill-ok">In Stock</span></td>
        <td style="text-align: right; white-space: nowrap;">
          <button class="admin-action-icon-btn download-catalog-btn" data-id="${p.id}" title="Download Catalogue PDF" style="color: var(--color-accent); border-color: var(--color-accent);">
            <i data-lucide="download"></i>
          </button>
          <button class="admin-action-icon-btn edit-product-btn" data-id="${p.id}" title="Edit Product"><i data-lucide="edit-2"></i></button>
          <button class="admin-action-icon-btn btn-delete delete-product-btn" data-id="${p.id}" title="Delete Product"><i data-lucide="trash-2"></i></button>
        </td>
      `;

      tbody.appendChild(tr);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  function downloadProductCatalog(productId) {
    const product = vindsolProductsData.find(p => p.id === productId);
    if (!product) return;

    const fileMapping = {
      'doc-1': 'Heat pump Quotation 11 KW 750 lts DOmestic 2025.pdf',
      'doc-3': 'VINDSOL EVI HEAT PUMP.pdf',
      'doc-4': 'Vindsol High Temp datasheet.pdf',
      'doc-5': 'VINDSOL Swimming Pool Heat Pump Spec sheet.xlsx',
      'doc-6': 'VINDSOL Swimming Pool Heat Pump Spec sheet.xlsx',
      'doc-8': 'Vindsol Thermodynamics 8 single Pages Catalogue.pdf',
      'doc-9': 'Vindsol Thermodynamics 8 single Pages Catalogue.pdf',
      'doc-10': 'VCHP 1720 Sapphire.pdf',
      'doc-11': 'VCHP 1720 Sapphire.pdf',
      'doc-12': 'Vindsol High Temp datasheet.pdf',
      'doc-13': 'Vindsol High Temp datasheet.pdf'
    };

    const fileName = fileMapping[productId] || product.filename || 'Vindsol Thermodynamics 8 single Pages Catalogue.pdf';

    const link = document.createElement('a');
    link.href = `/assets/${fileName}`;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function downloadQuotation(refId) {
    const quote = vindsolQuotesData.find(q => q.ref === refId) || defaultInquiries.find(i => i.ref === refId);
    if (!quote) return;

    const ref = quote.ref || refId;
    const customerName = quote.clientName || quote.customer || "Valued Customer";
    const phone = quote.phone || "N/A";
    const city = quote.city || quote.location || "India";
    const model = quote.modelName || quote.model || "Vindsol Heat Pump";
    const totalVal = quote.total ? `₹ ${quote.total.toLocaleString('en-IN')}` : (quote.amount || "On Request");
    const dateStr = quote.date || new Date().toLocaleDateString('en-IN');

    const content = `======================================================================
                 OFFICIAL COMMERCIAL PROPOSAL / QUOTATION
                       MECHZEPHYR ENGINEERING PVT. LTD.
               VINDSOL AIR-SOURCE HEAT PUMP & SOLAR THERMAL SYSTEMS
    ======================================================================

    Quotation Reference: ${ref}
    Quotation Date: ${dateStr}
    Valid Till: 30 Days from Date of Issue

    CUSTOMER DETAILS:
     Customer / Company: ${customerName}
     Contact Number:     ${phone}
     Installation Site:  ${city}

    EQUIPMENT & COST SPECIFICATIONS:
     System Sizing Model: ${model}
     Quantity:           1 Unit
     Comprehensive Cost: ${totalVal} (Inclusive of GST)

    SYSTEM ADVANTAGES:
    1. High-Performance Copeland Compressor with sub-zero EVI down to -25°C.
    2. Titanium Heat Exchanger inside PVC Shell - 100% corrosion proof.
    3. Up to 75% savings in electrical heating costs (COP of 4.5x - 5.8x).
    4. Smart micro-computer controller with auto-defrost functionality.

    WARRANTY & ASSURANCE:
    - Compressor: 5-Year Extended Warranty.
    - Auxiliary Parts & Electronics: 2-Year Comprehensive Warranty.
    - Pan-India Service Network powered by Mechzephyr Engineering Care.

    TERMS & CONDITIONS:
    - Payment Terms: 50% advance along with P.O., 50% prior to dispatch.
    - Delivery: 2-3 Weeks from receipt of advance.
    - Installation: Free commissioning supervision by Vindsol technicians.

    ----------------------------------------------------------------------
    For Sales & Engineering Support:
    Mechzephyr Engineering Pvt. Ltd. (Jigani Industrial Area, Bangalore)
    Direct Hotline: +91 9900017902 | info@vindsol.in
    ======================================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `vindsol_quotation_${ref.replace(/\s+/g, '_')}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Stock Correction Table Event Delegation
  document.addEventListener('click', (e) => {
    const plusBtn = e.target.closest('.stock-plus-btn');
    const minusBtn = e.target.closest('.stock-minus-btn');
    const deleteBtn = e.target.closest('.delete-product-btn');
    const editBtn = e.target.closest('.edit-product-btn');
    const downloadCatalogBtn = e.target.closest('.download-catalog-btn');
    const downloadPdfBtn = e.target.closest('.download-pdf-btn');
    const downloadQuotationBtn = e.target.closest('.download-quotation-btn');

    if (plusBtn) {
      const docId = plusBtn.getAttribute('data-id');
      const prod = vindsolProductsData.find(p => p.id === docId);
      if (prod) {
        prod.stock++;
        saveProducts(vindsolProductsData);
        renderAllViews();
      }
    } else if (minusBtn) {
      const docId = minusBtn.getAttribute('data-id');
      const prod = vindsolProductsData.find(p => p.id === docId);
      if (prod && prod.stock > 0) {
        prod.stock--;
        saveProducts(vindsolProductsData);
        renderAllViews();
      }
    } else if (deleteBtn) {
      const docId = deleteBtn.getAttribute('data-id');
      if (confirm('Are you sure you want to delete this product from inventory?')) {
        vindsolProductsData = vindsolProductsData.filter(p => p.id !== docId);
        saveProducts(vindsolProductsData);
        renderAllViews();
      }
    } else if (editBtn) {
      const docId = editBtn.getAttribute('data-id');
      openAddEditProductModal(docId);
    } else if (downloadCatalogBtn) {
      const docId = downloadCatalogBtn.getAttribute('data-id');
      if (docId) downloadProductCatalog(docId);
    } else if (downloadPdfBtn) {
      const docId = downloadPdfBtn.getAttribute('data-doc-id');
      if (docId) downloadProductCatalog(docId);
    } else if (downloadQuotationBtn) {
      const refId = downloadQuotationBtn.getAttribute('data-ref');
      if (refId) downloadQuotation(refId);
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.classList.contains('stock-val-input')) {
      const docId = e.target.getAttribute('data-id');
      const newVal = parseInt(e.target.value, 10) || 0;
      const prod = vindsolProductsData.find(p => p.id === docId);
      if (prod) {
        prod.stock = Math.max(0, newVal);
        saveProducts(vindsolProductsData);
        renderAllViews();
      }
    } else if (e.target.classList.contains('quote-status-select')) {
      const idx = parseInt(e.target.getAttribute('data-idx'), 10);
      if (vindsolQuotesData[idx]) {
        vindsolQuotesData[idx].status = e.target.value;
        saveQuotes(vindsolQuotesData);
      }
    } else if (e.target.classList.contains('ticket-status-select')) {
      const idx = parseInt(e.target.getAttribute('data-idx'), 10);
      if (vindsolTicketsData[idx]) {
        vindsolTicketsData[idx].status = e.target.value;
        saveTickets(vindsolTicketsData);
      }
    }
  });

  // Admin Add / Edit Product Modal Controls
  const addProductModal = document.getElementById('add-product-modal-overlay');
  const openAddProductModalBtn = document.getElementById('admin-open-add-product-btn');
  const closeAddProductModalBtn = document.getElementById('close-add-product-modal-btn');
  const adminAddProductForm = document.getElementById('admin-add-product-form');

  function openAddEditProductModal(docId = null) {
    if (!addProductModal) return;
    if (currentUser.role !== 'admin') {
      alert('Adding or editing product inventory is strictly restricted to the Admin Portal.');
      return;
    }

    const modalTitle = document.getElementById('add-product-modal-title');
    const editIdInput = document.getElementById('edit-product-id');
    const titleInput = document.getElementById('prod-title');
    const categorySelect = document.getElementById('prod-category');
    const stockInput = document.getElementById('prod-stock');
    const priceInput = document.getElementById('prod-price');
    const tagInput = document.getElementById('prod-tag');
    const specsInput = document.getElementById('prod-specs');
    const descInput = document.getElementById('prod-desc');
    const saveBtnText = document.getElementById('save-prod-btn-text');

    if (docId) {
      const prod = vindsolProductsData.find(p => p.id === docId);
      if (prod) {
        if (modalTitle) modalTitle.textContent = 'Edit Product Details & Stock';
        if (editIdInput) editIdInput.value = prod.id;
        if (titleInput) titleInput.value = prod.title;
        if (categorySelect) categorySelect.value = prod.category;
        if (stockInput) stockInput.value = prod.stock;
        if (priceInput) priceInput.value = prod.unitPrice || 55000;
        if (tagInput) tagInput.value = prod.tag;
        if (specsInput) specsInput.value = prod.specs ? prod.specs.join(', ') : '';
        if (descInput) descInput.value = prod.description;
        if (saveBtnText) saveBtnText.textContent = 'Update Product Details';
      }
    } else {
      if (modalTitle) modalTitle.textContent = 'Add New Product to Inventory';
      if (editIdInput) editIdInput.value = '';
      if (adminAddProductForm) adminAddProductForm.reset();
      if (saveBtnText) saveBtnText.textContent = 'Save Product to Inventory';
    }

    addProductModal.classList.add('active');
  }

  if (openAddProductModalBtn) {
    openAddProductModalBtn.addEventListener('click', () => openAddEditProductModal());
  }

  if (closeAddProductModalBtn && addProductModal) {
    closeAddProductModalBtn.addEventListener('click', () => {
      addProductModal.classList.remove('active');
    });
  }

  if (adminAddProductForm) {
    adminAddProductForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const editId = document.getElementById('edit-product-id').value;
      const title = document.getElementById('prod-title').value.trim();
      const category = document.getElementById('prod-category').value;
      const stock = parseInt(document.getElementById('prod-stock').value, 10) || 0;
      const unitPrice = parseFloat(document.getElementById('prod-price').value) || 55000;
      const tag = document.getElementById('prod-tag').value.trim() || '2026 Technical Series';
      const specsRaw = document.getElementById('prod-specs').value.trim();
      const specs = specsRaw ? specsRaw.split(',').map(s => s.trim()) : ["COP: 4.2", "Max Temp: 55°C"];
      const description = document.getElementById('prod-desc').value.trim() || 'Official Vindsol Heat Pump unit with high power efficiency.';

      let image = "/assets/products/vindsol_domestic_monoblock.jpg";
      if (category === 'air_source') image = "/assets/products/vindsol_commercial_vtype.jpg";
      else if (category === 'thermodynamics') image = "/assets/products/vindsol_all_in_one_thermodynamic.png";
      else if (category === 'glass_lined_tank') image = "/assets/products/vindsol_quartz_blue_tank.png";
      else if (category === 'safety_accessories') image = "/assets/products/vindsol_tp_relief_valve.jpg";

      if (editId) {
        const prod = vindsolProductsData.find(p => p.id === editId);
        if (prod) {
          prod.title = title;
          prod.category = category;
          prod.stock = stock;
          prod.unitPrice = unitPrice;
          prod.tag = tag;
          prod.specs = specs;
          prod.description = description;
          prod.image = image;
        }
      } else {
        const newId = `doc-${Date.now()}`;
        const newProd = {
          id: newId,
          title,
          filename: `${title}.pdf`,
          category,
          image,
          tag,
          badgeClass: "badge-primary",
          stock,
          unitPrice,
          specs,
          description
        };
        vindsolProductsData.unshift(newProd);
      }

      saveProducts(vindsolProductsData);
      renderAllViews();
      if (addProductModal) addProductModal.classList.remove('active');
      alert(editId ? 'Product details updated successfully!' : 'New product added to inventory!');
    });
  }

  // ------------------------------------------------------------------------
  // 8. DYNAMIC ADMIN & CUSTOMER PROFILE MODAL RENDERING
  // ------------------------------------------------------------------------
  const profileModal = document.getElementById('profile-modal-overlay');
  const openProfileBtn = document.getElementById('open-profile-btn');
  const closeProfileBtn = document.getElementById('close-profile-modal-btn');

  function renderProfileModal() {
    const modalBody = document.getElementById('profile-modal-body');
    if (!modalBody) return;

    if (currentUser.role === 'admin') {
      const totalUnits = vindsolProductsData.reduce((acc, p) => acc + (p.stock || 0), 0);
      const lowStockCount = vindsolProductsData.filter(p => p.stock <= 5).length;

      modalBody.innerHTML = `
        <div style="display: flex; align-items: center; gap: 20px; border-bottom: 1px solid var(--color-border); padding-bottom: 24px; margin-bottom: 24px;">
          <div style="width: 64px; height: 64px; border-radius: 50%; background: linear-gradient(135deg, #0E6E43 0%, #0A5231 100%); color: #FCD34D; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; font-weight: 800; border: 2px solid #F59E0B;">
            ADM
          </div>
          <div>
            <span class="role-badge role-badge-admin" style="margin-bottom: 6px;"><i data-lucide="shield-check"></i> System Administrator</span>
            <h3 style="font-family: var(--font-heading); font-size: 1.6rem; color: var(--color-primary);">Administrator Control Center</h3>
            <p style="font-size: 0.85rem; color: var(--color-text-muted);">admin@vindsol.in | Full Inventory & Stock Management</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
          <div style="background: var(--color-bg-main); padding: 16px; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
            <div style="font-size: 0.8rem; color: var(--color-text-light); text-transform: uppercase; font-weight: 700;">Inventory In Stock</div>
            <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--color-primary);">${totalUnits} Units</div>
            <p style="font-size: 0.8rem; color: var(--color-text-muted);">${vindsolProductsData.length} Catalog Models</p>
          </div>
          <div style="background: var(--color-bg-main); padding: 16px; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
            <div style="font-size: 0.8rem; color: var(--color-text-light); text-transform: uppercase; font-weight: 700;">Stock Warnings</div>
            <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: ${lowStockCount > 0 ? '#DC2626' : 'var(--color-accent)'};">${lowStockCount} Items</div>
            <p style="font-size: 0.8rem; color: var(--color-text-muted);">${lowStockCount > 0 ? 'Requires Stock Correction' : 'Healthy Inventory'}</p>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px;">
          <button class="btn btn-primary" id="profile-go-admin-btn" style="width: 100%; padding: 14px; font-size: 1rem;">
            <i data-lucide="settings"></i>
            <span>Enter Admin Management Portal & Work</span>
          </button>
        </div>

        <button class="btn btn-outline" id="profile-logout-btn" style="width: 100%; border-color: #EF4444; color: #EF4444;">
          <i data-lucide="log-out"></i>
          <span>Logout Administrator</span>
        </button>
      `;

      const goAdminBtn = modalBody.querySelector('#profile-go-admin-btn');
      if (goAdminBtn) {
        goAdminBtn.addEventListener('click', () => {
          if (profileModal) profileModal.classList.remove('active');
          window.location.hash = 'admin';
        });
      }

      const logoutBtn = modalBody.querySelector('#profile-logout-btn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
          currentUser = { role: 'guest' };
          saveAuth(currentUser);
          updateAuthUI();
          if (profileModal) profileModal.classList.remove('active');
          window.location.hash = 'home';
        });
      }
    } else {
      // Customer Profile Mode
      const userInitials = (currentUser.name || 'CU').split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase();
      const userQuotes = vindsolQuotesData.filter(q => q.clientName.toLowerCase() === (currentUser.name || '').toLowerCase() || currentUser.username === 'customer');
      const latestQuote = userQuotes[0] || vindsolQuotesData[0];

      const quoteHtml = latestQuote ? `
        <div style="border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 16px; margin-bottom: 24px; background: #FFFFFF;">
          <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem; margin-bottom: 6px;">
            <strong>${latestQuote.ref} (${latestQuote.modelName})</strong>
            <span class="badge badge-primary">₹ ${latestQuote.total.toLocaleString('en-IN')}</span>
          </div>
          <p style="font-size: 0.8rem; color: var(--color-text-muted);">${latestQuote.date} · Status: <strong>${latestQuote.status}</strong></p>
        </div>
      ` : `<p style="font-size:0.85rem; color:var(--color-text-muted); margin-bottom:20px;">No saved quotations yet.</p>`;

      modalBody.innerHTML = `
        <div style="display: flex; align-items: center; gap: 20px; border-bottom: 1px solid var(--color-border); padding-bottom: 24px; margin-bottom: 24px;">
          <div style="width: 64px; height: 64px; border-radius: 50%; background: var(--color-primary); color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; font-weight: 800;">
            ${userInitials}
          </div>
          <div>
            <span class="badge badge-accent" style="margin-bottom: 4px;"><i data-lucide="user-check"></i> Verified Vindsol Client</span>
            <h3 style="font-family: var(--font-heading); font-size: 1.6rem; color: var(--color-primary);">${currentUser.name || 'Customer'}</h3>
            <p style="font-size: 0.85rem; color: var(--color-text-muted);">${currentUser.city || 'Location'} | ${currentUser.phone || 'Contact'}</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
          <div style="background: var(--color-bg-main); padding: 16px; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
            <div style="font-size: 0.8rem; color: var(--color-text-light); text-transform: uppercase; font-weight: 700;">Active Installations</div>
            <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--color-primary);">2 Systems</div>
            <p style="font-size: 0.8rem; color: var(--color-text-muted);">EcoDomestic 500L & Pool Heater</p>
          </div>
          <div style="background: var(--color-bg-main); padding: 16px; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
            <div style="font-size: 0.8rem; color: var(--color-text-light); text-transform: uppercase; font-weight: 700;">Warranty Status</div>
            <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--color-accent);">Active</div>
            <p style="font-size: 0.8rem; color: var(--color-text-muted);">Compressor valid till 2031</p>
          </div>
        </div>

        <h4 style="font-size: 1rem; font-weight: 700; color: var(--color-primary); margin-bottom: 12px;">Saved Quotations & Activity</h4>
        ${quoteHtml}

        <div style="display: flex; flex-direction: column; gap: 12px;">
          <button class="btn btn-primary" id="profile-support-btn" style="width: 100%;">
            <i data-lucide="headphones"></i>
            <span>Request Service Ticket / Support</span>
          </button>
          
          <button class="btn btn-outline" id="profile-logout-btn" style="width: 100%; border-color: #EF4444; color: #EF4444;">
            <i data-lucide="log-out"></i>
            <span>Log Out Account</span>
          </button>
        </div>
      `;

      const supportBtn = modalBody.querySelector('#profile-support-btn');
      if (supportBtn) {
        supportBtn.addEventListener('click', () => {
          const ticketId = `VIND-SUP-${Math.floor(100 + Math.random() * 900)}`;
          const newTicket = {
            id: ticketId,
            customer: `${currentUser.name} (${currentUser.phone || ''})`,
            summary: "Customer requested 24x7 service ticket inspection.",
            date: new Date().toISOString().split('T')[0],
            status: "Open"
          };
          vindsolTicketsData.unshift(newTicket);
          saveTickets(vindsolTicketsData);
          renderAllViews();
          alert(`Support Ticket #${ticketId} created! Our Pan-India 24x7 service team will reach out shortly.`);
          if (profileModal) profileModal.classList.remove('active');
        });
      }

      const logoutBtn = modalBody.querySelector('#profile-logout-btn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
          currentUser = { role: 'guest' };
          saveAuth(currentUser);
          updateAuthUI();
          if (profileModal) profileModal.classList.remove('active');
          window.location.hash = 'home';
        });
      }
    }

    if (window.lucide) window.lucide.createIcons();
  }

  if (openProfileBtn && profileModal) {
    openProfileBtn.addEventListener('click', () => {
      if (!currentUser || currentUser.role === 'guest') {
        if (authModal) authModal.classList.add('active');
      } else {
        renderProfileModal();
        profileModal.classList.add('active');
      }
    });

    if (closeProfileBtn) {
      closeProfileBtn.addEventListener('click', () => {
        profileModal.classList.remove('active');
      });
    }

    profileModal.addEventListener('click', (e) => {
      if (e.target === profileModal) profileModal.classList.remove('active');
    });
  }

  // ------------------------------------------------------------------------
  // 8B. BLOG RENDERING & INTERACTIVE LIGHTBOX ENGINE
  // ------------------------------------------------------------------------

  function renderBlogArticles(categoryFilter = 'all', searchQuery = '') {
    if (!blogPostsGrid) return;
    blogPostsGrid.innerHTML = '';

    const query = searchQuery.toLowerCase().trim();
    const filtered = blogArticles.filter(art => {
      const matchesCat = (categoryFilter === 'all' || art.category === categoryFilter);
      const matchesSearch = (!query || 
        art.title.toLowerCase().includes(query) || 
        art.excerpt.toLowerCase().includes(query) || 
        art.content.toLowerCase().includes(query) ||
        art.author.toLowerCase().includes(query)
      );
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      blogPostsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px; background: #FFFFFF; border: 1.5px solid var(--color-border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); display: flex; flex-direction: column; align-items: center; justify-content: center;">
          <i data-lucide="search-x" style="width: 48px; height: 48px; color: var(--color-text-light); margin-bottom: 12px;"></i>
          <h3 style="font-family: var(--font-heading); color: var(--color-primary); font-size: 1.25rem; margin-bottom: 4px;">No Articles Found</h3>
          <p style="color: var(--color-text-muted); font-size: 0.9rem;">No articles matched your search term "${searchQuery}". Try another keyword.</p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    filtered.forEach(art => {
      const card = document.createElement('div');
      card.className = 'blog-card';
      card.innerHTML = `
        <div class="blog-card-img-box">
          <span class="blog-card-cat-badge">${art.category.toUpperCase()}</span>
          <img src="${art.image}" alt="${art.title}" />
        </div>
        <div class="blog-card-content">
          <div class="blog-card-meta">
            <span><i data-lucide="calendar" style="width:14px; height:14px; vertical-align:middle;"></i> ${art.date}</span>
            <span><i data-lucide="clock" style="width:14px; height:14px; vertical-align:middle;"></i> ${art.readTime}</span>
          </div>
          <h3 class="blog-card-title">${art.title}</h3>
          <p class="blog-card-excerpt">${art.excerpt}</p>
          <div class="blog-card-footer">
            <span class="blog-card-author">By ${art.author}</span>
            <button class="btn-read-blog" data-blog-id="${art.id}">Read Article <i data-lucide="arrow-right" style="width:14px; height:14px; vertical-align:middle;"></i></button>
          </div>
        </div>
      `;
      blogPostsGrid.appendChild(card);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // Hook search and categories events
  if (blogSearchInput) {
    blogSearchInput.addEventListener('input', (e) => {
      const activeBtn = blogCatFilters ? blogCatFilters.querySelector('.blog-cat-btn.active') : null;
      const cat = activeBtn ? activeBtn.getAttribute('data-blog-cat') : 'all';
      renderBlogArticles(cat, e.target.value);
    });
  }

  if (blogCatFilters) {
    const catBtns = blogCatFilters.querySelectorAll('.blog-cat-btn');
    catBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-blog-cat') || 'all';
        const searchVal = blogSearchInput ? blogSearchInput.value : '';
        renderBlogArticles(cat, searchVal);
      });
    });
  }



  function openBlogModal(blogId) {
    const art = blogArticles.find(a => a.id === blogId);
    if (!art || !blogModalBody) return;

    blogModalBody.innerHTML = `
      <div class="blog-modal-header" style="background-image: linear-gradient(180deg, rgba(14,41,28,0.3) 0%, rgba(14,41,28,0.9) 100%), url('${art.image}'); background-size: cover; background-position: center; padding: 120px 48px 36px; position: relative; color: #FFFFFF;">
        <span class="badge badge-accent" style="margin-bottom: 12px; background: var(--color-accent); color: #FFFFFF; border: none;">${art.category.toUpperCase()}</span>
        <h1 style="font-family: var(--font-heading); font-size: 2.2rem; font-weight: 800; line-height: 1.25; text-shadow: 0 2px 10px rgba(0,0,0,0.5);">${art.title}</h1>
        <div style="display: flex; gap: 20px; font-size: 0.88rem; margin-top: 18px; opacity: 0.9; text-shadow: 0 1px 4px rgba(0,0,0,0.5);">
          <span>By <strong>${art.author}</strong></span>
          <span>•</span>
          <span>${art.date}</span>
          <span>•</span>
          <span>${art.readTime}</span>
        </div>
      </div>
      <div class="blog-modal-content" style="padding: 40px 48px 48px; max-height: 55vh; overflow-y: auto; background: #FFFFFF; font-size: 1.05rem; line-height: 1.8; color: var(--color-text-main);">
        ${art.content}
      </div>
    `;

    if (blogModal) blogModal.classList.add('active');
    if (window.lucide) window.lucide.createIcons();
  }

  document.addEventListener('click', (e) => {
    const readBtn = e.target.closest('.btn-read-blog');
    if (readBtn) {
      const blogId = readBtn.getAttribute('data-blog-id');
      openBlogModal(blogId);
    }
  });

  if (closeBlogModalBtn) {
    closeBlogModalBtn.addEventListener('click', () => {
      if (blogModal) blogModal.classList.remove('active');
    });
  }

  if (blogModal) {
    blogModal.addEventListener('click', (e) => {
      if (e.target === blogModal) blogModal.classList.remove('active');
    });
  }

  // ------------------------------------------------------------------------
  // 8C. SUPPORT DASHBOARD & TICKET LOGGING CONTROLLERS
  // ------------------------------------------------------------------------

  function renderSupportDashboard() {
    // 1. Update Warranty Info based on currentUser state
    if (warrantyClientName && warrantyStatusBadge) {
      if (currentUser && currentUser.role === 'customer') {
        warrantyClientName.textContent = currentUser.name || "Customer User";
        warrantyStatusBadge.className = "warranty-status-pill warranty-status-active";
        warrantyStatusBadge.textContent = "🛡️ SECURE WARRANTY COVERAGE ACTIVE (Pan-India 150+ Network Authorized)";
      } else {
        warrantyClientName.textContent = "Guest Visitor";
        warrantyStatusBadge.className = "warranty-status-pill warranty-status-guest";
        warrantyStatusBadge.textContent = "Log in to view active equipment warranty status";
      }
    }

    // 2. Render user's active support tickets
    if (!supportTicketsListBox) return;
    supportTicketsListBox.innerHTML = '';

    let userTickets = [];
    if (currentUser && currentUser.role === 'customer') {
      const nameKey = (currentUser.name || '').toLowerCase();
      userTickets = vindsolTicketsData.filter(t => t.customer.toLowerCase().includes(nameKey) || t.customer.toLowerCase().includes(currentUser.username.toLowerCase()));
    }

    if (supportTicketsCount) {
      supportTicketsCount.textContent = `${userTickets.length} ${userTickets.length === 1 ? 'Ticket' : 'Tickets'}`;
    }

    if (userTickets.length === 0) {
      supportTicketsListBox.innerHTML = `
        <div style="text-align: center; padding: 48px 24px; color: var(--color-text-light); display: flex; flex-direction: column; align-items: center; justify-content: center;">
          <i data-lucide="clipboard-list" style="width: 38px; height: 38px; margin-bottom: 8px; opacity: 0.7;"></i>
          <p style="font-size: 0.95rem; font-weight: 600; margin-bottom: 4px; color: var(--color-primary);">No Active Support Tickets</p>
          <p style="font-size: 0.82rem; opacity: 0.8; max-width: 260px;">${currentUser && currentUser.role === 'customer' ? 'Submit a ticket on the right to register a support request.' : 'Please log in to view your dynamic service tickets or submit one as a guest.'}</p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    userTickets.forEach(ticket => {
      let statusBadgeClass = "badge-primary";
      if (ticket.status === 'Resolved') statusBadgeClass = "badge-accent";
      else if (ticket.status === 'In Progress') statusBadgeClass = "badge-gold";

      // Parse summary to separate model and text
      let displayModel = "Vindsol Heat Pump";
      let displayDesc = ticket.summary;
      if (ticket.summary.startsWith('[Model:')) {
        const parts = ticket.summary.match(/^\[Model:\s*([^\]]+)\]\s*(.*)$/);
        if (parts) {
          displayModel = parts[1];
          displayDesc = parts[2];
        }
      }

      const item = document.createElement('div');
      item.className = 'ticket-item-row';
      item.innerHTML = `
        <div class="ticket-row-header">
          <span class="ticket-row-id">${ticket.id}</span>
          <span class="badge ${statusBadgeClass}" style="font-size: 0.7rem; padding: 2px 10px;">${ticket.status}</span>
        </div>
        <div class="ticket-row-body">
          <p class="ticket-row-summary"><strong>${displayModel}:</strong> ${displayDesc}</p>
          <div class="ticket-row-meta">
            <span><i data-lucide="calendar" style="width:12px; height:12px; vertical-align:middle; margin-right:4px;"></i>${ticket.date}</span>
          </div>
        </div>
      `;
      supportTicketsListBox.appendChild(item);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // Handle support ticket submissions
  if (supportTicketForm) {
    supportTicketForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const customerName = document.getElementById('sup-name').value.trim();
      const email = document.getElementById('sup-email').value.trim();
      const phone = document.getElementById('sup-phone').value.trim();
      const model = document.getElementById('sup-model').value;
      const desc = document.getElementById('sup-desc').value.trim();

      const ticketId = `VIND-SUP-${Math.floor(100 + Math.random() * 900)}`;
      const newTicket = {
        id: ticketId,
        customer: `${customerName} (${email} / ${phone})`,
        summary: `[Model: ${model}] ${desc}`,
        date: new Date().toISOString().split('T')[0],
        status: "Open"
      };

      vindsolTicketsData.unshift(newTicket);
      saveTickets(vindsolTicketsData);
      renderAllViews();

      alert(`Support Request Logged! Ticket ID is #${ticketId}. A technician will contact you shortly.`);
      supportTicketForm.reset();
      
      // Auto switch back to dashboard if customer
      renderSupportDashboard();
    });
  }

  // ------------------------------------------------------------------------
  // 8D. ADMIN SUPPORT TICKETS MANAGER PANEL
  // ------------------------------------------------------------------------

  function renderAdminTicketsTable() {
    const totalTicketsEl = document.getElementById('admin-val-total-tickets');
    const openTicketsEl = document.getElementById('admin-val-open-tickets');
    const ipTicketsEl = document.getElementById('admin-val-ip-tickets');
    const resolvedTicketsEl = document.getElementById('admin-val-resolved-tickets');

    const total = vindsolTicketsData.length;
    const open = vindsolTicketsData.filter(t => t.status === 'Open').length;
    const ip = vindsolTicketsData.filter(t => t.status === 'In Progress').length;
    const resolved = vindsolTicketsData.filter(t => t.status === 'Resolved').length;

    if (totalTicketsEl) totalTicketsEl.textContent = total;
    if (openTicketsEl) openTicketsEl.textContent = open;
    if (ipTicketsEl) ipTicketsEl.textContent = ip;
    if (resolvedTicketsEl) resolvedTicketsEl.textContent = resolved;

    if (!adminTicketsTbody) return;
    adminTicketsTbody.innerHTML = '';

    if (vindsolTicketsData.length === 0) {
      adminTicketsTbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 48px; color: var(--color-text-light);">
            <i data-lucide="clipboard-x" style="width: 42px; height: 42px; margin-bottom: 8px; opacity: 0.6; display:inline-block;"></i>
            <p style="font-weight:700;">No support tickets found in system.</p>
          </td>
        </tr>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    vindsolTicketsData.forEach((ticket, idx) => {
      const tr = document.createElement('tr');

      let displayModel = "General Heat Pump Model";
      let displayDesc = ticket.summary;
      if (ticket.summary.startsWith('[Model:')) {
        const parts = ticket.summary.match(/^\[Model:\s*([^\]]+)\]\s*(.*)$/);
        if (parts) {
          displayModel = parts[1];
          displayDesc = parts[2];
        }
      }

      tr.innerHTML = `
        <td><strong style="color: var(--color-primary); font-family: var(--font-heading);">${ticket.id}</strong></td>
        <td style="font-weight:600;">${ticket.date}</td>
        <td>
          <strong style="color: var(--color-text-main);">${ticket.customer.split(' (')[0]}</strong>
          <span style="font-size: 0.78rem; color: var(--color-text-muted); display: block;">${ticket.customer.includes(' (') ? ticket.customer.substring(ticket.customer.indexOf('(')) : ''}</span>
        </td>
        <td style="font-size: 0.85rem; font-weight: 700; color: var(--color-primary);">${displayModel}</td>
        <td style="font-size: 0.85rem; max-width: 280px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${displayDesc}">${displayDesc}</td>
        <td>
          <select class="ticket-status-select" data-idx="${idx}" style="padding: 6px 12px; border-radius: 6px; border: 1.5px solid var(--color-border); font-family: inherit; font-size: 0.85rem; font-weight: 700; cursor: pointer; background:#FFFFFF;">
            <option value="Open" ${ticket.status === 'Open' ? 'selected' : ''}>Open</option>
            <option value="In Progress" ${ticket.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
            <option value="Resolved" ${ticket.status === 'Resolved' ? 'selected' : ''}>Resolved</option>
          </select>
        </td>
        <td style="text-align: right;">
          <button class="admin-action-icon-btn delete-ticket-btn" data-idx="${idx}" title="Delete Ticket" style="color: #DC2626; border-color: rgba(220, 38, 38, 0.2);"><i data-lucide="trash-2"></i></button>
        </td>
      `;
      adminTicketsTbody.appendChild(tr);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // Delete ticket event delegation
  document.addEventListener('click', (e) => {
    const deleteTicketBtn = e.target.closest('.delete-ticket-btn');
    if (deleteTicketBtn) {
      const idx = parseInt(deleteTicketBtn.getAttribute('data-idx'), 10);
      if (confirm(`Are you sure you want to delete support ticket #${vindsolTicketsData[idx].id}?`)) {
        vindsolTicketsData.splice(idx, 1);
        saveTickets(vindsolTicketsData);
        renderAllViews();
      }
    }
  });

  // Export tickets CSV action
  if (btnExportTicketsCsv) {
    btnExportTicketsCsv.addEventListener('click', () => {
      let csv = 'Ticket ID,Date Logged,Customer Details,Equipment Model,Issue Description,Status\r\n';
      vindsolTicketsData.forEach(t => {
        let displayModel = "General Heat Pump Model";
        let displayDesc = t.summary;
        if (t.summary.startsWith('[Model:')) {
          const parts = t.summary.match(/^\[Model:\s*([^\]]+)\]\s*(.*)$/);
          if (parts) {
            displayModel = parts[1];
            displayDesc = parts[2];
          }
        }
        csv += `"${t.id}","${t.date}","${t.customer.replace(/"/g, '""')}","${displayModel.replace(/"/g, '""')}","${displayDesc.replace(/"/g, '""')}","${t.status}"\r\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.setAttribute("download", `vindsol_support_tickets_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }

  // ------------------------------------------------------------------------
  // 9. MULTI-PAGE ROUTER (HOME, PRODUCTS, PROJECTS, ABOUT, CONTACT, ADMIN)
  // ------------------------------------------------------------------------
  const routes = ['home', 'products', 'projects', 'about', 'contact', 'admin', 'blog', 'support'];
  const navLinks = document.querySelectorAll('.nav-link');
  const routeBtns = document.querySelectorAll('.route-btn');
  const pageViews = document.querySelectorAll('.page-view');

  const customerNavbar = document.querySelector('.navbar');
  const topBar = document.querySelector('.top-bar');

  function navigateTo(routeName) {
    if (!routes.includes(routeName)) routeName = 'home';

    // Route Guard for Admin route
    if (routeName === 'admin' && (!currentUser || currentUser.role !== 'admin')) {
      if (authModal) authModal.classList.add('active');
      const errorMsg = document.getElementById('signin-error-msg');
      if (errorMsg) errorMsg.style.display = 'none';
      routeName = 'home';
      window.location.hash = 'home';
    }

    // Hide customer navbar & announcement bar on admin workspace to prevent duplicate headers
    if (customerNavbar) customerNavbar.style.display = (routeName === 'admin') ? 'none' : 'block';
    if (topBar) topBar.style.display = (routeName === 'admin') ? 'none' : 'block';
    const mapSection = document.querySelector('.map-section');
    if (mapSection) mapSection.style.display = (routeName === 'admin') ? 'none' : 'block';

    pageViews.forEach(view => {
      view.classList.remove('active');
    });

    const activeView = document.getElementById(`page-${routeName}`);
    if (activeView) {
      activeView.classList.add('active');
    }

    navLinks.forEach(link => {
      const linkRoute = link.getAttribute('data-route');
      link.classList.toggle('active', linkRoute === routeName);
    });

    if (routeName === 'blog') {
      renderBlogArticles('all', '');
    } else if (routeName === 'support') {
      renderSupportDashboard();
    } else if (routeName === 'admin') {
      renderAdminTicketsTable();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function handleHashChange() {
    const hash = window.location.hash.replace('#', '');
    navigateTo(hash || 'home');
  }

  window.addEventListener('hashchange', handleHashChange);

  routeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetRoute = btn.getAttribute('data-route');
      if (targetRoute) {
        window.location.hash = targetRoute;
      }
    });
  });

  // ------------------------------------------------------------------------
  // 10. HERO AUTO-SLIDER ENGINE
  // ------------------------------------------------------------------------
  const track = document.getElementById('hero-slides-track');
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.indicator-dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');

  let currentSlide = 0;
  const totalSlides = slides.length;
  let slideInterval = null;

  function goToSlide(index) {
    if (!track) return;
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;

    currentSlide = index;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;

    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentSlide);
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlide);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    slideInterval = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 5000);
  }

  function stopAutoSlide() {
    if (slideInterval) clearInterval(slideInterval);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentSlide - 1);
      startAutoSlide();
    });

    nextBtn.addEventListener('click', () => {
      goToSlide(currentSlide + 1);
      startAutoSlide();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const slideIdx = parseInt(e.currentTarget.getAttribute('data-slide'), 10);
      goToSlide(slideIdx);
      startAutoSlide();
    });
  });

  const heroSection = document.getElementById('hero');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', stopAutoSlide);
    heroSection.addEventListener('mouseleave', startAutoSlide);
  }

  startAutoSlide();

  // ------------------------------------------------------------------------
  // 11. PRODUCT CATALOG FILTER TABS & INITIALIZATION (4 MAIN CATEGORIES)
  // ------------------------------------------------------------------------
  const subFilterBar = document.getElementById('sub-filter-bar');

  const subCategoriesMap = {
    air_source: [
      { id: 'all_air_source', label: 'All Air Source' },
      { id: 'dhw', label: '1. Domestic Hot Water (DHW)' },
      { id: 'commercial_industrial', label: '2. Commercial & Industrial' },
      { id: 'pool', label: '3. Swimming Pool Heat Pumps' },
      { id: 'spa_pool', label: '4. Spa and Pool Heat Pumps' }
    ],
    thermodynamics: [
      { id: 'all_thermo', label: 'All Thermodynamics' },
      { id: 'all_in_one_thermo', label: 'All-in-one Thermodynamics Solar Heat Pump' },
      { id: 'commercial_thermo', label: 'Commercial Thermodynamic Solar Heat Pumps' }
    ],
    glass_lined_tank: [
      { id: 'all_tanks', label: 'All Glass Lined Tanks' },
      { id: 'residential_tank', label: 'Domestic Buffer Tanks (200L-1000L)' },
      { id: 'commercial_tank', label: 'Commercial Heavy Vessels (2000L-5000L)' }
    ],
    safety_accessories: [
      { id: 'all_safety', label: 'All Safety Accessories' },
      { id: 'vacuum_relief', label: 'Vacuum Relief Valve' },
      { id: 'tp_relief', label: 'Temperature & Pressure Relief Valve' }
    ]
  };

  let currentMainFilter = 'all';
  let currentSubFilter = 'all';

  let currentTrendFilter = 'all';

  function applyProductFilters() {
    let filtered = vindsolProductsData;

    if (currentTrendFilter === 'bestseller') {
      filtered = filtered.filter(p => p.id === 'doc-1' || p.id === 'doc-8' || p.id === 'doc-10');
    } else if (currentTrendFilter === 'solar') {
      filtered = filtered.filter(p => p.mainCategory === 'thermodynamics');
    } else if (currentTrendFilter === 'resort') {
      filtered = filtered.filter(p => p.subCategory === 'pool' || p.subCategory === 'spa_pool' || p.subCategory === 'commercial_industrial');
    }

    if (currentMainFilter !== 'all') {
      filtered = filtered.filter(p => p.mainCategory === currentMainFilter || p.category === currentMainFilter);
      if (currentSubFilter && !currentSubFilter.startsWith('all_')) {
        filtered = filtered.filter(p => p.subCategory === currentSubFilter);
      }
    }

    renderDocCards(catalogDocsGrid, filtered, true);
  }

  function renderSubFilterPills(mainCategory) {
    if (!subFilterBar) return;
    const subCats = subCategoriesMap[mainCategory];
    if (!subCats || subCats.length === 0) {
      subFilterBar.style.display = 'none';
      subFilterBar.innerHTML = '';
      currentSubFilter = 'all';
      return;
    }

    subFilterBar.style.display = 'flex';
    subFilterBar.innerHTML = '';

    subCats.forEach((sub, index) => {
      const btn = document.createElement('button');
      btn.className = `sub-filter-btn ${index === 0 ? 'active' : ''}`;
      btn.setAttribute('data-subfilter', sub.id);
      btn.textContent = sub.label;
      btn.addEventListener('click', (e) => {
        subFilterBar.querySelectorAll('.sub-filter-btn').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        currentSubFilter = sub.id;
        applyProductFilters();
      });
      subFilterBar.appendChild(btn);
    });

    currentSubFilter = subCats[0].id;
  }

  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');

      currentMainFilter = e.currentTarget.getAttribute('data-filter');
      renderSubFilterPills(currentMainFilter);
      applyProductFilters();
    });
  });

  // PRODUCTS PAGE INNOVATIVE MARKET TREND FILTER PILLS
  const homeTrendBtns = document.querySelectorAll('.home-trend-btn');

  homeTrendBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      homeTrendBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTrendFilter = btn.getAttribute('data-trend') || 'all';
      applyProductFilters();
    });
  });

  // PARTNER SECTION VIDEO SHOWCASE TAB SWITCHER (NATIVE MP4 TITLE CARD & YOUTUBE FEEDS)
  const ytVideoBtns = document.querySelectorAll('.yt-video-tab-btn');
  const partnerNativeVideo = document.getElementById('partner-native-video');
  const partnerYtIframe = document.getElementById('partner-yt-iframe');

  ytVideoBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      ytVideoBtns.forEach(b => {
        b.classList.remove('active');
        b.style.background = '#FFFFFF';
        b.style.borderColor = '#D1E7DD';
        b.style.color = '#334155';
      });
      btn.classList.add('active');
      btn.style.background = '#0E5C36';
      btn.style.borderColor = '#0E5C36';
      btn.style.color = '#FFFFFF';

      const videoType = btn.getAttribute('data-video-type');

      if (videoType === 'native') {
        if (partnerYtIframe) partnerYtIframe.style.display = 'none';
        if (partnerNativeVideo) {
          partnerNativeVideo.style.display = 'block';
          partnerNativeVideo.play().catch(() => {});
        }
      } else {
        if (partnerNativeVideo) {
          partnerNativeVideo.pause();
          partnerNativeVideo.style.display = 'none';
        }
        const ytId = btn.getAttribute('data-yt-id');
        if (partnerYtIframe && ytId) {
          partnerYtIframe.src = `https://www.youtube.com/embed/${ytId}?rel=0&autoplay=1`;
          partnerYtIframe.style.display = 'block';
        }
      }
    });
  });

  // SITEWIDE VIDEO LIGHTBOX MODAL HANDLERS
  const videoModalOverlay = document.getElementById('video-modal-overlay');
  const closeVideoModalBtn = document.getElementById('close-video-modal-btn');
  const modalVideoPlayer = document.getElementById('modal-title-card-video');
  const modalVideoContactBtn = document.getElementById('modal-video-contact-btn');
  const openVideoBtns = document.querySelectorAll('.open-video-modal-btn');

  openVideoBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (videoModalOverlay) {
        videoModalOverlay.classList.add('active');
        if (modalVideoPlayer) {
          modalVideoPlayer.play().catch(() => {});
        }
        if (window.lucide) window.lucide.createIcons();
      }
    });
  });

  if (closeVideoModalBtn && videoModalOverlay) {
    closeVideoModalBtn.addEventListener('click', () => {
      videoModalOverlay.classList.remove('active');
      if (modalVideoPlayer) modalVideoPlayer.pause();
    });

    videoModalOverlay.addEventListener('click', (e) => {
      if (e.target === videoModalOverlay) {
        videoModalOverlay.classList.remove('active');
        if (modalVideoPlayer) modalVideoPlayer.pause();
      }
    });
  }

  if (modalVideoContactBtn && videoModalOverlay) {
    modalVideoContactBtn.addEventListener('click', () => {
      videoModalOverlay.classList.remove('active');
      if (modalVideoPlayer) modalVideoPlayer.pause();
    });
  }

  function renderAllViews() {
    applyProductFilters();
    populateQuoteProductDropdown();
    renderAdminInquiriesTable();
    renderAdminCatalogTable();
    renderBlogArticles('all', '');
    renderSupportDashboard();
    renderAdminTicketsTable();
  }

  // ------------------------------------------------------------------------
  // 12. SWIMMING POOL CALCULATOR & SELECTION APP ENGINES
  // ------------------------------------------------------------------------
  const poolCalcModal = document.getElementById('pool-calc-modal-overlay');
  const closePoolCalcBtn = document.getElementById('close-pool-calc-modal-btn');
  const openPoolCalcNavBtn = document.getElementById('open-pool-calc-nav-btn');
  const footerPoolCalcLink = document.getElementById('footer-pool-calc-link');

  const poolLengthIn = document.getElementById('pool-calc-length');
  const poolWidthIn = document.getElementById('pool-calc-width');
  const poolDepthIn = document.getElementById('pool-calc-depth');
  const poolTempIn = document.getElementById('pool-calc-target-temp');

  const resPoolVol = document.getElementById('res-pool-volume');
  const resPoolKw = document.getElementById('res-pool-kw');
  const resPoolModel = document.getElementById('res-pool-model');
  const poolCalcQuoteBtn = document.getElementById('pool-calc-quote-btn');

  function updatePoolCalc() {
    if (!poolLengthIn || !poolWidthIn || !poolDepthIn || !resPoolVol) return;
    const l = parseFloat(poolLengthIn.value) || 10;
    const w = parseFloat(poolWidthIn.value) || 5;
    const d = parseFloat(poolDepthIn.value) || 1.5;
    const targetT = parseFloat(poolTempIn.value) || 28;

    const volumeLiters = Math.round(l * w * d * 1000);
    const deltaT = Math.max(targetT - 18, 5);
    const reqKw = Math.round(((volumeLiters / 1000) * deltaT * 1.163 / 18) * 10) / 10;

    resPoolVol.textContent = `${volumeLiters.toLocaleString('en-IN')} Liters`;
    resPoolKw.textContent = `${reqKw} kW`;

    if (reqKw <= 15) {
      resPoolModel.textContent = "Vindsol VCSP-150 Titanium Pool Heat Pump (15 kW)";
    } else if (reqKw <= 28) {
      resPoolModel.textContent = "Vindsol VCSP-250 Titanium Pool Heat Pump (25 kW)";
    } else if (reqKw <= 45) {
      resPoolModel.textContent = "Vindsol VCSP-350 Titanium Commercial Pool Unit (35 kW)";
    } else {
      resPoolModel.textContent = "Vindsol Multi-Module VCSP Titanium Pool Array (60+ kW)";
    }
  }

  [poolLengthIn, poolWidthIn, poolDepthIn, poolTempIn].forEach(input => {
    if (input) input.addEventListener('input', updatePoolCalc);
  });

  if (openPoolCalcNavBtn) openPoolCalcNavBtn.addEventListener('click', () => {
    if (poolCalcModal) poolCalcModal.classList.add('active');
    updatePoolCalc();
    if (window.lucide) window.lucide.createIcons();
  });
  if (footerPoolCalcLink) footerPoolCalcLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (poolCalcModal) poolCalcModal.classList.add('active');
    updatePoolCalc();
    if (window.lucide) window.lucide.createIcons();
  });
  if (closePoolCalcBtn) closePoolCalcBtn.addEventListener('click', () => {
    if (poolCalcModal) poolCalcModal.classList.remove('active');
  });
  if (poolCalcQuoteBtn) poolCalcQuoteBtn.addEventListener('click', () => {
    if (poolCalcModal) poolCalcModal.classList.remove('active');
    openQuoteWizard('doc-7');
  });

  // ------------------------------------------------------------------------
  // 13. FAQ ACCORDION ENGINE
  // ------------------------------------------------------------------------
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.parentElement;
      const content = trigger.nextElementSibling;
      const icon = trigger.querySelector('[data-lucide="chevron-down"]');
      
      const isOpen = parent.classList.contains('active');
      
      // Close other active FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        const c = item.querySelector('.faq-content');
        if (c) {
          c.style.maxHeight = null;
        }
        const ic = item.querySelector('[data-lucide="chevron-down"]');
        if (ic) ic.style.transform = 'rotate(0deg)';
      });
      
      if (!isOpen) {
        parent.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 20 + 'px';
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });

  renderAllViews();
  handleHashChange();
});
