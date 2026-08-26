import { get, set, del } from 'idb-keyval';
import { ShootProject, AppSettings, ShootStatus, PaymentRecord } from '../types';
import { createDemoProject } from '../data/demoProject';
import { createDemoPayments, DEFAULT_PRESET_ACCOUNTS } from '../data/demoPayments';

const IDB_PROJECTS_KEY = 'promo_shoot_projects_idb_v2';
const IDB_ACTIVE_ID_KEY = 'promo_shoot_active_id_idb_v2';
const IDB_SETTINGS_KEY = 'promo_shoot_settings_idb_v2';
const IDB_PAYMENTS_KEY = 'promo_shoot_payments_idb_v2';

const LS_PROJECTS_BACKUP = 'promo_shoot_projects_ls_backup_v2';
const LS_ACTIVE_ID_BACKUP = 'promo_shoot_active_id_ls_backup_v2';
const LS_SETTINGS_BACKUP = 'promo_shoot_settings_ls_backup_v2';
const LS_PAYMENTS_BACKUP = 'promo_shoot_payments_ls_backup_v2';

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  defaultVideoDuration: '5–8s',
  defaultResolution: '4K 60fps (9:16 Vertical)',
  defaultCategory: 'Cafe',
  hapticFeedback: true,
  autoAdvanceShot: true,
  creatorName: 'Creator',
  creatorInstagram: '@promoshooter',
  currencySymbol: '₹',
  presetAccounts: DEFAULT_PRESET_ACCOUNTS,
  defaultReceivingAccount: 'Self (Khud)',
};

/**
 * Calculates accurate overall progress and category breakdown.
 */
export function calculateProjectProgress(project: ShootProject) {
  const infoTotal = project.ownerDetails?.length || 0;
  const infoDone = project.ownerDetails?.filter((d) => d.isCollected || (d.value && d.value.trim().length > 0)).length || 0;

  const photoTotal = project.photos?.length || 0;
  const photoDone = project.photos?.filter((p) => p.isDone || (p.takes && p.takes.length > 0)).length || 0;

  const videoTotal = project.videos?.length || 0;
  const videoDone = project.videos?.filter((v) => v.isDone || (v.takes && v.takes.length > 0)).length || 0;

  const finalCheckTotal = project.finalChecks?.length || 0;
  const finalCheckDone = project.finalChecks?.filter((f) => f.isChecked).length || 0;

  const totalItems = infoTotal + photoTotal + videoTotal;
  const totalCompleted = infoDone + photoDone + videoDone;

  const overallPercent = totalItems > 0 ? Math.round((totalCompleted / totalItems) * 100) : 0;

  return {
    infoDone,
    infoTotal,
    photoDone,
    photoTotal,
    videoDone,
    videoTotal,
    finalCheckDone,
    finalCheckTotal,
    totalCompleted,
    totalItems,
    overallPercent,
  };
}

/**
 * Automatically computes project status based on actual checklist completion.
 * 🔴 NOT STARTED: No checklist items completed
 * 🟠 IN PROGRESS: At least one item completed but not finished
 * 🟢 COMPLETED: All required checklist items completed (100%)
 */
export function deriveProjectStatus(project: ShootProject): ShootStatus {
  if (project.status === 'COMPLETED') {
    return 'COMPLETED';
  }

  const allFinalChecked =
    project.finalChecks &&
    project.finalChecks.length > 0 &&
    project.finalChecks.every((f) => f.isChecked);

  if (allFinalChecked) {
    return 'COMPLETED';
  }

  const progress = calculateProjectProgress(project);

  if (progress.totalItems > 0 && progress.totalCompleted === progress.totalItems) {
    return 'COMPLETED';
  }

  if (progress.totalCompleted > 0 || (project.finalChecks && project.finalChecks.some((f) => f.isChecked))) {
    return 'IN PROGRESS';
  }

  return 'NOT STARTED';
}

/**
 * Finds the index of the first incomplete video shot.
 * Returns -1 if all are complete.
 */
export function getNextIncompleteVideoIndex(project: ShootProject): number {
  if (!project.videos || project.videos.length === 0) return 0;
  const index = project.videos.findIndex((v) => !v.isDone && (!v.takes || v.takes.length === 0));
  return index !== -1 ? index : 0;
}

/**
 * Formats a timestamp into human-readable format:
 * e.g., "Today, 5:42 PM", "Yesterday, 3:15 PM", "Aug 25, 5:42 PM"
 */
