import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';

// Components
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { RightSidebar } from './components/RightSidebar';
import { LandingPage } from './components/LandingPage';
import { AuthModal } from './components/AuthModal';
import { InitialsLogo } from './components/InitialsLogo';
import { CreatePostModal } from './components/CreatePostModal';
import { ToastContainer } from './components/ToastContainer';

// Views
import { DashboardView } from './views/DashboardView';
import { SocialFeedView } from './views/SocialFeedView';
import { DiscoverStudentsView } from './views/DiscoverStudentsView';
import { MessagingView } from './views/MessagingView';
import { GamingView } from './views/GamingView';
import { MarketplaceView } from './views/MarketplaceView';
import { LeaderboardView } from './views/LeaderboardView';
import { LearningView } from './views/LearningView';
import { SchoolInfoView } from './views/SchoolInfoView';
import { ProfileView } from './views/ProfileView';
import { SettingsView } from './views/SettingsView';
import { AdminView } from './views/AdminView';

// Icons for Mobile Bottom Bar
import {
  LayoutDashboard,
  MessageSquareShare,
  Compass,
  MessageCircle,
  Gamepad2,
  ShoppingBag,
  Globe,
} from 'lucide-react';

const { user, isAuthenticated, openAuth } = useAuth();
const { activeTab, setActiveTab } = useApp();

  const [showLogo, setShowLogo] = useState(true);
  const handleLogoEnd = () => setShowLogo(false);

  const [showLanding, setShowLanding] = useState(false);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  // Gated Access: Show authentication screen for unauthenticated users
  if (!isAuthenticated) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>CampusUnify</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={() => openAuth('login')} className="btn-secondary" style={{ padding: '8px 24px', fontSize: '1rem' }}>
            Student Sign In
          </button>
          <button onClick={() => openAuth('register')} className="btn-primary" style={{ padding: '8px 24px', fontSize: '1rem' }}>
            Create Account
          </button>
        </div>
        {/* Admin login is hidden; use the secret logo click trigger to open admin auth */}
        <AuthModal />
        <ToastContainer />
      </div>
    );
  }

  // Render view router
  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView onOpenCreatePost={() => setIsCreatePostOpen(true)} />;
      case 'feed':
        return <SocialFeedView onOpenCreatePost={() => setIsCreatePostOpen(true)} />;
      case 'discover':
        return <DiscoverStudentsView />;
      case 'messages':
        return <MessagingView />;
      case 'gaming':
        return <GamingView />;
      case 'marketplace':
        return <MarketplaceView />;
      case 'leaderboard':
        return <LeaderboardView />;
      case 'learning':
        return <LearningView />;
      case 'school-info':
        return <SchoolInfoView />;
      case 'profile':
        return <ProfileView />;
      case 'settings':
        return <SettingsView />;
      case 'admin':
        return <AdminView />;
      default:
        return <DashboardView onOpenCreatePost={() => setIsCreatePostOpen(true)} />;
    }
  };

  // Determine whether to display the right sidebar
  const hasRightSidebar = activeTab !== 'messages';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navigation */}
      <Navbar onOpenCreatePost={() => setIsCreatePostOpen(true)} />

      {/* Main 3-Column Ecosystem Layout */}
      <div
        style={{
          display: 'flex',
          flex: 1,
          width: '100%',
          maxWidth: '1600px',
          margin: '0 auto',
        }}
      >
        {/* Left Navigation Sidebar */}
        <div className="desktop-sidebar" style={{ flexShrink: 0 }}>
          <Sidebar />
        </div>

        {/* Center Main Stream Content */}
        <main
          style={{
            flex: 1,
            padding: '24px',
            minWidth: 0,
            maxWidth: hasRightSidebar ? '960px' : '100%',
            margin: '0 auto',
            width: '100%',
            paddingBottom: '80px', // spacing for mobile bottom bar
          }}
        >
          {/* Quick Return to Landing / Info Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
            }}
          >
            <span>
              CampusUnify Delta State • Active Session:{' '}
              <strong style={{ color: 'var(--primary)' }}>
                {user?.fullName} ({user?.institutionAbbr})
              </strong>
            </span>
            <button
              onClick={() => setShowLanding(true)}
              style={{
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.76rem',
              }}
            >
              <Globe size={13} />
              <span>View Public Landing Page</span>
            </button>
          </div>

          {renderActiveView()}
        </main>

        {/* Right Discover & Updates Sidebar */}
        {hasRightSidebar && (
          <div className="desktop-right-rail" style={{ flexShrink: 0 }}>
            <RightSidebar />
          </div>
        )}
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="mobile-bottom-nav"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: '60px',
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: '1px solid var(--border-color)',
          display: 'none',
          alignItems: 'center',
          justifyContent: 'space-around',
          zIndex: 100,
        }}
      >
        {[
          { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
          { id: 'feed', label: 'Feed', icon: MessageSquareShare },
          { id: 'discover', label: 'Discover', icon: Compass },
          { id: 'messages', label: 'Chat', icon: MessageCircle },
          { id: 'gaming', label: 'Games', icon: Gamepad2 },
          { id: 'marketplace', label: 'Market', icon: ShoppingBag },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px',
                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                fontSize: '0.68rem',
                fontWeight: isActive ? 700 : 500,
              }}
            >
              <Icon size={18} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Modals & Toasts */}
      <AuthModal />
      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
      />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <MainAppContent />
      </AppProvider>
    </AuthProvider>
  );
}
