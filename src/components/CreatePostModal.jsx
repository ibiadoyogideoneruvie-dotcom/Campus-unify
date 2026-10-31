import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { INTEREST_CATEGORIES, DELTA_INSTITUTIONS } from '../data/mockData';
import { X, Image, Hash, Globe, School, Send, Sparkles } from 'lucide-react';

export const CreatePostModal = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const { createPost } = useApp();

  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState([]);
  const [selectedInterest, setSelectedInterest] = useState('Technology');
  const [targetInstitution, setTargetInstitution] = useState('all');
  const [showImageInput, setShowImageInput] = useState(false);

  if (!isOpen) return null;

  const handleAddTag = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const clean = tagInput.trim().replace(/^#/, '');
      if (clean && !tags.includes(clean)) {
        setTags([...tags, clean]);
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    const media = imageUrl.trim() ? [{ type: 'image', url: imageUrl.trim() }] : [];

    createPost({
      content,
      media,
      tags,
      interests: [selectedInterest],
      institutionId: targetInstitution === 'all' ? null : targetInstitution,
    });

    // Reset and close
    setContent('');
    setImageUrl('');
    setTags([]);
    onClose();
  };

  const QUICK_CAMPUS_IMAGES = [
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80',
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '580px', padding: '24px' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} color="var(--primary)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Create Community Post</h3>
          </div>
          <button
            onClick={onClose}
            style={{
              color: 'var(--text-muted)',
              padding: '6px',
              borderRadius: '50%',
              background: 'var(--bg-tertiary)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* User Identity preview */}
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <img
              src={user.avatar}
              alt={user.fullName}
              style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{user.fullName}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Posting to {targetInstitution === 'all' ? 'All Delta State Institutions' : targetInstitution}
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening on your campus? Share news, academic opportunities, event notices, or questions..."
            rows={4}
            required
            style={{
              width: '100%',
              resize: 'vertical',
              fontSize: '0.95rem',
              lineHeight: 1.5,
              background: 'var(--bg-tertiary)',
            }}
          />

          {/* Optional Image URL or Preset */}
          {showImageInput && (
            <div
              style={{
                background: 'var(--bg-tertiary)',
                padding: '12px',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Attach Image (Paste Image URL or select preset below):
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/photo.jpg"
                style={{ width: '100%' }}
              />
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '4px' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Sample Photos:</span>
                {QUICK_CAMPUS_IMAGES.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt="sample"
                    onClick={() => setImageUrl(img)}
                    style={{
                      width: '42px',
                      height: '32px',
                      borderRadius: '4px',
                      objectFit: 'cover',
                      cursor: 'pointer',
                      border: imageUrl === img ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
              {tags.map((t) => (
                <span
                  key={t}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.78rem',
                    background: 'rgba(58, 134, 255, 0.2)',
                    color: 'var(--primary)',
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontWeight: 600,
                  }}
                >
                  #{t}
                  <X size={12} style={{ cursor: 'pointer' }} onClick={() => handleRemoveTag(t)} />
                </span>
              ))}
            </div>

            <div style={{ position: 'relative' }}>
              <Hash size={14} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                placeholder="Add tags (e.g. DELSUHacks, FUPRE, ExamPrep) and press Enter"
                style={{ width: '100%', paddingLeft: '34px', fontSize: '0.85rem' }}
              />
            </div>
          </div>

          {/* Audience & Interest Selectors */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                Category
              </label>
              <select
                value={selectedInterest}
                onChange={(e) => setSelectedInterest(e.target.value)}
                style={{ width: '100%', fontSize: '0.85rem' }}
              >
                {INTEREST_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                Campus Scope
              </label>
              <select
                value={targetInstitution}
                onChange={(e) => setTargetInstitution(e.target.value)}
                style={{ width: '100%', fontSize: '0.85rem' }}
              >
                <option value="all">🌐 All Delta Institutions</option>
                {DELTA_INSTITUTIONS.map((inst) => (
                  <option key={inst.id} value={inst.abbreviation}>
                    🎓 {inst.abbreviation} ({inst.city})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Actions Bottom Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '14px',
              marginTop: '4px',
            }}
          >
            <button
              type="button"
              onClick={() => setShowImageInput(!showImageInput)}
              className="btn-ghost"
              style={{
                fontSize: '0.82rem',
                color: showImageInput ? 'var(--primary)' : 'var(--text-secondary)',
              }}
            >
              <Image size={18} />
              <span>{showImageInput ? 'Hide Image' : 'Add Photo'}</span>
            </button>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="button" onClick={onClose} className="btn-secondary" style={{ padding: '8px 16px' }}>
                Cancel
              </button>
              <button type="submit" className="btn-primary" style={{ padding: '8px 22px' }}>
                <Send size={15} />
                <span>Publish Post</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
