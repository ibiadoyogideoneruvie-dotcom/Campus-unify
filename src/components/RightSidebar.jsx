import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { SEED_ANNOUNCEMENTS } from '../data/mockData';
import {
  TrendingUp,
  Award,
  Sparkles,
  UserPlus,
  ExternalLink,
  Building,
  Gamepad2,
  Check,
} from 'lucide-react';

export const RightSidebar = () => {
  const { allStudents, user } = useAuth();
  const {
    setActiveTab,
    leaderboard,
    followingIds,
    toggleFollowUser,
    viewStudentProfile,
  } = useApp();

  const TRENDING_TOPICS = [
    { tag: '#DELSUHacks', postsCount: '3.4k posts', category: 'Technology' },
    { tag: '#FUPREGrant', postsCount: '1.8k posts', category: 'Academics' },
    { tag: '#AsabaVarsityDerby', postsCount: '4.2k posts', category: 'Sports' },
    { tag: '#AbrakaLodges', postsCount: '920 posts', category: 'Marketplace' },
    { tag: '#UNIDELMatriculation', postsCount: '2.1k posts', category: 'Campus Life' },
  ];

  // Exclude current user from suggested friends
  const suggestedStudents = allStudents
    .filter((s) => s.id !== user?.id)
    .slice(0, 3);

  return (
    <aside
      style={{
        width: 'var(--right-rail-width)',
        height: 'calc(100vh - var(--nav-height))',
        position: 'sticky',
        top: 'var(--nav-height)',
        padding: '20px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        borderLeft: '1px solid var(--border-color)',
        background: 'var(--bg-primary)',
        overflowY: 'auto',
      }}
    >
      {/* 1. Official Delta Campus Bulletins */}
      <div
        className="glass-panel"
        style={{
          padding: '16px',
          background: 'var(--bg-secondary)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Building size={16} color="var(--primary)" />
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700 }}>School Bulletins</h4>
          </div>
          <button
            onClick={() => setActiveTab('school-info')}
            style={{ fontSize: '0.74rem', color: 'var(--primary)', fontWeight: 600 }}
          >
            View all
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {SEED_ANNOUNCEMENTS.slice(0, 2).map((ann) => (
            <div
              key={ann.id}
              onClick={() => setActiveTab('school-info')}
              style={{
                cursor: 'pointer',
                padding: '10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border-color)',
                transition: 'border-color var(--transition-fast)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-color)')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <span className="badge badge-blue" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>
                  {ann.targetAudience}
                </span>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{ann.date}</span>
              </div>
              <h5
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  lineHeight: 1.3,
                  color: 'var(--text-primary)',
                }}
              >
                {ann.title}
              </h5>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Trending Across Delta Campuses */}
      <div
        className="glass-panel"
        style={{
          padding: '16px',
          background: 'var(--bg-secondary)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <TrendingUp size={16} color="var(--accent-cyan)" />
          <h4 style={{ fontSize: '0.88rem', fontWeight: 700 }}>Trending in Delta</h4>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {TRENDING_TOPICS.map((topic, i) => (
            <div
              key={i}
              onClick={() => setActiveTab('feed')}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
              }}
            >
              <div>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {topic.category}
                </span>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {topic.tag}
                </div>
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                {topic.postsCount}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Suggested Students to Connect */}
      <div
        className="glass-panel"
        style={{
          padding: '16px',
          background: 'var(--bg-secondary)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={16} color="var(--accent-pink)" />
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700 }}>Suggested Peers</h4>
          </div>
          <button
            onClick={() => setActiveTab('discover')}
            style={{ fontSize: '0.74rem', color: 'var(--primary)', fontWeight: 600 }}
          >
            Explore
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {suggestedStudents.map((st) => {
            const isFollowing = followingIds.includes(st.id);
            return (
              <div
                key={st.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <div
                  onClick={() => viewStudentProfile(st)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    minWidth: 0,
                    flex: 1,
                  }}
                >
                  <img
                    src={st.avatar}
                    alt={st.fullName}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                    }}
                  />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {st.fullName}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {st.institutionAbbr} • {st.department?.split(' ')[0]}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => toggleFollowUser(st.id)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    background: isFollowing ? 'var(--bg-tertiary)' : 'var(--grad-primary)',
                    color: isFollowing ? 'var(--text-secondary)' : '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    flexShrink: 0,
                  }}
                >
                  {isFollowing ? (
                    <>
                      <Check size={12} /> Following
                    </>
                  ) : (
                    <>
                      <UserPlus size={12} /> Follow
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Gaming Champions Leaderboard Mini-Widget */}
      <div
        className="glass-panel"
        style={{
          padding: '16px',
          background: 'var(--bg-secondary)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Gamepad2 size={16} color="var(--accent-gold)" />
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700 }}>Campus Champions</h4>
          </div>
          <button
            onClick={() => setActiveTab('leaderboard')}
            style={{ fontSize: '0.74rem', color: 'var(--primary)', fontWeight: 600 }}
          >
            Rankings
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {leaderboard.slice(0, 3).map((champion) => (
            <div
              key={champion.studentId}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.78rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontWeight: 800, color: 'var(--accent-gold)', width: '14px' }}>
                  #{champion.rank}
                </span>
                <span style={{ fontWeight: 600 }}>{champion.name.split(' ')[0]}</span>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                  ({champion.institution.split(' ')[0]})
                </span>
              </div>
              <span style={{ fontWeight: 700, color: 'var(--primary)' }}>
                {champion.totalPoints} pts
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};
