import {
  BusinessCategory,
  OwnerDetailItem,
  PhotoShotItem,
  VideoShotItem,
  FinalCheckItem,
} from '../types';

export const BUSINESS_CATEGORIES: {
  category: BusinessCategory;
  icon: string;
  label: string;
  tagline: string;
}[] = [
  { category: 'Restaurant', icon: '🍽️', label: 'Restaurant', tagline: 'Dining, kitchen prep, sizzlers & bar' },
  { category: 'Cafe', icon: '☕', label: 'Cafe', tagline: 'Coffee craft, snacks, cozy vibes & aesthetics' },
  { category: 'Food Cart', icon: '🍔', label: 'Food Cart', tagline: 'Street food, live frying, fast action & crowds' },
  { category: 'Clothing Store', icon: '👗', label: 'Clothing Store', tagline: 'Apparel, fabric closeups, racks & try-ons' },
  { category: 'Salon', icon: '✂️', label: 'Salon', tagline: 'Hair styling, grooming, equipment & client care' },
  { category: 'Beauty', icon: '💄', label: 'Beauty & Spa', tagline: 'Skincare, makeup, treatments & relaxation' },
  { category: 'Property', icon: '🏠', label: 'Property / Real Estate', tagline: 'Architecture, interiors, balcony views & spaces' },
  { category: 'Grocery Store', icon: '🛒', label: 'Grocery / Mart', tagline: 'Fresh produce, stocked aisles & daily deals' },
  { category: 'Electronics', icon: '📱', label: 'Electronics & Mobiles', tagline: 'Gadgets, unboxings, accessories & displays' },
  { category: 'Automobile', icon: '🚗', label: 'Automobile / Detailing', tagline: 'Car washes, ceramic coating & showroom floor' },
  { category: 'Other', icon: '🛍️', label: 'Other Retail / Services', tagline: 'Custom store promotion and service showcase' },
];

export const DEFAULT_OWNER_DETAILS: Omit<OwnerDetailItem, 'id' | 'isCollected' | 'value'>[] = [
  { label: 'Exact business name', description: 'Official registered and brand name on signboard' },
  { label: 'Exact address', description: 'Full physical location with shop/unit number' },
  { label: 'Nearby landmark', description: 'Popular spot nearby to help audience locate easily' },
  { label: 'Opening time', description: 'Morning/noon opening hours' },
  { label: 'Closing time', description: 'Night closing & last order time' },
  { label: 'Contact number', description: 'Customer inquiry / reservation phone' },
  { label: 'WhatsApp number', description: 'Order / catalog chat number' },
  { label: 'Instagram username', description: 'Exact handle for tagging in reels & stories' },
  { label: 'Best-selling items', description: 'Top 2-3 items customers order most' },
  { label: 'Signature/special item', description: 'Unique hero dish/product only available here' },
  { label: 'Item prices', description: 'Price range and key hero item price tags' },
  { label: 'Offers', description: 'Current ongoing promotional discount or scheme' },
  { label: 'Combos', description: 'Value meal packs or bundled item sets' },
  { label: 'Discounts', description: 'Student/weekday/first-time customer discounts' },
  { label: 'Dine-in availability', description: 'Seating capacity and air conditioning' },
  { label: 'Takeaway availability', description: 'Self pickup packaging and parcel charges' },
  { label: 'Delivery availability', description: 'Zomato / Swiggy / direct store delivery' },
  { label: 'Payment options', description: 'UPI, cash, credit/debit cards accepted' },
  { label: 'Parking availability', description: 'Valet, 2-wheeler, or 4-wheeler roadside parking' },
  { label: 'Any special information', description: 'Pure veg, Jain available, pet friendly, live music' },
  { label: "Owner's preferred promotion points", description: 'Key message the owner wants highlighted in reel' },
];