export function formatLastUpdated(timestamp: number): string {
  if (!timestamp) return 'Just now';
  const now = new Date();
  const date = new Date(timestamp);

  const isToday =
    now.getFullYear() === date.getFullYear() &&
    now.getMonth() === date.getMonth() &&
    now.getDate() === date.getDate();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    yesterday.getFullYear() === date.getFullYear() &&
    yesterday.getMonth() === date.getMonth() &&
    yesterday.getDate() === date.getDate();

  const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

  if (isToday) {
    return `Today, ${timeStr}`;
  }
  if (isYesterday) {
    return `Yesterday, ${timeStr}`;
  }

  const dateStr = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  return `${dateStr}, ${timeStr}`;
}

/**
 * Synchronous initial load from localStorage cache (for zero-latency UI paint).
 */
export function loadProjectsSync(): ShootProject[] {
  try {
    const raw = localStorage.getItem(LS_PROJECTS_BACKUP);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((p) => ({
          ...p,
          status: deriveProjectStatus(p),
        }));
      }
    }
  } catch (e) {
    console.warn('Could not read sync localStorage projects:', e);
  }
  const demo = createDemoProject();
  return [demo];
}

/**
 * Asynchronous load from IndexedDB (the primary persistent store).
 */
export async function loadProjectsFromIndexedDB(): Promise<ShootProject[]> {
  try {
    const idbData = await get<ShootProject[]>(IDB_PROJECTS_KEY);
    if (Array.isArray(idbData) && idbData.length > 0) {
      const normalized = idbData.map((p) => ({
        ...p,
        status: deriveProjectStatus(p),
      }));
      // Mirror to localStorage
      try {
        localStorage.setItem(LS_PROJECTS_BACKUP, JSON.stringify(normalized));
      } catch {}
      return normalized;
    }
  } catch (err) {
    console.error('IndexedDB load error, falling back to localStorage:', err);
  }

  return loadProjectsSync();
}

/**
 * Saves projects to both IndexedDB and localStorage immediately.
 */
export async function saveProjects(projects: ShootProject[]): Promise<void> {
  const updatedProjects = projects.map((p) => ({
    ...p,
    status: deriveProjectStatus(p),
  }));

  // 1. Save to IndexedDB (unlimited capacity for high-res base64 media & rich data)
  try {
    await set(IDB_PROJECTS_KEY, updatedProjects);
  } catch (err) {
    console.error('Failed to write to IndexedDB:', err);
  }

  // 2. Mirror to localStorage (stripping excessively large base64 strings if quota exceeded)
  try {
    localStorage.setItem(LS_PROJECTS_BACKUP, JSON.stringify(updatedProjects));
  } catch (quotaError) {
    try {
      // Fallback: store without huge media payloads to preserve text metadata
      const leanProjects = updatedProjects.map((p) => ({
        ...p,
        photos: p.photos.map((ph) => ({
          ...ph,
          takes: ph.takes.map((t) => ({ ...t, dataUrl: t.dataUrl.length > 1000 ? '' : t.dataUrl })),
        })),
        videos: p.videos.map((v) => ({
          ...v,
          takes: v.takes.map((t) => ({ ...t, dataUrl: t.dataUrl.length > 1000 ? '' : t.dataUrl })),
        })),
      }));
      localStorage.setItem(LS_PROJECTS_BACKUP, JSON.stringify(leanProjects));
    } catch {}
  }
}

export function loadActiveProjectIdSync(): string | null {
  try {
    return localStorage.getItem(LS_ACTIVE_ID_BACKUP);
  } catch {
    return null;
  }
}

export async function loadActiveProjectIdFromIDB(): Promise<string | null> {
  try {
    const id = await get<string>(IDB_ACTIVE_ID_KEY);
    if (id) return id;
  } catch {}
  return loadActiveProjectIdSync();
}

export async function saveActiveProjectId(id: string): Promise<void> {
  try {
    await set(IDB_ACTIVE_ID_KEY, id);
    localStorage.setItem(LS_ACTIVE_ID_BACKUP, id);
  } catch (err) {
    try {
      localStorage.setItem(LS_ACTIVE_ID_BACKUP, id);
    } catch {}
  }
}

