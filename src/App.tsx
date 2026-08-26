import React, { useState, useEffect, useRef } from 'react';
import {
  ActivePage,
  ShootProject,
  AppSettings,
  MediaTake,
  PaymentRecord,
  PaymentStatus,
} from './types';
import {
  loadProjectsSync,
  loadProjectsFromIndexedDB,
  saveProjects,
  loadActiveProjectIdSync,
  loadActiveProjectIdFromIDB,
  saveActiveProjectId,
  loadSettingsSync,
  loadSettingsFromIDB,
  saveSettings,
  deriveProjectStatus,
  loadPaymentsSync,
  loadPaymentsFromIndexedDB,
  savePayments,
} from './utils/storage';
import { createDemoProject } from './data/demoProject';
import { Header } from './components/Header';
import { BottomNavigation } from './components/BottomNavigation';
import { ShootingRulesModal } from './components/ShootingRulesModal';
import { AiShootAssistModal } from './components/AiShootAssistModal';
import { AddPaymentModal } from './components/AddPaymentModal';
import { generateAiShootPlan } from './data/categories';

// Pages
import { DashboardPage } from './pages/DashboardPage';
import { CreateShootPage } from './pages/CreateShootPage';
import { ShootOverviewPage } from './pages/ShootOverviewPage';
import { OwnerDetailsPage } from './pages/OwnerDetailsPage';
import { PhotoChecklistPage } from './pages/PhotoChecklistPage';
import { VideoChecklistPage } from './pages/VideoChecklistPage';
import { LiveShootPage } from './pages/LiveShootPage';
import { FinalCheckPage } from './pages/FinalCheckPage';
import { PastShootsPage } from './pages/PastShootsPage';
import { IncomeTrackerPage } from './pages/IncomeTrackerPage';
import { SettingsPage } from './pages/SettingsPage';

