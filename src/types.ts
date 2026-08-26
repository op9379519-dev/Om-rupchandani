export type BusinessCategory =
  | 'Restaurant'
  | 'Cafe'
  | 'Food Cart'
  | 'Clothing Store'
  | 'Grocery Store'
  | 'Electronics'
  | 'Salon'
  | 'Beauty'
  | 'Property'
  | 'Automobile'
  | 'Other';

export type ShootStatus = 'NOT STARTED' | 'IN PROGRESS' | 'COMPLETED';

export interface MediaTake {
  id: string;
  dataUrl: string; // Base64 or Blob URL
  type: 'photo' | 'video';
  timestamp: number;
  fileName?: string;
  duration?: number;
  note?: string;
}

export interface OwnerDetailItem {
  id: string;
  label: string;
  description?: string;
  isCollected: boolean;
  value?: string;
  isCustom?: boolean;
  notes?: string;
}

export interface PhotoShotItem {
  id: string;
  name: string;
  description: string;
  isDone: boolean;
  takes: MediaTake[];
  isCustom?: boolean;
  notes?: string;
  required?: boolean;
}

export interface VideoShotItem {
  id: string;
  name: string;
  purpose: string;
  recommendedDuration: string; // e.g. "5–8s"
  isDone: boolean;
  takes: MediaTake[];
  categoryTag?: string;
  isCustom?: boolean;
  notes?: string;
  required?: boolean;
}

export interface FinalCheckItem {
  id: string;
  label: string;
  isChecked: boolean;
  category: 'info' | 'photo' | 'video' | 'general';
}

export type PaymentMode =
  | 'UPI'
  | 'Google Pay'
  | 'PhonePe'
  | 'Paytm'
  | 'Cash'
  | 'Bank Transfer'
  | 'Cheque'
  | 'Card'
  | 'Other';

export type PaymentStatus = 'PAID' | 'PENDING' | 'OVERDUE';

export type PaymentType =
  | 'ADVANCE'
  | 'FULL_PAYMENT'
  | 'PARTIAL'
  | 'FINAL_BALANCE'
  | 'RETAINER'
  | 'OTHER';

export interface PaymentRecord {
  id: string;
  projectId?: string; // Linked shoot project ID
  clientName: string; // "Kidr se aaye" (Business / Client Name)
  serviceType?: string; // e.g. "Promo Video Shoot", "Reels + Photos Package"
  amount: number; // "Kitne aaye" (Amount received or pending)
  totalAgreedAmount?: number; // Total agreed package price (for balance calculation)
  date: string; // "Kab aaye" - YYYY-MM-DD (e.g. 2026-08-25)
  time?: string; // e.g. "04:30 PM"
  paymentMode: PaymentMode; // "Kaise aaye" (UPI, Cash, Bank Transfer, GPay, PhonePe, Paytm, etc.)
  receivedInAccount: string; // "Kiss mai receive hue" (e.g. HDFC Bank, SBI Account, Cash in Hand, Google Pay UPI)
  paymentType: PaymentType;
  status: PaymentStatus;
  referenceNumber?: string; // UTR Number / Txn ID / Cheque #
  notes?: string;
  createdAt: number;
  updatedAt: number;
}

export interface ShootProject {
  id: string;
  businessName: string;
  category: BusinessCategory;
  location: string;
  landmark: string;
  googleMapsLink: string;
  contactPerson: string;
  phoneNumber: string;
  instagramHandle: string;
  shootDate: string;
  shootTime: string;
  notes: string;
  status: ShootStatus;
  createdAt: number;
  updatedAt: number;

  // Pricing & Billing
  agreedPrice?: number;
  advancePaid?: number;

  // The active checklists for this shoot
  ownerDetails: OwnerDetailItem[];
  photos: PhotoShotItem[];
  videos: VideoShotItem[];
  finalChecks: FinalCheckItem[];

  // Current active shot index in live mode
  activeShotIndex?: number;
}

export interface AppSettings {
  theme: 'dark' | 'light';
  defaultVideoDuration: string;
  defaultResolution: string;
  defaultCategory: BusinessCategory;
  hapticFeedback: boolean;
  autoAdvanceShot: boolean;
  creatorName?: string;
  creatorInstagram?: string;
  currencySymbol?: string; // e.g. "₹", "$", "€", "£", "AED"
  presetAccounts?: string[];
  defaultReceivingAccount?: string;
}

export type ActivePage =
  | 'dashboard'
  | 'create-shoot'
  | 'shoot-overview'
  | 'owner-details'
  | 'photo-checklist'
  | 'video-checklist'
  | 'live-shoot'
  | 'final-check'
  | 'past-shoots'
  | 'income-tracker'
  | 'settings';

