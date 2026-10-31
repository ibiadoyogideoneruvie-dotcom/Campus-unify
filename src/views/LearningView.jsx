import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { SEED_COURSES } from '../data/mockData';
import {
  GraduationCap,
  BookOpen,
  Search,
  PlayCircle,
  FileText,
  Download,
  CheckCircle,
  Clock,
  Star,
  Award,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export const LearningView = () => {
  const { user } = useAuth();
  const { addToast } = useApp();

  const [courses, setCourses] = useState(SEED_COURSES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeCourseModal, setActiveCourseModal] = useState(null);

  const CATEGORIES = [
    'All',
    'Technology & Programming',
    'Engineering & Energy',
    'Aspirant Preparations',
    'Business & Freelancing',
  ];

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      !searchQuery ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.instructor.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat =
      selectedCategory === 'All' || c.category === selectedCategory;

    return matchesSearch && matchesCat;
  });

  const handleEnrollOrContinue = (course) => {
    if (course.progress === 0) {
      setCourses(
        courses.map((c) => (c.id === course.id ? { ...c, progress: 10 } : c))
      );
      addToast({ type: 'success', message: `Enrolled in "${course.title}"! (+20 Learning Points)` });
    }
    setActiveCourseModal(course);
  };

  const handleDownloadPastQuestions = () => {
    addToast({
      type: 'info',
      message: 'Downloading DELSU/FUPRE/UNIDEL screening past questions package (.PDF)',
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header Banner */}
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
            <GraduationCap size={28} />
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>
              Student Learning & Tutorial Centre
            </h2>
          </div>
          <p style={{ fontSize: '0.9rem', opacity: 0.9, maxWidth: '640px' }}>
            Elevate your academic and professional skills. Access curated university coursework, coding masterclasses, and verified Post-UTME screening resources.
          </p>
        </div>

        <button
          onClick={handleDownloadPastQuestions}
          className="btn-secondary"
          style={{ background: 'rgba(255, 255, 255, 0.2)', color: '#ffffff', borderColor: 'rgba(255, 255, 255, 0.4)' }}
        >
          <Download size={16} />
          <span>Download Past Qs (.PDF)</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div
        className="glass-panel"
        style={{
          padding: '16px 20px',
          background: 'var(--bg-secondary)',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <div style={{ position: 'relative' }}>
          <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses, past questions, instructors, programming..."
            style={{ width: '100%', paddingLeft: '40px', fontSize: '0.9rem' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  background: isSelected ? 'var(--primary)' : 'var(--bg-tertiary)',
                  color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                  border: '1px solid var(--border-color)',
                  flexShrink: 0,
                  transition: 'all 0.15s ease',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Courses Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '20px',
        }}
      >
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="glass-panel"
            style={{
              background: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'transform var(--transition-fast)',
            }}
          >
            {/* Thumbnail */}
            <div style={{ position: 'relative', height: '170px' }}>
              <img
                src={course.thumbnail}
                alt={course.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span
                className="badge badge-purple"
                style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '0.72rem' }}
              >
                {course.difficulty}
              </span>
              <div
                style={{
                  position: 'absolute',
                  bottom: '10px',
                  right: '12px',
                  background: 'rgba(0, 0, 0, 0.7)',
                  backdropFilter: 'blur(6px)',
                  color: '#fbbf24',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Star size={12} fill="#fbbf24" /> {course.rating}
              </div>
            </div>

            {/* Course Details */}
            <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <span style={{ fontSize: '0.72rem', color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase' }}>
                  {course.category}
                </span>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginTop: '2px', lineHeight: 1.4 }}>
                  {course.title}
                </h4>
              </div>

              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {course.description}
              </p>

              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Tutor: <strong>{course.instructor}</strong> ({course.institution})
              </div>

              {/* Progress Bar (if enrolled) */}
              {course.progress > 0 && (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Course Progress</span>
                    <span style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>{course.progress}%</span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg-tertiary)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${course.progress}%`,
                        background: 'var(--accent-emerald)',
                        borderRadius: '3px',
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Action Button */}
              <button
                onClick={() => handleEnrollOrContinue(course)}
                className="btn-primary"
                style={{ width: '100%', marginTop: '6px', padding: '10px', fontSize: '0.86rem' }}
              >
                <PlayCircle size={16} />
                <span>{course.progress > 0 ? 'Continue Lessons' : 'Enroll in Course'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* LESSON DETAILS MODAL */}
      {activeCourseModal && (
        <div className="modal-overlay" onClick={() => setActiveCourseModal(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '640px', padding: '28px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <span className="badge badge-blue" style={{ marginBottom: '6px' }}>
                  {activeCourseModal.category}
                </span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{activeCourseModal.title}</h3>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Instructor: {activeCourseModal.instructor} • {activeCourseModal.lessonsCount} Modules
                </div>
              </div>
              <button
                onClick={() => setActiveCourseModal(null)}
                style={{ color: 'var(--text-muted)', padding: '6px' }}
              >
                ✕
              </button>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
              {activeCourseModal.description}
            </p>

            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '12px' }}>
              Syllabus & Lecture Modules
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '240px', overflowY: 'auto' }}>
              {[
                'Module 1: Orientation & Foundations of Nigerian Higher Education Curricula',
                'Module 2: Core Theoretical Principles & Mathematical Derivations',
                'Module 3: Hands-On Studio / Lab Practical Demonstration',
                'Module 4: Solving Real Past Examination Papers & Screening Questions',
                'Module 5: Capstone Project Assignment & Certificate Evaluation',
              ].map((module, i) => (
                <div
                  key={i}
                  style={{
                    background: 'var(--bg-tertiary)',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.84rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <PlayCircle size={16} color="var(--primary)" />
                    <span>{module}</span>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>20 mins</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                onClick={() => {
                  addToast({ type: 'success', message: 'Lesson video player started in high definition' });
                  setActiveCourseModal(null);
                }}
                className="btn-primary"
                style={{ flex: 1, padding: '12px' }}
              >
                Start Watching Lesson 1
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
