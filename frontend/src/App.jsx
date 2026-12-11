
import { useState, useEffect } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate
} from 'react-router-dom';

import Login from './pages/login.jsx';
import Signup from './pages/signup.jsx';
import CareerSelection from './pages/CareerSelection.jsx';
import SkillAssessment from './pages/SkillAssessment.jsx';

import './App.css';
import './Dashboard.css';

function readNotifications() {
  try {
    return JSON.parse(
      localStorage.getItem('skillscanNotifications') || '[]'
    );
  } catch {
    return [];
  }
}

function Icon({ name, size = 20 }) {
  const paths = {
    graduation: 'M2 10L12 4l10 6-10 6L2 10Z M6 12.5V17c3.5 2.5 8.5 2.5 12 0v-4.5 M22 10v6',
    brain: 'M12 3a3 3 0 0 0-5.8 1.1A3.5 3.5 0 0 0 4 10a3.5 3.5 0 0 0 1 6.5A3 3 0 0 0 8 20a3 3 0 0 0 4-2.5V3Z M12 3a3 3 0 0 1 5.8 1.1A3.5 3.5 0 0 1 20 10a3.5 3.5 0 0 1-1 6.5A3 3 0 0 1 16 20a3 3 0 0 1-4-2.5',
    home: 'm3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z',
    assessment: 'M8 3h8l4 4v14H4V3h4 M8 12h8 M8 16h8 M8 8h3',
    trophy: 'M8 21h8 M12 17v4 M7 4h10v5a5 5 0 0 1-10 0V4Z M7 6H4v2a4 4 0 0 0 4 4 M17 6h3v2a4 4 0 0 1-4 4',
    sparkle: 'm12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z M19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z',
    book: 'M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22V4.5Z M4 18a2.5 2.5 0 0 1 2.5-2.5H20',
    user: 'M20 21a8 8 0 0 0-16 0 M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
    logout: 'M10 17l5-5-5-5 M15 12H3 M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7',
    bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4',
    arrow: 'M5 12h14 M13 6l6 6-6 6',
    target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
    check: 'm5 12 4 4L19 6',
    chart: 'M3 3v18h18 M8 15l4-4 4 3 5-7',
    clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M12 6v6l4 2',
    code: 'm8 8-4 4 4 4 M16 8l4 4-4 4 M14 5l-4 14',
    cloud: 'M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 20 10a4 4 0 0 1 0 8H7Z',
    shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z M9 12l2 2 4-4',
    laptop: 'M4 5h16v11H4z M2 20h20 M9 16v4 M15 16v4',
    alert: 'M12 9v4 M12 17h.01 M10.3 3.9 2.5 18a2 2 0 0 0 1.8 3h15.4a2 2 0 0 0 1.8-3l-7.8-14.1a2 2 0 0 0-3.4 0Z'
  };

  return (
    <svg
      className="ui-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || paths.sparkle} />
    </svg>
  );
}

function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2><Icon name="graduation" size={25} /> SkillScan</h2>
        <div>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
      </nav>

      <div className="hero">
        <h1>Discover Your Skills with SkillScan</h1>
        <p>
          Assess your skills, explore career opportunities,
          and build your future with confidence.
        </p>
        <Link to="/signup">
          <button className="start-btn">Get Started</button>
        </Link>
      </div>
    </div>
  );
}