export const App: React.FC = () => {
  // Synchronous initial fallback state for instant first render
  const [projects, setProjects] = useState<ShootProject[]>(() => loadProjectsSync());
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() => {
    const savedId = loadActiveProjectIdSync();
    if (savedId) return savedId;
    const initial = loadProjectsSync();
    return initial[0]?.id || null;
  });
  const [payments, setPayments] = useState<PaymentRecord[]>(() => loadPaymentsSync());
  const [settings, setSettings] = useState<AppSettings>(() => loadSettingsSync());
  const [activePage, setActivePage] = useState<ActivePage>('dashboard');

  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);
  const [isAiAssistModalOpen, setIsAiAssistModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState<PaymentRecord | null>(null);
  const [defaultPaymentProjectId, setDefaultPaymentProjectId] = useState<string | undefined>(undefined);

  const isHydratedRef = useRef(false);

  // 1. Initial hydration from IndexedDB on component mount
  useEffect(() => {
    async function hydrateFromIndexedDB() {
      try {
        const idbProjects = await loadProjectsFromIndexedDB();
        if (Array.isArray(idbProjects) && idbProjects.length > 0) {
          setProjects(idbProjects);
        }
        const idbActiveId = await loadActiveProjectIdFromIDB();
        if (idbActiveId) {
          setActiveProjectId(idbActiveId);
        }
        const idbPayments = await loadPaymentsFromIndexedDB();
        if (Array.isArray(idbPayments) && idbPayments.length > 0) {
          setPayments(idbPayments);
        }
        const idbSettings = await loadSettingsFromIDB();
        if (idbSettings) {
          setSettings(idbSettings);
        }
      } catch (err) {
        console.warn('IDB hydration warning:', err);
      } finally {
        isHydratedRef.current = true;
      }
    }
    hydrateFromIndexedDB();
  }, []);

  // 2. Immediate auto-save to IndexedDB and localStorage on EVERY state change
  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  useEffect(() => {
    if (activeProjectId) {
      saveActiveProjectId(activeProjectId);
    }
  }, [activeProjectId]);

  useEffect(() => {
    savePayments(payments);
  }, [payments]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const activeProject =
    projects.find((p) => p.id === activeProjectId) || projects[0] || null;

  // Helper to update active project immutably with auto-status computation
  const updateActiveProject = (updater: (prev: ShootProject) => ShootProject) => {
    if (!activeProject) return;
    setProjects((prevProjects) =>
      prevProjects.map((p) => {
        if (p.id === activeProject.id) {
          const updated = updater(p);
          const computedStatus = deriveProjectStatus(updated);
          return {
            ...updated,
            status: computedStatus,
            updatedAt: Date.now(),
          };
        }
        return p;
      })
    );
  };

  // --- Handlers ---
  const handleShootCreated = (newProject: ShootProject) => {
    const freshProject = {
      ...newProject,
      status: deriveProjectStatus(newProject),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setProjects((prev) => [freshProject, ...prev]);
    setActiveProjectId(freshProject.id);

    // If advance token was entered during shoot creation, automatically log the payment record
    if (freshProject.advancePaid && freshProject.advancePaid > 0) {
      const advanceRecord: PaymentRecord = {
        id: `pay_${Date.now()}_adv`,
        projectId: freshProject.id,
        clientName: freshProject.businessName,
        serviceType: `${freshProject.category} Promo Shoot (Advance)`,
        amount: freshProject.advancePaid,
        totalAgreedAmount: freshProject.agreedPrice,
        date: freshProject.shootDate || new Date().toISOString().slice(0, 10),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
        paymentMode: 'Google Pay',
        receivedInAccount: settings.bankAccountName || 'HDFC Bank (Current A/C)',
        paymentType: 'ADVANCE',
        status: 'PAID',
        notes: 'Advance token received upon shoot booking',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setPayments((prev) => [advanceRecord, ...prev]);
    }

    setActivePage('shoot-overview');
  };

  const handleSelectProject = (project: ShootProject) => {
    setActiveProjectId(project.id);
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects((prev) => {
      const remaining = prev.filter((p) => p.id !== projectId);
      if (activeProjectId === projectId) {
        setActiveProjectId(remaining[0]?.id || null);
      }
      return remaining;
    });
  };

  const handleUpdateStatus = (status: ShootProject['status']) => {
    updateActiveProject((prev) => ({ ...prev, status }));
  };

  // --- Payment Hub Handlers ---
  const handleOpenAddPayment = (projectId?: string) => {
    setEditingPayment(null);
    setDefaultPaymentProjectId(projectId || activeProject?.id);
    setIsPaymentModalOpen(true);
  };

  const handleEditPayment = (payment: PaymentRecord) => {
    setEditingPayment(payment);
    setDefaultPaymentProjectId(payment.projectId);
    setIsPaymentModalOpen(true);
  };

  const handleSavePayment = (saved: PaymentRecord) => {
    setPayments((prev) => {
      const exists = prev.some((p) => p.id === saved.id);
      if (exists) {
        return prev.map((p) => (p.id === saved.id ? saved : p));
      }
      return [saved, ...prev];
    });

    // Also update project's advance / agreed if applicable
    if (saved.projectId) {
      setProjects((prevProjects) =>
        prevProjects.map((p) => {
          if (p.id === saved.projectId) {
            return {
              ...p,
              agreedPrice: saved.totalAgreedAmount || p.agreedPrice,
              advancePaid:
                saved.paymentType === 'ADVANCE' || saved.paymentType === 'FULL_PAYMENT'
                  ? saved.amount
                  : p.advancePaid,
              updatedAt: Date.now(),
            };
          }
          return p;
        })
      );
    }
  };

  const handleDeletePayment = (paymentId: string) => {
    setPayments((prev) => prev.filter((p) => p.id !== paymentId));
  };

  const handleTogglePaymentStatus = (paymentId: string, newStatus: PaymentStatus) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === paymentId ? { ...p, status: newStatus, updatedAt: Date.now() } : p))
    );
  };

  // --- Owner Details Handlers ---
  const handleToggleOwnerItem = (itemId: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      ownerDetails: prev.ownerDetails.map((item) =>
        item.id === itemId ? { ...item, isCollected: !item.isCollected } : item
      ),
    }));
  };

  const handleUpdateOwnerDetailValue = (itemId: string, value: string, notes?: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      ownerDetails: prev.ownerDetails.map((item) =>
        item.id === itemId
          ? {
              ...item,
              value,
              notes: notes !== undefined ? notes : item.notes,
              isCollected: Boolean(value.trim()) || item.isCollected,
            }
          : item
      ),
    }));
  };

  const handleAddCustomOwnerItem = (label: string, description?: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      ownerDetails: [
        ...prev.ownerDetails,
        {
          id: `custom_owner_${Date.now()}`,
          label,
          description: description || '',
          isCollected: false,
          value: '',
          isCustom: true,
        },
      ],
    }));
  };

  const handleDeleteCustomOwnerItem = (itemId: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      ownerDetails: prev.ownerDetails.filter((item) => item.id !== itemId),
    }));
  };

  // --- Photos Handlers ---
  const handleTogglePhotoDone = (photoId: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      photos: prev.photos.map((p) => (p.id === photoId ? { ...p, isDone: !p.isDone } : p)),
    }));
  };

  const handleAddPhotoTake = (photoId: string, take: MediaTake) => {
    updateActiveProject((prev) => ({
      ...prev,
      photos: prev.photos.map((p) =>
        p.id === photoId ? { ...p, takes: [...p.takes, take], isDone: true } : p
      ),
    }));
  };

  const handleDeletePhotoTake = (photoId: string, takeId: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      photos: prev.photos.map((p) =>
        p.id === photoId ? { ...p, takes: p.takes.filter((t) => t.id !== takeId) } : p
      ),
    }));
  };

  const handleRetakePhoto = (photoId: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      photos: prev.photos.map((p) => (p.id === photoId ? { ...p, takes: [] } : p)),
    }));
  };

  const handleUpdatePhotoNotes = (photoId: string, notes: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      photos: prev.photos.map((p) => (p.id === photoId ? { ...p, notes } : p)),
    }));
  };

  const handleAddCustomPhoto = (name: string, description: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      photos: [
        ...prev.photos,
        {
          id: `custom_photo_${Date.now()}`,
          name,
          description,
          isDone: false,
          takes: [],
          isCustom: true,
        },
      ],
    }));
  };

  const handleDeleteCustomPhoto = (photoId: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      photos: prev.photos.filter((p) => p.id !== photoId),
    }));
  };

  // --- Videos Handlers ---
  const handleToggleVideoDone = (videoId: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      videos: prev.videos.map((v) => (v.id === videoId ? { ...v, isDone: !v.isDone } : v)),
    }));
  };

  const handleAddVideoTake = (videoId: string, take: MediaTake) => {
    updateActiveProject((prev) => ({
      ...prev,
      videos: prev.videos.map((v) =>
        v.id === videoId ? { ...v, takes: [...v.takes, take], isDone: true } : v
      ),
    }));
  };

  const handleDeleteVideoTake = (videoId: string, takeId: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      videos: prev.videos.map((v) =>
        v.id === videoId ? { ...v, takes: v.takes.filter((t) => t.id !== takeId) } : v
      ),
    }));
  };

  const handleRetakeVideo = (videoId: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      videos: prev.videos.map((v) => (v.id === videoId ? { ...v, takes: [] } : v)),
    }));
  };

  const handleUpdateVideoNotes = (videoId: string, notes: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      videos: prev.videos.map((v) => (v.id === videoId ? { ...v, notes } : v)),
    }));
  };

  const handleAddCustomVideo = (name: string, purpose: string, duration: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      videos: [
        ...prev.videos,
        {
          id: `custom_video_${Date.now()}`,
          name,
          purpose,
          recommendedDuration: duration,
          isDone: false,
          takes: [],
          categoryTag: 'Custom',
          isCustom: true,
        },
      ],
    }));
  };

  const handleDeleteCustomVideo = (videoId: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      videos: prev.videos.filter((v) => v.id !== videoId),
    }));
  };

  const handleSaveActiveShotIndex = (index: number) => {
    updateActiveProject((prev) => {
      if (prev.activeShotIndex === index) return prev;
      return { ...prev, activeShotIndex: index };
    });
  };

  // --- Final Checks Handlers ---
  const handleToggleFinalCheck = (id: string) => {
    updateActiveProject((prev) => ({
      ...prev,
      finalChecks: prev.finalChecks.map((f) => (f.id === id ? { ...f, isChecked: !f.isChecked } : f)),
    }));
  };

  const handleMarkAllFinalChecks = () => {
    updateActiveProject((prev) => ({
      ...prev,
      finalChecks: prev.finalChecks.map((f) => ({ ...f, isChecked: true })),
      status: 'COMPLETED',
    }));
  };

  // --- AI Shoot Assist Apply ---
  const handleApplyAiPlan = (plan: ReturnType<typeof generateAiShootPlan>) => {
    if (!activeProject) return;

    updateActiveProject((prev) => {
      // Append AI questions if not already present
      const newOwnerDetails = [...prev.ownerDetails];
      plan.customOwnerQuestions.forEach((q, i) => {
        newOwnerDetails.push({
          id: `ai_q_${Date.now()}_${i}`,
          label: q,
          description: `AI Smart Question for ${plan.detectedSubtype}`,
          isCollected: false,
          value: '',
          isCustom: true,
        });
      });

      // Append AI video shots
      const newVideoShots = [...prev.videos];
      plan.customVideoShots.forEach((shot, i) => {
        newVideoShots.push({
          id: `ai_shot_${Date.now()}_${i}`,
          name: shot.name,
          purpose: shot.purpose,
          recommendedDuration: shot.duration,
          isDone: false,
          takes: [],
          categoryTag: 'AI Hero',
          isCustom: true,
          required: true,
        });
      });

      return {
        ...prev,
        ownerDetails: newOwnerDetails,
        videos: newVideoShots,
        notes: prev.notes
          ? `${prev.notes}\n[AI Strategy]: ${plan.detectedSubtype} - Hero: ${plan.heroItemSuggestion}`
          : `[AI Strategy]: ${plan.detectedSubtype} - Hero: ${plan.heroItemSuggestion}`,
      };
    });
  };

  const handleResetDemo = () => {
    const demo = createDemoProject();
    setProjects([demo]);
    setActiveProjectId(demo.id);
    setActivePage('dashboard');
  };

  const handleClearAll = () => {
    setProjects([]);
    setActiveProjectId(null);
    setActivePage('dashboard');
  };

  const handleImportProjects = (imported: ShootProject[]) => {
    const normalized = imported.map((p) => ({
      ...p,
      status: deriveProjectStatus(p),
    }));
    setProjects(normalized);
    if (normalized.length > 0) {
      setActiveProjectId(normalized[0].id);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white flex flex-col antialiased selection:bg-[#FF3B30]/30 selection:text-white">
      {/* Top Header App Bar */}
      <Header
        activePage={activePage}
        onNavigate={setActivePage}
        activeProject={activeProject}
        onOpenRules={() => setIsRulesModalOpen(true)}
        onOpenAiAssist={() => setIsAiAssistModalOpen(true)}
      />

      {/* Main Page Content Body */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-28 md:pb-12">
        {activePage === 'dashboard' && (
          <DashboardPage
            activeProject={activeProject}
            allProjects={projects}
            payments={payments}
            onNavigate={setActivePage}
            onSelectProject={handleSelectProject}
            onOpenRules={() => setIsRulesModalOpen(true)}
            onOpenAiAssist={() => setIsAiAssistModalOpen(true)}
            onOpenAddPayment={() => handleOpenAddPayment()}
            onDeleteProject={handleDeleteProject}
          />
        )}

        {activePage === 'create-shoot' && (
          <CreateShootPage
            onShootCreated={handleShootCreated}
            onNavigate={setActivePage}
            onOpenAiAssist={() => setIsAiAssistModalOpen(true)}
          />
        )}

        {activePage === 'shoot-overview' && activeProject && (
          <ShootOverviewPage
            project={activeProject}
            projectPayments={payments.filter((p) => p.projectId === activeProject.id)}
            onNavigate={setActivePage}
            onUpdateStatus={handleUpdateStatus}
            onOpenAddPayment={(projId) => handleOpenAddPayment(projId)}
          />
        )}

        {activePage === 'income-tracker' && (
          <IncomeTrackerPage
            payments={payments}
            projects={projects}
            onAddPayment={() => handleOpenAddPayment()}
            onEditPayment={handleEditPayment}
            onDeletePayment={handleDeletePayment}
            onToggleStatus={handleTogglePaymentStatus}
            onOpenShoot={(projId) => {
              const p = projects.find((item) => item.id === projId);
              if (p) {
                setActiveProjectId(p.id);
                setActivePage('shoot-overview');
              }
            }}
          />
        )}

        {activePage === 'owner-details' && activeProject && (
          <OwnerDetailsPage
            ownerDetails={activeProject.ownerDetails}
            businessName={activeProject.businessName}
            onToggleItem={handleToggleOwnerItem}
            onUpdateValue={handleUpdateOwnerDetailValue}
            onAddCustomItem={handleAddCustomOwnerItem}
            onDeleteCustomItem={handleDeleteCustomOwnerItem}
          />
        )}

        {activePage === 'photo-checklist' && activeProject && (
          <PhotoChecklistPage
            photos={activeProject.photos}
            businessName={activeProject.businessName}
            category={activeProject.category}
            onToggleDone={handleTogglePhotoDone}
            onAddTake={handleAddPhotoTake}
            onDeleteTake={handleDeletePhotoTake}
            onRetake={handleRetakePhoto}
            onUpdateNotes={handleUpdatePhotoNotes}
            onAddCustomPhoto={handleAddCustomPhoto}
            onDeleteCustomPhoto={handleDeleteCustomPhoto}
          />
        )}

        {activePage === 'video-checklist' && activeProject && (
          <VideoChecklistPage
            videos={activeProject.videos}
            businessName={activeProject.businessName}
            category={activeProject.category}
            onToggleDone={handleToggleVideoDone}
            onAddTake={handleAddVideoTake}
            onDeleteTake={handleDeleteVideoTake}
            onRetake={handleRetakeVideo}
            onUpdateNotes={handleUpdateVideoNotes}
            onAddCustomVideo={handleAddCustomVideo}
            onDeleteCustomVideo={handleDeleteCustomVideo}
            onStartLiveMode={() => setActivePage('live-shoot')}
            onOpenRules={() => setIsRulesModalOpen(true)}
          />
        )}

        {activePage === 'live-shoot' && activeProject && (
          <LiveShootPage
            project={activeProject}
            onNavigate={setActivePage}
            onToggleDone={handleToggleVideoDone}
            onAddTake={handleAddVideoTake}
            onDeleteTake={handleDeleteVideoTake}
            onRetake={handleRetakeVideo}
            onSaveActiveShotIndex={handleSaveActiveShotIndex}
          />
        )}

        {activePage === 'final-check' && activeProject && (
          <FinalCheckPage
            project={activeProject}
            onNavigate={setActivePage}
            onToggleFinalCheck={handleToggleFinalCheck}
            onMarkAllFinalChecks={handleMarkAllFinalChecks}
            onUpdateStatus={handleUpdateStatus}
          />
        )}

        {activePage === 'past-shoots' && (
          <PastShootsPage
            projects={projects}
            onSelectProject={handleSelectProject}
            onNavigate={setActivePage}
            onDeleteProject={handleDeleteProject}
          />
        )}

        {activePage === 'settings' && (
          <SettingsPage
            settings={settings}
            onUpdateSettings={setSettings}
            allProjects={projects}
            onImportProjects={handleImportProjects}
            onResetDemo={handleResetDemo}
            onClearAll={handleClearAll}
            onOpenRules={() => setIsRulesModalOpen(true)}
          />
        )}
      </main>

      {/* Sticky Bottom Navigation */}
      <BottomNavigation
        activePage={activePage}
        onNavigate={setActivePage}
        activeProject={activeProject}
      />

      {/* Modals */}
      <ShootingRulesModal
        isOpen={isRulesModalOpen}
        onClose={() => setIsRulesModalOpen(false)}
      />

      <AiShootAssistModal
        isOpen={isAiAssistModalOpen}
        onClose={() => setIsAiAssistModalOpen(false)}
        currentCategory={activeProject?.category || 'Cafe'}
        onApplyPlan={handleApplyAiPlan}
      />

      <AddPaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onSave={handleSavePayment}
        editingPayment={editingPayment}
        projects={projects}
        defaultProjectId={defaultPaymentProjectId}
      />
    </div>
  );
};

export default App;