export function generateDefaultOwnerDetails(): OwnerDetailItem[] {
  return DEFAULT_OWNER_DETAILS.map((item, index) => ({
    id: `owner_detail_${index + 1}`,
    label: item.label,
    description: item.description,
    isCollected: false,
    value: '',
  }));
}

export function generatePhotoChecklist(category: BusinessCategory): PhotoShotItem[] {
  const universalPhotos: Omit<PhotoShotItem, 'id' | 'isDone' | 'takes'>[] = [
    { name: 'Full Exterior & Building', description: 'Wide frontal view of the building in daylight/golden hour', required: true },
    { name: 'Nameboard & Signboard', description: 'Crisp, high-contrast shot of the illuminated brand logo/board', required: true },
    { name: 'Entrance & Doorway', description: 'Inviting entry view looking inward to welcome customers', required: true },
    { name: 'Interior Wide Angle', description: 'Panoramic or wide view showing depth, layout and crowd space', required: true },
    { name: 'Ambience & Lighting', description: 'Aesthetic mood lighting, neon signs, plants or wall art' },
    { name: 'Seating Area / Customer Zone', description: 'Clean seating tables, booths, or comfortable waiting area' },
    { name: 'Important Branding & Logos', description: 'Napkins, uniforms, custom cups, bags or wall branding' },
    { name: 'Menu Card / Price Board', description: 'High-res readable photo of the full menu or main rate card', required: true },
  ];

  let specificPhotos: Omit<PhotoShotItem, 'id' | 'isDone' | 'takes'>[] = [];

  switch (category) {
    case 'Restaurant':
    case 'Cafe':
    case 'Food Cart':
      specificPhotos = [
        { name: 'Best Selling Food Platter', description: 'Top view flat-lay and 45-degree angle of the main dishes', required: true },
        { name: 'Signature Item Hero Shot', description: 'Close-up macro shot of signature dish with steam/garnish', required: true },
        { name: 'Beverage / Drink Detail', description: 'Refreshing mocktail, latte art, or cold coffee close-up' },
        { name: 'Live Prep / Kitchen Counter', description: 'Action shot of chef/cook assembling or tossing ingredients' },
        { name: 'Dessert / Sweet Finish', description: 'Mouthwatering dessert plate or sweet counter display' },
      ];
      break;

    case 'Clothing Store':
      specificPhotos = [
        { name: 'Main Display Mannequins', description: 'Front show window mannequins dressed in trending outfits', required: true },
        { name: 'New Arrivals Rack', description: 'Neatly arranged clothing racks showing color palettes', required: true },
        { name: 'Fabric & Embroidery Close-up', description: 'High-detail texture shot showing cloth quality & stitch' },
        { name: 'Trial Room & Mirror Area', description: 'Clean fitting room exterior with stylish mirrors' },
        { name: 'Accessories & Footwear Corner', description: 'Bags, belts, jewelry, or matching accessories shelf' },
      ];
      break;

    case 'Salon':
    case 'Beauty':
      specificPhotos = [
        { name: 'Reception & Waiting Lounge', description: 'Luxurious front desk and refreshment waiting area', required: true },
        { name: 'Styling Stations / Hair Chairs', description: 'Well-lit mirrors with neat styling equipment', required: true },
        { name: 'Premium Product Display Shelf', description: 'Branded haircare/skincare bottles neatly arranged' },
        { name: 'Treatment / Facial Room', description: 'Calm, private spa setup with clean towels and lighting' },
        { name: 'Nail Art / Pedicure Section', description: 'Dedicated manicure/pedicure chairs and polish wall' },
      ];
      break;

    case 'Property':
      specificPhotos = [
        { name: 'Living Room / Main Hall', description: 'Spacious wide angle capturing natural light and ceiling height', required: true },
        { name: 'Master Bedroom', description: 'Cozy bedroom angle showing wardrobe, bed and window view', required: true },
        { name: 'Modern Kitchen & Cabinets', description: 'Clean modular kitchen platform and chimney setup' },
        { name: 'Bathroom & Sanitaryware', description: 'Fittings, glass partitions, and modern tile work' },
        { name: 'Balcony & Scenic View', description: 'View looking out from the balcony into greenery/skyline' },
        { name: 'Amenities & Parking Area', description: 'Clubhouse, swimming pool, gym or covered parking' },
      ];
      break;

    case 'Automobile':
      specificPhotos = [
        { name: 'Front 3/4 Car Hero Angle', description: 'Low angle showing front grille, headlights, and paint shine', required: true },
        { name: 'Interior Cabin & Dashboard', description: 'Steering wheel, screens, and leather upholstery' },
        { name: 'Ceramic / Paint Coating Reflection', description: 'Super glossy mirror finish reflections under studio lights' },
        { name: 'Wheel & Rim Detail', description: 'Clean alloy wheels, tire dressing, and brake calipers' },
        { name: 'Service Bay / Detailing Studio', description: 'Clean, well-lit floor with tools and detailing lamps' },
      ];
      break;

    default:
      specificPhotos = [
        { name: 'Key Product Display Racks', description: 'Main shelves showcasing trending merchandise', required: true },
        { name: 'Billing Counter & Offers Banner', description: 'Checkout station with QR codes and discount posters' },
        { name: 'Hero Item Closeup', description: 'Close-up of the most unique product in the store', required: true },
        { name: 'Packaging & Carry Bags', description: 'Branded bags and takeaway boxes' },
      ];
      break;
  }

  return [...universalPhotos, ...specificPhotos].map((item, index) => ({
    id: `photo_${index + 1}`,
    name: item.name,
    description: item.description,
    isDone: false,
    takes: [],
    required: item.required ?? false,
  }));
}

