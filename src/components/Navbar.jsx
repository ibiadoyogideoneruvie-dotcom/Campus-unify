import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import {
  Search,
  PlusSquare,
  Bell,
  Sun,
  Moon,
  LogOut,
  User,
  Settings,
  Shield,
  Award,
  ChevronDown,
} from 'lucide-react';

export const Navbar = ({ onOpenCreatePost }) => {
  const { user, isAuthenticated, openAuth, logout, quickSwitchPersona, allStudents } = useAuth();
  const {
    setActiveTab,
    theme,
    toggleTheme,
    notifications,
    markAllNotificationsRead,
    viewStudentProfile,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const logoClicksRef = useRef(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        height: 'var(--nav-height)',
        background: 'var(--bg-glass)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
      }}
    >
      {/* Brand Logo */}
      <div
        style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
        onClick={() => {
          logoClicksRef.current += 1;
          if (logoClicksRef.current >= 5) {
            logoClicksRef.current = 0;
            openAuth('admin');
          }
          setActiveTab('dashboard');
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'var(--grad-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 800,
            fontSize: '1.1rem',
            boxShadow: 'var(--shadow-glow)',
          }}
        >
          CU
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
              Campus<span className="gradient-text">Unify</span>
            </span>
            <span className="badge badge-blue" style={{ fontSize: '0.65rem' }}>
              DELTA
            </span>
          </div>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginTop: '-2px' }}>
            Unified Student Ecosystem
          </span>
        </div>
      </div>

      {/* Global Search Bar */}
      <div
        style={{
          flex: '0 1 420px',
          position: 'relative',
          margin: '0 16px',
        }}
      >
        <Search
          size={16}
          color="var(--text-muted)"
          style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search students, DELSU, FUPRE, items, courses..."
          style={{
            width: '100%',
            paddingLeft: '40px',
            paddingRight: '14px',
            borderRadius: 'var(--radius-full)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              setActiveTab('discover');
            }
          }}
        />
      </div>

      {/* Right Action Icons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {isAuthenticated ? (
          <>
            {/* Create Post Button */}
            <button
              onClick={onOpenCreatePost}
              className="btn-primary"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <PlusSquare size={16} />
              <span>Create Post</span>
            </button>

            {/* Notification Bell */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileMenu(false);
                }}
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '-2px',
                      right: '-2px',
                      background: 'var(--accent-pink)',
                      color: '#ffffff',
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div
                  className="glass-panel"
                  style={{
                    position: 'absolute',
                    top: '48px',
                    right: 0,
                    width: '340px',
                    padding: '16px',
                    background: 'var(--bg-secondary)',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 100,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '12px',
                    }}
                  >
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Notifications</h4>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsRead}
                        style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 'var(--radius-sm)',
                          background: n.read ? 'transparent' : 'var(--bg-tertiary)',
                          borderLeft: n.read ? 'none' : '3px solid var(--primary)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{n.title}</span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{n.time}</span>
                        </div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                          {n.message}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              title="Toggle Dark / Light Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* User Profile Dropdown */}
            <div style={{ position: 'relative' }}>
              <div
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifications(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  padding: '4px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <img
                  src={user.avatar}
                  alt={user.fullName || user.username || 'Student'}
                  style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  {(user.fullName || user.full_name || user.username || 'Student').split(' ')[0]}
                </span>
                <ChevronDown size={14} color="var(--text-muted)" />
              </div>

              {/* Profile Dropdown Menu */}
              {showProfileMenu && (
                <div
                  className="glass-panel"
                  style={{
                    position: 'absolute',
                    top: '48px',
                    right: 0,
                    width: '260px',
                    padding: '16px',
                    background: 'var(--bg-secondary)',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 100,
                  }}
                >
                  <div style={{ marginBottom: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{user.fullName}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>@{user.username}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
                      <span className="badge badge-purple" style={{ fontSize: '0.7rem' }}>
                        {user.institutionAbbr} • {user.admissionStatus}
                      </span>
                      <span className="badge badge-amber" style={{ fontSize: '0.7rem' }}>
                        <Award size={10} /> {user.points || 0} pts
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <button
                      onClick={() => {
                        viewStudentProfile(user);
                        setShowProfileMenu(false);
                      }}
                      className="btn-ghost"
                      style={{ justifyContent: 'flex-start', width: '100%', fontSize: '0.85rem' }}
                    >
                      <User size={16} /> My Student Profile
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('settings');
                        setShowProfileMenu(false);
                      }}
                      className="btn-ghost"
                      style={{ justifyContent: 'flex-start', width: '100%', fontSize: '0.85rem' }}
                    >
                      <Settings size={16} /> Account & Privacy
                    </button>
                    {user.role === 'Super Admin' && (
                      <button
                        onClick={() => {
                          setActiveTab('admin');
                          setShowProfileMenu(false);
                        }}
                        className="btn-ghost"
                        style={{ justifyContent: 'flex-start', width: '100%', fontSize: '0.85rem', color: 'var(--accent-cyan)' }}
                      >
                        <Shield size={16} /> Administrator Hub
                      </button>
                    )}

                    <div style={{ height: '1px', background: 'var(--border-color)', margin: '6px 0' }} />

                    {/* Quick switch persona */}
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', paddingLeft: '8px', marginBottom: '4px' }}>
                      Switch Persona (Demo):
                    </div>
                    {allStudents.slice(0, 3).map((s) => (
                      <button
                        key={s.id}
                        onClick={() => {
                          quickSwitchPersona(s.id);
                          setShowProfileMenu(false);
                        }}
                        style={{
                          fontSize: '0.78rem',
                          padding: '6px 8px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: user.id === s.id ? 'var(--primary)' : 'var(--text-secondary)',
                          borderRadius: '6px',
                        }}
                      >
                        <span>{s.fullName.split(' ')[0]}</span>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>({s.institutionAbbr})</span>
                      </button>
                    ))}

                    <div style={{ height: '1px', background: 'var(--border-color)', margin: '6px 0' }} />

                    <button
                      onClick={() => {
                        logout();
                        setShowProfileMenu(false);
                      }}
                      className="btn-ghost"
                      style={{ justifyContent: 'flex-start', width: '100%', fontSize: '0.85rem', color: 'var(--accent-red)' }}
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button onClick={toggleTheme} style={{ color: 'var(--text-primary)', padding: '6px' }}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button onClick={() => openAuth('login')} className="btn-secondary" style={{ padding: '8px 18px' }}>
              Sign In
            </button>
            <button onClick={() => openAuth('register')} className="btn-primary" style={{ padding: '8px 18px' }}>
              Join Campus
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
