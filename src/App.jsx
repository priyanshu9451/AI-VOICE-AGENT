import React from 'react';
import TaskList from './components/TaskList';
import VoiceInput from './components/VoiceInput';
import AddTaskForm from './components/AddTaskForm';
import './App.css';
import myProfileImage from './assets/my.jpeg';

const IconPlaceholder = ({ children }) => (
  <div className="tool-icon">
    {children}
  </div>
);
function App() {
  const taskListRef = React.useRef();
  const fetchTasks = () => {
    if (taskListRef.current) {
      taskListRef.current.fetchTasks();
    }
  };
  return (
    <>
      <div className="background-wave"></div>
      <div className="dashboard-container">
        <h1 style={{ gridColumn: '1 / -1' }}>Voice Task Agent Dashboard</h1>
        <div className="left-panel">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Agent Tasks</h2>
              <p className="card-subtitle">Overview of all the tasks the agent is currently running</p>
            </div>
            <TaskList ref={taskListRef} />
          </div>
        </div>
            <div className="card voice-agent-card">
              <div className="card-header">
                <h2 className="card-title">Voice AI Agent</h2>
                <div className="agent-tools">
                  <IconPlaceholder>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-zap"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                  </IconPlaceholder>
                  <IconPlaceholder>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-message-square"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  </IconPlaceholder>
                  <IconPlaceholder>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-settings"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09z"></path></svg>
                  </IconPlaceholder>
                  <IconPlaceholder>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-bell"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                  </IconPlaceholder>
                </div>
                <AddTaskForm fetchTasks={fetchTasks} />
                <VoiceInput fetchTasks={fetchTasks} />
              </div>
            </div>
          <div className="card my-profile-card">
            <div className="card-header">
              <h2 className="card-title">Contact Me</h2>
              <p className="card-subtitle">Below are the details to reach out to me!</p>
            </div>
            <div className="profile-contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-map-pin"><path d="M12 11c0 3.313-4.375 7.5-4.375 7.5S2 13.313 2 10s4.477-8 10-8 10 4.477 10 10-4.375 7.5-4.375 7.5C16.375 17.5 12 14.313 12 11zM12 13a2 2 0 100-4 2 2 0 000 4z"></path></svg>
                </div>
                <div className="contact-info">
                  <span className="contact-label">ADDRESS</span>
                  <span className="contact-value">Greater Noida, India</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-phone"><path d="M22 16.92v3a2 2 0 0 1-2.18 2.18l-7.73-2.18a1.5 1.5 0 0 0-1.09.21l-5.7 5.7L1.13 19.85a1.5 1.5 0 0 0 .21-1.09L2.7 11.2a2 2 0 0 1 2.18-2.18h3"></path></svg>
                </div>
                <div className="contact-info">
                  <span className="contact-label">CONTACT NUMBER</span>
                  <span className="contact-value">+91 9451814820</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-mail"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <div className="contact-info">
                  <span className="contact-label">EMAIL ADDRESS</span>
                  <span className="contact-value">aashubhatt90004@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="my-social-links">
              <h3>Find me on</h3>
              <div className="social-icons">
                <a href="https://www.linkedin.com/in/priyanshubhatt1/" target="_blank" rel="noopener noreferrer" className="social-link-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="social-link-btn"> {/* Placeholder for another social link */}
                  <svg xmlns="https://github.com/priyanshu9451" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-github"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.74.65 16 2.5a6.6 6.6 0 0 0-3 0c-2.74-1.85-3.91-.54-4.2-.62A5.44 5.44 0 0 0 3 6.96v-1.6c0-1.8 1.45-3.25 3.25-3.25z"></path></svg>
                </a>
                 <a href="#" target="_blank" rel="noopener noreferrer" className="social-link-btn"> {/* Placeholder for another social link */}
                  <svg xmlns="https://www.instagram.com/briyanshuu/" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-instagram"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
              </div>
            </div>
          </div>
        <div className="right-panel">
          <div className="right-panel-content">

            <div className="card profile-card">
              <div className="profile-header">
                <img src={myProfileImage} alt="Agent Profile" className="profile-image" />
                <div className="profile-info">
                  <h2 className="profile-name">VTA-Agent-01</h2>
                  <p className="profile-status">Status: Active</p>
                </div>
                <button className="edit-profile-btn">
                  <svg xmlns="voice-task-agent\src\assets\my.jpeg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-edit"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                </button>
              </div>
              <div className="profile-details">
                <div className="detail-item">
                  <span className="detail-label">User:</span>
                  <span className="detail-value">Priyanshu</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Last Ping:</span>
                  <span className="detail-value">12:34 PM</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Tasks Today:</span>
                  <span className="detail-value">15</span>
                </div>
              </div>
            </div>
            <div className="card stats-card">
              <div className="card-header">
                <h2 className="card-title">Key Statistics</h2>
              </div>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-value">99%</span>
                  <span className="stat-label">Response Accuracy</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">96%</span>
                  <span className="stat-label">Customer Satisfaction</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">91%</span>
                  <span className="stat-label">Task Completion Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;