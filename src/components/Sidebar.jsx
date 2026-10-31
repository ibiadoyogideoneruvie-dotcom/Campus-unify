import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  MessageSquareShare,
  Compass,
  MessageCircle,
  Gamepad2,
  ShoppingBag,
  Trophy,
  GraduationCap,
  Building2,
  User,
  Settings,
  ShieldCheck,
  Flame,
  Sparkles,
} from 'lucide-react';

export const Sidebar = () => {
  const { user } = useAuth();
  const { activeTab, setActiveTab, conversations, viewStudentProfile } = useApp();

  const totalUnreadMessages = conversations.reduce((acc, c) => acc + (c.unreadCount || 0), 0);

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'feed', label: 'Social Feed', icon: MessageSquareShare, badge: 'Hot' },
    { id: 'discover', label: 'Discover Students', icon: Compass, badge: null },
    {
      id: 'messages',
      label: 'Messaging App',
      icon: MessageCircle,
      badge: totalUnreadMessages > 0 ? totalUnreadMessages : null,
      badgeColor: 'var(--primary)',
    },
    { id: 'gaming', label: 'Gaming Zone', icon: Gamepad2, badge: 'Play' },
    { id: 'marketplace', label: 'Marketplace (₦)', icon: ShoppingBag, badge: null },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy, badge: null },
    { id: 'learning', label: 'Tutorial Centre', icon: GraduationCap, badge: null },
    { id: 'school-info', label: 'School Info Hub', icon: Building2, badge: null },
    { id: 'profile', label: 'Student Profile', icon: User, badge: null },
    { id: 'settings', label: 'Settings', icon: Settings, badge: null },
  ];

  if (user?.role === 'Super Admin' || user?.role === 'Administrator') {
    NAV_ITEMS.push({
      id: 'admin',
      label: 'Admin Hub',
      icon: ShieldCheck,
      badge: 'Admin',
      badgeColor: 'var(--accent-pink)',
    });
  }

  return (
    <aside
      style={{
        width: 'var(--sidebar-width)',
        height: 'calc(100vh - var(--nav-height))',
        position: 'sticky',
        top: 'var(--nav-height)',
        padding: '20px 16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderRight: '1px solid var(--border-color)',
        background: 'var(--bg-primary)',
        overflowY: 'auto',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div
          style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--text-muted)',
            padding: '0 12px 6px',
          }}
        >
          Student Ecosystem
        </div>

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'profile' && user) {
                  viewStudentProfile(user);
                } else {
                  setActiveTab(item.id);
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '11px 14px',
                borderRadius: 'var(--radius-md)',
                background: isActive ? 'var(--grad-primary)' : 'transparent',
                color: isActive ? '#ffffff' : 'var(--text-secondary)',
                fontWeight: isActive ? 700 : 500,
                fontSize: '0.88rem',
                transition: 'all var(--transition-fast)',
                boxShadow: isActive ? 'var(--shadow-glow)' : 'none',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'var(--bg-secondary)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Icon size={19} color={isActive ? '#ffffff' : 'currentColor'} />
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: isActive ? 'rgba(255,255,255,0.25)' : item.badgeColor || 'rgba(58, 134, 255, 0.2)',
                    color: isActive ? '#ffffff' : 'var(--primary)',
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Campus Identity Badge */}
      {user && (
        <div
          onClick={() => viewStudentProfile(user)}
          style={{
            marginTop: '20px',
            padding: '14px',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            cursor: 'pointer',
            transition: 'transform var(--transition-fast)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--primary)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-color)')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src={user.avatar}
              alt={user.fullName}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid var(--primary)',
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: '0.86rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {user.fullName}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                {user.institutionAbbr} • {user.academicLevel}
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: '10px',
              paddingTop: '8px',
              borderTop: '1px solid var(--border-color)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.74rem',
            }}
          >
            <span style={{ color: 'var(--text-secondary)' }}>Status:</span>
            <span style={{ fontWeight: 700, color: 'var(--accent-cyan)' }}>
              {user.admissionStatus}
            </span>
          </div>
        </div>
      )}
    </aside>
  );
};
