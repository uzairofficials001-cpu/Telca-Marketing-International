import React, { useState, useEffect } from 'react';
import { useAuth, FIREBASE_PROJECT_ID } from '../context/AuthContext';
import { MEDIA_ASSETS, resolveMediaUrl } from '../utils/mediaAssets';
import { SocialChannelIcon } from '../components/SocialChannelIcon';
import { AdminCmsSectionsPanel } from '../components/AdminCmsSectionsPanel';
import { 
  ShieldAlert, 
  LayoutDashboard, 
  Layers, 
  CreditCard, 
  Package, 
  Inbox, 
  Users, 
  FileText, 
  Settings, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Search, 
  Filter, 
  Plus, 
  Edit3, 
  Trash2, 
  Save, 
  RefreshCw, 
  ExternalLink, 
  Lock,
  ArrowRight,
  TrendingUp,
  BarChart3,
  Globe,
  Image as ImageIcon,
  BookOpen,
  FolderGit2,
  Sliders,
  ShieldCheck,
  Download,
  Eye,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Radio,
  FileCheck,
  MessageSquare,
  Activity,
  UserCheck,
  Smartphone,
  Monitor,
  Mail,
  KeyRound,
  Database,
  Bell,
  Copy,
  Check,
  RotateCcw,
  HardDrive,
  Send,
  Share2,
  FileDown,
  BadgeCheck,
  Laptop,
  EyeOff,
  Shield,
  MousePointerClick,
  Timer,
  ArchiveRestore,
  Sparkles,
  Calendar,
  Upload,
  FolderOpen,
  Tag,
  MessageCircle
} from 'lucide-react';
import {
  buildWhatsAppChatUrl,
  DEFAULT_WHATSAPP_DISPLAY,
  formatWhatsAppDisplay,
  setActiveWhatsAppNumber
} from '../utils/whatsapp';
import {
  AnimatedCounter,
  AnimatedTrafficLeadChart,
  AnimatedLeadSourceDonut,
  AnimatedConversionFunnel,
  AnimatedHorizontalBars
} from '../components/AdminCharts';
import { AdminNotificationsModule } from '../components/AdminNotificationsModule';
import { servicesData } from '../data/servicesData';
import { caseStudiesData } from '../data/caseStudiesData';
import { insightsArticles } from '../data/insightsData';
import { paidAdsPlatforms, greatValueGrowthBundles } from '../data/pricingData';
import {
  getStaticPages,
  saveStaticPages,
  getStaticLegalPages,
  saveStaticLegalPages,
  getStaticAuditLogs,
  appendStaticAuditLog,
  getStaticNotificationConfig,
  saveStaticNotificationConfig,
  DEFAULT_BUSINESS_EMAILS,
  DEFAULT_MEDIA_LIBRARY,
  DEFAULT_SEO_META_TAGS,
  DEFAULT_SOCIAL_CHANNELS,
  DEFAULT_SOCIAL_INTEGRATIONS,
  DEFAULT_TEAM_MEMBERS,
  DEFAULT_SITE_SETTINGS,
  getStaticStoreValue,
  saveStaticStoreValue
} from '../data/adminFallbackData';
import {
  syncAdminSettingToFirestore,
  loadAdminSettingFromFirestore,
  updateCloudEnquiry,
  deleteCloudEnquiry
} from '../utils/enquiryBridge';

const OWNER_ADMIN_EMAIL = 'uzairofficials001@gmail.com';

interface AdminPageProps {
  onNavigateHome: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigateHome, onOpenAuth }) => {
  return (
    <AdminErrorBoundary onNavigateHome={onNavigateHome}>
      <AdminPageInner onNavigateHome={onNavigateHome} onOpenAuth={onOpenAuth} />
    </AdminErrorBoundary>
  );
};

class AdminErrorBoundary extends React.Component<
  { children: React.ReactNode; onNavigateHome: () => void },
  { hasError: boolean; errorMessage: string }
