// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

// Interview Types
export enum InterviewStatus {
  SCHEDULED = 'scheduled',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  PENDING = 'pending',
}

export enum InterviewType {
  PHONE_SCREEN = 'phone_screen',
  TECHNICAL = 'technical',
  BEHAVIORAL = 'behavioral',
  SYSTEM_DESIGN = 'system_design',
  ONSITE = 'onsite',
  FINAL_ROUND = 'final_round',
  OTHER = 'other',
}

export interface Interview {
  id: string;
  job_id: string;
  round_number: number;
  interview_type: InterviewType;
  status: InterviewStatus;
  scheduled_date?: string;
  duration_minutes?: number;
  interviewer_name?: string;
  notes?: string;
  feedback?: string;
  createdAt: string;
  updatedAt: string;
}

// Behavioral Question Types
export interface BehavioralQuestion {
  id: string;
  question: string;
  category?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  createdAt: string;
}

// Job Types
export enum JobStatus {
  APPLIED = 'applied',
  INTERVIEWING = 'interviewing',
  OFFER = 'offer',
  REJECTED = 'rejected',
  WITHDRAWN = 'withdrawn',
}

export interface Job {
  id: string;
  user_id: string;
  company_name: string;
  job_title: string;
  job_url: string;
  job_description: string;
  location?: string;
  salary_range?: string;
  status: JobStatus;
  behavioral_questions: BehavioralQuestion[];
  interview_ids: string[];
  applied_date?: string;
  createdAt: string;
  updatedAt: string;
}

// Form Types
export interface JobFormData {
  job_url: string;
  company_name?: string;
  job_title?: string;
  job_description?: string;
  location?: string;
  salary_range?: string;
  applied_date?: string;
}

export interface InterviewFormData {
  round_number: number;
  interview_type: InterviewType;
  status: InterviewStatus;
  scheduled_date?: string;
  duration_minutes?: number;
  interviewer_name?: string;
  notes?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Filter and Sort Types
export interface JobFilters {
  status?: JobStatus[];
  company?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface SortOptions {
  field: 'createdAt' | 'company_name' | 'applied_date' | 'status';
  order: 'asc' | 'desc';
}
