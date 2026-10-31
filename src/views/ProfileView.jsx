import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { ADMISSION_STATUS_OPTIONS, ACADEMIC_LEVELS } from '../data/mockData';
import {
  MapPin,
  Calendar,
  Award,
  BookOpen,
  MessageCircle,
  UserPlus,
  Check,
  Share2,
  Edit3,
  Sparkles,
  ShoppingBag,
  Heart,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';

export const ProfileView = () => {
  const { user, updateProfile } = useAuth();
  const {
    targetProfileUser,
    followingIds,
    toggleFollowUser,
    startDirectMessage,
    posts,
    products,
    addToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState('posts'); // 'posts' | 'marketplace' | 'badges' | 'about'
  const [isEditing, setIsEditing] = useState(false);

  // Active viewed student: either targetProfileUser or current authenticated student
  const profile = targetProfileUser || user;
  const isMe = user?.id === profile?.id;
  const isFollowing = followingIds.includes(profile?.id);

  // Form edit states
  const [editBio, setEditBio] = useState(profile?.bio || '');
  const [editPhone, setEditPhone] = useState(profile?.phone || '');
  const [editLevel, setEditLevel] = useState(profile?.academicLevel || '100L');
  const [editAdmissionStatus, setEditAdmissionStatus] = useState(profile?.admissionStatus || 'Returning Student');

  if (!profile) return null;

  // Filter posts and products for this specific profile
  const userPosts = posts.filter(
    (p) => p.authorId === profile.id || p.authorUsername === profile.username
  );
  const userProducts = products.filter(
    (p) => p.sellerId === profile.id || p.sellerName === profile.fullName
  );

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      bio: editBio,
      phone: editPhone,
      academicLevel: editLevel,
      admissionStatus: editAdmissionStatus,
    });
    setIsEditing(false);
    addToast({ type: 'success', message: 'Profile updated successfully!' });
  };

  const handleShare = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    addToast({ type: 'info', message: 'Profile link copied to clipboard!' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Profile Header Card */}
      <div
        className="glass-panel"
        style={{
          background: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          border: '1px solid var(--border-color)',
        }}
      >
        {/* Cover Photo */}
        <div style={{ height: '180px', width: '100%', position: 'relative' }}>
          <img
            src={profile.cover || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80'}
            alt="cover"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Profile Info Row */}
        <div style={{ padding: '0 24px 24px', position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '16px',
              marginTop: '-50px',
              marginBottom: '16px',
            }}
          >
            {/* Avatar */}
            <div style={{ position: 'relative' }}>
              <img
                src={profile.avatar}
                alt={profile.fullName}
                style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '4px solid var(--bg-secondary)',
                  boxShadow: 'var(--shadow-md)',
                }}
              />
              {profile.isVerified && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: '4px',
                    right: '4px',
                    background: 'var(--primary)',
                    color: '#ffffff',
                    borderRadius: '50%',
                    padding: '3px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  title="Verified Student Identity"
                >
                  <CheckCircle size={14} />
                </div>
              )}
            </div>

            {/* Profile Action Buttons */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {isMe ? (
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="btn-secondary"
                  style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                >
                  <Edit3 size={15} />
                  <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={() => toggleFollowUser(profile.id)}
                    className={isFollowing ? 'btn-secondary' : 'btn-primary'}
                    style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                  >
                    {isFollowing ? (
                      <>
                        <Check size={16} /> Following
                      </>
                    ) : (
                      <>
                        <UserPlus size={16} /> Follow
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => startDirectMessage(profile)}
                    className="btn-secondary"
                    style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                  >
                    <MessageCircle size={16} />
                    <span>Message</span>
                  </button>
                </>
              )}

              <button
                onClick={handleShare}
                className="btn-secondary"
                style={{ padding: '8px', borderRadius: '50%' }}
                title="Share Profile"
              >
                <Share2 size={16} />
              </button>
            </div>
          </div>

          {/* Edit Form or Bio View */}
          {isEditing ? (
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Bio</label>
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  rows={2}
                  style={{ width: '100%', marginTop: '4px' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Phone</label>
                  <input
                    type="text"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    style={{ width: '100%', marginTop: '4px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Academic Level</label>
                  <select
                    value={editLevel}
                    onChange={(e) => setEditLevel(e.target.value)}
                    style={{ width: '100%', marginTop: '4px' }}
                  >
                    {ACADEMIC_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>{lvl}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Admission Status</label>
                <select
                  value={editAdmissionStatus}
                  onChange={(e) => setEditAdmissionStatus(e.target.value)}
                  style={{ width: '100%', marginTop: '4px' }}
                >
                  {ADMISSION_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '8px 20px' }}>
                Save Changes
              </button>
            </form>
          ) : (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{profile.fullName}</h2>
                <span className="badge badge-purple">{profile.institutionAbbr || 'DELSU'}</span>
                <span className="badge badge-amber">{profile.admissionStatus}</span>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                @{profile.username} • {profile.department} ({profile.academicLevel})
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.5, maxWidth: '720px' }}>
                {profile.bio || 'Student at Delta State University. Exploring opportunities on CampusUnify.'}
              </p>

              {/* Stats Bar */}
              <div style={{ display: 'flex', gap: '24px', marginTop: '16px', fontSize: '0.88rem' }}>
                <div>
                  <strong>{profile.followersCount || 140}</strong> <span style={{ color: 'var(--text-muted)' }}>Followers</span>
                </div>
                <div>
                  <strong>{profile.followingCount || 82}</strong> <span style={{ color: 'var(--text-muted)' }}>Following</span>
                </div>
                <div>
                  <strong style={{ color: 'var(--accent-gold)' }}>⚡ {profile.points || 100}</strong>{' '}
                  <span style={{ color: 'var(--text-muted)' }}>Reputation Pts</span>
                </div>
                <div>
                  <strong>{userPosts.length}</strong> <span style={{ color: 'var(--text-muted)' }}>Posts</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs Navigation */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
        {[
          { id: 'posts', label: `Posts (${userPosts.length})` },
          { id: 'marketplace', label: `Marketplace (${userProducts.length})` },
          { id: 'badges', label: 'Badges & Honors' },
          { id: 'about', label: 'Interests & Info' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '8px 16px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.86rem',
                fontWeight: isActive ? 700 : 500,
                background: isActive ? 'var(--bg-secondary)' : 'transparent',
                color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                border: isActive ? '1px solid var(--border-color)' : '1px solid transparent',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT: POSTS */}
      {activeTab === 'posts' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {userPosts.length === 0 ? (
            <div className="glass-panel" style={{ padding: '36px', textAlign: 'center', background: 'var(--bg-secondary)' }}>
              <p style={{ color: 'var(--text-muted)' }}>No public posts shared yet.</p>
            </div>
          ) : (
            userPosts.map((post) => (
              <div key={post.id} className="glass-panel" style={{ padding: '20px', background: 'var(--bg-secondary)' }}>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>{post.content}</p>
                {post.media?.length > 0 && (
                  <img
                    src={post.media[0].url}
                    alt="media"
                    style={{ marginTop: '12px', width: '100%', maxHeight: '280px', objectFit: 'cover', borderRadius: '8px' }}
                  />
                )}
                <div style={{ display: 'flex', gap: '16px', marginTop: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <span>❤️ {post.likesCount} Likes</span>
                  <span>💬 {post.commentsCount} Comments</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB CONTENT: MARKETPLACE */}
      {activeTab === 'marketplace' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {userProducts.length === 0 ? (
            <div className="glass-panel" style={{ padding: '36px', textAlign: 'center', background: 'var(--bg-secondary)', gridColumn: '1 / -1' }}>
              <p style={{ color: 'var(--text-muted)' }}>No marketplace items listed yet.</p>
            </div>
          ) : (
            userProducts.map((prod) => (
              <div key={prod.id} className="glass-panel" style={{ padding: '16px', background: 'var(--bg-secondary)' }}>
                <img
                  src={prod.image}
                  alt={prod.title}
                  style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '8px' }}
                />
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-emerald)', marginTop: '8px' }}>
                  ₦{prod.price.toLocaleString()}
                </div>
                <h4 style={{ fontSize: '0.88rem', fontWeight: 700, marginTop: '2px' }}>{prod.title}</h4>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {prod.condition} • {prod.location}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB CONTENT: BADGES */}
      {activeTab === 'badges' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '14px' }}>
          {(profile.badges || ['Early Pioneer', 'Campus Leader']).map((badgeName, i) => (
            <div
              key={i}
              className="glass-panel"
              style={{
                padding: '20px',
                background: 'var(--bg-secondary)',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'rgba(245, 158, 11, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Award size={24} color="var(--accent-gold)" />
              </div>
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700 }}>{badgeName}</h4>
              <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Awarded for distinguished participation across Delta State student activities.
              </p>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: ABOUT & INTERESTS */}
      {activeTab === 'about' && (
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h4 style={{ fontSize: '0.92rem', fontWeight: 700, marginBottom: '8px' }}>Interests & Passion Tags</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {(profile.interests || ['Technology', 'Programming']).map((int, i) => (
                <span key={i} className="badge badge-blue" style={{ fontSize: '0.8rem', padding: '6px 14px' }}>
                  {int}
                </span>
              ))}
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
            <h4 style={{ fontSize: '0.92rem', fontWeight: 700, marginBottom: '8px' }}>Academic Verification</h4>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              <div>🏛️ <strong>Institution:</strong> {profile.institutionName || 'Delta State University, Abraka'}</div>
              <div>📖 <strong>Faculty:</strong> {profile.faculty || 'Faculty of Science'}</div>
              <div>🎓 <strong>Department:</strong> {profile.department || 'Computer Science'}</div>
              <div>📍 <strong>State Community:</strong> {profile.state || 'Delta State, Nigeria'}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
