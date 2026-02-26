// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
  TIMEOUT: 30000,
  RETRY_COUNT: 1,
};

// App Configuration
export const APP_CONFIG = {
  NAME: 'TawafoqAI',
  VERSION: '1.0.0',
  DESCRIPTION: 'Arabic Regulatory Intelligence Platform',
  SUPPORT_EMAIL: 'support@tawafoqai.com',
  COMPANY_NAME: 'TawafoqAI Technologies',
};

// Countries supported in MENA region
export const COUNTRIES = [
  { code: 'SA', nameAr: 'السعودية', nameEn: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'AE', nameAr: 'الإمارات', nameEn: 'United Arab Emirates', flag: '🇦🇪' },
  { code: 'EG', nameAr: 'مصر', nameEn: 'Egypt', flag: '🇪🇬' },
  { code: 'JO', nameAr: 'الأردن', nameEn: 'Jordan', flag: '🇯🇴' },
  { code: 'MA', nameAr: 'المغرب', nameEn: 'Morocco', flag: '🇲🇦' },
  { code: 'TN', nameAr: 'تونس', nameEn: 'Tunisia', flag: '🇹🇳' },
  { code: 'DZ', nameAr: 'الجزائر', nameEn: 'Algeria', flag: '🇩🇿' },
  { code: 'LB', nameAr: 'لبنان', nameEn: 'Lebanon', flag: '🇱🇧' },
  { code: 'KW', nameAr: 'الكويت', nameEn: 'Kuwait', flag: '🇰🇼' },
  { code: 'QA', nameAr: 'قطر', nameEn: 'Qatar', flag: '🇶🇦' },
  { code: 'BH', nameAr: 'البحرين', nameEn: 'Bahrain', flag: '🇧🇭' },
  { code: 'OM', nameAr: 'عمان', nameEn: 'Oman', flag: '🇴🇲' },
];

// Business sectors
export const SECTORS = [
  { code: 'banking', nameAr: 'الخدمات المصرفية', nameEn: 'Banking' },
  { code: 'insurance', nameAr: 'التأمين', nameEn: 'Insurance' },
  { code: 'investment', nameAr: 'الاستثمار', nameEn: 'Investment' },
  { code: 'fintech', nameAr: 'التكنولوجيا المالية', nameEn: 'Fintech' },
  { code: 'healthcare', nameAr: 'الرعاية الصحية', nameEn: 'Healthcare' },
  { code: 'telecom', nameAr: 'الاتصالات', nameEn: 'Telecommunications' },
  { code: 'energy', nameAr: 'الطاقة', nameEn: 'Energy' },
  { code: 'real-estate', nameAr: 'العقارات', nameEn: 'Real Estate' },
  { code: 'retail', nameAr: 'التجزئة', nameEn: 'Retail' },
  { code: 'manufacturing', nameAr: 'الصناعة', nameEn: 'Manufacturing' },
  { code: 'transportation', nameAr: 'النقل', nameEn: 'Transportation' },
  { code: 'education', nameAr: 'التعليم', nameEn: 'Education' },
  { code: 'government', nameAr: 'الحكومة', nameEn: 'Government' },
  { code: 'legal', nameAr: 'الخدمات القانونية', nameEn: 'Legal Services' },
  { code: 'consulting', nameAr: 'الاستشارات', nameEn: 'Consulting' },
];

// Regulation types
export const REGULATION_TYPES = [
  { code: 'law', nameAr: 'قانون', nameEn: 'Law' },
  { code: 'regulation', nameAr: 'لائحة', nameEn: 'Regulation' },
  { code: 'circular', nameAr: 'تعميم', nameEn: 'Circular' },
  { code: 'guideline', nameAr: 'إرشاد', nameEn: 'Guideline' },
  { code: 'standard', nameAr: 'معيار', nameEn: 'Standard' },
  { code: 'directive', nameAr: 'توجيه', nameEn: 'Directive' },
  { code: 'decision', nameAr: 'قرار', nameEn: 'Decision' },
  { code: 'rule', nameAr: 'قاعدة', nameEn: 'Rule' },
];

// Document types
export const DOCUMENT_TYPES = [
  { code: 'regulatory', nameAr: 'تنظيمي', nameEn: 'Regulatory' },
  { code: 'compliance', nameAr: 'امتثال', nameEn: 'Compliance' },
  { code: 'policy', nameAr: 'سياسة', nameEn: 'Policy' },
  { code: 'procedure', nameAr: 'إجراء', nameEn: 'Procedure' },
  { code: 'report', nameAr: 'تقرير', nameEn: 'Report' },
  { code: 'guidance', nameAr: 'توجيه', nameEn: 'Guidance' },
  { code: 'standard', nameAr: 'معيار', nameEn: 'Standard' },
];

// Subscription tiers
export const SUBSCRIPTION_TIERS = {
  FREE: {
    code: 'free',
    nameAr: 'مجاني',
    nameEn: 'Free',
    requestsPerHour: 100,
    requestsPerMonth: 1000,
    features: ['basic-search', 'document-view', 'email-alerts'],
  },
  PROFESSIONAL: {
    code: 'professional',
    nameAr: 'مهني',
    nameEn: 'Professional',
    requestsPerHour: 1000,
    requestsPerMonth: 50000,
    features: ['advanced-search', 'api-access', 'priority-alerts', 'reports'],
  },
  ENTERPRISE: {
    code: 'enterprise',
    nameAr: 'مؤسسي',
    nameEn: 'Enterprise',
    requestsPerHour: 10000,
    requestsPerMonth: 500000,
    features: ['unlimited-search', 'api-access', 'custom-alerts', 'analytics', 'support'],
  },
};

