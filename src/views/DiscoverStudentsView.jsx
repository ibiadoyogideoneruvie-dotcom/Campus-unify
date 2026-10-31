import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { DELTA_INSTITUTIONS, INTEREST_CATEGORIES, ACADEMIC_LEVELS } from '../data/mockData';
import {
  Search,
  Compass,
  Filter,
  UserPlus,
  Check,
  MessageCircle,
  Award,
  Sparkles,
  School,
} from 'lucide-react';

export const DiscoverStudentsView = () => {
  const { allStudents, user } = useAuth();
  const { followingIds, toggleFollowUser, viewStudentProfile, startDirectMessage } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInst, setSelectedInst] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedInterest, setSelectedInterest] = useState('All');

  // Filter students
  const filteredStudents = allStudents.filter((student) => {
    // Search query
    const matchesSearch =
      !searchQuery ||
      student.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.department?.toLowerCase().includes(searchQuery.toLowerCase());

    // Institution filter
    const matchesInst =
      selectedInst === 'All' ||
      student.institutionId === selectedInst ||
      student.institutionAbbr === selectedInst;

    // Level filter
    const matchesLevel =
      selectedLevel === 'All' || student.academicLevel === selectedLevel;

    // Interest filter
    const matchesInterest =
      selectedInterest === 'All' || student.interests?.includes(selectedInterest);

    return matchesSearch && matchesInst && matchesLevel && matchesInterest;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header & Search */}
      <div
        className="glass-panel"
        style={{
          padding: '24px',
          background: 'var(--bg-secondary)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Compass size={24} color="var(--primary)" />
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Student Discovery Hub</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Meet peers, find study partners, and network with students across all 15 tertiary institutions in Delta State.
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div style={{ position: 'relative' }}>
          <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name, username, or department..."
            style={{ width: '100%', paddingLeft: '42px', fontSize: '0.92rem' }}
          />
        </div>

        {/* Filter Selectors Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
          {/* Institution Filter */}
          <div>
            <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px', fontWeight: 600 }}>
              Campus / Institution
            </label>
            <select
              value={selectedInst}
              onChange={(e) => setSelectedInst(e.target.value)}
              style={{ width: '100%', fontSize: '0.84rem' }}
            >
              <option value="All">All Campuses</option>
              {DELTA_INSTITUTIONS.map((inst) => (
                <option key={inst.id} value={inst.abbreviation}>
                  {inst.abbreviation} ({inst.city})
                </option>
              ))}
            </select>
          </div>

          {/* Level Filter */}
          <div>
            <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px', fontWeight: 600 }}>
              Academic Level
            </label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              style={{ width: '100%', fontSize: '0.84rem' }}
            >
              <option value="All">All Levels</option>
              {ACADEMIC_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          {/* Interest Filter */}
          <div>
            <label style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px', fontWeight: 600 }}>
              Shared Interest
            </label>
            <select
              value={selectedInterest}
              onChange={(e) => setSelectedInterest(e.target.value)}
              style={{ width: '100%', fontSize: '0.84rem' }}
            >
              <option value="All">All Interests</option>
              {INTEREST_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', paddingLeft: '4px' }}>
        Found <strong>{filteredStudents.length}</strong> active students matching your filters
      </div>

      {/* Students Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '16px',
        }}
      >
        {filteredStudents.map((st) => {
          const isMe = user?.id === st.id;
          const isFollowing = followingIds.includes(st.id);

          return (
            <div
              key={st.id}
              className="glass-panel"
              style={{
                padding: '20px',
                background: 'var(--bg-secondary)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '14px',
                transition: 'transform var(--transition-fast)',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <img
                    src={st.avatar}
                    alt={st.fullName}
                    onClick={() => viewStudentProfile(st)}
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid var(--primary)',
                      cursor: 'pointer',
                    }}
                  />
                  <span className="badge badge-purple" style={{ fontSize: '0.72rem' }}>
                    {st.institutionAbbr} • {st.academicLevel}
                  </span>
                </div>

                <div
                  onClick={() => viewStudentProfile(st)}
                  style={{ cursor: 'pointer', marginBottom: '6px' }}
                >
                  <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{st.fullName}</h4>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    @{st.username} • {st.department}
                  </div>
                </div>

                <p
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.4,
                    marginBottom: '10px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {st.bio || 'Delta State student connecting on CampusUnify.'}
                </p>

                {/* Interest Tags */}
                {st.interests?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {st.interests.slice(0, 3).map((int, i) => (
                      <span
                        key={i}
                        className="badge badge-blue"
                        style={{ fontSize: '0.65rem', padding: '2px 8px' }}
                      >
                        {int}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border-color)',
                }}
              >
                {!isMe ? (
                  <>
                    <button
                      onClick={() => toggleFollowUser(st.id)}
                      style={{
                        flex: 1,
                        padding: '7px 12px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        background: isFollowing ? 'var(--bg-tertiary)' : 'var(--grad-primary)',
                        color: isFollowing ? 'var(--text-secondary)' : '#ffffff',
                        border: `1px solid ${isFollowing ? 'var(--border-color)' : 'transparent'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                      }}
                    >
                      {isFollowing ? (
                        <>
                          <Check size={14} /> Following
                        </>
                      ) : (
                        <>
                          <UserPlus size={14} /> Follow
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => startDirectMessage(st)}
                      className="btn-secondary"
                      style={{
                        padding: '7px 12px',
                        fontSize: '0.78rem',
                        borderRadius: 'var(--radius-full)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <MessageCircle size={14} />
                      <span>Chat</span>
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => viewStudentProfile(user)}
                    className="btn-secondary"
                    style={{ width: '100%', padding: '7px', fontSize: '0.8rem' }}
                  >
                    View My Profile
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
