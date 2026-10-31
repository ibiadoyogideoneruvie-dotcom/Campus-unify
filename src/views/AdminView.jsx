import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { DELTA_INSTITUTIONS } from '../data/mockData';
import {
  ShieldCheck,
  Users,
  MessageSquare,
  ShoppingBag,
  AlertTriangle,
  Send,
  CheckCircle,
  XCircle,
  Building,
  Sparkles,
  Key,
  Lock,
} from 'lucide-react';

export const AdminView = () => {
  const { user, changeAdminPassword } = useAuth();
  const { posts, products, addToast } = useApp();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'reports' | 'announce' | 'institutions' | 'security'

  // Admin Password Change State
  const [secNewPwd, setSecNewPwd] = useState('');
  const [secConfirmPwd, setSecConfirmPwd] = useState('');

  const handleChangeAdminPassword = (e) => {
    e.preventDefault();
    if (!secNewPwd || secNewPwd.length < 4) {
      addToast({ type: 'error', message: 'Password must be at least 4 characters long.' });
      return;
    }
    if (secNewPwd !== secConfirmPwd) {
      addToast({ type: 'error', message: 'Passwords do not match. Please re-enter and confirm.' });
      return;
    }
    const result = changeAdminPassword(secNewPwd);
    if (result.success) {
      addToast({ type: 'success', message: '\uD83D\uDD11 Admin password changed successfully! Use your new password next time you login.' });
      setSecNewPwd('');
      setSecConfirmPwd('');
    } else {
      addToast({ type: 'error', message: result.error });
    }
  };

  // Announcement Form State
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annTarget, setAnnTarget] = useState('All Students');
  const [annInst, setAnnInst] = useState('Delta State University, Abraka (DELSU)');

  // Sample reported content
  const [reports, setReports] = useState([
    {
      id: 'rep-1',
      reporter: 'Blessing Chukwuma (FUPRE)',
      reason: 'Spam WhatsApp link in comments',
      targetContent: 'Join my crypto giveaway group here: wa.me/234...',
      status: 'pending',
      date: '2 hours ago',
    },
    {
      id: 'rep-2',
      reporter: 'Ejiro Oghenekaro (DELSU)',
      reason: 'Misleading Post-UTME cutoff mark announcement',
      targetContent: 'DELSU cutoff for medicine is now 150 points...',
      status: 'pending',
      date: '1 day ago',
    },
  ]);

  const handleResolveReport = (reportId, action) => {
    setReports(reports.map((r) => (r.id === reportId ? { ...r, status: action } : r)));
    addToast({
      type: 'success',
      message: `Report ${action === 'dismissed' ? 'dismissed' : 'resolved and offending post moderated'}.`,
    });
  };

  const handlePublishOfficialAnnouncement = (e) => {
    e.preventDefault();
    if (!annTitle || !annBody) return;

    addToast({
      type: 'success',
      message: 'Official verified bulletin published to School Info Hub!',
    });
    setAnnTitle('');
    setAnnBody('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div
        className="glass-panel"
        style={{
          padding: '24px',
          background: 'var(--grad-hero)',
          color: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <ShieldCheck size={28} />
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>
              CampusUnify Administrative Hub
            </h2>
          </div>
          <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>
            Authorized portal for community moderation, verified school publishing, and network analytics.
          </p>
        </div>

        <span className="badge badge-purple" style={{ background: 'rgba(255,255,255,0.25)', color: '#fff', fontSize: '0.8rem' }}>
          Role: {user?.role || 'Super Admin'}
        </span>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
        {[
          { id: 'overview', label: 'Platform Metrics' },
          { id: 'reports', label: `Moderation Reports (${reports.filter((r) => r.status === 'pending').length})` },
          { id: 'announce', label: 'Publish Verified Bulletin' },
          { id: 'institutions', label: 'Delta Institutions' },
          { id: 'security', label: '\uD83D\uDD10 Admin Security' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '8px 16px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.86rem',
                fontWeight: isActive ? 700 : 500,
                background: isActive ? 'var(--bg-secondary)' : 'transparent',
                color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                border: isActive ? '1px solid var(--border-color)' : '1px solid transparent',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: METRICS OVERVIEW */}
      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px',
            }}
          >
            {[
              { label: 'Total Registered Students', val: '38,420', icon: Users, color: '#3a86ff' },
              { label: 'Community Posts', val: `${posts.length + 1200}`, icon: MessageSquare, color: '#7209b7' },
              { label: 'Marketplace Listings', val: `${products.length + 84}`, icon: ShoppingBag, color: '#10b981' },
              { label: 'Flagged Content', val: `${reports.length}`, icon: AlertTriangle, color: '#f59e0b' },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="glass-panel" style={{ padding: '20px', background: 'var(--bg-secondary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{stat.label}</span>
                    <Icon size={18} color={stat.color} />
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '8px' }}>{stat.val}</div>
                </div>
              );
            })}
          </div>

          <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-secondary)' }}>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px' }}>
              Delta State Campus Activity Breakdown
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { school: 'Delta State University (DELSU), Abraka', pct: 45, students: '17,280' },
                { school: 'Federal University of Petroleum Resources (FUPRE), Effurun', pct: 24, students: '9,220' },
                { school: 'Dennis Osadebay University (DOU), Asaba', pct: 15, students: '5,760' },
                { school: 'Delta State University of Science & Tech (DSUST), Ozoro', pct: 10, students: '3,840' },
                { school: 'University of Delta (UNIDEL), Agbor', pct: 6, students: '2,320' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                    <span style={{ fontWeight: 600 }}>{item.school}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{item.students} students ({item.pct}%)</span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg-tertiary)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${item.pct}%`, height: '100%', background: 'var(--primary)', borderRadius: '3px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MODERATION REPORTS */}
      {activeTab === 'reports' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {reports.map((rep) => (
            <div
              key={rep.id}
              className="glass-panel"
              style={{
                padding: '20px',
                background: 'var(--bg-secondary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-amber">Reported: {rep.reason}</span>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{rep.date}</span>
              </div>

              <div
                style={{
                  background: 'var(--bg-tertiary)',
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.86rem',
                  fontStyle: 'italic',
                }}
              >
                "{rep.targetContent}"
              </div>

              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Report filed by: <strong>{rep.reporter}</strong> • Status:{' '}
                <span style={{ textTransform: 'capitalize', fontWeight: 700, color: rep.status === 'pending' ? 'var(--accent-gold)' : 'var(--accent-emerald)' }}>
                  {rep.status}
                </span>
              </div>

              {rep.status === 'pending' && (
                <div style={{ display: 'flex', gap: '10px', paddingTop: '8px', borderTop: '1px solid var(--border-color)' }}>
                  <button
                    onClick={() => handleResolveReport(rep.id, 'moderated')}
                    className="btn-primary"
                    style={{ padding: '6px 14px', fontSize: '0.78rem', background: '#ef4444' }}
                  >
                    Delete Content & Warn User
                  </button>
                  <button
                    onClick={() => handleResolveReport(rep.id, 'dismissed')}
                    className="btn-secondary"
                    style={{ padding: '6px 14px', fontSize: '0.78rem' }}
                  >
                    Dismiss Report
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: PUBLISH OFFICIAL BULLETIN */}
      {activeTab === 'announce' && (
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-secondary)' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>
            Publish Verified Tertiary Bulletin
          </h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '18px' }}>
            Official notices are marked with the green Verified School badge and highlighted on student dashboards.
          </p>

          <form onSubmit={handlePublishOfficialAnnouncement} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                Bulletin Title *
              </label>
              <input
                type="text"
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder="e.g. DELSU 2026/2027 Matriculation Ceremony Date & Gown Collection"
                required
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Target University
                </label>
                <select
                  value={annInst}
                  onChange={(e) => setAnnInst(e.target.value)}
                  style={{ width: '100%' }}
                >
                  {DELTA_INSTITUTIONS.map((inst) => (
                    <option key={inst.id} value={inst.name}>{inst.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Target Audience
                </label>
                <select
                  value={annTarget}
                  onChange={(e) => setAnnTarget(e.target.value)}
                  style={{ width: '100%' }}
                >
                  <option value="All Students">All Students</option>
                  <option value="Aspirant">Aspirants</option>
                  <option value="Newly Admitted">Newly Admitted (Freshmen)</option>
                  <option value="Returning Student">Returning Students</option>
                  <option value="Final-Year Student">Final-Year Students</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                Bulletin Content & Guidelines *
              </label>
              <textarea
                value={annBody}
                onChange={(e) => setAnnBody(e.target.value)}
                rows={5}
                required
                placeholder="Write full announcement guidelines, deadlines, and requirements..."
                style={{ width: '100%' }}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '10px 24px' }}>
              <Send size={16} /> Publish Verified Notice
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: DELTA INSTITUTIONS LIST */}
      {activeTab === 'institutions' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {DELTA_INSTITUTIONS.map((inst) => (
            <div key={inst.id} className="glass-panel" style={{ padding: '20px', background: 'var(--bg-secondary)' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{inst.logo}</div>
              <h4 style={{ fontWeight: 700, fontSize: '0.95rem' }}>{inst.name}</h4>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {inst.type} • {inst.city}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--primary)', marginTop: '8px' }}>
                Verified Campuses: {inst.campuses.join(', ')}
              </div>
            </div>
          ))}
        </div>
      )}
      {/* TAB 5: ADMIN SECURITY & PASSWORD */}
      {activeTab === 'security' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            className="glass-panel"
            style={{
              padding: '24px',
              background: 'var(--bg-secondary)',
              border: '1px solid rgba(114, 9, 183, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <Key size={22} color="#c084fc" />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Admin Security & Password</h3>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.6 }}>
              Set or change the master password for administrator access to CampusUnify. Once changed,
              the new password will be required at every login to the Admin Portal. It is stored securely
              in your browser's local storage on this device.
            </p>

            <div
              style={{
                padding: '14px',
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: 'var(--radius-md)',
                marginBottom: '20px',
                fontSize: '0.8rem',
                color: '#fbbf24',
                lineHeight: 1.5,
              }}
            >
              ⚠️ <strong>Security Notice:</strong> Always use a strong, unique password. Do NOT share your admin credentials
              with any student or third party. The default password is <code>admin123</code> — change it immediately if you haven't already.
            </div>

            <form onSubmit={handleChangeAdminPassword} style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '480px' }}>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  New Admin Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="password"
                    value={secNewPwd}
                    onChange={(e) => setSecNewPwd(e.target.value)}
                    placeholder="Minimum 4 characters"
                    required
                    style={{ width: '100%', paddingLeft: '38px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  Confirm New Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="password"
                    value={secConfirmPwd}
                    onChange={(e) => setSecConfirmPwd(e.target.value)}
                    placeholder="Re-enter new password"
                    required
                    style={{ width: '100%', paddingLeft: '38px' }}
                  />
                </div>
              </div>

              {secNewPwd && secConfirmPwd && (
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: secNewPwd === secConfirmPwd ? 'var(--accent-emerald)' : 'var(--accent-pink)',
                  }}
                >
                  {secNewPwd === secConfirmPwd ? '✅ Passwords match' : '❌ Passwords do not match'}
                </div>
              )}

              <button
                type="submit"
                className="btn-primary"
                style={{
                  alignSelf: 'flex-start',
                  padding: '10px 24px',
                  background: 'linear-gradient(135deg, #7209b7, #480ca8)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Key size={16} /> Save New Admin Password
              </button>
            </form>
          </div>

          {/* Admin Info Card */}
          <div className="glass-panel" style={{ padding: '20px', background: 'var(--bg-secondary)' }}>
            <h4 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '10px' }}>Current Administrator Profile</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <img
                src={user?.avatar}
                alt={user?.fullName}
                style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }}
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{user?.fullName}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>@{user?.username} • {user?.role}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{user?.institutionName}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