export function loadSettingsSync(): AppSettings {
  try {
    const raw = localStorage.getItem(LS_SETTINGS_BACKUP);
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_SETTINGS;
}

export async function loadSettingsFromIDB(): Promise<AppSettings> {
  try {
    const s = await get<AppSettings>(IDB_SETTINGS_KEY);
    if (s) return { ...DEFAULT_SETTINGS, ...s };
  } catch {}
  return loadSettingsSync();
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  try {
    await set(IDB_SETTINGS_KEY, settings);
    localStorage.setItem(LS_SETTINGS_BACKUP, JSON.stringify(settings));
  } catch {
    try {
      localStorage.setItem(LS_SETTINGS_BACKUP, JSON.stringify(settings));
    } catch {}
  }
}

export function loadPaymentsSync(): PaymentRecord[] {
  try {
    const raw = localStorage.getItem(LS_PAYMENTS_BACKUP);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error reading payments from localStorage:', err);
  }
  const demoPayments = createDemoPayments();
  try {
    localStorage.setItem(LS_PAYMENTS_BACKUP, JSON.stringify(demoPayments));
  } catch {}
  return demoPayments;
}

export async function loadPaymentsFromIndexedDB(): Promise<PaymentRecord[]> {
  try {
    const fromIDB = await get<PaymentRecord[]>(IDB_PAYMENTS_KEY);
    if (fromIDB && Array.isArray(fromIDB) && fromIDB.length > 0) {
      try {
        localStorage.setItem(LS_PAYMENTS_BACKUP, JSON.stringify(fromIDB));
      } catch {}
      return fromIDB;
    }
  } catch (err) {
    console.error('IDB load payments error, falling back:', err);
  }
  return loadPaymentsSync();
}

export async function savePayments(payments: PaymentRecord[]): Promise<void> {
  try {
    await set(IDB_PAYMENTS_KEY, payments);
  } catch (err) {
    console.error('Failed to write payments to IDB:', err);
  }
  try {
    localStorage.setItem(LS_PAYMENTS_BACKUP, JSON.stringify(payments));
  } catch {}
}

export interface IncomeMetrics {
  totalReceived: number;
  totalPending: number;
  totalDealsBooked: number;
  thisMonthReceived: number;
  thisMonthPending: number;
  accountBreakdown: { account: string; total: number; count: number }[];
  modeBreakdown: { mode: string; total: number; count: number }[];
  clientBreakdown: { client: string; total: number; count: number; pending: number }[];
}

export function calculateIncomeMetrics(payments: PaymentRecord[]): IncomeMetrics {
  let totalReceived = 0;
  let totalPending = 0;
  let thisMonthReceived = 0;
  let thisMonthPending = 0;

  const now = new Date();
  const currentYearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  const accountMap: Record<string, { total: number; count: number }> = {};
  const modeMap: Record<string, { total: number; count: number }> = {};
  const clientMap: Record<string, { total: number; count: number; pending: number }> = {};

  payments.forEach((p) => {
    const isThisMonth = p.date ? p.date.startsWith(currentYearMonth) : false;

    if (p.status === 'PAID') {
      totalReceived += p.amount || 0;
      if (isThisMonth) thisMonthReceived += p.amount || 0;

      // Account breakdown
      const acc = p.receivedInAccount || 'Unspecified Account';
      if (!accountMap[acc]) accountMap[acc] = { total: 0, count: 0 };
      accountMap[acc].total += p.amount || 0;
      accountMap[acc].count += 1;

      // Mode breakdown
      const mode = p.paymentMode || 'Other';
      if (!modeMap[mode]) modeMap[mode] = { total: 0, count: 0 };
      modeMap[mode].total += p.amount || 0;
      modeMap[mode].count += 1;
    } else {
      totalPending += p.amount || 0;
      if (isThisMonth) thisMonthPending += p.amount || 0;
    }

    // Client breakdown
    const client = p.clientName || 'Unnamed Client';
    if (!clientMap[client]) clientMap[client] = { total: 0, count: 0, pending: 0 };
    if (p.status === 'PAID') {
      clientMap[client].total += p.amount || 0;
      clientMap[client].count += 1;
    } else {
      clientMap[client].pending += p.amount || 0;
    }
  });

  const accountBreakdown = Object.entries(accountMap)
    .map(([account, data]) => ({ account, total: data.total, count: data.count }))
    .sort((a, b) => b.total - a.total);

  const modeBreakdown = Object.entries(modeMap)
    .map(([mode, data]) => ({ mode, total: data.total, count: data.count }))
    .sort((a, b) => b.total - a.total);

  const clientBreakdown = Object.entries(clientMap)
    .map(([client, data]) => ({ client, total: data.total, count: data.count, pending: data.pending }))
    .sort((a, b) => b.total - a.total);

  return {
    totalReceived,
    totalPending,
    totalDealsBooked: totalReceived + totalPending,
    thisMonthReceived,
    thisMonthPending,
    accountBreakdown,
    modeBreakdown,
    clientBreakdown,
  };
}

/**
 * Resets storage back to initial sample demo state.
 */
export async function resetAllDataToDemo(): Promise<{ projects: ShootProject[]; payments: PaymentRecord[] }> {
  const demo = createDemoProject();
  const demoPayments = createDemoPayments();
  await saveProjects([demo]);
  await savePayments(demoPayments);
  await saveActiveProjectId(demo.id);
  return { projects: [demo], payments: demoPayments };
}

