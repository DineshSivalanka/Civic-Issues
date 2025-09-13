import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Issue, DashboardStats } from '../types/dashboard';
import { mockIssues, mockDashboardStats } from '../data/mockData';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import './CommissionerDashboard.css';

const CommissionerDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [issues] = useState<Issue[]>(mockIssues);
  const [stats] = useState<DashboardStats>(mockDashboardStats);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  // Calculate analytics data
  const departmentPerformance = stats.departmentStats.map(dept => ({
    department: dept.department.charAt(0).toUpperCase() + dept.department.slice(1),
    resolved: dept.resolved,
    pending: dept.pending,
    total: dept.total,
    efficiency: Math.round((dept.resolved / dept.total) * 100) || 0
  }));

  const statusDistribution = [
    { name: 'Resolved', value: stats.resolvedIssues, color: '#27ae60' },
    { name: 'In Progress', value: stats.inProgressIssues, color: '#e67e22' },
    { name: 'Assigned', value: stats.assignedIssues, color: '#3498db' },
    { name: 'Pending', value: stats.pendingIssues, color: '#f39c12' }
  ];

  const priorityDistribution = [
    { name: 'Urgent', value: issues.filter(i => i.priority === 'urgent').length, color: '#e74c3c' },
    { name: 'Normal', value: issues.filter(i => i.priority === 'normal').length, color: '#f39c12' },
    { name: 'Low', value: issues.filter(i => i.priority === 'low').length, color: '#27ae60' }
  ];

  // Mock time series data for resolution trends
  const resolutionTrends = [
    { date: '2024-01-10', resolved: 12, reported: 15 },
    { date: '2024-01-11', resolved: 18, reported: 20 },
    { date: '2024-01-12', resolved: 15, reported: 18 },
    { date: '2024-01-13', resolved: 22, reported: 25 },
    { date: '2024-01-14', resolved: 19, reported: 22 },
    { date: '2024-01-15', resolved: 25, reported: 28 },
    { date: '2024-01-16', resolved: 20, reported: 23 }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'sanitation': return '🚽';
      case 'water': return '💧';
      case 'garbage': return '🗑️';
      case 'road': return '🛣️';
      case 'electricity': return '⚡';
      default: return '📋';
    }
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 80) return '#27ae60';
    if (efficiency >= 60) return '#f39c12';
    return '#e74c3c';
  };

  return (
    <div className="commissioner-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="user-info">
            <div className="user-avatar">👨‍💼</div>
            <div>
              <h1>Commissioner Dashboard</h1>
              <p>Welcome, {user?.name}</p>
            </div>
          </div>
          <div className="header-controls">
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value as '7d' | '30d' | '90d')}
              className="time-range-select"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
            <button onClick={logout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        {/* Key Metrics */}
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon">📊</div>
            <div className="metric-info">
              <h3>{stats.totalIssues}</h3>
              <p>Total Issues</p>
              <span className="metric-change positive">+12% from last month</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">✅</div>
            <div className="metric-info">
              <h3>{stats.resolvedIssues}</h3>
              <p>Resolved Issues</p>
              <span className="metric-change positive">+8% from last month</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">⏱️</div>
            <div className="metric-info">
              <h3>2.3 days</h3>
              <p>Avg Resolution Time</p>
              <span className="metric-change negative">-0.5 days from last month</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">📈</div>
            <div className="metric-info">
              <h3>{Math.round((stats.resolvedIssues / stats.totalIssues) * 100)}%</h3>
              <p>Resolution Rate</p>
              <span className="metric-change positive">+5% from last month</span>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="charts-section">
          <div className="chart-row">
            <div className="chart-container">
              <h3>Department Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={departmentPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="resolved" fill="#27ae60" name="Resolved" />
                  <Bar dataKey="pending" fill="#e74c3c" name="Pending" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-container">
              <h3>Issue Status Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry: any) => `${entry.name} ${((entry.value / statusDistribution.reduce((sum, item) => sum + item.value, 0)) * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-row">
            <div className="chart-container">
              <h3>Resolution Trends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={resolutionTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="resolved" stroke="#27ae60" strokeWidth={3} name="Resolved" />
                  <Line type="monotone" dataKey="reported" stroke="#3498db" strokeWidth={3} name="Reported" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-container">
              <h3>Priority Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={priorityDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry: any) => `${entry.name} ${((entry.value / priorityDistribution.reduce((sum, item) => sum + item.value, 0)) * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {priorityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Department Efficiency Table */}
        <div className="efficiency-section">
          <h2>Department Efficiency Report</h2>
          <div className="efficiency-table-container">
            <table className="efficiency-table">
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Total Issues</th>
                  <th>Resolved</th>
                  <th>Pending</th>
                  <th>Efficiency</th>
                  <th>Performance</th>
                </tr>
              </thead>
              <tbody>
                {departmentPerformance.map((dept, index) => (
                  <tr key={index}>
                    <td>
                      <div className="dept-cell">
                        <span className="dept-icon">{getCategoryIcon(dept.department)}</span>
                        <span>{dept.department}</span>
                      </div>
                    </td>
                    <td>{dept.total}</td>
                    <td>{dept.resolved}</td>
                    <td>{dept.pending}</td>
                    <td>
                      <div className="efficiency-bar">
                        <div 
                          className="efficiency-fill" 
                          style={{ 
                            width: `${dept.efficiency}%`,
                            backgroundColor: getEfficiencyColor(dept.efficiency)
                          }}
                        ></div>
                        <span className="efficiency-text">{dept.efficiency}%</span>
                      </div>
                    </td>
                    <td>
                      <span 
                        className="performance-badge"
                        style={{ backgroundColor: getEfficiencyColor(dept.efficiency) }}
                      >
                        {dept.efficiency >= 80 ? 'Excellent' : 
                         dept.efficiency >= 60 ? 'Good' : 'Needs Improvement'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Issues */}
        <div className="recent-issues-section">
          <h2>Recent High Priority Issues</h2>
          <div className="issues-grid">
            {issues
              .filter(issue => issue.priority === 'urgent')
              .slice(0, 6)
              .map(issue => (
                <div key={issue.id} className="issue-card">
                  <div className="issue-header">
                    <h4>{issue.title}</h4>
                    <span className="priority-badge urgent">URGENT</span>
                  </div>
                  <p className="issue-description">{issue.description}</p>
                  <div className="issue-meta">
                    <span className="issue-location">📍 {issue.location}</span>
                    <span className="issue-status" style={{ color: '#e74c3c' }}>
                      {issue.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                  <div className="issue-footer">
                    <span>Reported: {new Date(issue.reportedAt).toLocaleDateString()}</span>
                    {issue.assignedTo && (
                      <span>Assigned to: {issue.assignedTo}</span>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommissionerDashboard;
