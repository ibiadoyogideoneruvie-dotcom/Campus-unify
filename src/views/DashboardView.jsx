import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { ADMISSION_STATUS_OPTIONS, ACADEMIC_LEVELS, FACULTIES_AND_DEPARTMENTS } from '../data/mockData';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Flame,
  Award,
  ChevronRight,
  Gamepad2,
  ShoppingBag,
  GraduationCap,
  Bell,
  ArrowRight,
  TrendingUp,
  MessageCircle,
  Building,
  PartyPopper,
  CheckCircle,
  X,
} from 'lucide-react';

// Admission Upgrade Modal Component
const AdmissionUpgradeModal = ({ onClose }) => {
  const { user, updateProfile } = useAuth();
  const { addToast } = useApp();

  const [newStatus, setNewStatus] = useState('Newly Admitted');
  const [newLevel, setNewLevel] = useState('100L');
  const [newFaculty, setNewFaculty] = useState(user?.faculty || 'Faculty of Science');
  const [newDept, setNewDept] = useState(user?.department || 'Computer Science');
  const [submitted, setSubmitted] = useState(false);

  const handleUpgrade = (e) => {
    e.preventDefault();

    // Award points and update profile
    const bonusPoints = 50;
    updateProfile({
      admissionStatus: newStatus,
      academicLevel: newLevel,
      faculty: newFaculty,
      department: newDept,
      points: (user?.points || 0) + bonusPoints,
    });

    // Fire confetti burst!
    confetti({
      particleCount: 180,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#7209b7', '#3a86ff', '#10b981', '#fbbf24', '#f72585'],
    });
    setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.6 }, angle: 60 }), 300);
    setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.6 }, angle: 120 }), 500);

    addToast({
      type: 'success',
      message: `🎉 Congrats! Status updated to "${newStatus}" • +${bonusPoints} Reputation Points awarded!`,
    });

    setSubmitted(true);
  };

  const upgradeOptions = ADMISSION_STATUS_OPTIONS.filter(
    (o) => o.id !== 'Aspirant' && o.id !== 'Graduate'
  );

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      style={{ zIndex: 1000 }}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '520px',
          padding: '32px',
          border: '1px solid rgba(114, 9, 183, 0.4)',
          background: 'var(--bg-secondary)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '4px' }}>🎓🎉</div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Congrats on Your Admission!</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.5 }}>
              Update your status to unlock Freshman features, campus groups, and earn <strong style={{ color: 'var(--accent-gold)' }}>+50 Reputation Points</strong>.
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ padding: '6px', borderRadius: '50%', background: 'var(--bg-tertiary)', color: 'var(--text-muted)', flexShrink: 0 }}
          >
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          // Success state
          <div
            style={{
              textAlign: 'center',
              padding: '24px',
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🎊</div>
            <h3 style={{ fontWeight: 800, fontSize: '1.15rem', marginBottom: '8px' }}>
              Welcome to Campus Life, {user?.fullName?.split(' ')[0]}!
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
              Your profile is now updated to <strong>{newStatus}</strong> at <strong>{newLevel}</strong>. Your reputation grew by <strong style={{ color: 'var(--accent-gold)' }}>+50 pts</strong>!
            </p>
            <button onClick={onClose} className="btn-primary" style={{ padding: '10px 28px' }}>
              <CheckCircle size={16} /> View My Dashboard
            </button>
          </div>
        ) : (
          <form onSubmit={handleUpgrade} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* New Status Selection */}
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
                New Admission Status *
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {upgradeOptions.map((opt) => (
                  <label
                    key={opt.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-md)',
                      border: `2px solid ${newStatus === opt.id ? opt.badgeColor : 'var(--border-color)'}`,
                      background: newStatus === opt.id ? `${opt.badgeColor}15` : 'var(--bg-tertiary)',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <input
                      type="radio"
                      name="admissionStatus"
                      value={opt.id}
                      checked={newStatus === opt.id}
                      onChange={() => {
                        setNewStatus(opt.id);
                        if (opt.id === 'Newly Admitted') setNewLevel('100L');
                        else if (opt.id === 'Returning Student') setNewLevel('200L');
                        else if (opt.id === 'Final-Year Student') setNewLevel('400L');
                      }}
                      style={{ marginTop: '2px', accentColor: opt.badgeColor }}
                    />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: newStatus === opt.id ? opt.badgeColor : 'var(--text-primary)' }}>
                        {opt.label}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {opt.desc}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Academic Level */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Academic Level *
                </label>
                <select
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value)}
                  style={{ width: '100%' }}
                >
                  {ACADEMIC_LEVELS.filter((l) => l !== 'Aspirant' && l !== 'Alumni').map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Faculty
                </label>
                <select
                  value={newFaculty}
                  onChange={(e) => {
                    setNewFaculty(e.target.value);
                    setNewDept(FACULTIES_AND_DEPARTMENTS[e.target.value]?.[0] || 'General');
                  }}
                  style={{ width: '100%' }}
                >
                  {Object.keys(FACULTIES_AND_DEPARTMENTS).map((fac) => (
                    <option key={fac} value={fac}>{fac}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Department */}
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                Department / Programme
              </label>
              <select
                value={newDept}
                onChange={(e) => setNewDept(e.target.value)}
                style={{ width: '100%' }}
              >
                {(FACULTIES_AND_DEPARTMENTS[newFaculty] || []).map((dep) => (
                  <option key={dep} value={dep}>{dep}</option>
                ))}
              </select>
            </div>

            {/* Points Notice */}
            <div
              style={{
                padding: '10px 14px',
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8rem',
                color: '#fbbf24',
              }}
            >
              ⚡ Completing this update will award you <strong>+50 Reputation Points</strong> on the leaderboard!
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{
                padding: '13px',
                width: '100%',
                fontSize: '0.95rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #7209b7, #3a86ff)',
                boxShadow: '0 0 20px rgba(114, 9, 183, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <PartyPopper size={18} /> 🎉 Confirm Admission Upgrade
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const DashboardView = ({ onOpenCreatePost }) => {
  const { user } = useAuth();
  const {
    setActiveTab,
    posts,
    products,
    leaderboard,
    notifications,
    viewStudentProfile,
    startDirectMessage,
  } = useApp();

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* 1. Welcoming Hero Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '24px',
          background: 'var(--grad-card)',
          border: '1px solid var(--border-glow)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'}
            alt="avatar"
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid var(--primary)',
            }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
                Welcome back, {user?.fullName?.split(' ')[0] || 'Scholar'}! 👋
              </h2>
              <span className="badge badge-purple" style={{ fontSize: '0.72rem' }}>
                {user?.institutionAbbr || 'DELSU'}
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {user?.department} • {user?.academicLevel} • {user?.admissionStatus}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              background: 'var(--bg-tertiary)',
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              textAlign: 'right',
            }}
          >
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Student Reputation</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
              ⚡ {user?.points || 120} pts
            </div>
          </div>
          <button
            onClick={onOpenCreatePost}
            className="btn-primary"
            style={{ padding: '10px 20px', fontSize: '0.9rem' }}
          >
            Share an Update
          </button>
        </div>
      </div>

      {/* 2. Aspirant Status Callout — with "Got Admitted?" upgrade button */}
      {user?.admissionStatus === 'Aspirant' && (
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(114,9,183,0.1))',
            border: '1px solid rgba(245, 158, 11, 0.35)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px 22px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#fbbf24', marginBottom: '4px' }}>
              🎯 Aspirant Notice: Post-UTME Screening Cutoffs Released
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.5 }}>
              Check the official first-batch cutoff scores for DELSU, FUPRE, and UNIDEL to verify your eligibility.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', flexShrink: 0 }}>
            <button
              onClick={() => setActiveTab('school-info')}
              className="btn-secondary"
              style={{ padding: '7px 14px', fontSize: '0.78rem' }}
            >
              View Cut-offs
            </button>
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="btn-primary"
              style={{
                padding: '8px 16px',
                fontSize: '0.82rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #10b981, #3a86ff)',
                boxShadow: '0 0 14px rgba(16, 185, 129, 0.35)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                animation: 'pulse 2s ease-in-out infinite',
              }}
            >
              🎉 Got Admitted? Update My Status
            </button>
          </div>
        </div>
      )}

      {user?.admissionStatus === 'Final-Year Student' && (
        <div
          style={{
            background: 'rgba(114, 9, 183, 0.12)',
            border: '1px solid rgba(114, 9, 183, 0.3)',
            borderRadius: 'var(--radius-md)',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#c084fc' }}>
              🎓 Final Year Portal: NYSC Senate Mobilization & Project Submission
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Ensure your signed project approval slip is submitted to your faculty officer for Senate list collation.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('school-info')}
            className="btn-secondary"
            style={{ flexShrink: 0, padding: '6px 14px', fontSize: '0.78rem' }}
          >
            Clearance Guide
          </button>
        </div>
      )}

      {/* 3. Quick Ecosystem Action Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
        }}
      >
        {/* Play Game */}
        <div
          className="glass-panel"
          onClick={() => setActiveTab('gaming')}
          style={{
            padding: '18px',
            background: 'var(--bg-secondary)',
            cursor: 'pointer',
            transition: 'transform var(--transition-fast)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'rgba(245, 158, 11, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Gamepad2 size={20} color="var(--accent-gold)" />
            </div>
            <span className="badge badge-amber" style={{ fontSize: '0.68rem' }}>
              Daily Sprint
            </span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Delta Trivia Challenge</div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Solve today's 6 trivia questions to earn 100+ leaderboard points.
          </p>
        </div>

        {/* Explore Marketplace */}
        <div
          className="glass-panel"
          onClick={() => setActiveTab('marketplace')}
          style={{
            padding: '18px',
            background: 'var(--bg-secondary)',
            cursor: 'pointer',
            transition: 'transform var(--transition-fast)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShoppingBag size={20} color="var(--accent-emerald)" />
            </div>
            <span className="badge badge-green" style={{ fontSize: '0.68rem' }}>
              {products.length} New Items
            </span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Campus Marketplace</div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Trade laptops, lodges, textbooks, and electronics safely on campus.
          </p>
        </div>

        {/* Tutorials */}
        <div
          className="glass-panel"
          onClick={() => setActiveTab('learning')}
          style={{
            padding: '18px',
            background: 'var(--bg-secondary)',
            cursor: 'pointer',
            transition: 'transform var(--transition-fast)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'rgba(58, 134, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <GraduationCap size={20} color="var(--primary)" />
            </div>
            <span className="badge badge-blue" style={{ fontSize: '0.68rem' }}>
              Free Access
            </span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Tutorial Hub & Past Qs</div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Learn coding, graphic design, petroleum fundamentals, and exam prep.
          </p>
        </div>
      </div>

      {/* 4. Recent Campus Highlights from Feed */}
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Flame size={20} color="var(--accent-pink)" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Top Discussions For You</h3>
          </div>
          <button
            onClick={() => setActiveTab('feed')}
            style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 600 }}
          >
            Open Full Feed <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {posts.slice(0, 2).map((post) => (
            <div
              key={post.id}
              className="glass-panel"
              style={{
                padding: '20px',
                background: 'var(--bg-secondary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img
                    src={post.authorAvatar}
                    alt={post.authorName}
                    style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{post.authorName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {post.authorInstitution} • {post.authorLevel} • {post.createdAt}
                    </div>
                  </div>
                </div>
                <span className="badge badge-blue">{post.interests?.[0] || 'General'}</span>
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                {post.content}
              </p>

              {post.media?.length > 0 && (
                <img
                  src={post.media[0].url}
                  alt="post media"
                  style={{
                    width: '100%',
                    maxHeight: '260px',
                    borderRadius: 'var(--radius-md)',
                    objectFit: 'cover',
                  }}
                />
              )}

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  paddingTop: '8px',
                  borderTop: '1px solid var(--border-color)',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>❤️ {post.likesCount} Likes</span>
                <span>💬 {post.commentsCount} Comments</span>
                <span>🔄 {post.sharesCount} Shares</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Admission Upgrade Modal */}
      {showUpgradeModal && <AdmissionUpgradeModal onClose={() => setShowUpgradeModal(false)} />}
    </div>
  );
};
