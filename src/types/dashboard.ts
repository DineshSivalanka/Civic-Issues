export interface Issue {
  id: string;
  title: string;
  description: string;
  category: 'sanitation' | 'water' | 'garbage' | 'road' | 'electricity' | 'other';
  priority: 'low' | 'normal' | 'urgent';
  status: 'pending' | 'assigned' | 'in_progress' | 'resolved';
  location: string;
  reportedBy: string;
  reportedAt: string;
  assignedTo?: string;
  assignedAt?: string;
  completedAt?: string;
  photos?: string[];
  notes?: string;
}

export interface Worker {
  id: string;
  name: string;
  department: string;
  email: string;
  phone: string;
}

export interface DashboardStats {
  totalIssues: number;
  pendingIssues: number;
  assignedIssues: number;
  inProgressIssues: number;
  resolvedIssues: number;
  departmentStats: {
    department: string;
    total: number;
    resolved: number;
    pending: number;
  }[];
}
