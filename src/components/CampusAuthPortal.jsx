import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { DELTA_INSTITUTIONS } from '../data/mockData';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  School,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  XCircle,
  GraduationCap,
} from 'lucide-react';
import './CampusAuthPortal.css';

export const CampusAuthPortal = () => {
  const { login, register, allStudents } = useAuth();
  const { addToast, setActiveTab } = useApp();

  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'admin'
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [identifier, setIdentifier] = useState(''); // username or email
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [institutionId, setInstitutionId] = useState('inst-1');

  // Real-time username check
  const trimmedUsername = username.trim().toLowerCase();
  const isUsernameTaken =
    trimmedUsername.length > 2 &&
    allStudents.some(
      (s) =>
        s.username?.toLowerCase() === trimmedUsername ||
        s.email?.toLowerCase().startsWith(trimmedUsername)
    );

  // Real-time password validation for registration
  const passwordMeetsLength = password.length >= 6;
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  // Handle Login Submission
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      addToast({ type: 'error', message: 'Please enter your username/email and password.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await login(identifier.trim(), password);
      if (res.success) {
        addToast({ type: 'success', message: `Welcome back, ${res.user.fullName}!` });
        if (res.isAdmin || res.user.role === 'Super Admin') {
          setActiveTab('admin');
        } else {
          setActiveTab('dashboard');
        }
      } else {
        addToast({ type: 'error', message: res.error || 'Authentication failed.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Register Submission
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || !username.trim() || !email.trim() || !password) {
      addToast({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    if (isUsernameTaken) {
      addToast({ type: 'error', message: `Username "${username}" is already taken. Please choose another.` });
      return;
    }

    if (!passwordMeetsLength) {
      addToast({ type: 'error', message: 'Password must be at least 6 characters long.' });
      return;
    }

    if (password !== confirmPassword) {
      addToast({ type: 'error', message: 'Passwords do not match. Please verify.' });
      return;
    }

    const selectedInst = DELTA_INSTITUTIONS.find((i) => i.id === institutionId);

    setIsSubmitting(true);
    try {
      const res = await register({
        fullName: fullName.trim(),
        username: username.trim(),
        email: email.trim().toLowerCase(),
        password,
        institutionId,
        institutionName: selectedInst?.name || 'Delta State University, Abraka',
        institutionAbbr: selectedInst?.abbreviation || 'DELSU',
        faculty: 'Faculty of Science',
        department: 'Computer Science',
        academicLevel: '100L',
        admissionStatus: 'Newly Admitted',
        interests: ['Technology', 'Education & Study'],
      });

      if (res.success) {
        addToast({ type: 'success', message: `Account created! Welcome to CampusUnify, ${res.user.fullName}!` });
        setActiveTab('dashboard');
      } else {
        addToast({ type: 'error', message: res.error || 'Registration failed.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Quick Master Admin Login Shortcut (Direct 1-Click Access)
  const handleQuickMasterAdmin = async () => {
    setIdentifier('IBGOO1');
    setPassword('Bigi001');
    setMode('login');
    setIsSubmitting(true);
    try {
      const res = await login('IBGOO1', 'Bigi001');
      if (res.success) {
        addToast({ type: 'success', message: '👑 Super Admin Access Granted! Welcome Master Admin IBGOO1.' });
        setActiveTab('admin');
      } else {
        addToast({ type: 'error', message: res.error || 'Authentication failed.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Quick Student Demo Login
  const handleQuickStudentDemo = async () => {
    const demoUser = allStudents.find((s) => s.role !== 'Super Admin') || allStudents[0];
    if (!demoUser) {
      addToast({ type: 'error', message: 'No demo student profile available yet.' });
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await login(demoUser.email || demoUser.username, 'student123');
      if (res.success) {
        addToast({ type: 'success', message: `Welcome to CampusUnify, ${res.user.fullName}!` });
        setActiveTab('dashboard');
      } else {
        addToast({ type: 'error', message: res.error || 'Demo login failed.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="campus-portal-container">
      {/* LEFT COLUMN: Hero & Delta State Showcase */}
      <div className="portal-hero-section">
        <div className="portal-hero-overlay"></div>
        <div className="portal-hero-content">
          <div className="portal-badge">
            <School size={15} />
            <span>DELTA STATE HIGHER INSTITUTIONS NETWORK</span>
          </div>

          <h1 className="portal-hero-title">
            Delta State's Premier <span className="highlight-text">Campus Ecosystem</span> Awaits You.
          </h1>

          <p className="portal-hero-subtitle">
            Sign in to unlock verified cross-campus collaboration, academic materials, SUG leadership updates,
            the peer-to-peer student marketplace, and campus gaming tournaments across Delta State.
          </p>

          <div className="portal-stats-row">
            <div className="portal-stat-item">
              <span className="stat-number">8+</span>
              <span className="stat-label">INSTITUTIONS</span>
            </div>
            <div className="portal-stat-divider"></div>
            <div className="portal-stat-item">
              <span className="stat-number">25,000+</span>
              <span className="stat-label">STUDENTS</span>
            </div>
            <div className="portal-stat-divider"></div>
            <div className="portal-stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">VERIFIED ACCESS</span>
            </div>
          </div>

          {/* Master Admin Direct Access Button */}
          <div className="portal-master-badge" onClick={handleQuickMasterAdmin}>
            <ShieldCheck size={16} color="#eab308" />
            <span>Master Admin Access: <strong>IBGOO1</strong> (Click to auto-fill)</span>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Advanced Authentication Card */}
      <div className="portal-auth-section">
        <div className="portal-auth-card">
          {/* Brand Header */}
          <div className="auth-brand-header">
            <div className="auth-brand-icon">
              <GraduationCap size={28} />
            </div>
            <div>
              <h2 className="auth-brand-name">CampusUnify</h2>
              <p className="auth-brand-desc">Delta State Unified Student Portal</p>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab-btn ${mode === 'login' ? 'active' : ''}`}
              onClick={() => setMode('login')}
            >
              Sign In
            </button>
            <button
              type="button"
              className={`auth-tab-btn ${mode === 'register' ? 'active' : ''}`}
              onClick={() => setMode('register')}
            >
              Create Account
            </button>
          </div>

          {/* SIGN IN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="portal-form">
              <div className="form-heading">
                <h3>Welcome Back</h3>
                <p>Sign in to access your campus dashboard & network.</p>
              </div>

              <div className="portal-input-group">
                <label>USERNAME OR EMAIL</label>
                <div className="input-wrapper">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="e.g. IBGOO1 or student@delsu.edu.ng"
                    required
                    autoFocus
                  />
                </div>
              </div>

              <div className="portal-input-group">
                <label>PASSWORD</label>
                <div className="input-wrapper">
                  <Lock size={18} className="input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your account password"
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="portal-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>AUTHENTICATING...</span>
                ) : (
                  <>
                    <span>ACCESS CAMPUS NETWORK</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <button
                type="button"
                className="portal-demo-btn"
                onClick={handleQuickStudentDemo}
                disabled={isSubmitting}
              >
                <span>⚡ Quick Student Demo Access (Instant)</span>
              </button>
            </form>
          )}

          {/* CREATE ACCOUNT FORM */}
          {mode === 'register' && (
            <form onSubmit={handleRegister} className="portal-form">
              <div className="form-heading">
                <h3>Create Verified Student Account</h3>
                <p>Join thousands of Delta State students on CampusUnify.</p>
              </div>

              <div className="portal-input-group">
                <label>FULL NAME</label>
                <div className="input-wrapper">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Gideon Eruvie"
                    required
                  />
                </div>
              </div>

              <div className="portal-input-group">
                <label>
                  USERNAME{' '}
                  {trimmedUsername.length > 2 && (
                    <span className={isUsernameTaken ? 'text-taken' : 'text-avail'}>
                      {isUsernameTaken ? '• Username Already Taken' : '• Available'}
                    </span>
                  )}
                </label>
                <div className="input-wrapper">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Choose unique username (e.g. gideon01)"
                    required
                  />
                  {trimmedUsername.length > 2 && (
                    <span className="valid-status-icon">
                      {isUsernameTaken ? (
                        <XCircle size={17} color="#ef4444" />
                      ) : (
                        <CheckCircle2 size={17} color="#22c55e" />
                      )}
                    </span>
                  )}
                </div>
              </div>

              <div className="portal-input-group">
                <label>EMAIL ADDRESS</label>
                <div className="input-wrapper">
                  <User size={18} className="input-icon" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    required
                  />
                </div>
              </div>

              <div className="portal-input-group">
                <label>HIGHER INSTITUTION (DELTA STATE)</label>
                <div className="input-wrapper">
                  <School size={18} className="input-icon" />
                  <select
                    value={institutionId}
                    onChange={(e) => setInstitutionId(e.target.value)}
                  >
                    {DELTA_INSTITUTIONS.map((inst) => (
                      <option key={inst.id} value={inst.id}>
                        {inst.abbreviation} - {inst.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="portal-input-group">
                <label>PASSWORD (MIN. 6 CHARACTERS)</label>
                <div className="input-wrapper">
                  <Lock size={18} className="input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create secure password"
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="portal-input-group">
                <label>
                  CONFIRM PASSWORD{' '}
                  {confirmPassword.length > 0 && (
                    <span className={passwordsMatch ? 'text-avail' : 'text-taken'}>
                      {passwordsMatch ? '• Passwords Match' : '• Does Not Match'}
                    </span>
                  )}
                </label>
                <div className="input-wrapper">
                  <Lock size={18} className="input-icon" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password-btn"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="portal-submit-btn"
                disabled={isSubmitting || isUsernameTaken}
              >
                {isSubmitting ? (
                  <span>CREATING ACCOUNT...</span>
                ) : (
                  <>
                    <span>CREATE STUDENT ACCOUNT</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Footer Security Notice */}
          <div className="portal-footer">
            <p>
              🔒 Secured by CampusUnify Delta State • Academic Identity Protection.
              <br />
              Master Admin Account: <strong style={{ color: '#eab308' }}>IBGOO1</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
