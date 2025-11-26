// Export all types from mock data
export * from '../data/mockData';

// Additional types for component props and application state
export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  badge?: number;
}

export interface NotificationItem {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface SearchFilters {
  query: string;
  documentTypes: string[];
  programAreas: string[];
  vendors: string[];
  dateRange: {
    from: string;
    to: string;
  };
  status: string[];
  valueRange: {
    min: number;
    max: number;
  };
  tags: string[];
}

export interface SearchResult {
  id: string;
  type: 'contract' | 'solicitation' | 'project' | 'vendor';
  title: string;
  description: string;
  relevance: number;
  metadata: Record<string, any>;
}

export interface TableColumn<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  render?: (value: any, item: T) => React.ReactNode;
}

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'date' | 'select' | 'textarea' | 'checkbox';
  required?: boolean;
  options?: Array<{ label: string; value: any }>;
  validation?: {
    min?: number;
    max?: number;
    pattern?: RegExp;
    message?: string;
  };
}

export type UserRole = 'Procurement Manager' | 'Program Manager' | 'Legal Counsel' | 'IT Security Reviewer' | 'Executive Director';
export type Priority = 'high' | 'medium' | 'low';
export type ContractStatus = 'active' | 'fully-executed' | 'expired';
export type ProjectStatus = 'planning' | 'active' | 'published' | 'completed';
export type SolicitationStatus = 'draft' | 'under-review' | 'approved' | 'published';