export function generateVideoShotList(category: BusinessCategory): VideoShotItem[] {
  // Universal base shots
  const universalIntro: Omit<VideoShotItem, 'id' | 'isDone' | 'takes'>[] = [
    {
      name: 'Exterior Wide Establishing Shot',
      purpose: 'Establish the location clearly for the viewer with a slow push-in or pan across the building.',
      recommendedDuration: '5–8s',
      categoryTag: 'Exterior',
      required: true,
    },
    {
      name: 'Nameboard / Signboard Reveal',
      purpose: 'Clear readable shot of the brand signboard, ideally with smooth tilt down or dynamic movement.',
      recommendedDuration: '4–6s',
      categoryTag: 'Exterior',
      required: true,
    },
    {
      name: 'Walking Through Entrance',
      purpose: 'First-person perspective (POV) walking into the store to make the viewer feel like visiting.',
      recommendedDuration: '5–7s',
      categoryTag: 'Entrance',
      required: true,
    },
    {
      name: 'Interior Wide Ambience Pan',
      purpose: 'Showcase the atmosphere, spaciousness, seating, and lighting with a steady slow pan.',
      recommendedDuration: '6–8s',
      categoryTag: 'Interior',
      required: true,
    },
  ];

  let categoryShots: Omit<VideoShotItem, 'id' | 'isDone' | 'takes'>[] = [];

  switch (category) {
    case 'Restaurant':
    case 'Cafe':
    case 'Food Cart':
      categoryShots = [
        {
          name: 'Counter & Ordering Area',
          purpose: 'Show the welcoming order counter, digital displays, and staff greeting.',
          recommendedDuration: '4–6s',
          categoryTag: 'Interior',
        },
        {
          name: 'Cooking & Fire / Stove Action',
          purpose: 'High-energy action clip: wok flame, hot tawa sizzle, or burger patty sear.',
          recommendedDuration: '5–8s',
          categoryTag: 'Prep',
          required: true,
        },
        {
          name: 'Deep Frying / Sizzling Crunch',
          purpose: 'Close-up of golden crisp items bubbling in hot oil or coming out on strainer.',
          recommendedDuration: '4–6s',
          categoryTag: 'Prep',
        },
        {
          name: 'Grilling / Roasting Glow',
          purpose: 'Tandoor, grill marks, or rotisserie turning with natural sizzling audio.',
          recommendedDuration: '5–7s',
          categoryTag: 'Prep',
        },
        {
          name: 'Sauce Pouring / Garnish Drizzle',
          purpose: 'Ultra-satisfying slow pour of cheese sauce, chocolate, mayo, or spicy chutney.',
          recommendedDuration: '5–8s',
          categoryTag: 'Prep',
          required: true,
        },
        {
          name: 'Cheese Melt & Epic Cheese Pull',
          purpose: 'High-retention viral moment: slice lift showing long elastic cheese stretch.',
          recommendedDuration: '5–8s',
          categoryTag: 'Action',
          required: true,
        },
        {
          name: 'Plating & Final Dressing',
          purpose: 'Chef placing microgreens, herbs, or finishing touches onto the serving plate.',
          recommendedDuration: '4–6s',
          categoryTag: 'Prep',
        },
        {
          name: 'Table Serving / Waiter Delivery',
          purpose: 'Hot steaming food being placed down on the customer table with smile.',
          recommendedDuration: '5–7s',
          categoryTag: 'Action',
        },
        {
          name: 'Best-Selling Dish Close-Up (360 Orbit)',
          purpose: 'Smooth circular orbit around the best seller showing texture and portions.',
          recommendedDuration: '6–8s',
          categoryTag: 'Product',
          required: true,
        },
        {
          name: 'Signature Special Item Hero Shot',
          purpose: 'Showcase the unique item with dramatic lighting, steam, or dynamic push-in.',
          recommendedDuration: '6–8s',
          categoryTag: 'Product',
          required: true,
        },
        {
          name: 'Drinks / Mocktail Pour & Fizz',
          purpose: 'Ice clinking, soda fizzing, or colorful syrups blending in glass.',
          recommendedDuration: '4–6s',
          categoryTag: 'Product',
        },
        {
          name: 'Staff Working (With Permission)',
          purpose: 'Show friendly, hygienic staff in clean aprons preparing orders with care.',
          recommendedDuration: '5–7s',
          categoryTag: 'Staff',
        },
      ];
      break;

    case 'Clothing Store':
      categoryShots = [
        {
          name: 'Store Interior & Clothing Racks Pan',
          purpose: 'Show massive variety, color-coordinated racks, and boutique atmosphere.',
          recommendedDuration: '6–8s',
          categoryTag: 'Interior',
          required: true,
        },
        {
          name: 'New Festive / Season Collection',
          purpose: 'Highlight newest trending designs on mannequins with smooth vertical tilt.',
          recommendedDuration: '5–8s',
          categoryTag: 'Product',
          required: true,
        },
        {
          name: 'Hanger Browsing Hand Action (POV)',
          purpose: 'Hand sliding hangers across rack quickly inspecting 3-4 stylish outfits.',
          recommendedDuration: '5–7s',
          categoryTag: 'Action',
        },
        {
          name: 'Fabric Texture & Embroidery Macro',
          purpose: 'Close-up focus on intricate work, soft pure cotton, or silk shine to convey quality.',
          recommendedDuration: '4–6s',
          categoryTag: 'Product',
          required: true,
        },
        {
          name: 'Price Tags & Affordable Rates',
          purpose: 'Show clear attractive price tags proving budget-friendly or value pricing.',
          recommendedDuration: '4–6s',
          categoryTag: 'Offer',
        },
        {
          name: 'Trial Area / Full Length Mirrors',
          purpose: 'Show modern fitting rooms and great selfie lighting for shoppers.',
          recommendedDuration: '4–6s',
          categoryTag: 'Interior',
        },
        {
          name: 'Staff Presenting Best Outfit (With Permission)',
          purpose: 'Staff holding up or draping the #1 best-selling piece to show full length.',
          recommendedDuration: '6–8s',
          categoryTag: 'Staff',
        },
      ];
      break;

    case 'Salon':
    case 'Beauty':
      categoryShots = [
        {
          name: 'Reception & Consultation Desk',
          purpose: 'Show welcome area, neat booking counter, and hygiene certificates.',
          recommendedDuration: '4–6s',
          categoryTag: 'Interior',
        },
        {
          name: 'Styling Station & Lit Mirrors',
          purpose: 'Show high-end chairs, ring lights, and clean sanitized tools in place.',
          recommendedDuration: '5–7s',
          categoryTag: 'Interior',
          required: true,
        },
        {
          name: 'Hair Wash / Spa Basin Setup',
          purpose: 'Show comfortable recliner wash stations with soothing water flow.',
          recommendedDuration: '4–6s',
          categoryTag: 'Service',
        },
        {
          name: 'Service Demonstration (Haircut / Blowdry)',
          purpose: 'Professional scissors snipping or blowdry bounce motion (with permission).',
          recommendedDuration: '6–8s',
          categoryTag: 'Action',
          required: true,
        },
        {
          name: 'Product Display & Branded Serums',
          purpose: 'Slow pan across L’Oréal/Schwarzkopf/O3+ products used in treatments.',
          recommendedDuration: '4–6s',
          categoryTag: 'Product',
        },
        {
          name: 'Before / After Hair Transformation',
          purpose: 'Hair spin or shine reveal showing smooth glossy result (with client consent).',
          recommendedDuration: '5–8s',
          categoryTag: 'Hero',
          required: true,
        },
        {
          name: 'Rate Card / Packages Screen',
          purpose: 'Show bridal/groom or monthly grooming packages and combo discounts.',
          recommendedDuration: '4–6s',
          categoryTag: 'Offer',
        },
      ];
      break;

    case 'Property':
      categoryShots = [
        {
          name: 'Building Elevation & Architecture',
          purpose: 'Dramatic low-to-high tilt up the full building facade and grand entrance gate.',
          recommendedDuration: '6–8s',
          categoryTag: 'Exterior',
          required: true,
        },
        {
          name: 'Grand Living Room & High Ceiling',
          purpose: 'Smooth gimbal forward glide entering living space showing window light.',
          recommendedDuration: '6–8s',
          categoryTag: 'Interior',
          required: true,
        },
        {
          name: 'Balcony View & Outdoor Airiness',
          purpose: 'Walking out onto balcony revealing open green view and fresh breeze.',
          recommendedDuration: '5–8s',
          categoryTag: 'Feature',
          required: true,
        },
        {
          name: 'Master Bedroom Walkthrough',
          purpose: 'Glide into master bedroom highlighting spacious layout and attached bath.',
          recommendedDuration: '6–8s',
          categoryTag: 'Interior',
        },
        {
          name: 'Modular Kitchen & Storage Drawers',
          purpose: 'Opening smooth hydraulic cabinet and showing platform space & utility area.',
          recommendedDuration: '5–7s',
          categoryTag: 'Feature',
        },
        {
          name: 'Bathroom Fittings & Luxury Tiles',
          purpose: 'Showing premium fixtures, glass shower partition, and neat finishing.',
          recommendedDuration: '4–6s',
          categoryTag: 'Feature',
        },
        {
          name: 'Clubhouse, Gym & Swimming Pool',
          purpose: 'Quick clips of building amenities that add major lifestyle value.',
          recommendedDuration: '6–8s',
          categoryTag: 'Amenities',
        },
      ];
      break;

    case 'Automobile':
      categoryShots = [
        {
          name: 'Full Vehicle Cinematic Orbit',
          purpose: 'Low orbit around the front bumper and alloy wheels showing pristine gloss.',
          recommendedDuration: '6–8s',
          categoryTag: 'Hero',
          required: true,
        },
        {
          name: 'High Pressure Foam Spray',
          purpose: 'Satisfying snow foam coating the car in thick white lather.',
          recommendedDuration: '5–7s',
          categoryTag: 'Action',
        },
        {
          name: 'Hydrophobic Water Beading Test',
          purpose: 'Water sliding effortlessly off ceramic-coated hood in micro-droplets.',
          recommendedDuration: '5–8s',
          categoryTag: 'Action',
          required: true,
        },
        {
          name: 'Interior Deep Vacuum & Steam Cleaning',
          purpose: 'Steam brush cleaning AC vents and leather seats looking brand new.',
          recommendedDuration: '5–7s',
          categoryTag: 'Action',
        },
        {
          name: 'Headlight & Taillight Glow',
          purpose: 'Turning on DRLs in dim lighting with mirror reflections.',
          recommendedDuration: '4–6s',
          categoryTag: 'Hero',
        },
      ];
      break;

    default:
      categoryShots = [
        {
          name: 'Main Product Aisles & Shelves',
          purpose: 'Show stocked shelves, clean organization, and wide range of choices.',
          recommendedDuration: '5–8s',
          categoryTag: 'Interior',
          required: true,
        },
        {
          name: 'Top 3 Best-Selling Items',
          purpose: 'Quick sequential cuts of the store’s hottest selling goods.',
          recommendedDuration: '6–8s',
          categoryTag: 'Product',
          required: true,
        },
        {
          name: 'Customer Interaction / Help (With Permission)',
          purpose: 'Helpful staff guiding customer with a warm smile.',
          recommendedDuration: '5–7s',
          categoryTag: 'Staff',
        },
      ];
      break;
  }

  // Universal Outro & Call to Action shots
  const universalOutro: Omit<VideoShotItem, 'id' | 'isDone' | 'takes'>[] = [
    {
      name: 'Menu Card & Price Highlight',
      purpose: 'Clear readable slow pan across popular menu items with prices visible.',
      recommendedDuration: '4–6s',
      categoryTag: 'Info',
      required: true,
    },
    {
      name: 'Special Offer / Combo Banner',
      purpose: 'Zoom or focus on ongoing promotional banner (e.g. Flat 20% off / Buy 1 Get 1).',
      recommendedDuration: '4–6s',
      categoryTag: 'Offer',
      required: true,
    },
    {
      name: 'Final Hero Branding & Location Reminder',
      purpose: 'End screen visual with owner/store front and graphic space for address overlay.',
      recommendedDuration: '5–8s',
      categoryTag: 'Branding',
      required: true,
    },
  ];

  const fullList = [...universalIntro, ...categoryShots, ...universalOutro];

  return fullList.map((shot, idx) => ({
    id: `video_${idx + 1}`,
    name: shot.name,
    purpose: shot.purpose,
    recommendedDuration: shot.recommendedDuration,
    isDone: false,
    takes: [],
    categoryTag: shot.categoryTag,
    required: shot.required ?? false,
  }));
}

