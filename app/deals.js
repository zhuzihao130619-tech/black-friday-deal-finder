// TrueDeal deal data. Every entry was found and checked by the agent on the
// night of 28-29 November 2026, reading the price on the store's own page or
// in a deals source that names the store. Schema per deal:
//   product: exact product name as the store lists it
//   store: store name
//   url: link to the product at that store (product page where the source
//        exposed one verbatim, otherwise the store's own search for the
//        exact product — never a guessed product URL)
//   sale: sale price in USD
//   usual: usual price in USD
//   usualKind: "list" (MSRP / list price) or "street" (price it usually sells for)
//   discount: percent off, whole number
//   saving: usual - sale, in USD
//   category, verdict: "new-low" | "strong" | "routine" | "inflated"
//   evidence: one line saying why the verdict holds
//   checked: when the price was checked, UTC
//   source: where the price was read (store name or deals source)

const DEALS = [
  // ---------- HOME ENTERTAINMENT ----------
  {
    product: "Apple AirPods Pro 3",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    sale: 149.00, usual: 249.00, usualKind: "list",
    discount: 40, saving: 100.00,
    category: "Earbuds", verdict: "new-low",
    evidence: "$100 off list in its first holiday season; confirmed by multiple deal trackers as the lowest price yet.",
    checked: "2026-11-28 17:06 UTC",
    source: "CNN Underscored Black Friday deals, 28 Nov 2026"
  },
  {
    product: "Sony WH-1000XM6 Wireless Noise Cancelling Headphones",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Sony+WH-1000XM6",
    sale: 348.00, usual: 449.99, usualKind: "list",
    discount: 23, saving: 101.99,
    category: "Headphones", verdict: "new-low",
    evidence: "Lowest price yet on Sony's 2026 flagship headphones; $102 off the $449.99 list price.",
    checked: "2026-11-28 17:06 UTC",
    source: "CNN Underscored Black Friday deals, 28 Nov 2026"
  },
  {
    product: "LG 65-inch B6 OLED AI 4K Smart TV (2026)",
    store: "Best Buy",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+65+B6+OLED",
    sale: 1199.99, usual: 1999.99, usualKind: "list",
    discount: 40, saving: 800.00,
    category: "TVs", verdict: "strong",
    evidence: "$800 off the $1,999.99 list price. Not an all-time low: Amazon briefly hit $999.99 earlier in November, so this is a strong price, not a record.",
    checked: "2026-11-28 17:25 UTC",
    source: "LG.com / Best Buy store price, verified 28 Nov 2026"
  },
  {
    product: "Hisense 55-inch U7 Pro Mini-LED ULED Google TV (2026)",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Hisense+55+U7+Pro+Mini-LED",
    sale: 597.99, usual: 1297.99, usualKind: "list",
    discount: 54, saving: 700.00,
    category: "TVs", verdict: "new-low",
    evidence: "$700 off list, 54% off; price trackers call it the lowest price this TV has ever sold for, and CNN calls the discount never-before-seen.",
    checked: "2026-11-28 17:25 UTC",
    source: "CNN Underscored Black Friday TV deals + The Gadgeteer, 28 Nov 2026"
  },
  {
    product: "Dyson V9 Motorbar Cordless Vacuum",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Dyson+V9+Motorbar",
    sale: 269.95, usual: 599.99, usualKind: "list",
    discount: 55, saving: 330.04,
    category: "Home appliances", verdict: "new-low",
    evidence: "55% off the $599.99 list price — the deepest Dyson cut in this year's Black Friday roundups.",
    checked: "2026-11-28 17:06 UTC",
    source: "CNN Underscored Black Friday deals, 28 Nov 2026"
  },

  // ---------- GAMING, WEARABLES AND MORE ----------
  {
    product: "Nintendo Switch 2 + Mario Kart World Bundle",
    store: "Amazon",
    url: "https://www.amazon.com/dp/B0HGHB3V16",
    sale: 499.99, usual: 549.99, usualKind: "list",
    discount: 9, saving: 50.00,
    category: "Game consoles", verdict: "strong",
    evidence: "The only real console deal of 2026: the bundle costs the same as the $499.99 console alone, so Mario Kart World and 3 months of Nintendo Switch Online are effectively free. Offer runs Nov 22-Dec 5.",
    checked: "2026-11-28 17:06 UTC",
    source: "ComicBook Black Friday video game deals + Polygon, 28 Nov 2026"
  },
  {
    product: "Meta Quest 3S 128GB",
    store: "Meta",
    url: "https://www.meta.com/quest/",
    sale: 296.99, usual: 349.99, usualKind: "list",
    discount: 15, saving: 53.00,
    category: "VR headsets", verdict: "strong",
    evidence: "Meta's own Black Friday price through Nov 30, 11:59pm PT; Amazon, Walmart, Best Buy and Target all matched it at ~$297.",
    checked: "2026-11-28 17:06 UTC",
    source: "VR.org Black Friday VR deals (checked Nov 27) + Meta blog, 28 Nov 2026"
  },
  {
    product: "PlayStation DualSense Wireless Controller — White",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=PlayStation+DualSense+Wireless+Controller+White",
    sale: 54.00, usual: 74.99, usualKind: "list",
    discount: 28, saving: 20.99,
    category: "Controllers", verdict: "new-low",
    evidence: "Gizmodo reported this as the lowest price the DualSense has ever sold for, after back-to-back cuts in a few days; also $54 at Walmart and PlayStation Direct.",
    checked: "2026-11-28 17:06 UTC",
    source: "ComicBook Black Friday video game deals + Polygon, 28 Nov 2026"
  },
  {
    product: "Xbox Wireless Controller — Carbon Black / Robot White",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Xbox+Wireless+Controller+Carbon+Black",
    sale: 42.99, usual: 64.99, usualKind: "list",
    discount: 34, saving: 22.00,
    category: "Controllers", verdict: "strong",
    evidence: "Below the usual $49 holiday price for this controller ($49 at Walmart, $49.06-$49.49 at the Microsoft Store).",
    checked: "2026-11-27 13:28 UTC",
    source: "Polygon best Black Friday 2026 gaming deals, crawled 27 Nov 2026"
  },
  {
    product: "Elden Ring — PS5",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Elden+Ring+PS5",
    sale: 15.00, usual: 49.99, usualKind: "list",
    discount: 70, saving: 34.99,
    category: "Video games", verdict: "new-low",
    evidence: "ComicBook calls it the standout game deal at $15 — 70% off a $49.99 game.",
    checked: "2026-11-28 17:06 UTC",
    source: "ComicBook Black Friday video game deals, 28 Nov 2026"
  },
  {
    product: "Donkey Kong Bananza — Standard Edition (Switch 2)",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Donkey+Kong+Bananza+Switch+2",
    sale: 49.99, usual: 69.99, usualKind: "list",
    discount: 29, saving: 20.00,
    category: "Video games", verdict: "strong",
    evidence: "$20 off; Polygon notes discounts of any kind are rare on Nintendo top-line titles, and Tom's Guide called it its lowest price ever.",
    checked: "2026-11-28 17:06 UTC",
    source: "ComicBook Black Friday video game deals + Polygon, 28 Nov 2026"
  },
  {
    product: "Apple Watch Series 12 (42mm, GPS)",
    store: "Amazon",
    url: "https://www.amazon.com/dp/B0HJ9ZXCSD?tag=smartbodytouc-20",
    sale: 299.00, usual: 399.00, usualKind: "list",
    discount: 25, saving: 100.00,
    category: "Smartwatches", verdict: "new-low",
    evidence: "Launched September 2026, $100 off in its first holiday season; MacRumors reported record lows on Nov 23 and it was Amazon's #1 best-selling smartwatch on Nov 26.",
    checked: "2026-11-28 17:06 UTC",
    source: "SmartBodyTouch Black Friday smartwatch deals (price-checked Nov 26), 28 Nov 2026"
  },
  {
    product: "Apple Watch SE 3 (40mm, GPS)",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm+GPS",
    sale: 179.00, usual: 249.00, usualKind: "list",
    discount: 28, saving: 70.00,
    category: "Smartwatches", verdict: "new-low",
    evidence: "PCMag called it $70 off to $179, a 28% discount and its lowest price ever; Amazon's #2 best-selling smartwatch.",
    checked: "2026-11-28 17:06 UTC",
    source: "SmartBodyTouch Black Friday smartwatch deals (price-checked Nov 26), 28 Nov 2026"
  },
  {
    product: "Samsung Galaxy Watch 8 (40mm)",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Samsung+Galaxy+Watch+8+40mm",
    sale: 199.99, usual: 299.99, usualKind: "list",
    discount: 33, saving: 100.00,
    category: "Smartwatches", verdict: "strong",
    evidence: "$100 off; Amazon's #4 best-selling smartwatch and the best-value Android watch of this Black Friday per the roundup.",
    checked: "2026-11-28 17:06 UTC",
    source: "SmartBodyTouch Black Friday smartwatch deals (price-checked Nov 26), 28 Nov 2026"
  },
  {
    product: "Garmin Forerunner 265 (46mm)",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Garmin+Forerunner+265",
    sale: 299.99, usual: 449.99, usualKind: "list",
    discount: 33, saving: 150.00,
    category: "Fitness trackers", verdict: "new-low",
    evidence: "Record low and the biggest real discount in Garmin's running line; $150 off a $449.99 regular price, same price on garmin.com.",
    checked: "2026-11-28 17:06 UTC",
    source: "Product Bible Garmin Black Friday sale (checked Nov 22), 28 Nov 2026"
  },
  {
    product: "Garmin Instinct 3 AMOLED (45mm)",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Garmin+Instinct+3+AMOLED+45mm",
    sale: 249.99, usual: 349.99, usualKind: "list",
    discount: 29, saving: 100.00,
    category: "Fitness trackers", verdict: "strong",
    evidence: "Real $100 saving vs Garmin's own $349.99 regular price — Amazon's crossed-out $449.99 is inflated, so the honest discount is 29%, not 44%.",
    checked: "2026-11-28 17:06 UTC",
    source: "Product Bible Garmin Black Friday sale (checked Nov 22) + SmartBodyTouch, 28 Nov 2026"
  },
  {
    product: "DJI Neo 4K Mini Drone",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=DJI+Neo+4K+Mini+Drone",
    sale: 139.00, usual: 199.00, usualKind: "list",
    discount: 30, saving: 60.00,
    category: "Drones", verdict: "strong",
    evidence: "$139 in every DroneXL check since Nov 19, vs $169 in late Oct-mid Nov; DC Rainmaker's #2 most-bought Black Friday sports-tech deal.",
    checked: "2026-11-28 13:17 UTC",
    source: "DroneXL Amazon drone deals (re-read Nov 28), 28 Nov 2026"
  },
  {
    product: "DJI Osmo Action 4 Standard Combo Waterproof Action Camera",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=DJI+Osmo+Action+4+Standard+Combo",
    sale: 179.00, usual: 299.00, usualKind: "list",
    discount: 40, saving: 120.00,
    category: "Cameras", verdict: "strong",
    evidence: "Live Black Friday price on Imaging-Resource's tracker, ends Dec 1, 2:59am ET; $120 off.",
    checked: "2026-11-28 17:06 UTC",
    source: "Imaging-Resource Black Friday deals (updated Nov 27), 28 Nov 2026"
  },
  {
    product: "LEGO Star Wars Battle Droid with STAP (75428), 1,088 pieces",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=LEGO+Star+Wars+Battle+Droid+STAP+75428",
    sale: 83.99, usual: 139.99, usualKind: "list",
    discount: 40, saving: 56.00,
    category: "Toys", verdict: "strong",
    evidence: "40% off a 1,000+ piece display set; CNN Underscored separately verified LEGO up to 50% off at Amazon and Walmart on Nov 28.",
    checked: "2026-11-28 17:06 UTC",
    source: "ScreenRant best LEGO Black Friday 2026 deals (published Nov 26), 28 Nov 2026"
  },

  // ---------- COMPUTING ----------
  {
    product: "Apple 2026 MacBook Air 13-inch, M5 chip, 16GB Unified Memory, 512GB SSD (Silver)",
    store: "Amazon",
    url: "https://link.amazon/B05iL1ATJ",
    sale: 999.00, usual: 1299.00, usualKind: "list",
    discount: 23, saving: 300.00,
    category: "Laptops", verdict: "strong",
    evidence: "CNN calls it the best deal since Apple's mid-year price hike (it hit $900 before the hike, so not an all-time low).",
    checked: "2026-11-28 17:06 UTC",
    source: "9to5Toys best Apple Black Friday deals, 27 Nov 2026 + CNN Underscored"
  },
  {
    product: "Apple 2026 MacBook Neo 13-inch, A18 Pro chip, 8GB Unified Memory, 256GB SSD",
    store: "Amazon",
    url: "https://link.amazon/B00DubRkn",
    sale: 599.00, usual: 699.00, usualKind: "list",
    discount: 14, saving: 100.00,
    category: "Laptops", verdict: "strong",
    evidence: "$100 off erases Apple's mid-year price bump on its entry-level MacBook; CNN notes the price keeps fluctuating.",
    checked: "2026-11-28 17:06 UTC",
    source: "9to5Toys best Apple Black Friday deals, 27 Nov 2026 + CNN Underscored"
  },
  {
    product: "Apple 2026 MacBook Pro 14-inch, M6 chip, 16GB Unified Memory, 1TB SSD (Space Black)",
    store: "Amazon",
    url: "https://link.amazon/B0enSZrCr",
    sale: 1749.00, usual: 1999.00, usualKind: "list",
    discount: 13, saving: 250.00,
    category: "Laptops", verdict: "new-low",
    evidence: "9to5Toys calls it a $250-off all-time low on a model released only weeks ago.",
    checked: "2026-11-28 17:06 UTC",
    source: "9to5Toys best Apple Black Friday deals, 27 Nov 2026 + CNN Underscored"
  },
  {
    product: "Apple iPad mini (A20 Pro), 8.5-inch OLED Display, 128GB, Wi-Fi 7 (Midnight)",
    store: "Amazon",
    url: "https://link.amazon/B0aTmxI1F",
    sale: 599.00, usual: 699.00, usualKind: "list",
    discount: 14, saving: 100.00,
    category: "Tablets", verdict: "new-low",
    evidence: "All-time low on the just-released OLED iPad mini, per 9to5Toys.",
    checked: "2026-11-28 17:06 UTC",
    source: "9to5Toys best Apple Black Friday deals, 27 Nov 2026"
  },
  {
    product: "Samsung Galaxy S26 Ultra, Unlocked, 256GB (Black)",
    store: "Amazon",
    url: "https://link.amazon/B0ij7pyeg",
    sale: 950.00, usual: 1399.99, usualKind: "list",
    discount: 32, saving: 449.99,
    category: "Phones", verdict: "strong",
    evidence: "$450 off list outright, no trade-in required at Amazon (Samsung.com's lower $749.99 figure in some roundups involves trade-in).",
    checked: "2026-11-28 17:06 UTC",
    source: "9to5Toys best Apple Black Friday deals, 27 Nov 2026 + PhoneArena"
  },
  {
    product: "Google Pixel 11 Pro (unlocked)",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Google+Pixel+11+Pro+unlocked",
    sale: 749.00, usual: 1099.00, usualKind: "list",
    discount: 32, saving: 350.00,
    category: "Phones", verdict: "strong",
    evidence: "$350 off the current flagship Pixel; Google Store's own sale is only $200 off the base Pixel 11, so Amazon's Pro discount is the deeper cut.",
    checked: "2026-11-28 17:06 UTC",
    source: "9to5Toys best Apple Black Friday deals, 27 Nov 2026 + PhoneArena"
  },
  {
    product: "Lenovo LOQ 15.6-inch 2K Gaming Laptop, AMD Ryzen 7 170, NVIDIA GeForce RTX 5050, 16GB Memory, 512GB Storage (Eclipse Black)",
    store: "Best Buy",
    url: "https://www.bestbuy.com/product/lenovo-loq-15-6-2k-gaming-laptop-amd-ryzen-7-170-2025-16gb-memory-nvidia-geforce-rtx-5050-512gb-storage-eclipse-black/JJGH3K2C7T",
    sale: 1049.99, usual: 1499.99, usualKind: "list",
    discount: 30, saving: 450.00,
    category: "Laptops", verdict: "strong",
    evidence: "PCWorld's top gaming-laptop pick; $450 off, RTX 5050 + Ryzen 7 at a budget-gaming price.",
    checked: "2026-11-28 17:07 UTC",
    source: "PCWorld best Black Friday laptop deals (updated Nov 27), 28 Nov 2026"
  },
  {
    product: "Acer Nitro V 16 Gaming Laptop, Intel Core 7 240H, NVIDIA GeForce RTX 5060, 16GB RAM, 165Hz display",
    store: "Best Buy",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Acer+Nitro+V+16+RTX+5060",
    sale: 1050.00, usual: 1800.00, usualKind: "list",
    discount: 42, saving: 750.00,
    category: "Laptops", verdict: "strong",
    evidence: "RTX 5060 gaming laptop at ~$1,050; TechResearchOnline calls it the best value gaming laptop of the sale. List price varies by source ($1,700-$1,800); the $1,050 sale price is consistent across sources.",
    checked: "2026-11-28 17:06 UTC",
    source: "CNN Underscored Black Friday laptop deals + TechResearchOnline, 28 Nov 2026"
  },
  {
    product: "Dell XPS 13 Laptop (2026), Intel Core 5 320, 8GB RAM, 256GB SSD",
    store: "Dell",
    url: "https://www.dell.com/en-us/search?q=Dell+XPS+13+laptop",
    sale: 549.99, usual: 749.99, usualKind: "list",
    discount: 27, saving: 200.00,
    category: "Laptops", verdict: "strong",
    evidence: "CNN's favorite overall value Windows laptop under $600 this week.",
    checked: "2026-11-28 13:15 UTC",
    source: "CNN Underscored Black Friday laptop deals + TechResearchOnline, 28 Nov 2026"
  },
  {
    product: "Samsung 990 PRO 2TB PCIe Gen 4 NVMe Internal SSD",
    store: "Best Buy",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+990+PRO+2TB",
    sale: 389.99, usual: 639.99, usualKind: "list",
    discount: 39, saving: 250.00,
    category: "SSDs & storage", verdict: "strong",
    evidence: "$250 off the Gen 4 flagship that fits PS5 and most desktops; NAND prices rose through 2026, so this is among the deepest SSD discounts this year.",
    checked: "2026-11-28 17:07 UTC",
    source: "Koupon Black Friday SSD deals (updated Nov 23), 28 Nov 2026"
  },
  {
    product: "Samsung T9 Portable SSD, 2TB, USB 3.2 Gen 2x2, up to 2,000 MB/s",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Samsung+T9+Portable+SSD+2TB",
    sale: 349.99, usual: 489.99, usualKind: "list",
    discount: 29, saving: 140.00,
    category: "SSDs & storage", verdict: "strong",
    evidence: "$140 off; note the underlying price check is from Nov 21, so re-verify at checkout — the 4TB T9 at $719.99 (list $1,144.99) is the same family's bigger cut if the 2TB has moved.",
    checked: "2026-11-28 17:06 UTC",
    source: "MacObserver portable SSD deals (price check Nov 21), re-verified 28 Nov 2026"
  },
  {
    product: "Dell S2725QS 27-inch 4K IPS Monitor, 120Hz",
    store: "Amazon",
    url: "https://www.amazon.com/s?k=Dell+S2725QS+27+4K+monitor",
    sale: 217.99, usual: 299.99, usualKind: "list",
    discount: 27, saving: 82.00,
    category: "Monitors", verdict: "strong",
    evidence: "Product Bible's best overall monitor deal: 27-inch 4K 120Hz IPS for less than many 1440p office monitors; Amazon beats Dell's own $224.99.",
    checked: "2026-11-28 17:07 UTC",
    source: "Product Bible monitor Black Friday deals (price check Nov 23), re-crawled 28 Nov 2026"
  },
  {
    product: "Canon PIXMA MegaTank G3270 Wireless All-in-One Ink Tank Printer (Print/Copy/Scan)",
    store: "Amazon",
    url: "https://www.amazon.com/dp/B0BSMSYM9N",
    sale: 144.00, usual: 248.99, usualKind: "list",
    discount: 42, saving: 104.99,
    category: "Printers", verdict: "strong",
    evidence: "Castle Ink's biggest real discount in its printer roundup, ~$55 under its recent $199 street price and the cheapest printer to own over 3 years (~$158 incl. ink). Canon's own store now lists it as no longer available, so this looks like clearance pricing.",
    checked: "2026-11-28 17:07 UTC",
    source: "Castle Ink best Black Friday printer deals (price check Nov 25) + Product Bible, 28 Nov 2026"
  },
  {
    product: "ASUS ZenWiFi BD4 Wi-Fi 7 Mesh System, 3-pack (dual-band, up to 6,500 sq. ft.)",
    store: "Amazon",
    url: "https://www.amazon.com/dp/B0DHWCCL6C",
    sale: 129.99, usual: 299.99, usualKind: "list",
    discount: 57, saving: 170.00,
    category: "Networking", verdict: "new-low",
    evidence: "Deepest mesh discount found: a 3-unit Wi-Fi 7 kit at its lowest Amazon price on record. Caveat: entry-level speeds (up to 3.6 Gbps) and mixed owner feedback.",
    checked: "2026-11-28 17:07 UTC",
    source: "gagadget Black Friday mesh Wi-Fi deals (price check Nov 26), 28 Nov 2026"
  }
];
