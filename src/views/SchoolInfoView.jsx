import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { DELTA_INSTITUTIONS, SEED_ANNOUNCEMENTS } from '../data/mockData';
import {
  Building2,
  CheckCircle,
  HelpCircle,
  Calendar,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Search,
  School,
  FileCheck,
} from 'lucide-react';

export const SchoolInfoView = () => {
  const { user } = useAuth();
  const { addToast } = useApp();

  const [activeStage, setActiveStage] = useState('All'); // 'All' | 'Aspirant' | 'Newly Admitted' | 'Returning Student' | 'Final-Year Student'
  const [selectedInstitution, setSelectedInstitution] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const STAGES = [
    { id: 'All', label: 'All Updates' },
    { id: 'Aspirant', label: 'Aspirants (Cut-offs & JAMB)' },
    { id: 'Newly Admitted', label: 'Newly Admitted (Freshers)' },
    { id: 'Returning Student', label: 'Returning (200L - 400L)' },
    { id: 'Final-Year Student', label: 'Final-Year & Graduates' },
  ];

  const filteredAnnouncements = SEED_ANNOUNCEMENTS.filter((ann) => {
    const matchesStage =
      activeStage === 'All' ||
      ann.targetAudience === activeStage ||
      ann.targetAudience === 'All Students';

    const matchesInst =
      selectedInstitution === 'All' ||
      ann.institution.toLowerCase().includes(selectedInstitution.toLowerCase());

    const matchesSearch =
      !searchQuery ||
      ann.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ann.body.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStage && matchesInst && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '24px',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-glow)',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Building2 size={26} color="var(--primary)" />
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Delta State School Information Centre</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Verified official bulletins and guidance tailored to your specific admission status.
            </p>
          </div>
        </div>

        {/* Search & Institution Selector */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '12px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cut-off marks, acceptance fees, exams, clearance..."
              style={{ width: '100%', paddingLeft: '38px', fontSize: '0.88rem' }}
            />
          </div>

          <select
            value={selectedInstitution}
            onChange={(e) => setSelectedInstitution(e.target.value)}
            style={{ fontSize: '0.85rem', minWidth: '180px' }}
          >
            <option value="All">All Delta Institutions</option>
            {DELTA_INSTITUTIONS.map((inst) => (
              <option key={inst.id} value={inst.abbreviation}>
                {inst.abbreviation} ({inst.city})
              </option>
            ))}
          </select>
        </div>

        {/* Stage Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {STAGES.map((st) => {
            const isActive = activeStage === st.id;
            return (
              <button
                key={st.id}
                onClick={() => setActiveStage(st.id)}
                style={{
                  padding: '7px 16px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  background: isActive ? 'var(--primary)' : 'var(--bg-tertiary)',
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  border: '1px solid var(--border-color)',
                  flexShrink: 0,
                  transition: 'all 0.15s ease',
                }}
              >
                {st.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bulletins Stream */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {filteredAnnouncements.length === 0 ? (
          <div
            className="glass-panel"
            style={{
              padding: '48px 24px',
              textAlign: 'center',
              background: 'var(--bg-secondary)',
            }}
          >
            <HelpCircle size={36} color="var(--text-muted)" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>No Bulletins Found</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Try selecting a different admission stage or university filter above.
            </p>
          </div>
        ) : (
          filteredAnnouncements.map((ann) => (
            <div
              key={ann.id}
              className="glass-panel"
              style={{
                padding: '24px',
                background: 'var(--bg-secondary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                borderLeft: ann.isOfficial ? '4px solid var(--accent-emerald)' : '4px solid var(--border-color)',
              }}
            >
              {/* Meta Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="badge badge-purple">{ann.institution}</span>
                  <span className="badge badge-amber">{ann.targetAudience}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {ann.isOfficial ? (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: '#10b981',
                        background: 'rgba(16, 185, 129, 0.15)',
                        padding: '3px 8px',
                        borderRadius: 'var(--radius-full)',
                      }}
                    >
                      <ShieldCheck size={12} /> Verified School Notice
                    </span>
                  ) : (
                    <span className="badge badge-blue">Community Submission</span>
                  )}
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ann.date}</span>
                </div>
              </div>

              {/* Title & Body */}
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, lineHeight: 1.4, color: 'var(--text-primary)' }}>
                  {ann.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.6 }}>
                  {ann.body}
                </p>
              </div>

              {/* Action Link */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border-color)',
                }}
              >
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Published to Delta State Tertiary Directorate Portal
                </span>

                <button
                  onClick={() => addToast({ type: 'info', message: 'Redirecting to official university portal validation...' })}
                  className="btn-secondary"
                  style={{ padding: '6px 14px', fontSize: '0.78rem' }}
                >
                  <span>Portal Instructions</span>
                  <ExternalLink size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
