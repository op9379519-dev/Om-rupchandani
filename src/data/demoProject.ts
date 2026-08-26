import { ShootProject } from '../types';
import {
  generateDefaultOwnerDetails,
  generatePhotoChecklist,
  generateVideoShotList,
  generateFinalChecks,
} from './categories';

export function createDemoProject(): ShootProject {
  const baseOwnerDetails = generateDefaultOwnerDetails();
  // Fill in some realistic demo values
  const populatedDetails = baseOwnerDetails.map((item) => {
    switch (item.label) {
      case 'Exact business name':
        return { ...item, isCollected: true, value: 'Crispy Bites Cafe & Lounge' };
      case 'Exact address':
        return {
          ...item,
          isCollected: true,
          value: 'Shop 12-14, Ground Floor, Skyline Plaza, Nikol, Ahmedabad - 382350',
        };
      case 'Nearby landmark':
        return { ...item, isCollected: true, value: 'Opposite Nikol Lake Garden & Jogging Track' };
      case 'Opening time':
        return { ...item, isCollected: true, value: '11:00 AM' };
      case 'Closing time':
        return { ...item, isCollected: true, value: '11:30 PM (Last order 11:00 PM)' };
      case 'Contact number':
        return { ...item, isCollected: true, value: '+91 98765 43210' };
      case 'WhatsApp number':
        return { ...item, isCollected: true, value: '+91 98765 43210' };
      case 'Instagram username':
        return { ...item, isCollected: true, value: '@crispybitescafe.ahm' };
      case 'Best-selling items':
        return {
          ...item,
          isCollected: true,
          value: 'Cheese Burst Peri Peri Fries, Signature Hazelnut Cold Coffee, BBQ Paneer Pizza',
        };
      case 'Signature/special item':
        return {
          ...item,
          isCollected: true,
          value: 'Lava Volcano Cheese Fries & Belgian Chocolate Monster Shake',
        };
      case 'Item prices':
        return { ...item, isCollected: true, value: 'Fries: ₹120-190 | Shakes: ₹150-220 | Pizzas: ₹220-380' };
      case 'Offers':
        return {
          ...item,
          isCollected: true,
          value: 'Buy Any 2 Shakes & Get Cheese Garlic Bread Free (Weekdays 12 PM - 5 PM)',
        };
      case 'Combos':
        return { ...item, isCollected: true, value: 'Couple Combo @ ₹399 (2 Burgers + Fries + 2 Cold Coffees)' };
      case 'Discounts':
        return { ...item, isCollected: false, value: '10% student discount on valid college ID' };
      case 'Dine-in availability':
        return { ...item, isCollected: true, value: 'Yes, 45 Seater AC Indoor + 20 Seater Rooftop Garden' };
      case 'Takeaway availability':
        return { ...item, isCollected: true, value: 'Yes, special spill-proof takeaway beverage cups' };
      case 'Delivery availability':
        return { ...item, isCollected: true, value: 'Available on Swiggy & Zomato' };
      case 'Payment options':
        return { ...item, isCollected: true, value: 'GPay, PhonePe, Paytm, Cash, Cards (All accepted)' };
      case 'Parking availability':
        return { ...item, isCollected: true, value: 'Dedicated basement parking for cars + front 2-wheeler space' };
      case 'Any special information':
        return { ...item, isCollected: true, value: '100% Pure Vegetarian with Jain options available on request' };
      case "Owner's preferred promotion points":
        return {
          ...item,
          isCollected: true,
          value: 'Highlight the cozy romantic rooftop sunset view & the overflowing molten cheese fries!',
        };
      default:
        return item;
    }
  });

  const photos = generatePhotoChecklist('Cafe');
  const videos = generateVideoShotList('Cafe');
  const finalChecks = generateFinalChecks();

  return {
    id: 'proj_crispy_bites_demo',
    businessName: 'Crispy Bites Cafe',
    category: 'Cafe',
    location: 'Nikol, Ahmedabad',
    landmark: 'Opp. Nikol Lake Garden',
    googleMapsLink: 'https://maps.google.com/?q=Nikol+Ahmedabad',
    contactPerson: 'Rahul Patel (Owner)',
    phoneNumber: '+91 98765 43210',
    instagramHandle: '@crispybitescafe.ahm',
    shootDate: '2026-08-25',
    shootTime: '15:30',
    notes:
      'Focus on the sunset rooftop lighting, hot cheese pull fries, and creator shoutout for the weekday combo offer.',
    status: 'NOT STARTED',
    createdAt: Date.now() - 3600000 * 24, // 1 day ago
    updatedAt: Date.now(),
    ownerDetails: populatedDetails,
    photos,
    videos,
    finalChecks,
    activeShotIndex: 0,
  };
}