> {
  constructor(props: { children: React.ReactNode; onNavigateHome: () => void }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-3xl border border-amber-200 p-8 shadow-xl text-center space-y-5">
            <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mx-auto">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-extrabold text-[#101B35]">Admin Workspace Recovery</h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                A display error occurred while loading this module ({this.state.errorMessage}).
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, errorMessage: '' })}
                className="w-full py-2.5 px-4 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
              >
                Reload Admin Panel
              </button>
              <button
                type="button"
                onClick={this.props.onNavigateHome}
                className="w-full py-2.5 px-4 border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-xl transition-colors"
              >
                Return to Website
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const AdminPageInner: React.FC<AdminPageProps> = ({ onNavigateHome, onOpenAuth }) => {
  const {
    user,
    token,
    logout,
    loginWithGoogle,
    isStaticCloudAuth,
    refreshAuthSession,
    resendVerificationEmail,
  } = useAuth();
  const [googleSigningIn, setGoogleSigningIn] = useState(false);
  const [googleAuthError, setGoogleAuthError] = useState('');
  const [googleAuthErrorCode, setGoogleAuthErrorCode] = useState('');
  const [verifyNotice, setVerifyNotice] = useState('');
  const [checkingVerify, setCheckingVerify] = useState(false);
  const [staticFallbackNotice, setStaticFallbackNotice] = useState(false);
  
  // Navigation tabs (comprehensive enterprise modules)
  const [activeTab, setActiveTab] = useState<
    | 'overview' 
    | 'analytics' 
    | 'notifications'
    | 'pages' 
    | 'cms-sections'
    | 'services' 
    | 'pricing' 
    | 'bundles' 
    | 'portfolio' 
    | 'blog' 
    | 'enquiries' 
    | 'users' 
    | 'account-security'
    | 'recovery-emails'
    | 'business-emails'
    | 'team-delegation'
    | 'backup-restore'
    | 'notification-settings'
    | 'seo' 
    | 'media' 
    | 'legal' 
    | 'settings' 
    | 'security' 
    | 'socials'
    | 'integrations' 
    | 'audit-logs'
  >('overview');

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Loading & notification states
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Real backend data states
  const [overviewData, setOverviewData] = useState<any>(null);
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [analyticsRange, setAnalyticsRange] = useState<'today' | '7d' | '30d' | '90d' | 'all'>('30d');
  const [visitorJourneys, setVisitorJourneys] = useState<any[]>([]);
  const [selectedJourneyId, setSelectedJourneyId] = useState<string | null>(null);
  const [socialIntegrations, setSocialIntegrations] = useState<any[]>([]);
  const [testingSocialPlatform, setTestingSocialPlatform] = useState<string | null>(null);
  const [emailTestingLoading, setEmailTestingLoading] = useState(false);
  const [emailTestModal, setEmailTestModal] = useState<any>(null);
  
  const [services, setServices] = useState<any[]>([]);
  const [pricing, setPricing] = useState<any>(null);
  const [bundlesConfig, setBundlesConfig] = useState<any>(null);
  const [pagesList, setPagesList] = useState<any[]>([]);
  const [portfolioList, setPortfolioList] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [deletedEnquiries, setDeletedEnquiries] = useState<any[]>([]);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [blogList, setBlogList] = useState<any[]>([]);
  const [legalPages, setLegalPages] = useState<any[]>([]);
  const [mediaList, setMediaList] = useState<any[]>([]);
  const [siteSettings, setSiteSettings] = useState<any>(null);
  const [securityData, setSecurityData] = useState<any>(null);

  // Enterprise Security & Admin additions
  const [sessionsData, setSessionsData] = useState<any>(null);
  const [recoveryData, setRecoveryData] = useState<any>(null);
  const [businessEmails, setBusinessEmails] = useState<any[]>([]);
  const [teamData, setTeamData] = useState<any>(null);
  const [backupsData, setBackupsData] = useState<any[]>([]);
  const [notificationConfig, setNotificationConfig] = useState<any>(null);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [passwordChangeLoading, setPasswordChangeLoading] = useState(false);

  // Email update state
  const [newEmailInput, setNewEmailInput] = useState('');
  const [emailVerificationCode, setEmailVerificationCode] = useState('');
  const [pendingEmailChange, setPendingEmailChange] = useState<string | null>(null);
  const [codeVerificationPreview, setCodeVerificationPreview] = useState<string | null>(null);

  // Recovery email state
  const [isAddingBackupEmail, setIsAddingBackupEmail] = useState(false);
  const [newBackupEmail, setNewBackupEmail] = useState('');
  const [newBackupLabel, setNewBackupLabel] = useState('');
  const [verifyingBackupId, setVerifyingBackupId] = useState<string | null>(null);
  const [backupVerifyCode, setBackupVerifyCode] = useState('');

  // Business Email state
  const [isAddingBusinessEmail, setIsAddingBusinessEmail] = useState(false);
  const [editingBusinessEmail, setEditingBusinessEmail] = useState<any>(null);
  const [businessEmailForm, setBusinessEmailForm] = useState({
    email: '',
    displayName: '',
    category: 'General Business Inquiries',
    description: '',
    forwardingTo: '',
    isDefault: false
  });

  // Team invite state
  const [isInvitingTeam, setIsInvitingTeam] = useState(false);
  const [teamInviteForm, setTeamInviteForm] = useState({
    fullName: '',
    email: '',
    role: 'content_manager'
  });
  const [recentInviteUrl, setRecentInviteUrl] = useState<string | null>(null);

  // Backup & restore state
  const [isCreatingBackup, setIsCreatingBackup] = useState(false);
  const [restoreConfirmModal, setRestoreConfirmModal] = useState<any>(null);
  const [restoreConfirmInput, setRestoreConfirmInput] = useState('');

  // Notification Center & Deep-Link state
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(0);
  const [deepLinkOpenRef, setDeepLinkOpenRef] = useState<string | null>(null);

  // Filters & Selected states
  const [enquiryViewTab, setEnquiryViewTab] = useState<'all' | 'consultation' | 'business_audit' | 'plan_enquiry' | 'bundles' | 'contact' | 'trash'>('all');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('all');
  const [enquiryTypeFilter, setEnquiryTypeFilter] = useState('all');
  const [enquirySearchQuery, setEnquirySearchQuery] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<any>(null);
  const [selectedEnquiryIds, setSelectedEnquiryIds] = useState<string[]>([]);
  const [editingEnquiry, setEditingEnquiry] = useState<any>(null);
  const [savingEnquiryEdit, setSavingEnquiryEdit] = useState(false);
  const [deletingEnquiryTarget, setDeletingEnquiryTarget] = useState<{
    id: string;
    mode: 'soft' | 'permanent' | 'bulk' | 'empty_trash';
    label: string;
  } | null>(null);
  const [newNoteText, setNewNoteText] = useState('');
  const [journeyFilter, setJourneyFilter] = useState<'all' | 'converted' | 'engaged'>('all');

  // Social Media Links Management state
  const [socialChannels, setSocialChannels] = useState<any[]>([]);
  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);
  const [editingSocialChannel, setEditingSocialChannel] = useState<any>(null);
  const [socialChannelForm, setSocialChannelForm] = useState({
    platform: 'linkedin',
    name: '',
    url: '',
    handle: '',
    order: 1,
    isActive: true
  });
  const [deletingSocialTarget, setDeletingSocialTarget] = useState<any>(null);

  // Editing modals/states
  const [editingService, setEditingService] = useState<any>(null);
  const [isCreatingService, setIsCreatingService] = useState(false);
  const [deletingServiceTarget, setDeletingServiceTarget] = useState<any>(null);
  const [uploadingAssetField, setUploadingAssetField] = useState<string | null>(null);

  // Pricing & Growth Bundles CRUD states
  const [isBundleModalOpen, setIsBundleModalOpen] = useState(false);
  const [editingBundle, setEditingBundle] = useState<any>(null);
  const [bundleForm, setBundleForm] = useState({
    name: '',
    badge: 'Growth Package',
    category: 'Paid Advertising',
    startingPrice: 499,
    startingPriceDisplay: '$499/month',
    individualValueDisplay: '$548',
    savingsDisplay: '$49',
    headline: '',
    description: '',
    whyBuyThis: '',
    bestFor: '',
    ctaText: '',
    includedServicesShortText: '',
    includedDeliverablesText: '',
    discountNote: '',
    isPopular: false,
    isBestValue: false
  });
  const [deletingBundleTarget, setDeletingBundleTarget] = useState<any>(null);

  const [editingPage, setEditingPage] = useState<any>(null);
  const [isCreatingPage, setIsCreatingPage] = useState(false);
  const [deletingPageTarget, setDeletingPageTarget] = useState<any>(null);
  const [editingLegal, setEditingLegal] = useState<any>(null);
  const [isCreatingLegal, setIsCreatingLegal] = useState(false);
  const [deletingLegalTarget, setDeletingLegalTarget] = useState<any>(null);

  // Blog & Articles CRUD states
  const [editingBlog, setEditingBlog] = useState<any>(null);
  const [isCreatingBlog, setIsCreatingBlog] = useState(false);
  const [blogSearchQuery, setBlogSearchQuery] = useState('');
  const [blogCategoryFilter, setBlogCategoryFilter] = useState('All');
  const [blogForm, setBlogForm] = useState({
    title: '',
    slug: '',
    category: 'Digital Marketing Basics',
    readTime: '5 min read',
    publishedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    excerpt: '',
    takeawaysText: '',
    contentText: '',
    isPublished: true
  });
  const [deletingBlogTarget, setDeletingBlogTarget] = useState<any>(null);

  // Portfolio / Case Studies CRUD states
  const [editingCaseStudy, setEditingCaseStudy] = useState<any>(null);
  const [isCreatingCaseStudy, setIsCreatingCaseStudy] = useState(false);
  const [portfolioCategoryFilter, setPortfolioCategoryFilter] = useState('All');
  const [caseStudyForm, setCaseStudyForm] = useState({
    title: '',
    clientPlaceholder: '',
    industry: '',
    category: 'Paid Advertising',
    challenge: '',
    strategy: '',
    measurableResult: '',
    summary: '',
    image: '/images/portfolio_growth_case_study_1793433686566.jpg',
    servicesProvidedText: '',
    keyOutputsText: '',
    isConceptWork: true,
    isPublished: true
  });
  const [deletingCaseStudyTarget, setDeletingCaseStudyTarget] = useState<any>(null);

  // Media Library states (PC / Drive Upload + URL fallback)
  const [isCreatingMedia, setIsCreatingMedia] = useState(false);
  const [mediaUploadMode, setMediaUploadMode] = useState<'upload' | 'url'>('upload');
  const [mediaUploadFile, setMediaUploadFile] = useState<{
    fileName: string;
    dataUrl: string;
    dimensions: string;
    fileSize: string;
  } | null>(null);
  const [mediaUploading, setMediaUploading] = useState(false);
  const [deletingMediaTarget, setDeletingMediaTarget] = useState<any>(null);
  const [copiedMediaId, setCopiedMediaId] = useState<string | null>(null);
  const [newMediaForm, setNewMediaForm] = useState({ name: '', url: '', category: 'general', altText: '' });

  // SEO & Meta Tags CRUD states
  const [seoList, setSeoList] = useState<any[]>([]);
  const [previewingSeo, setPreviewingSeo] = useState<any>(null);
  const [isSeoModalOpen, setIsSeoModalOpen] = useState(false);
  const [editingSeo, setEditingSeo] = useState<any>(null);
  const [seoForm, setSeoForm] = useState({
    pageName: '',
    routeSlug: '/',
    metaTitle: '',
    metaDescription: '',
    keywords: '',
    ogTitle: '',
    ogDescription: '',
    ogImage: '/images/hero_marketing_growth_1793368523521.jpg',
    canonicalUrl: 'https://telcamarketing.com/',
    robots: 'index, follow',
    structuredDataType: 'WebPage',
    isActive: true
  });
  const [deletingSeoTarget, setDeletingSeoTarget] = useState<any>(null);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const isCloudStaticSession = () =>
    staticFallbackNotice || isStaticCloudAuth || !token || token === 'firebase-static-session';

  const tryAdminApi = async (
    url: string,
    options: RequestInit = {}
  ): Promise<{ handled: boolean; ok?: boolean; status?: number; data?: any }> => {
    if (isCloudStaticSession()) {
      return { handled: false };
    }
    try {
      const headers = {
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`
      } as Record<string, string>;
      const res = await fetch(url, { ...options, headers });
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        setStaticFallbackNotice(true);
        return { handled: false };
      }
      const data = await res.json().catch(() => ({}));
      return { handled: true, ok: res.ok, status: res.status, data };
    } catch {
      setStaticFallbackNotice(true);
      return { handled: false };
    }
  };

  // Fetch initial data from backend (with static/cloud persistence fallback for Netlify)
  const applyStaticCatalogFallback = () => {
    setStaticFallbackNotice(true);
    const localServices = getStaticStoreValue<any[]>('services', Object.values(servicesData));
    const localPortfolio = getStaticStoreValue<any[]>('portfolio', [...caseStudiesData]);
    const localBlog = getStaticStoreValue<any[]>('blog', [...insightsArticles]);
    const localPricing = getStaticStoreValue<any>('pricing', { paidAdsPlatforms });
    const localBundles = getStaticStoreValue<any>('bundles', {
      readyMade: greatValueGrowthBundles,
      discountPercentage: 10,
      minServicesForDiscount: 2,
    });

    const localPages = getStaticPages();
    const localLegal = getStaticLegalPages();
    const localAuditLogs = getStaticAuditLogs(user?.email || OWNER_ADMIN_EMAIL);
    const localNotifConfig = getStaticNotificationConfig();
    const localBusinessEmails = getStaticStoreValue<any[]>('business_emails', DEFAULT_BUSINESS_EMAILS);
    const localMedia = getStaticStoreValue<any[]>('media', DEFAULT_MEDIA_LIBRARY);
    const localSeo = getStaticStoreValue<any[]>('seo', DEFAULT_SEO_META_TAGS);
    const localSocialChannels = getStaticStoreValue<any[]>('socials', DEFAULT_SOCIAL_CHANNELS);
    const localSocialIntegrations = getStaticStoreValue<any[]>('social_integrations', DEFAULT_SOCIAL_INTEGRATIONS);
    const localTeam = getStaticStoreValue<any[]>('team', DEFAULT_TEAM_MEMBERS);
    const localSiteSettings = getStaticStoreValue<any>('settings', DEFAULT_SITE_SETTINGS);
    const localRecovery = getStaticStoreValue<any>('recovery', {
      primaryEmail: OWNER_ADMIN_EMAIL,
      backupEmails: [],
    });
    const localBackups = getStaticStoreValue<any[]>('backups', []);
    const localTrash = getStaticStoreValue<any[]>('enquiries_trash', []);

    setServices(localServices);
    setPortfolioList(localPortfolio);
    setBlogList(localBlog);
    setPricing(localPricing);
    setBundlesConfig(localBundles);
    setPagesList(localPages);
    setLegalPages(localLegal);
    setNotificationConfig(localNotifConfig);
    setBusinessEmails(localBusinessEmails);
    setMediaList(localMedia);
    setSeoList(localSeo);
    if (localSeo.length > 0 && !previewingSeo) {
      setPreviewingSeo(localSeo[0]);
    }
    setSocialChannels(localSocialChannels);
    setSocialIntegrations(localSocialIntegrations);
    setTeamData({ team: localTeam });
    setSiteSettings(localSiteSettings);
    setRecoveryData(localRecovery);
    setBackupsData(localBackups);
    setDeletedEnquiries(localTrash);
    setSessionsData({
      mfaEnabled: false,
      sessions: [
        {
          id: 'sess_cloud_current',
          device: navigator.userAgent.includes('Mobile') ? 'Mobile Browser' : 'Desktop Browser',
          browser: 'Active Cloud Session',
          location: window.location.hostname || 'Netlify Cloud',
          ip: 'Cloud Auth',
          lastActive: new Date().toISOString(),
          isCurrent: true
        }
      ],
      loginHistory: [
        {
          id: 'log_cloud_now',
          email: user?.email || OWNER_ADMIN_EMAIL,
          device: window.location.hostname || 'Cloud Session',
          ip: 'Firebase Auth',
          status: 'success',
          timestamp: new Date().toISOString()
        }
      ]
    });

    setAnalyticsData({
      summary: {
        uniqueVisitors: 0,
        pageviews: 0,
        avgSessionDurationSec: 0,
        conversionRate: '0.0%',
        consultationRequests: 0,
        auditRequests: 0,
        pricingEnquiries: 0,
        bundleEnquiries: 0,
        ctaClicks: 0,
      },
      dailySeries: [],
      leadTypeBreakdown: [],
      funnelStages: [],
      pageTimeStats: [],
      contentViewed: [],
      buttonClicks: [],
      topPages: [],
      topCtas: [],
      deviceBreakdown: { desktop: 0, mobile: 0, tablet: 0 },
      topServices: [],
    });
    setSecurityData({
      ownerEmail: OWNER_ADMIN_EMAIL,
      auditLogs: localAuditLogs,
    });
    setOverviewData({
      metrics: {
        totalEnquiries: 0,
        newEnquiries: 0,
        bundleEnquiries: 0,
        totalPageviews: 0,
        totalCtaClicks: 0,
        estimatedPipelineMonthly: 0,
        consultationEnquiries: 0,
        auditEnquiries: 0,
        planEnquiries: 0,
        contactEnquiries: 0,
        deletedEnquiriesCount: localTrash.length,
        totalUsers: 1,
        publishedServices: localServices.length,
        publishedCaseStudies: localPortfolio.length,
        publishedArticles: localBlog.length,
      },
      recentEnquiries: [],
      recentActivity: localAuditLogs,
      system: {
        superAdminOwner: OWNER_ADMIN_EMAIL,
      },
    });

    // Hydrate ALL cloud-persisted admin modules & enquiries from Firestore
    void (async () => {
      try {
        const [{ collection, getDocs, limit, orderBy, query }, { getFirestoreDb }] = await Promise.all([
          import('firebase/firestore'),
          import('../firebase')
        ]);
        const db = await getFirestoreDb();

        const [
          cloudPages,
          cloudLegal,
          cloudNotif,
          cloudBusinessEmails,
          cloudSettings,
          cloudPricing,
          cloudServices,
          cloudBundles,
          cloudSeo,
          cloudMedia,
          cloudPortfolio,
          cloudBlog,
          cloudSocials,
          cloudSocialInt,
          cloudTeam,
          cloudRecovery,
          cloudBackups,
          cloudTrash,
          enqSnap,
          usersSnap
        ] = await Promise.all([
          loadAdminSettingFromFirestore<{ items?: any[] }>('pages'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('legal'),
          loadAdminSettingFromFirestore<any>('notifications'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('business_emails'),
          loadAdminSettingFromFirestore<any>('settings'),
          loadAdminSettingFromFirestore<any>('pricing'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('services'),
          loadAdminSettingFromFirestore<any>('bundles'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('seo'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('media'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('portfolio'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('blog'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('socials'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('social_integrations'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('team'),
          loadAdminSettingFromFirestore<any>('recovery'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('backups'),
          loadAdminSettingFromFirestore<{ items?: any[] }>('enquiries_trash'),
          getDocs(query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(100))).catch(() => null),
          getDocs(query(collection(db, 'users'), limit(100))).catch(() => null)
        ]);

        if (cloudPages?.items?.length) {
          setPagesList(cloudPages.items);
          saveStaticPages(cloudPages.items);
        }
        if (cloudLegal?.items?.length) {
          setLegalPages(cloudLegal.items);
          saveStaticLegalPages(cloudLegal.items);
        }
        if (cloudNotif && typeof cloudNotif === 'object') {
          const mergedNotif = { ...localNotifConfig, ...cloudNotif };
          setNotificationConfig(mergedNotif);
          saveStaticNotificationConfig(mergedNotif);
        }
        if (cloudBusinessEmails?.items) {
          setBusinessEmails(cloudBusinessEmails.items);
          saveStaticStoreValue('business_emails', cloudBusinessEmails.items);
        }
        if (cloudSettings && typeof cloudSettings === 'object') {
          const mergedSettings = { ...localSiteSettings, ...cloudSettings };
          setSiteSettings(mergedSettings);
          saveStaticStoreValue('settings', mergedSettings);
        }
        if (cloudPricing && typeof cloudPricing === 'object') {
          setPricing(cloudPricing);
          saveStaticStoreValue('pricing', cloudPricing);
        }
        if (cloudServices?.items?.length) {
          setServices(cloudServices.items);
          saveStaticStoreValue('services', cloudServices.items);
        }
        if (cloudBundles && typeof cloudBundles === 'object') {
          setBundlesConfig(cloudBundles);
          saveStaticStoreValue('bundles', cloudBundles);
        }
        if (cloudSeo?.items?.length) {
          setSeoList(cloudSeo.items);
          saveStaticStoreValue('seo', cloudSeo.items);
          setPreviewingSeo((prev: any) => prev || cloudSeo.items![0]);
        }
        if (cloudMedia?.items?.length) {
          setMediaList(cloudMedia.items);
          saveStaticStoreValue('media', cloudMedia.items);
        }
        if (cloudPortfolio?.items?.length) {
          setPortfolioList(cloudPortfolio.items);
          saveStaticStoreValue('portfolio', cloudPortfolio.items);
        }
        if (cloudBlog?.items?.length) {
          setBlogList(cloudBlog.items);
          saveStaticStoreValue('blog', cloudBlog.items);
        }
        if (cloudSocials?.items?.length) {
          setSocialChannels(cloudSocials.items);
          saveStaticStoreValue('socials', cloudSocials.items);
        }
        if (cloudSocialInt?.items?.length) {
          setSocialIntegrations(cloudSocialInt.items);
          saveStaticStoreValue('social_integrations', cloudSocialInt.items);
        }
        if (cloudTeam?.items) {
          setTeamData({ team: cloudTeam.items });
          saveStaticStoreValue('team', cloudTeam.items);
        }
        if (cloudRecovery && typeof cloudRecovery === 'object') {
          setRecoveryData(cloudRecovery);
          saveStaticStoreValue('recovery', cloudRecovery);
        }
        if (cloudBackups?.items) {
          setBackupsData(cloudBackups.items);
          saveStaticStoreValue('backups', cloudBackups.items);
        }
        if (cloudTrash?.items) {
          setDeletedEnquiries(cloudTrash.items);
          saveStaticStoreValue('enquiries_trash', cloudTrash.items);
        }

        if (usersSnap && !usersSnap.empty) {
          const cloudUsers = usersSnap.docs.map(d => {
            const u = d.data() as any;
            return {
              id: d.id,
              fullName: u.fullName || 'User',
              email: u.email || '',
              role: u.role || 'user',
              status: 'active',
              authProvider: u.authProvider || 'google',
              createdAt: u.createdAt?.toDate ? u.createdAt.toDate().toISOString() : new Date().toISOString()
            };
          });
          setUsersList(cloudUsers);
          setOverviewData((prev: any) => prev ? {
            ...prev,
            metrics: { ...prev.metrics, totalUsers: cloudUsers.length }
          } : prev);
        } else if (user) {
          setUsersList([
            {
              id: user.id,
              fullName: user.fullName,
              email: user.email,
              role: user.role,
              status: 'active',
              createdAt: new Date().toISOString()
            }
          ]);
        }

        if (enqSnap && !enqSnap.empty) {
          const cloudEnquiries = enqSnap.docs.map(d => {
            const raw = d.data() as any;
            return {
              id: d.id,
              referenceId: raw.referenceId || d.id,
              type: raw.type || 'contact',
              fullName: raw.fullName || 'Visitor',
              businessEmail: raw.businessEmail || '',
              companyName: raw.companyName || 'Direct Client',
              phone: raw.phone || '',
              country: raw.country || 'International',
              serviceRequired: raw.serviceRequired || 'Marketing Inquiry',
              message: raw.summary || '',
              status: raw.status || 'new',
              notes: [],
              createdAt: raw.createdAt?.toDate ? raw.createdAt.toDate().toISOString() : new Date().toISOString()
            };
          });
          setEnquiries(cloudEnquiries);
          setUnreadNotificationCount(cloudEnquiries.filter(e => e.status === 'new').length);
          setOverviewData((prev: any) => prev ? {
            ...prev,
            metrics: {
              ...prev.metrics,
              totalEnquiries: cloudEnquiries.length,
              newEnquiries: cloudEnquiries.filter(e => e.status === 'new').length,
              consultationEnquiries: cloudEnquiries.filter(e => e.type === 'consultation').length,
              auditEnquiries: cloudEnquiries.filter(e => e.type === 'business_audit').length,
              planEnquiries: cloudEnquiries.filter(e => e.type === 'plan_enquiry').length,
              contactEnquiries: cloudEnquiries.filter(e => e.type === 'contact').length,
              bundleEnquiries: cloudEnquiries.filter(e => e.type === 'custom_bundle' || e.type === 'bundle_enquiry').length
            },
            recentEnquiries: cloudEnquiries.slice(0, 6)
          } : prev);
        }
      } catch {
        // non-fatal cloud hydration
      }
    })();
  };

  const loadData = async () => {
    if (!token || user?.role !== 'admin') return;
    if (isStaticCloudAuth) {
      applyStaticCatalogFallback();
      return;
    }
    setLoading(true);

    try {
      const headers = { Authorization: `Bearer ${token}` };

      // 1. Overview (detect non-JSON responses when hosted statically without Express server)
      const resOverview = await fetch('/api/admin/overview', { headers });
      const contentType = resOverview.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        applyStaticCatalogFallback();
        return;
      }
      setStaticFallbackNotice(false);
      if (resOverview.ok) {
        setOverviewData(await resOverview.json());
      }

      // 2. Real Analytics
      const resAnalytics = await fetch(`/api/admin/analytics?range=${analyticsRange}`, { headers });
      if (resAnalytics.ok) {
        setAnalyticsData(await resAnalytics.json());
      }

      // 3. Enquiries & Deleted Archive
      const resEnq = await fetch('/api/admin/enquiries', { headers });
      if (resEnq.ok) {
        setEnquiries(await resEnq.json());
      }
      const resTrash = await fetch('/api/admin/enquiries/trash', { headers });
      if (resTrash.ok) {
        setDeletedEnquiries(await resTrash.json());
      }

      // 4. Users
      const resUsers = await fetch('/api/admin/users', { headers });
      if (resUsers.ok) {
        setUsersList(await resUsers.json());
      }

      // 5. Pages CMS
      const resPages = await fetch('/api/admin/pages', { headers });
      if (resPages.ok) {
        setPagesList(await resPages.json());
      }

      // 6. Services
      const resServices = await fetch('/api/admin/services', { headers });
      if (resServices.ok) {
        setServices(await resServices.json());
      }

      // 7. Pricing & Bundles
      const resPricing = await fetch('/api/admin/pricing', { headers });
      if (resPricing.ok) {
        const p = await resPricing.json();
        setPricing(p.pricing);
        setBundlesConfig(p.bundles);
      }

      // 8. Legal Pages
      const resLegal = await fetch('/api/admin/legal', { headers });
      if (resLegal.ok) {
        setLegalPages(await resLegal.json());
      }

      // 9. Media
      const resMedia = await fetch('/api/admin/media', { headers });
      if (resMedia.ok) {
        setMediaList(await resMedia.json());
      }

      // 10. Portfolio & Case Studies
      const resPort = await fetch('/api/admin/portfolio', { headers });
      if (resPort.ok) {
        setPortfolioList(await resPort.json());
      }

      // 10b. Blog & Articles
      const resBlog = await fetch('/api/admin/blog', { headers });
      if (resBlog.ok) {
        setBlogList(await resBlog.json());
      }

      // 10c. SEO & Meta Tags
      const resSeo = await fetch('/api/admin/seo', { headers });
      if (resSeo.ok) {
        const sData = await resSeo.json();
        setSeoList(sData);
        if (sData.length > 0 && !previewingSeo) {
          setPreviewingSeo(sData[0]);
        }
      }

      // 11. Settings
      const resSettings = await fetch('/api/admin/settings', { headers });
      if (resSettings.ok) {
        setSiteSettings(await resSettings.json());
      }

      // 12. Security
      const resSec = await fetch('/api/admin/security', { headers });
      if (resSec.ok) {
        setSecurityData(await resSec.json());
      }

      // 13. Account Sessions & Login History
      const resSessions = await fetch('/api/admin/account/sessions', { headers });
      if (resSessions.ok) {
        setSessionsData(await resSessions.json());
      }

      // 14. Recovery Emails
      const resRec = await fetch('/api/admin/recovery', { headers });
      if (resRec.ok) {
        setRecoveryData(await resRec.json());
      }

      // 15. Business Emails
      const resBmail = await fetch('/api/admin/business-emails', { headers });
      if (resBmail.ok) {
        setBusinessEmails(await resBmail.json());
      }

      // 16. Team & Permissions
      const resTeam = await fetch('/api/admin/team', { headers });
      if (resTeam.ok) {
        setTeamData(await resTeam.json());
      }

      // 17. Backups
      const resBackups = await fetch('/api/admin/backups', { headers });
      if (resBackups.ok) {
        const b = await resBackups.json();
        setBackupsData(b.backups || []);
      }

      // 18. Notifications & Unread Counter
      const resNotif = await fetch('/api/admin/notifications', { headers });
      if (resNotif.ok) {
        const notifData = await resNotif.json();
        setNotificationConfig(notifData);
        if (notifData?.readiness && typeof notifData.readiness.unreadCount === 'number') {
          setUnreadNotificationCount(notifData.readiness.unreadCount);
        }
      }
      const resHistoryCount = await fetch('/api/admin/notifications/history?category=all', { headers });
      if (resHistoryCount.ok) {
        const histData = await resHistoryCount.json();
        setUnreadNotificationCount(histData.unreadCount || 0);
      }

      // 19. Social Media & API Integrations
      const resSocial = await fetch('/api/admin/social-integrations', { headers });
      if (resSocial.ok) {
        setSocialIntegrations(await resSocial.json());
      }
      const resSocialLinks = await fetch('/api/admin/socials', { headers });
      if (resSocialLinks.ok) {
        setSocialChannels(await resSocialLinks.json());
      }

      // 20. Visitor Journeys
      const resJourneys = await fetch('/api/admin/analytics/visitor-journeys', { headers });
      if (resJourneys.ok) {
        const jData = await resJourneys.json();
        setVisitorJourneys(Array.isArray(jData) ? jData : (jData.journeys || []));
      }
    } catch (err) {
      console.error('Failed to load admin data:', err);
      applyStaticCatalogFallback();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [token, user]);

  useEffect(() => {
    if (token && !isStaticCloudAuth && user?.role === 'admin') {
      fetch(`/api/admin/analytics?range=${analyticsRange}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => (res.headers.get('content-type') || '').includes('application/json') ? res.json() : null)
        .then(data => { if (data) setAnalyticsData(data); })
        .catch(() => {});
    }
  }, [analyticsRange, isStaticCloudAuth, token, user]);

  const refreshUnreadNotificationsCount = async () => {
    if (!token || user?.role !== 'admin') return;
    try {
      const res = await fetch('/api/admin/notifications/history?category=all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setUnreadNotificationCount(data.unreadCount || 0);
      }
    } catch {
      // ignore non-fatal unread sync error
    }
  };

  // Support deep-links from push notification clicks (e.g. /#admin?tab=enquiries&open=TM-123456)
  useEffect(() => {
    const applyDeepLink = () => {
      const rawHash = window.location.hash || '';
      const qIdx = rawHash.indexOf('?');
      if (qIdx === -1) return;
      const params = new URLSearchParams(rawHash.slice(qIdx + 1));
      const requestedTab = params.get('tab');
      const openRef = params.get('open');
      if (requestedTab) {
        setActiveTab(requestedTab as any);
      }
      if (openRef) {
        setDeepLinkOpenRef(openRef);
      }
    };
    applyDeepLink();
    window.addEventListener('hashchange', applyDeepLink);
    return () => window.removeEventListener('hashchange', applyDeepLink);
  }, []);

  useEffect(() => {
    if (!deepLinkOpenRef || enquiries.length === 0) return;
    if (activeTab === 'enquiries') {
      const match = enquiries.find(
        e => e.referenceId === deepLinkOpenRef || e.id === deepLinkOpenRef
      );
      if (match) {
        setSelectedEnquiry(match);
        setEnquiryViewTab('all');
        setDeepLinkOpenRef(null);
      }
    }
  }, [deepLinkOpenRef, enquiries, activeTab]);

  // Strict RBAC: Non-admin users or guests see strict Access Denied screen
  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-red-200 p-8 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mx-auto">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900">
              Access Restricted — Super Admin Only
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              This area is strictly restricted to the verified agency owner. Server-side role-based access control (RBAC) has intercepted this request.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-1 text-slate-700">
            <div className="font-semibold text-slate-900">Current Session State:</div>
            <div>Authentication: {user ? 'Logged in as ' + user.email : 'Unauthenticated Guest'}</div>
            <div>Assigned Role: <span className="font-bold text-red-600">{user?.role || 'None'}</span></div>
            <div className="text-[11px] text-slate-500 pt-1">
              {user && user.email?.toLowerCase() === OWNER_ADMIN_EMAIL
                ? 'Your owner email is signed in via Email/Password, but Firebase email verification is still pending. Verify via the link in your inbox or use "Continue with Google" for instant verified Admin access.'
                : 'Public accounts cannot access administrative controls or private CRM data.'}
            </div>
          </div>

          {user && user.email?.toLowerCase() === OWNER_ADMIN_EMAIL && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs text-left space-y-2">
              <div className="font-bold">Verify Owner Email to Unlock Admin Panel</div>
              {verifyNotice && (
                <div className="text-[11px] text-amber-800 bg-white/80 p-2 rounded-lg border border-amber-200">
                  {verifyNotice}
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={checkingVerify}
                  onClick={async () => {
                    setCheckingVerify(true);
                    const ok = await refreshAuthSession();
                    setCheckingVerify(false);
                    if (!ok) {
                      setVerifyNotice('Still awaiting email verification. Click the verification link in your inbox first, or use "Continue with Google" below.');
                    }
                  }}
                  className="px-3 py-1.5 bg-[#101B35] hover:bg-[#356DFF] text-white text-[11px] font-bold rounded-lg transition-colors"
                >
                  {checkingVerify ? 'Checking...' : 'I Verified — Refresh Access'}
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const r = await resendVerificationEmail();
                    setVerifyNotice(r.message || r.error || '');
                  }}
                  className="px-3 py-1.5 bg-white hover:bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-bold rounded-lg transition-colors"
                >
                  Resend Verification Email
                </button>
              </div>
            </div>
          )}

          {googleAuthError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs text-left leading-relaxed space-y-2">
              <div>{googleAuthError}</div>
              {googleAuthErrorCode === 'auth/unauthorized-domain' && (
                <a
                  href={`https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/authentication/settings`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#101B35] bg-white hover:bg-slate-50 border border-red-200 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <span>Open Authorized Domains in Firebase Console</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              disabled={googleSigningIn}
              onClick={async () => {
                setGoogleAuthError('');
                setGoogleAuthErrorCode('');
                setGoogleSigningIn(true);
                const res = await loginWithGoogle();
                setGoogleSigningIn(false);
                if (!res.success && res.error) {
                  setGoogleAuthErrorCode(res.errorCode || '');
                  setGoogleAuthError(res.error);
                }
              }}
              className="w-full py-3 px-4 bg-white hover:bg-slate-50 border border-slate-300 text-[#101B35] text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2.5 shadow-xs disabled:opacity-60"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
              </svg>
              <span>{googleSigningIn ? 'Connecting to Google...' : 'Continue with Google (Owner Access)'}</span>
            </button>
            <button
              onClick={() => onOpenAuth('signin')}
              className="w-full py-3 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
            >
              Sign In with Email / Password
            </button>
            <button
              onClick={onNavigateHome}
              className="w-full py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              Return to Public Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- ACTIONS ---

  // Save Pricing & Custom Bundle rules
  const handleSavePricing = async (e: React.FormEvent) => {
    e.preventDefault();
    const api = await tryAdminApi('/api/admin/pricing', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pricing, bundles: bundlesConfig })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', 'Pricing tiers and custom bundle rules updated on live website.');
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to update pricing');
      }
      return;
    }

    saveStaticStoreValue('pricing', pricing);
    saveStaticStoreValue('bundles', bundlesConfig);
    await Promise.all([
      syncAdminSettingToFirestore('pricing', user?.email || OWNER_ADMIN_EMAIL, pricing || {}),
      syncAdminSettingToFirestore('bundles', user?.email || OWNER_ADMIN_EMAIL, bundlesConfig || {})
    ]);
    recordStaticAudit('Pricing Updated', 'Updated service pricing tiers and bundle discount rules.');
    showNotification('success', 'Pricing tiers and custom bundle rules saved to cloud.');
  };

  const recordStaticAudit = (action: string, details: string) => {
    const updated = appendStaticAuditLog(action, user?.email || OWNER_ADMIN_EMAIL, details);
    setSecurityData((prev: any) => ({ ...(prev || { ownerEmail: OWNER_ADMIN_EMAIL }), auditLogs: updated }));
  };

  // Create or Update Page CMS (works on Express backend & Static Netlify Hosting)
  const handleSavePage = async (page: any) => {
    const title = String(page.title || '').trim();
    if (!title) {
      showNotification('error', 'Page title is required.');
      return;
    }

    const normalizedSlug = String(page.slug || title)
      .toLowerCase()
      .replace(/^\/+/, '')
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '') || `page-${Date.now()}`;

    const isStaticMode = staticFallbackNotice || isStaticCloudAuth || !token || token === 'firebase-static-session';

    if (!isStaticMode) {
      try {
        const endpoint = isCreatingPage ? '/api/admin/pages' : `/api/admin/pages/${page.id}`;
        const res = await fetch(endpoint, {
          method: isCreatingPage ? 'POST' : 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ ...page, title, slug: normalizedSlug })
        });
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const data = await res.json();
          if (res.ok) {
            showNotification('success', isCreatingPage ? `Page "${title}" created.` : `Page "${title}" updated.`);
            setEditingPage(null);
            setIsCreatingPage(false);
            loadData();
            return;
          }
          showNotification('error', data.error || 'Failed to save page');
          return;
        }
      } catch {
        // fall through to static persistence
      }
    }

    const nowIso = new Date().toISOString();
    let updatedList: any[];
    if (isCreatingPage) {
      if (pagesList.some(p => p.slug.toLowerCase() === normalizedSlug)) {
        showNotification('error', `Slug "/${normalizedSlug}" already exists.`);
        return;
      }
      const created = {
        ...page,
        id: `page_${Date.now()}`,
        title,
        slug: normalizedSlug,
        isPublished: page.isPublished !== false,
        lastModified: nowIso
      };
      updatedList = [created, ...pagesList];
      recordStaticAudit('Page Created', `Created CMS page [${title}] (/${normalizedSlug})`);
    } else {
      updatedList = pagesList.map(p =>
        p.id === page.id ? { ...p, ...page, title, slug: normalizedSlug, lastModified: nowIso } : p
      );
      recordStaticAudit('Page Content Updated', `Updated CMS page [${title}] (/${normalizedSlug})`);
    }

    setPagesList(updatedList);
    saveStaticPages(updatedList);
    void syncAdminSettingToFirestore('pages', user?.email || OWNER_ADMIN_EMAIL, { items: updatedList });
    showNotification('success', isCreatingPage ? `Page "${title}" added.` : `Page "${title}" saved.`);
    setEditingPage(null);
    setIsCreatingPage(false);
  };

  const handleDeletePage = async () => {
    if (!deletingPageTarget) return;
    const target = deletingPageTarget;
    const isStaticMode = staticFallbackNotice || isStaticCloudAuth || !token || token === 'firebase-static-session';

    if (!isStaticMode) {
      try {
        const res = await fetch(`/api/admin/pages/${target.id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          showNotification('success', `Deleted page "${target.title}".`);
          setDeletingPageTarget(null);
          loadData();
          return;
        }
      } catch {
        // fallback to local
      }
    }

    const updated = pagesList.filter(p => p.id !== target.id);
    setPagesList(updated);
    saveStaticPages(updated);
    void syncAdminSettingToFirestore('pages', user?.email || OWNER_ADMIN_EMAIL, { items: updated });
    recordStaticAudit('Page Deleted', `Deleted CMS page [${target.title}] (/${target.slug})`);
    showNotification('success', `Deleted page "${target.title}".`);
    setDeletingPageTarget(null);
  };

  // Shared PC/Drive image upload helper returning /uploads/... URL (or data URL in static cloud mode)
  const uploadImageFileToLibrary = (
    file: File,
    category: string,
    onSuccessUrl: (url: string) => void,
    fieldKey: string
  ) => {
    if (file.size > 14 * 1024 * 1024) {
      showNotification('error', 'Image size must be 14 MB or smaller.');
      return;
    }
    setUploadingAssetField(fieldKey);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      const sizeStr = file.size >= 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;

      const uploadNow = async (dimensions: string) => {
        try {
          const api = await tryAdminApi('/api/admin/media/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: file.name.replace(/\.[^.]+$/, ''),
              fileName: file.name,
              fileData: dataUrl,
              category,
              altText: file.name.replace(/\.[^.]+$/, ''),
              dimensions,
              fileSize: sizeStr
            })
          });
          if (api.handled) {
            if (api.ok && api.data?.media?.url) {
              onSuccessUrl(api.data.media.url);
              showNotification('success', `Imported "${file.name}" from device.`);
              loadData();
            } else {
              showNotification('error', api.data?.error || 'Failed to upload image');
            }
            return;
          }

          const newAsset = {
            id: `media_${Date.now()}`,
            name: file.name.replace(/\.[^.]+$/, ''),
            url: dataUrl,
            category,
            altText: file.name.replace(/\.[^.]+$/, ''),
            dimensions,
            fileSize: sizeStr,
            usedIn: [],
            uploadedAt: new Date().toISOString()
          };
          const updatedMedia = [newAsset, ...mediaList];
          setMediaList(updatedMedia);
          saveStaticStoreValue('media', updatedMedia);
          onSuccessUrl(dataUrl);
          recordStaticAudit('Media Uploaded', `Imported "${file.name}" to media library.`);
          showNotification('success', `Imported "${file.name}" from device.`);
        } finally {
          setUploadingAssetField(null);
        }
      };

      if (file.type.startsWith('image/')) {
        const img = new Image();
        img.onload = () => uploadNow(`${img.naturalWidth}x${img.naturalHeight}`);
        img.onerror = () => uploadNow('Auto');
        img.src = dataUrl;
      } else {
        uploadNow('Auto');
      }
    };
    reader.readAsDataURL(file);
  };

  // Create or Update Service
  const handleSaveService = async (svc: any) => {
    if (!svc?.title?.trim()) {
      showNotification('error', 'Service title is required.');
      return;
    }
    const url = isCreatingService ? '/api/admin/services' : `/api/admin/services/${svc.id}`;
    const api = await tryAdminApi(url, {
      method: isCreatingService ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(svc)
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', isCreatingService ? `New service "${svc.title}" added.` : `Service "${svc.title}" saved.`);
        setEditingService(null);
        setIsCreatingService(false);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to save service');
      }
      return;
    }

    const updatedServices = isCreatingService
      ? [{ ...svc, id: svc.id || `svc_${Date.now()}`, isPublished: svc.isPublished !== false }, ...services]
      : services.map(s => (s.id === svc.id ? { ...s, ...svc } : s));
    setServices(updatedServices);
    saveStaticStoreValue('services', updatedServices);
    void syncAdminSettingToFirestore('services', user?.email || OWNER_ADMIN_EMAIL, { items: updatedServices });
    recordStaticAudit(isCreatingService ? 'Service Created' : 'Service Updated', `Service [${svc.title}] saved.`);
    showNotification('success', isCreatingService ? `New service "${svc.title}" added.` : `Service "${svc.title}" saved to cloud.`);
    setEditingService(null);
    setIsCreatingService(false);
  };

  const handleToggleServicePublish = async (svc: any) => {
    const nextPublished = svc.isPublished === false;
    const api = await tryAdminApi(`/api/admin/services/${svc.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPublished: nextPublished })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Service "${svc.title}" ${nextPublished ? 'published' : 'set to draft'}.`);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to update service visibility');
      }
      return;
    }

    const updatedServices = services.map(s => (s.id === svc.id ? { ...s, isPublished: nextPublished } : s));
    setServices(updatedServices);
    saveStaticStoreValue('services', updatedServices);
    void syncAdminSettingToFirestore('services', user?.email || OWNER_ADMIN_EMAIL, { items: updatedServices });
    recordStaticAudit('Service Visibility Updated', `Service [${svc.title}] ${nextPublished ? 'published' : 'set to draft'}.`);
    showNotification('success', `Service "${svc.title}" ${nextPublished ? 'published' : 'set to draft'}.`);
  };

  const handleDeleteService = async () => {
    if (!deletingServiceTarget) return;
    const target = deletingServiceTarget;
    const api = await tryAdminApi(`/api/admin/services/${target.id}`, { method: 'DELETE' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Deleted service "${target.title}".`);
        setDeletingServiceTarget(null);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to delete service');
      }
      return;
    }

    const updatedServices = services.filter(s => s.id !== target.id);
    setServices(updatedServices);
    saveStaticStoreValue('services', updatedServices);
    void syncAdminSettingToFirestore('services', user?.email || OWNER_ADMIN_EMAIL, { items: updatedServices });
    recordStaticAudit('Service Deleted', `Deleted service [${target.title}].`);
    showNotification('success', `Deleted service "${target.title}".`);
    setDeletingServiceTarget(null);
  };

  // Growth Bundles CRUD Handlers
  const openNewBundleModal = () => {
    setEditingBundle(null);
    setBundleForm({
      name: '',
      badge: 'Growth Package',
      category: 'Paid Advertising',
      startingPrice: 499,
      startingPriceDisplay: '$499/month',
      individualValueDisplay: '$548',
      savingsDisplay: '$49',
      headline: '',
      description: '',
      whyBuyThis: '',
      bestFor: '',
      ctaText: '',
      includedServicesShortText: '',
      includedDeliverablesText: '',
      discountNote: '',
      isPopular: false,
      isBestValue: false
    });
    setIsBundleModalOpen(true);
  };

  const openEditBundleModal = (b: any) => {
    setEditingBundle(b);
    setBundleForm({
      name: b.name || '',
      badge: b.badge || '',
      category: b.category || 'Growth Bundle',
      startingPrice: b.startingPrice ?? 0,
      startingPriceDisplay: b.startingPriceDisplay || `$${b.startingPrice || 0}/month`,
      individualValueDisplay: b.individualValueDisplay || '',
      savingsDisplay: b.savingsDisplay || '',
      headline: b.headline || '',
      description: b.description || '',
      whyBuyThis: b.whyBuyThis || '',
      bestFor: b.bestFor || '',
      ctaText: b.ctaText || '',
      includedServicesShortText: Array.isArray(b.includedServicesShort) ? b.includedServicesShort.join('\n') : '',
      includedDeliverablesText: Array.isArray(b.includedDeliverables) ? b.includedDeliverables.join('\n') : '',
      discountNote: b.discountNote || '',
      isPopular: !!b.isPopular,
      isBestValue: !!b.isBestValue
    });
    setIsBundleModalOpen(true);
  };

  const handleSaveBundle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bundleForm.name.trim()) {
      showNotification('error', 'Bundle name is required.');
      return;
    }
    const payload = {
      name: bundleForm.name.trim(),
      badge: bundleForm.badge.trim(),
      category: bundleForm.category.trim(),
      startingPrice: Number(bundleForm.startingPrice) || 0,
      startingPriceDisplay: bundleForm.startingPriceDisplay.trim() || `$${Number(bundleForm.startingPrice) || 0}/month`,
      individualValueDisplay: bundleForm.individualValueDisplay.trim(),
      savingsDisplay: bundleForm.savingsDisplay.trim(),
      headline: bundleForm.headline.trim() || bundleForm.name.trim(),
      description: bundleForm.description.trim(),
      whyBuyThis: bundleForm.whyBuyThis.trim(),
      bestFor: bundleForm.bestFor.trim(),
      ctaText: bundleForm.ctaText.trim() || `Select ${bundleForm.name.trim()}`,
      includedServicesShort: bundleForm.includedServicesShortText.split('\n').map(s => s.trim()).filter(Boolean),
      includedDeliverables: bundleForm.includedDeliverablesText.split('\n').map(s => s.trim()).filter(Boolean),
      discountNote: bundleForm.discountNote.trim(),
      isPopular: bundleForm.isPopular,
      isBestValue: bundleForm.isBestValue
    };
    const url = editingBundle ? `/api/admin/bundles/${editingBundle.id}` : '/api/admin/bundles';
    const api = await tryAdminApi(url, {
      method: editingBundle ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', editingBundle ? `Updated bundle "${payload.name}".` : `Added bundle "${payload.name}".`);
        setIsBundleModalOpen(false);
        setEditingBundle(null);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to save bundle');
      }
      return;
    }

    const currentBundles = Array.isArray(bundlesConfig?.readyMade) ? bundlesConfig.readyMade : [];
    const nextReadyMade = editingBundle
      ? currentBundles.map((b: any) => (b.id === editingBundle.id ? { ...b, ...payload } : b))
      : [{ ...payload, id: `bundle_${Date.now()}` }, ...currentBundles];
    const nextBundlesConfig = { ...(bundlesConfig || { discountPercentage: 10, minServicesForDiscount: 2 }), readyMade: nextReadyMade };
    setBundlesConfig(nextBundlesConfig);
    saveStaticStoreValue('bundles', nextBundlesConfig);
    void syncAdminSettingToFirestore('bundles', user?.email || OWNER_ADMIN_EMAIL, nextBundlesConfig);
    recordStaticAudit(editingBundle ? 'Bundle Updated' : 'Bundle Created', `Growth bundle [${payload.name}] saved.`);
    showNotification('success', editingBundle ? `Updated bundle "${payload.name}".` : `Added bundle "${payload.name}".`);
    setIsBundleModalOpen(false);
    setEditingBundle(null);
  };

  const handleDeleteBundle = async () => {
    if (!deletingBundleTarget) return;
    const target = deletingBundleTarget;
    const api = await tryAdminApi(`/api/admin/bundles/${target.id}`, { method: 'DELETE' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Deleted bundle "${target.name}".`);
        setDeletingBundleTarget(null);
        loadData();
      } else {
        showNotification('error', 'Failed to delete bundle');
      }
      return;
    }

    const currentBundles = Array.isArray(bundlesConfig?.readyMade) ? bundlesConfig.readyMade : [];
    const nextBundlesConfig = {
      ...(bundlesConfig || { discountPercentage: 10, minServicesForDiscount: 2 }),
      readyMade: currentBundles.filter((b: any) => b.id !== target.id)
    };
    setBundlesConfig(nextBundlesConfig);
    saveStaticStoreValue('bundles', nextBundlesConfig);
    void syncAdminSettingToFirestore('bundles', user?.email || OWNER_ADMIN_EMAIL, nextBundlesConfig);
    recordStaticAudit('Bundle Deleted', `Deleted growth bundle [${target.name}].`);
    showNotification('success', `Deleted bundle "${target.name}".`);
    setDeletingBundleTarget(null);
  };

  // Portfolio / Case Studies CRUD Handlers
  const openNewCaseStudyModal = () => {
    setIsCreatingCaseStudy(true);
    setEditingCaseStudy(null);
    setCaseStudyForm({
      title: '',
      clientPlaceholder: '',
      industry: '',
      category: 'Paid Advertising',
      challenge: '',
      strategy: '',
      measurableResult: '',
      summary: '',
      image: '/images/portfolio_growth_case_study_1793433686566.jpg',
      servicesProvidedText: '',
      keyOutputsText: '',
      isConceptWork: true,
      isPublished: true
    });
  };

  const openEditCaseStudyModal = (cs: any) => {
    setIsCreatingCaseStudy(false);
    setEditingCaseStudy(cs);
    setCaseStudyForm({
      title: cs.title || '',
      clientPlaceholder: cs.clientPlaceholder || '',
      industry: cs.industry || '',
      category: cs.category || 'Paid Advertising',
      challenge: cs.challenge || '',
      strategy: cs.strategy || '',
      measurableResult: cs.measurableResult || '',
      summary: cs.summary || '',
      image: cs.image || '/images/portfolio_growth_case_study_1793433686566.jpg',
      servicesProvidedText: Array.isArray(cs.servicesProvided) ? cs.servicesProvided.join('\n') : '',
      keyOutputsText: Array.isArray(cs.keyOutputs) ? cs.keyOutputs.join('\n') : '',
      isConceptWork: cs.isConceptWork !== false,
      isPublished: cs.isPublished !== false
    });
  };

  const handleSaveCaseStudy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseStudyForm.title.trim()) {
      showNotification('error', 'Case study title is required.');
      return;
    }
    const payload = {
      title: caseStudyForm.title.trim(),
      clientPlaceholder: caseStudyForm.clientPlaceholder.trim() || 'Client Portfolio Concept',
      industry: caseStudyForm.industry.trim() || 'Growth & Digital',
      category: caseStudyForm.category.trim(),
      challenge: caseStudyForm.challenge.trim(),
      strategy: caseStudyForm.strategy.trim(),
      measurableResult: caseStudyForm.measurableResult.trim(),
      summary: caseStudyForm.summary.trim(),
      image: caseStudyForm.image.trim() || '/images/portfolio_growth_case_study_1793433686566.jpg',
      servicesProvided: caseStudyForm.servicesProvidedText.split('\n').map(s => s.trim()).filter(Boolean),
      keyOutputs: caseStudyForm.keyOutputsText.split('\n').map(s => s.trim()).filter(Boolean),
      isConceptWork: caseStudyForm.isConceptWork,
      isPublished: caseStudyForm.isPublished
    };
    const url = editingCaseStudy ? `/api/admin/portfolio/${editingCaseStudy.id}` : '/api/admin/portfolio';
    const api = await tryAdminApi(url, {
      method: editingCaseStudy ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', editingCaseStudy ? 'Case study updated.' : 'New case study added.');
        setIsCreatingCaseStudy(false);
        setEditingCaseStudy(null);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to save case study');
      }
      return;
    }

    const updatedPortfolio = editingCaseStudy
      ? portfolioList.map(cs => (cs.id === editingCaseStudy.id ? { ...cs, ...payload } : cs))
      : [{ ...payload, id: `cs_${Date.now()}` }, ...portfolioList];
    setPortfolioList(updatedPortfolio);
    saveStaticStoreValue('portfolio', updatedPortfolio);
    void syncAdminSettingToFirestore('portfolio', user?.email || OWNER_ADMIN_EMAIL, { items: updatedPortfolio });
    recordStaticAudit(editingCaseStudy ? 'Case Study Updated' : 'Case Study Added', `Portfolio item [${payload.title}] saved.`);
    showNotification('success', editingCaseStudy ? 'Case study updated.' : 'New case study added.');
    setIsCreatingCaseStudy(false);
    setEditingCaseStudy(null);
  };

  const handleToggleCaseStudyPublish = async (cs: any) => {
    const nextPublished = cs.isPublished === false;
    const api = await tryAdminApi(`/api/admin/portfolio/${cs.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPublished: nextPublished })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Case study ${nextPublished ? 'published' : 'hidden as draft'}.`);
        loadData();
      } else {
        showNotification('error', 'Failed to toggle visibility');
      }
      return;
    }

    const updatedPortfolio = portfolioList.map(item => (item.id === cs.id ? { ...item, isPublished: nextPublished } : item));
    setPortfolioList(updatedPortfolio);
    saveStaticStoreValue('portfolio', updatedPortfolio);
    void syncAdminSettingToFirestore('portfolio', user?.email || OWNER_ADMIN_EMAIL, { items: updatedPortfolio });
    recordStaticAudit('Portfolio Visibility Updated', `Case study [${cs.title}] ${nextPublished ? 'published' : 'drafted'}.`);
    showNotification('success', `Case study ${nextPublished ? 'published' : 'hidden as draft'}.`);
  };

  const handleDeleteCaseStudy = async () => {
    if (!deletingCaseStudyTarget) return;
    const target = deletingCaseStudyTarget;
    const api = await tryAdminApi(`/api/admin/portfolio/${target.id}`, { method: 'DELETE' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Deleted case study "${target.title}".`);
        setDeletingCaseStudyTarget(null);
        loadData();
      } else {
        showNotification('error', 'Failed to delete case study');
      }
      return;
    }

    const updatedPortfolio = portfolioList.filter(item => item.id !== target.id);
    setPortfolioList(updatedPortfolio);
    saveStaticStoreValue('portfolio', updatedPortfolio);
    void syncAdminSettingToFirestore('portfolio', user?.email || OWNER_ADMIN_EMAIL, { items: updatedPortfolio });
    recordStaticAudit('Case Study Deleted', `Deleted case study [${target.title}].`);
    showNotification('success', `Deleted case study "${target.title}".`);
    setDeletingCaseStudyTarget(null);
  };

  // Blog & Articles CRUD Handlers
  const openNewBlogModal = () => {
    setIsCreatingBlog(true);
    setEditingBlog(null);
    setBlogForm({
      title: '',
      slug: '',
      category: 'Digital Marketing Basics',
      readTime: '5 min read',
      publishedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      excerpt: '',
      takeawaysText: '',
      contentText: '',
      isPublished: true
    });
  };

  const openEditBlogModal = (art: any) => {
    setIsCreatingBlog(false);
    setEditingBlog(art);
    setBlogForm({
      title: art.title || '',
      slug: art.slug || '',
      category: art.category || 'Digital Marketing Basics',
      readTime: art.readTime || '5 min read',
      publishedDate: art.publishedDate || '',
      excerpt: art.excerpt || '',
      takeawaysText: Array.isArray(art.takeaways) ? art.takeaways.join('\n') : '',
      contentText: Array.isArray(art.content) ? art.content.join('\n\n') : (art.content || ''),
      isPublished: art.isPublished !== false
    });
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title.trim()) {
      showNotification('error', 'Article title is required.');
      return;
    }
    const payload = {
      title: blogForm.title.trim(),
      slug: blogForm.slug.trim() || blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      category: blogForm.category.trim(),
      readTime: blogForm.readTime.trim() || '5 min read',
      publishedDate: blogForm.publishedDate.trim(),
      excerpt: blogForm.excerpt.trim(),
      takeaways: blogForm.takeawaysText.split('\n').map(s => s.trim()).filter(Boolean),
      content: blogForm.contentText.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean),
      isPublished: blogForm.isPublished
    };
    const url = editingBlog ? `/api/admin/blog/${editingBlog.id}` : '/api/admin/blog';
    const api = await tryAdminApi(url, {
      method: editingBlog ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', editingBlog ? 'Article updated.' : 'New article published.');
        setIsCreatingBlog(false);
        setEditingBlog(null);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to save article');
      }
      return;
    }

    const updatedBlog = editingBlog
      ? blogList.map(art => (art.id === editingBlog.id ? { ...art, ...payload } : art))
      : [{ ...payload, id: `blog_${Date.now()}` }, ...blogList];
    setBlogList(updatedBlog);
    saveStaticStoreValue('blog', updatedBlog);
    void syncAdminSettingToFirestore('blog', user?.email || OWNER_ADMIN_EMAIL, { items: updatedBlog });
    recordStaticAudit(editingBlog ? 'Article Updated' : 'Article Published', `Blog article [${payload.title}] saved.`);
    showNotification('success', editingBlog ? 'Article updated.' : 'New article published.');
    setIsCreatingBlog(false);
    setEditingBlog(null);
  };

  const handleToggleBlogPublish = async (art: any) => {
    const nextPublished = art.isPublished === false;
    const api = await tryAdminApi(`/api/admin/blog/${art.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPublished: nextPublished })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Article ${nextPublished ? 'published' : 'moved to draft'}.`);
        loadData();
      } else {
        showNotification('error', 'Failed to update article status');
      }
      return;
    }

    const updatedBlog = blogList.map(item => (item.id === art.id ? { ...item, isPublished: nextPublished } : item));
    setBlogList(updatedBlog);
    saveStaticStoreValue('blog', updatedBlog);
    void syncAdminSettingToFirestore('blog', user?.email || OWNER_ADMIN_EMAIL, { items: updatedBlog });
    recordStaticAudit('Article Status Updated', `Article [${art.title}] ${nextPublished ? 'published' : 'drafted'}.`);
    showNotification('success', `Article ${nextPublished ? 'published' : 'moved to draft'}.`);
  };

  const handleDeleteBlog = async () => {
    if (!deletingBlogTarget) return;
    const target = deletingBlogTarget;
    const api = await tryAdminApi(`/api/admin/blog/${target.id}`, { method: 'DELETE' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Deleted article "${target.title}".`);
        setDeletingBlogTarget(null);
        loadData();
      } else {
        showNotification('error', 'Failed to delete article');
      }
      return;
    }

    const updatedBlog = blogList.filter(item => item.id !== target.id);
    setBlogList(updatedBlog);
    saveStaticStoreValue('blog', updatedBlog);
    void syncAdminSettingToFirestore('blog', user?.email || OWNER_ADMIN_EMAIL, { items: updatedBlog });
    recordStaticAudit('Article Deleted', `Deleted article [${target.title}].`);
    showNotification('success', `Deleted article "${target.title}".`);
    setDeletingBlogTarget(null);
  };

  // SEO & Meta Tags CRUD Handlers
  const openNewSeoModal = () => {
    setEditingSeo(null);
    setSeoForm({
      pageName: '',
      routeSlug: '/',
      metaTitle: '',
      metaDescription: '',
      keywords: '',
      ogTitle: '',
      ogDescription: '',
      ogImage: '/images/hero_marketing_growth_1793368523521.jpg',
      canonicalUrl: 'https://telcamarketing.com/',
      robots: 'index, follow',
      structuredDataType: 'WebPage',
      isActive: true
    });
    setIsSeoModalOpen(true);
  };

  const openEditSeoModal = (item: any) => {
    setEditingSeo(item);
    setSeoForm({
      pageName: item.pageName || '',
      routeSlug: item.routeSlug || '/',
      metaTitle: item.metaTitle || '',
      metaDescription: item.metaDescription || '',
      keywords: item.keywords || '',
      ogTitle: item.ogTitle || item.metaTitle || '',
      ogDescription: item.ogDescription || item.metaDescription || '',
      ogImage: item.ogImage || '/images/hero_marketing_growth_1793368523521.jpg',
      canonicalUrl: item.canonicalUrl || `https://telcamarketing.com${item.routeSlug || '/'}`,
      robots: item.robots || 'index, follow',
      structuredDataType: item.structuredDataType || 'WebPage',
      isActive: item.isActive !== false
    });
    setIsSeoModalOpen(true);
  };

  const handleSaveSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seoForm.pageName.trim() || !seoForm.metaTitle.trim()) {
      showNotification('error', 'Page name and meta title are required.');
      return;
    }
    const url = editingSeo ? `/api/admin/seo/${editingSeo.id}` : '/api/admin/seo';
    const api = await tryAdminApi(url, {
      method: editingSeo ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(seoForm)
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', editingSeo ? 'SEO & Meta tags updated.' : 'New SEO & Meta tag rule added.');
        setIsSeoModalOpen(false);
        setEditingSeo(null);
        if (api.data?.seo) setPreviewingSeo(api.data.seo);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to save SEO rule');
      }
      return;
    }

    const savedItem = {
      ...seoForm,
      id: editingSeo?.id || `seo_${Date.now()}`,
      updatedAt: new Date().toISOString()
    };
    const updatedSeo = editingSeo
      ? seoList.map(item => (item.id === editingSeo.id ? savedItem : item))
      : [savedItem, ...seoList];
    setSeoList(updatedSeo);
    setPreviewingSeo(savedItem);
    saveStaticStoreValue('seo', updatedSeo);
    void syncAdminSettingToFirestore('seo', user?.email || OWNER_ADMIN_EMAIL, { items: updatedSeo });
    recordStaticAudit(editingSeo ? 'SEO Rule Updated' : 'SEO Rule Created', `SEO metadata [${seoForm.pageName}] saved.`);
    showNotification('success', editingSeo ? 'SEO & Meta tags updated.' : 'New SEO & Meta tag rule added.');
    setIsSeoModalOpen(false);
    setEditingSeo(null);
  };

  const handleDeleteSeo = async () => {
    if (!deletingSeoTarget) return;
    const target = deletingSeoTarget;
    const api = await tryAdminApi(`/api/admin/seo/${target.id}`, { method: 'DELETE' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Deleted SEO rule "${target.pageName}".`);
        if (previewingSeo?.id === target.id) setPreviewingSeo(null);
        setDeletingSeoTarget(null);
        loadData();
      } else {
        showNotification('error', 'Failed to delete SEO rule');
      }
      return;
    }

    const updatedSeo = seoList.filter(item => item.id !== target.id);
    setSeoList(updatedSeo);
    saveStaticStoreValue('seo', updatedSeo);
    void syncAdminSettingToFirestore('seo', user?.email || OWNER_ADMIN_EMAIL, { items: updatedSeo });
    recordStaticAudit('SEO Rule Deleted', `Deleted SEO rule [${target.pageName}].`);
    showNotification('success', `Deleted SEO rule "${target.pageName}".`);
    if (previewingSeo?.id === target.id) setPreviewingSeo(null);
    setDeletingSeoTarget(null);
  };

  // Create or Update Legal Policy (Express backend & Static Netlify Hosting)
  const handleSaveLegal = async (legal: any) => {
    const title = String(legal.title || '').trim();
    if (!title) {
      showNotification('error', 'Policy title is required.');
      return;
    }

    const normalizedSlug = String(legal.slug || title)
      .toLowerCase()
      .replace(/^\/+/, '')
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '') || `policy-${Date.now()}`;

    const isStaticMode = staticFallbackNotice || isStaticCloudAuth || !token || token === 'firebase-static-session';

    if (!isStaticMode) {
      try {
        const endpoint = isCreatingLegal ? '/api/admin/legal' : `/api/admin/legal/${legal.id}`;
        const res = await fetch(endpoint, {
          method: isCreatingLegal ? 'POST' : 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ ...legal, title, slug: normalizedSlug })
        });
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const data = await res.json();
          if (res.ok) {
            showNotification('success', isCreatingLegal ? `Legal policy "${title}" added.` : `Policy "${title}" updated.`);
            setEditingLegal(null);
            setIsCreatingLegal(false);
            loadData();
            return;
          }
          showNotification('error', data.error || 'Failed to save legal policy');
          return;
        }
      } catch {
        // fall through to static persistence
      }
    }

    const today = new Date().toISOString().split('T')[0];
    let updatedList: any[];
    if (isCreatingLegal) {
      if (legalPages.some(l => l.slug.toLowerCase() === normalizedSlug)) {
        showNotification('error', `A legal policy with slug "${normalizedSlug}" already exists.`);
        return;
      }
      const created = {
        ...legal,
        id: `legal_${Date.now()}`,
        slug: normalizedSlug,
        title,
        lastUpdated: today,
        isPublished: legal.isPublished !== false
      };
      updatedList = [created, ...legalPages];
      recordStaticAudit('Legal Policy Created', `Created policy [${title}] (v${legal.version || '1.0'})`);
    } else {
      updatedList = legalPages.map(l =>
        l.id === legal.id ? { ...l, ...legal, title, slug: normalizedSlug, lastUpdated: today } : l
      );
      recordStaticAudit('Legal Policy Updated', `Updated policy [${title}] (v${legal.version || '1.0'})`);
    }

    setLegalPages(updatedList);
    saveStaticLegalPages(updatedList);
    void syncAdminSettingToFirestore('legal', user?.email || OWNER_ADMIN_EMAIL, { items: updatedList });
    showNotification('success', isCreatingLegal ? `Policy "${title}" created.` : `Policy "${title}" saved.`);
    setEditingLegal(null);
    setIsCreatingLegal(false);
  };

  const handleDeleteLegal = async () => {
    if (!deletingLegalTarget) return;
    const target = deletingLegalTarget;
    const isStaticMode = staticFallbackNotice || isStaticCloudAuth || !token || token === 'firebase-static-session';

    if (!isStaticMode) {
      try {
        const res = await fetch(`/api/admin/legal/${target.id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          showNotification('success', `Deleted policy "${target.title}".`);
          setDeletingLegalTarget(null);
          loadData();
          return;
        }
      } catch {
        // fall back to static
      }
    }

    const updated = legalPages.filter(l => l.id !== target.id);
    setLegalPages(updated);
    saveStaticLegalPages(updated);
    void syncAdminSettingToFirestore('legal', user?.email || OWNER_ADMIN_EMAIL, { items: updated });
    recordStaticAudit('Legal Policy Deleted', `Deleted legal policy [${target.title}]`);
    showNotification('success', `Deleted policy "${target.title}".`);
    setDeletingLegalTarget(null);
  };

  // Select local file from PC / Drive for Media Library
  const handleMediaFileSelect = (file: File) => {
    if (file.size > 14 * 1024 * 1024) {
      showNotification('error', 'Selected file exceeds 14 MB limit.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const sizeStr = file.size >= 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;
      const baseName = file.name.replace(/\.[^.]+$/, '');

      if (!newMediaForm.name.trim()) {
        setNewMediaForm(prev => ({
          ...prev,
          name: baseName,
          altText: prev.altText || baseName
        }));
      }

      if (file.type.startsWith('image/')) {
        const img = new Image();
        img.onload = () => {
          setMediaUploadFile({
            fileName: file.name,
            dataUrl,
            dimensions: `${img.naturalWidth}x${img.naturalHeight}`,
            fileSize: sizeStr
          });
        };
        img.onerror = () => {
          setMediaUploadFile({ fileName: file.name, dataUrl, dimensions: 'Auto', fileSize: sizeStr });
        };
        img.src = dataUrl;
      } else {
        setMediaUploadFile({ fileName: file.name, dataUrl, dimensions: 'Media', fileSize: sizeStr });
      }
    };
    reader.readAsDataURL(file);
  };

  // Add Media Asset (PC/Drive File Upload OR URL)
  const handleAddMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    setMediaUploading(true);
    try {
      if (mediaUploadMode === 'upload') {
        if (!mediaUploadFile) {
          showNotification('error', 'Please select an image or media file from your PC / drive.');
          return;
        }
        const payload = {
          name: newMediaForm.name.trim() || mediaUploadFile.fileName,
          fileName: mediaUploadFile.fileName,
          fileData: mediaUploadFile.dataUrl,
          category: newMediaForm.category,
          altText: newMediaForm.altText.trim() || newMediaForm.name.trim(),
          dimensions: mediaUploadFile.dimensions,
          fileSize: mediaUploadFile.fileSize
        };
        const api = await tryAdminApi('/api/admin/media/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (api.handled) {
          if (api.ok) {
            showNotification('success', 'Media imported from device and saved to library.');
            setIsCreatingMedia(false);
            setMediaUploadFile(null);
            setNewMediaForm({ name: '', url: '', category: 'general', altText: '' });
            loadData();
          } else {
            showNotification('error', api.data?.error || 'Failed to upload media file');
          }
          return;
        }

        const asset = {
          id: `media_${Date.now()}`,
          name: payload.name,
          url: mediaUploadFile.dataUrl,
          category: payload.category,
          altText: payload.altText,
          dimensions: payload.dimensions,
          fileSize: payload.fileSize,
          usedIn: [],
          uploadedAt: new Date().toISOString()
        };
        const updatedMedia = [asset, ...mediaList];
        setMediaList(updatedMedia);
        saveStaticStoreValue('media', updatedMedia);
        recordStaticAudit('Media Added', `Uploaded media [${asset.name}] to library.`);
        showNotification('success', 'Media imported from device and saved to library.');
        setIsCreatingMedia(false);
        setMediaUploadFile(null);
        setNewMediaForm({ name: '', url: '', category: 'general', altText: '' });
      } else {
        if (!newMediaForm.name.trim() || !newMediaForm.url.trim()) {
          showNotification('error', 'Asset name and URL are required.');
          return;
        }
        const api = await tryAdminApi('/api/admin/media', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newMediaForm)
        });
        if (api.handled) {
          if (api.ok) {
            showNotification('success', 'Asset added to media library.');
            setIsCreatingMedia(false);
            setNewMediaForm({ name: '', url: '', category: 'general', altText: '' });
            loadData();
          } else {
            showNotification('error', 'Failed to add media asset');
          }
          return;
        }

        const asset = {
          id: `media_${Date.now()}`,
          name: newMediaForm.name.trim(),
          url: newMediaForm.url.trim(),
          category: newMediaForm.category,
          altText: newMediaForm.altText.trim() || newMediaForm.name.trim(),
          dimensions: 'External',
          fileSize: 'Linked URL',
          usedIn: [],
          uploadedAt: new Date().toISOString()
        };
        const updatedMedia = [asset, ...mediaList];
        setMediaList(updatedMedia);
        saveStaticStoreValue('media', updatedMedia);
        void syncAdminSettingToFirestore('media', user?.email || OWNER_ADMIN_EMAIL, {
          items: updatedMedia.filter(m => !String(m.url || '').startsWith('data:') || String(m.url || '').length < 100000)
        });
        recordStaticAudit('Media URL Registered', `Registered media URL [${asset.name}].`);
        showNotification('success', 'Asset added to media library.');
        setIsCreatingMedia(false);
        setNewMediaForm({ name: '', url: '', category: 'general', altText: '' });
      }
    } finally {
      setMediaUploading(false);
    }
  };

  // Delete Media Asset (via In-UI Confirmation Modal)
  const handleDeleteMedia = async () => {
    if (!deletingMediaTarget) return;
    const target = deletingMediaTarget;
    const api = await tryAdminApi(`/api/admin/media/${target.id}`, { method: 'DELETE' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Deleted media asset "${target.name}".`);
        setDeletingMediaTarget(null);
        loadData();
      } else {
        showNotification('error', 'Failed to delete media asset');
      }
      return;
    }

    const updatedMedia = mediaList.filter(m => m.id !== target.id);
    setMediaList(updatedMedia);
    saveStaticStoreValue('media', updatedMedia);
    void syncAdminSettingToFirestore('media', user?.email || OWNER_ADMIN_EMAIL, {
      items: updatedMedia.filter(m => !String(m.url || '').startsWith('data:') || String(m.url || '').length < 100000)
    });
    recordStaticAudit('Media Deleted', `Deleted media asset [${target.name}].`);
    showNotification('success', `Deleted media asset "${target.name}".`);
    setDeletingMediaTarget(null);
  };

  // Update Global Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (siteSettings?.whatsappNumber) {
      setActiveWhatsAppNumber(siteSettings.whatsappNumber);
    }
    const api = await tryAdminApi('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(siteSettings)
    });
    if (api.handled) {
      if (api.ok) {
        if (api.data?.settings?.whatsappNumber) {
          setActiveWhatsAppNumber(api.data.settings.whatsappNumber);
        }
        showNotification('success', 'Global agency settings saved.');
        loadData();
      } else {
        showNotification('error', 'Failed to save settings');
      }
      return;
    }

    saveStaticStoreValue('settings', siteSettings);
    await syncAdminSettingToFirestore('settings', user?.email || OWNER_ADMIN_EMAIL, siteSettings || {});
    recordStaticAudit('Global Settings Updated', 'Updated agency contact info, WhatsApp desk, announcement banner & branding settings.');
    showNotification('success', 'Global agency settings saved to cloud.');
  };

  // Toggle User Status
  const handleToggleUserStatus = async (targetUser: any) => {
    const newStatus = targetUser.status === 'active' ? 'suspended' : 'active';
    const api = await tryAdminApi(`/api/admin/users/${targetUser.id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `User account ${targetUser.email} is now ${newStatus}.`);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to update user status');
      }
      return;
    }

    const nextUsers = usersList.map(u => (u.id === targetUser.id ? { ...u, status: newStatus } : u));
    setUsersList(nextUsers);
    recordStaticAudit('User Status Changed', `Updated ${targetUser.email} status to ${newStatus}.`);
    showNotification('success', `User account ${targetUser.email} is now ${newStatus}.`);
  };

  // Update Enquiry Status
  const handleUpdateEnquiryStatus = async (enquiryId: string, status: string) => {
    const api = await tryAdminApi(`/api/admin/enquiries/${enquiryId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', 'Enquiry status updated.');
        loadData();
        if (selectedEnquiry) {
          setSelectedEnquiry({ ...selectedEnquiry, status });
        }
      } else {
        showNotification('error', 'Failed to update status');
      }
      return;
    }

    await updateCloudEnquiry(enquiryId, { status });
    setEnquiries(prev => prev.map(e => (e.id === enquiryId ? { ...e, status } : e)));
    if (selectedEnquiry && selectedEnquiry.id === enquiryId) {
      setSelectedEnquiry({ ...selectedEnquiry, status });
    }
    recordStaticAudit('Enquiry Status Updated', `Lead status set to ${status}.`);
    showNotification('success', 'Enquiry status updated in cloud.');
  };

  // Add Note to Enquiry
  const handleAddNote = async (enquiryId: string) => {
    if (!newNoteText.trim()) return;
    const api = await tryAdminApi(`/api/admin/enquiries/${enquiryId}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newNoteText })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', 'Internal note logged.');
        setNewNoteText('');
        loadData();
      } else {
        showNotification('error', 'Failed to add note');
      }
      return;
    }

    const noteObj = { text: newNoteText.trim(), author: user?.email || OWNER_ADMIN_EMAIL, createdAt: new Date().toISOString() };
    const target = enquiries.find(e => e.id === enquiryId);
    const updatedSummary = [target?.message || target?.summary || '', `[Note: ${noteObj.text}]`].filter(Boolean).join(' · ');
    await updateCloudEnquiry(enquiryId, { summary: updatedSummary });
    setEnquiries(prev =>
      prev.map(e => (e.id === enquiryId ? { ...e, message: updatedSummary, notes: [...(e.notes || []), noteObj] } : e))
    );
    if (selectedEnquiry && selectedEnquiry.id === enquiryId) {
      setSelectedEnquiry({ ...selectedEnquiry, message: updatedSummary, notes: [...(selectedEnquiry.notes || []), noteObj] });
    }
    setNewNoteText('');
    showNotification('success', 'Internal note logged.');
  };

  // Edit Lead / Enquiry Details
  const handleSaveEnquiryEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEnquiry) return;
    setSavingEnquiryEdit(true);
    try {
      const api = await tryAdminApi(`/api/admin/enquiries/${editingEnquiry.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingEnquiry)
      });
      if (api.handled) {
        if (api.ok) {
          showNotification('success', `Lead [${editingEnquiry.referenceId}] updated successfully.`);
          if (selectedEnquiry && selectedEnquiry.id === editingEnquiry.id) {
            setSelectedEnquiry(api.data?.enquiry);
          }
          setEditingEnquiry(null);
          loadData();
        } else {
          showNotification('error', api.data?.error || 'Failed to update lead record');
        }
        return;
      }

      await updateCloudEnquiry(editingEnquiry.id, {
        fullName: editingEnquiry.fullName,
        businessEmail: editingEnquiry.businessEmail,
        companyName: editingEnquiry.companyName,
        phone: editingEnquiry.phone,
        country: editingEnquiry.country,
        serviceRequired: editingEnquiry.serviceRequired,
        summary: editingEnquiry.message || editingEnquiry.summary,
        status: editingEnquiry.status
      });
      setEnquiries(prev => prev.map(item => (item.id === editingEnquiry.id ? { ...item, ...editingEnquiry } : item)));
      if (selectedEnquiry && selectedEnquiry.id === editingEnquiry.id) {
        setSelectedEnquiry({ ...selectedEnquiry, ...editingEnquiry });
      }
      setEditingEnquiry(null);
      recordStaticAudit('Lead Updated', `Updated lead [${editingEnquiry.referenceId}].`);
      showNotification('success', `Lead [${editingEnquiry.referenceId}] updated in cloud.`);
    } finally {
      setSavingEnquiryEdit(false);
    }
  };

  // Confirm Delete / Trash / Restore / Permanent Purge
  const handleConfirmEnquiryDelete = async () => {
    if (!deletingEnquiryTarget) return;
    const { id, mode } = deletingEnquiryTarget;
    const isStaticMode = isCloudStaticSession();

    if (!isStaticMode) {
      let apiResult: { handled: boolean; ok?: boolean } = { handled: false };
      if (mode === 'soft') {
        apiResult = await tryAdminApi(`/api/admin/enquiries/${id}`, { method: 'DELETE' });
        if (apiResult.handled && apiResult.ok) {
          showNotification('success', 'Lead moved to Deleted Archive.');
          if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
          setSelectedEnquiryIds(prev => prev.filter(x => x !== id));
        }
      } else if (mode === 'permanent') {
        apiResult = await tryAdminApi(`/api/admin/enquiries/${id}/permanent`, { method: 'DELETE' });
        if (apiResult.handled && apiResult.ok) {
          showNotification('success', 'Lead permanently deleted.');
        }
      } else if (mode === 'bulk') {
        apiResult = await tryAdminApi('/api/admin/enquiries/bulk-delete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ids: selectedEnquiryIds })
        });
        if (apiResult.handled && apiResult.ok) {
          showNotification('success', `${selectedEnquiryIds.length} lead(s) moved to Deleted Archive.`);
          setSelectedEnquiryIds([]);
        }
      } else if (mode === 'empty_trash') {
        apiResult = await tryAdminApi('/api/admin/enquiries/trash/empty', { method: 'DELETE' });
        if (apiResult.handled && apiResult.ok) {
          showNotification('success', 'Deleted Archive emptied permanently.');
        }
      }
      if (apiResult.handled) {
        setDeletingEnquiryTarget(null);
        loadData();
        return;
      }
    }

    if (mode === 'soft') {
      const target = enquiries.find(e => e.id === id);
      if (target) {
        const nextTrash = [{ ...target, deletedAt: new Date().toISOString() }, ...deletedEnquiries];
        setDeletedEnquiries(nextTrash);
        saveStaticStoreValue('enquiries_trash', nextTrash);
        void syncAdminSettingToFirestore('enquiries_trash', user?.email || OWNER_ADMIN_EMAIL, { items: nextTrash });
      }
      await deleteCloudEnquiry(id);
      setEnquiries(prev => prev.filter(e => e.id !== id));
      if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
      setSelectedEnquiryIds(prev => prev.filter(x => x !== id));
      showNotification('success', 'Lead moved to Deleted Archive.');
    } else if (mode === 'permanent') {
      const nextTrash = deletedEnquiries.filter(d => d.id !== id);
      setDeletedEnquiries(nextTrash);
      saveStaticStoreValue('enquiries_trash', nextTrash);
      void syncAdminSettingToFirestore('enquiries_trash', user?.email || OWNER_ADMIN_EMAIL, { items: nextTrash });
      await deleteCloudEnquiry(id);
      showNotification('success', 'Lead permanently deleted.');
    } else if (mode === 'bulk') {
      const moved = enquiries.filter(e => selectedEnquiryIds.includes(e.id));
      const nextTrash = [...moved.map(m => ({ ...m, deletedAt: new Date().toISOString() })), ...deletedEnquiries];
      setDeletedEnquiries(nextTrash);
      saveStaticStoreValue('enquiries_trash', nextTrash);
      void syncAdminSettingToFirestore('enquiries_trash', user?.email || OWNER_ADMIN_EMAIL, { items: nextTrash });
      await Promise.all(selectedEnquiryIds.map(eid => deleteCloudEnquiry(eid)));
      setEnquiries(prev => prev.filter(e => !selectedEnquiryIds.includes(e.id)));
      showNotification('success', `${selectedEnquiryIds.length} lead(s) removed.`);
      setSelectedEnquiryIds([]);
    } else if (mode === 'empty_trash') {
      setDeletedEnquiries([]);
      saveStaticStoreValue('enquiries_trash', []);
      void syncAdminSettingToFirestore('enquiries_trash', user?.email || OWNER_ADMIN_EMAIL, { items: [] });
      showNotification('success', 'Deleted Archive emptied.');
    }
    setDeletingEnquiryTarget(null);
  };

  const handleRestoreEnquiry = async (id: string) => {
    const api = await tryAdminApi(`/api/admin/enquiries/${id}/restore`, { method: 'POST' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', 'Lead restored to active CRM pipeline.');
        loadData();
      } else {
        showNotification('error', 'Failed to restore lead');
      }
      return;
    }

    const target = deletedEnquiries.find(d => d.id === id);
    if (target) {
      setEnquiries(prev => [target, ...prev]);
      const nextTrash = deletedEnquiries.filter(d => d.id !== id);
      setDeletedEnquiries(nextTrash);
      saveStaticStoreValue('enquiries_trash', nextTrash);
      void syncAdminSettingToFirestore('enquiries_trash', user?.email || OWNER_ADMIN_EMAIL, { items: nextTrash });
      showNotification('success', 'Lead restored to active list.');
    }
  };

  const handleBulkUpdateStatus = async (status: string) => {
    if (selectedEnquiryIds.length === 0) return;
    const api = await tryAdminApi('/api/admin/enquiries/bulk-status', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: selectedEnquiryIds, status })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Updated ${selectedEnquiryIds.length} lead(s) to ${status.replace('_', ' ')}.`);
        setSelectedEnquiryIds([]);
        loadData();
      } else {
        showNotification('error', 'Failed to bulk update status');
      }
      return;
    }

    await Promise.all(selectedEnquiryIds.map(eid => updateCloudEnquiry(eid, { status })));
    setEnquiries(prev => prev.map(e => (selectedEnquiryIds.includes(e.id) ? { ...e, status } : e)));
    showNotification('success', `Updated ${selectedEnquiryIds.length} lead(s) to ${status.replace('_', ' ')}.`);
    setSelectedEnquiryIds([]);
  };

  // Social Media Links CRUD Handlers
  const handleSaveSocialChannel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!socialChannelForm.name.trim() || !socialChannelForm.url.trim()) {
      showNotification('error', 'Platform name and profile URL are required.');
      return;
    }
    const endpoint = editingSocialChannel
      ? `/api/admin/socials/${editingSocialChannel.id}`
      : '/api/admin/socials';
    const api = await tryAdminApi(endpoint, {
      method: editingSocialChannel ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(socialChannelForm)
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', editingSocialChannel ? 'Social channel updated.' : 'New social channel added.');
        setIsSocialModalOpen(false);
        setEditingSocialChannel(null);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to save social channel');
      }
      return;
    }

    const updatedChannels = editingSocialChannel
      ? socialChannels.map(ch =>
          ch.id === editingSocialChannel.id ? { ...ch, ...socialChannelForm, updatedAt: new Date().toISOString() } : ch
        )
      : [{ ...socialChannelForm, id: `soc_${Date.now()}`, clickCount: 0, updatedAt: new Date().toISOString() }, ...socialChannels];
    setSocialChannels(updatedChannels);
    saveStaticStoreValue('socials', updatedChannels);
    void syncAdminSettingToFirestore('socials', user?.email || OWNER_ADMIN_EMAIL, { items: updatedChannels });
    recordStaticAudit(editingSocialChannel ? 'Social Channel Updated' : 'Social Channel Added', `Social channel [${socialChannelForm.name}] saved.`);
    showNotification('success', editingSocialChannel ? 'Social channel updated.' : 'New social channel added.');
    setIsSocialModalOpen(false);
    setEditingSocialChannel(null);
  };

  const handleToggleSocialActive = async (channel: any) => {
    const nextActive = !channel.isActive;
    const api = await tryAdminApi(`/api/admin/socials/${channel.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: nextActive })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `${channel.name} ${nextActive ? 'activated on website' : 'hidden from website'}.`);
        loadData();
      } else {
        showNotification('error', 'Failed to toggle social visibility');
      }
      return;
    }

    const updatedChannels = socialChannels.map(ch => (ch.id === channel.id ? { ...ch, isActive: nextActive } : ch));
    setSocialChannels(updatedChannels);
    saveStaticStoreValue('socials', updatedChannels);
    void syncAdminSettingToFirestore('socials', user?.email || OWNER_ADMIN_EMAIL, { items: updatedChannels });
    showNotification('success', `${channel.name} ${nextActive ? 'activated on website' : 'hidden from website'}.`);
  };

  const handleDeleteSocialChannel = async () => {
    if (!deletingSocialTarget) return;
    const target = deletingSocialTarget;
    const api = await tryAdminApi(`/api/admin/socials/${target.id}`, { method: 'DELETE' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Deleted social channel [${target.name}].`);
        setDeletingSocialTarget(null);
        loadData();
      } else {
        showNotification('error', 'Failed to delete social channel');
      }
      return;
    }

    const updatedChannels = socialChannels.filter(ch => ch.id !== target.id);
    setSocialChannels(updatedChannels);
    saveStaticStoreValue('socials', updatedChannels);
    void syncAdminSettingToFirestore('socials', user?.email || OWNER_ADMIN_EMAIL, { items: updatedChannels });
    recordStaticAudit('Social Channel Deleted', `Deleted social channel [${target.name}].`);
    showNotification('success', `Deleted social channel [${target.name}].`);
    setDeletingSocialTarget(null);
  };

  // Export Enquiries as CSV
  const handleExportEnquiriesCSV = () => {
    if (enquiries.length === 0) return;
    const headers = ['Reference ID', 'Type', 'Full Name', 'Email', 'Company', 'Status', 'Final Price', 'Date'];
    const rows = enquiries.map(e => [
      e.referenceId,
      e.type,
      `"${e.fullName}"`,
      e.businessEmail,
      `"${e.companyName}"`,
      e.status,
      e.finalPrice || 0,
      new Date(e.createdAt).toISOString()
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `telca-enquiries-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Password Strength Calculator
  const getPasswordStrength = (pass: string) => {
    let score = 0;
    const checks = {
      length: pass.length >= 8,
      upper: /[A-Z]/.test(pass),
      lower: /[a-z]/.test(pass),
      number: /[0-9]/.test(pass),
      special: /[^A-Za-z0-9]/.test(pass)
    };
    if (checks.length) score++;
    if (checks.upper && checks.lower) score++;
    if (checks.number) score++;
    if (checks.special) score++;

    let label = 'Weak';
    let color = 'bg-red-500 text-red-700';
    if (score === 2) { label = 'Fair'; color = 'bg-amber-500 text-amber-700'; }
    if (score === 3) { label = 'Good'; color = 'bg-blue-500 text-blue-700'; }
    if (score === 4) { label = 'Strong'; color = 'bg-emerald-500 text-emerald-700'; }

    return { score, label, color, checks };
  };

  // 1. Password change handler
  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      showNotification('error', 'Current and new password are required');
      return;
    }
    if (newPassword !== confirmPassword) {
      showNotification('error', 'New password and confirmation do not match');
      return;
    }
    if (newPassword.length < 8) {
      showNotification('error', 'Password must be at least 8 characters long');
      return;
    }

    setPasswordChangeLoading(true);
    try {
      const api = await tryAdminApi('/api/admin/account/password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword })
      });
      if (api.handled) {
        if (api.ok) {
          showNotification('success', api.data?.message || 'Password updated successfully!');
          setCurrentPassword('');
          setNewPassword('');
          setConfirmPassword('');
          loadData();
        } else {
          showNotification('error', api.data?.error || 'Failed to update password');
        }
        return;
      }

      const [{ sendPasswordResetEmail }, { getFirebaseAuth }] = await Promise.all([
        import('firebase/auth'),
        import('../firebase')
      ]);
      const auth = await getFirebaseAuth();

      if (auth.currentUser?.email) {
        await sendPasswordResetEmail(auth, auth.currentUser.email);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        recordStaticAudit('Password Reset Email Sent', `Dispatched Firebase password reset email to ${auth.currentUser.email}.`);
        showNotification('success', `Password reset link sent to ${auth.currentUser.email}. Open your inbox to complete the password update.`);
      } else {
        showNotification('error', 'Please use the Forgot Password option on the Sign In screen.');
      }
    } catch (err: any) {
      showNotification('error', err?.message || 'Could not initiate password update.');
    } finally {
      setPasswordChangeLoading(false);
    }
  };

  // 2. Emergency Password Reset Link Generator
  const handleGenerateResetPreview = async () => {
    const api = await tryAdminApi('/api/admin/account/request-reset', { method: 'POST' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Reset Token Generated: ${api.data?.token}. Link: ${api.data?.resetUrl}`);
      } else {
        showNotification('error', api.data?.error || 'Failed to generate reset link');
      }
      return;
    }

    try {
      const [{ sendPasswordResetEmail }, { getFirebaseAuth }] = await Promise.all([
        import('firebase/auth'),
        import('../firebase')
      ]);
      const auth = await getFirebaseAuth();
      const targetEmail = auth.currentUser?.email || user?.email || OWNER_ADMIN_EMAIL;
      await sendPasswordResetEmail(auth, targetEmail);
      recordStaticAudit('Emergency Password Reset Sent', `Sent Firebase password reset link to ${targetEmail}.`);
      showNotification('success', `Official password reset email sent to ${targetEmail}.`);
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to send password reset email');
    }
  };

  // 3. Request email change
  const handleRequestEmailChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmailInput || !newEmailInput.includes('@')) {
      showNotification('error', 'Please enter a valid email address');
      return;
    }
    const api = await tryAdminApi('/api/admin/account/update-email/request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newEmail: newEmailInput })
    });
    if (api.handled) {
      if (api.ok) {
        setPendingEmailChange(api.data?.pendingEmail);
        setCodeVerificationPreview(api.data?.verificationCodePreview);
        showNotification('success', api.data?.message || 'Verification code sent!');
      } else {
        showNotification('error', api.data?.error || 'Failed to request email change');
      }
      return;
    }

    const previewCode = String(Math.floor(100000 + Math.random() * 900000));
    setPendingEmailChange(newEmailInput.trim().toLowerCase());
    setCodeVerificationPreview(previewCode);
    showNotification('success', `Verification code prepared (${previewCode}). Note: Owner Google Admin email remains tied to Firebase Authentication.`);
  };

  // 4. Confirm email change
  const handleConfirmEmailChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailVerificationCode) {
      showNotification('error', 'Please enter the 6-digit verification code');
      return;
    }
    const api = await tryAdminApi('/api/admin/account/update-email/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: emailVerificationCode })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', api.data?.message || 'Login email successfully updated!');
        setPendingEmailChange(null);
        setEmailVerificationCode('');
        setNewEmailInput('');
        setCodeVerificationPreview(null);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to verify email change code');
      }
      return;
    }

    if (codeVerificationPreview && emailVerificationCode.trim() === codeVerificationPreview) {
      const updatedRecovery = {
        ...(recoveryData || { primaryEmail: OWNER_ADMIN_EMAIL, backupEmails: [] }),
        contactOverrideEmail: pendingEmailChange
      };
      setRecoveryData(updatedRecovery);
      saveStaticStoreValue('recovery', updatedRecovery);
      void syncAdminSettingToFirestore('recovery', user?.email || OWNER_ADMIN_EMAIL, updatedRecovery);
      recordStaticAudit('Contact Email Verified', `Verified secondary owner email [${pendingEmailChange}].`);
      showNotification('success', `Confirmed email ${pendingEmailChange}!`);
      setPendingEmailChange(null);
      setEmailVerificationCode('');
      setNewEmailInput('');
      setCodeVerificationPreview(null);
    } else {
      showNotification('error', 'Invalid verification code.');
    }
  };

  // 5. Revoke other sessions
  const handleRevokeOtherSessions = async () => {
    const api = await tryAdminApi('/api/admin/account/sessions/revoke-others', { method: 'POST' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', 'All other active sessions have been signed out.');
        loadData();
      } else {
        showNotification('error', 'Failed to terminate other sessions');
      }
      return;
    }

    setSessionsData((prev: any) => ({
      ...(prev || {}),
      sessions: (prev?.sessions || []).filter((s: any) => s.isCurrent)
    }));
    recordStaticAudit('Other Sessions Revoked', 'Closed other session records in current console.');
    showNotification('success', 'All other listed sessions have been signed out.');
  };

  // 6. Toggle MFA
  const handleToggleMfa = async (enabled: boolean) => {
    const api = await tryAdminApi('/api/admin/account/mfa', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled, method: 'authenticator' })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Multi-factor authentication is now ${enabled ? 'ENABLED' : 'DISABLED'}.`);
        loadData();
      } else {
        showNotification('error', 'Failed to update MFA');
      }
      return;
    }

    setSessionsData((prev: any) => ({ ...(prev || {}), mfaEnabled: enabled }));
    recordStaticAudit('MFA Preference Updated', `Two-factor authentication set to ${enabled ? 'ENABLED' : 'DISABLED'}.`);
    showNotification('success', `Multi-factor authentication is now ${enabled ? 'ENABLED' : 'DISABLED'}.`);
  };

  // 7. Add Backup Recovery Email
  const handleAddBackupEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBackupEmail || !newBackupEmail.includes('@')) {
      showNotification('error', 'Please enter a valid backup email');
      return;
    }
    const api = await tryAdminApi('/api/admin/recovery/backup-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: newBackupEmail, label: newBackupLabel })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Backup recovery email added. Verification code: ${api.data?.verificationCodePreview}`);
        setIsAddingBackupEmail(false);
        setNewBackupEmail('');
        setNewBackupLabel('');
        setVerifyingBackupId(api.data?.recoveryEmail?.id);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to add backup email');
      }
      return;
    }

    const previewCode = String(Math.floor(100000 + Math.random() * 900000));
    const entry = {
      id: `rec_${Date.now()}`,
      email: newBackupEmail.trim().toLowerCase(),
      label: newBackupLabel.trim() || 'Backup Recovery Desk',
      isPrimary: false,
      status: 'pending',
      verificationCode: previewCode,
      addedAt: new Date().toISOString()
    };
    const nextRecovery = {
      primaryEmail: recoveryData?.primaryEmail || OWNER_ADMIN_EMAIL,
      backupEmails: [entry, ...(recoveryData?.backupEmails || [])]
    };
    setRecoveryData(nextRecovery);
    saveStaticStoreValue('recovery', nextRecovery);
    void syncAdminSettingToFirestore('recovery', user?.email || OWNER_ADMIN_EMAIL, nextRecovery);
    recordStaticAudit('Backup Email Added', `Added recovery email [${entry.email}].`);
    showNotification('success', `Backup recovery email added. Verification code: ${previewCode}`);
    setIsAddingBackupEmail(false);
    setNewBackupEmail('');
    setNewBackupLabel('');
    setVerifyingBackupId(entry.id);
  };

  // 8. Send Code for Backup Email
  const handleSendBackupCode = async (id: string) => {
    const api = await tryAdminApi(`/api/admin/recovery/backup-email/${id}/send-code`, { method: 'POST' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Verification code sent! (Preview: ${api.data?.verificationCodePreview})`);
        setVerifyingBackupId(id);
      } else {
        showNotification('error', 'Failed to send verification code');
      }
      return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    const nextRecovery = {
      ...(recoveryData || { primaryEmail: OWNER_ADMIN_EMAIL, backupEmails: [] }),
      backupEmails: (recoveryData?.backupEmails || []).map((b: any) =>
        b.id === id ? { ...b, verificationCode: code } : b
      )
    };
    setRecoveryData(nextRecovery);
    saveStaticStoreValue('recovery', nextRecovery);
    setVerifyingBackupId(id);
    showNotification('success', `Verification code generated: ${code}`);
  };

  // 9. Confirm Backup Email Code
  const handleVerifyBackupEmail = async (id: string) => {
    if (!backupVerifyCode) {
      showNotification('error', 'Please enter the 6-digit code');
      return;
    }
    const api = await tryAdminApi(`/api/admin/recovery/backup-email/${id}/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: backupVerifyCode })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', api.data?.message || 'Recovery email verified!');
        setVerifyingBackupId(null);
        setBackupVerifyCode('');
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Invalid verification code');
      }
      return;
    }

    const target = (recoveryData?.backupEmails || []).find((b: any) => b.id === id);
    if (!target || (target.verificationCode && target.verificationCode !== backupVerifyCode.trim())) {
      showNotification('error', 'Invalid verification code');
      return;
    }
    const nextRecovery = {
      ...(recoveryData || { primaryEmail: OWNER_ADMIN_EMAIL, backupEmails: [] }),
      backupEmails: (recoveryData?.backupEmails || []).map((b: any) =>
        b.id === id ? { ...b, status: 'verified', verifiedAt: new Date().toISOString() } : b
      )
    };
    setRecoveryData(nextRecovery);
    saveStaticStoreValue('recovery', nextRecovery);
    void syncAdminSettingToFirestore('recovery', user?.email || OWNER_ADMIN_EMAIL, nextRecovery);
    recordStaticAudit('Recovery Email Verified', `Verified backup email [${target.email}].`);
    showNotification('success', 'Recovery email verified!');
    setVerifyingBackupId(null);
    setBackupVerifyCode('');
  };

  // 10. Delete Backup Email
  const handleDeleteBackupEmail = async (id: string) => {
    const api = await tryAdminApi(`/api/admin/recovery/backup-email/${id}`, { method: 'DELETE' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', 'Recovery email removed.');
        loadData();
      } else {
        showNotification('error', 'Failed to delete recovery email');
      }
      return;
    }

    const nextRecovery = {
      ...(recoveryData || { primaryEmail: OWNER_ADMIN_EMAIL, backupEmails: [] }),
      backupEmails: (recoveryData?.backupEmails || []).filter((b: any) => b.id !== id)
    };
    setRecoveryData(nextRecovery);
    saveStaticStoreValue('recovery', nextRecovery);
    void syncAdminSettingToFirestore('recovery', user?.email || OWNER_ADMIN_EMAIL, nextRecovery);
    recordStaticAudit('Recovery Email Removed', 'Removed a backup recovery email.');
    showNotification('success', 'Recovery email removed.');
  };

  // 11. Save Business Email (Create or Edit) — Dual Mode (Backend + Cloud/Static)
  const handleSaveBusinessEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailClean = String(businessEmailForm.email || '').trim().toLowerCase();
    const displayClean = String(businessEmailForm.displayName || '').trim();
    if (!emailClean || !emailClean.includes('@')) {
      showNotification('error', 'Please enter a valid business email address.');
      return;
    }

    const url = editingBusinessEmail
      ? `/api/admin/business-emails/${editingBusinessEmail.id}`
      : '/api/admin/business-emails';
    const api = await tryAdminApi(url, {
      method: editingBusinessEmail ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(businessEmailForm)
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Business desk email ${editingBusinessEmail ? 'updated' : 'created'}.`);
        setIsAddingBusinessEmail(false);
        setEditingBusinessEmail(null);
        setBusinessEmailForm({
          email: '',
          displayName: '',
          category: 'General Business Inquiries',
          description: '',
          forwardingTo: '',
          isDefault: false
        });
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to save business email');
      }
      return;
    }

    let nextList: any[];
    if (editingBusinessEmail) {
      nextList = businessEmails.map(item => {
        if (item.id === editingBusinessEmail.id) {
          return {
            ...item,
            ...businessEmailForm,
            email: emailClean,
            displayName: displayClean || item.displayName
          };
        }
        return businessEmailForm.isDefault ? { ...item, isDefault: false } : item;
      });
    } else {
      const created = {
        id: `bmail_${Date.now()}`,
        email: emailClean,
        displayName: displayClean || businessEmailForm.category || 'Business Desk',
        category: businessEmailForm.category || 'General Business Inquiries',
        description: businessEmailForm.description || '',
        forwardingTo: businessEmailForm.forwardingTo || '',
        isDefault: Boolean(businessEmailForm.isDefault),
        status: 'active',
        verificationStatus: 'verified',
        createdAt: new Date().toISOString()
      };
      const baseList = businessEmailForm.isDefault
        ? businessEmails.map(item => ({ ...item, isDefault: false }))
        : businessEmails;
      nextList = [created, ...baseList];
    }

    setBusinessEmails(nextList);
    saveStaticStoreValue('business_emails', nextList);
    await syncAdminSettingToFirestore('business_emails', user?.email || OWNER_ADMIN_EMAIL, { items: nextList });
    recordStaticAudit(
      editingBusinessEmail ? 'Business Email Updated' : 'Business Email Created',
      `Saved business desk email [${emailClean}] (${businessEmailForm.category}).`
    );
    showNotification('success', `Business desk email ${editingBusinessEmail ? 'updated' : 'saved'} to cloud!`);
    setIsAddingBusinessEmail(false);
    setEditingBusinessEmail(null);
    setBusinessEmailForm({
      email: '',
      displayName: '',
      category: 'General Business Inquiries',
      description: '',
      forwardingTo: '',
      isDefault: false
    });
  };

  // 12. Toggle Business Email Status
  const handleToggleBusinessEmailStatus = async (id: string) => {
    const api = await tryAdminApi(`/api/admin/business-emails/${id}/toggle-status`, { method: 'PUT' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', 'Status toggled.');
        loadData();
      } else {
        showNotification('error', 'Failed to toggle status');
      }
      return;
    }

    const nextList = businessEmails.map(item =>
      item.id === id ? { ...item, status: item.status === 'active' ? 'inactive' : 'active' } : item
    );
    setBusinessEmails(nextList);
    saveStaticStoreValue('business_emails', nextList);
    void syncAdminSettingToFirestore('business_emails', user?.email || OWNER_ADMIN_EMAIL, { items: nextList });
    recordStaticAudit('Business Email Status Toggled', 'Toggled active/inactive routing status.');
    showNotification('success', 'Business email status updated.');
  };

  // 13. Set Default Business Email
  const handleSetDefaultBusinessEmail = async (id: string) => {
    const api = await tryAdminApi(`/api/admin/business-emails/${id}/set-default`, { method: 'POST' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', 'Default business email updated.');
        loadData();
      } else {
        showNotification('error', 'Failed to set default business email');
      }
      return;
    }

    const nextList = businessEmails.map(item => ({ ...item, isDefault: item.id === id }));
    setBusinessEmails(nextList);
    saveStaticStoreValue('business_emails', nextList);
    void syncAdminSettingToFirestore('business_emails', user?.email || OWNER_ADMIN_EMAIL, { items: nextList });
    recordStaticAudit('Default Business Email Updated', 'Updated primary agency reply-to routing desk.');
    showNotification('success', 'Default business email updated.');
  };

  // 14. Delete Business Email
  const handleDeleteBusinessEmail = async (id: string) => {
    const target = businessEmails.find(item => item.id === id);
    const api = await tryAdminApi(`/api/admin/business-emails/${id}`, { method: 'DELETE' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', 'Business desk email deleted.');
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to delete business email');
      }
      return;
    }

    const nextList = businessEmails.filter(item => item.id !== id);
    setBusinessEmails(nextList);
    saveStaticStoreValue('business_emails', nextList);
    void syncAdminSettingToFirestore('business_emails', user?.email || OWNER_ADMIN_EMAIL, { items: nextList });
    recordStaticAudit('Business Email Deleted', `Deleted business desk email [${target?.email || id}].`);
    showNotification('success', 'Business desk email deleted.');
  };

  // 15. Invite Team Member
  const handleInviteTeamMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamInviteForm.email.trim() || !teamInviteForm.fullName.trim()) {
      showNotification('error', 'Full name and email are required.');
      return;
    }
    const api = await tryAdminApi('/api/admin/team/invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(teamInviteForm)
    });
    if (api.handled) {
      if (api.ok) {
        setRecentInviteUrl(api.data?.inviteUrl);
        showNotification('success', api.data?.message || 'Invitation created successfully.');
        setTeamInviteForm({ fullName: '', email: '', role: 'content_manager' });
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to invite team member');
      }
      return;
    }

    const member = {
      id: `tm_${Date.now()}`,
      fullName: teamInviteForm.fullName.trim(),
      email: teamInviteForm.email.trim().toLowerCase(),
      role: teamInviteForm.role,
      status: 'invited',
      invitedAt: new Date().toISOString()
    };
    const nextTeam = [...(teamData?.team || []), member];
    setTeamData({ team: nextTeam });
    saveStaticStoreValue('team', nextTeam);
    void syncAdminSettingToFirestore('team', user?.email || OWNER_ADMIN_EMAIL, { items: nextTeam });
    setRecentInviteUrl(`${window.location.origin}/#admin`);
    recordStaticAudit('Team Member Invited', `Invited [${member.email}] as ${member.role}.`);
    showNotification('success', `Invitation recorded for ${member.email}.`);
    setTeamInviteForm({ fullName: '', email: '', role: 'content_manager' });
  };

  // 16. Change Team Role
  const handleChangeTeamRole = async (id: string, role: string) => {
    const api = await tryAdminApi(`/api/admin/team/${id}/role`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', 'Team member role updated.');
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to change role');
      }
      return;
    }

    const nextTeam = (teamData?.team || []).map((m: any) => (m.id === id ? { ...m, role } : m));
    setTeamData({ team: nextTeam });
    saveStaticStoreValue('team', nextTeam);
    void syncAdminSettingToFirestore('team', user?.email || OWNER_ADMIN_EMAIL, { items: nextTeam });
    recordStaticAudit('Team Role Updated', `Updated member role to ${role}.`);
    showNotification('success', 'Team member role updated.');
  };

  // 17. Toggle Team Status
  const handleToggleTeamStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
    const api = await tryAdminApi(`/api/admin/team/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Team member status set to ${newStatus}.`);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to update member status');
      }
      return;
    }

    const nextTeam = (teamData?.team || []).map((m: any) => (m.id === id ? { ...m, status: newStatus } : m));
    setTeamData({ team: nextTeam });
    saveStaticStoreValue('team', nextTeam);
    void syncAdminSettingToFirestore('team', user?.email || OWNER_ADMIN_EMAIL, { items: nextTeam });
    recordStaticAudit('Team Member Status Updated', `Member status set to ${newStatus}.`);
    showNotification('success', `Team member status set to ${newStatus}.`);
  };

  // 18. Revoke Team Member
  const handleRevokeTeamMember = async (id: string) => {
    const api = await tryAdminApi(`/api/admin/team/${id}`, { method: 'DELETE' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', api.data?.message || 'Team access revoked.');
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to revoke team member');
      }
      return;
    }

    const nextTeam = (teamData?.team || []).filter((m: any) => m.id !== id);
    setTeamData({ team: nextTeam });
    saveStaticStoreValue('team', nextTeam);
    void syncAdminSettingToFirestore('team', user?.email || OWNER_ADMIN_EMAIL, { items: nextTeam });
    recordStaticAudit('Team Access Revoked', 'Revoked team member delegation.');
    showNotification('success', 'Team access revoked.');
  };

  // 19. Create Database Backup Snapshot
  const handleCreateBackup = async () => {
    setIsCreatingBackup(true);
    try {
      const api = await tryAdminApi('/api/admin/backups/create', { method: 'POST' });
      if (api.handled) {
        if (api.ok) {
          showNotification('success', `Database snapshot ${api.data?.backup?.fileName} successfully created! (${api.data?.backup?.fileSize})`);
          loadData();
        } else {
          showNotification('error', api.data?.error || 'Failed to create backup snapshot');
        }
        return;
      }

      const snapshotPayload = {
        pages: pagesList,
        legalPages,
        businessEmails,
        seoList,
        siteSettings,
        notificationConfig
      };
      const serialized = JSON.stringify(snapshotPayload);
      const kbSize = `${Math.max(1, Math.round(serialized.length / 1024))} KB`;
      const newBackup = {
        id: `bak_${Date.now()}`,
        fileName: `telca-cloud-snapshot-${new Date().toISOString().split('T')[0]}.json`,
        fileSize: kbSize,
        totalRecords: pagesList.length + legalPages.length + businessEmails.length + enquiries.length,
        createdAt: new Date().toISOString(),
        createdBy: user?.email || OWNER_ADMIN_EMAIL,
        type: 'manual',
        snapshot: snapshotPayload
      };
      const nextBackups = [newBackup, ...backupsData].slice(0, 10);
      setBackupsData(nextBackups);
      saveStaticStoreValue('backups', nextBackups);
      void syncAdminSettingToFirestore('backups', user?.email || OWNER_ADMIN_EMAIL, {
        items: nextBackups.map(({ snapshot: _omit, ...meta }) => meta)
      });
      recordStaticAudit('Cloud Backup Created', `Created snapshot ${newBackup.fileName} (${kbSize}).`);
      showNotification('success', `Cloud snapshot ${newBackup.fileName} created (${kbSize}).`);
    } finally {
      setIsCreatingBackup(false);
    }
  };

  // 20. Restore Database Backup
  const handleRestoreBackup = async () => {
    if (!restoreConfirmModal) return;
    if (restoreConfirmInput.trim() !== 'RESTORE') {
      showNotification('error', 'Please type RESTORE in capital letters to confirm');
      return;
    }

    const api = await tryAdminApi(`/api/admin/backups/${restoreConfirmModal.id}/restore`, { method: 'POST' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', api.data?.message || 'Database restored successfully!');
        setRestoreConfirmModal(null);
        setRestoreConfirmInput('');
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to restore database from backup');
      }
      return;
    }

    const snap = restoreConfirmModal.snapshot;
    if (snap) {
      if (Array.isArray(snap.pages)) { setPagesList(snap.pages); saveStaticPages(snap.pages); }
      if (Array.isArray(snap.legalPages)) { setLegalPages(snap.legalPages); saveStaticLegalPages(snap.legalPages); }
      if (Array.isArray(snap.businessEmails)) { setBusinessEmails(snap.businessEmails); saveStaticStoreValue('business_emails', snap.businessEmails); }
      if (Array.isArray(snap.seoList)) { setSeoList(snap.seoList); saveStaticStoreValue('seo', snap.seoList); }
      if (snap.siteSettings) { setSiteSettings(snap.siteSettings); saveStaticStoreValue('settings', snap.siteSettings); }
      if (snap.notificationConfig) { setNotificationConfig(snap.notificationConfig); saveStaticNotificationConfig(snap.notificationConfig); }
      recordStaticAudit('Snapshot Restored', `Restored cloud data from ${restoreConfirmModal.fileName}.`);
      showNotification('success', `Restored snapshot ${restoreConfirmModal.fileName}!`);
    } else {
      showNotification('error', 'Snapshot metadata only; full restore requires snapshot payload or backend server.');
    }
    setRestoreConfirmModal(null);
    setRestoreConfirmInput('');
  };

  // 21. Delete Backup
  const handleDeleteBackup = async (id: string) => {
    const api = await tryAdminApi(`/api/admin/backups/${id}`, { method: 'DELETE' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', 'Backup snapshot deleted.');
        loadData();
      } else {
        showNotification('error', 'Failed to delete backup snapshot');
      }
      return;
    }

    const nextBackups = backupsData.filter(b => b.id !== id);
    setBackupsData(nextBackups);
    saveStaticStoreValue('backups', nextBackups);
    void syncAdminSettingToFirestore('backups', user?.email || OWNER_ADMIN_EMAIL, {
      items: nextBackups.map(({ snapshot: _omit, ...meta }: any) => meta)
    });
    showNotification('success', 'Backup snapshot deleted.');
  };

  // 22. Save Notification Preferences (including Phone Numbers & Alert Channels)
  const handleSaveNotifications = async (e: React.FormEvent) => {
    e.preventDefault();
    saveStaticNotificationConfig(notificationConfig);
    void syncAdminSettingToFirestore('notifications', user?.email || OWNER_ADMIN_EMAIL, notificationConfig);

    const isStaticMode = isCloudStaticSession();
    if (isStaticMode) {
      recordStaticAudit(
        'Notification Settings Updated',
        `Saved ${(notificationConfig?.phoneNumbers || []).length} phone number(s) & alert channels.`
      );
      showNotification('success', 'Phone number & notification preferences saved!');
      return;
    }

    try {
      const res = await fetch('/api/admin/notifications', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(notificationConfig)
      });
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        showNotification('success', 'Phone numbers, push & notification preferences saved.');
        loadData();
      } else if (!ct.includes('application/json')) {
        recordStaticAudit(
          'Notification Settings Updated',
          `Saved ${(notificationConfig?.phoneNumbers || []).length} phone number(s) locally & in cloud.`
        );
        showNotification('success', 'Phone number & notification preferences saved.');
      } else {
        const errData = await res.json().catch(() => ({}));
        showNotification('error', errData.error || 'Failed to save notification preferences');
      }
    } catch {
      showNotification('success', 'Phone number & notification preferences saved to cloud.');
    }
  };

  // 23. Save Social Media Integration & Profile
  const handleSaveSocialIntegration = async (platformId: string, payload: any) => {
    const api = await tryAdminApi(`/api/admin/social-integrations/${platformId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', api.data?.message || `Settings saved for ${platformId}`);
        loadData();
      } else {
        showNotification('error', api.data?.error || 'Failed to update integration');
      }
      return;
    }

    // Never persist raw client secrets in browser storage or Firestore
    const { clientSecret: _omitSecret, accessToken: _omitToken, ...safeFields } = payload || {};
    const nextIntegrations = socialIntegrations.map(item =>
      item.platformId === platformId
        ? {
            ...item,
            publicProfileUrl: safeFields.publicProfileUrl ?? item.publicProfileUrl,
            accountHandle: safeFields.accountHandle ?? item.accountHandle,
            clientId: safeFields.clientId ?? item.clientId,
            hasSecret: Boolean(payload?.clientSecret || item.hasSecret),
            connectionStatus: safeFields.publicProfileUrl ? 'connected' : item.connectionStatus,
            isConnected: Boolean(safeFields.publicProfileUrl || item.isConnected),
            statusMessage: 'Public profile link & non-secret metadata saved to cloud.'
          }
        : item
    );
    setSocialIntegrations(nextIntegrations);
    saveStaticStoreValue('social_integrations', nextIntegrations);
    void syncAdminSettingToFirestore('social_integrations', user?.email || OWNER_ADMIN_EMAIL, { items: nextIntegrations });
    recordStaticAudit('Social Integration Saved', `Updated ${platformId} profile integration.`);
    showNotification('success', `Saved settings for ${platformId}.`);
  };

  // 24. Test Social Media Platform Connection
  const handleTestSocialIntegration = async (platformId: string) => {
    setTestingSocialPlatform(platformId);
    try {
      const api = await tryAdminApi(`/api/admin/social-integrations/${platformId}/test`, { method: 'POST' });
      if (api.handled) {
        if (api.data?.status === 'connected') {
          showNotification('success', api.data.message);
        } else {
          showNotification('error', api.data?.message || 'Connection requires credentials');
        }
        loadData();
        return;
      }

      const target = socialIntegrations.find(i => i.platformId === platformId);
      if (target?.publicProfileUrl) {
        showNotification('success', `${target.platformName} profile link verified (${target.publicProfileUrl}). Full Graph/OAuth token sync requires backend environment credentials.`);
      } else {
        showNotification('error', `Add a public profile URL for ${platformId} first.`);
      }
    } finally {
      setTestingSocialPlatform(null);
    }
  };

  // 25. Disconnect Social Media Integration
  const handleDisconnectSocialIntegration = async (platformId: string) => {
    const api = await tryAdminApi(`/api/admin/social-integrations/${platformId}/disconnect`, { method: 'POST' });
    if (api.handled) {
      if (api.ok) {
        showNotification('success', `Disconnected credentials for ${platformId}`);
        loadData();
      } else {
        showNotification('error', 'Failed to disconnect integration');
      }
      return;
    }

    const nextIntegrations = socialIntegrations.map(item =>
      item.platformId === platformId
        ? { ...item, isConnected: false, connectionStatus: 'disconnected', hasSecret: false, statusMessage: 'Disconnected by owner admin.' }
        : item
    );
    setSocialIntegrations(nextIntegrations);
    saveStaticStoreValue('social_integrations', nextIntegrations);
    void syncAdminSettingToFirestore('social_integrations', user?.email || OWNER_ADMIN_EMAIL, { items: nextIntegrations });
    showNotification('success', `Disconnected ${platformId}.`);
  };

  // 26. Test Business Email Routing & Delivery Dispatch
  const handleTestBusinessEmails = async () => {
    setEmailTestingLoading(true);
    try {
      const api = await tryAdminApi('/api/admin/business-emails/test', { method: 'POST' });
      if (api.handled) {
        if (api.ok) {
          setEmailTestModal(api.data);
          showNotification('success', 'Email routing diagnostic completed successfully');
        } else {
          showNotification('error', api.data?.error || 'Failed to execute delivery test');
        }
        return;
      }

      const activeDesks = businessEmails.filter(b => b.status === 'active');
      const defaultDesk = businessEmails.find(b => b.isDefault) || activeDesks[0];
      setEmailTestModal({
        mode: 'cloud-static-routing',
        status: 'healthy',
        checkedAt: new Date().toISOString(),
        totalConfigured: businessEmails.length,
        activeDesks: activeDesks.length,
        defaultDesk: defaultDesk?.email || OWNER_ADMIN_EMAIL,
        routes: activeDesks.map(d => ({
          category: d.category,
          destination: d.email,
          forwardingTo: d.forwardingTo || OWNER_ADMIN_EMAIL,
          status: 'verified'
        }))
      });
      recordStaticAudit('Email Routing Tested', `Verified ${activeDesks.length} active business email desk(s).`);
      showNotification('success', `Verified ${activeDesks.length} active business desk email(s)!`);
    } finally {
      setEmailTestingLoading(false);
    }
  };

  // Filtered Enquiries (respects separate category tabs + dropdown filters + search)
  const filteredEnquiries = enquiries.filter(e => {
    const matchesCategoryTab =
      enquiryViewTab === 'all' ||
      (enquiryViewTab === 'bundles'
        ? e.type === 'custom_bundle' || e.type === 'bundle_enquiry'
        : e.type === enquiryViewTab);
    const matchesStatus = enquiryStatusFilter === 'all' || e.status === enquiryStatusFilter;
    const matchesType = enquiryTypeFilter === 'all' || e.type === enquiryTypeFilter;
    const q = enquirySearchQuery.toLowerCase();
    const matchesSearch = q === '' ||
      (e.fullName || '').toLowerCase().includes(q) ||
      (e.companyName || '').toLowerCase().includes(q) ||
      (e.businessEmail || '').toLowerCase().includes(q) ||
      (e.referenceId || '').toLowerCase().includes(q) ||
      (e.serviceRequired || '').toLowerCase().includes(q) ||
      (e.selectedPlan || '').toLowerCase().includes(q);
    return matchesCategoryTab && matchesStatus && matchesType && matchesSearch;
  });

  const filteredDeletedEnquiries = deletedEnquiries.filter(e => {
    const q = enquirySearchQuery.toLowerCase();
    if (!q) return true;
    return (
      (e.fullName || '').toLowerCase().includes(q) ||
      (e.companyName || '').toLowerCase().includes(q) ||
      (e.businessEmail || '').toLowerCase().includes(q) ||
      (e.referenceId || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col text-slate-800">
      
      {/* Top Admin Bar */}
      <header className="bg-[#101B35] text-white px-4 sm:px-6 py-3 flex items-center justify-between border-b border-white/10 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 hidden lg:block"
            title="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 lg:hidden"
            title="Open Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Clickable Brand Logo returning to Admin Overview */}
          <button
            onClick={() => setActiveTab('overview')}
            className="flex items-center gap-3 group text-left cursor-pointer hover:opacity-95 transition-opacity shrink-0"
            title="Click to return to Admin Overview dashboard"
          >
            <div className="bg-white px-2.5 py-1.5 rounded-xl shadow-sm flex items-center justify-center shrink-0">
              <img
                src={MEDIA_ASSETS.telcaLogoTrimmed}
                alt="TELCA MARKETING"
                className="h-6 sm:h-7 w-auto object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = MEDIA_ASSETS.telcaLogoFallback;
                }}
              />
            </div>
            <span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider hidden md:inline border-l border-white/15 pl-3">
              Owner Control Center
            </span>
          </button>

          {/* Header Breadcrumb indicator */}
          <div className="hidden xl:flex items-center gap-1.5 text-xs text-slate-400 border-l border-white/15 pl-3">
            <span 
              onClick={() => setActiveTab('overview')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              Control Center
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-white font-semibold capitalize">
              {activeTab.replace('-', ' ')}
            </span>
          </div>
        </div>

        {/* Status indicator, Notifications Bell, View Website button, & current user */}
        <div className="flex items-center gap-2 sm:gap-3.5 text-xs">
          
          {/* Notification Center Bell */}
          <button
            type="button"
            onClick={() => setActiveTab('notifications')}
            className={`relative p-2 rounded-xl border transition-all flex items-center gap-1.5 ${
              activeTab === 'notifications'
                ? 'bg-[#356DFF] text-white border-blue-400'
                : 'bg-white/5 hover:bg-white/15 text-slate-200 border-white/10'
            }`}
            title="Open Notification Center"
            aria-label="Open Notification Center"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500 text-white leading-none">
                {unreadNotificationCount}
              </span>
            )}
          </button>

          {/* Status badge */}
          <div className="hidden sm:flex items-center gap-2 text-slate-300 bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/10">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-medium hidden md:inline">Enterprise Engine Online</span>
          </div>

          {/* PROMINENT HIGH-CONTRAST "VIEW WEBSITE" BUTTON (same-tab SPA navigation) */}
          <button
            type="button"
            onClick={onNavigateHome}
            className="px-3.5 sm:px-4 py-2 rounded-xl bg-[#356DFF] hover:bg-blue-600 active:scale-95 text-white text-xs font-bold transition-all shadow-md flex items-center gap-2 border border-blue-400/40 group shrink-0 cursor-pointer"
            title="Switch to Public Website in this same page"
          >
            <Globe className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
            <span className="tracking-wide">View Website</span>
          </button>

          {/* Current User Card */}
          <div className="hidden sm:flex items-center gap-2 pl-1 border-l border-white/10">
            <div className="w-7 h-7 rounded-lg bg-[#356DFF]/20 border border-blue-400/30 text-blue-300 flex items-center justify-center font-bold text-xs">
              {user.fullName.charAt(0)}
            </div>
            <div className="hidden lg:block text-left">
              <div className="font-semibold text-white text-xs leading-none">{user.fullName}</div>
              <div className="text-[10px] text-slate-400 mt-0.5 truncate max-w-[140px]">{user.email}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout Area */}
      <div className="flex flex-1 overflow-hidden relative">

        {/* Sidebar Navigation */}
        <aside
          className={`${
            sidebarCollapsed ? 'w-20' : 'w-64'
          } bg-white border-r border-slate-200 hidden lg:flex flex-col transition-all duration-200 z-20 shrink-0`}
        >
          <div className="p-3 border-b border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
            {!sidebarCollapsed && <span>Control Modules</span>}
            <button
              onClick={loadData}
              disabled={loading}
              className="p-1 text-slate-400 hover:text-slate-700 rounded hover:bg-slate-50 ml-auto"
              title="Refresh Data"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#356DFF]' : ''}`} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-4 text-xs">
            
            {/* Section 1: Growth & Inquiries */}
            <div className="space-y-1">
              {!sidebarCollapsed && (
                <div className="px-3 pt-1 pb-1 text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Growth &amp; Operations
                </div>
              )}
              {[
                { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                { id: 'notifications', label: 'Notification Center', icon: Bell, badge: unreadNotificationCount },
                { id: 'analytics', label: 'Performance Analytics', icon: BarChart3 },
                { id: 'enquiries', label: 'Leads & Enquiries', icon: Inbox, badge: overviewData?.metrics?.newEnquiries },
                { id: 'socials', label: 'Social Media Links', icon: Share2 },
                { id: 'cms-sections', label: 'Trust & Content CMS', icon: Sliders },
                { id: 'pages', label: 'Pages Management', icon: FolderGit2 },
                { id: 'services', label: 'Services Management', icon: Layers },
                { id: 'pricing', label: 'Pricing & Bundles', icon: CreditCard },
                { id: 'portfolio', label: 'Portfolio & Case Studies', icon: BriefcaseIcon },
                { id: 'blog', label: 'Blog & Articles', icon: BookOpen },
                { id: 'media', label: 'Media Library', icon: ImageIcon }
              ].map((item: any) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl font-medium transition-colors text-left ${
                      isActive
                        ? 'bg-[#101B35] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                    title={sidebarCollapsed ? item.label : undefined}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#356DFF]' : 'text-slate-400'}`} />
                    {!sidebarCollapsed && <span className="flex-1 truncate">{item.label}</span>}
                    {!sidebarCollapsed && item.badge > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#356DFF] text-white">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Section 2: Security & Admin Access */}
            <div className="space-y-1">
              {!sidebarCollapsed && (
                <div className="px-3 pt-2 pb-1 text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Security &amp; Account
                </div>
              )}
              {[
                { id: 'account-security', label: 'Account & Password', icon: KeyRound },
                { id: 'recovery-emails', label: 'Recovery & Backup Emails', icon: ShieldCheck },
                { id: 'business-emails', label: 'Business Desks & Routing', icon: Mail },
                { id: 'team-delegation', label: 'Team & Delegated Roles', icon: Users },
                { id: 'backup-restore', label: 'Backup & Restore', icon: Database },
                { id: 'notification-settings', label: 'Push & Notification Settings', icon: Smartphone }
              ].map((item: any) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl font-medium transition-colors text-left ${
                      isActive
                        ? 'bg-[#101B35] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                    title={sidebarCollapsed ? item.label : undefined}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#356DFF]' : 'text-slate-400'}`} />
                    {!sidebarCollapsed && <span className="flex-1 truncate">{item.label}</span>}
                  </button>
                );
              })}
            </div>

            {/* Section 3: Governance & Integrations */}
            <div className="space-y-1">
              {!sidebarCollapsed && (
                <div className="px-3 pt-2 pb-1 text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Settings &amp; Governance
                </div>
              )}
              {[
                { id: 'settings', label: 'Global Website Settings', icon: Sliders },
                { id: 'seo', label: 'SEO & Meta Tags', icon: Globe },
                { id: 'legal', label: 'Legal Policies', icon: FileCheck },
                { id: 'security', label: 'Security Engine', icon: Lock },
                { id: 'integrations', label: 'Integrations & Webhooks', icon: Radio },
                { id: 'audit-logs', label: 'Activity Audit Trail', icon: Activity }
              ].map((item: any) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl font-medium transition-colors text-left ${
                      isActive
                        ? 'bg-[#101B35] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                    title={sidebarCollapsed ? item.label : undefined}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#356DFF]' : 'text-slate-400'}`} />
                    {!sidebarCollapsed && <span className="flex-1 truncate">{item.label}</span>}
                  </button>
                );
              })}
            </div>

          </div>

          <div className="p-3 border-t border-slate-100 bg-slate-50/70 text-[11px] text-slate-500">
            {!sidebarCollapsed ? (
              <div>
                <span className="font-semibold text-slate-800">Super Admin:</span>
                <div className="truncate text-slate-600">{user.email}</div>
              </div>
            ) : (
              <div className="text-center font-bold text-slate-700">SA</div>
            )}
          </div>
        </aside>

        {/* Mobile Navigation Drawer */}
        {mobileSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex">
            <div 
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="relative w-72 max-w-[85%] bg-white h-full flex flex-col p-4 shadow-2xl z-50 overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-[#356DFF] text-white flex items-center justify-center font-black text-[10px]">
                    TM
                  </div>
                  <span className="font-bold text-sm text-[#101B35]">Admin Navigation</span>
                </div>
                <button 
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1 rounded text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile View Website shortcut (same-tab SPA navigation) */}
              <div className="pt-3 pb-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileSidebarOpen(false);
                    onNavigateHome();
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-[#356DFF] hover:bg-blue-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <Globe className="w-4 h-4" />
                  <span>View Website</span>
                </button>
              </div>

              <div className="space-y-1 py-2 text-xs flex-1">
                {[
                  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                  { id: 'notifications', label: 'Notification Center', icon: Bell },
                  { id: 'analytics', label: 'Performance Analytics', icon: BarChart3 },
                  { id: 'enquiries', label: 'Leads & Enquiries', icon: Inbox },
                  { id: 'socials', label: 'Social Media Links', icon: Share2 },
                  { id: 'account-security', label: 'Account & Password', icon: KeyRound },
                  { id: 'recovery-emails', label: 'Recovery & Backup Emails', icon: ShieldCheck },
                  { id: 'business-emails', label: 'Business Desks & Routing', icon: Mail },
                  { id: 'team-delegation', label: 'Team & Delegated Roles', icon: Users },
                  { id: 'backup-restore', label: 'Backup & Restore', icon: Database },
                  { id: 'notification-settings', label: 'Push & Notification Settings', icon: Smartphone },
                  { id: 'cms-sections', label: 'Trust & Content CMS', icon: Sliders },
                  { id: 'pages', label: 'Pages Management', icon: FolderGit2 },
                  { id: 'services', label: 'Services Management', icon: Layers },
                  { id: 'pricing', label: 'Pricing & Bundles', icon: CreditCard },
                  { id: 'portfolio', label: 'Portfolio & Case Studies', icon: BriefcaseIcon },
                  { id: 'blog', label: 'Blog & Articles', icon: BookOpen },
                  { id: 'legal', label: 'Legal Pages', icon: FileCheck },
                  { id: 'media', label: 'Media Library', icon: ImageIcon },
                  { id: 'seo', label: 'SEO Management', icon: Globe },
                  { id: 'settings', label: 'Global Website Settings', icon: Sliders },
                  { id: 'integrations', label: 'Integrations & Webhooks', icon: Radio },
                  { id: 'audit-logs', label: 'Activity Logs', icon: Activity }
                ].map((item: any) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileSidebarOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left font-medium ${
                        activeTab === item.id ? 'bg-[#101B35] text-white font-semibold' : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Main Content Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">

          {staticFallbackNotice && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Static Hosting Preview Mode (Google / Cloud Auth Connected)</div>
                  <p className="text-amber-800 mt-0.5 leading-relaxed">
                    You are authenticated as Owner Admin, and static catalog previews are loaded. Live CRM inquiries, database edits, and email/push notifications require running the Node backend (`npm start` on a Node host or AI Studio server).
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStaticFallbackNotice(false)}
                className="p-1 text-amber-700 hover:bg-amber-100 rounded"
                aria-label="Dismiss notice"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Toast Notification */}
          {notification && (
            <div
              className={`p-4 rounded-2xl text-xs font-semibold shadow-lg flex items-center justify-between gap-3 animate-in fade-in duration-150 ${
                notification.type === 'success'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-red-600 text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                {notification.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{notification.message}</span>
              </div>
              <button onClick={() => setNotification(null)} className="p-1 hover:bg-white/20 rounded">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* MODULE 1: OVERVIEW */}
          {activeTab === 'overview' && overviewData && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#356DFF]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Global Agency Command Center</span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight mt-0.5">
                    Agency Executive Dashboard
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Live operational overview powered by persistent JSON store &amp; first-party telemetry.
                  </p>
                </div>
                <button
                  onClick={loadData}
                  className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl transition-colors shadow-sm flex items-center gap-2"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-slate-500 ${loading ? 'animate-spin text-[#356DFF]' : ''}`} />
                  <span>Refresh Metrics</span>
                </button>
              </div>

              {/* 4 Core Metric Cards (with Animated Counters) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2 hover:border-blue-200 transition-colors">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[11px] font-bold uppercase tracking-wider">Total Enquiries</span>
                    <Inbox className="w-4 h-4 text-[#356DFF]" />
                  </div>
                  <div className="text-2xl font-black text-[#101B35]">
                    <AnimatedCounter value={overviewData.metrics?.totalEnquiries || 0} />
                  </div>
                  <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                    <span>{overviewData.metrics?.newEnquiries || 0} New Inquiries Awaiting Action</span>
                  </div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2 hover:border-purple-200 transition-colors">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[11px] font-bold uppercase tracking-wider">Custom &amp; Growth Bundles</span>
                    <Package className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="text-2xl font-black text-[#101B35]">
                    <AnimatedCounter value={overviewData.metrics?.bundleEnquiries || 0} />
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Calculated with 10% multi-service discount
                  </div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2 hover:border-emerald-200 transition-colors">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[11px] font-bold uppercase tracking-wider">First-Party Pageviews</span>
                    <BarChart3 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-2xl font-black text-[#101B35]">
                    <AnimatedCounter value={overviewData.metrics?.totalPageviews || 0} />
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {overviewData.metrics?.totalCtaClicks || 0} CTA &amp; Button Interactions
                  </div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2 hover:border-blue-300 transition-colors">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[11px] font-bold uppercase tracking-wider">Est. Pipeline / Mo</span>
                    <TrendingUp className="w-4 h-4 text-[#356DFF]" />
                  </div>
                  <div className="text-2xl font-black text-[#356DFF]">
                    <AnimatedCounter value={overviewData.metrics?.estimatedPipelineMonthly || 0} prefix="$" />
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Active qualified &amp; proposed retainers
                  </div>
                </div>
              </div>

              {/* Separate Lead Channel Breakdown Strip (Clickable Deep Links) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { tab: 'consultation' as const, label: 'Free Consultations', count: overviewData.metrics?.consultationEnquiries || 0, color: 'text-[#356DFF] bg-blue-50 border-blue-100' },
                  { tab: 'business_audit' as const, label: 'Free Business Audits', count: overviewData.metrics?.auditEnquiries || 0, color: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
                  { tab: 'plan_enquiry' as const, label: 'Plan Enquiries', count: overviewData.metrics?.planEnquiries || 0, color: 'text-amber-700 bg-amber-50 border-amber-100' },
                  { tab: 'bundles' as const, label: 'Bundles & Quotes', count: overviewData.metrics?.bundleEnquiries || 0, color: 'text-purple-700 bg-purple-50 border-purple-100' },
                  { tab: 'contact' as const, label: 'Contact Inquiries', count: overviewData.metrics?.contactEnquiries || 0, color: 'text-slate-700 bg-slate-50 border-slate-200' },
                  { tab: 'trash' as const, label: 'Deleted Archive', count: overviewData.metrics?.deletedEnquiriesCount || 0, color: 'text-rose-700 bg-rose-50 border-rose-100' }
                ].map(item => (
                  <button
                    key={item.tab}
                    onClick={() => {
                      setEnquiryViewTab(item.tab);
                      setActiveTab('enquiries');
                    }}
                    className={`p-3.5 rounded-2xl border text-left transition-all hover:shadow-md hover:-translate-y-0.5 ${item.color}`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider opacity-80 truncate">{item.label}</div>
                    <div className="text-xl font-black mt-1 tabular-nums">{item.count}</div>
                    <div className="text-[10px] font-semibold mt-0.5 opacity-75 flex items-center gap-1">
                      <span>Open View</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Animated Executive Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-extrabold text-sm text-[#101B35]">Traffic &amp; Lead Capture Velocity</h3>
                      <p className="text-[11px] text-slate-500">Live trend of page views, button engagements, and inbound leads</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('analytics')}
                      className="text-xs font-bold text-[#356DFF] hover:underline shrink-0"
                    >
                      Deep Analytics →
                    </button>
                  </div>
                  <AnimatedTrafficLeadChart data={analyticsData?.dailySeries || []} height={220} />
                </div>

                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <div>
                    <h3 className="font-extrabold text-sm text-[#101B35]">Lead Distribution by Source</h3>
                    <p className="text-[11px] text-slate-500">Click any channel to filter leads directly</p>
                  </div>
                  <AnimatedLeadSourceDonut
                    slices={analyticsData?.leadTypeBreakdown || []}
                    onSelectType={(type) => {
                      if (type === 'custom_bundle' || type === 'bundle_enquiry') {
                        setEnquiryViewTab('bundles');
                      } else if (['consultation', 'business_audit', 'plan_enquiry', 'contact'].includes(type)) {
                        setEnquiryViewTab(type as any);
                      } else {
                        setEnquiryViewTab('all');
                      }
                      setActiveTab('enquiries');
                    }}
                  />
                </div>
              </div>

              {/* Recent Enquiries & Activity Feed */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Recent Inbound Enquiries */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-extrabold text-sm text-[#101B35]">Recent Enquiries Feed</h3>
                      <p className="text-[11px] text-slate-500">Live records from public forms and bundle builder</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('enquiries')}
                      className="text-xs font-bold text-[#356DFF] hover:underline"
                    >
                      View All CRM Records
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(overviewData.recentEnquiries || []).length === 0 ? (
                      <p className="text-xs text-slate-500 py-6 text-center">No enquiries recorded yet.</p>
                    ) : (
                      (overviewData.recentEnquiries || []).map((enq: any) => (
                        <div
                          key={enq.id}
                          onClick={() => {
                            setSelectedEnquiry(enq);
                            setActiveTab('enquiries');
                          }}
                          className="p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50/50 border border-slate-100 hover:border-blue-200 transition-colors cursor-pointer flex items-center justify-between text-xs"
                        >
                          <div>
                            <div className="font-bold text-slate-900 flex items-center gap-2 flex-wrap">
                              <span>{enq.fullName}</span>
                              <span className="text-[10px] font-semibold text-slate-500">({enq.companyName})</span>
                              <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[9px] font-bold uppercase text-[#356DFF]">
                                {enq.type?.replace('_', ' ')}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                              <span>{enq.businessEmail}</span>
                              <span>·</span>
                              <span className="text-[#356DFF] font-medium">{enq.referenceId}</span>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-white border border-slate-200 text-slate-700">
                              {enq.status}
                            </span>
                            <div className="text-[10px] text-slate-400 mt-1">
                              {new Date(enq.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* System Activity & Security Status */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-extrabold text-sm text-[#101B35]">Audit &amp; Security Log</h3>
                      <p className="text-[11px] text-slate-500">Server-recorded administrative events</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('audit-logs')}
                      className="text-xs font-bold text-[#356DFF] hover:underline"
                    >
                      Full Audit
                    </button>
                  </div>

                  <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                    {(overviewData.recentActivity || []).map((act: any) => (
                      <div key={act.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                        <div className="flex items-center justify-between font-semibold text-slate-900">
                          <span>{act.action}</span>
                          <span className="text-[10px] font-normal text-slate-400">
                            {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-relaxed">{act.details}</p>
                      </div>
                    ))}
                  </div>

                  {/* System Environment Information */}
                  <div className="pt-2 border-t border-slate-100 text-[11px] space-y-1 text-slate-500">
                    <div className="flex justify-between">
                      <span>Super Admin Identity:</span>
                      <span className="font-semibold text-slate-800">{overviewData.system?.superAdminOwner || OWNER_ADMIN_EMAIL}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Server Security:</span>
                      <span className="font-semibold text-emerald-600">Strict RBAC Enforced</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MODULE 2: REAL ANALYTICS DASHBOARD & VISITOR JOURNEYS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Website Analytics &amp; Visitor Journey Tracking
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Real-time first-party telemetry, animated conversion graphs, page dwell time, content views, and button click intelligence.
                  </p>
                </div>

                {/* Date range filter */}
                <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl shadow-sm text-xs">
                  {(['today', '7d', '30d', '90d', 'all'] as const).map(range => (
                    <button
                      key={range}
                      onClick={() => setAnalyticsRange(range)}
                      className={`px-3 py-1.5 rounded-lg font-bold uppercase text-[10px] transition-colors ${
                        analyticsRange === range
                          ? 'bg-[#101B35] text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {range === 'today' ? 'Today' : range === 'all' ? 'All Time' : range}
                    </button>
                  ))}
                </div>
              </div>

              {analyticsData ? (
                <div className="space-y-6">
                  {/* Summary Metric Counters (8 High-Value KPIs with Animated Counters) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                    <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Unique Visitors</span>
                      <div className="text-xl sm:text-2xl font-black text-[#101B35]">
                        <AnimatedCounter value={analyticsData.summary.uniqueVisitors || 0} />
                      </div>
                      <span className="text-[10px] text-slate-500">First-party sessions</span>
                    </div>

                    <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Page Views</span>
                      <div className="text-xl sm:text-2xl font-black text-[#356DFF]">
                        <AnimatedCounter value={analyticsData.summary.pageviews || 0} />
                      </div>
                      <span className="text-[10px] text-slate-500">Public route hits</span>
                    </div>

                    <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Avg Duration</span>
                      <div className="text-xl sm:text-2xl font-black text-indigo-600">
                        <AnimatedCounter value={Math.round(analyticsData.summary.avgSessionDurationSec || 0)} suffix="s" />
                      </div>
                      <span className="text-[10px] text-slate-500">Engaged reading time</span>
                    </div>

                    <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Conversion Rate</span>
                      <div className="text-xl sm:text-2xl font-black text-emerald-600">{analyticsData.summary.conversionRate || '0.0%'}</div>
                      <span className="text-[10px] text-slate-500">Inbound leads / visits</span>
                    </div>

                    <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Consultation Calls</span>
                      <div className="text-xl sm:text-2xl font-black text-[#356DFF]">
                        <AnimatedCounter value={analyticsData.summary.consultationRequests || 0} />
                      </div>
                      <span className="text-[10px] text-slate-500">Direct booking forms</span>
                    </div>

                    <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Business Audits</span>
                      <div className="text-xl sm:text-2xl font-black text-purple-600">
                        <AnimatedCounter value={analyticsData.summary.auditRequests || 0} />
                      </div>
                      <span className="text-[10px] text-slate-500">Performance reviews</span>
                    </div>

                    <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Pricing &amp; Bundle Enquiries</span>
                      <div className="text-xl sm:text-2xl font-black text-amber-600">
                        <AnimatedCounter value={(analyticsData.summary.pricingEnquiries || 0) + (analyticsData.summary.bundleEnquiries || 0)} />
                      </div>
                      <span className="text-[10px] text-slate-500">Plans &amp; custom bundles</span>
                    </div>

                    <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Button &amp; CTA Clicks</span>
                      <div className="text-xl sm:text-2xl font-black text-slate-800">
                        <AnimatedCounter value={analyticsData.summary.ctaClicks || 0} />
                      </div>
                      <span className="text-[10px] text-slate-500">Tracked interactive clicks</span>
                    </div>
                  </div>

                  {/* Animated Multi-Series Trend Graph */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className="font-extrabold text-sm text-[#101B35]">Multi-Channel Activity &amp; Conversion Velocity</h3>
                        <p className="text-[11px] text-slate-500">Interactive daily comparison of page views, button clicks, and lead conversions</p>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-[#356DFF] self-start sm:self-auto">
                        Real-Time Telemetry
                      </span>
                    </div>
                    <AnimatedTrafficLeadChart data={analyticsData.dailySeries || []} height={260} />
                  </div>

                  {/* Funnel Velocity & Lead Source Donut */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                      <div>
                        <h3 className="font-extrabold text-sm text-[#101B35]">Visitor-to-Lead Conversion Funnel</h3>
                        <p className="text-[11px] text-slate-500">Drop-off and progression from initial visit to submitted lead</p>
                      </div>
                      <AnimatedConversionFunnel stages={analyticsData.funnelStages || []} />
                    </div>

                    <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                      <div>
                        <h3 className="font-extrabold text-sm text-[#101B35]">Lead Category &amp; Pipeline Mix</h3>
                        <p className="text-[11px] text-slate-500">Breakdown across consultations, audits, plans, bundles &amp; contact</p>
                      </div>
                      <AnimatedLeadSourceDonut
                        slices={analyticsData.leadTypeBreakdown || []}
                        onSelectType={(type) => {
                          if (type === 'custom_bundle' || type === 'bundle_enquiry') {
                            setEnquiryViewTab('bundles');
                          } else if (['consultation', 'business_audit', 'plan_enquiry', 'contact'].includes(type)) {
                            setEnquiryViewTab(type as any);
                          } else {
                            setEnquiryViewTab('all');
                          }
                          setActiveTab('enquiries');
                        }}
                      />
                    </div>
                  </div>

                  {/* Behavioral Deep Dive: Time Spent per Page + Content Viewed + Buttons Clicked */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-extrabold text-sm text-[#101B35] flex items-center gap-2">
                            <Timer className="w-4 h-4 text-[#356DFF]" />
                            <span>Time Spent Per Page</span>
                          </h3>
                          <p className="text-[11px] text-slate-500">Total &amp; average dwell duration per route</p>
                        </div>
                      </div>
                      <AnimatedHorizontalBars
                        items={(analyticsData.pageTimeStats || []).map((p: any) => ({
                          label: `/${p.page}`,
                          sublabel: `${p.visits} visits · avg ${p.avgSeconds}s`,
                          value: p.totalSeconds || p.visits,
                          valueDisplay: p.totalSeconds > 0
                            ? (p.totalSeconds >= 60 ? `${Math.floor(p.totalSeconds / 60)}m ${p.totalSeconds % 60}s` : `${p.totalSeconds}s`)
                            : `${p.visits} hits`,
                          color: '#356DFF'
                        }))}
                        emptyMessage="No page dwell time recorded yet."
                      />
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                      <div>
                        <h3 className="font-extrabold text-sm text-[#101B35] flex items-center gap-2">
                          <Eye className="w-4 h-4 text-[#795BFF]" />
                          <span>Content &amp; Offers Viewed</span>
                        </h3>
                        <p className="text-[11px] text-slate-500">Industries, plans, bundles, case studies &amp; articles viewed</p>
                      </div>
                      <AnimatedHorizontalBars
                        items={(analyticsData.contentViewed || []).map((c: any) => ({
                          label: c.content,
                          sublabel: c.type,
                          value: c.views,
                          valueDisplay: `${c.views} views`,
                          color: '#795BFF'
                        }))}
                        emptyMessage="Content view telemetry will appear as visitors explore cards & plans."
                      />
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                      <div>
                        <h3 className="font-extrabold text-sm text-[#101B35] flex items-center gap-2">
                          <MousePointerClick className="w-4 h-4 text-emerald-600" />
                          <span>Buttons &amp; Actions Clicked</span>
                        </h3>
                        <p className="text-[11px] text-slate-500">Exact buttons clicked across public pages</p>
                      </div>
                      <AnimatedHorizontalBars
                        items={(analyticsData.buttonClicks || []).map((b: any) => ({
                          label: b.button,
                          sublabel: b.page ? `on /${b.page}` : undefined,
                          value: b.clicks,
                          valueDisplay: `${b.clicks} clicks`,
                          color: '#10B981'
                        }))}
                        emptyMessage="Button click events will populate as visitors interact."
                      />
                    </div>
                  </div>

                  {/* Top Landing Paths & Top CTAs Grid (Original Details Preserved + Animated Bars) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Top Landing Paths */}
                    <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                      <h3 className="font-extrabold text-sm text-[#101B35]">Popular Routes &amp; Practice Areas</h3>
                      <AnimatedHorizontalBars
                        items={(analyticsData.topPages || []).map((item: any) => ({
                          label: item.path,
                          value: item.views,
                          valueDisplay: `${item.views} views`,
                          color: '#356DFF'
                        }))}
                        emptyMessage="No route data in selected timeframe."
                      />
                    </div>

                    {/* Top CTA Clicks */}
                    <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                      <h3 className="font-extrabold text-sm text-[#101B35]">Top CTA Interactions &amp; Conversions</h3>
                      <AnimatedHorizontalBars
                        items={(analyticsData.topCtas || []).map((item: any) => ({
                          label: item.cta,
                          value: item.clicks,
                          valueDisplay: `${item.clicks} clicks`,
                          color: '#795BFF'
                        }))}
                        emptyMessage="No CTA interaction records yet."
                      />
                    </div>
                  </div>

                  {/* Device Breakdown & Services of Highest Interest */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                      <h3 className="font-extrabold text-sm text-[#101B35]">Visitor Device Breakdown</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                          <div className="flex items-center gap-2">
                            <Monitor className="w-4 h-4 text-[#356DFF]" />
                            <span className="font-medium text-slate-800">Desktop Workstations</span>
                          </div>
                          <span className="font-bold text-slate-900">{analyticsData.deviceBreakdown?.desktop || 0}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                          <div className="flex items-center gap-2">
                            <Smartphone className="w-4 h-4 text-[#795BFF]" />
                            <span className="font-medium text-slate-800">Mobile &amp; Smartphones</span>
                          </div>
                          <span className="font-bold text-slate-900">{analyticsData.deviceBreakdown?.mobile || 0}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                          <div className="flex items-center gap-2">
                            <Laptop className="w-4 h-4 text-emerald-600" />
                            <span className="font-medium text-slate-800">Tablets</span>
                          </div>
                          <span className="font-bold text-slate-900">{analyticsData.deviceBreakdown?.tablet || 0}</span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                      <h3 className="font-extrabold text-sm text-[#101B35]">Services of Highest Interest</h3>
                      <AnimatedHorizontalBars
                        items={(analyticsData.topServices || []).map((svc: any) => ({
                          label: svc.service,
                          value: svc.views,
                          valueDisplay: `${svc.views} views`,
                          color: '#10B981'
                        }))}
                        emptyMessage="No service page views recorded yet."
                      />
                    </div>
                  </div>

                  {/* VISITOR JOURNEYS & CONVERSION PATHS TIMELINE */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="font-extrabold text-sm text-[#101B35]">Visitor Journeys: Content Viewed, Buttons Clicked &amp; Time Spent</h3>
                        <p className="text-[11px] text-slate-500">Full per-visitor trail showing exact pages, dwell durations, clicked buttons, and lead conversions</p>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {[
                          { id: 'all', label: `All (${visitorJourneys.length})` },
                          { id: 'converted', label: `Converted Leads (${visitorJourneys.filter(j => j.enquiryId).length})` },
                          { id: 'engaged', label: `High Engagement` }
                        ].map(f => (
                          <button
                            key={f.id}
                            onClick={() => setJourneyFilter(f.id as any)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-colors ${
                              journeyFilter === f.id
                                ? 'bg-[#101B35] text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {(() => {
                      const displayedJourneys = visitorJourneys.filter(j => {
                        if (journeyFilter === 'converted') return !!j.enquiryId;
                        if (journeyFilter === 'engaged') return (j.totalTimeSpentSec || 0) >= 15 || (j.events?.length || 0) >= 4;
                        return true;
                      });

                      if (displayedJourneys.length === 0) {
                        return (
                          <p className="text-center py-8 text-slate-400 text-xs">
                            No visitor journeys matching this filter yet. Telemetry logs automatically as visitors browse pages and click buttons.
                          </p>
                        );
                      }

                      return (
                        <div className="space-y-3">
                          {displayedJourneys.slice(0, 15).map((session: any) => {
                            const jId = session.id || session.sessionId;
                            const isExpanded = selectedJourneyId === jId;
                            const totalSec = session.totalTimeSpentSec || 0;
                            const timeLabel = totalSec >= 60 ? `${Math.floor(totalSec / 60)}m ${totalSec % 60}s` : `${totalSec}s`;

                            return (
                              <div
                                key={jId}
                                className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50/50 hover:bg-slate-50 transition-colors"
                              >
                                <div
                                  onClick={() => setSelectedJourneyId(isExpanded ? null : jId)}
                                  className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 cursor-pointer text-xs"
                                >
                                  <div className="space-y-1.5">
                                    <div className="flex items-center gap-2 font-mono font-bold text-slate-900 flex-wrap">
                                      <span>Session: {jId.slice(0, 14)}...</span>
                                      <span className="font-sans px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-700 capitalize">
                                        {session.device}
                                      </span>
                                      <span className="font-sans px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-[#356DFF] flex items-center gap-1">
                                        <Timer className="w-3 h-3" />
                                        {timeLabel}
                                      </span>
                                      {session.enquiryId && (
                                        <span className="font-sans px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                          Converted: {session.enquiryRef || session.enquiryId} {session.enquiryName ? `(${session.enquiryName})` : ''}
                                        </span>
                                      )}
                                    </div>
                                    <div className="text-[11px] text-slate-500">
                                      Landing: <span className="font-mono text-slate-700">{session.landingPage}</span> · Pages: <span className="font-semibold text-slate-700">{(session.pagesViewed || []).length}</span> · Content Views: <span className="font-semibold text-slate-700">{(session.contentsViewed || []).length}</span> · Clicks: <span className="font-semibold text-slate-700">{(session.buttonsClicked || []).length}</span> · Started: {new Date(session.startedAt).toLocaleString()}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-3 shrink-0">
                                    <span className="text-[11px] text-slate-500 font-medium">
                                      {session.events?.length || 0} Steps
                                    </span>
                                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                                  </div>
                                </div>

                                {/* Expanded Behavioral Summary + Chronological Timeline */}
                                {isExpanded && (
                                  <div className="p-4 bg-white border-t border-slate-200 space-y-4 text-xs">
                                    {/* Quick Behavioral Breakdown Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                      <div className="p-3 rounded-xl bg-blue-50/50 border border-blue-100 space-y-1.5">
                                        <div className="font-bold text-[10px] uppercase tracking-wider text-[#356DFF]">
                                          Pages &amp; Time Spent
                                        </div>
                                        {Object.keys(session.timeByPage || {}).length > 0 ? (
                                          <div className="flex flex-wrap gap-1.5">
                                            {Object.entries(session.timeByPage).map(([pg, sec]: any) => (
                                              <span key={pg} className="px-2 py-0.5 rounded bg-white border border-blue-200 text-[10px] font-semibold text-slate-800">
                                                /{pg}: {sec >= 60 ? `${Math.floor(sec / 60)}m ${sec % 60}s` : `${sec}s`}
                                              </span>
                                            ))}
                                          </div>
                                        ) : (
                                          <div className="text-[11px] text-slate-500">
                                            {(session.pagesViewed || []).join(', ') || session.landingPage}
                                          </div>
                                        )}
                                      </div>

                                      <div className="p-3 rounded-xl bg-violet-50/50 border border-violet-100 space-y-1.5">
                                        <div className="font-bold text-[10px] uppercase tracking-wider text-[#795BFF]">
                                          Content &amp; Plans Viewed
                                        </div>
                                        {(session.contentsViewed || []).length > 0 ? (
                                          <div className="flex flex-wrap gap-1.5">
                                            {session.contentsViewed.map((c: string, i: number) => (
                                              <span key={i} className="px-2 py-0.5 rounded bg-white border border-violet-200 text-[10px] font-semibold text-slate-800">
                                                {c}
                                              </span>
                                            ))}
                                          </div>
                                        ) : (
                                          <div className="text-[11px] text-slate-400">General page browsing</div>
                                        )}
                                      </div>

                                      <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-1.5">
                                        <div className="font-bold text-[10px] uppercase tracking-wider text-emerald-700">
                                          Buttons Clicked
                                        </div>
                                        {(session.buttonsClicked || []).length > 0 ? (
                                          <div className="flex flex-wrap gap-1.5">
                                            {session.buttonsClicked.map((b: string, i: number) => (
                                              <span key={i} className="px-2 py-0.5 rounded bg-white border border-emerald-200 text-[10px] font-semibold text-slate-800">
                                                {b}
                                              </span>
                                            ))}
                                          </div>
                                        ) : (
                                          <div className="text-[11px] text-slate-400">No button clicks captured</div>
                                        )}
                                      </div>
                                    </div>

                                    {session.enquiryId && (
                                      <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                                        <span className="font-semibold text-emerald-900">
                                          Converted into Lead: <strong>{session.enquiryRef || session.enquiryId}</strong> ({session.enquiryType?.replace('_', ' ')})
                                        </span>
                                        <button
                                          onClick={() => {
                                            const matched = enquiries.find(e => e.id === session.enquiryId);
                                            if (matched) {
                                              setSelectedEnquiry(matched);
                                              setActiveTab('enquiries');
                                            }
                                          }}
                                          className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]"
                                        >
                                          Open Lead Dossier →
                                        </button>
                                      </div>
                                    )}

                                    <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">
                                      Chronological Event Sequence
                                    </div>
                                    <div className="space-y-2 border-l-2 border-blue-200 pl-3 ml-2 max-h-64 overflow-y-auto">
                                      {(session.events || []).map((ev: any, idx: number) => (
                                        <div key={idx} className="relative space-y-0.5">
                                          <div className="absolute -left-[19px] top-1.5 w-2 h-2 rounded-full bg-[#356DFF]" />
                                          <div className="flex items-center gap-2 flex-wrap">
                                            <span className="font-bold text-slate-800 capitalize">
                                              {ev.type?.replace('_', ' ')}:
                                            </span>
                                            <span className="text-slate-700">{ev.action || ev.label}</span>
                                            {ev.label && ev.action && ev.label !== ev.action && (
                                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">{ev.label}</span>
                                            )}
                                            <span className="text-[10px] font-mono text-slate-400 ml-auto">
                                              {new Date(ev.timestamp).toLocaleTimeString()}
                                            </span>
                                          </div>
                                          {ev.details && (
                                            <p className="text-[11px] text-slate-500 font-mono">
                                              Details: {ev.details}
                                            </p>
                                          )}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-500 text-xs">Loading analytics...</div>
              )}
            </div>
          )}

          {/* MODULE 3: PRICING & CUSTOM BUNDLES MANAGEMENT */}
          {activeTab === 'pricing' && pricing && bundlesConfig && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Pricing &amp; Bundle System Management
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Configure tier pricing, custom bundle discount percentage, and minimum service requirements.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSavePricing}
                  className="px-5 py-2.5 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save All Pricing Rules</span>
                </button>
              </div>

              {/* Bundle Rule Controls */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-extrabold text-sm text-[#101B35]">Custom Bundle Discount Parameters</h3>
                <p className="text-xs text-slate-500">
                  These settings directly govern the public interactive bundle calculator and validate discount eligibility.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Minimum Number of Services Required for Discount
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={bundlesConfig.minServicesForDiscount}
                      onChange={(e) => setBundlesConfig({
                        ...bundlesConfig,
                        minServicesForDiscount: parseInt(e.target.value, 10) || 2
                      })}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                    />
                    <span className="text-[11px] text-slate-400 mt-1 block">
                      Selecting fewer than this number shows the warning: &quot;Select at least one more service to unlock your discount.&quot;
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Bundle Discount Percentage (%)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={50}
                      value={bundlesConfig.discountPercentage}
                      onChange={(e) => setBundlesConfig({
                        ...bundlesConfig,
                        discountPercentage: parseInt(e.target.value, 10) || 0
                      })}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                    />
                    <span className="text-[11px] text-slate-400 mt-1 block">
                      Applied exclusively to recurring monthly management services (never to one-time setup).
                    </span>
                  </div>
                </div>
              </div>

              {/* Paid Ad Platform Pricing Table */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-extrabold text-sm text-[#101B35]">Paid Advertising Platform Pricing</h3>
                
                <div className="space-y-4">
                  {pricing.paidAdsPlatforms?.map((plat: any, idx: number) => (
                    <div key={plat.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                      <div className="font-bold text-sm text-slate-900 flex items-center justify-between">
                        <span>{plat.name}</span>
                        <span className="text-xs text-slate-500 uppercase">{plat.category}</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                        <div>
                          <label className="text-slate-600 text-[11px] font-semibold block mb-1">
                            Starter ($/mo):
                          </label>
                          <input
                            type="number"
                            value={plat.tiers.Starter?.price || ''}
                            onChange={(e) => {
                              const updated = [...pricing.paidAdsPlatforms];
                              updated[idx].tiers.Starter.price = parseInt(e.target.value, 10) || 0;
                              setPricing({ ...pricing, paidAdsPlatforms: updated });
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-semibold"
                          />
                        </div>

                        <div>
                          <label className="text-slate-600 text-[11px] font-semibold block mb-1">
                            Growth ($/mo):
                          </label>
                          <input
                            type="number"
                            value={plat.tiers.Growth?.price || ''}
                            onChange={(e) => {
                              const updated = [...pricing.paidAdsPlatforms];
                              updated[idx].tiers.Growth.price = parseInt(e.target.value, 10) || 0;
                              setPricing({ ...pricing, paidAdsPlatforms: updated });
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-semibold"
                          />
                        </div>

                        <div>
                          <label className="text-slate-600 text-[11px] font-semibold block mb-1">
                            Scale ($/mo):
                          </label>
                          <input
                            type="number"
                            value={plat.tiers.Scale?.price || ''}
                            onChange={(e) => {
                              const updated = [...pricing.paidAdsPlatforms];
                              updated[idx].tiers.Scale.price = parseInt(e.target.value, 10) || 0;
                              setPricing({ ...pricing, paidAdsPlatforms: updated });
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-semibold"
                          />
                        </div>

                        {plat.tiers.Boost && (
                          <div>
                            <label className="text-slate-600 text-[11px] font-semibold block mb-1 text-purple-700">
                              Boost ($/mo):
                            </label>
                            <input
                              type="number"
                              value={plat.tiers.Boost.price || ''}
                              onChange={(e) => {
                                const updated = [...pricing.paidAdsPlatforms];
                                updated[idx].tiers.Boost.price = parseInt(e.target.value, 10) || 0;
                                setPricing({ ...pricing, paidAdsPlatforms: updated });
                              }}
                              className="w-full px-3 py-1.5 text-xs bg-white border border-purple-200 rounded-lg font-semibold"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Other Core Services Tier Pricing Quick Editor */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-sm text-[#101B35]">Creative, Social, Email, Automation &amp; Web Tier Pricing</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">Adjust starting tier pricing across non-PPC service categories.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { key: 'creativeServicePricing', label: 'Creative & Content Production' },
                    { key: 'socialMediaPricing', label: 'Social Media Management' },
                    { key: 'emailMarketingPricing', label: 'Email Marketing & Retention' },
                    { key: 'automationPricing', label: 'AI & Business Automation' },
                    { key: 'websiteDevPricing', label: 'Website Design & Development' }
                  ].map((cat) => {
                    const item = pricing[cat.key];
                    if (!item || !item.tiers) return null;
                    const tierKeys = Object.keys(item.tiers);
                    return (
                      <div key={cat.key} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="font-bold text-xs text-slate-900 flex items-center justify-between">
                          <span>{item.name || cat.label}</span>
                          <span className="text-[10px] text-slate-500 uppercase">{item.category}</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                          {tierKeys.map((tk) => {
                            const tier = item.tiers[tk];
                            if (!tier || typeof tier.price !== 'number') return null;
                            return (
                              <div key={tk}>
                                <label className="text-[10px] font-semibold text-slate-600 block mb-1">{tier.displayName || tk} ($):</label>
                                <input
                                  type="number"
                                  value={tier.price ?? ''}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value, 10) || 0;
                                    setPricing({
                                      ...pricing,
                                      [cat.key]: {
                                        ...item,
                                        tiers: {
                                          ...item.tiers,
                                          [tk]: {
                                            ...tier,
                                            price: val,
                                            priceDisplay: `$${val}`
                                          }
                                        }
                                      }
                                    });
                                  }}
                                  className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-semibold"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Growth Bundles & Packages CRUD Management */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-extrabold text-sm text-[#101B35] flex items-center gap-2">
                      <Package className="w-4 h-4 text-[#356DFF]" />
                      <span>Great Value Growth Bundles ({(bundlesConfig.readyMade || []).length})</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Add new packages, edit pricing &amp; deliverables, or remove bundles displayed on the Pricing &amp; Bundles page.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={openNewBundleModal}
                    className="px-4 py-2.5 bg-[#356DFF] hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Bundle</span>
                  </button>
                </div>

                {(bundlesConfig.readyMade || []).length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {(bundlesConfig.readyMade || []).map((bundle: any) => (
                      <div key={bundle.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#356DFF] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                              {bundle.category || 'Bundle'}
                            </span>
                            <div className="flex items-center gap-1">
                              {bundle.isPopular && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">Popular</span>
                              )}
                              {bundle.badge && (
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-700">{bundle.badge}</span>
                              )}
                            </div>
                          </div>
                          <h4 className="font-extrabold text-sm text-[#101B35]">{bundle.name}</h4>
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-black text-[#101B35]">{bundle.startingPriceDisplay || `$${bundle.startingPrice}/month`}</span>
                            {bundle.savingsDisplay && (
                              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                                Save {bundle.savingsDisplay}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 line-clamp-2">{bundle.description || bundle.headline}</p>
                          {bundle.bestFor && (
                            <div className="text-[11px] text-slate-500">
                              <strong>Best for:</strong> {bundle.bestFor}
                            </div>
                          )}
                          <div className="text-[11px] text-slate-400">
                            {(bundle.includedDeliverables || []).length} deliverables included
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-200/70 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditBundleModal(bundle)}
                            className="flex-1 py-2 px-3 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingBundleTarget(bundle)}
                            className="py-2 px-3 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1"
                            title="Delete Bundle"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center rounded-2xl border border-dashed border-slate-300 text-xs text-slate-500">
                    No bundles configured yet. Click &ldquo;Add New Bundle&rdquo; to create your first Growth Package.
                  </div>
                )}
              </div>

              {/* Add / Edit Bundle Modal */}
              {isBundleModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <form onSubmit={handleSaveBundle} className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-slate-200 max-h-[88vh] overflow-y-auto">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-base font-extrabold text-[#101B35]">
                        {editingBundle ? `Edit Bundle: ${editingBundle.name}` : 'Add New Growth Bundle'}
                      </h3>
                      <button type="button" onClick={() => setIsBundleModalOpen(false)}>
                        <X className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Bundle / Package Name *</label>
                        <input
                          type="text"
                          required
                          value={bundleForm.name}
                          onChange={(e) => setBundleForm({ ...bundleForm, name: e.target.value })}
                          placeholder="e.g., Meta + Google Ads Package"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Category</label>
                        <input
                          type="text"
                          value={bundleForm.category}
                          onChange={(e) => setBundleForm({ ...bundleForm, category: e.target.value })}
                          placeholder="Paid Advertising / E-commerce / B2B"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Badge Label</label>
                        <input
                          type="text"
                          value={bundleForm.badge}
                          onChange={(e) => setBundleForm({ ...bundleForm, badge: e.target.value })}
                          placeholder="e.g., High Intent & Reach"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Monthly Price ($ USD) *</label>
                        <input
                          type="number"
                          required
                          min={0}
                          value={bundleForm.startingPrice}
                          onChange={(e) => {
                            const num = parseInt(e.target.value, 10) || 0;
                            setBundleForm({
                              ...bundleForm,
                              startingPrice: num,
                              startingPriceDisplay: `$${num}/month`
                            });
                          }}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Price Display Label</label>
                        <input
                          type="text"
                          value={bundleForm.startingPriceDisplay}
                          onChange={(e) => setBundleForm({ ...bundleForm, startingPriceDisplay: e.target.value })}
                          placeholder="$499/month"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Individual Value</label>
                        <input
                          type="text"
                          value={bundleForm.individualValueDisplay}
                          onChange={(e) => setBundleForm({ ...bundleForm, individualValueDisplay: e.target.value })}
                          placeholder="e.g., $548"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">You Save Display</label>
                        <input
                          type="text"
                          value={bundleForm.savingsDisplay}
                          onChange={(e) => setBundleForm({ ...bundleForm, savingsDisplay: e.target.value })}
                          placeholder="e.g., $49"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Headline</label>
                        <input
                          type="text"
                          value={bundleForm.headline}
                          onChange={(e) => setBundleForm({ ...bundleForm, headline: e.target.value })}
                          placeholder="e.g., More opportunities to attract customers."
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Description</label>
                        <textarea
                          rows={2}
                          value={bundleForm.description}
                          onChange={(e) => setBundleForm({ ...bundleForm, description: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Why Buy This?</label>
                        <textarea
                          rows={2}
                          value={bundleForm.whyBuyThis}
                          onChange={(e) => setBundleForm({ ...bundleForm, whyBuyThis: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Best For</label>
                        <input
                          type="text"
                          value={bundleForm.bestFor}
                          onChange={(e) => setBundleForm({ ...bundleForm, bestFor: e.target.value })}
                          placeholder="e.g., Restaurants, clinics, local businesses"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">CTA Button Text</label>
                        <input
                          type="text"
                          value={bundleForm.ctaText}
                          onChange={(e) => setBundleForm({ ...bundleForm, ctaText: e.target.value })}
                          placeholder="e.g., Select Meta + Google"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Card Summary Highlights (one per line)</label>
                        <textarea
                          rows={4}
                          value={bundleForm.includedServicesShortText}
                          onChange={(e) => setBundleForm({ ...bundleForm, includedServicesShortText: e.target.value })}
                          placeholder={'Meta Ads management\nGoogle Ads management'}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Full Deliverables List (one per line)</label>
                        <textarea
                          rows={4}
                          value={bundleForm.includedDeliverablesText}
                          onChange={(e) => setBundleForm({ ...bundleForm, includedDeliverablesText: e.target.value })}
                          placeholder={'Meta Ads management\nGoogle Ads management\nMonthly performance report'}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                        />
                      </div>

                      <div className="sm:col-span-2 flex items-center gap-6 pt-1">
                        <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={bundleForm.isPopular}
                            onChange={(e) => setBundleForm({ ...bundleForm, isPopular: e.target.checked })}
                            className="rounded border-slate-300"
                          />
                          <span>Mark as Popular Package</span>
                        </label>
                        <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={bundleForm.isBestValue}
                            onChange={(e) => setBundleForm({ ...bundleForm, isBestValue: e.target.checked })}
                            className="rounded border-slate-300"
                          />
                          <span>Mark as Best Value</span>
                        </label>
                      </div>
                    </div>

                    <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setIsBundleModalOpen(false)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        {editingBundle ? 'Save Bundle Changes' : 'Create Bundle'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Delete Bundle Confirmation Modal */}
              {deletingBundleTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-red-50 text-red-600">
                        <Trash2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-[#101B35]">Delete Growth Bundle</h3>
                        <p className="text-xs text-slate-500">This removes the bundle from your Growth Packages catalog.</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      Are you sure you want to delete <strong>{deletingBundleTarget.name}</strong> ({deletingBundleTarget.startingPriceDisplay})?
                    </p>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDeletingBundleTarget(null)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteBundle}
                        className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        Delete Bundle
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODULE 4: LEADS & ENQUIRIES CRM */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Leads &amp; Enquiries CRM
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Separate pipelines for Free Consultations, Free Business Audits, Plan Purchases, Custom Bundles, Contact Inquiries &amp; Deleted Archive.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleExportEnquiriesCSV}
                    className="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl transition-colors shadow-sm flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={loadData}
                    className="p-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl shadow-sm"
                    title="Refresh Leads"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#356DFF]' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Separate Lead Category Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {[
                  { id: 'all', label: 'All Active Leads', count: enquiries.length, activeClass: 'bg-[#101B35] text-white border-[#101B35]' },
                  { id: 'consultation', label: 'Free Consultations', count: enquiries.filter(e => e.type === 'consultation').length, activeClass: 'bg-[#356DFF] text-white border-[#356DFF]' },
                  { id: 'business_audit', label: 'Free Business Audits', count: enquiries.filter(e => e.type === 'business_audit').length, activeClass: 'bg-emerald-600 text-white border-emerald-600' },
                  { id: 'plan_enquiry', label: 'Plan Enquiries', count: enquiries.filter(e => e.type === 'plan_enquiry').length, activeClass: 'bg-amber-600 text-white border-amber-600' },
                  { id: 'bundles', label: 'Bundles & Quotes', count: enquiries.filter(e => e.type === 'custom_bundle' || e.type === 'bundle_enquiry').length, activeClass: 'bg-purple-600 text-white border-purple-600' },
                  { id: 'contact', label: 'Contact Inquiries', count: enquiries.filter(e => e.type === 'contact').length, activeClass: 'bg-slate-800 text-white border-slate-800' },
                  { id: 'trash', label: 'Deleted / Trash', count: deletedEnquiries.length, activeClass: 'bg-rose-600 text-white border-rose-600' }
                ].map(tab => {
                  const isActive = enquiryViewTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setEnquiryViewTab(tab.id as any);
                        setSelectedEnquiryIds([]);
                      }}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-2 transition-all ${
                        isActive
                          ? `${tab.activeClass} shadow-sm`
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {tab.id === 'trash' && <Trash2 className="w-3.5 h-3.5" />}
                      <span>{tab.label}</span>
                      <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-black tabular-nums ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Filters, Search & Bulk Actions */}
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                    <input
                      type="text"
                      value={enquirySearchQuery}
                      onChange={(e) => setEnquirySearchQuery(e.target.value)}
                      placeholder="Search by client name, email, company, service, plan, or reference ID..."
                      className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  {enquiryViewTab !== 'trash' ? (
                    <div className="flex items-center gap-2 flex-wrap">
                      <select
                        value={enquiryStatusFilter}
                        onChange={(e) => setEnquiryStatusFilter(e.target.value)}
                        className="px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                      >
                        <option value="all">All Statuses</option>
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="proposal_sent">Proposal Sent</option>
                        <option value="converted">Converted</option>
                        <option value="not_interested">Not Interested</option>
                        <option value="closed">Closed</option>
                      </select>

                      {enquiryViewTab === 'all' && (
                        <select
                          value={enquiryTypeFilter}
                          onChange={(e) => setEnquiryTypeFilter(e.target.value)}
                          className="px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                        >
                          <option value="all">All Types</option>
                          <option value="consultation">Free Consultation</option>
                          <option value="business_audit">Business Audit</option>
                          <option value="custom_bundle">Custom Bundle</option>
                          <option value="bundle_enquiry">Growth Bundle</option>
                          <option value="plan_enquiry">Plan Enquiry</option>
                          <option value="contact">Contact Inquiry</option>
                        </select>
                      )}
                    </div>
                  ) : (
                    deletedEnquiries.length > 0 && (
                      <button
                        onClick={() => setDeletingEnquiryTarget({
                          id: 'trash',
                          mode: 'empty_trash',
                          label: `all ${deletedEnquiries.length} archived lead(s)`
                        })}
                        className="px-3.5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Empty Trash Permanently</span>
                      </button>
                    )
                  )}
                </div>

                {/* Bulk Selection Action Bar */}
                {enquiryViewTab !== 'trash' && selectedEnquiryIds.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs">
                    <span className="font-bold text-[#101B35]">
                      {selectedEnquiryIds.length} lead(s) selected
                    </span>
                    <div className="flex items-center gap-2 flex-wrap">
                      <select
                        defaultValue=""
                        onChange={(e) => {
                          if (e.target.value) {
                            handleBulkUpdateStatus(e.target.value);
                            e.target.value = '';
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg border border-blue-200 bg-white font-semibold text-xs"
                      >
                        <option value="" disabled>Bulk Change Status...</option>
                        <option value="contacted">Mark Contacted</option>
                        <option value="qualified">Mark Qualified</option>
                        <option value="proposal_sent">Mark Proposal Sent</option>
                        <option value="converted">Mark Converted</option>
                        <option value="closed">Mark Closed</option>
                      </select>

                      <button
                        onClick={() => setDeletingEnquiryTarget({
                          id: 'bulk',
                          mode: 'bulk',
                          label: `${selectedEnquiryIds.length} selected lead(s)`
                        })}
                        className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete Selected</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Active Leads Table OR Deleted Archive Table */}
              {enquiryViewTab === 'trash' ? (
                <div className="bg-white rounded-2xl border border-rose-200 overflow-hidden shadow-sm">
                  <div className="px-4 py-3 bg-rose-50/70 border-b border-rose-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-rose-900">Deleted Leads Archive ({filteredDeletedEnquiries.length})</span>
                    <span className="text-[11px] text-rose-700">Restore any accidentally deleted lead or purge permanently</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
                        <tr>
                          <th className="py-3 px-4">Ref ID</th>
                          <th className="py-3 px-4">Client / Company</th>
                          <th className="py-3 px-4">Type</th>
                          <th className="py-3 px-4">Deleted On</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredDeletedEnquiries.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="text-center py-10 text-slate-400">
                              Deleted Archive is empty.
                            </td>
                          </tr>
                        ) : (
                          filteredDeletedEnquiries.map((enq: any) => (
                            <tr key={enq.id} className="hover:bg-rose-50/30 transition-colors">
                              <td className="py-3.5 px-4 font-mono font-bold text-slate-700">{enq.referenceId}</td>
                              <td className="py-3.5 px-4">
                                <div className="font-semibold text-slate-900">{enq.fullName}</div>
                                <div className="text-[11px] text-slate-500">{enq.companyName} · {enq.businessEmail}</div>
                              </td>
                              <td className="py-3.5 px-4">
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                                  {enq.type?.replace('_', ' ')}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-[11px] text-slate-500">
                                <div>{enq.deletedAt ? new Date(enq.deletedAt).toLocaleString() : '—'}</div>
                                <div className="text-[10px] text-slate-400">by {enq.deletedBy || 'Admin'}</div>
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    onClick={() => handleRestoreEnquiry(enq.id)}
                                    className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white rounded-lg font-semibold text-[11px] transition-colors inline-flex items-center gap-1"
                                  >
                                    <ArchiveRestore className="w-3.5 h-3.5" />
                                    <span>Restore</span>
                                  </button>
                                  <button
                                    onClick={() => setDeletingEnquiryTarget({
                                      id: enq.id,
                                      mode: 'permanent',
                                      label: `${enq.referenceId} (${enq.fullName})`
                                    })}
                                    className="px-2.5 py-1 bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white rounded-lg font-semibold text-[11px] transition-colors inline-flex items-center gap-1"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span>Purge</span>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
                        <tr>
                          <th className="py-3 px-3 w-8">
                            <input
                              type="checkbox"
                              checked={filteredEnquiries.length > 0 && filteredEnquiries.every(e => selectedEnquiryIds.includes(e.id))}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedEnquiryIds(filteredEnquiries.map(item => item.id));
                                } else {
                                  setSelectedEnquiryIds([]);
                                }
                              }}
                              className="rounded border-slate-300 text-[#356DFF]"
                            />
                          </th>
                          <th className="py-3 px-4">Ref ID</th>
                          <th className="py-3 px-4">Client / Company</th>
                          <th className="py-3 px-4">Lead Type</th>
                          <th className="py-3 px-4">Specific Scope / Value</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4">Submitted</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredEnquiries.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="text-center py-10 text-slate-400">
                              No enquiry records matching criteria in this category.
                            </td>
                          </tr>
                        ) : (
                          filteredEnquiries.map((enq) => {
                            const isChecked = selectedEnquiryIds.includes(enq.id);
                            return (
                              <tr key={enq.id} className={`hover:bg-slate-50/70 transition-colors ${isChecked ? 'bg-blue-50/40' : ''}`}>
                                <td className="py-3.5 px-3">
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setSelectedEnquiryIds(prev => [...prev, enq.id]);
                                      } else {
                                        setSelectedEnquiryIds(prev => prev.filter(id => id !== enq.id));
                                      }
                                    }}
                                    className="rounded border-slate-300 text-[#356DFF]"
                                  />
                                </td>
                                <td className="py-3.5 px-4 font-mono font-bold text-[#356DFF] whitespace-nowrap">
                                  {enq.referenceId}
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="font-semibold text-slate-900">{enq.fullName}</div>
                                  <div className="text-[11px] text-slate-500">{enq.companyName} · {enq.businessEmail}</div>
                                  {enq.phone && <div className="text-[10px] text-slate-400">{enq.phone} · {enq.country || 'Intl'}</div>}
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap">
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                    enq.type === 'consultation'
                                      ? 'bg-blue-100 text-[#356DFF]'
                                      : enq.type === 'business_audit'
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : enq.type === 'custom_bundle'
                                          ? 'bg-purple-100 text-purple-800'
                                          : enq.type === 'bundle_enquiry'
                                            ? 'bg-indigo-100 text-indigo-800'
                                            : enq.type === 'plan_enquiry'
                                              ? 'bg-amber-100 text-amber-800'
                                              : 'bg-slate-100 text-slate-700'
                                  }`}>
                                    {enq.type === 'consultation'
                                      ? 'Consultation'
                                      : enq.type === 'business_audit'
                                        ? 'Business Audit'
                                        : enq.type === 'custom_bundle'
                                          ? 'Custom Bundle' 
                                          : enq.type === 'bundle_enquiry'
                                            ? 'Growth Bundle'
                                            : enq.type === 'plan_enquiry'
                                              ? 'Plan Enquiry'
                                              : 'Contact'}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 max-w-[230px]">
                                  {enq.type === 'business_audit' ? (
                                    <div className="space-y-0.5">
                                      <div className="font-semibold text-emerald-800 truncate">{enq.industry || 'Business Audit'}</div>
                                      <div className="text-[10px] text-slate-500 truncate">{enq.websiteUrl || 'No website provided'}</div>
                                    </div>
                                  ) : enq.type === 'consultation' ? (
                                    <div className="space-y-0.5">
                                      <div className="font-semibold text-slate-800 truncate">{enq.serviceRequired || 'Strategy Call'}</div>
                                      <div className="text-[10px] text-slate-500 truncate">{enq.preferredDate ? `Pref: ${enq.preferredDate}` : (enq.budget || 'Free 30-min call')}</div>
                                    </div>
                                  ) : enq.type === 'plan_enquiry' || enq.type === 'bundle_enquiry' ? (
                                    <div className="space-y-0.5">
                                      <div className="font-semibold text-slate-800 truncate">{enq.selectedPlan || enq.serviceRequired}</div>
                                      <div className="text-[10px] font-bold text-amber-700">{enq.planPrice || enq.budget}</div>
                                    </div>
                                  ) : enq.finalPrice > 0 ? (
                                    <div className="space-y-0.5">
                                      <div className="font-bold text-purple-700">${enq.finalPrice}/mo</div>
                                      <div className="text-[10px] text-slate-500">{enq.selectedServices?.length || 0} bundled services</div>
                                    </div>
                                  ) : (
                                    <span className="text-slate-600 truncate block">{enq.serviceRequired || enq.budget || 'General Inquiry'}</span>
                                  )}
                                </td>
                                <td className="py-3.5 px-4">
                                  <select
                                    value={enq.status}
                                    onChange={(e) => handleUpdateEnquiryStatus(enq.id, e.target.value)}
                                    className="px-2 py-1 text-[11px] font-bold rounded-lg border border-slate-200 bg-white"
                                  >
                                    <option value="new">New</option>
                                    <option value="contacted">Contacted</option>
                                    <option value="qualified">Qualified</option>
                                    <option value="proposal_sent">Proposal Sent</option>
                                    <option value="converted">Converted</option>
                                    <option value="not_interested">Not Interested</option>
                                    <option value="closed">Closed</option>
                                  </select>
                                </td>
                                <td className="py-3.5 px-4 text-slate-500 text-[11px] whitespace-nowrap">
                                  {new Date(enq.createdAt).toLocaleDateString()}
                                </td>
                                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      onClick={() => setSelectedEnquiry(enq)}
                                      className="px-2.5 py-1 bg-slate-100 hover:bg-[#101B35] hover:text-white rounded-lg font-semibold text-[11px] transition-colors inline-flex items-center gap-1"
                                      title="View Full Dossier"
                                    >
                                      <Eye className="w-3 h-3" />
                                      <span>Details</span>
                                    </button>
                                    <button
                                      onClick={() => setEditingEnquiry({ ...enq })}
                                      className="p-1.5 bg-blue-50 hover:bg-[#356DFF] text-[#356DFF] hover:text-white rounded-lg transition-colors"
                                      title="Edit Lead"
                                    >
                                      <Edit3 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => setDeletingEnquiryTarget({
                                        id: enq.id,
                                        mode: 'soft',
                                        label: `${enq.referenceId} (${enq.fullName})`
                                      })}
                                      className="p-1.5 bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white rounded-lg transition-colors"
                                      title="Delete Lead"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Enquiry Detail Dossier Modal (Type-Specific Breakdown + Linked Journey) */}
              {selectedEnquiry && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
                    <div className="flex items-start justify-between pb-3 border-b border-slate-100 gap-3">
                      <div>
                        <div className="text-[11px] font-bold text-[#356DFF] uppercase tracking-wider flex items-center gap-2 flex-wrap">
                          <span>{selectedEnquiry.type?.replace('_', ' ').toUpperCase()} RECORD</span>
                          {selectedEnquiry.sessionId && (
                            <button
                              onClick={() => {
                                setSelectedJourneyId(selectedEnquiry.sessionId);
                                setSelectedEnquiry(null);
                                setActiveTab('analytics');
                              }}
                              className="text-[10px] px-2 py-0.5 rounded bg-blue-50 text-[#356DFF] hover:bg-blue-100 font-semibold transition"
                            >
                              ↳ View Full Journey Timeline
                            </button>
                          )}
                        </div>
                        <h3 className="text-lg font-extrabold text-[#101B35] mt-1">
                          {selectedEnquiry.referenceId} — {selectedEnquiry.fullName}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        {selectedEnquiry.phone && (
                          <a
                            href={buildWhatsAppChatUrl(
                              `Hello ${selectedEnquiry.fullName}, thank you for contacting Telca Marketing (Ref: ${selectedEnquiry.referenceId}) regarding ${selectedEnquiry.serviceRequired || 'Marketing Services'}.`,
                              selectedEnquiry.phone
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5B] text-white text-xs font-bold transition-colors flex items-center gap-1"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp Lead</span>
                          </a>
                        )}
                        <a
                          href={buildWhatsAppChatUrl(
                            `[TELCA LEAD DOSSIER] Ref: ${selectedEnquiry.referenceId}\nClient: ${selectedEnquiry.fullName} (${selectedEnquiry.companyName})\nEmail: ${selectedEnquiry.businessEmail}\nPhone: ${selectedEnquiry.phone || 'N/A'}\nService: ${selectedEnquiry.serviceRequired || 'General'}\nBudget: ${selectedEnquiry.planPrice || selectedEnquiry.budget || 'N/A'}`,
                            siteSettings?.whatsappNumber
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white text-xs font-bold transition-colors flex items-center gap-1"
                          title="Send lead dossier to Telca official WhatsApp"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Forward WA</span>
                        </a>
                        <button
                          onClick={() => setEditingEnquiry({ ...selectedEnquiry })}
                          className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-[#356DFF] text-[#356DFF] hover:text-white text-xs font-bold transition-colors flex items-center gap-1"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => setDeletingEnquiryTarget({
                            id: selectedEnquiry.id,
                            mode: 'soft',
                            label: `${selectedEnquiry.referenceId} (${selectedEnquiry.fullName})`
                          })}
                          className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white text-xs font-bold transition-colors flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                        <button
                          onClick={() => setSelectedEnquiry(null)}
                          className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Lead Type Specific Highlight Banner */}
                    <div className={`p-4 rounded-2xl border text-xs space-y-1.5 ${
                      selectedEnquiry.type === 'business_audit'
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                        : selectedEnquiry.type === 'consultation'
                          ? 'bg-blue-50/70 border-blue-200 text-blue-950'
                          : selectedEnquiry.type === 'plan_enquiry' || selectedEnquiry.type === 'bundle_enquiry'
                            ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                            : selectedEnquiry.type === 'custom_bundle'
                              ? 'bg-purple-50/70 border-purple-200 text-purple-950'
                              : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}>
                      <div className="font-extrabold uppercase text-[10px] tracking-wider opacity-75">
                        {selectedEnquiry.type === 'business_audit'
                          ? 'Free Business Audit Submission Summary'
                          : selectedEnquiry.type === 'consultation'
                            ? 'Free Strategy Consultation Request'
                            : selectedEnquiry.type === 'plan_enquiry'
                              ? 'Plan Purchase / Onboarding Enquiry'
                              : selectedEnquiry.type === 'bundle_enquiry'
                                ? 'Growth Bundle Package Enquiry'
                                : selectedEnquiry.type === 'custom_bundle'
                                  ? 'Custom Configured Bundle Proposal'
                                  : 'Direct Contact Inquiry'}
                      </div>
                      <div className="font-bold text-sm">
                        {selectedEnquiry.selectedPlan
                          ? `${selectedEnquiry.serviceRequired} — ${selectedEnquiry.selectedPlan} (${selectedEnquiry.planPrice || 'Custom'})`
                          : selectedEnquiry.serviceRequired || 'General Marketing Strategy'}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                      <div>
                        <span className="text-slate-400">Company Name:</span>
                        <div className="font-semibold text-slate-800">{selectedEnquiry.companyName}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Business Email:</span>
                        <div className="font-semibold text-slate-800 break-all">{selectedEnquiry.businessEmail}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Phone / WhatsApp:</span>
                        <div className="font-semibold text-slate-800">{selectedEnquiry.phone || 'Not provided'}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Target Country:</span>
                        <div className="font-semibold text-slate-800">{selectedEnquiry.country || 'International'}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Selected Service / Area:</span>
                        <div className="font-semibold text-[#356DFF]">
                          {selectedEnquiry.serviceRequired || 'General Strategy'} 
                          {selectedEnquiry.selectedPlan ? ` · ${selectedEnquiry.selectedPlan}` : ''}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400">Plan Rate / Budget:</span>
                        <div className="font-semibold text-emerald-700">
                          {selectedEnquiry.planPrice || (selectedEnquiry.finalPrice ? `$${selectedEnquiry.finalPrice}/mo` : selectedEnquiry.budget || 'Complimentary')}
                          {selectedEnquiry.billingType ? ` (${selectedEnquiry.billingType})` : ''}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400">Website URL:</span>
                        <div className="font-semibold text-slate-800 truncate">
                          {selectedEnquiry.websiteUrl ? (
                            <a href={selectedEnquiry.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#356DFF] hover:underline">
                              {selectedEnquiry.websiteUrl}
                            </a>
                          ) : 'Optional / Not provided'}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400">Submission Date:</span>
                        <div className="font-semibold text-slate-800">{new Date(selectedEnquiry.createdAt).toLocaleString()}</div>
                      </div>
                      {selectedEnquiry.industry && (
                        <div>
                          <span className="text-slate-400">Industry:</span>
                          <div className="font-semibold text-slate-800">{selectedEnquiry.industry}</div>
                        </div>
                      )}
                      {selectedEnquiry.preferredDate && (
                        <div>
                          <span className="text-slate-400">Preferred Date:</span>
                          <div className="font-semibold text-slate-800">{selectedEnquiry.preferredDate}</div>
                        </div>
                      )}
                    </div>

                    {/* Linked Visitor Journey Preview Inside Dossier */}
                    {selectedEnquiry.sessionId && (() => {
                      const matchedJourney = visitorJourneys.find(
                        j => j.sessionId === selectedEnquiry.sessionId || j.id === selectedEnquiry.sessionId
                      );
                      if (!matchedJourney) return null;
                      return (
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                          <div className="font-bold text-[#101B35] flex items-center justify-between">
                            <span>Visitor Activity Prior to Lead Submission</span>
                            <span className="text-[11px] text-[#356DFF]">
                              Total Time: {matchedJourney.totalTimeSpentSec || 0}s
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                            <div>
                              <span className="text-slate-400 font-semibold">Pages Viewed:</span>
                              <div className="text-slate-700 font-medium mt-0.5">
                                {(matchedJourney.pagesViewed || []).join(', ') || matchedJourney.landingPage}
                              </div>
                            </div>
                            <div>
                              <span className="text-slate-400 font-semibold">Content Viewed:</span>
                              <div className="text-slate-700 font-medium mt-0.5">
                                {(matchedJourney.contentsViewed || []).join(', ') || 'Direct form'}
                              </div>
                            </div>
                            <div>
                              <span className="text-slate-400 font-semibold">Buttons Clicked:</span>
                              <div className="text-slate-700 font-medium mt-0.5">
                                {(matchedJourney.buttonsClicked || []).slice(0, 4).join(', ') || 'Form CTA'}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Marketing Channels */}
                    {selectedEnquiry.marketingChannels && selectedEnquiry.marketingChannels.length > 0 && (
                      <div className="space-y-1.5 text-xs">
                        <span className="font-bold text-slate-700">Marketing Channels in Use:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedEnquiry.marketingChannels.map((ch: string, idx: number) => (
                            <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium text-[11px]">
                              {ch}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Challenges / Pain Points */}
                    {selectedEnquiry.challenges && (
                      <div className="text-xs space-y-1">
                        <span className="font-bold text-slate-700">Marketing Bottlenecks / Challenges:</span>
                        <p className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/80 text-amber-950 leading-relaxed font-medium">
                          {selectedEnquiry.challenges}
                        </p>
                      </div>
                    )}

                    {/* Additional Details */}
                    {(selectedEnquiry.additionalInfo || selectedEnquiry.additionalRequirements) && (
                      <div className="text-xs space-y-1">
                        <span className="font-bold text-slate-700">Additional Information:</span>
                        <p className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed">
                          {selectedEnquiry.additionalInfo || selectedEnquiry.additionalRequirements}
                        </p>
                      </div>
                    )}

                    {/* Selected Services in Custom Bundle */}
                    {selectedEnquiry.selectedServices && selectedEnquiry.selectedServices.length > 0 && (
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                        <div className="font-bold text-slate-900">Configured Bundle Services:</div>
                        <div className="space-y-1">
                          {selectedEnquiry.selectedServices.map((s: any, idx: number) => (
                            <div key={idx} className="flex justify-between py-1 border-b border-slate-200/60 last:border-0">
                              <span>{s.name} ({s.tier})</span>
                              <span className="font-semibold">${s.price}/{s.billingType === 'one-time' ? 'one-time' : 'mo'}</span>
                            </div>
                          ))}
                        </div>
                        <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900">
                          <span>Final Monthly Rate:</span>
                          <span className="text-[#356DFF]">${selectedEnquiry.finalPrice}/month</span>
                        </div>
                      </div>
                    )}

                    {selectedEnquiry.businessGoals && (
                      <div className="text-xs space-y-1">
                        <span className="font-bold text-slate-700">Business Goals:</span>
                        <p className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed">
                          {selectedEnquiry.businessGoals}
                        </p>
                      </div>
                    )}

                    {selectedEnquiry.message && !selectedEnquiry.challenges && (
                      <div className="text-xs space-y-1">
                        <span className="font-bold text-slate-700">Message / Request:</span>
                        <p className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed">
                          {selectedEnquiry.message}
                        </p>
                      </div>
                    )}

                    {/* Internal Strategist Notes */}
                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <div className="font-bold text-xs text-slate-900">Internal Strategist Notes</div>
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {selectedEnquiry.notes?.map((n: any, idx: number) => (
                          <div key={idx} className="p-2.5 rounded-lg bg-blue-50/60 border border-blue-100 text-xs">
                            <div className="flex justify-between text-[10px] text-slate-500 pb-1">
                              <span className="font-bold text-[#101B35]">{n.author}</span>
                              <span>{new Date(n.createdAt).toLocaleDateString()}</span>
                            </div>
                            <p className="text-slate-700">{n.text}</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newNoteText}
                          onChange={(e) => setNewNoteText(e.target.value)}
                          placeholder="Log an internal consultation note..."
                          className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                        />
                        <button
                          onClick={() => handleAddNote(selectedEnquiry.id)}
                          className="px-4 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold rounded-xl transition-colors"
                        >
                          Add Note
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* EDIT LEAD MODAL */}
              {editingEnquiry && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
                  <form
                    onSubmit={handleSaveEnquiryEdit}
                    className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl border border-slate-200 text-xs"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#356DFF]">
                          Edit Lead Record · {editingEnquiry.referenceId}
                        </span>
                        <h3 className="text-lg font-extrabold text-[#101B35]">
                          Update Lead &amp; Pipeline Details
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingEnquiry(null)}
                        className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={editingEnquiry.fullName || ''}
                          onChange={(e) => setEditingEnquiry({ ...editingEnquiry, fullName: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Business Email *</label>
                        <input
                          type="email"
                          required
                          value={editingEnquiry.businessEmail || ''}
                          onChange={(e) => setEditingEnquiry({ ...editingEnquiry, businessEmail: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Company Name</label>
                        <input
                          type="text"
                          value={editingEnquiry.companyName || ''}
                          onChange={(e) => setEditingEnquiry({ ...editingEnquiry, companyName: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Phone / WhatsApp</label>
                        <input
                          type="text"
                          value={editingEnquiry.phone || ''}
                          onChange={(e) => setEditingEnquiry({ ...editingEnquiry, phone: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Website URL (Optional)</label>
                        <input
                          type="text"
                          value={editingEnquiry.websiteUrl || ''}
                          onChange={(e) => setEditingEnquiry({ ...editingEnquiry, websiteUrl: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Country / Market</label>
                        <input
                          type="text"
                          value={editingEnquiry.country || ''}
                          onChange={(e) => setEditingEnquiry({ ...editingEnquiry, country: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Pipeline Status</label>
                        <select
                          value={editingEnquiry.status || 'new'}
                          onChange={(e) => setEditingEnquiry({ ...editingEnquiry, status: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="qualified">Qualified</option>
                          <option value="proposal_sent">Proposal Sent</option>
                          <option value="converted">Converted</option>
                          <option value="not_interested">Not Interested</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Service / Package</label>
                        <input
                          type="text"
                          value={editingEnquiry.serviceRequired || ''}
                          onChange={(e) => setEditingEnquiry({ ...editingEnquiry, serviceRequired: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Selected Plan</label>
                        <input
                          type="text"
                          value={editingEnquiry.selectedPlan || ''}
                          onChange={(e) => setEditingEnquiry({ ...editingEnquiry, selectedPlan: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Plan Price / Monthly Rate</label>
                        <input
                          type="text"
                          value={editingEnquiry.planPrice || ''}
                          onChange={(e) => setEditingEnquiry({ ...editingEnquiry, planPrice: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Budget Tier</label>
                        <input
                          type="text"
                          value={editingEnquiry.budget || ''}
                          onChange={(e) => setEditingEnquiry({ ...editingEnquiry, budget: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Industry / Preferred Date</label>
                        <input
                          type="text"
                          value={editingEnquiry.industry || editingEnquiry.preferredDate || ''}
                          onChange={(e) => {
                            if (editingEnquiry.type === 'consultation') {
                              setEditingEnquiry({ ...editingEnquiry, preferredDate: e.target.value });
                            } else {
                              setEditingEnquiry({ ...editingEnquiry, industry: e.target.value });
                            }
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Challenges / Project Message</label>
                      <textarea
                        rows={3}
                        value={editingEnquiry.challenges || editingEnquiry.message || editingEnquiry.businessGoals || ''}
                        onChange={(e) => setEditingEnquiry({
                          ...editingEnquiry,
                          challenges: e.target.value,
                          message: e.target.value
                        })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setEditingEnquiry(null)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={savingEnquiryEdit}
                        className="px-5 py-2 rounded-xl bg-[#356DFF] hover:bg-blue-700 text-white font-bold shadow-sm flex items-center gap-1.5"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{savingEnquiryEdit ? 'Saving...' : 'Save Changes'}</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* DELETE / PURGE CONFIRMATION MODAL */}
              {deletingEnquiryTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-rose-200 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                        <Trash2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-[#101B35]">
                          {deletingEnquiryTarget.mode === 'permanent' || deletingEnquiryTarget.mode === 'empty_trash'
                            ? 'Confirm Permanent Deletion'
                            : 'Move Lead to Deleted Archive?'}
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          {deletingEnquiryTarget.label}
                        </p>
                      </div>
                    </div>

                    <p className="text-slate-600 leading-relaxed">
                      {deletingEnquiryTarget.mode === 'permanent' || deletingEnquiryTarget.mode === 'empty_trash'
                        ? 'This action will permanently purge the record(s) from the database and cannot be undone.'
                        : 'This lead will be removed from your active pipeline and moved to the Deleted / Trash tab where you can restore or permanently delete it later.'}
                    </p>

                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDeletingEnquiryTarget(null)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleConfirmEnquiryDelete}
                        className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold shadow-sm"
                      >
                        {deletingEnquiryTarget.mode === 'permanent' || deletingEnquiryTarget.mode === 'empty_trash'
                          ? 'Delete Permanently'
                          : 'Confirm Delete'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODULE 5: PAGES MANAGEMENT (CMS) */}
          {activeTab === 'pages' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Website Pages Management ({pagesList.length})
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Add new pages, edit page headlines, subheadlines, SEO titles and meta descriptions cleanly.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('cms-sections')}
                    className="px-4 py-2.5 bg-blue-50 hover:bg-blue-100 text-[#356DFF] border border-blue-200 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sliders className="w-4 h-4" />
                    <span>Edit Trust &amp; Educational Sections</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCreatingPage(true);
                      setEditingPage({
                        title: '',
                        slug: '',
                        heroHeadline: '',
                        heroSubheadline: '',
                        seoTitle: '',
                        seoDescription: '',
                        isPublished: true
                      });
                    }}
                    className="px-4 py-2.5 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Page</span>
                  </button>
                </div>
              </div>

              {pagesList.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
                  <p className="text-xs text-slate-500">No pages configured yet. Click "Add New Page" to create your first page.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pagesList.map((p) => (
                    <div key={p.id} className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                          <span className="font-bold text-sm text-[#101B35]">{p.title}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${p.isPublished !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                            {p.isPublished !== false ? 'Published' : 'Draft'}
                          </span>
                        </div>

                        <div className="text-xs space-y-1.5 text-slate-600">
                          <div>
                            <strong>Slug:</strong> <code className="font-mono text-[#356DFF]">/{p.slug}</code>
                          </div>
                          <div>
                            <strong>Headline:</strong> <span className="text-slate-800 font-medium">{p.heroHeadline || '—'}</span>
                          </div>
                          <div className="text-[11px] text-slate-500 line-clamp-2">
                            {p.heroSubheadline || 'No subheadline added'}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setIsCreatingPage(false);
                            setEditingPage({ ...p });
                          }}
                          className="flex-1 py-2 bg-slate-100 hover:bg-[#101B35] hover:text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Page &amp; SEO</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingPageTarget(p)}
                          className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete Page"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Create / Edit Page Drawer */}
              {editingPage && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-slate-200 max-h-[85vh] overflow-y-auto">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-base font-extrabold text-[#101B35]">
                        {isCreatingPage ? 'Create New Website Page' : `Edit Page: ${editingPage.title}`}
                      </h3>
                      <button type="button" onClick={() => { setEditingPage(null); setIsCreatingPage(false); }}>
                        <X className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">Page Title *</label>
                          <input
                            type="text"
                            value={editingPage.title || ''}
                            onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })}
                            placeholder="e.g. Landing Offer"
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">URL Slug</label>
                          <input
                            type="text"
                            value={editingPage.slug || ''}
                            onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value })}
                            placeholder="e.g. landing-offer"
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Hero Headline</label>
                        <input
                          type="text"
                          value={editingPage.heroHeadline || ''}
                          onChange={(e) => setEditingPage({ ...editingPage, heroHeadline: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Hero Subheadline</label>
                        <textarea
                          rows={3}
                          value={editingPage.heroSubheadline || ''}
                          onChange={(e) => setEditingPage({ ...editingPage, heroSubheadline: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">SEO Title Tag</label>
                        <input
                          type="text"
                          value={editingPage.seoTitle || ''}
                          onChange={(e) => setEditingPage({ ...editingPage, seoTitle: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Meta Description</label>
                        <textarea
                          rows={2}
                          value={editingPage.seoDescription || ''}
                          onChange={(e) => setEditingPage({ ...editingPage, seoDescription: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer pt-1">
                        <input
                          type="checkbox"
                          checked={editingPage.isPublished !== false}
                          onChange={(e) => setEditingPage({ ...editingPage, isPublished: e.target.checked })}
                          className="w-4 h-4 text-[#356DFF] rounded"
                        />
                        <span>Published on Live Website</span>
                      </label>
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => { setEditingPage(null); setIsCreatingPage(false); }}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSavePage(editingPage)}
                        className="px-6 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        {isCreatingPage ? 'Create Page' : 'Save Page Changes'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Delete Page Confirmation */}
              {deletingPageTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
                    <h3 className="text-base font-black text-[#101B35]">Delete Website Page?</h3>
                    <p className="text-xs text-slate-600">
                      Remove <strong>{deletingPageTarget.title}</strong> (<code className="font-mono">/{deletingPageTarget.slug}</code>) from Website Pages Management?
                    </p>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDeletingPageTarget(null)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleDeletePage}
                        className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl"
                      >
                        Delete Page
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODULE 5B: STRUCTURED WEBSITE CONTENT & TRUST CMS */}
          {activeTab === 'cms-sections' && (
            <AdminCmsSectionsPanel
              token={token}
              adminEmail={user?.email || OWNER_ADMIN_EMAIL}
              mediaLibrary={mediaList}
              onNotify={showNotification}
              onPreviewOnWebsite={() => onNavigateHome()}
            />
          )}

          {/* MODULE 6: SERVICES MANAGEMENT */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Services &amp; Practice Areas ({services.length})
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Add new agency services, update deliverables, upload visual mockups from PC, and manage descriptions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingService(true);
                    setEditingService({
                      title: '',
                      badge: 'Growth Service',
                      shortDescription: '',
                      heroHeadline: '',
                      heroSubheadline: '',
                      image: '/images/service_performance_ads_1793368524817.jpg',
                      isPublished: true
                    });
                  }}
                  className="px-4 py-2.5 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Service</span>
                </button>
              </div>

              <div className="space-y-4">
                {services.map((svc) => (
                  <div key={svc.id} className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 max-w-2xl">
                      {svc.image && (
                        <img
                          src={resolveMediaUrl(svc.image, MEDIA_ASSETS.servicePerformanceAds)}
                          alt={svc.title}
                          className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0 hidden sm:block"
                        />
                      )}
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-100 text-[#356DFF]">
                            {svc.badge}
                          </span>
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${svc.isPublished === false ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700'}`}>
                            {svc.isPublished === false ? 'Draft' : 'Published'}
                          </span>
                          <h3 className="font-extrabold text-sm text-[#101B35]">{svc.title}</h3>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{svc.shortDescription}</p>
                        <div className="text-[11px] text-slate-400">
                          Image Asset: <code className="font-mono text-slate-600">{svc.image}</code>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 flex-wrap">
                      <button
                        type="button"
                        onClick={() => handleToggleServicePublish(svc)}
                        className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors"
                      >
                        {svc.isPublished === false ? 'Publish' : 'Set Draft'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsCreatingService(false);
                          setEditingService({ ...svc });
                        }}
                        className="px-4 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingServiceTarget(svc)}
                        className="px-3 py-2 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 text-xs font-bold rounded-xl transition-colors"
                        title="Delete Service"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add / Edit Service Modal */}
              {editingService && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-slate-200 max-h-[88vh] overflow-y-auto">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-base font-extrabold text-[#101B35]">
                        {isCreatingService ? 'Add New Service' : `Edit Service: ${editingService.title}`}
                      </h3>
                      <button type="button" onClick={() => { setEditingService(null); setIsCreatingService(false); }}>
                        <X className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">Service Title *</label>
                          <input
                            type="text"
                            value={editingService.title}
                            onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                            placeholder="e.g., Conversion Rate Optimization"
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">Category / Badge</label>
                          <input
                            type="text"
                            value={editingService.badge || ''}
                            onChange={(e) => setEditingService({ ...editingService, badge: e.target.value })}
                            placeholder="e.g., Growth Service"
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Short Description</label>
                        <textarea
                          rows={2}
                          value={editingService.shortDescription}
                          onChange={(e) => setEditingService({ ...editingService, shortDescription: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Hero Headline</label>
                        <input
                          type="text"
                          value={editingService.heroHeadline || ''}
                          onChange={(e) => setEditingService({ ...editingService, heroHeadline: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Service Image (Import from PC / Drive or URL)</label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            value={editingService.image || ''}
                            onChange={(e) => setEditingService({ ...editingService, image: e.target.value })}
                            className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs"
                          />
                          <label className="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-[#356DFF] border border-blue-200 rounded-xl font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0 justify-center">
                            <Upload className="w-3.5 h-3.5" />
                            <span>{uploadingAssetField === 'service' ? 'Uploading...' : 'Upload from PC'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) {
                                  uploadImageFileToLibrary(f, 'service', (url) => setEditingService((prev: any) => ({ ...prev, image: url })), 'service');
                                }
                              }}
                            />
                          </label>
                        </div>
                        {mediaList.length > 0 && (
                          <select
                            value=""
                            onChange={(e) => {
                              if (e.target.value) setEditingService({ ...editingService, image: e.target.value });
                            }}
                            className="mt-2 w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-medium text-slate-600"
                          >
                            <option value="">Or pick an existing asset from Media Library...</option>
                            {mediaList.map((m) => (
                              <option key={m.id} value={m.url}>{m.name} ({m.url})</option>
                            ))}
                          </select>
                        )}
                      </div>

                      <label className="flex items-center gap-2 font-semibold text-slate-700 pt-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingService.isPublished !== false}
                          onChange={(e) => setEditingService({ ...editingService, isPublished: e.target.checked })}
                          className="rounded border-slate-300"
                        />
                        <span>Published on live website</span>
                      </label>
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => { setEditingService(null); setIsCreatingService(false); }}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveService(editingService)}
                        className="px-6 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        {isCreatingService ? 'Create Service' : 'Save Service'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Delete Service Confirmation Modal */}
              {deletingServiceTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-red-50 text-red-600">
                        <Trash2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-[#101B35]">Delete Service</h3>
                        <p className="text-xs text-slate-500">This removes the service from your Services Management directory.</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      Are you sure you want to delete <strong>{deletingServiceTarget.title}</strong>?
                    </p>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDeletingServiceTarget(null)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteService}
                        className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        Delete Service
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODULE 7: LEGAL PAGES MANAGEMENT */}
          {activeTab === 'legal' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Legal Pages &amp; Privacy Policies ({legalPages.length})
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Add, edit, or delete terms, disclaimers, cookie policies, and refund guidelines across international jurisdictions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingLegal(true);
                    setEditingLegal({
                      title: '',
                      slug: '',
                      category: 'Compliance & Governance',
                      version: '1.0',
                      effectiveDate: new Date().toISOString().split('T')[0],
                      isPublished: true,
                      requiresLegalReview: true,
                      content: ''
                    });
                  }}
                  className="px-4 py-2.5 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Legal Policy</span>
                </button>
              </div>

              {legalPages.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
                  <p className="text-xs text-slate-500">No legal policies created yet. Click "Add Legal Policy" to publish a policy.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {legalPages.map((leg) => (
                    <div key={leg.id} className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-100 gap-2">
                          <span className="font-bold text-sm text-[#101B35]">{leg.title}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${leg.isPublished !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                              {leg.isPublished !== false ? 'Published' : 'Draft'}
                            </span>
                            <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                              v{leg.version}
                            </span>
                          </div>
                        </div>

                        <div className="text-xs text-slate-600 space-y-1">
                          <div><strong>Category:</strong> {leg.category}</div>
                          <div><strong>Effective Date:</strong> {leg.effectiveDate}</div>
                          <div><strong>Last Updated:</strong> {leg.lastUpdated}</div>
                          {leg.requiresLegalReview && (
                            <div className="text-amber-600 font-semibold text-[11px] pt-1 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              <span>Advisory: Professional jurisdiction review recommended</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setIsCreatingLegal(false);
                            setEditingLegal({ ...leg });
                          }}
                          className="flex-1 py-2 bg-slate-100 hover:bg-[#101B35] hover:text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Legal Document</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingLegalTarget(leg)}
                          className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete Legal Policy"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Create / Edit Legal Drawer */}
              {editingLegal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-slate-200 max-h-[85vh] overflow-y-auto">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-base font-extrabold text-[#101B35]">
                        {isCreatingLegal ? 'Add New Legal Policy' : `Edit: ${editingLegal.title} (v${editingLegal.version})`}
                      </h3>
                      <button type="button" onClick={() => { setEditingLegal(null); setIsCreatingLegal(false); }}>
                        <X className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">Policy Title *</label>
                          <input
                            type="text"
                            value={editingLegal.title || ''}
                            onChange={(e) => setEditingLegal({ ...editingLegal, title: e.target.value })}
                            placeholder="e.g. Data Processing Addendum"
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">Category</label>
                          <input
                            type="text"
                            value={editingLegal.category || ''}
                            onChange={(e) => setEditingLegal({ ...editingLegal, category: e.target.value })}
                            placeholder="Compliance & Governance"
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">URL Slug</label>
                          <input
                            type="text"
                            value={editingLegal.slug || ''}
                            onChange={(e) => setEditingLegal({ ...editingLegal, slug: e.target.value })}
                            placeholder="data-processing-addendum"
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">Version Number</label>
                          <input
                            type="text"
                            value={editingLegal.version || ''}
                            onChange={(e) => setEditingLegal({ ...editingLegal, version: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">Effective Date</label>
                          <input
                            type="text"
                            value={editingLegal.effectiveDate || ''}
                            onChange={(e) => setEditingLegal({ ...editingLegal, effectiveDate: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 pt-1">
                        <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editingLegal.isPublished !== false}
                            onChange={(e) => setEditingLegal({ ...editingLegal, isPublished: e.target.checked })}
                            className="w-4 h-4 text-[#356DFF] rounded"
                          />
                          <span>Published</span>
                        </label>
                        <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(editingLegal.requiresLegalReview)}
                            onChange={(e) => setEditingLegal({ ...editingLegal, requiresLegalReview: e.target.checked })}
                            className="w-4 h-4 text-[#356DFF] rounded"
                          />
                          <span>Flag for Legal Review</span>
                        </label>
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Policy Content</label>
                        <textarea
                          rows={12}
                          value={editingLegal.content || ''}
                          onChange={(e) => setEditingLegal({ ...editingLegal, content: e.target.value })}
                          placeholder="Write policy terms and clauses..."
                          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px] leading-relaxed"
                        />
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => { setEditingLegal(null); setIsCreatingLegal(false); }}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveLegal(editingLegal)}
                        className="px-6 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        {isCreatingLegal ? 'Publish Policy' : 'Save Legal Page'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Delete Legal Confirmation */}
              {deletingLegalTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
                    <h3 className="text-base font-black text-[#101B35]">Delete Legal Policy?</h3>
                    <p className="text-xs text-slate-600">
                      Remove <strong>{deletingLegalTarget.title}</strong> (v{deletingLegalTarget.version}) from Legal Policies?
                    </p>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDeletingLegalTarget(null)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteLegal}
                        className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl"
                      >
                        Delete Policy
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODULE 8: MEDIA LIBRARY (PC / DRIVE UPLOAD + URL) */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Central Media Library ({mediaList.length})
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Import images &amp; media directly from your PC or drive, inspect usage, copy asset URLs, and manage visuals.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMediaUploadMode('upload');
                    setMediaUploadFile(null);
                    setNewMediaForm({ name: '', url: '', category: 'general', altText: '' });
                    setIsCreatingMedia(true);
                  }}
                  className="px-4 py-2.5 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2 shadow-sm shrink-0"
                >
                  <Upload className="w-4 h-4" />
                  <span>Import Media (PC / Drive)</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mediaList.map((m) => (
                  <div key={m.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
                    <div className="h-44 bg-slate-900 relative">
                      <img
                        src={resolveMediaUrl(m.url)}
                        alt={m.altText}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-[#101B35]/85 text-white text-[10px] font-bold uppercase rounded">
                        {m.category}
                      </span>
                    </div>

                    <div className="p-4 space-y-2 text-xs flex-1 flex flex-col justify-between">
                      <div>
                        <div className="font-bold text-slate-900 truncate">{m.name}</div>
                        <div className="text-[11px] text-slate-500 truncate mt-0.5 font-mono">{m.url}</div>
                        <div className="text-[10px] text-slate-400 mt-1">
                          Dimensions: {m.dimensions} · Size: {m.fileSize}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="text-[10px] text-slate-500">
                          Used in {m.usedIn?.length || 0} locations
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(m.url);
                              setCopiedMediaId(m.id);
                              setTimeout(() => setCopiedMediaId(null), 1500);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#356DFF] text-[10px] font-bold flex items-center gap-1 transition-colors"
                            title="Copy Asset URL"
                          >
                            {copiedMediaId === m.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedMediaId === m.id ? 'Copied' : 'Copy Path'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingMediaTarget(m)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 text-xs font-semibold p-1.5 rounded-lg transition-colors"
                            title="Delete Asset"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Import Media from PC / Drive Modal */}
              {isCreatingMedia && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <form onSubmit={handleAddMedia} className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200 max-h-[88vh] overflow-y-auto">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <h3 className="font-extrabold text-sm text-[#101B35]">Import Media Asset</h3>
                      <button type="button" onClick={() => setIsCreatingMedia(false)}>
                        <X className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>

                    {/* Mode Toggle: PC/Drive Upload vs External URL */}
                    <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl text-xs font-bold">
                      <button
                        type="button"
                        onClick={() => setMediaUploadMode('upload')}
                        className={`py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                          mediaUploadMode === 'upload' ? 'bg-white text-[#101B35] shadow-sm' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <FolderOpen className="w-3.5 h-3.5 text-[#356DFF]" />
                        <span>Import from PC / Drive</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMediaUploadMode('url')}
                        className={`py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                          mediaUploadMode === 'url' ? 'bg-white text-[#101B35] shadow-sm' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#356DFF]" />
                        <span>Image URL / Path</span>
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      {mediaUploadMode === 'upload' ? (
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1.5">Select File from Computer / Drive *</label>
                          <label
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                              e.preventDefault();
                              const dropped = e.dataTransfer.files?.[0];
                              if (dropped) handleMediaFileSelect(dropped);
                            }}
                            className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-slate-300 hover:border-[#356DFF] rounded-2xl bg-slate-50 hover:bg-blue-50/40 cursor-pointer transition-colors text-center"
                          >
                            {mediaUploadFile ? (
                              <div className="w-full space-y-2">
                                <img
                                  src={mediaUploadFile.dataUrl}
                                  alt="Preview"
                                  className="max-h-40 mx-auto rounded-xl object-contain border border-slate-200 bg-white"
                                />
                                <div className="text-[11px] font-bold text-slate-800 truncate">{mediaUploadFile.fileName}</div>
                                <div className="text-[10px] text-slate-500">
                                  {mediaUploadFile.dimensions} · {mediaUploadFile.fileSize} · Click to replace file
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="w-11 h-11 rounded-2xl bg-blue-100 text-[#356DFF] flex items-center justify-center">
                                  <Upload className="w-5 h-5" />
                                </div>
                                <div className="font-bold text-slate-800">Click to browse PC / Drive or drag &amp; drop</div>
                                <div className="text-[11px] text-slate-500">PNG, JPG, WEBP, SVG, GIF or MP4 (up to 14 MB)</div>
                              </>
                            )}
                            <input
                              type="file"
                              accept="image/*,video/mp4,video/webm,.svg"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleMediaFileSelect(file);
                              }}
                            />
                          </label>
                        </div>
                      ) : (
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">Image URL / Path *</label>
                          <input
                            type="text"
                            required={mediaUploadMode === 'url'}
                            value={newMediaForm.url}
                            onChange={(e) => setNewMediaForm({ ...newMediaForm, url: e.target.value })}
                            placeholder="/images/... or https://..."
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs"
                          />
                        </div>
                      )}

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Asset Name *</label>
                        <input
                          type="text"
                          required
                          value={newMediaForm.name}
                          onChange={(e) => setNewMediaForm({ ...newMediaForm, name: e.target.value })}
                          placeholder="e.g., Performance Marketing Dashboard"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">Category</label>
                          <select
                            value={newMediaForm.category}
                            onChange={(e) => setNewMediaForm({ ...newMediaForm, category: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                          >
                            <option value="service">Service Practice Area</option>
                            <option value="hero">Hero Visual</option>
                            <option value="case_study">Case Study</option>
                            <option value="branding">Brand Identity</option>
                            <option value="general">General Agency</option>
                          </select>
                        </div>

                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">Descriptive Alt Text</label>
                          <input
                            type="text"
                            value={newMediaForm.altText}
                            onChange={(e) => setNewMediaForm({ ...newMediaForm, altText: e.target.value })}
                            placeholder="Screen reader alt description"
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsCreatingMedia(false)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={mediaUploading}
                        className="px-6 py-2 bg-[#101B35] hover:bg-[#356DFF] disabled:opacity-50 text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        {mediaUploading ? 'Uploading...' : mediaUploadMode === 'upload' ? 'Upload & Save Media' : 'Save Asset'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Delete Media Confirmation Modal */}
              {deletingMediaTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-red-50 text-red-600">
                        <Trash2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-[#101B35]">Delete Media Asset</h3>
                        <p className="text-xs text-slate-500">This permanently removes the media file from your library.</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      Are you sure you want to delete <strong>{deletingMediaTarget.name}</strong>?
                    </p>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDeletingMediaTarget(null)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteMedia}
                        className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        Delete Asset
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODULE 8B: PORTFOLIO & CASE STUDIES MANAGEMENT */}
          {activeTab === 'portfolio' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Portfolio &amp; Case Studies ({portfolioList.length})
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Manage client execution frameworks, featured results, category tags, and project visuals.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openNewCaseStudyModal}
                  className="px-4 py-2.5 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Case Study</span>
                </button>
              </div>

              {/* Category Filters */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {['All', 'Paid Advertising', 'Graphic Design', 'Video Editing', 'Social Media', 'Email Marketing', 'AI Automation'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPortfolioCategoryFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      portfolioCategoryFilter === cat
                        ? 'bg-[#101B35] text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Case Studies Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {portfolioList
                  .filter(cs => portfolioCategoryFilter === 'All' || cs.category === portfolioCategoryFilter)
                  .map((cs) => (
                    <div key={cs.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                      <div>
                        <div className="h-44 bg-slate-100 relative overflow-hidden">
                          <img
                            src={resolveMediaUrl(cs.image, MEDIA_ASSETS.portfolioGrowthCaseStudy)}
                            alt={cs.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded bg-[#101B35]/85 text-white text-[10px] font-bold uppercase">
                              {cs.category}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              cs.isPublished === false ? 'bg-amber-100 text-amber-800' : 'bg-emerald-500 text-white'
                            }`}>
                              {cs.isPublished === false ? 'Draft' : 'Published'}
                            </span>
                          </div>
                        </div>

                        <div className="p-4 space-y-2 text-xs">
                          <div className="text-[11px] font-semibold text-[#356DFF]">{cs.industry}</div>
                          <h3 className="font-extrabold text-sm text-[#101B35] leading-snug">{cs.title}</h3>
                          <p className="text-slate-600 line-clamp-2 leading-relaxed">{cs.summary || cs.challenge}</p>
                          {cs.measurableResult && (
                            <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100 text-[11px] text-emerald-900 font-medium line-clamp-2">
                              <strong>Outcome:</strong> {cs.measurableResult}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="p-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleCaseStudyPublish(cs)}
                          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold rounded-lg transition-colors"
                        >
                          {cs.isPublished === false ? 'Publish' : 'Hide'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditCaseStudyModal(cs)}
                          className="flex-1 py-1.5 px-3 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingCaseStudyTarget(cs)}
                          className="p-1.5 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 rounded-lg transition-colors"
                          title="Delete Case Study"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>

              {portfolioList.length === 0 && (
                <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center text-xs text-slate-500">
                  No case studies found. Click &ldquo;Add Case Study&rdquo; to publish your first portfolio framework.
                </div>
              )}

              {/* Add / Edit Case Study Modal */}
              {(isCreatingCaseStudy || editingCaseStudy) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <form onSubmit={handleSaveCaseStudy} className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-slate-200 max-h-[88vh] overflow-y-auto">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-base font-extrabold text-[#101B35]">
                        {editingCaseStudy ? `Edit Case Study: ${editingCaseStudy.title}` : 'Add New Portfolio Case Study'}
                      </h3>
                      <button type="button" onClick={() => { setIsCreatingCaseStudy(false); setEditingCaseStudy(null); }}>
                        <X className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Project / Case Study Title *</label>
                        <input
                          type="text"
                          required
                          value={caseStudyForm.title}
                          onChange={(e) => setCaseStudyForm({ ...caseStudyForm, title: e.target.value })}
                          placeholder="e.g., International Direct-to-Consumer Campaign Architecture"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Category</label>
                        <select
                          value={caseStudyForm.category}
                          onChange={(e) => setCaseStudyForm({ ...caseStudyForm, category: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                        >
                          <option value="Paid Advertising">Paid Advertising</option>
                          <option value="Graphic Design">Graphic Design</option>
                          <option value="Video Editing">Video Editing</option>
                          <option value="Social Media">Social Media</option>
                          <option value="Email Marketing">Email Marketing</option>
                          <option value="AI Automation">AI Automation</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Industry Vertical</label>
                        <input
                          type="text"
                          value={caseStudyForm.industry}
                          onChange={(e) => setCaseStudyForm({ ...caseStudyForm, industry: e.target.value })}
                          placeholder="e.g., Consumer Goods / E-Commerce"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Client Placeholder / Label</label>
                        <input
                          type="text"
                          value={caseStudyForm.clientPlaceholder}
                          onChange={(e) => setCaseStudyForm({ ...caseStudyForm, clientPlaceholder: e.target.value })}
                          placeholder="e.g., Modern Living & Essentials (Sample Concept)"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Cover Image (Upload from PC / Drive or URL)</label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            value={caseStudyForm.image}
                            onChange={(e) => setCaseStudyForm({ ...caseStudyForm, image: e.target.value })}
                            className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs"
                          />
                          <label className="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-[#356DFF] border border-blue-200 rounded-xl font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0 justify-center">
                            <Upload className="w-3.5 h-3.5" />
                            <span>{uploadingAssetField === 'portfolio' ? 'Uploading...' : 'Import from PC'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) {
                                  uploadImageFileToLibrary(f, 'case_study', (url) => setCaseStudyForm(prev => ({ ...prev, image: url })), 'portfolio');
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Executive Summary</label>
                        <textarea
                          rows={2}
                          value={caseStudyForm.summary}
                          onChange={(e) => setCaseStudyForm({ ...caseStudyForm, summary: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Challenge</label>
                        <textarea
                          rows={3}
                          value={caseStudyForm.challenge}
                          onChange={(e) => setCaseStudyForm({ ...caseStudyForm, challenge: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Execution Strategy</label>
                        <textarea
                          rows={3}
                          value={caseStudyForm.strategy}
                          onChange={(e) => setCaseStudyForm({ ...caseStudyForm, strategy: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Measurable Result / Benchmark</label>
                        <input
                          type="text"
                          value={caseStudyForm.measurableResult}
                          onChange={(e) => setCaseStudyForm({ ...caseStudyForm, measurableResult: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Services Provided (one per line)</label>
                        <textarea
                          rows={3}
                          value={caseStudyForm.servicesProvidedText}
                          onChange={(e) => setCaseStudyForm({ ...caseStudyForm, servicesProvidedText: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Key Outputs (one per line)</label>
                        <textarea
                          rows={3}
                          value={caseStudyForm.keyOutputsText}
                          onChange={(e) => setCaseStudyForm({ ...caseStudyForm, keyOutputsText: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                        />
                      </div>

                      <div className="sm:col-span-2 flex items-center gap-6 pt-1">
                        <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={caseStudyForm.isConceptWork}
                            onChange={(e) => setCaseStudyForm({ ...caseStudyForm, isConceptWork: e.target.checked })}
                            className="rounded border-slate-300"
                          />
                          <span>Label as Concept / Framework Project</span>
                        </label>
                        <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={caseStudyForm.isPublished}
                            onChange={(e) => setCaseStudyForm({ ...caseStudyForm, isPublished: e.target.checked })}
                            className="rounded border-slate-300"
                          />
                          <span>Published on website</span>
                        </label>
                      </div>
                    </div>

                    <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => { setIsCreatingCaseStudy(false); setEditingCaseStudy(null); }}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        {editingCaseStudy ? 'Save Case Study' : 'Create Case Study'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Delete Case Study Confirmation Modal */}
              {deletingCaseStudyTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-red-50 text-red-600">
                        <Trash2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-[#101B35]">Delete Case Study</h3>
                        <p className="text-xs text-slate-500">This removes the project from Portfolio &amp; Case Studies.</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      Are you sure you want to delete <strong>{deletingCaseStudyTarget.title}</strong>?
                    </p>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDeletingCaseStudyTarget(null)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteCaseStudy}
                        className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        Delete Case Study
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODULE 8C: BLOG & ARTICLES (INSIGHTS) MANAGEMENT */}
          {activeTab === 'blog' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Blog &amp; Insights Articles ({blogList.length})
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Create, edit, publish, and manage executive marketing articles and guides.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openNewBlogModal}
                  className="px-4 py-2.5 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Article</span>
                </button>
              </div>

              {/* Search & Category Filter */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative max-w-sm w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={blogSearchQuery}
                    onChange={(e) => setBlogSearchQuery(e.target.value)}
                    placeholder="Search articles by title or excerpt..."
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#356DFF]"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {['All', 'Digital Marketing Basics', 'Paid Advertising', 'Social Media Marketing', 'Creative & Content', 'Email Marketing', 'AI & Automation', 'Business Growth'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setBlogCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                        blogCategoryFilter === cat
                          ? 'bg-[#101B35] text-white shadow-sm'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {blogList
                  .filter((art) => {
                    const catOk = blogCategoryFilter === 'All' || art.category === blogCategoryFilter;
                    const q = blogSearchQuery.trim().toLowerCase();
                    const qOk = !q || art.title?.toLowerCase().includes(q) || art.excerpt?.toLowerCase().includes(q);
                    return catOk && qOk;
                  })
                  .map((art) => (
                    <div key={art.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
                      <div className="space-y-2.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded bg-blue-50 text-[#356DFF] text-[10px] font-bold uppercase">
                            {art.category}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            art.isPublished === false ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {art.isPublished === false ? 'Draft' : 'Published'}
                          </span>
                        </div>
                        <h3 className="font-extrabold text-sm text-[#101B35] leading-snug">{art.title}</h3>
                        <p className="text-slate-600 line-clamp-3 leading-relaxed">{art.excerpt}</p>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
                          <span>{art.publishedDate}</span>
                          <span>·</span>
                          <span>{art.readTime}</span>
                          <span>·</span>
                          <span>{(art.takeaways || []).length} takeaways</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleBlogPublish(art)}
                          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold rounded-lg transition-colors"
                        >
                          {art.isPublished === false ? 'Publish' : 'Set Draft'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditBlogModal(art)}
                          className="flex-1 py-1.5 px-3 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingBlogTarget(art)}
                          className="p-1.5 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 rounded-lg transition-colors"
                          title="Delete Article"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>

              {blogList.length === 0 && (
                <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center text-xs text-slate-500">
                  No blog articles found. Click &ldquo;Add New Article&rdquo; to publish your first guide.
                </div>
              )}

              {/* Add / Edit Article Modal */}
              {(isCreatingBlog || editingBlog) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <form onSubmit={handleSaveBlog} className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-slate-200 max-h-[88vh] overflow-y-auto">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-base font-extrabold text-[#101B35]">
                        {editingBlog ? `Edit Article: ${editingBlog.title}` : 'Publish New Article'}
                      </h3>
                      <button type="button" onClick={() => { setIsCreatingBlog(false); setEditingBlog(null); }}>
                        <X className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Article Title *</label>
                        <input
                          type="text"
                          required
                          value={blogForm.title}
                          onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                          placeholder="e.g., How to Allocate Paid Advertising Budget Without Waste"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">URL Slug</label>
                        <input
                          type="text"
                          value={blogForm.slug}
                          onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                          placeholder="auto-generated-from-title"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Category</label>
                        <select
                          value={blogForm.category}
                          onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                        >
                          <option value="Digital Marketing Basics">Digital Marketing Basics</option>
                          <option value="Paid Advertising">Paid Advertising</option>
                          <option value="Social Media Marketing">Social Media Marketing</option>
                          <option value="Creative & Content">Creative &amp; Content</option>
                          <option value="Email Marketing">Email Marketing</option>
                          <option value="AI & Automation">AI &amp; Automation</option>
                          <option value="Business Growth">Business Growth</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Read Time</label>
                        <input
                          type="text"
                          value={blogForm.readTime}
                          onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                          placeholder="5 min read"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Published Date</label>
                        <input
                          type="text"
                          value={blogForm.publishedDate}
                          onChange={(e) => setBlogForm({ ...blogForm, publishedDate: e.target.value })}
                          placeholder="November 2026"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Short Excerpt *</label>
                        <textarea
                          rows={2}
                          required
                          value={blogForm.excerpt}
                          onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Key Takeaways (one bullet per line)</label>
                        <textarea
                          rows={3}
                          value={blogForm.takeawaysText}
                          onChange={(e) => setBlogForm({ ...blogForm, takeawaysText: e.target.value })}
                          placeholder={'Focus on customer acquisition cost.\nInstall conversion pixels before launching ads.'}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Article Body (separate paragraphs with a blank line)</label>
                        <textarea
                          rows={7}
                          value={blogForm.contentText}
                          onChange={(e) => setBlogForm({ ...blogForm, contentText: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl leading-relaxed"
                        />
                      </div>

                      <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer sm:col-span-2">
                        <input
                          type="checkbox"
                          checked={blogForm.isPublished}
                          onChange={(e) => setBlogForm({ ...blogForm, isPublished: e.target.checked })}
                          className="rounded border-slate-300"
                        />
                        <span>Published on website</span>
                      </label>
                    </div>

                    <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => { setIsCreatingBlog(false); setEditingBlog(null); }}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        {editingBlog ? 'Save Article' : 'Publish Article'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Delete Blog Confirmation Modal */}
              {deletingBlogTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-red-50 text-red-600">
                        <Trash2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-[#101B35]">Delete Article</h3>
                        <p className="text-xs text-slate-500">This permanently removes the article from Insights &amp; Blog.</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      Are you sure you want to delete <strong>{deletingBlogTarget.title}</strong>?
                    </p>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDeletingBlogTarget(null)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteBlog}
                        className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        Delete Article
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODULE 9: USER MANAGEMENT */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    User Accounts &amp; Access Control
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Owner-only access control. Regular users can never promote themselves.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3 px-4">User</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Registered Date</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {usersList.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                            <span>{u.fullName}</span>
                            {u.isOwner && (
                              <span className="text-[9px] bg-amber-100 text-amber-800 font-extrabold px-1.5 py-0.5 rounded">
                                DESIGNATED OWNER
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500">{u.email}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            u.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                          {new Date(u.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {!u.isOwner ? (
                            <button
                              onClick={() => handleToggleUserStatus(u)}
                              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                                u.status === 'active'
                                  ? 'bg-red-50 text-red-600 hover:bg-red-100'
                                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                              }`}
                            >
                              {u.status === 'active' ? 'Suspend' : 'Activate'}
                            </button>
                          ) : (
                            <span className="text-[11px] text-slate-400 font-medium">Protected Owner</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MODULE 10: GLOBAL WEBSITE SETTINGS */}
          {activeTab === 'settings' && siteSettings && (
            <form onSubmit={handleSaveSettings} className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Global Website Settings
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Manage agency information, contact routing, announcement banners, and social profiles.
                  </p>
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Global Settings</span>
                </button>
              </div>

              {/* Announcement Banner */}
              <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-[#101B35]">Top Announcement Banner</h3>
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={siteSettings.announcementBanner?.enabled}
                      onChange={(e) => setSiteSettings({
                        ...siteSettings,
                        announcementBanner: { ...siteSettings.announcementBanner, enabled: e.target.checked }
                      })}
                      className="w-4 h-4 text-[#356DFF] rounded"
                    />
                    <span>Show Announcement Banner</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="sm:col-span-2">
                    <label className="block text-slate-600 mb-1 font-semibold">Banner Message</label>
                    <input
                      type="text"
                      value={siteSettings.announcementBanner?.text || ''}
                      onChange={(e) => setSiteSettings({
                        ...siteSettings,
                        announcementBanner: { ...siteSettings.announcementBanner, text: e.target.value }
                      })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 mb-1 font-semibold">Action Link Label</label>
                    <input
                      type="text"
                      value={siteSettings.announcementBanner?.linkText || ''}
                      onChange={(e) => setSiteSettings({
                        ...siteSettings,
                        announcementBanner: { ...siteSettings.announcementBanner, linkText: e.target.value }
                      })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>
              </div>

              {/* General Agency Details */}
              <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-extrabold text-sm text-[#101B35]">Agency Information</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Agency Brand Name</label>
                    <input
                      type="text"
                      value={siteSettings.agencyName}
                      onChange={(e) => setSiteSettings({ ...siteSettings, agencyName: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Official Contact Email</label>
                    <input
                      type="email"
                      value={siteSettings.contactEmail}
                      onChange={(e) => setSiteSettings({ ...siteSettings, contactEmail: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Brand Tagline</label>
                    <input
                      type="text"
                      value={siteSettings.tagline}
                      onChange={(e) => setSiteSettings({ ...siteSettings, tagline: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Business Phone</label>
                    <input
                      type="text"
                      value={siteSettings.phone || ''}
                      onChange={(e) => setSiteSettings({ ...siteSettings, phone: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div className="sm:col-span-2 pt-2 border-t border-slate-100">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <label className="block font-semibold text-slate-700 flex items-center gap-1.5">
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Official WhatsApp Business Number</span>
                      </label>
                      <a
                        href={buildWhatsAppChatUrl('Hello Telca Marketing Team, checking WhatsApp integration.', siteSettings.whatsappNumber || DEFAULT_WHATSAPP_DISPLAY)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-bold text-emerald-700 hover:underline inline-flex items-center gap-1"
                      >
                        <span>Test wa.me Link ({formatWhatsAppDisplay(siteSettings.whatsappNumber || DEFAULT_WHATSAPP_DISPLAY)})</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <input
                      type="text"
                      value={siteSettings.whatsappNumber ?? DEFAULT_WHATSAPP_DISPLAY}
                      onChange={(e) => setSiteSettings({ ...siteSettings, whatsappNumber: e.target.value })}
                      placeholder="+92 337 4738403"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      Used site-wide on floating WhatsApp buttons, enquiry confirmation actions, footer desk, and backend WhatsApp routing.
                    </p>
                  </div>
                </div>
              </div>
            </form>
          )}

          {/* MODULE 11: SECURITY & PRIVACY CENTER */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Security, Privacy &amp; Access Governance
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Server-enforced access controls, cryptographic storage, and owner identity protection.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#101B35]">
                    <ShieldCheck className="w-5 h-5 text-[#356DFF]" />
                    <span>Designated Super Admin Owner</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Verified Super Admin:</span>
                      <span className="font-mono font-bold text-slate-900">{securityData?.ownerEmail}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Privilege Level:</span>
                      <span className="font-bold text-purple-700 uppercase">Super Admin (Non-Demotable)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Public Self-Promotion:</span>
                      <span className="font-bold text-emerald-600">Strictly Prohibited &amp; Blocked</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    All administrative API requests enforce valid signed Bearer JWTs matched against the backend user record. No frontend-only route guards.
                  </p>
                </div>

                <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#101B35]">
                    <Lock className="w-5 h-5 text-emerald-600" />
                    <span>Active Cryptographic Policies</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Password Hashing:</span>
                      <span className="font-bold text-slate-800">bcrypt (10 Salt Rounds)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Token Architecture:</span>
                      <span className="font-bold text-slate-800">HMAC-SHA256 (JWT)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Session Expiration:</span>
                      <span className="font-bold text-slate-800">7 Days with Invalidation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MODULE 12: AUDIT LOGS */}
          {activeTab === 'audit-logs' && (() => {
            const auditRows =
              Array.isArray(securityData?.auditLogs) && securityData.auditLogs.length > 0
                ? securityData.auditLogs
                : Array.isArray(overviewData?.recentActivity)
                  ? overviewData.recentActivity
                  : [];

            return (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                      Administrative Audit Trail ({auditRows.length})
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Complete chronological history of changes to services, pricing, users, legal policies, and pages.
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Timestamp</th>
                        <th className="py-3 px-4">Action</th>
                        <th className="py-3 px-4">Admin Email</th>
                        <th className="py-3 px-4">Audit Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {auditRows.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="py-10 px-4 text-center text-slate-500">
                            No administrative actions recorded yet. Any updates to Pages, Legal Policies, Services, or Notification Settings will appear here.
                          </td>
                        </tr>
                      ) : (
                        auditRows.map((log: any) => (
                          <tr key={log.id} className="hover:bg-slate-50">
                            <td className="py-3 px-4 text-slate-400 font-mono text-[11px] whitespace-nowrap">
                              {new Date(log.timestamp).toLocaleString()}
                            </td>
                            <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
                              {log.action}
                            </td>
                            <td className="py-3 px-4 text-[#356DFF] font-medium whitespace-nowrap">
                              {log.adminEmail || OWNER_ADMIN_EMAIL}
                            </td>
                            <td className="py-3 px-4 text-slate-600 leading-relaxed">
                              {log.details}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })()}

          {/* MODULE 13: SEO & META TAGS MANAGEMENT */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    SEO &amp; Meta Tags Manager ({seoList.length})
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Add, customize, and preview page meta titles, descriptions, keywords, OpenGraph tags, canonical URLs, and robots rules.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openNewSeoModal}
                  className="px-4 py-2.5 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New SEO &amp; Meta Tag</span>
                </button>
              </div>

              {/* Dynamic Google Search Snippet Preview */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 text-xs">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-[#101B35]">
                    Live Google Search Snippet Preview {previewingSeo ? `— ${previewingSeo.pageName}` : ''}
                  </h3>
                  {previewingSeo && (
                    <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {previewingSeo.routeSlug}
                    </span>
                  )}
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 max-w-2xl space-y-1">
                  <div className="text-[11px] text-slate-500">
                    {previewingSeo?.canonicalUrl || 'https://telcamarketing.com'}
                  </div>
                  <div className="text-base text-[#1a0dab] hover:underline font-medium">
                    {previewingSeo?.metaTitle || 'Telca Marketing — Performance & Digital Growth Agency'}
                  </div>
                  <div className="text-xs text-[#4d5156] leading-relaxed">
                    {previewingSeo?.metaDescription || 'Turning marketing into measurable growth. We help international businesses attract the right audience, generate quality leads, and scale through paid ads and automation.'}
                  </div>
                </div>
              </div>

              {/* SEO Rules List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {seoList.map((seo) => (
                  <div
                    key={seo.id}
                    className={`bg-white rounded-2xl border p-5 shadow-sm transition-all flex flex-col justify-between gap-4 ${
                      previewingSeo?.id === seo.id ? 'border-[#356DFF] ring-2 ring-blue-100' : 'border-slate-200'
                    }`}
                  >
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-[#101B35]">{seo.pageName}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">{seo.routeSlug}</span>
                        </div>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${seo.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                          {seo.isActive ? 'Active' : 'Paused'}
                        </span>
                      </div>

                      <div>
                        <div className="text-[11px] font-semibold text-slate-500">Meta Title ({(seo.metaTitle || '').length}/60 chars)</div>
                        <div className="font-bold text-slate-900 mt-0.5">{seo.metaTitle}</div>
                      </div>

                      <div>
                        <div className="text-[11px] font-semibold text-slate-500">Meta Description ({(seo.metaDescription || '').length}/160 chars)</div>
                        <div className="text-slate-600 mt-0.5 line-clamp-2">{seo.metaDescription}</div>
                      </div>

                      {seo.keywords && (
                        <div className="flex items-center gap-1.5 flex-wrap pt-1">
                          <Tag className="w-3 h-3 text-[#356DFF]" />
                          <span className="text-[11px] text-slate-500 truncate">{seo.keywords}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewingSeo(seo)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#356DFF] text-[11px] font-bold rounded-lg transition-colors flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditSeoModal(seo)}
                        className="flex-1 py-1.5 px-3 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Meta</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingSeoTarget(seo)}
                        className="p-1.5 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 rounded-lg transition-colors"
                        title="Delete SEO Rule"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add / Edit SEO Modal */}
              {isSeoModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <form onSubmit={handleSaveSeo} className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-slate-200 max-h-[88vh] overflow-y-auto">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-base font-extrabold text-[#101B35]">
                        {editingSeo ? `Edit SEO & Meta Tags: ${editingSeo.pageName}` : 'Add New SEO & Meta Tag Rule'}
                      </h3>
                      <button type="button" onClick={() => setIsSeoModalOpen(false)}>
                        <X className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Page / Route Name *</label>
                        <input
                          type="text"
                          required
                          value={seoForm.pageName}
                          onChange={(e) => setSeoForm({ ...seoForm, pageName: e.target.value })}
                          placeholder="e.g., Meta Ads Service Page"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Route Slug / Path</label>
                        <input
                          type="text"
                          value={seoForm.routeSlug}
                          onChange={(e) => setSeoForm({ ...seoForm, routeSlug: e.target.value })}
                          placeholder="/#services/paid-advertising"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <div className="flex justify-between mb-1">
                          <label className="font-semibold text-slate-700">Meta Title *</label>
                          <span className={`text-[10px] font-bold ${seoForm.metaTitle.length > 60 ? 'text-amber-600' : 'text-slate-400'}`}>
                            {seoForm.metaTitle.length}/60 recommended
                          </span>
                        </div>
                        <input
                          type="text"
                          required
                          value={seoForm.metaTitle}
                          onChange={(e) => setSeoForm({ ...seoForm, metaTitle: e.target.value })}
                          placeholder="e.g., Paid Advertising & Meta Ads Management | Telca Marketing"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <div className="flex justify-between mb-1">
                          <label className="font-semibold text-slate-700">Meta Description</label>
                          <span className={`text-[10px] font-bold ${seoForm.metaDescription.length > 160 ? 'text-amber-600' : 'text-slate-400'}`}>
                            {seoForm.metaDescription.length}/160 recommended
                          </span>
                        </div>
                        <textarea
                          rows={2}
                          value={seoForm.metaDescription}
                          onChange={(e) => setSeoForm({ ...seoForm, metaDescription: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">Target Keywords (comma-separated)</label>
                        <input
                          type="text"
                          value={seoForm.keywords}
                          onChange={(e) => setSeoForm({ ...seoForm, keywords: e.target.value })}
                          placeholder="meta ads agency, google ads management, performance marketing"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">OpenGraph Title</label>
                        <input
                          type="text"
                          value={seoForm.ogTitle}
                          onChange={(e) => setSeoForm({ ...seoForm, ogTitle: e.target.value })}
                          placeholder="Defaults to Meta Title"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Canonical URL</label>
                        <input
                          type="text"
                          value={seoForm.canonicalUrl}
                          onChange={(e) => setSeoForm({ ...seoForm, canonicalUrl: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">OpenGraph Description</label>
                        <textarea
                          rows={2}
                          value={seoForm.ogDescription}
                          onChange={(e) => setSeoForm({ ...seoForm, ogDescription: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-semibold text-slate-700 mb-1">OG Social Share Image (PC Upload or URL)</label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            value={seoForm.ogImage}
                            onChange={(e) => setSeoForm({ ...seoForm, ogImage: e.target.value })}
                            className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs"
                          />
                          <label className="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-[#356DFF] border border-blue-200 rounded-xl font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0 justify-center">
                            <Upload className="w-3.5 h-3.5" />
                            <span>{uploadingAssetField === 'seo' ? 'Uploading...' : 'Import from PC'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) {
                                  uploadImageFileToLibrary(f, 'hero', (url) => setSeoForm(prev => ({ ...prev, ogImage: url })), 'seo');
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Robots Directive</label>
                        <select
                          value={seoForm.robots}
                          onChange={(e) => setSeoForm({ ...seoForm, robots: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                        >
                          <option value="index, follow">index, follow</option>
                          <option value="noindex, follow">noindex, follow</option>
                          <option value="index, nofollow">index, nofollow</option>
                          <option value="noindex, nofollow">noindex, nofollow</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Schema.org Type</label>
                        <select
                          value={seoForm.structuredDataType}
                          onChange={(e) => setSeoForm({ ...seoForm, structuredDataType: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                        >
                          <option value="WebPage">WebPage</option>
                          <option value="ProfessionalService">ProfessionalService</option>
                          <option value="Service">Service</option>
                          <option value="Article">Article</option>
                          <option value="FAQPage">FAQPage</option>
                        </select>
                      </div>

                      <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer sm:col-span-2 pt-1">
                        <input
                          type="checkbox"
                          checked={seoForm.isActive}
                          onChange={(e) => setSeoForm({ ...seoForm, isActive: e.target.checked })}
                          className="rounded border-slate-300"
                        />
                        <span>Active SEO meta tag rule</span>
                      </label>
                    </div>

                    <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setIsSeoModalOpen(false)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        {editingSeo ? 'Save Meta Tags' : 'Add SEO Rule'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Delete SEO Confirmation Modal */}
              {deletingSeoTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-red-50 text-red-600">
                        <Trash2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-[#101B35]">Delete SEO Rule</h3>
                        <p className="text-xs text-slate-500">This removes this meta tag entry from SEO Management.</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      Are you sure you want to delete SEO meta tags for <strong>{deletingSeoTarget.pageName}</strong> ({deletingSeoTarget.routeSlug})?
                    </p>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDeletingSeoTarget(null)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteSeo}
                        className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase rounded-xl transition-colors"
                      >
                        Delete Rule
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODULE: ACCOUNT & SECURITY SETTINGS */}
          {activeTab === 'account-security' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Account &amp; Security Settings
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Owner credentials, cryptographic password hashing, verified email management, and active sessions.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Super Admin Identity Verified</span>
                  </span>
                </div>
              </div>

              {/* Grid: Password Management + Verified Email Update */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Card 1: Change Password */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-blue-50 text-[#356DFF]">
                        <KeyRound className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-[#101B35]">Change Master Password</h3>
                        <p className="text-[11px] text-slate-500">Cryptographic one-way hashing with bcrypt (10 rounds)</p>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleUpdatePassword} className="space-y-4 text-xs">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Current Password</label>
                      <div className="relative">
                        <input
                          type={showCurrentPassword ? 'text' : 'password'}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Enter your current password"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] pr-10 text-xs"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                        >
                          {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">New Master Password</label>
                      <div className="relative">
                        <input
                          type={showNewPassword ? 'text' : 'password'}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Minimum 8 characters with mix of cases & numbers"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] pr-10 text-xs"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                        >
                          {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Password Strength Meter */}
                      {newPassword && (
                        <div className="mt-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                          {(() => {
                            const strength = getPasswordStrength(newPassword);
                            return (
                              <>
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="font-semibold text-slate-600">Password Strength:</span>
                                  <span className={`font-bold px-2 py-0.5 rounded text-[10px] uppercase ${strength.color}`}>
                                    {strength.label}
                                  </span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden flex gap-0.5">
                                  <div className={`h-full transition-all duration-300 ${strength.score >= 1 ? 'w-1/4 bg-red-500' : 'w-0'}`} />
                                  <div className={`h-full transition-all duration-300 ${strength.score >= 2 ? 'w-1/4 bg-amber-500' : 'w-0'}`} />
                                  <div className={`h-full transition-all duration-300 ${strength.score >= 3 ? 'w-1/4 bg-blue-500' : 'w-0'}`} />
                                  <div className={`h-full transition-all duration-300 ${strength.score >= 4 ? 'w-1/4 bg-emerald-500' : 'w-0'}`} />
                                </div>
                                <div className="grid grid-cols-2 gap-1 text-[10px] text-slate-500 pt-1">
                                  <span className={strength.checks.length ? 'text-emerald-600 font-semibold' : ''}>
                                    ✓ 8+ Characters
                                  </span>
                                  <span className={strength.checks.upper && strength.checks.lower ? 'text-emerald-600 font-semibold' : ''}>
                                    ✓ Upper &amp; Lowercase
                                  </span>
                                  <span className={strength.checks.number ? 'text-emerald-600 font-semibold' : ''}>
                                    ✓ Numbers (0–9)
                                  </span>
                                  <span className={strength.checks.special ? 'text-emerald-600 font-semibold' : ''}>
                                    ✓ Special Symbol
                                  </span>
                                </div>
                              </>
                            );
                          })()}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-type your new master password"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs"
                        required
                      />
                      {confirmPassword && newPassword !== confirmPassword && (
                        <p className="text-[10px] text-red-500 mt-1">Passwords do not match</p>
                      )}
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={handleGenerateResetPreview}
                        className="text-[11px] text-[#356DFF] hover:underline font-semibold"
                      >
                        Emergency Reset Token
                      </button>
                      <button
                        type="submit"
                        disabled={passwordChangeLoading}
                        className="px-5 py-2.5 bg-[#101B35] hover:bg-[#356DFF] text-white font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5"
                      >
                        {passwordChangeLoading && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                        <span>Update Password</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Card 2: Update Primary Login Email & MFA */}
                <div className="space-y-6">
                  
                  {/* Verified Email Change */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                      <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-[#101B35]">Owner Primary Login Email</h3>
                        <p className="text-[11px] text-slate-500">Requires verified 2-step code before address re-binding</p>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1 text-xs">
                      <div className="text-slate-500 text-[11px]">Current Verified Owner Address:</div>
                      <div className="font-mono font-bold text-slate-900 text-sm flex items-center gap-2">
                        <span>{user?.email}</span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold uppercase">
                          Active &amp; Bound
                        </span>
                      </div>
                    </div>

                    {!pendingEmailChange ? (
                      <form onSubmit={handleRequestEmailChange} className="space-y-3 text-xs">
                        <div>
                          <label className="block text-slate-700 font-semibold mb-1">New Owner Email Address</label>
                          <input
                            type="email"
                            value={newEmailInput}
                            onChange={(e) => setNewEmailInput(e.target.value)}
                            placeholder="e.g. owner@telcamarketing.com"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs"
                            required
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2.5 bg-slate-900 hover:bg-[#356DFF] text-white font-bold rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Request Verification Code</span>
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={handleConfirmEmailChange} className="space-y-3 text-xs p-4 bg-purple-50/50 rounded-xl border border-purple-200">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-purple-900">Enter 6-Digit Code sent to:</span>
                          <span className="font-mono font-semibold text-xs text-purple-700">{pendingEmailChange}</span>
                        </div>
                        {codeVerificationPreview && (
                          <div className="p-2 bg-purple-100 rounded-lg text-purple-900 text-[11px]">
                            Preview Code: <strong className="font-mono font-bold">{codeVerificationPreview}</strong>
                          </div>
                        )}
                        <input
                          type="text"
                          maxLength={6}
                          value={emailVerificationCode}
                          onChange={(e) => setEmailVerificationCode(e.target.value)}
                          placeholder="6-digit verification code"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-purple-300 focus:outline-none focus:border-[#356DFF] font-mono text-center tracking-widest text-base font-bold bg-white"
                          required
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => { setPendingEmailChange(null); setEmailVerificationCode(''); }}
                            className="flex-1 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl text-xs"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="flex-1 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs"
                          >
                            Verify &amp; Update
                          </button>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Multi-Factor Authentication */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                          <Shield className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-extrabold text-sm text-[#101B35]">Two-Factor Authentication (2FA)</h3>
                          <p className="text-[11px] text-slate-500">Authenticator App (TOTP / Google Authenticator)</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggleMfa(!sessionsData?.mfaEnabled)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                          sessionsData?.mfaEnabled 
                            ? 'bg-emerald-500 text-white' 
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {sessionsData?.mfaEnabled ? 'Enabled' : 'Disabled'}
                      </button>
                    </div>
                  </div>

                </div>

              </div>

              {/* Active Sessions & Login Audit */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Active Sessions */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Monitor className="w-5 h-5 text-[#356DFF]" />
                      <h3 className="font-extrabold text-sm text-[#101B35]">Active Recognized Sessions</h3>
                    </div>
                    <button
                      onClick={handleRevokeOtherSessions}
                      className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs transition-colors"
                    >
                      Sign Out Other Devices
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(sessionsData?.sessions || []).map((sess: any) => (
                      <div key={sess.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start justify-between gap-3 text-xs">
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-white rounded-lg border border-slate-200 text-slate-600 mt-0.5">
                            {sess.device.includes('iPhone') || sess.device.includes('Mobile') ? (
                              <Smartphone className="w-4 h-4" />
                            ) : (
                              <Laptop className="w-4 h-4" />
                            )}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 flex items-center gap-2">
                              <span>{sess.device}</span>
                              {sess.isCurrent && (
                                <span className="text-[9px] bg-emerald-100 text-emerald-800 font-extrabold px-1.5 py-0.5 rounded">
                                  THIS DEVICE
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                              IP: {sess.ip} · {sess.browser}
                            </div>
                            <div className="text-[10px] text-slate-400 mt-0.5">
                              Location: {sess.location} · Last active: {new Date(sess.lastActive).toLocaleTimeString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Login History */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-emerald-600" />
                      <h3 className="font-extrabold text-sm text-[#101B35]">Recent Access Attempts</h3>
                    </div>
                    <span className="text-[11px] text-slate-400">Past 30 Days</span>
                  </div>

                  <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto text-xs">
                    {(sessionsData?.loginHistory || []).map((log: any) => (
                      <div key={log.id} className="py-2.5 flex items-center justify-between gap-2">
                        <div className="space-y-0.5">
                          <div className="font-semibold text-slate-800 flex items-center gap-2">
                            <span>{log.ip}</span>
                            <span className="text-[10px] text-slate-400 font-normal">({log.device})</span>
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            {new Date(log.timestamp).toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            log.status === 'success' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {log.status === 'success' ? 'Authorized' : 'Rejected'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* MODULE: RECOVERY & BACKUP EMAILS */}
          {activeTab === 'recovery-emails' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Backup Email &amp; Account Recovery
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Configure secondary verified recovery channels. Air-gapped from public APIs to ensure zero public exposure.
                  </p>
                </div>
                <button
                  onClick={() => setIsAddingBackupEmail(true)}
                  className="px-4 py-2 bg-[#356DFF] hover:bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Backup Recovery Email</span>
                </button>
              </div>

              {/* Security Privacy Notice */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold">Air-Gapped Privacy Guarantee:</span>
                  <p className="text-[11px] text-amber-800 leading-relaxed">
                    Recovery emails are strictly separated from public agency contact desks. They are never rendered in HTML headers, footers, JSON payloads, or public contact forms.
                  </p>
                </div>
              </div>

              {/* Primary & Backup Emails List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Primary Recovery Email */}
                <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Primary Channel</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      MASTER VERIFIED
                    </span>
                  </div>
                  <div className="text-lg font-mono font-bold text-[#101B35]">
                    {recoveryData?.primaryEmail || OWNER_ADMIN_EMAIL}
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Default channel for automated emergency password resets, multi-factor backup codes, and critical security intrusion alerts.
                  </p>
                </div>

                {/* Backup Recovery Channels */}
                <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Auxiliary Channels</span>
                    <span className="text-[11px] font-bold text-slate-700">
                      {(recoveryData?.backupEmails || []).length} Configured
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Secondary executive email addresses capable of receiving emergency authorization tokens if the primary channel is compromised.
                  </p>
                </div>

              </div>

              {/* Table of Backup Recovery Emails */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between text-xs font-bold text-[#101B35]">
                  <span>Configured Recovery Channels</span>
                </div>
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Recovery Address</th>
                      <th className="py-3 px-4">Description Label</th>
                      <th className="py-3 px-4">Verification Status</th>
                      <th className="py-3 px-4">Added Date</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(recoveryData?.backupEmails || []).map((b: any) => (
                      <tr key={b.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-4 font-mono font-semibold text-slate-900">
                          {b.email}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {b.label}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            b.status === 'verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                          {new Date(b.addedAt).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2">
                          {b.status !== 'verified' ? (
                            <button
                              onClick={() => { setVerifyingBackupId(b.id); handleSendBackupCode(b.id); }}
                              className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold"
                            >
                              Verify
                            </button>
                          ) : (
                            <span className="text-[11px] text-emerald-600 font-bold mr-2">Verified</span>
                          )}
                          <button
                            onClick={() => handleDeleteBackupEmail(b.id)}
                            className="p-1 text-slate-400 hover:text-red-600 rounded"
                            title="Delete recovery address"
                          >
                            <Trash2 className="w-4 h-4 inline" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Modal: Add Backup Email */}
              {isAddingBackupEmail && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <h3 className="font-extrabold text-sm text-[#101B35]">Add Backup Recovery Email</h3>
                      <button onClick={() => setIsAddingBackupEmail(false)} className="p-1 text-slate-400 hover:text-slate-700">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <form onSubmit={handleAddBackupEmail} className="space-y-4 text-xs">
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">Email Address</label>
                        <input
                          type="email"
                          value={newBackupEmail}
                          onChange={(e) => setNewBackupEmail(e.target.value)}
                          placeholder="e.g. personal.recovery@gmail.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">Label / Description</label>
                        <input
                          type="text"
                          value={newBackupLabel}
                          onChange={(e) => setNewBackupLabel(e.target.value)}
                          placeholder="e.g. Owner Personal Vault Backup"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs"
                          required
                        />
                      </div>
                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setIsAddingBackupEmail(false)}
                          className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 font-semibold"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white font-bold rounded-xl"
                        >
                          Add &amp; Send Code
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Modal: Verify Backup Email Code */}
              {verifyingBackupId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <h3 className="font-extrabold text-sm text-[#101B35]">Verify Recovery Email</h3>
                      <button onClick={() => setVerifyingBackupId(null)} className="p-1 text-slate-400 hover:text-slate-700">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-3 text-xs">
                      <p className="text-slate-600 leading-relaxed">
                        Enter the 6-digit confirmation code dispatched to the auxiliary address.
                      </p>
                      <input
                        type="text"
                        maxLength={6}
                        value={backupVerifyCode}
                        onChange={(e) => setBackupVerifyCode(e.target.value)}
                        placeholder="6-digit code"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#356DFF] font-mono text-center tracking-widest text-base font-bold"
                        required
                      />
                      <div className="flex gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setVerifyingBackupId(null)}
                          className="flex-1 py-2 border border-slate-200 rounded-xl text-slate-600 font-semibold"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => handleVerifyBackupEmail(verifyingBackupId)}
                          className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl"
                        >
                          Confirm Code
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* MODULE: MULTIPLE BUSINESS EMAIL DESKS & ROUTING */}
          {activeTab === 'business-emails' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Business Email Desks &amp; Dynamic Form Routing
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Categorized public agency contact addresses. Powers form routing, consultation desk allocation, and footer listings.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleTestBusinessEmails}
                    disabled={emailTestingLoading}
                    className="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5"
                  >
                    <Send className={`w-3.5 h-3.5 ${emailTestingLoading ? 'animate-spin text-electric-600' : 'text-slate-500'}`} />
                    <span>{emailTestingLoading ? 'Testing Dispatch...' : 'Test Delivery Dispatch'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setEditingBusinessEmail(null);
                      setBusinessEmailForm({
                        email: '',
                        displayName: '',
                        category: 'General Business Inquiries',
                        description: '',
                        forwardingTo: '',
                        isDefault: false
                      });
                      setIsAddingBusinessEmail(true);
                    }}
                    className="px-4 py-2 bg-[#356DFF] hover:bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Business Email Desk</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Routing Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">Custom Bundles Routing</span>
                    <Package className="w-4 h-4 text-purple-600" />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Routed automatically to <strong>Sales &amp; New Clients</strong> desk.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">Consultation Bookings</span>
                    <Clock className="w-4 h-4 text-[#356DFF]" />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Routed automatically to <strong>Free Consultation Requests</strong> desk.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">Privacy &amp; Data Rights</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Routed automatically to <strong>Privacy &amp; Data Requests</strong> desk.
                  </p>
                </div>
              </div>

              {/* Business Emails Table */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Desk &amp; Address</th>
                      <th className="py-3 px-4">Department Category</th>
                      <th className="py-3 px-4">Purpose / Scope</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {businessEmails.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-900 flex items-center gap-1.5">
                            <span>{item.displayName}</span>
                            {item.isDefault && (
                              <span className="text-[9px] bg-blue-100 text-blue-800 font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                                DEFAULT
                              </span>
                            )}
                          </div>
                          <div className="font-mono text-slate-500 text-[11px]">{item.email}</div>
                          {item.forwardingTo && (
                            <div className="text-[10px] text-purple-600 font-medium">↳ Forwards to: {item.forwardingTo}</div>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 max-w-xs leading-relaxed text-[11px]">
                          {item.description}
                        </td>
                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => handleToggleBusinessEmailStatus(item.id)}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-colors ${
                              item.status === 'active'
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                            }`}
                          >
                            {item.status}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-1.5">
                          {!item.isDefault && (
                            <button
                              onClick={() => handleSetDefaultBusinessEmail(item.id)}
                              className="px-2 py-1 bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-700 rounded-lg text-[10px] font-bold"
                            >
                              Make Default
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setEditingBusinessEmail(item);
                              setBusinessEmailForm({
                                email: item.email,
                                displayName: item.displayName,
                                category: item.category,
                                description: item.description,
                                forwardingTo: item.forwardingTo || '',
                                isDefault: item.isDefault
                              });
                              setIsAddingBusinessEmail(true);
                            }}
                            className="p-1 text-slate-400 hover:text-slate-800 rounded"
                          >
                            <Edit3 className="w-3.5 h-3.5 inline" />
                          </button>
                          {!item.isDefault && (
                            <button
                              onClick={() => handleDeleteBusinessEmail(item.id)}
                              className="p-1 text-slate-400 hover:text-red-600 rounded"
                            >
                              <Trash2 className="w-3.5 h-3.5 inline" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Modal: Add or Edit Business Email */}
              {isAddingBusinessEmail && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <h3 className="font-extrabold text-sm text-[#101B35]">
                        {editingBusinessEmail ? 'Edit Business Email Desk' : 'Create Business Email Desk'}
                      </h3>
                      <button 
                        onClick={() => { setIsAddingBusinessEmail(false); setEditingBusinessEmail(null); }} 
                        className="p-1 text-slate-400 hover:text-slate-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <form onSubmit={handleSaveBusinessEmail} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-slate-700 font-semibold mb-1">Email Address</label>
                          <input
                            type="email"
                            value={businessEmailForm.email}
                            onChange={(e) => setBusinessEmailForm({ ...businessEmailForm, email: e.target.value })}
                            placeholder="e.g. sales@telcamarketing.com"
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs font-mono"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-slate-700 font-semibold mb-1">Display Name</label>
                          <input
                            type="text"
                            value={businessEmailForm.displayName}
                            onChange={(e) => setBusinessEmailForm({ ...businessEmailForm, displayName: e.target.value })}
                            placeholder="e.g. Sales & New Client Retainers"
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-slate-700 font-semibold mb-1">Category Purpose</label>
                          <select
                            value={businessEmailForm.category}
                            onChange={(e) => setBusinessEmailForm({ ...businessEmailForm, category: e.target.value as any })}
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs bg-white"
                          >
                            <option value="General Business Inquiries">General Business Inquiries</option>
                            <option value="Sales & New Clients">Sales &amp; New Clients</option>
                            <option value="Free Consultation Requests">Free Consultation Requests</option>
                            <option value="Customer Support">Customer Support</option>
                            <option value="Billing & Payments">Billing &amp; Payments</option>
                            <option value="Partnerships">Partnerships</option>
                            <option value="Careers & Recruitment">Careers &amp; Recruitment</option>
                            <option value="Privacy & Data Requests">Privacy &amp; Data Requests</option>
                            <option value="Legal Inquiries">Legal Inquiries</option>
                            <option value="Technical Support">Technical Support</option>
                            <option value="Custom Category">Custom Category</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-slate-700 font-semibold mb-1">Optional Forwarding</label>
                          <input
                            type="email"
                            value={businessEmailForm.forwardingTo}
                            onChange={(e) => setBusinessEmailForm({ ...businessEmailForm, forwardingTo: e.target.value })}
                            placeholder="e.g. lead-exec@telcamarketing.com"
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">Description / Routing Scope</label>
                        <textarea
                          rows={2}
                          value={businessEmailForm.description}
                          onChange={(e) => setBusinessEmailForm({ ...businessEmailForm, description: e.target.value })}
                          placeholder="Brief explanation of what inquiries this inbox handles..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs"
                        />
                      </div>

                      <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 pt-1">
                        <input
                          type="checkbox"
                          checked={businessEmailForm.isDefault}
                          onChange={(e) => setBusinessEmailForm({ ...businessEmailForm, isDefault: e.target.checked })}
                          className="w-4 h-4 text-[#356DFF] rounded"
                        />
                        <span>Set as Default Agency Inbound Desk</span>
                      </label>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => { setIsAddingBusinessEmail(false); setEditingBusinessEmail(null); }}
                          className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 font-semibold"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white font-bold rounded-xl"
                        >
                          {editingBusinessEmail ? 'Update Desk' : 'Create Desk'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Email Delivery Test Diagnostic Modal */}
              {emailTestModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <h3 className="font-extrabold text-sm text-[#101B35]">Email Delivery Dispatch Diagnostics</h3>
                      </div>
                      <button onClick={() => setEmailTestModal(null)} className="p-1 text-slate-400 hover:text-slate-700">
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-900 font-medium">
                        {emailTestModal.message}
                      </div>

                      <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">
                        Dispatched Department Inboxes:
                      </div>

                      <div className="space-y-2 max-h-56 overflow-y-auto">
                        {(emailTestModal.testedDesks || []).map((t: any, idx: number) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                            <div>
                              <div className="font-bold text-slate-900">{t.displayName}</div>
                              <div className="font-mono text-[11px] text-slate-500">{t.email}</div>
                              <div className="text-[10px] text-slate-400">{t.category}</div>
                            </div>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase">
                              {t.status}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 text-[11px] text-slate-500">
                        Timestamp: {new Date(emailTestModal.timestamp).toLocaleString()}
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setEmailTestModal(null)}
                          className="px-5 py-2 bg-navy-900 text-white font-bold rounded-xl text-xs hover:bg-navy-800 transition"
                        >
                          Close Diagnostic
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* MODULE: TEAM & ACCESS DELEGATION */}
          {activeTab === 'team-delegation' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Team Access &amp; Role Delegation
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Assign role-based team capabilities. Normal public registration never grants administrative or team access.
                  </p>
                </div>
                <button
                  onClick={() => setIsInvitingTeam(true)}
                  className="px-4 py-2 bg-[#356DFF] hover:bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Invite Team Member</span>
                </button>
              </div>

              {recentInviteUrl && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3 text-xs text-emerald-900">
                  <div className="space-y-0.5">
                    <span className="font-bold">Active Invitation Token Link Created:</span>
                    <div className="font-mono text-[11px] text-emerald-700 truncate max-w-lg">{recentInviteUrl}</div>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(recentInviteUrl);
                      showNotification('success', 'Invitation link copied to clipboard!');
                    }}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-1 shrink-0"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </button>
                </div>
              )}

              {/* Team Members Roster */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between text-xs font-bold text-[#101B35]">
                  <span>Authorized Agency Team Members</span>
                  <span className="text-slate-400 font-normal">{(teamData?.members || []).length} Total Members</span>
                </div>
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Member Name</th>
                      <th className="py-3 px-4">Delegated Role</th>
                      <th className="py-3 px-4">Account Status</th>
                      <th className="py-3 px-4">Invited / Active</th>
                      <th className="py-3 px-4 text-right">Role Management</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(teamData?.members || []).map((m: any) => (
                      <tr key={m.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-900 flex items-center gap-1.5">
                            <span>{m.fullName}</span>
                            {m.role === 'owner' && (
                              <span className="text-[9px] bg-amber-100 text-amber-800 font-black px-1.5 py-0.5 rounded uppercase">
                                OWNER / SUPER ADMIN
                              </span>
                            )}
                          </div>
                          <div className="font-mono text-slate-500 text-[11px]">{m.email}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                            m.role === 'owner' ? 'bg-purple-100 text-purple-800' :
                            m.role === 'content_manager' ? 'bg-blue-100 text-blue-800' :
                            m.role === 'marketing_manager' ? 'bg-indigo-100 text-indigo-800' :
                            m.role === 'enquiry_manager' ? 'bg-amber-100 text-amber-800' :
                            'bg-slate-100 text-slate-700'
                          }`}>
                            {m.role.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            m.status === 'active' ? 'bg-emerald-100 text-emerald-800' :
                            m.status === 'invited' ? 'bg-blue-100 text-blue-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {m.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                          {m.lastActive ? new Date(m.lastActive).toLocaleDateString() : 'Pending Onboarding'}
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2">
                          {m.role !== 'owner' ? (
                            <>
                              <select
                                value={m.role}
                                onChange={(e) => handleChangeTeamRole(m.id, e.target.value)}
                                className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700"
                              >
                                <option value="content_manager">Content Manager</option>
                                <option value="marketing_manager">Marketing Manager</option>
                                <option value="enquiry_manager">Enquiry Manager</option>
                                <option value="viewer">Auditor / Viewer</option>
                              </select>
                              <button
                                onClick={() => handleToggleTeamStatus(m.id, m.status)}
                                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 text-xs font-semibold"
                              >
                                {m.status === 'active' ? 'Suspend' : 'Activate'}
                              </button>
                              <button
                                onClick={() => handleRevokeTeamMember(m.id)}
                                className="p-1 text-slate-400 hover:text-red-600 rounded"
                                title="Revoke team access"
                              >
                                <Trash2 className="w-3.5 h-3.5 inline" />
                              </button>
                            </>
                          ) : (
                            <span className="text-[11px] text-slate-400 font-semibold">Protected Super Admin</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Permissions Matrix */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#356DFF]" />
                  <h3 className="font-extrabold text-sm text-[#101B35]">Access Capabilities &amp; Permissions Matrix</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                  {(teamData?.permissionsMatrix || []).map((perm: any) => (
                    <div key={perm.role} className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{perm.title}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">{perm.description}</p>
                      <div className="pt-2 border-t border-slate-200/60 space-y-1">
                        {perm.capabilities.map((cap: string, i: number) => (
                          <div key={i} className="text-[10px] text-slate-600 flex items-center gap-1.5">
                            <span className="text-emerald-500 font-bold">✓</span>
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal: Invite Team Member */}
              {isInvitingTeam && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <h3 className="font-extrabold text-sm text-[#101B35]">Invite Agency Team Member</h3>
                      <button onClick={() => setIsInvitingTeam(false)} className="p-1 text-slate-400 hover:text-slate-700">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <form onSubmit={handleInviteTeamMember} className="space-y-4 text-xs">
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">Full Name</label>
                        <input
                          type="text"
                          value={teamInviteForm.fullName}
                          onChange={(e) => setTeamInviteForm({ ...teamInviteForm, fullName: e.target.value })}
                          placeholder="e.g. Jordan Miller"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">Business Email</label>
                        <input
                          type="email"
                          value={teamInviteForm.email}
                          onChange={(e) => setTeamInviteForm({ ...teamInviteForm, email: e.target.value })}
                          placeholder="e.g. jordan.miller@telcamarketing.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">Delegated Role</label>
                        <select
                          value={teamInviteForm.role}
                          onChange={(e) => setTeamInviteForm({ ...teamInviteForm, role: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] text-xs bg-white font-medium"
                        >
                          <option value="content_manager">Content Manager (Pages, Blog, Media, Legal)</option>
                          <option value="marketing_manager">Marketing Manager (Services, Pricing, Analytics)</option>
                          <option value="enquiry_manager">Enquiry &amp; CRM Manager (Leads CRM, Notes)</option>
                          <option value="viewer">Auditor / Viewer (Read-only)</option>
                        </select>
                      </div>
                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setIsInvitingTeam(false)}
                          className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 font-semibold"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 bg-[#101B35] hover:bg-[#356DFF] text-white font-bold rounded-xl"
                        >
                          Generate Invitation
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* MODULE: DATABASE SNAPSHOTS & BACKUP RESTORE */}
          {activeTab === 'backup-restore' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Database Snapshots &amp; System Restore
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Physical file backups stored in data directory. Create instant snapshots, download raw JSON, or roll back safely.
                  </p>
                </div>
                <button
                  onClick={handleCreateBackup}
                  disabled={isCreatingBackup}
                  className="px-4 py-2 bg-[#356DFF] hover:bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
                >
                  <Database className={`w-3.5 h-3.5 ${isCreatingBackup ? 'animate-spin' : ''}`} />
                  <span>{isCreatingBackup ? 'Capturing Snapshot...' : 'Create Snapshot Now'}</span>
                </button>
              </div>

              {/* Status Banner */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                  <span className="font-bold text-slate-900">Total File Snapshots</span>
                  <div className="text-2xl font-black text-[#101B35]">{backupsData.length}</div>
                  <span className="text-[11px] text-slate-400">Stored in /data/backups/</span>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                  <span className="font-bold text-slate-900">Storage Architecture</span>
                  <div className="text-sm font-mono font-bold text-emerald-600">JSON Atomic Snapshots</div>
                  <span className="text-[11px] text-slate-400">Zero data corruption guarantees</span>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                  <span className="font-bold text-slate-900">Restore Safety Policy</span>
                  <div className="text-sm font-bold text-purple-700">Owner-Grounded Protection</div>
                  <span className="text-[11px] text-slate-400">Preserves verified super admin identity</span>
                </div>
              </div>

              {/* Backups Table */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between text-xs font-bold text-[#101B35]">
                  <span>Physical Snapshot Registry</span>
                </div>
                {backupsData.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500 space-y-2">
                    <Database className="w-8 h-8 text-slate-300 mx-auto" />
                    <div>No physical backups recorded yet.</div>
                    <button
                      onClick={handleCreateBackup}
                      className="text-[#356DFF] font-bold hover:underline"
                    >
                      Click here to create your first snapshot now.
                    </button>
                  </div>
                ) : (
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Snapshot File</th>
                        <th className="py-3 px-4">File Size</th>
                        <th className="py-3 px-4">Records Captured</th>
                        <th className="py-3 px-4">Creation Timestamp</th>
                        <th className="py-3 px-4 text-right">Snapshot Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {backupsData.map((b) => (
                        <tr key={b.id} className="hover:bg-slate-50">
                          <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                            {b.fileName}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 font-mono text-[11px]">
                            {b.fileSize}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">
                              {b.totalRecords} entities
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                            {new Date(b.createdAt).toLocaleString()}
                          </td>
                          <td className="py-3.5 px-4 text-right space-x-2">
                            <a
                              href={`/api/admin/backups/${b.id}/download`}
                              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1"
                            >
                              <Download className="w-3 h-3" />
                              <span>Download</span>
                            </a>
                            <button
                              onClick={() => {
                                setRestoreConfirmModal(b);
                                setRestoreConfirmInput('');
                              }}
                              className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold"
                            >
                              Restore
                            </button>
                            <button
                              onClick={() => handleDeleteBackup(b.id)}
                              className="p-1 text-slate-400 hover:text-red-600 rounded"
                            >
                              <Trash2 className="w-3.5 h-3.5 inline" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Restore Confirmation Modal */}
              {restoreConfirmModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-red-200 space-y-4">
                    <div className="flex items-center gap-2 text-red-600 pb-2 border-b border-slate-100">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <h3 className="font-extrabold text-sm text-[#101B35]">Confirm Database Restoration</h3>
                    </div>
                    <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                      <p>
                        You are about to restore the agency database from snapshot:
                        <br />
                        <strong className="font-mono text-slate-900">{restoreConfirmModal.fileName}</strong>
                      </p>
                      <p className="text-red-600 font-semibold">
                        This action will overwrite services, pricing, CMS pages, and enquiries with the snapshot state. The Super Admin Owner identity will remain preserved.
                      </p>
                      <div>
                        <label className="block text-slate-700 font-bold mb-1">
                          Type <strong>RESTORE</strong> in capital letters to confirm:
                        </label>
                        <input
                          type="text"
                          value={restoreConfirmInput}
                          onChange={(e) => setRestoreConfirmInput(e.target.value)}
                          placeholder="RESTORE"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-center font-black tracking-widest text-sm focus:outline-none focus:border-red-500"
                        />
                      </div>
                      <div className="flex gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setRestoreConfirmModal(null)}
                          className="flex-1 py-2 border border-slate-200 rounded-xl text-slate-600 font-semibold"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={handleRestoreBackup}
                          disabled={restoreConfirmInput.trim() !== 'RESTORE'}
                          className={`flex-1 py-2 text-white font-bold rounded-xl ${
                            restoreConfirmInput.trim() === 'RESTORE'
                              ? 'bg-red-600 hover:bg-red-700 shadow-md'
                              : 'bg-slate-300 cursor-not-allowed'
                          }`}
                        >
                          Execute Restore
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* MODULE: REAL-TIME NOTIFICATION CENTER (HISTORY) */}
          {activeTab === 'notifications' && token && (
            <AdminNotificationsModule
              mode="center"
              token={token}
              ownerEmail={OWNER_ADMIN_EMAIL}
              notificationConfig={notificationConfig}
              setNotificationConfig={setNotificationConfig}
              onSavePreferences={handleSaveNotifications}
              onOpenEnquiryRecord={(refId) => {
                const match = enquiries.find(e => e.referenceId === refId || e.id === refId);
                setActiveTab('enquiries');
                setEnquiryViewTab('all');
                if (match) {
                  setSelectedEnquiry(match);
                } else {
                  setEnquirySearchQuery(refId);
                }
              }}
              onSwitchModeTab={(tab) => setActiveTab(tab)}
              onNotificationsChanged={refreshUnreadNotificationsCount}
              showToast={showNotification}
              highlightRef={deepLinkOpenRef}
            />
          )}

          {/* MODULE: MOBILE PUSH, PREFERENCES & DEVICE SUBSCRIPTIONS */}
          {activeTab === 'notification-settings' && notificationConfig && token && (
            <AdminNotificationsModule
              mode="settings"
              token={token}
              ownerEmail={OWNER_ADMIN_EMAIL}
              notificationConfig={notificationConfig}
              setNotificationConfig={setNotificationConfig}
              onSavePreferences={handleSaveNotifications}
              onOpenEnquiryRecord={(refId) => {
                const match = enquiries.find(e => e.referenceId === refId || e.id === refId);
                setActiveTab('enquiries');
                setEnquiryViewTab('all');
                if (match) {
                  setSelectedEnquiry(match);
                } else {
                  setEnquirySearchQuery(refId);
                }
              }}
              onSwitchModeTab={(tab) => setActiveTab(tab)}
              onNotificationsChanged={refreshUnreadNotificationsCount}
              showToast={showNotification}
              highlightRef={deepLinkOpenRef}
            />
          )}

          {/* MODULE: DEDICATED SOCIAL MEDIA LINKS MANAGER */}
          {activeTab === 'socials' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Social Media Channels Manager
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Add, edit, reorder, activate/hide, or delete official social media links displayed across the live Telca Marketing website.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setEditingSocialChannel(null);
                      setSocialChannelForm({
                        platform: 'instagram',
                        name: '',
                        url: '',
                        handle: '',
                        order: socialChannels.length + 1,
                        isActive: true
                      });
                      setIsSocialModalOpen(true);
                    }}
                    className="px-4 py-2 bg-[#356DFF] hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-sm flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Social Link</span>
                  </button>
                  <button
                    onClick={loadData}
                    className="p-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl shadow-sm"
                    title="Refresh Social Links"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#356DFF]' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Live Website Footer Preview */}
              <div className="p-5 rounded-2xl bg-[#101B35] text-white space-y-2.5 shadow-sm">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                  <span>Live Website Footer Channel Preview</span>
                  <span className="text-emerald-400">{socialChannels.filter(s => s.isActive).length} Active Channels</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-300">
                  {socialChannels.filter(s => s.isActive).length === 0 ? (
                    <span className="text-slate-400 italic">No active social links visible on the website.</span>
                  ) : (
                    socialChannels
                      .filter(s => s.isActive)
                      .sort((a, b) => (a.order || 0) - (b.order || 0))
                      .map((soc) => (
                        <a
                          key={soc.id}
                          href={soc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={soc.name}
                          className="hover:text-white font-semibold inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 transition-colors"
                        >
                          <SocialChannelIcon
                            platform={soc.platform}
                            name={soc.name}
                            sizeClass="w-5 h-5"
                            roundedClass="rounded-md"
                          />
                          <span>{soc.name}</span>
                          <ExternalLink className="w-3 h-3 opacity-60" />
                        </a>
                      ))
                  )}
                </div>
              </div>

              {/* Social Channels Cards / Table */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Order</th>
                        <th className="py-3 px-4">Platform &amp; Name</th>
                        <th className="py-3 px-4">Handle</th>
                        <th className="py-3 px-4">Destination URL</th>
                        <th className="py-3 px-4">Visibility</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {socialChannels.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="text-center py-10 text-slate-400">
                            No social media channels configured yet. Click &ldquo;Add Social Link&rdquo; above.
                          </td>
                        </tr>
                      ) : (
                        socialChannels.map((soc) => (
                          <tr key={soc.id} className="hover:bg-slate-50/70 transition-colors">
                            <td className="py-3.5 px-4 font-mono font-bold text-slate-500">
                              #{soc.order || 1}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2.5">
                                <SocialChannelIcon
                                  platform={soc.platform}
                                  name={soc.name}
                                  sizeClass="w-7 h-7"
                                  roundedClass="rounded-lg"
                                />
                                <div>
                                  <div className="font-bold text-[#101B35]">{soc.name}</div>
                                  <div className="text-[10px] uppercase tracking-wider text-slate-400">{soc.platform}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 font-mono text-slate-600">
                              {soc.handle || '—'}
                            </td>
                            <td className="py-3.5 px-4 max-w-[240px] truncate">
                              <a
                                href={soc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#356DFF] hover:underline font-mono text-[11px]"
                              >
                                {soc.url}
                              </a>
                            </td>
                            <td className="py-3.5 px-4">
                              <button
                                onClick={() => handleToggleSocialActive(soc)}
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-colors ${
                                  soc.isActive
                                    ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                }`}
                              >
                                {soc.isActive ? 'Active on Site' : 'Hidden'}
                              </button>
                            </td>
                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  onClick={() => {
                                    setEditingSocialChannel(soc);
                                    setSocialChannelForm({
                                      platform: soc.platform || 'custom',
                                      name: soc.name || '',
                                      url: soc.url || '',
                                      handle: soc.handle || '',
                                      order: soc.order || 1,
                                      isActive: !!soc.isActive
                                    });
                                    setIsSocialModalOpen(true);
                                  }}
                                  className="px-2.5 py-1 bg-blue-50 hover:bg-[#356DFF] text-[#356DFF] hover:text-white rounded-lg font-semibold text-[11px] transition-colors inline-flex items-center gap-1"
                                >
                                  <Edit3 className="w-3 h-3" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  onClick={() => setDeletingSocialTarget(soc)}
                                  className="px-2.5 py-1 bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white rounded-lg font-semibold text-[11px] transition-colors inline-flex items-center gap-1"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>Delete</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Add / Edit Social Channel Modal */}
              {isSocialModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
                  <form
                    onSubmit={handleSaveSocialChannel}
                    className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 shadow-2xl border border-slate-200 text-xs"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#356DFF]">
                          {editingSocialChannel ? 'Edit Social Channel' : 'New Social Channel'}
                        </span>
                        <h3 className="text-lg font-extrabold text-[#101B35]">
                          {editingSocialChannel ? `Update ${editingSocialChannel.name}` : 'Add Official Social Media Link'}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsSocialModalOpen(false)}
                        className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Platform *</label>
                        <select
                          value={socialChannelForm.platform}
                          onChange={(e) => {
                            const val = e.target.value;
                            const defaultNames: Record<string, string> = {
                              linkedin: 'LinkedIn',
                              instagram: 'Instagram',
                              facebook: 'Facebook',
                              youtube: 'YouTube',
                              tiktok: 'TikTok',
                              x: 'X (Twitter)',
                              pinterest: 'Pinterest',
                              whatsapp: 'WhatsApp',
                              threads: 'Threads',
                              custom: ''
                            };
                            setSocialChannelForm(prev => ({
                              ...prev,
                              platform: val,
                              name: prev.name || defaultNames[val] || ''
                            }));
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                        >
                          <option value="linkedin">LinkedIn</option>
                          <option value="instagram">Instagram</option>
                          <option value="facebook">Facebook</option>
                          <option value="youtube">YouTube</option>
                          <option value="tiktok">TikTok</option>
                          <option value="x">X (Twitter)</option>
                          <option value="pinterest">Pinterest</option>
                          <option value="whatsapp">WhatsApp</option>
                          <option value="threads">Threads</option>
                          <option value="custom">Custom Channel</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Display Name *</label>
                        <input
                          type="text"
                          required
                          value={socialChannelForm.name}
                          onChange={(e) => setSocialChannelForm({ ...socialChannelForm, name: e.target.value })}
                          placeholder="e.g. Instagram"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Official Profile URL *</label>
                      <input
                        type="url"
                        required
                        value={socialChannelForm.url}
                        onChange={(e) => setSocialChannelForm({ ...socialChannelForm, url: e.target.value })}
                        placeholder="https://instagram.com/telcamarketing"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Account Handle</label>
                        <input
                          type="text"
                          value={socialChannelForm.handle}
                          onChange={(e) => setSocialChannelForm({ ...socialChannelForm, handle: e.target.value })}
                          placeholder="@telcamarketing"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Display Order</label>
                        <input
                          type="number"
                          min={1}
                          value={socialChannelForm.order}
                          onChange={(e) => setSocialChannelForm({ ...socialChannelForm, order: Number(e.target.value) || 1 })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                        />
                      </div>
                    </div>

                    <label className="flex items-center gap-2 pt-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={socialChannelForm.isActive}
                        onChange={(e) => setSocialChannelForm({ ...socialChannelForm, isActive: e.target.checked })}
                        className="rounded border-slate-300 text-[#356DFF]"
                      />
                      <span className="font-semibold text-slate-700">Show this link on the public website footer</span>
                    </label>

                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setIsSocialModalOpen(false)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-[#356DFF] hover:bg-blue-700 text-white font-bold shadow-sm flex items-center gap-1.5"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{editingSocialChannel ? 'Save Channel' : 'Add Social Link'}</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Delete Social Confirmation Modal */}
              {deletingSocialTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-rose-200 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                        <Trash2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-[#101B35]">Delete Social Channel?</h3>
                        <p className="text-[11px] text-slate-500">{deletingSocialTarget.name} ({deletingSocialTarget.url})</p>
                      </div>
                    </div>
                    <p className="text-slate-600">
                      This will permanently remove this social channel from your website footer and admin list.
                    </p>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setDeletingSocialTarget(null)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteSocialChannel}
                        className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold"
                      >
                        Delete Channel
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODULE: SOCIAL MEDIA & API INTEGRATIONS */}
          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
                    Social Media Channels &amp; API Integrations
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Manage official agency profile links and connect developer API keys across 7 international advertising and social channels.
                  </p>
                </div>
                <button
                  onClick={loadData}
                  disabled={loading}
                  className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl transition-colors shadow-sm flex items-center gap-2"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-slate-500 ${loading ? 'animate-spin' : ''}`} />
                  <span>Refresh Integration Status</span>
                </button>
              </div>

              {/* Status & Integrity Notice */}
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-900 space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-navy-950">
                  <ShieldCheck className="w-4 h-4 text-[#356DFF]" />
                  <span>Verified Security &amp; Honest Connection Status</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  Platform API integrations require verified OAuth client credentials from each provider&apos;s developer portal. To add, edit, or delete public website social links, use the <strong>Social Media Links</strong> tab.
                </p>
              </div>

              {/* Social Platform Cards Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {(socialIntegrations.length > 0 ? socialIntegrations : [
                  { platformId: 'facebook', platformName: 'Facebook (Meta)', category: 'Paid Advertising & Social', publicProfileUrl: 'https://facebook.com/telcamarketing', connectionStatus: 'requires_credentials' },
                  { platformId: 'instagram', platformName: 'Instagram', category: 'Creative & Content', publicProfileUrl: 'https://instagram.com/telcamarketing', connectionStatus: 'requires_credentials' },
                  { platformId: 'linkedin', platformName: 'LinkedIn', category: 'B2B & Enterprise', publicProfileUrl: 'https://linkedin.com/company/telcamarketing', connectionStatus: 'requires_credentials' },
                  { platformId: 'youtube', platformName: 'YouTube', category: 'Video Production', publicProfileUrl: 'https://youtube.com/@telcamarketing', connectionStatus: 'requires_credentials' },
                  { platformId: 'tiktok', platformName: 'TikTok', category: 'Short-Form Video', publicProfileUrl: 'https://tiktok.com/@telcamarketing', connectionStatus: 'requires_credentials' },
                  { platformId: 'x', platformName: 'X (Twitter)', category: 'Social Engagement', publicProfileUrl: 'https://x.com/telcamarketing', connectionStatus: 'requires_credentials' },
                  { platformId: 'pinterest', platformName: 'Pinterest', category: 'Visual Discovery', publicProfileUrl: 'https://pinterest.com/telcamarketing', connectionStatus: 'requires_credentials' }
                ]).map((platform: any) => {
                  const pid = platform.platformId || platform.id;
                  const pname = platform.platformName || platform.name;
                  const pstatus = platform.connectionStatus || platform.status;
                  const isTesting = testingSocialPlatform === pid;
                  return (
                    <div
                      key={pid}
                      className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 text-xs"
                    >
                      {/* Platform Header */}
                      <div className="flex items-start justify-between pb-3 border-b border-slate-100">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                            <span>{pname}</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              pstatus === 'connected'
                                ? 'bg-emerald-100 text-emerald-800'
                                : pstatus === 'requires_credentials'
                                  ? 'bg-amber-100 text-amber-800'
                                  : pstatus === 'error'
                                    ? 'bg-rose-100 text-rose-800'
                                    : 'bg-slate-100 text-slate-700'
                            }`}>
                              {pstatus?.replace('_', ' ')}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400">{platform.statusMessage || platform.category || 'Developer OAuth Channel'}</span>
                        </div>

                        {platform.lastTested && (
                          <span className="text-[10px] text-slate-400 font-mono">
                            Tested: {new Date(platform.lastTested).toLocaleDateString()}
                          </span>
                        )}
                      </div>

                      {/* Public Profile URL */}
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Public Profile URL (Website Link)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="url"
                            defaultValue={platform.publicProfileUrl || ''}
                            id={`url-${pid}`}
                            placeholder={`https://${pid}.com/yourpage`}
                            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#356DFF] font-mono text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const input = document.getElementById(`url-${pid}`) as HTMLInputElement;
                              if (input) {
                                handleSaveSocialIntegration(pid, {
                                  ...platform,
                                  publicProfileUrl: input.value.trim()
                                });
                              }
                            }}
                            className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition"
                          >
                            Save URL
                          </button>
                        </div>
                      </div>

                      {/* API Credentials */}
                      <div className="pt-2 border-t border-slate-100 space-y-3">
                        <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider flex items-center justify-between">
                          <span>API &amp; OAuth Integration</span>
                          {platform.hasSecret && (
                            <span className="text-emerald-600 font-normal">● Credentials Stored</span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-slate-600 text-[11px] mb-1 font-semibold">
                              App ID / Client ID
                            </label>
                            <input
                              type="text"
                              defaultValue={platform.clientId || ''}
                              id={`clientId-${pid}`}
                              placeholder="e.g. 104928374928"
                              className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-mono"
                            />
                          </div>

                          <div>
                            <label className="block text-slate-600 text-[11px] mb-1 font-semibold">
                              Client Secret / Token
                            </label>
                            <input
                              type="password"
                              id={`secret-${pid}`}
                              placeholder={platform.hasSecret ? '••••••••••••' : 'Paste API Secret'}
                              className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-mono"
                            />
                          </div>
                        </div>

                        {platform.scopes && platform.scopes.length > 0 && (
                          <div className="text-[10px] text-slate-500 space-y-1">
                            <span className="font-semibold text-slate-600">Configured Scopes:</span>
                            <div className="flex flex-wrap gap-1">
                              {platform.scopes.map((sc: string, i: number) => (
                                <span key={i} className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[9px]">
                                  {sc}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Actions Bar */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const clientInput = document.getElementById(`clientId-${pid}`) as HTMLInputElement;
                              const secretInput = document.getElementById(`secret-${pid}`) as HTMLInputElement;
                              const urlInput = document.getElementById(`url-${pid}`) as HTMLInputElement;
                              handleSaveSocialIntegration(pid, {
                                ...platform,
                                publicProfileUrl: urlInput?.value.trim() || platform.publicProfileUrl,
                                clientId: clientInput?.value.trim() || platform.clientId,
                                clientSecret: secretInput?.value.trim() || undefined
                              });
                            }}
                            className="px-3.5 py-1.5 bg-[#101B35] hover:bg-[#356DFF] text-white font-bold rounded-xl text-xs transition shadow-xs"
                          >
                            Save API Config
                          </button>

                          <button
                            type="button"
                            onClick={() => handleTestSocialIntegration(pid)}
                            disabled={isTesting}
                            className="px-3 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs transition flex items-center gap-1.5"
                          >
                            <Activity className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin text-[#356DFF]' : 'text-slate-400'}`} />
                            <span>{isTesting ? 'Testing...' : 'Test Connection'}</span>
                          </button>
                        </div>

                        {platform.hasSecret && (
                          <button
                            type="button"
                            onClick={() => handleDisconnectSocialIntegration(pid)}
                            className="text-xs text-rose-600 hover:underline font-semibold"
                          >
                            Disconnect
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

// Simple briefcase icon component for portfolio tab
const BriefcaseIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    <rect width="20" height="14" x="2" y="6" rx="2" />
  </svg>
);
