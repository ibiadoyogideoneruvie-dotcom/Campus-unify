import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import {
  DELTA_INSTITUTIONS,
  FACULTIES_AND_DEPARTMENTS,
  INTEREST_CATEGORIES,
  ADMISSION_STATUS_OPTIONS,
  ACADEMIC_LEVELS,
} from '../data/mockData';
import {
  X,
  Lock,
  Mail,
  Sparkles,
  ArrowRight,
  CheckCircle,
  ShieldCheck,
  Key,
  GraduationCap,
} from 'lucide-react';

export const AuthModal = () => {
  const { authModalOpen, authModalMode, closeAuth, login, register, quickSwitchPersona, allStudents, changeAdminPassword } = useAuth();
  const { addToast, setActiveTab } = useApp();

  // 'login' | 'register' | 'admin' | 'forgot'
  const [mode, setMode] = useState(authModalMode || 'login');
  const [syncedModalKey, setSyncedModalKey] = useState(`${authModalOpen}:${authModalMode}`);
  const [step, setStep] = useState(1); // 1: Basic Info, 2: Academic Info, 3: Interests

  // Admin password setup panel state
  const [showSetPasswordPanel, setShowSetPasswordPanel] = useState(false);
  const [newAdminPwd, setNewAdminPwd] = useState('');
  const [confirmAdminPwd, setConfirmAdminPwd] = useState('');

  // Form Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('');
  const [state] = useState('Delta State');
  const [institutionId, setInstitutionId] = useState('inst-1');
  const [faculty, setFaculty] = useState('Faculty of Science');
  const [department, setDepartment] = useState('Computer Science');
  const [academicLevel, setAcademicLevel] = useState('100L');
  const [admissionStatus, setAdmissionStatus] = useState('Newly Admitted');
  const [selectedInterests, setSelectedInterests] = useState(['Technology', 'Education & Study']);
  const [avatar, setAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80');

  // Sync mode and admin fields when modal opens or mode prop changes
  const currentModalKey = `${authModalOpen}:${authModalMode}`;
  if (currentModalKey !== syncedModalKey) {
    setSyncedModalKey(currentModalKey);
    if (authModalOpen && authModalMode) {
      setMode(authModalMode);
      if (authModalMode === 'admin') {
        setEmail('admin@campusunify.ng');
        setPassword('');
      }
    }
  }

  const handleSaveAdminPassword = () => {
    if (!newAdminPwd || newAdminPwd.length < 4) {
      addToast({ type: 'error', message: 'Password must be at least 4 characters long.' });
      return;
    }
    if (newAdminPwd !== confirmAdminPwd) {
      addToast({ type: 'error', message: 'Passwords do not match. Please re-enter.' });
      return;
    }
    const result = changeAdminPassword(newAdminPwd);
    if (result.success) {
      addToast({ type: 'success', message: '🔑 Admin password updated! You can now login with your new password.' });
      setPassword(newAdminPwd); // auto-fill the login field
      setNewAdminPwd('');
      setConfirmAdminPwd('');
      setShowSetPasswordPanel(false);
    } else {
      addToast({ type: 'error', message: result.error });
    }
  };

  // Avatar choices
  const AVATAR_PRESETS = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
  ];

  if (!authModalOpen) return null;

  const handleInterestToggle = (interestName) => {
    if (selectedInterests.includes(interestName)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interestName));
    } else {
      setSelectedInterests([...selectedInterests, interestName]);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      addToast({ type: 'error', message: 'Please provide both email and password' });
      return;
    }
    const res = await login(email, password);
    if (res.success) {
      addToast({ type: 'success', message: `Welcome back, ${res.user.fullName}!` });
      if (res.isAdmin || res.user.role === 'Super Admin') {
        setActiveTab('admin');
      } else {
        setActiveTab('dashboard');
      }
      closeAuth();
    } else {
      addToast({ type: 'error', message: res.error });
    }
  };

  const handleAdminLoginSubmit = async (e) => {
    e.preventDefault();
    const adminEmail = email.trim() || 'admin@campusunify.ng';
    const adminPass = password.trim() || 'admin123';

    const res = await login(adminEmail, adminPass);
    if (res.success) {
      addToast({ type: 'success', message: `Super Admin access granted: Welcome ${res.user.fullName}` });
      setActiveTab('admin');
      closeAuth();
    } else {
      addToast({ type: 'error', message: res.error || 'Admin verification failed' });
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const inst = DELTA_INSTITUTIONS.find((i) => i.id === institutionId);

    const formData = {
      fullName,
      username: username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_'),
      email,
      phone,
      password,
      state,
      institutionId,
      institutionName: inst?.name || 'Delta State University, Abraka',
      institutionAbbr: inst?.abbreviation || 'DELSU',
      faculty,
      department,
      academicLevel,
      admissionStatus,
      avatar,
      interests: selectedInterests,
    };

    // Check for duplicate username
if (allStudents.some((s) => s.username.toLowerCase() === username.trim().toLowerCase())) {
  addToast({ type: 'error', message: 'Username already taken. Please choose another.' });
  return;
}
const res = await register(formData);
    if (res.success) {
      addToast({ type: 'success', message: `Account created! Welcome to CampusUnify, ${res.user.fullName}!` });
      setActiveTab('dashboard');
      closeAuth();
    } else {
      addToast({ type: 'error', message: res.error });
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!email) {
      addToast({ type: 'error', message: 'Enter your student email' });
      return;
    }
    addToast({
      type: 'info',
      message: `Password reset instructions sent to ${email} (Check your inbox/spam folder).`,
    });
    setMode('login');
  };

  return (
    <div className="modal-overlay" onClick={closeAuth}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: mode === 'register' ? '620px' : '480px',
          padding: '28px',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: mode === 'admin' ? 'linear-gradient(135deg, #f72585, #7209b7)' : 'var(--grad-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 800,
                fontSize: '1.1rem',
              }}
            >
              {mode === 'admin' ? '🛡️' : 'CU'}
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                {mode === 'login'
                  ? 'Student Sign In'
                  : mode === 'register'
                  ? 'Create Student Account'
                  : mode === 'admin'
                  ? 'Administrator Access Portal'
                  : 'Reset Password'}
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {mode === 'login'
                  ? 'Sign in to access your campus community'
                  : mode === 'register'
                  ? `Step ${step} of 3: ${
                      step === 1 ? 'Credentials' : step === 2 ? 'Delta Institution Details' : 'Select Interests'
                    }`
                  : mode === 'admin'
                  ? 'Platform Moderation & Institutional Verification'
                  : 'Enter your student email for password recovery'}
              </p>
            </div>
          </div>
          <button
            onClick={closeAuth}
            style={{
              color: 'var(--text-muted)',
              padding: '6px',
              borderRadius: '50%',
              background: 'var(--bg-tertiary)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* 3 Main Mode Switcher Tabs */}
        {mode !== 'forgot' && (
          <div
            style={{
              display: 'flex',
              gap: '6px',
              background: 'var(--bg-tertiary)',
              padding: '4px',
              borderRadius: 'var(--radius-md)',
              marginBottom: '20px',
              border: '1px solid var(--border-color)',
            }}
          >
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setEmail('');
                setPassword('');
              }}
              style={{
                flex: 1,
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8rem',
                fontWeight: 700,
                background: mode === 'login' ? 'var(--primary)' : 'transparent',
                color: mode === 'login' ? '#ffffff' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                transition: 'all 0.15s ease',
              }}
            >
              <GraduationCap size={15} /> Student Login
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('register');
                setStep(1);
              }}
              style={{
                flex: 1,
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8rem',
                fontWeight: 700,
                background: mode === 'register' ? 'var(--primary)' : 'transparent',
                color: mode === 'register' ? '#ffffff' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                transition: 'all 0.15s ease',
              }}
            >
              <Sparkles size={14} /> Create Account
            </button>


          </div>
        )}

        {/* 1. STUDENT LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Student Email / Username
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. ejiro@delsu.edu.ng or ejiro_codes"
                  required
                  style={{ width: '100%', paddingLeft: '38px' }}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  style={{ fontSize: '0.78rem', color: 'var(--primary)' }}
                >
                  Forgot password?
                </button>
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{ width: '100%', paddingLeft: '38px' }}
                />
                <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  {showPassword ? '🙈' : '👁️'}
                </span>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '8px', padding: '12px' }}>
              Sign In to Campus Platform
            </button>

            {/* Quick Demo Switcher helper for evaluation */}
            <div
              style={{
                marginTop: '12px',
                padding: '10px',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-sm)',
                border: '1px dashed var(--border-color)',
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '6px' }}>
                ⚡ Test Personas (Click to Sign In Instantly):
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {allStudents.slice(0, 4).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      quickSwitchPersona(s.id);
                      addToast({ type: 'success', message: `Signed in as ${s.fullName} (${s.institutionAbbr})` });
                      setActiveTab('dashboard');
                      closeAuth();
                    }}
                    style={{
                      fontSize: '0.72rem',
                      padding: '4px 8px',
                      background: 'var(--bg-card)',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <span>{s.fullName.split(' ')[0]}</span>
                    <span style={{ color: 'var(--text-muted)' }}>({s.institutionAbbr})</span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              New student in Delta State?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setStep(1);
                }}
                style={{ color: 'var(--primary)', fontWeight: 700 }}
              >
                Create an Account Here
              </button>
            </div>
          </form>
        )}

        {/* 2. ADMINISTRATOR LOGIN PORTAL */}
        {mode === 'admin' && (
          <form onSubmit={handleAdminLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Info Banner */}
            <div
              style={{
                background: 'rgba(247, 37, 133, 0.1)',
                border: '1px solid rgba(247, 37, 133, 0.3)',
                borderRadius: 'var(--radius-md)',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-pink)', fontWeight: 700, fontSize: '0.86rem' }}>
                <ShieldCheck size={18} /> Official Administrator Access Portal
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Authorized access for Super Admins and Student Affairs Moderators to manage Delta State institutions, review reports, and broadcast verified notices.
              </p>
            </div>

            {/* ── CREATE / CHANGE ADMIN PASSWORD PANEL ── */}
            <div
              style={{
                border: '1px solid rgba(114, 9, 183, 0.35)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
              }}
            >
              <button
                type="button"
                onClick={() => setShowSetPasswordPanel(!showSetPasswordPanel)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  background: showSetPasswordPanel
                    ? 'rgba(114, 9, 183, 0.18)'
                    : 'rgba(114, 9, 183, 0.08)',
                  color: '#c084fc',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  transition: 'background 0.2s ease',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Key size={15} /> 🔑 Create / Change My Admin Password
                </span>
                <span style={{ fontSize: '0.78rem', opacity: 0.8 }}>
                  {showSetPasswordPanel ? '▲ Collapse' : '▼ Expand'}
                </span>
              </button>

              {showSetPasswordPanel && (
                <div
                  style={{
                    padding: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    background: 'rgba(114, 9, 183, 0.06)',
                    borderTop: '1px solid rgba(114, 9, 183, 0.2)',
                  }}
                >
                  <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Set a personal admin password. This replaces the default <code>admin123</code> and is stored securely on this device.
                  </p>
                  <div style={{ position: 'relative' }}>
                    <Lock size={15} color="#c084fc" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type="password"
                      value={newAdminPwd}
                      onChange={(e) => setNewAdminPwd(e.target.value)}
                      placeholder="New admin password (min 4 chars)"
                      style={{ width: '100%', paddingLeft: '34px', fontSize: '0.84rem' }}
                    />
                  </div>
                  <div style={{ position: 'relative' }}>
                    <Lock size={15} color="#c084fc" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type="password"
                      value={confirmAdminPwd}
                      onChange={(e) => setConfirmAdminPwd(e.target.value)}
                      placeholder="Confirm new admin password"
                      style={{ width: '100%', paddingLeft: '34px', fontSize: '0.84rem' }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveAdminPassword}
                    style={{
                      padding: '9px 16px',
                      background: 'linear-gradient(135deg, #7209b7, #480ca8)',
                      color: '#fff',
                      borderRadius: 'var(--radius-sm)',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      alignSelf: 'flex-start',
                    }}
                  >
                    <Key size={14} /> Save & Set Password
                  </button>
                </div>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Administrator Email
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@campusunify.ng"
                  required
                  style={{ width: '100%', paddingLeft: '38px' }}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Security Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your admin password"
                  required
                  style={{ width: '100%', paddingLeft: '38px' }}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{
                width: '100%',
                marginTop: '6px',
                padding: '12px',
                background: 'linear-gradient(135deg, #f72585, #7209b7)',
                boxShadow: '0 0 20px rgba(247, 37, 133, 0.35)',
              }}
            >
              <ShieldCheck size={18} /> Authenticate as Administrator
            </button>
          </form>
        )}

        {/* 3. MULTI-STEP STUDENT REGISTRATION */}
        {mode === 'register' && (
          <form onSubmit={step === 3 ? handleRegisterSubmit : (e) => { e.preventDefault(); setStep(step + 1); }}>
            {/* Step 1: Personal Credentials */}
            {step === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Osasere Kelvin"
                      required
                      style={{ width: '100%' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                      Username *
                    </label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. kelvin_delsu"
                      required
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. kelvin@student.delsu.edu.ng"
                    required
                    style={{ width: '100%' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      style={{ width: '100%' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                      Password *
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 6 characters"
                      required
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                    Choose Avatar Preset
                  </label>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    {AVATAR_PRESETS.map((avUrl, idx) => (
                      <img
                        key={idx}
                        src={avUrl}
                        alt="preset"
                        onClick={() => setAvatar(avUrl)}
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '50%',
                          cursor: 'pointer',
                          border: avatar === avUrl ? '3px solid var(--primary)' : '2px solid transparent',
                          transform: avatar === avUrl ? 'scale(1.1)' : 'scale(1)',
                          transition: 'all 0.15s ease',
                        }}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', marginTop: '10px', padding: '12px' }}
                >
                  Continue to Academic Info <ArrowRight size={16} />
                </button>
              </div>
            )}

            {/* Step 2: Academic & Institutional Info */}
            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                    Tertiary Institution (Delta State) *
                  </label>
                  <select
                    value={institutionId}
                    onChange={(e) => setInstitutionId(e.target.value)}
                    style={{ width: '100%' }}
                  >
                    {DELTA_INSTITUTIONS.map((inst) => (
                      <option key={inst.id} value={inst.id}>
                        {inst.name} ({inst.abbreviation}) - {inst.city}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                      Faculty *
                    </label>
                    <select
                      value={faculty}
                      onChange={(e) => {
                        setFaculty(e.target.value);
                        setDepartment(FACULTIES_AND_DEPARTMENTS[e.target.value]?.[0] || 'General');
                      }}
                      style={{ width: '100%' }}
                    >
                      {Object.keys(FACULTIES_AND_DEPARTMENTS).map((fac) => (
                        <option key={fac} value={fac}>
                          {fac}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                      Department *
                    </label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      style={{ width: '100%' }}
                    >
                      {(FACULTIES_AND_DEPARTMENTS[faculty] || []).map((dep) => (
                        <option key={dep} value={dep}>
                          {dep}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                      Academic Level *
                    </label>
                    <select
                      value={academicLevel}
                      onChange={(e) => setAcademicLevel(e.target.value)}
                      style={{ width: '100%' }}
                    >
                      {ACADEMIC_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                      Admission Status *
                    </label>
                    <select
                      value={admissionStatus}
                      onChange={(e) => setAdmissionStatus(e.target.value)}
                      style={{ width: '100%' }}
                    >
                      {ADMISSION_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-secondary"
                    style={{ flex: 1, padding: '10px' }}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ flex: 2, padding: '10px' }}
                  >
                    Continue to Interests <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Interests & Personalization */}
            {step === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Select interests to customize your personal campus feed, peer recommendations, and study channels:
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    maxHeight: '240px',
                    overflowY: 'auto',
                    padding: '4px',
                  }}
                >
                  {INTEREST_CATEGORIES.map((cat) => {
                    const isSelected = selectedInterests.includes(cat.name);
                    return (
                      <button
                        type="button"
                        key={cat.id}
                        onClick={() => handleInterestToggle(cat.name)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '6px 14px',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          background: isSelected ? 'var(--primary)' : 'var(--bg-tertiary)',
                          color: isSelected ? '#ffffff' : 'var(--text-primary)',
                          border: `1px solid ${isSelected ? 'var(--primary)' : 'var(--border-color)'}`,
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <span>{cat.icon}</span>
                        <span>{cat.name}</span>
                        {isSelected && <CheckCircle size={14} />}
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-secondary"
                    style={{ flex: 1, padding: '10px' }}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ flex: 2, padding: '10px' }}
                  >
                    Complete Registration 🎉
                  </button>
                </div>
              </div>
            )}
          </form>
        )}

        {/* 4. FORGOT PASSWORD FORM */}
        {mode === 'forgot' && (
          <form onSubmit={handleForgotPassword} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Your Registered Student Email
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. kelvin@student.delsu.edu.ng"
                  required
                  style={{ width: '100%', paddingLeft: '38px' }}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '6px', padding: '12px' }}>
              Send Password Reset Link
            </button>

            <button
              type="button"
              onClick={() => setMode('login')}
              className="btn-ghost"
              style={{ width: '100%' }}
            >
              Back to Sign In
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
