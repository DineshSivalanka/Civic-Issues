import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Issue } from '../types/dashboard';
import { mockIssues } from '../data/mockData';
import AuthTest from './AuthTest';
import './WorkerDashboard.css';

const WorkerDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [issues, setIssues] = useState<Issue[]>(mockIssues);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [showPhotoUpload, setShowPhotoUpload] = useState(false);
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([]);

  // Filter issues assigned to current worker
  const assignedIssues = issues.filter(issue => 
    issue.assignedTo === user?.id && issue.status !== 'resolved'
  );

  const updateIssueStatus = (issueId: string, newStatus: Issue['status']) => {
    setIssues(prev => prev.map(issue => 
      issue.id === issueId 
        ? { 
            ...issue, 
            status: newStatus,
            completedAt: newStatus === 'resolved' ? new Date().toISOString() : issue.completedAt
          }
        : issue
    ));
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newPhotos = Array.from(files).map(file => URL.createObjectURL(file));
      setUploadedPhotos(prev => [...prev, ...newPhotos]);
    }
  };

  const completeTask = (issueId: string) => {
    updateIssueStatus(issueId, 'resolved');
    setSelectedIssue(null);
    setShowPhotoUpload(false);
    setUploadedPhotos([]);
  };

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

  return (
    <div className="worker-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="user-info">
            <div className="user-avatar">👷</div>
            <div>
              <h1>Welcome, {user?.name}</h1>
              <p>{user?.department?.charAt(0).toUpperCase()}{user?.department?.slice(1)} Department</p>
            </div>
          </div>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </header>

      <div className="dashboard-content">
        <AuthTest />
        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-info">
              <h3>{assignedIssues.length}</h3>
              <p>Assigned Tasks</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>{assignedIssues.filter(i => i.status === 'in_progress').length}</h3>
              <p>In Progress</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{issues.filter(i => i.assignedTo === user?.id && i.status === 'resolved').length}</h3>
              <p>Completed</p>
            </div>
          </div>
        </div>

        <div className="tasks-section">
          <h2>Your Assigned Tasks</h2>
          <div className="tasks-grid">
            {assignedIssues.map(issue => (
              <div key={issue.id} className="task-card">
                <div className="task-header">
                  <h3>{issue.title}</h3>
                  <div className="task-badges">
                    <span 
                      className="priority-badge" 
                      style={{ backgroundColor: getPriorityColor(issue.priority) }}
                    >
                      {issue.priority.toUpperCase()}
                    </span>
                    <span 
                      className="status-badge" 
                      style={{ backgroundColor: getStatusColor(issue.status) }}
                    >
                      {issue.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="task-details">
                  <p><strong>📍 Location:</strong> {issue.location}</p>
                  <p><strong>📝 Description:</strong> {issue.description}</p>
                  <p><strong>📅 Reported:</strong> {new Date(issue.reportedAt).toLocaleDateString()}</p>
                </div>

                <div className="task-actions">
                  {issue.status === 'assigned' && (
                    <button 
                      onClick={() => updateIssueStatus(issue.id, 'in_progress')}
                      className="action-btn start-btn"
                    >
                      Start Task
                    </button>
                  )}
                  
                  {issue.status === 'in_progress' && (
                    <>
                      <button 
                        onClick={() => {
                          setSelectedIssue(issue);
                          setShowPhotoUpload(true);
                        }}
                        className="action-btn photo-btn"
                      >
                        📸 Add Photos
                      </button>
                      <button 
                        onClick={() => completeTask(issue.id)}
                        className="action-btn complete-btn"
                      >
                        ✅ Complete Task
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showPhotoUpload && selectedIssue && (
        <div className="photo-upload-modal">
          <div className="modal-content">
            <h3>Upload Completion Photos</h3>
            <p>Task: {selectedIssue.title}</p>
            
            <div className="photo-upload-area">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handlePhotoUpload}
                className="photo-input"
              />
              <div className="upload-prompt">
                <div className="upload-icon">📷</div>
                <p>Click to upload photos or drag and drop</p>
              </div>
            </div>

            {uploadedPhotos.length > 0 && (
              <div className="uploaded-photos">
                <h4>Uploaded Photos:</h4>
                <div className="photos-grid">
                  {uploadedPhotos.map((photo, index) => (
                    <img key={index} src={photo} alt={`Upload ${index + 1}`} className="uploaded-photo" />
                  ))}
                </div>
              </div>
            )}

            <div className="modal-actions">
              <button 
                onClick={() => {
                  setShowPhotoUpload(false);
                  setSelectedIssue(null);
                  setUploadedPhotos([]);
                }}
                className="cancel-btn"
              >
                Cancel
              </button>
              <button 
                onClick={() => completeTask(selectedIssue.id)}
                className="complete-btn"
              >
                Complete Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkerDashboard;
