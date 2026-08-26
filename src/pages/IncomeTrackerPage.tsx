import React, { useState } from 'react';
import {
  Wallet,
  Plus,
  Search,
  Filter,
  Download,
  Share2,
  CheckCircle2,
  Clock,
  Building2,
  Calendar,
  CreditCard,
  Trash2,
  Edit2,
  Copy,
  Check,
  TrendingUp,
  AlertCircle,
  Banknote,
  DollarSign,
  Receipt,
  Eye,
  ExternalLink,
} from 'lucide-react';
import { PaymentRecord, ShootProject, PaymentMode, PaymentStatus } from '../types';
import { calculateIncomeMetrics } from '../utils/storage';
import { generatePaymentReceiptText, downloadPaymentsCsv, copyToClipboard } from '../utils/export';

interface IncomeTrackerPageProps {
  payments: PaymentRecord[];
  projects: ShootProject[];
  onAddPayment: () => void;
  onEditPayment: (payment: PaymentRecord) => void;
  onDeletePayment: (paymentId: string) => void;
  onToggleStatus: (paymentId: string, newStatus: PaymentStatus) => void;
  onOpenShoot: (projectId: string) => void;
  currencySymbol?: string;
}

export const IncomeTrackerPage: React.FC<IncomeTrackerPageProps> = ({
  payments,
  projects,
  onAddPayment,
  onEditPayment,
  onDeletePayment,
  onToggleStatus,
  onOpenShoot,
  currencySymbol = '₹',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PAID' | 'PENDING'>('ALL');
  const [selectedAccountFilter, setSelectedAccountFilter] = useState<string>('ALL');
  const [selectedModeFilter, setSelectedModeFilter] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [receiptPreviewPayment, setReceiptPreviewPayment] = useState<PaymentRecord | null>(null);

  const metrics = calculateIncomeMetrics(payments);

  // Filtered list
  const filteredPayments = payments
    .filter((p) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchClient = (p.clientName || '').toLowerCase().includes(q);
        const matchAccount = (p.receivedInAccount || '').toLowerCase().includes(q);
        const matchService = (p.serviceType || '').toLowerCase().includes(q);
        const matchRef = (p.referenceNumber || '').toLowerCase().includes(q);
        const matchNotes = (p.notes || '').toLowerCase().includes(q);
        if (!matchClient && !matchAccount && !matchService && !matchRef && !matchNotes) return false;
      }

      // Status
      if (statusFilter !== 'ALL' && p.status !== statusFilter) return false;

      // Account
      if (selectedAccountFilter !== 'ALL' && p.receivedInAccount !== selectedAccountFilter) return false;

      // Mode
      if (selectedModeFilter !== 'ALL' && p.paymentMode !== selectedModeFilter) return false;

      return true;
    })
    .sort((a, b) => {
      // Sort by date desc
      const dateA = new Date(`${a.date} ${a.time || '00:00'}`).getTime();
      const dateB = new Date(`${b.date} ${b.time || '00:00'}`).getTime();
      return (dateB || b.createdAt) - (dateA || a.createdAt);
    });

  const handleCopyReceipt = (payment: PaymentRecord) => {
    const text = generatePaymentReceiptText(payment, currencySymbol);
    copyToClipboard(text).then((ok) => {
      if (ok) {
        setCopiedId(payment.id);
        setTimeout(() => setCopiedId(null), 2500);
      }
    });
  };

  const handleExportCsv = () => {
    downloadPaymentsCsv(payments, currencySymbol);
  };

  const getModeBadge = (mode: PaymentMode) => {
    switch (mode) {
      case 'Google Pay':
        return <span className="px-2 py-0.5 rounded-md bg-[#4285F4]/15 text-[#6BA5FF] border border-[#4285F4]/30 text-[11px] font-semibold">📱 GPay</span>;
      case 'PhonePe':
        return <span className="px-2 py-0.5 rounded-md bg-[#6739B7]/15 text-[#B388FF] border border-[#6739B7]/30 text-[11px] font-semibold">🟣 PhonePe</span>;
      case 'Paytm':
        return <span className="px-2 py-0.5 rounded-md bg-[#00B9F5]/15 text-[#60D5FA] border border-[#00B9F5]/30 text-[11px] font-semibold">🔷 Paytm</span>;
      case 'Cash':
        return <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[11px] font-semibold">💵 Cash</span>;
      case 'Bank Transfer':
        return <span className="px-2 py-0.5 rounded-md bg-blue-500/15 text-blue-300 border border-blue-500/30 text-[11px] font-semibold">🏦 Bank Transfer</span>;
      case 'UPI':
        return <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold">⚡ UPI / QR</span>;
      case 'Cheque':
        return <span className="px-2 py-0.5 rounded-md bg-purple-500/15 text-purple-300 border border-purple-500/30 text-[11px] font-semibold">📑 Cheque</span>;
      case 'Card':
        return <span className="px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-300 border border-rose-500/30 text-[11px] font-semibold">💳 Card</span>;
      default:
        return <span className="px-2 py-0.5 rounded-md bg-white/10 text-white/80 border border-white/15 text-[11px] font-semibold">{mode}</span>;
    }
  };

  return (
    <div className="space-y-6 pb-24 animate-fadeIn max-w-4xl mx-auto">
      {/* 1. Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <span className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
              <Wallet className="w-5 h-5" />
            </span>
            Income & Payment Tracker
          </h1>
          <p className="text-xs text-[#A7A7B0] mt-0.5">
            Track client payments, receiving bank accounts, advance tokens, and pending balances
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="export-income-csv-btn"
            onClick={handleExportCsv}
            className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-white/90 border border-white/10 flex items-center gap-1.5 transition active:scale-95"
            title="Download CSV Statement"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>

          <button
            id="add-income-main-btn"
            onClick={onAddPayment}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center gap-1.5 transition active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>+ Record Income</span>
          </button>
        </div>
      </div>

      {/* 2. Key Income Metrics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Total Received */}
        <div className="p-4 rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/30 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase font-bold text-emerald-400 tracking-wider">Total Received</span>
            <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs">
              🟢
            </span>
          </div>
          <p className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">
            {currencySymbol}{metrics.totalReceived.toLocaleString()}
          </p>
          <p className="text-[10px] text-emerald-300/80">
            This Month: <strong className="text-white">{currencySymbol}{metrics.thisMonthReceived.toLocaleString()}</strong>
          </p>
        </div>

        {/* Total Pending */}
        <div className="p-4 rounded-2xl bg-[#FF7A00]/[0.08] border border-[#FF7A00]/30 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase font-bold text-[#FF7A00] tracking-wider">Pending Due</span>
            <span className="w-6 h-6 rounded-full bg-[#FF7A00]/20 text-[#FF7A00] flex items-center justify-center text-xs">
              ⏳
            </span>
          </div>
          <p className="text-xl sm:text-2xl font-black text-[#FF7A00] tracking-tight">
            {currencySymbol}{metrics.totalPending.toLocaleString()}
          </p>
          <p className="text-[10px] text-[#FF7A00]/80">
            Uncollected client balances
          </p>
        </div>

        {/* Total Deals Booked */}
        <div className="p-4 rounded-2xl bg-blue-500/[0.08] border border-blue-500/30 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase font-bold text-blue-400 tracking-wider">Total Deals</span>
            <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center text-xs">
              🎯
            </span>
          </div>
          <p className="text-xl sm:text-2xl font-black text-blue-400 tracking-tight">
            {currencySymbol}{metrics.totalDealsBooked.toLocaleString()}
          </p>
          <p className="text-[10px] text-blue-300/80">
            Total shoot bookings value
          </p>
        </div>

        {/* Receivers Count */}
        <div className="p-4 rounded-2xl bg-purple-500/[0.08] border border-purple-500/30 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase font-bold text-purple-400 tracking-wider">Receivers</span>
            <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs">
              👤
            </span>
          </div>
          <p className="text-xl sm:text-2xl font-black text-purple-300 tracking-tight">
            {metrics.accountBreakdown.length} Persons
          </p>
          <p className="text-[10px] text-purple-300/80">
            Team & self collections
          </p>
        </div>
      </div>

      {/* 3. Receiver-wise Collections Widget (Kiss mai / Kisko Kitna Aaya) */}
      <div className="p-4 rounded-2xl bg-[#181A22] border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-blue-400" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Receiver-Wise Breakdown (Kisko Kitne Paise Mile)
            </h2>
          </div>
          {selectedAccountFilter !== 'ALL' && (
            <button
              onClick={() => setSelectedAccountFilter('ALL')}
              className="text-[11px] text-blue-400 hover:underline cursor-pointer"
            >
              Reset filter
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {metrics.accountBreakdown.map((item) => {
            const isSelected = selectedAccountFilter === item.account;
            return (
              <button
                key={item.account}
                onClick={() => setSelectedAccountFilter(isSelected ? 'ALL' : item.account)}
                className={`p-3 rounded-xl border text-left transition flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-blue-500/20 border-blue-500 ring-1 ring-blue-500/50 text-white'
                    : 'bg-[#101216] border-white/5 hover:border-white/20 text-[#A7A7B0]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium text-white truncate max-w-[120px]">
                    👤 {item.account}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/5 text-white/60">
                    {item.count} txns
                  </span>
                </div>
                <p className="text-sm font-extrabold text-emerald-400">
                  {currencySymbol}{item.total.toLocaleString()}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Filters and Search Bar */}
      <div className="p-3.5 rounded-2xl bg-[#181A22] border border-white/10 space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="search-income-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by client, account, UTR, or note..."
              className="w-full bg-[#101216] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-1 bg-[#101216] p-1 rounded-xl border border-white/10 shrink-0">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                statusFilter === 'ALL'
                  ? 'bg-white/15 text-white shadow-sm'
                  : 'text-[#A7A7B0] hover:text-white'
              }`}
            >
              All ({payments.length})
            </button>
            <button
              onClick={() => setStatusFilter('PAID')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                statusFilter === 'PAID'
                  ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/50 shadow-sm shadow-emerald-500/20'
                  : 'text-[#A7A7B0] hover:text-emerald-300'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
              PAID ({payments.filter((p) => p.status === 'PAID').length})
            </button>
            <button
              onClick={() => setStatusFilter('PENDING')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                statusFilter === 'PENDING'
                  ? 'bg-amber-500/25 text-amber-300 border border-amber-500/50 shadow-sm shadow-amber-500/20'
                  : 'text-[#A7A7B0] hover:text-amber-300'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
              PENDING ({payments.filter((p) => p.status === 'PENDING').length})
            </button>
          </div>
        </div>

        {/* Mode & Account Filters Pill Row */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
          <span className="text-[10px] uppercase font-bold text-white/40 whitespace-nowrap">Mode:</span>
          {['ALL', 'Google Pay', 'PhonePe', 'Cash', 'Bank Transfer', 'Paytm', 'UPI'].map((m) => (
            <button
              key={m}
              onClick={() => setSelectedModeFilter(m)}
              className={`px-2.5 py-1 rounded-lg text-xs whitespace-nowrap transition border ${
                selectedModeFilter === m
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500 font-bold'
                  : 'bg-white/5 text-[#A7A7B0] border-white/5 hover:border-white/20'
              }`}
            >
              {m === 'ALL' ? 'All Modes' : m}
            </button>
          ))}
        </div>
      </div>

      {/* 5. Payments List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#A7A7B0]">
            Transaction Records ({filteredPayments.length})
          </h2>
          <span className="text-xs text-white/50">
            Showing {filteredPayments.length} of {payments.length}
          </span>
        </div>

        {filteredPayments.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#181A22] border border-white/10 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mx-auto text-white/40">
              <Banknote className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-white">No payment records found</p>
            <p className="text-xs text-[#A7A7B0] max-w-sm mx-auto">
              {searchQuery || statusFilter !== 'ALL' || selectedAccountFilter !== 'ALL'
                ? 'Try adjusting your search or filters to see more transactions.'
                : 'Start tracking your shoot income by recording your first payment.'}
            </p>
            <button
              onClick={onAddPayment}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs inline-flex items-center gap-1.5 transition active:scale-95"
            >
              <Plus className="w-4 h-4" /> Record First Payment
            </button>
          </div>
        ) : (
          filteredPayments.map((p) => {
            const isPaid = p.status === 'PAID';
            const remaining =
              p.totalAgreedAmount && p.totalAgreedAmount > p.amount
                ? p.totalAgreedAmount - p.amount
                : 0;

            const linkedProject = p.projectId ? projects.find((proj) => proj.id === p.projectId) : null;

            return (
              <div
                key={p.id}
                className={`p-4 sm:p-5 rounded-2xl border transition space-y-3.5 ${
                  isPaid
                    ? 'bg-[#181A22] border-emerald-500/25 hover:border-emerald-500/45 border-l-4 border-l-emerald-500 shadow-sm shadow-emerald-950/20'
                    : 'bg-[#181A22] border-amber-500/30 hover:border-amber-500/50 border-l-4 border-l-amber-500 shadow-sm shadow-amber-950/20'
                }`}
              >
                {/* Top Row: Client / Source, Status Badge & Amount */}
                <div className="flex items-start justify-between gap-3 flex-wrap sm:flex-nowrap">
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight truncate">
                        {p.clientName}
                      </h3>
                      {p.paymentType && (
                        <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-bold text-white/80 uppercase tracking-wide">
                          {p.paymentType.replace('_', ' ')}
                        </span>
                      )}
                      {linkedProject && (
                        <button
                          onClick={() => onOpenShoot(linkedProject.id)}
                          className="px-2 py-0.5 rounded-md bg-[#FF3B30]/15 text-[#FF7A00] border border-[#FF3B30]/30 text-[10px] font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          <ExternalLink className="w-2.5 h-2.5" /> Shoot View
                        </button>
                      )}
                    </div>

                    <p className="text-xs text-[#A7A7B0] flex items-center gap-1.5">
                      <span>{p.serviceType || 'Promo Shoot'}</span>
                    </p>
                  </div>

                  {/* Status Badge & Amount Display */}
                  <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                    <p
                      className={`text-xl sm:text-2xl font-black tracking-tight ${
                        isPaid ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {currencySymbol}{p.amount.toLocaleString()}
                    </p>

                    {/* Color-Coded Status Badges for Scanability */}
                    {isPaid ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm shadow-emerald-950/40">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 stroke-[2.5]" />
                        PAID
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm shadow-amber-950/40">
                        <Clock className="w-3.5 h-3.5 text-amber-400 stroke-[2.5]" />
                        PENDING
                      </span>
                    )}
                  </div>
                </div>

                {/* Deal Progress / Remaining due info */}
                {p.totalAgreedAmount && (
                  <div className="p-2.5 rounded-xl bg-[#101216] border border-white/5 flex items-center justify-between text-xs text-[#A7A7B0]">
                    <span>
                      Total Package: <strong className="text-white">{currencySymbol}{p.totalAgreedAmount.toLocaleString()}</strong>
                    </span>
                    <span className={remaining > 0 ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'}>
                      {remaining > 0 ? `Remaining Due: ${currencySymbol}${remaining.toLocaleString()}` : '✅ Fully Settled'}
                    </span>
                  </div>
                )}

                {/* Details Badges Grid: Kaise Aaye, Kiss Mai Aaye, Kab Aaye */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-white/5 text-xs">
                  {/* Kaise Aaye */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#A7A7B0] text-[11px]">Mode:</span>
                    {getModeBadge(p.paymentMode)}
                  </div>

                  {/* Kiss Mai / Kisko Receive Hue (Person Name) */}
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-[#A7A7B0] text-[11px] shrink-0">Received by:</span>
                    <span className="px-2 py-0.5 rounded-md bg-blue-500/15 text-blue-300 border border-blue-500/30 text-[11px] font-semibold truncate">
                      👤 {p.receivedInAccount || 'Self'}
                    </span>
                  </div>

                  {/* Kab Aaye */}
                  <div className="flex items-center gap-1.5 sm:justify-end">
                    <Calendar className="w-3.5 h-3.5 text-white/40" />
                    <span className="text-white/80 font-medium text-[11px]">
                      {p.date} {p.time && `• ${p.time}`}
                    </span>
                  </div>
                </div>

                {/* Reference Number & Note */}
                {(p.referenceNumber || p.notes) && (
                  <div className="text-[11px] text-[#A7A7B0] bg-white/[0.02] p-2.5 rounded-xl border border-white/5 space-y-0.5">
                    {p.referenceNumber && (
                      <p>
                        <strong className="text-white/60">UTR / Ref:</strong> {p.referenceNumber}
                      </p>
                    )}
                    {p.notes && (
                      <p>
                        <strong className="text-white/60">Note:</strong> {p.notes}
                      </p>
                    )}
                  </div>
                )}

                {/* Bottom Actions Row */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  {/* Toggle status */}
                  <button
                    onClick={() => onToggleStatus(p.id, isPaid ? 'PENDING' : 'PAID')}
                    className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                      isPaid
                        ? 'bg-white/5 hover:bg-white/10 text-white/70 border-white/10'
                        : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30 shadow-sm shadow-emerald-950/30'
                    }`}
                  >
                    {isPaid ? (
                      <>
                        <Clock className="w-3.5 h-3.5 text-amber-400/80" />
                        Mark as Pending
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        Mark as Received
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1.5">
                    {/* Copy WhatsApp Receipt */}
                    <button
                      onClick={() => handleCopyReceipt(p)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 transition flex items-center gap-1.5 text-xs cursor-pointer"
                      title="Copy Payment Receipt for WhatsApp"
                    >
                      {copiedId === p.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 text-[11px] font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span className="text-[11px] hidden sm:inline font-medium">Receipt</span>
                        </>
                      )}
                    </button>

                    {/* Edit */}
                    <button
                      onClick={() => onEditPayment(p)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 transition cursor-pointer"
                      title="Edit Payment"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => setDeleteConfirmId(p.id)}
                      className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition cursor-pointer"
                      title="Delete Record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#181A22] border border-white/10 rounded-2xl p-5 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-400">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Delete Payment Record?</h3>
                <p className="text-xs text-[#A7A7B0]">This transaction will be permanently removed.</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-white/80 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onDeletePayment(deleteConfirmId);
                  setDeleteConfirmId(null);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition active:scale-95"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