// Alert types and severity
export const ALERT_TYPES = {
  NEW: { code: 'new', nameAr: 'جديد', nameEn: 'New', color: 'blue' },
  UPDATE: { code: 'update', nameAr: 'تحديث', nameEn: 'Update', color: 'orange' },
  DEADLINE: { code: 'deadline', nameAr: 'موعد نهائي', nameEn: 'Deadline', color: 'red' },
  REMINDER: { code: 'reminder', nameAr: 'تذكير', nameEn: 'Reminder', color: 'green' },
};

export const ALERT_SEVERITY = {
  INFO: { code: 'info', nameAr: 'معلومات', nameEn: 'Info', color: 'blue' },
  WARNING: { code: 'warning', nameAr: 'تحذير', nameEn: 'Warning', color: 'orange' },
  CRITICAL: { code: 'critical', nameAr: 'حرج', nameEn: 'Critical', color: 'red' },
};

// Risk levels
export const RISK_LEVELS = {
  LOW: { code: 'low', nameAr: 'منخفض', nameEn: 'Low', color: 'green' },
  MEDIUM: { code: 'medium', nameAr: 'متوسط', nameEn: 'Medium', color: 'yellow' },
  HIGH: { code: 'high', nameAr: 'عالي', nameEn: 'High', color: 'orange' },
  CRITICAL: { code: 'critical', nameAr: 'حرج', nameEn: 'Critical', color: 'red' },
};

// Compliance status
export const COMPLIANCE_STATUS = {
  COMPLIANT: { code: 'compliant', nameAr: 'ممتثل', nameEn: 'Compliant', color: 'green' },
  NON_COMPLIANT: { code: 'non-compliant', nameAr: 'غير ممتثل', nameEn: 'Non-Compliant', color: 'red' },
  PARTIAL: { code: 'partial', nameAr: 'جزئي', nameEn: 'Partial', color: 'yellow' },
  PENDING: { code: 'pending', nameAr: 'قيد الانتظار', nameEn: 'Pending', color: 'gray' },
};

// Languages
export const LANGUAGES = {
  AR: { code: 'ar', name: 'العربية', direction: 'rtl' },
  EN: { code: 'en', name: 'English', direction: 'ltr' },
};

// Theme options
export const THEMES = {
  LIGHT: { code: 'light', nameAr: 'فاتح', nameEn: 'Light' },
  DARK: { code: 'dark', nameAr: 'داكن', nameEn: 'Dark' },
  SYSTEM: { code: 'system', nameAr: 'النظام', nameEn: 'System' },
};

// Report types
export const REPORT_TYPES = {
  COMPLIANCE: { code: 'compliance', nameAr: 'الامتثال', nameEn: 'Compliance' },
  REGULATORY: { code: 'regulatory', nameAr: 'تنظيمي', nameEn: 'Regulatory' },
  TREND: { code: 'trend', nameAr: 'اتجاه', nameEn: 'Trend' },
  CUSTOM: { code: 'custom', nameAr: 'مخصص', nameEn: 'Custom' },
};

// Date formats
export const DATE_FORMATS = {
  AR: 'DD/MM/YYYY',
  EN: 'MM/DD/YYYY',
};

// Pagination defaults
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
};

// Search configuration
export const SEARCH_CONFIG = {
  MIN_SEARCH_LENGTH: 2,
  DEBOUNCE_DELAY: 300,
  MAX_RECENT_SEARCHES: 10,
  SUGGESTIONS_LIMIT: 5,
};

// File upload limits
export const FILE_UPLOAD = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
};

// Cache keys
export const CACHE_KEYS = {
  USER: 'user',
  USER_PREFERENCES: 'user-preferences',
  RECENT_SEARCHES: 'recent-searches',
  BOOKMARKED_DOCUMENTS: 'bookmarked-documents',
  COUNTRIES: 'countries',
  SECTORS: 'sectors',
  REGULATION_TYPES: 'regulation-types',
};

// Local storage keys
export const STORAGE_KEYS = {
  LANGUAGE: 'tawafoqai-language',
  THEME: 'tawafoqai-theme',
  ACCESS_TOKEN: 'tawafoqai-access-token',
  REFRESH_TOKEN: 'tawafoqai-refresh-token',
  SEARCH_HISTORY: 'tawafoqai-search-history',
  FILTERS: 'tawafoqai-filters',
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/',
  SEARCH: '/search',
  REGULATIONS: '/regulations',
  REPORTS: '/reports',
  SETTINGS: '/settings',
  API_DOCS: '/api-docs',
  SUPPORT: '/support',
};

// Feature flags
export const FEATURES = {
  ARABIC_SEARCH: true,
  VOICE_SEARCH: false,
  ADVANCED_ANALYTICS: false,
  TEAM_COLLABORATION: false,
  MOBILE_OFFLINE: false,
  AI_RECOMMENDATIONS: false,
};

// External links
export const EXTERNAL_LINKS = {
  SUPPORT: 'https://support.tawafoqai.com',
  DOCS: 'https://docs.tawafoqai.com',
  API_DOCS: 'https://api-docs.tawafoqai.com',
  PRIVACY_POLICY: 'https://tawafoqai.com/privacy',
  TERMS_OF_SERVICE: 'https://tawafoqai.com/terms',
  CONTACT: 'mailto:support@tawafoqai.com',
};

// Status codes
export const STATUS_CODES = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  RATE_LIMIT: 429,
  SERVER_ERROR: 500,
};

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'Please login to continue.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  RATE_LIMIT: 'Too many requests. Please try again later.',
  FILE_TOO_LARGE: 'File size exceeds the maximum allowed size.',
  INVALID_FILE_TYPE: 'Invalid file type. Please upload a supported file.',
  SEARCH_TOO_SHORT: 'Search query must be at least 2 characters long.',
  NO_RESULTS: 'No results found. Try adjusting your search criteria.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
};