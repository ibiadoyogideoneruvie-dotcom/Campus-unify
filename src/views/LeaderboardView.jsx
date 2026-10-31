import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { DELTA_INSTITUTIONS } from '../data/mockData';
import {
  Trophy,
  Medal,
  Award,
  Crown,
  Sparkles,
  Gamepad2,
  GraduationCap,
  Users,
  Flame,
  Building,
} from 'lucide-react';

export const LeaderboardView = () => {
  const { user } = useAuth();
  const { leaderboard, viewStudentProfile } = useApp();

  const [category, setCategory] = useState('overall'); // 'overall' | 'gaming' | 'learning' | 'institutions'
  const [period, setPeriod] = useState('weekly'); // 'daily' | 'weekly' | 'monthly' | 'all-time'

  // Compute institution rankings from student points
  const institutionScores = DELTA_INSTITUTIONS.slice(0, 6).map((inst, idx) => ({
    rank: idx + 1,
    name: inst.name,
    abbr: inst.abbreviation,
    city: inst.city,
    logo: inst.logo,
    totalPoints: [28400, 22100, 16900, 14200, 11800, 9400][idx],
    activeStudents: [4800, 3100, 2200, 1850, 1400, 1100][idx],
    topDepartment: ['Computer Science', 'Petroleum Engineering', 'Mass Communication', 'Civil Engineering', 'Accounting', 'Electrical Eng'][idx],
  }));

  // Sort leaderboard according to selected category
  let sortedStudents = [...leaderboard];
  if (category === 'gaming') {
    sortedStudents.sort((a, b) => b.gamingPoints - a.gamingPoints);
  } else if (category === 'learning') {
    sortedStudents.sort((a, b) => b.learningPoints - a.learningPoints);
  } else {
    sortedStudents.sort((a, b) => b.totalPoints - a.totalPoints);
  }

  const topThree = sortedStudents.slice(0, 3);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Leaderboard Header Banner */}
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
            <Trophy size={28} color="#fbbf24" />
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>
              Statewide Student Leaderboard
            </h2>
          </div>
          <p style={{ fontSize: '0.9rem', opacity: 0.9, maxWidth: '640px' }}>
            Recognizing academic excellence, community leadership, and gaming champions across tertiary institutions in Delta State.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '6px', background: 'rgba(255, 255, 255, 0.15)', padding: '4px', borderRadius: 'var(--radius-full)' }}>
          {['daily', 'weekly', 'monthly', 'all-time'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'capitalize',
                background: period === p ? '#ffffff' : 'transparent',
                color: period === p ? 'var(--text-inverse)' : '#ffffff',
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
        {[
          { id: 'overall', label: 'Overall Standings', icon: Trophy },
          { id: 'gaming', label: 'Gaming Champions', icon: Gamepad2 },
          { id: 'learning', label: 'Top Learners', icon: GraduationCap },
          { id: 'institutions', label: 'Campus vs Campus Derby', icon: Building },
        ].map((cat) => {
          const Icon = cat.icon;
          const isActive = category === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.84rem',
                fontWeight: 600,
                background: isActive ? 'var(--primary)' : 'var(--bg-secondary)',
                color: isActive ? '#ffffff' : 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                flexShrink: 0,
                transition: 'all 0.15s ease',
              }}
            >
              <Icon size={16} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* TOP 3 PODIUM (If individual student category) */}
      {category !== 'institutions' && topThree.length >= 3 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
            alignItems: 'flex-end',
            maxWidth: '780px',
            margin: '10px auto 0',
            width: '100%',
          }}
        >
          {/* Silver - 2nd */}
          <div
            className="glass-panel"
            onClick={() => viewStudentProfile(topThree[1])}
            style={{
              padding: '20px 14px',
              textAlign: 'center',
              background: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              cursor: 'pointer',
              order: 1,
            }}
          >
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '8px' }}>
              <img
                src={topThree[1].avatar}
                alt="2nd"
                style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #94a3b8' }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: -4,
                  right: -4,
                  background: '#94a3b8',
                  color: '#080c16',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                2
              </span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{topThree[1].name.split(' ')[0]}</div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{topThree[1].institution}</div>
            <div style={{ fontWeight: 800, color: 'var(--primary)', marginTop: '6px', fontSize: '1rem' }}>
              {category === 'gaming' ? topThree[1].gamingPoints : category === 'learning' ? topThree[1].learningPoints : topThree[1].totalPoints} pts
            </div>
          </div>

          {/* Gold - 1st */}
          <div
            className="glass-panel"
            onClick={() => viewStudentProfile(topThree[0])}
            style={{
              padding: '28px 16px',
              textAlign: 'center',
              background: 'var(--bg-secondary)',
              border: '2px solid var(--accent-gold)',
              boxShadow: 'var(--shadow-glow)',
              borderRadius: 'var(--radius-lg)',
              cursor: 'pointer',
              order: 2,
              transform: 'translateY(-12px)',
            }}
          >
            <Crown size={28} color="var(--accent-gold)" style={{ margin: '0 auto 6px' }} />
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '8px' }}>
              <img
                src={topThree[0].avatar}
                alt="1st"
                style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--accent-gold)' }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: -4,
                  right: -4,
                  background: 'var(--accent-gold)',
                  color: '#080c16',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                1
              </span>
            </div>
            <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{topThree[0].name.split(' ')[0]}</div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{topThree[0].institution}</div>
            <div style={{ fontWeight: 800, color: 'var(--accent-gold)', marginTop: '8px', fontSize: '1.2rem' }}>
              {category === 'gaming' ? topThree[0].gamingPoints : category === 'learning' ? topThree[0].learningPoints : topThree[0].totalPoints} pts
            </div>
          </div>

          {/* Bronze - 3rd */}
          <div
            className="glass-panel"
            onClick={() => viewStudentProfile(topThree[2])}
            style={{
              padding: '18px 14px',
              textAlign: 'center',
              background: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              cursor: 'pointer',
              order: 3,
            }}
          >
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '8px' }}>
              <img
                src={topThree[2].avatar}
                alt="3rd"
                style={{ width: '54px', height: '54px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #d97706' }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: -4,
                  right: -4,
                  background: '#d97706',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                3
              </span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{topThree[2].name.split(' ')[0]}</div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{topThree[2].institution}</div>
            <div style={{ fontWeight: 800, color: 'var(--primary)', marginTop: '6px', fontSize: '1rem' }}>
              {category === 'gaming' ? topThree[2].gamingPoints : category === 'learning' ? topThree[2].learningPoints : topThree[2].totalPoints} pts
            </div>
          </div>
        </div>
      )}

      {/* FULL RANKINGS TABLE */}
      {category !== 'institutions' ? (
        <div
          className="glass-panel"
          style={{
            padding: '20px',
            background: 'var(--bg-secondary)',
            overflowX: 'auto',
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                <th style={{ padding: '10px 14px' }}>Rank</th>
                <th style={{ padding: '10px 14px' }}>Student</th>
                <th style={{ padding: '10px 14px' }}>Campus</th>
                <th style={{ padding: '10px 14px' }}>Social Pts</th>
                <th style={{ padding: '10px 14px' }}>Gaming Pts</th>
                <th style={{ padding: '10px 14px' }}>Learning Pts</th>
                <th style={{ padding: '10px 14px' }}>Total Points</th>
              </tr>
            </thead>
            <tbody>
              {sortedStudents.map((item, index) => {
                const isCurrent = user?.id === item.studentId;
                return (
                  <tr
                    key={item.studentId || index}
                    onClick={() => viewStudentProfile(item)}
                    style={{
                      borderBottom: '1px solid var(--border-color)',
                      cursor: 'pointer',
                      background: isCurrent ? 'rgba(58, 134, 255, 0.1)' : 'transparent',
                    }}
                  >
                    <td style={{ padding: '12px 14px', fontWeight: 800, color: index < 3 ? 'var(--accent-gold)' : 'var(--text-muted)' }}>
                      #{index + 1}
                    </td>
                    <td style={{ padding: '12px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img
                          src={item.avatar}
                          alt={item.name}
                          style={{ width: '34px', height: '34px', borderRadius: '50%', objectFit: 'cover' }}
                        />
                        <div>
                          <div style={{ fontWeight: 700 }}>{item.name} {isCurrent && '(You)'}</div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>@{item.username}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 14px', color: 'var(--text-secondary)' }}>
                      {item.institution}
                    </td>
                    <td style={{ padding: '12px 14px', color: 'var(--accent-cyan)' }}>
                      {item.socialPoints}
                    </td>
                    <td style={{ padding: '12px 14px', color: 'var(--accent-gold)' }}>
                      {item.gamingPoints}
                    </td>
                    <td style={{ padding: '12px 14px', color: 'var(--secondary)' }}>
                      {item.learningPoints}
                    </td>
                    <td style={{ padding: '12px 14px', fontWeight: 800, color: 'var(--primary)' }}>
                      {item.totalPoints} pts
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        /* INSTITUTION VS INSTITUTION RANKINGS */
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '16px',
          }}
        >
          {institutionScores.map((inst) => (
            <div
              key={inst.abbr}
              className="glass-panel"
              style={{
                padding: '20px',
                background: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <div
                style={{
                  fontSize: '2rem',
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  background: 'var(--bg-tertiary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {inst.logo}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>
                    #{inst.rank} {inst.abbr}
                  </div>
                  <span style={{ fontWeight: 800, color: 'var(--accent-gold)', fontSize: '0.9rem' }}>
                    {inst.totalPoints.toLocaleString()} pts
                  </span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{inst.name}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--primary)', marginTop: '4px' }}>
                  👥 {inst.activeStudents.toLocaleString()} Active Scholars • Top: {inst.topDepartment}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
