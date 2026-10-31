import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import {
  Settings,
  Shield,
  Bell,
  Moon,
  Sun,
  Lock,
  UserCheck,
  Eye,
  LogOut,
  Trash2,
  Check,
} from 'lucide-react';

export const SettingsView = () => {
  const { user, logout, updateProfile } = useAuth();
  const { theme, toggleTheme, addToast } = useApp();

  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    showPhone: false,
    showEmail: false,
    allowDirectMessages: true,
  });

  const [notifSettings, setNotifSettings] = useState({
    likesAndComments: true,
    directMessages: true,
    schoolAnnouncements: true,
    marketplaceAlerts: true,
  });

  const handlePrivacyToggle = (key) => {
    const updated = { ...privacy, [key]: !privacy[key] };
    setPrivacy(updated);
    addToast({ type: 'info', message: 'Privacy preferences saved' });
  };

  const handleNotifToggle = (key) => {
    const updated = { ...notifSettings, [key]: !notifSettings[key] };
    setNotifSettings(updated);
    addToast({ type: 'info', message: 'Notification preferences updated' });
  };

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Settings size={26} color="var(--primary)" />
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Account & Privacy Settings</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Manage your personal data visibility, security, notifications, and campus preferences.
          </p>
        </div>
      </div>

      {/* 1. Theme & Appearance */}
      <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          {theme === 'dark' ? <Moon size={18} color="var(--primary)" /> : <Sun size={18} color="var(--accent-gold)" />}
          Interface Theme
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          Choose between sleek deep-navy dark mode and clean daylight theme.
        </p>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => theme !== 'dark' && toggleTheme()}
            className={theme === 'dark' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 20px', fontSize: '0.85rem' }}
          >
            <Moon size={15} /> Dark Mode
          </button>
          <button
            onClick={() => theme !== 'light' && toggleTheme()}
            className={theme === 'light' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 20px', fontSize: '0.85rem' }}
          >
            <Sun size={15} /> Light Mode
          </button>
        </div>
      </div>

      {/* 2. Privacy & Data Control */}
      <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Shield size={18} color="var(--accent-emerald)" />
          Profile Visibility & Privacy
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {[
            {
              key: 'publicProfile',
              title: 'Public Student Profile',
              desc: 'Allow students from other Delta State institutions to view your posts and bio.',
            },
            {
              key: 'showPhone',
              title: 'Show Phone Number to Verified Students',
              desc: 'Display contact digits for campus trade and WhatsApp groups.',
            },
            {
              key: 'showEmail',
              title: 'Show Institutional Email Address',
              desc: 'Allow academic coordinators and tutors to view your university email.',
            },
            {
              key: 'allowDirectMessages',
              title: 'Allow Peer Direct Messages',
              desc: 'Permit fellow students to message you without prior follow relationship.',
            },
          ].map((item) => (
            <div
              key={item.key}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 14px',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.title}</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px' }}>{item.desc}</div>
              </div>
              <input
                type="checkbox"
                checked={privacy[item.key]}
                onChange={() => handlePrivacyToggle(item.key)}
                style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary)' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Notification Preferences */}
      <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Bell size={18} color="var(--accent-pink)" />
          Notification Alerts
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {[
            { key: 'likesAndComments', title: 'Post Interactions (Likes & Replies)' },
            { key: 'directMessages', title: 'Direct Messages & Inquiries' },
            { key: 'schoolAnnouncements', title: 'Official Campus & Senate Bulletins' },
            { key: 'marketplaceAlerts', title: 'Marketplace Buyer Offers' },
          ].map((item) => (
            <div
              key={item.key}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 14px',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.title}</div>
              <input
                type="checkbox"
                checked={notifSettings[item.key]}
                onChange={() => handleNotifToggle(item.key)}
                style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary)' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 4. Danger Zone */}
      <div
        className="glass-panel"
        style={{
          padding: '24px',
          background: 'var(--bg-secondary)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent-red)' }}>
          Session & Account Actions
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          Sign out of your active browser session or delete your profile data.
        </p>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={logout}
            className="btn-secondary"
            style={{ padding: '9px 20px', color: 'var(--accent-red)', borderColor: 'var(--accent-red)' }}
          >
            <LogOut size={16} /> Sign Out of Campus
          </button>
        </div>
      </div>
    </div>
  );
};
