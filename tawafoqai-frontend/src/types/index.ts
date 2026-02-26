// User types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  companyName: string;
  role: 'user' | 'admin' | 'enterprise';
  subscriptionTier: 'free' | 'professional' | 'enterprise';
  preferences: UserPreferences;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

export interface UserPreferences {
  language: 'ar' | 'en';
  theme: 'light' | 'dark' | 'system';
  notifications: NotificationPreferences;
  search: SearchPreferences;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  sms: boolean;
  frequency: 'immediate' | 'daily' | 'weekly';
  types: string[];
}

export interface SearchPreferences {
  defaultCountry: string;
  defaultSector: string;
  resultsPerPage: number;
}

// Document types
export interface Document {
  id: string;
  titleAr: string;
  titleEn: string;
  documentType: string;
  country: string;
  sector: string;
  issuingAuthority: string;
  publicationDate: string;
  effectiveDate: string;
  documentUrl: string;
  contentAr: string;
  contentEn: string;
  metadata: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface Regulation {
  id: string;
  regulationCode: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  country: string;
  sector: string;
  regulationType: string;
  effectiveDate: string;
  expiryDate: string | null;
  parentRegulationId: string | null;
  status: 'active' | 'draft' | 'expired' | 'pending';
  createdAt: string;
  updatedAt: string;
}

// Search types
export interface SearchFilters {
  query?: string;
  country?: string;
  sector?: string;
  regulationType?: string;
  dateFrom?: string;
  dateTo?: string;
  status?: string;
}

export interface SearchResult {
  documents: Document[];
  regulations: Regulation[];
  totalCount: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Compliance types
export interface ComplianceAssessment {
  id: string;
  userId: string;
  companyProfile: CompanyProfile;
  assessmentResults: AssessmentResult[];
  complianceScore: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  recommendations: Recommendation[];
  createdAt: string;
  expiresAt: string;
}

export interface CompanyProfile {
  name: string;
  country: string;
  sector: string;
  size: 'small' | 'medium' | 'large' | 'enterprise';
  operations: string[];
  regulatoryFrameworks: string[];
}

export interface AssessmentResult {
  regulationId: string;
  complianceStatus: 'compliant' | 'non-compliant' | 'partial';
  requirements: Requirement[];
  gaps: string[];
  evidence: string[];
}

export interface Requirement {
  id: string;
  description: string;
  status: 'met' | 'not-met' | 'partial';
  evidence: string[];
  deadline: string;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  estimatedCost: number;
  estimatedTimeline: string;
  actionItems: string[];
}

// Alert types
export interface RegulatoryAlert {
  id: string;
  userId: string;
  regulationId: string;
  alertType: 'new' | 'update' | 'deadline' | 'reminder';
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  severity: 'info' | 'warning' | 'critical';
  isRead: boolean;
  createdAt: string;
}

// Report types
export interface Report {
  id: string;
  userId: string;
  title: string;
  type: 'compliance' | 'regulatory' | 'trend' | 'custom';
  filters: SearchFilters;
  data: any;
  format: 'pdf' | 'excel' | 'csv';
  status: 'pending' | 'generating' | 'completed' | 'failed';
  fileUrl: string | null;
  createdAt: string;
  expiresAt: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  companyName: string;
  role: string;
  country: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// Error types
export interface ApiError {
  message: string;
  code: string;
  details?: any;
  validationErrors?: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}