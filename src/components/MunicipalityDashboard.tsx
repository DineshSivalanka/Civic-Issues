import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Issue, Worker } from '../types/dashboard';
import { mockIssues, mockWorkers } from '../data/mockData';
import './MunicipalityDashboard.css';

const MunicipalityDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [issues, setIssues] = useState<Issue[]>(mockIssues);
  const [workers] = useState<Worker[]>(mockWorkers);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedWorker, setSelectedWorker] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const assignIssueToWorker = (issueId: string, workerId: string) => {
    setIssues(prev => prev.map(issue => 
      issue.id === issueId 
        ? { 
            ...issue, 
            assignedTo: workerId,
            status: 'assigned' as const,
            assignedAt: new Date().toISOString()
          }
        : issue
    ));
    setShowAssignModal(false);
    setSelectedIssue(null);
    setSelectedWorker('');
  };

  const updateIssuePriority = (issueId: string, priority: Issue['priority']) => {
    setIssues(prev => prev.map(issue => 
      issue.id === issueId ? { ...issue, priority } : issue
    ));
  };

  const filteredIssues = issues.filter(issue => {
    const statusMatch = filterStatus === 'all' || issue.status === filterStatus;
    const priorityMatch = filterPriority === 'all' || issue.priority === filterPriority;
    const categoryMatch = filterCategory === 'all' || issue.category === filterCategory;
    return statusMatch && priorityMatch && categoryMatch;
  });

  const getStatusColor = (status: Issue['status']) => {
    switch (status) {
      case 'pending': return '#f39c12';
      case 'assigned': return '#3498db';
      case 'in_progress': return '#e67e22';
      case 'resolved': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const getPriorityColor = (priority: Issue['priority']) => {
    switch (priority) {
      case 'urgent': return '#e74c3c';
      case 'normal': return '#f39c12';
      case 'low': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const getCategoryIcon = (category: Issue['category']) => {
    switch (category) {
      case 'sanitation': return '🚽';
      case 'water': return '💧';
      case 'garbage': return '🗑️';
      case 'road': return '🛣️';
      case 'electricity': return '⚡';
      default: return '📋';
    }
  };

  const getWorkerName = (workerId: string) => {
    const worker = workers.find(w => w.id === workerId);
    return worker ? worker.name : 'Unknown';
  };

  const stats = {
    total: issues.length,
    pending: issues.filter(i => i.status === 'pending').length,
    assigned: issues.filter(i => i.status === 'assigned').length,
    inProgress: issues.filter(i => i.status === 'in_progress').length,
    resolved: issues.filter(i => i.status === 'resolved').length,
    urgent: issues.filter(i => i.priority === 'urgent').length
  };

  return (
    <div className="municipality-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="user-info">
            <div className="user-avatar">🏛️</div>
            <div>
              <h1>Municipality Dashboard</h1>
              <p>Welcome, {user?.name}</p>
            </div>
          </div>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>{stats.total}</h3>
              <p>Total Issues</p>
            </div>
          </div>
          <div className="stat-card urgent">
            <div className="stat-icon">🚨</div>
            <div className="stat-info">
              <h3>{stats.urgent}</h3>
              <p>Urgent Issues</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>{stats.pending}</h3>
              <p>Pending</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{stats.resolved}</h3>
              <p>Resolved</p>
            </div>
          </div>
        </div>

        <div className="filters-section">
          <h2>Issue Management</h2>
          <div className="filters">
            <div className="filter-group">
              <label>Status:</label>
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="assigned">Assigned</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Priority:</label>
              <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
                <option value="all">All Priority</option>
                <option value="urgent">Urgent</option>
                <option value="normal">Normal</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Category:</label>
              <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                <option value="all">All Categories</option>
                <option value="sanitation">Sanitation</option>
                <option value="water">Water</option>
                <option value="garbage">Garbage</option>
                <option value="road">Road</option>
                <option value="electricity">Electricity</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        <div className="issues-table-container">
          <table className="issues-table">
            <thead>
              <tr>
                <th>Issue</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Location</th>
                <th>Reported</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredIssues.map(issue => (
                <tr key={issue.id}>
                  <td>
                    <div className="issue-title">
                      <strong>{issue.title}</strong>
                      <p>{issue.description}</p>
                    </div>
                  </td>
                  <td>
                    <div className="category-cell">
                      <span className="category-icon">{getCategoryIcon(issue.category)}</span>
                      <span>{issue.category}</span>
                    </div>
                  </td>
                  <td>
                    <select
                      value={issue.priority}
                      onChange={(e) => updateIssuePriority(issue.id, e.target.value as Issue['priority'])}
                      className="priority-select"
                      style={{ backgroundColor: getPriorityColor(issue.priority), color: 'white' }}
                    >
                      <option value="low">Low</option>
                      <option value="normal">Normal</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </td>
                  <td>
                    <span 
                      className="status-badge" 
                      style={{ backgroundColor: getStatusColor(issue.status) }}
                    >
                      {issue.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {issue.assignedTo ? (
                      <span className="assigned-worker">
                        {getWorkerName(issue.assignedTo)}
                      </span>
                    ) : (
                      <span className="not-assigned">Not Assigned</span>
                    )}
                  </td>
                  <td>{issue.location}</td>
                  <td>{new Date(issue.reportedAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      {!issue.assignedTo && (
                        <button
                          onClick={() => {
                            setSelectedIssue(issue);
                            setShowAssignModal(true);
                          }}
                          className="assign-btn"
                        >
                          Assign
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAssignModal && selectedIssue && (
        <div className="assign-modal">
          <div className="modal-content">
            <h3>Assign Issue to Worker</h3>
            <div className="issue-info">
              <h4>{selectedIssue.title}</h4>
              <p><strong>Category:</strong> {selectedIssue.category}</p>
              <p><strong>Priority:</strong> {selectedIssue.priority}</p>
              <p><strong>Location:</strong> {selectedIssue.location}</p>
            </div>
            
            <div className="worker-selection">
              <label>Select Worker:</label>
              <select 
                value={selectedWorker} 
                onChange={(e) => setSelectedWorker(e.target.value)}
                className="worker-select"
              >
                <option value="">Choose a worker...</option>
                {workers
                  .filter(worker => worker.department === selectedIssue.category)
                  .map(worker => (
                    <option key={worker.id} value={worker.id}>
                      {worker.name} - {worker.department}
                    </option>
                  ))}
              </select>
            </div>

            <div className="modal-actions">
              <button 
                onClick={() => {
                  setShowAssignModal(false);
                  setSelectedIssue(null);
                  setSelectedWorker('');
                }}
                className="cancel-btn"
              >
                Cancel
              </button>
              <button 
                onClick={() => assignIssueToWorker(selectedIssue.id, selectedWorker)}
                disabled={!selectedWorker}
                className="assign-btn"
              >
                Assign Issue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MunicipalityDashboard;


