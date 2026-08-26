import React, { useState, useEffect } from 'react';
import {
  X,
  Calendar,
  Clock,
  Building2,
  Receipt,
  Tag,
  Sparkles,
  User,
  Check,
} from 'lucide-react';
import { PaymentRecord, PaymentMode, PaymentStatus, PaymentType, ShootProject } from '../types';

interface AddPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (payment: PaymentRecord) => void;
  editingPayment?: PaymentRecord | null;
  projects?: ShootProject[];
  defaultProjectId?: string;
  currencySymbol?: string;
}

const PAYMENT_MODES: { mode: PaymentMode; label: string; icon: string; activeColor: string }[] = [
  { mode: 'Google Pay', label: 'Google Pay', icon: '📱', activeColor: 'bg-[#4285F4]/20 text-[#7BB0FF] border-[#4285F4] shadow-md shadow-[#4285F4]/20' },
  { mode: 'PhonePe', label: 'PhonePe', icon: '🟣', activeColor: 'bg-[#6739B7]/25 text-[#C9A9FF] border-[#8A51ED] shadow-md shadow-[#6739B7]/20' },
  { mode: 'Paytm', label: 'Paytm', icon: '🔷', activeColor: 'bg-[#00B9F5]/20 text-[#6BE0FF] border-[#00B9F5] shadow-md shadow-[#00B9F5]/20' },
  { mode: 'UPI', label: 'Other UPI / QR', icon: '⚡', activeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500 shadow-md shadow-emerald-500/20' },
  { mode: 'Cash', label: 'Cash in Hand', icon: '💵', activeColor: 'bg-amber-500/20 text-amber-300 border-amber-500 shadow-md shadow-amber-500/20' },
  { mode: 'Bank Transfer', label: 'Bank Transfer', icon: '🏦', activeColor: 'bg-blue-500/20 text-blue-300 border-blue-500 shadow-md shadow-blue-500/20' },
  { mode: 'Cheque', label: 'Cheque', icon: '📑', activeColor: 'bg-purple-500/20 text-purple-300 border-purple-500 shadow-md shadow-purple-500/20' },
  { mode: 'Card', label: 'Debit / Card', icon: '💳', activeColor: 'bg-rose-500/20 text-rose-300 border-rose-500 shadow-md shadow-rose-500/20' },
  { mode: 'Other', label: 'Other Mode', icon: '🌐', activeColor: 'bg-white/20 text-white border-white/60 shadow-md' },
];

const SERVICE_PRESETS = [
  'Promo Reel Shoot',
  'Food Photography & Reels',
  'Store Walkthrough Video',
  'Fashion & Apparel Shoot',
  'Advance Token Deposit',
  'Final Balance Settlement',
  'Full Day Commercial Shoot',
  'Monthly Retainer Package',
];

const RECEIVER_QUICK_CHIPS = ['Self (Khud)', 'Om (Self)', 'Aryan', 'Aman', 'Partner', 'Videographer'];

export const AddPaymentModal: React.FC<AddPaymentModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingPayment,
  projects = [],
  defaultProjectId,
  currencySymbol = '₹',
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [clientName, setClientName] = useState('');
  const [serviceType, setServiceType] = useState('Promo Reel Shoot');
  const [amount, setAmount] = useState<number | ''>('');
  const [totalAgreedAmount, setTotalAgreedAmount] = useState<number | ''>('');
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState<string>(
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })
  );
  const [paymentMode, setPaymentMode] = useState<PaymentMode>('Google Pay');
  const [receivedByPerson, setReceivedByPerson] = useState<string>('Self (Khud)');
  const [paymentType, setPaymentType] = useState<PaymentType>('ADVANCE');
  const [status, setStatus] = useState<PaymentStatus>('PAID');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [notes, setNotes] = useState('');

  // Pre-fill on open or edit - only runs when modal is opened or target payment changes
  useEffect(() => {
    if (!isOpen) return;

    if (editingPayment) {
      setSelectedProjectId(editingPayment.projectId || '');
      setClientName(editingPayment.clientName || '');
      setServiceType(editingPayment.serviceType || 'Promo Reel Shoot');
      setAmount(editingPayment.amount);
      setTotalAgreedAmount(editingPayment.totalAgreedAmount || '');
      setDate(editingPayment.date || new Date().toISOString().slice(0, 10));
      setTime(editingPayment.time || '');
      setPaymentMode(editingPayment.paymentMode || 'Google Pay');
      setReceivedByPerson(editingPayment.receivedInAccount || 'Self (Khud)');
      setPaymentType(editingPayment.paymentType || 'ADVANCE');
      setStatus(editingPayment.status || 'PAID');
      setReferenceNumber(editingPayment.referenceNumber || '');
      setNotes(editingPayment.notes || '');
    } else {
      // New payment defaults
      const foundProject = projects.find((p) => p.id === defaultProjectId);
      if (foundProject) {
        setSelectedProjectId(foundProject.id);
        setClientName(foundProject.businessName);
        setServiceType(`${foundProject.category} Promo Shoot`);
        if (foundProject.agreedPrice) {
          setTotalAgreedAmount(foundProject.agreedPrice);
          const remaining = foundProject.agreedPrice - (foundProject.advancePaid || 0);
          setAmount(remaining > 0 ? remaining : foundProject.agreedPrice);
        }
      } else {
        setSelectedProjectId('');
        setClientName('');
        setServiceType('Promo Reel Shoot');
        setAmount('');
        setTotalAgreedAmount('');
      }
      setDate(new Date().toISOString().slice(0, 10));
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }));
      setPaymentMode('Google Pay');
      setReceivedByPerson('Self (Khud)');
      setPaymentType('ADVANCE');
      setStatus('PAID');
      setReferenceNumber('');
      setNotes('');
    }
  }, [isOpen, editingPayment, defaultProjectId]);

  // Project selector helper
  const handleProjectSelect = (projId: string) => {
    setSelectedProjectId(projId);
    if (!projId) return;
    const proj = projects.find((p) => p.id === projId);
    if (proj) {
      setClientName(proj.businessName);
      setServiceType(`${proj.category} Promo Shoot`);
      if (proj.agreedPrice) {
        setTotalAgreedAmount(proj.agreedPrice);
        const remaining = proj.agreedPrice - (proj.advancePaid || 0);
        if (!amount || amount === 0) {
          setAmount(remaining > 0 ? remaining : proj.agreedPrice);
        }
      }
    }
  };

  const handleAddQuickAmount = (delta: number) => {
    const curr = typeof amount === 'number' ? amount : 0;
    setAmount(curr + delta);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) return;
    const numAmount = typeof amount === 'number' ? amount : parseFloat(String(amount)) || 0;
    if (numAmount <= 0) return;

    const personName = receivedByPerson.trim() || 'Self (Khud)';

    const newRecord: PaymentRecord = {
      id: editingPayment ? editingPayment.id : `pay_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      projectId: selectedProjectId || undefined,
      clientName: clientName.trim(),
      serviceType: serviceType.trim(),
      amount: numAmount,
      totalAgreedAmount: typeof totalAgreedAmount === 'number' ? totalAgreedAmount : (parseFloat(String(totalAgreedAmount)) || undefined),
      date: date || new Date().toISOString().slice(0, 10),
      time: time || undefined,
      paymentMode,
      receivedInAccount: personName, // Stores the Person Name who received
      paymentType,
      status,
      referenceNumber: referenceNumber.trim() || undefined,
      notes: notes.trim() || undefined,
      createdAt: editingPayment ? editingPayment.createdAt : Date.now(),
      updatedAt: Date.now(),
    };

    onSave(newRecord);
    onClose();
  };

  if (!isOpen) return null;

  const currentAgreed = typeof totalAgreedAmount === 'number' ? totalAgreedAmount : parseFloat(String(totalAgreedAmount)) || 0;
  const currentAmt = typeof amount === 'number' ? amount : parseFloat(String(amount)) || 0;
  const pendingBalance = currentAgreed > currentAmt ? currentAgreed - currentAmt : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#181A22] border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
                {editingPayment ? 'Edit Payment Record' : 'Record Income / Payment'}
              </h2>
              <p className="text-xs text-[#A7A7B0]">
                Track source, amount, date, payment mode & receiver name
              </p>
            </div>
          </div>

          <button
            id="close-payment-modal-btn"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white flex items-center justify-center transition active:scale-95"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 overflow-y-auto space-y-5 flex-1">
          {/* 1. Kidr se paise aaye (Client / Business / Project) */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#A7A7B0] flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-white">
                <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                1. Kidr se paise aaye? (Client / Business)
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold">Required</span>
            </label>

            {/* Quick link to existing project */}
            {projects.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
                <span className="text-[11px] text-[#A7A7B0] whitespace-nowrap">From Shoot:</span>
                {projects.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleProjectSelect(p.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition border ${
                      selectedProjectId === p.id
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 ring-1 ring-emerald-500/30'
                        : 'bg-white/5 text-[#A7A7B0] border-white/5 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {p.businessName}
                  </button>
                ))}
              </div>
            )}

            <input
              id="payment-client-input"
              type="text"
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="e.g. Crispy Bites Cafe, Urban Boutique, Wedding Client..."
              className="w-full bg-[#101216] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500 transition"
            />

            {/* Service Type */}
            <div className="pt-1">
              <div className="flex items-center gap-1 text-[11px] text-[#A7A7B0] mb-1.5">
                <Tag className="w-3 h-3" /> Service / Package:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SERVICE_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setServiceType(preset)}
                    className={`px-2 py-0.5 rounded-md text-[11px] transition border ${
                      serviceType === preset
                        ? 'bg-white/15 text-white border-white/30 font-medium'
                        : 'bg-white/[0.03] text-white/50 border-white/5 hover:text-white/80'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Kitne aaye (Amount & Fee Breakdown) */}
          <div className="space-y-2 p-3.5 bg-emerald-500/[0.06] border border-emerald-500/20 rounded-2xl">
            <label className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center justify-between">
              <span>2. Kitne paise aaye? (Amount)</span>
              <span className="text-xs font-semibold text-emerald-300">
                {status === 'PAID' ? '🟢 Received' : '🟠 Pending Balance'}
              </span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] text-[#A7A7B0] block mb-1">
                  Amount Received / Logged ({currencySymbol}) *
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-400 font-bold text-lg">
                    {currencySymbol}
                  </span>
                  <input
                    id="payment-amount-input"
                    type="number"
                    required
                    min="1"
                    step="any"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value === '' ? '' : parseFloat(e.target.value))}
                    placeholder="0"
                    className="w-full bg-[#101216] border border-emerald-500/30 rounded-xl pl-9 pr-3.5 py-2.5 text-lg font-bold text-emerald-400 placeholder:text-white/20 focus:outline-none focus:border-emerald-400 transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] text-[#A7A7B0] block mb-1">
                  Total Agreed Deal / Shoot Price ({currencySymbol})
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 font-bold text-sm">
                    {currencySymbol}
                  </span>
                  <input
                    id="payment-total-deal-input"
                    type="number"
                    min="0"
                    step="any"
                    value={totalAgreedAmount}
                    onChange={(e) => setTotalAgreedAmount(e.target.value === '' ? '' : parseFloat(e.target.value))}
                    placeholder="Optional total quote"
                    className="w-full bg-[#101216] border border-white/10 rounded-xl pl-8 pr-3.5 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition"
                  />
                </div>
              </div>
            </div>

            {/* Quick Amount Pills */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-[10px] text-white/40 font-medium">Quick add:</span>
              {[1000, 2000, 5000, 10000, 15000, 25000].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleAddQuickAmount(val)}
                  className="px-2 py-0.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 text-[11px] font-medium transition active:scale-95"
                >
                  +{currencySymbol}{val.toLocaleString()}
                </button>
              ))}
            </div>

            {/* Remaining Pending Balance preview */}
            {currentAgreed > 0 && (
              <div className="flex items-center justify-between text-xs pt-1.5 border-t border-emerald-500/20 text-[#A7A7B0]">
                <span>
                  Received: <strong className="text-white">{currencySymbol}{currentAmt.toLocaleString()}</strong> of{' '}
                  <strong className="text-white">{currencySymbol}{currentAgreed.toLocaleString()}</strong>
                </span>
                <span className={pendingBalance > 0 ? 'text-[#FF7A00] font-semibold' : 'text-emerald-400 font-semibold'}>
                  {pendingBalance > 0 ? `Remaining Due: ${currencySymbol}${pendingBalance.toLocaleString()}` : '✅ Fully Paid!'}
                </span>
              </div>
            )}

            {/* Payment Stage */}
            <div className="pt-2">
              <label className="text-[11px] text-[#A7A7B0] block mb-1">Payment Stage / Type:</label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                {(
                  [
                    { type: 'ADVANCE', label: '🚀 Advance Token' },
                    { type: 'FULL_PAYMENT', label: '💎 Full Payment' },
                    { type: 'PARTIAL', label: '⏳ Milestone' },
                    { type: 'FINAL_BALANCE', label: '🏁 Final Due' },
                    { type: 'RETAINER', label: '🔄 Retainer' },
                  ] as { type: PaymentType; label: string }[]
                ).map((t) => (
                  <button
                    key={t.type}
                    type="button"
                    onClick={() => setPaymentType(t.type)}
                    className={`px-2 py-1.5 rounded-xl text-[11px] font-medium border text-center transition ${
                      paymentType === t.type
                        ? 'bg-emerald-500 text-black border-emerald-400 font-bold shadow-sm'
                        : 'bg-[#101216] text-[#A7A7B0] border-white/5 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Status (Paid vs Pending) */}
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] text-[#A7A7B0]">Status:</span>
              <button
                type="button"
                onClick={() => setStatus('PAID')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                  status === 'PAID'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500'
                    : 'bg-white/5 text-white/50 border-white/5'
                }`}
              >
                🟢 Received / Cleared
              </button>
              <button
                type="button"
                onClick={() => setStatus('PENDING')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                  status === 'PENDING'
                    ? 'bg-[#FF7A00]/20 text-[#FF7A00] border-[#FF7A00]'
                    : 'bg-white/5 text-white/50 border-white/5'
                }`}
              >
                🟠 Pending / Due
              </button>
            </div>
          </div>

          {/* 3. Kab aaye (Date & Time) */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#A7A7B0] flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-white">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                3. Kab aaye? (Date & Time)
              </span>
              <button
                type="button"
                onClick={() => {
                  setDate(new Date().toISOString().slice(0, 10));
                  setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }));
                }}
                className="text-[10px] text-cyan-400 hover:underline flex items-center gap-1"
              >
                <Sparkles className="w-2.5 h-2.5" /> Set Now
              </button>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <Calendar className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="payment-date-input"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-[#101216] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 transition"
                />
              </div>

              <div className="relative">
                <Clock className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="payment-time-input"
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="e.g. 03:30 PM"
                  className="w-full bg-[#101216] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-cyan-400 transition"
                />
              </div>
            </div>
          </div>

          {/* 4. Kaise aaye (Payment Mode) */}
          <div className="space-y-2 p-3.5 bg-purple-500/[0.04] border border-purple-500/20 rounded-2xl">
            <label className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-white">
                <span className="text-purple-400">⚡</span> 4. Kaise aaye? (Payment Mode / Method)
              </span>
              <span className="text-[11px] font-semibold text-purple-300">
                Selected: <strong className="text-white">{paymentMode}</strong>
              </span>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PAYMENT_MODES.map((pm) => {
                const isSelected = paymentMode === pm.mode;
                return (
                  <button
                    key={pm.mode}
                    type="button"
                    onClick={() => setPaymentMode(pm.mode)}
                    className={`p-2.5 rounded-xl text-left border flex items-center justify-between gap-2 transition cursor-pointer active:scale-95 ${
                      isSelected
                        ? pm.activeColor
                        : 'bg-[#101216] text-[#A7A7B0] border-white/10 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-base shrink-0">{pm.icon}</span>
                      <span className="text-xs font-bold truncate">{pm.label}</span>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-current" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Kiss mai receive hue (Receiver / Person Name) */}
          <div className="space-y-2.5 p-3.5 bg-blue-500/[0.06] border border-blue-500/20 rounded-2xl">
            <label className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-white">
                <User className="w-3.5 h-3.5 text-blue-400" />
                5. Kiss mai / Kisko receive hue? (Person Name)
              </span>
              <span className="text-[10px] text-blue-300">Receiver Name</span>
            </label>

            <div className="space-y-2">
              {/* Quick suggestions */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] text-white/40 font-medium">Quick select:</span>
                {RECEIVER_QUICK_CHIPS.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setReceivedByPerson(name)}
                    className={`px-2 py-0.5 rounded-lg text-[11px] font-medium border transition ${
                      receivedByPerson === name
                        ? 'bg-blue-500 text-white border-blue-400 shadow-sm'
                        : 'bg-white/5 text-[#A7A7B0] border-white/5 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>

              {/* Direct Text Input for Person Name */}
              <div className="relative">
                <User className="w-4 h-4 text-blue-400/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="payment-receiver-input"
                  type="text"
                  required
                  value={receivedByPerson}
                  onChange={(e) => setReceivedByPerson(e.target.value)}
                  placeholder="e.g. Om (Self), Aryan, Aman, Rahul, Videographer..."
                  className="w-full bg-[#101216] border border-blue-500/30 rounded-xl pl-9 pr-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-blue-400 transition"
                />
              </div>
            </div>
          </div>

          {/* Reference & Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-[#A7A7B0] block mb-1">
                UTR / Reference # / Cheque No. (Optional)
              </label>
              <input
                id="payment-ref-input"
                type="text"
                value={referenceNumber}
                onChange={(e) => setReferenceNumber(e.target.value)}
                placeholder="e.g. UPI/423871928, NEFT12930..."
                className="w-full bg-[#101216] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
              />
            </div>

            <div>
              <label className="text-[11px] text-[#A7A7B0] block mb-1">
                Notes / Memo (Optional)
              </label>
              <input
                id="payment-notes-input"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Advance paid on spot, pending raw footage"
                className="w-full bg-[#101216] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-white/80 transition"
            >
              Cancel
            </button>
            <button
              id="save-payment-submit-btn"
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-bold text-xs shadow-lg shadow-emerald-500/20 transition active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <Receipt className="w-4 h-4" />
              {editingPayment ? 'Save Changes' : 'Record Income'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