export const DEFAULT_FINAL_CHECKS: Omit<FinalCheckItem, 'id' | 'isChecked'>[] = [
  { label: 'Exact address verified with landmark', category: 'info' },
  { label: 'Opening & closing timing recorded', category: 'info' },
  { label: 'Owner/manager phone & WhatsApp saved', category: 'info' },
  { label: 'Instagram handle (@username) verified', category: 'info' },
  { label: 'Best-selling items list written down', category: 'info' },
  { label: 'Signature special item identified', category: 'info' },
  { label: 'Accurate price range recorded', category: 'info' },
  { label: 'Current active offers & discount rules noted', category: 'info' },
  { label: 'Clear high-res menu/price board photo taken', category: 'photo' },
  { label: 'Exterior building & signboard video recorded', category: 'video' },
  { label: 'Interior ambience & seating video recorded', category: 'video' },
  { label: 'Live preparation / cooking action footage captured', category: 'video' },
  { label: 'Epic hero food / product close-up shot recorded', category: 'video' },
  { label: 'Final branding & outro visual captured', category: 'video' },
];

export function generateFinalChecks(): FinalCheckItem[] {
  return DEFAULT_FINAL_CHECKS.map((item, idx) => ({
    id: `final_check_${idx + 1}`,
    label: item.label,
    isChecked: false,
    category: item.category,
  }));
}

