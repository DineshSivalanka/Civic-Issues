import { Issue, Worker, DashboardStats } from '../types/dashboard';

// Mock data for issues
export const mockIssues: Issue[] = [
  {
    id: '1',
    title: 'Broken Water Pipe',
    description: 'Water pipe burst on Main Street causing flooding',
    category: 'water',
    priority: 'urgent',
    status: 'assigned',
    location: 'Main Street, Block A',
    reportedBy: 'John Doe',
    reportedAt: '2024-01-15T10:30:00Z',
    assignedTo: 'worker1',
    assignedAt: '2024-01-15T11:00:00Z'
  },
  {
    id: '2',
    title: 'Garbage Collection Missed',
    description: 'Garbage was not collected from residential area',
    category: 'garbage',
    priority: 'normal',
    status: 'in_progress',
    location: 'Residential Area, Sector 5',
    reportedBy: 'Jane Smith',
    reportedAt: '2024-01-14T08:00:00Z',
    assignedTo: 'worker3',
    assignedAt: '2024-01-14T09:00:00Z'
  },
  {
    id: '3',
    title: 'Pothole on Highway',
    description: 'Large pothole causing traffic issues',
    category: 'road',
    priority: 'urgent',
    status: 'pending',
    location: 'Highway 101, Mile 5',
    reportedBy: 'Mike Johnson',
    reportedAt: '2024-01-16T14:20:00Z'
  },
  {
    id: '4',
    title: 'Sewage Blockage',
    description: 'Sewage line blocked causing overflow',
    category: 'sanitation',
    priority: 'urgent',
    status: 'resolved',
    location: 'Downtown Area',
    reportedBy: 'Sarah Wilson',
    reportedAt: '2024-01-13T16:45:00Z',
    assignedTo: 'worker1',
    assignedAt: '2024-01-13T17:00:00Z',
    completedAt: '2024-01-14T10:30:00Z',
    photos: ['sewage-fix-1.jpg', 'sewage-fix-2.jpg']
  },
  {
    id: '5',
    title: 'Street Light Out',
    description: 'Street light not working in residential area',
    category: 'electricity',
    priority: 'normal',
    status: 'assigned',
    location: 'Oak Street, Residential',
    reportedBy: 'David Brown',
    reportedAt: '2024-01-15T19:00:00Z',
    assignedTo: 'worker2',
    assignedAt: '2024-01-16T08:00:00Z'
  }
];

// Mock data for workers
export const mockWorkers: Worker[] = [
  {
    id: 'worker1',
    name: 'John Smith',
    department: 'sanitation',
    email: 'john.smith@municipality.gov',
    phone: '+1-555-0101'
  },
  {
    id: 'worker2',
    name: 'Sarah Johnson',
    department: 'water',
    email: 'sarah.johnson@municipality.gov',
    phone: '+1-555-0102'
  },
  {
    id: 'worker3',
    name: 'Mike Wilson',
    department: 'garbage',
    email: 'mike.wilson@municipality.gov',
    phone: '+1-555-0103'
  },
  {
    id: 'worker4',
    name: 'Lisa Davis',
    department: 'road',
    email: 'lisa.davis@municipality.gov',
    phone: '+1-555-0104'
  },
  {
    id: 'worker5',
    name: 'Tom Anderson',
    department: 'electricity',
    email: 'tom.anderson@municipality.gov',
    phone: '+1-555-0105'
  }
];

// Mock dashboard stats
export const mockDashboardStats: DashboardStats = {
  totalIssues: 5,
  pendingIssues: 1,
  assignedIssues: 2,
  inProgressIssues: 1,
  resolvedIssues: 1,
  departmentStats: [
    { department: 'sanitation', total: 1, resolved: 1, pending: 0 },
    { department: 'water', total: 1, resolved: 0, pending: 0 },
    { department: 'garbage', total: 1, resolved: 0, pending: 0 },
    { department: 'road', total: 1, resolved: 0, pending: 1 },
    { department: 'electricity', total: 1, resolved: 0, pending: 0 }
  ]
};