function Profile() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const selectedCareer =
    localStorage.getItem('selectedCareer') || 'Not selected';

  const firstName = user.name?.trim()?.split(' ')[0] || 'Student';

  return (
    <div className="profile-page">
      <div className="profile-container">
        <Link to="/dashboard" className="profile-back">
          ← Back to Dashboard
        </Link>

        <div className="profile-card">
          <div className="profile-avatar">
            {firstName.charAt(0).toUpperCase()}
          </div>

          <h1>My Profile</h1>
          <p className="profile-subtitle">
            View your SkillScan account information.
          </p>

          <div className="profile-details">
            <div className="profile-detail-item">
              <span>Full Name</span>
              <h3>{user.name || 'Not available'}</h3>
            </div>

            <div className="profile-detail-item">
              <span>Email Address</span>
              <h3>{user.email || 'Not available'}</h3>
            </div>

            <div className="profile-detail-item">
              <span>Selected Career</span>
              <h3>{selectedCareer}</h3>
            </div>
          </div>

          <div className="profile-footer">
            SkillScan • Assess • Improve • Grow
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState({});
  const [selectedCareer, setSelectedCareer] = useState('');
  const [assessmentResult, setAssessmentResult] = useState(null);
  const [assessmentHistory, setAssessmentHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState('');

  const [notifications, setNotifications] = useState(readNotifications);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const loadNotifications = () => {
      setNotifications(readNotifications());
    };

    window.addEventListener('skillscan:notification', loadNotifications);

    return () => {
      window.removeEventListener('skillscan:notification', loadNotifications);
    };
  }, []);

  const unreadCount = notifications.filter(
    notification => !notification.read
  ).length;

  const toggleNotifications = () => {
    const shouldOpen = !showNotifications;
    setShowNotifications(shouldOpen);

    if (shouldOpen) {
      const updatedNotifications = notifications.map(notification => ({
        ...notification,
        read: true
      }));

      setNotifications(updatedNotifications);
      localStorage.setItem(
        'skillscanNotifications',
        JSON.stringify(updatedNotifications)
      );
    }
  };

  const clearNotifications = () => {
    setNotifications([]);
    localStorage.setItem('skillscanNotifications', '[]');
  };

  const careerDetails = {
    'Software Developer': {
      icon: 'laptop',
      skills: ['Python', 'Java', 'C++', 'Problem Solving']
    },
    'Data Scientist': {
      icon: 'chart',
      skills: ['Python', 'Statistics', 'SQL', 'Data Analysis']
    },
    'AI Engineer': {
      icon: 'brain',
      skills: ['Python', 'Machine Learning', 'Mathematics']
    },
    'Web Developer': {
      icon: 'code',
      skills: ['HTML', 'CSS', 'JavaScript', 'React']
    },
    'Cybersecurity Analyst': {
      icon: 'shield',
      skills: ['Networking', 'Security', 'Linux']
    },
    'Cloud Engineer': {
      icon: 'cloud',
      skills: ['AWS', 'Networking', 'Linux', 'DevOps']
    }
  };

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
        const savedCareer = localStorage.getItem('selectedCareer') || '';
        const savedResult = JSON.parse(
          localStorage.getItem('assessmentResult') || 'null'
        );

        if (!savedUser.id) {
          navigate('/login');
          return;
        }

        setUser(savedUser);
        setSelectedCareer(savedCareer);
        setAssessmentResult(savedResult);

        setHistoryLoading(true);
        setHistoryError('');

        const response = await fetch(
          `http://localhost:5000/api/assessments/history/${savedUser.id}`
        );

        if (!response.ok) {
          throw new Error('Unable to fetch assessment history');
        }

        const historyData = await response.json();
        setAssessmentHistory(
          Array.isArray(historyData) ? historyData : []
        );
      } catch (error) {
        console.error('Dashboard error:', error);
        setHistoryError(
          'Unable to load assessment history. Please try again later.'
        );
      } finally {
        setHistoryLoading(false);
      }
    };

    loadDashboardData();
  }, [location.key, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('selectedCareer');
    localStorage.removeItem('assessmentResult');
    navigate('/login');
  };

  const selectedCareerDetails = careerDetails[selectedCareer];

  const hasCurrentResult =
    assessmentResult &&
    assessmentResult.career === selectedCareer;

  const categoryScores =
    hasCurrentResult && Array.isArray(assessmentResult.categoryScores)
      ? assessmentResult.categoryScores
      : [];

  const getPercentage = value => {
    const number = Number(value);
    if (!Number.isFinite(number)) return 0;
    return Math.max(0, Math.min(100, number));
  };

  const overallScore = hasCurrentResult
    ? getPercentage(assessmentResult.percentage)
    : 0;

  const strengths = categoryScores.filter(
    item => Number(item.percentage) >= 75
  );

  const developing = categoryScores.filter(
    item => Number(item.percentage) >= 40 && Number(item.percentage) < 75
  );

  const needsPractice = categoryScores.filter(
    item => Number(item.percentage) < 40
  );

  const careerReadiness = !hasCurrentResult
    ? 'Not Assessed'
    : overallScore >= 75
      ? 'High'
      : overallScore >= 40
        ? 'Developing'
        : 'Needs Work';

  const performanceColor = percentage => {
    if (percentage >= 75) return '#22D3EE';
    if (percentage >= 40) return '#38BDF8';
    return '#F59E0B';
  };

  const firstName = user.name?.trim()?.split(' ')[0] || 'Student';

  const recommendations = needsPractice.length > 0
    ? needsPractice
    : developing;

  return (
    <div className="dashboard-container">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Icon name="brain" size={25} />
          </div>
          <div>
            <h2>SkillScan</h2>
            <span>Assess • Improve • Grow</span>
          </div>
        </div>

        <nav className="sidebar-navigation">
          <a href="#dashboard-home" className="sidebar-link active">
            <Icon name="home" /> Dashboard
          </a>

          <Link to="/skill-assessment" className="sidebar-link">
            <Icon name="assessment" /> Career Assessment
          </Link>

          <a href="#results" className="sidebar-link">
            <Icon name="trophy" /> My Results
          </a>

          <a href="#recommendations" className="sidebar-link">
            <Icon name="sparkle" /> AI Recommendations
          </a>

          <a href="#recommendations" className="sidebar-link">
            <Icon name="book" /> Learning Resources
          </a>

          <Link to="/profile" className="sidebar-link">
            <Icon name="user" /> Profile
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <div className="promo-rocket">
              <Icon name="target" size={25} />
            </div>
            <h3>Your Career.</h3>
            <h3>Our Guidance.</h3>
            <p>Keep learning and growing every day.</p>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            <Icon name="logout" /> Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main" id="dashboard-home">
        <header className="dashboard-topbar">
          <div className="topbar-label">Student Dashboard</div>

          <div className="topbar-user">
            <div className="notification-wrapper">
              <button
                type="button"
                className="notification-icon"
                onClick={toggleNotifications}
                aria-label="Notifications"
                aria-expanded={showNotifications}
              >
                <Icon name="bell" size={19} />
                {unreadCount > 0 && (
                  <span className="notification-badge">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="notification-panel">
                  <div className="notification-panel-header">
                    <div>
                      <h3>Notifications</h3>
                      <span>
                        {notifications.length} notification
                        {notifications.length !== 1 ? 's' : ''}
                      </span>
                    </div>

                    {notifications.length > 0 && (
                      <button
                        type="button"
                        className="clear-notifications"
                        onClick={clearNotifications}
                      >
                        Clear all
                      </button>
                    )}
                  </div>

                  <div className="notification-list">
                    {notifications.length > 0 ? (
                      notifications.map(notification => (
                        <div className="notification-item" key={notification.id}>
                          <div className="notification-item-icon">
                            <Icon name="check" size={18} />
                          </div>

                          <div className="notification-item-content">
                            <h4>{notification.title}</h4>
                            <p>{notification.message}</p>
                            <span>
                              {notification.date
                                ? new Date(notification.date).toLocaleString()
                                : 'Recently'}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="notification-empty">
                        <Icon name="bell" size={28} />
                        <h4>No notifications yet</h4>
                        <p>Your assessment updates will appear here.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="user-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>
            <span>{firstName}</span>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-banner">
            <div className="welcome-text">
              <span className="welcome-tag">YOUR PERSONAL CAREER SPACE</span>
              <h1>Welcome back, <span>{firstName}!</span></h1>
              <p>
                Keep exploring your skills and unlock your
                best career path.
              </p>
              <Link to="/career-selection" className="welcome-button">
                Explore Careers <Icon name="arrow" size={17} />
              </Link>
            </div>

            <div className="welcome-art">
              <div className="welcome-orbit">
                <Icon name="sparkle" size={24} />
              </div>
              <div className="welcome-person">
                <Icon name="laptop" size={65} />
              </div>
              <div className="welcome-slogan">
                Dream Big.<br />Plan Smart.
              </div>
            </div>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-ring purple-ring">
                <span>{hasCurrentResult ? `${overallScore}%` : '--'}</span>
              </div>
              <div className="stat-info">
                <p>Overall Skill Score</p>
                <h2>{hasCurrentResult ? `${overallScore}%` : 'Not assessed'}</h2>
                <span className="stat-caption">
                  {hasCurrentResult ? 'Current assessment' : 'Take your first assessment'}
                </span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon cyan-icon">
                <Icon name="check" size={23} />
              </div>
              <div className="stat-info">
                <p>Skills Assessed</p>
                <h2>{categoryScores.length}</h2>
                <span className="stat-caption">Categories evaluated</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon violet-icon">
                <Icon name="target" size={23} />
              </div>
              <div className="stat-info">
                <p>Career Readiness</p>
                <h2 className="readiness-text">{careerReadiness}</h2>
                <span className="stat-caption">Based on your score</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon pink-icon">
                <Icon name="alert" size={23} />
              </div>
              <div className="stat-info">
                <p>Areas to Improve</p>
                <h2>{needsPractice.length}</h2>
                <span className="stat-caption">Skills needing practice</span>
              </div>
            </div>
          </section>

          <section className="dashboard-panel career-panel">
            <div className="panel-heading">
              <h2><Icon name="target" /> Your Selected Career</h2>
              <Link to="/career-selection">Change Career →</Link>
            </div>

            {selectedCareer ? (
              <>
                <div className="selected-career">
                  <div className="career-icon">
                    <Icon name={selectedCareerDetails?.icon || 'target'} size={30} />
                  </div>
                  <div className="career-description">
                    <h3>{selectedCareer}</h3>
                    <p>Skills required for your chosen career</p>
                  </div>
                </div>

                <div className="skills-list">
                  {selectedCareerDetails?.skills?.map((skill, index) => (
                    <span className="skill-item" key={index}>{skill}</span>
                  ))}
                </div>

                <Link to="/skill-assessment" className="assessment-button">
                  <Icon name="assessment" size={17} />
                  Take Skill Assessment
                </Link>
              </>
            ) : (
              <>
                <p className="empty-message">
                  You have not selected a career yet.
                </p>
                <Link to="/career-selection" className="assessment-button">
                  Select Your Career <Icon name="arrow" size={17} />
                </Link>
              </>
            )}
          </section>

          <section className="analytics-grid">
            <div className="dashboard-panel skill-overview" id="results">
              <div className="panel-heading">
                <h2><Icon name="chart" /> Your Skill Overview</h2>
              </div>

              {hasCurrentResult && categoryScores.length > 0 ? (
                <div className="overview-content">
                  <div
                    className="overview-donut"
                    style={{
                      background: `conic-gradient(#06B6D4 ${overallScore}%, #1E293B ${overallScore}% 100%)`
                    }}
                  >
                    <div className="donut-inner">
                      <strong>{overallScore}%</strong>
                      <span>Overall Score</span>
                    </div>
                  </div>

                  <div className="skill-legend">
                    {categoryScores.map((item, index) => (
                      <div className="legend-item" key={index}>
                        <span
                          className="legend-dot"
                          style={{
                            background: ['#06B6D4', '#38BDF8', '#22D3EE', '#0E7490'][index % 4]
                          }}
                        />
                        <span className="legend-name">{item.category}</span>
                        <strong>{getPercentage(item.percentage)}%</strong>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="empty-message">
                  Complete an assessment to see your skill overview.
                </p>
              )}
            </div>

            <div className="dashboard-panel strengths-panel">
              <div className="panel-heading">
                <h2><Icon name="chart" /> Strengths & Focus Areas</h2>
              </div>

              {hasCurrentResult && categoryScores.length > 0 ? (
                <div className="performance-chart">
                  <div className="chart-labels">
                    <span>100%</span><span>75%</span><span>50%</span>
                    <span>25%</span><span>0%</span>
                  </div>

                  <div className="chart-bars">
                    {categoryScores.map((item, index) => {
                      const percentage = getPercentage(item.percentage);

                      return (
                        <div className="chart-column" key={index}>
                          <div className="bar-area">
                            <div
                              className="performance-bar"
                              style={{
                                height: `${percentage}%`,
                                background: performanceColor(percentage)
                              }}
                              title={`${percentage}%`}
                            />
                          </div>
                          <span className="bar-label">{item.category}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="empty-message">
                  Your performance chart will appear after your assessment.
                </p>
              )}
            </div>
          </section>

          <section className="bottom-grid">
            <div className="dashboard-panel activity-panel">
              <div className="panel-heading">
                <h2><Icon name="clock" /> Recent Activity</h2>
              </div>

              {historyLoading ? (
                <p className="empty-message">Loading your assessment history...</p>
              ) : historyError ? (
                <p className="empty-message">{historyError}</p>
              ) : assessmentHistory.length > 0 ? (
                <div className="activity-list">
                  {assessmentHistory.slice(0, 4).map((item, index) => (
                    <div className="activity-item" key={item._id || index}>
                      <div className="activity-icon">
                        <Icon name={index === 0 ? 'check' : 'assessment'} />
                      </div>
                      <div className="activity-details">
                        <h3>{item.career} Assessment</h3>
                        <p>
                          Completed • {
                            item.completedAt
                              ? new Date(item.completedAt).toLocaleDateString()
                              : 'Date unavailable'
                          }
                        </p>
                      </div>
                      <span className="activity-score">
                        {getPercentage(item.percentage)}%
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="empty-message">
                  No previous assessments found. Complete your first
                  assessment to see your activity here.
                </p>
              )}
            </div>

            <div className="dashboard-panel ai-panel" id="recommendations">
              <div className="panel-heading">
                <h2><Icon name="sparkle" /> AI Recommendations</h2>
              </div>

              <div className="ai-recommendation-content">
                <div className="ai-robot">
                  <Icon name="brain" size={34} />
                </div>

                <div className="ai-message">
                  {hasCurrentResult ? (
                    <>
                      <h3>
                        {needsPractice.length > 0
                          ? 'Let’s strengthen your skills!'
                          : developing.length > 0
                            ? 'You are making progress!'
                            : 'Excellent performance!'}
                      </h3>

                      <p>
                        {needsPractice.length > 0
                          ? 'Focus on improving these areas:'
                          : developing.length > 0
                            ? 'Continue practising these areas:'
                            : 'Keep building on your strong performance.'}
                      </p>

                      <div className="recommendation-tags">
                        {(recommendations.length > 0
                          ? recommendations.slice(0, 3)
                          : strengths.slice(0, 3)
                        ).map((item, index) => (
                          <span key={index}>{item.category}</span>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <h3>Start your skill journey!</h3>
                      <p>
                        Complete your assessment to receive
                        personalized skill recommendations.
                      </p>
                    </>
                  )}

                  <Link to="/skill-assessment" className="ai-button">
                    Explore Assessment <Icon name="arrow" size={17} />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="bottom-grid extra-sections">
            <div className="dashboard-panel">
              <div className="panel-heading">
                <h2><Icon name="chart" /> Developing Skills</h2>
              </div>

              {developing.length > 0 ? (
                developing.map((item, index) => (
                  <div className="focus-item" key={index}>
                    <div>
                      <h3>{item.category}</h3>
                      <p>Keep practising to improve this skill.</p>
                    </div>
                    <strong>{getPercentage(item.percentage)}%</strong>
                  </div>
                ))
              ) : (
                <p className="empty-message">
                  Your developing skills will appear here after assessment.
                </p>
              )}
            </div>

            <div className="dashboard-panel">
              <div className="panel-heading">
                <h2><Icon name="alert" /> Areas Needing Practice</h2>
              </div>

              {needsPractice.length > 0 ? (
                needsPractice.map((item, index) => (
                  <div className="focus-item" key={index}>
                    <div>
                      <h3>{item.category}</h3>
                      <p>More practice is recommended.</p>
                    </div>
                    <strong>{getPercentage(item.percentage)}%</strong>
                  </div>
                ))
              ) : (
                <p className="empty-message">
                  No skills currently need extra practice.
                </p>
              )}
            </div>
          </section>

          <footer className="dashboard-footer">
            <p>SkillScan © 2026 | Assess • Improve • Grow</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/career-selection" element={<CareerSelection />} />
        <Route path="/skill-assessment" element={<SkillAssessment />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