/**
 * Smart AI Shoot Assist Engine (Offline rule-based + customizable prompt generator)
 * Parses user prompt like "I am promoting a momo cafe" or "vintage bridal boutique"
 * and generates tailored shoot advice, questions, and custom shot lists.
 */
export function generateAiShootPlan(prompt: string, baseCategory: string | BusinessCategory = 'Cafe') {
  const query = prompt.toLowerCase();

  let detectedSubtype = 'Specialty Venue';
  let heroItemSuggestion = 'Signature Specialty Dish/Product';
  const customOwnerQuestions: string[] = [];
  const customPhotoShots: string[] = [];
  const customVideoShots: { name: string; purpose: string; duration: string }[] = [];
  const criticalReminders: string[] = [];

  if (query.includes('momo') || query.includes('dumpling') || query.includes('tibetan')) {
    detectedSubtype = 'Momo & Dumpling Specialty Cafe';
    heroItemSuggestion = 'Steaming Kurkure / Cheese Gravy / Jhol Momos';
    customOwnerQuestions.push(
      'What are the dipping sauces and their spice levels (e.g. fiery red chili, peanut chutney)?',
      'Are the momo fillings handmade in-house daily with fresh ingredients?',
      'Do you offer Jain / Pure Veg or Wheat momos for health-conscious diners?'
    );
    customPhotoShots.push(
      'Bamboo steamer basket opening with thick steam puff',
      'Platter of 4 varieties (Fried, Tandoori, Steamed, Kurkure) with colored dips',
      'Macro bite-section showing juicy minced stuffing'
    );
    customVideoShots.push(
      {
        name: 'Steamer Box Dramatic Lid Reveal',
        purpose: 'Capture the cloud of hot white steam rising right as the bamboo lid is lifted.',
        duration: '4–6s',
      },
      {
        name: 'Spicy Red Dip Dunk & Drip',
        purpose: 'Close-up slow-motion dunking crispy golden momo into red chili sauce with juicy drip.',
        duration: '5–7s',
      },
      {
        name: 'Tandoori Momo Charcoal Flame Char',
        purpose: 'Show the red tandoori marinade sizzling over fiery charcoal grill.',
        duration: '5–8s',
      }
    );
    criticalReminders.push(
      'Shoot the steam immediately upon serving before food cools down.',
      'Highlight the dipping chutneys as they drive major appetite appeal on reels.'
    );
  } else if (query.includes('pizza') || query.includes('italian') || query.includes('pasta')) {
    detectedSubtype = 'Artisanal Pizzeria & Italian Bistro';
    heroItemSuggestion = 'Woodfired Sourdough Pizza with Epic Cheese Stretch';
    customOwnerQuestions.push(
      'Is the pizza dough naturally fermented sourdough?',
      'What imported cheese / San Marzano sauces are used?',
      'Is there an unlimited pizza combo or weekday lunch offer?'
    );
    customPhotoShots.push(
      'Woodfire oven mouth with glowing embers and raw dough sliding in',
      'Hand stretching a piping hot slice with stringy mozzarella strings',
      'Pasta tossing in giant parmesan cheese wheel (if available)'
    );
    customVideoShots.push(
      {
        name: 'Woodfire Oven Paddle Slide-In',
        purpose: 'Show the raw pizza sliding off wooden peel into roaring 400°C brick oven.',
        duration: '5–7s',
      },
      {
        name: 'Crunchy Crust Finger Press Test',
        purpose: 'Record audio of crispy airy crust crunching when pressed with thumb.',
        duration: '4–6s',
      },
      {
        name: 'Slow Motion Cheese Pull to 2 Feet',
        purpose: 'Hold camera steady at 45° angle while pulling pizza slice up for viral cheese pull.',
        duration: '6–8s',
      }
    );
    criticalReminders.push(
      'Pizza cheese strings only stretch for the first 90 seconds after slicing!',
      'Make sure natural daylight or a soft warm light illuminates the crust bubbles.'
    );
  } else if (query.includes('burger') || query.includes('fries') || query.includes('fast food')) {
    detectedSubtype = 'Gourmet Smash Burger & Shake Joint';
    heroItemSuggestion = 'Double Smashed Patty Burger with Molten Cheese Lava Pour';
    customOwnerQuestions.push(
      'What is the secret smash burger seasoning or in-house sauce?',
      'Are the buns freshly baked brioche?',
      'Is there a monster combo or student discount?'
    );
    customVideoShots.push(
      {
        name: 'Heavy Steel Patty Smash & Sizzle',
        purpose: 'Close-up of burger press smashing meat/patty paper-thin onto scorching griddle.',
        duration: '5–7s',
      },
      {
        name: 'Hot Liquid Cheese Lava Dump',
        purpose: 'Slow pour of bubbling yellow cheddar cascade over a towering burger stack.',
        duration: '6–8s',
      },
      {
        name: 'Thick Milkshake Whipped Cream Swirl',
        purpose: 'Top view spiraling whipped cream and colorful drizzle on mason jar shake.',
        duration: '4–6s',
      }
    );
    criticalReminders.push('Capture raw cooking audio—the sizzle sound drives massive engagement.');
  } else if (query.includes('thrift') || query.includes('vintage') || query.includes('boutique') || query.includes('apparel')) {
    detectedSubtype = 'Trendy Fashion & Vintage Apparel Store';
    heroItemSuggestion = 'Curated OOTD Styling Rack & Rare Statement Pieces';
    customOwnerQuestions.push(
      'How frequently do new drops and fresh stock arrive (e.g. every Saturday)?',
      'What are the price brackets (e.g. Under ₹499 / Premium Designer)?',
      'Do you offer size customization or alteration in-store?'
    );
    customVideoShots.push(
      {
        name: 'Fast-Paced Outfit Transition Reel Clip',
        purpose: 'Quick snap-change transition showing 3 complete styled looks.',
        duration: '6–8s',
      },
      {
        name: 'Aesthetic Sunglasses & Bag Matching',
        purpose: 'Pairing cute accessory flatlay on marble top to show total styling ideas.',
        duration: '4–6s',
      }
    );
    criticalReminders.push('Check clothing tag visibility so viewers instantly know prices are affordable.');
  } else {
    // Default smart AI synthesis
    detectedSubtype = `${baseCategory} Promotion Shoot`;
    heroItemSuggestion = 'Flagship Best-Seller & Signature Customer Favorite';
    customOwnerQuestions.push(
      'What is the #1 reason first-time customers choose your shop over competitors?',
      'What is your most profitable and most photographed item on the menu/catalog?',
      'Is there a special Instagram promo code or shoutout offer for our reel viewers?'
    );
    customPhotoShots.push(
      'Hero item styled with brand logo card in background',
      'Owner or chief craftsman holding signature creation with pride',
      'Full spread display showing unbeatable value proportion'
    );
    customVideoShots.push(
      {
        name: 'Hypnotic Process / Craftsmanship Loop',
        purpose: 'Repetitive, highly satisfying action clip that hooks the viewer in first 2 seconds.',
        duration: '5–7s',
      },
      {
        name: 'Dramatic Unboxing / Plate Reveal',
        purpose: 'Lifting cloche/box or sliding dish forward into crisp foreground focus.',
        duration: '5–8s',
      }
    );
    criticalReminders.push(
      'Hook the audience in the first 1.5 seconds with high-energy visuals.',
      'Ensure the location name and landmark are visually prominent.'
    );
  }

  return {
    detectedSubtype,
    heroItemSuggestion,
    customOwnerQuestions,
    customPhotoShots,
    customVideoShots,
    criticalReminders,
  };
}
