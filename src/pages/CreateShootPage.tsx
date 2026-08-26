import React, { useState } from 'react';
import {
  Sparkles,
  Rocket,
  MapPin,
  Calendar,
  Clock,
  Phone,
  Instagram,
  User,
  FileText,
  Building2,
  Navigation,
  Wallet,
  IndianRupee,
} from 'lucide-react';
import { BusinessCategory, ShootProject, ActivePage } from '../types';
import { CategorySelector } from '../components/CategorySelector';
import {
  generateDefaultOwnerDetails,
  generatePhotoChecklist,
  generateVideoShotList,
  generateFinalChecks,
  generateAiShootPlan,
} from '../data/categories';

interface CreateShootPageProps {
  onShootCreated: (newProject: ShootProject) => void;
  onNavigate: (page: ActivePage) => void;
  onOpenAiAssist: () => void;
}

export const CreateShootPage: React.FC<CreateShootPageProps> = ({
  onShootCreated,
  onNavigate,
  onOpenAiAssist,
}) => {
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState<BusinessCategory>('Cafe');
  const [location, setLocation] = useState('');
  const [landmark, setLandmark] = useState('');
  const [googleMapsLink, setGoogleMapsLink] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [instagramHandle, setInstagramHandle] = useState('');
  const [agreedPrice, setAgreedPrice] = useState<number | ''>('');
  const [advancePaid, setAdvancePaid] = useState<number | ''>('');
  const [shootDate, setShootDate] = useState(new Date().toISOString().slice(0, 10));
  const [shootTime, setShootTime] = useState('16:00');
  const [notes, setNotes] = useState('');

  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim()) {
      setValidationError('Please enter the business name.');
      return;
    }
    if (!location.trim()) {
      setValidationError('Please enter the location/area.');
      return;
    }

    const newProject: ShootProject = {
      id: `proj_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      businessName: businessName.trim(),
      category,
      location: location.trim(),
      landmark: landmark.trim(),
      googleMapsLink: googleMapsLink.trim(),
      contactPerson: contactPerson.trim(),
      phoneNumber: phoneNumber.trim(),
      instagramHandle: instagramHandle.trim().startsWith('@')
        ? instagramHandle.trim()
        : instagramHandle.trim() ? `@${instagramHandle.trim()}` : '',
      agreedPrice: typeof agreedPrice === 'number' ? agreedPrice : (parseFloat(String(agreedPrice)) || undefined),
      advancePaid: typeof advancePaid === 'number' ? advancePaid : (parseFloat(String(advancePaid)) || undefined),
      shootDate,
      shootTime,
      notes: notes.trim(),
      status: 'NOT STARTED',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      ownerDetails: generateDefaultOwnerDetails(),
      photos: generatePhotoChecklist(category),
      videos: generateVideoShotList(category),
      finalChecks: generateFinalChecks(),
      activeShotIndex: 0,
    };

    onShootCreated(newProject);
  };

  return (
    <div className="space-y-6 pb-28">
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
            CREATE NEW SHOOT
          </h1>
          <p className="text-xs text-[#A7A7B0] mt-0.5">
            Auto-generates custom shot list & client questions
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAiAssist}
          className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#FF3B30]/20 to-[#FF7A00]/20 border border-[#FF7A00]/40 text-[#FF7A00] text-xs font-bold flex items-center gap-1.5 hover:text-white hover:bg-gradient-to-r hover:from-[#FF3B30] hover:to-[#FF7A00] transition"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Assist</span>
        </button>
      </div>

      {validationError && (
        <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold">
          ⚠️ {validationError}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Business Category Selector */}
        <div className="bg-[#181A22] p-4 sm:p-5 rounded-2xl border border-white/10 shadow-lg">
          <CategorySelector
            selectedCategory={category}
            onSelectCategory={(cat) => setCategory(cat)}
          />
        </div>

        {/* Business Primary Info */}
        <div className="bg-[#181A22] p-4 sm:p-5 rounded-2xl border border-white/10 shadow-lg space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FF7A00] flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            <span>Business Information</span>
          </h3>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
                Business Name <span className="text-[#FF3B30]">*</span>
              </label>
              <input
                id="input-business-name"
                type="text"
                value={businessName}
                onChange={(e) => {
                  setBusinessName(e.target.value);
                  setValidationError('');
                }}
                placeholder="e.g. Crispy Bites Cafe, Urban Threads..."
                required
                className="w-full px-4 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30] font-semibold placeholder:font-normal"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
                  Location / Area <span className="text-[#FF3B30]">*</span>
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#A7A7B0] absolute left-3.5 top-3.5" />
                  <input
                    id="input-location"
                    type="text"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      setValidationError('');
                    }}
                    placeholder="e.g. Nikol, Ahmedabad"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
                  Nearby Landmark
                </label>
                <input
                  id="input-landmark"
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="e.g. Opp. Nikol Lake Garden"
                  className="w-full px-4 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
                Google Maps Link (Optional)
              </label>
              <div className="relative">
                <Navigation className="w-4 h-4 text-[#A7A7B0] absolute left-3.5 top-3.5" />
                <input
                  id="input-maps-link"
                  type="url"
                  value={googleMapsLink}
                  onChange={(e) => setGoogleMapsLink(e.target.value)}
                  placeholder="https://maps.google.com/..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Contact & Social Info */}
        <div className="bg-[#181A22] p-4 sm:p-5 rounded-2xl border border-white/10 shadow-lg space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FF7A00] flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>Contact & Social Handle</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
                Contact Person
              </label>
              <input
                id="input-contact-person"
                type="text"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                placeholder="e.g. Rahul Patel (Owner)"
                className="w-full px-3.5 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#A7A7B0] absolute left-3 top-3.5" />
                <input
                  id="input-phone"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full pl-9 pr-3 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
                Instagram Handle
              </label>
              <div className="relative">
                <Instagram className="w-4 h-4 text-[#A7A7B0] absolute left-3 top-3.5" />
                <input
                  id="input-instagram"
                  type="text"
                  value={instagramHandle}
                  onChange={(e) => setInstagramHandle(e.target.value)}
                  placeholder="@crispybites"
                  className="w-full pl-9 pr-3 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Commercials & Pricing */}
        <div className="bg-[#181A22] p-4 sm:p-5 rounded-2xl border border-emerald-500/20 shadow-lg space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              <span>Shoot Commercials & Payment</span>
            </span>
            <span className="text-[10px] text-emerald-400 font-normal">Auto-linked to Income Tracker</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
                Agreed Total Deal / Package Price (₹)
              </label>
              <div className="relative">
                <span className="text-emerald-400 font-bold text-sm absolute left-3.5 top-3.5">₹</span>
                <input
                  id="input-agreed-price"
                  type="number"
                  min="0"
                  value={agreedPrice}
                  onChange={(e) => setAgreedPrice(e.target.value === '' ? '' : parseFloat(e.target.value))}
                  placeholder="e.g. 12000"
                  className="w-full pl-8 pr-3 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
                Advance Token Received (₹)
              </label>
              <div className="relative">
                <span className="text-emerald-400 font-bold text-sm absolute left-3.5 top-3.5">₹</span>
                <input
                  id="input-advance-paid"
                  type="number"
                  min="0"
                  value={advancePaid}
                  onChange={(e) => setAdvancePaid(e.target.value === '' ? '' : parseFloat(e.target.value))}
                  placeholder="e.g. 5000"
                  className="w-full pl-8 pr-3 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Schedule & Notes */}
        <div className="bg-[#181A22] p-4 sm:p-5 rounded-2xl border border-white/10 shadow-lg space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FF7A00] flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>Shoot Schedule & Director Notes</span>
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
                Shoot Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-[#A7A7B0] absolute left-3 top-3.5" />
                <input
                  id="input-shoot-date"
                  type="date"
                  value={shootDate}
                  onChange={(e) => setShootDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
                Shoot Time
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-[#A7A7B0] absolute left-3 top-3.5" />
                <input
                  id="input-shoot-time"
                  type="time"
                  value={shootTime}
                  onChange={(e) => setShootTime(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#A7A7B0] mb-1">
              Director Notes & Client Brief
            </label>
            <textarea
              id="input-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Focus on newly launched burger range, sunset lighting at 5:30 PM, highlight student discount..."
              className="w-full px-4 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30] resize-none"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          id="btn-create-shoot-submit"
          type="submit"
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] hover:opacity-95 text-white font-extrabold text-base tracking-wide flex items-center justify-center gap-2.5 shadow-xl shadow-[#FF3B30]/30 tap-active"
        >
          <span>CREATE SHOOT 🚀</span>
        </button>
      </form>
    </div>
  );
};
