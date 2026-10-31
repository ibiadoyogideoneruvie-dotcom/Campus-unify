import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { INTEREST_CATEGORIES, DELTA_INSTITUTIONS } from '../data/mockData';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  Send,
  PlusSquare,
  Sparkles,
  Flame,
  Users,
  Building,
  Filter,
  Check,
  UserPlus,
} from 'lucide-react';

export const SocialFeedView = ({ onOpenCreatePost }) => {
  const { user } = useAuth();
  const {
    posts,
    toggleLikePost,
    addCommentToPost,
    toggleBookmarkPost,
    followingIds,
    toggleFollowUser,
    viewStudentProfile,
    addToast,
  } = useApp();

  const [activeFeedTab, setActiveFeedTab] = useState('for-you'); // 'for-you' | 'following' | 'trending' | 'school'
  const [selectedInterestFilter, setSelectedInterestFilter] = useState('All');
  const [activeCommentPostId, setActiveCommentPostId] = useState(null);
  const [commentInputs, setCommentInputs] = useState({});

  // Filter and sort posts
  let filteredPosts = [...posts];

  // 1. Tab filter
  if (activeFeedTab === 'following') {
    filteredPosts = filteredPosts.filter((p) => followingIds.includes(p.authorId) || p.authorId === user?.id);
  } else if (activeFeedTab === 'trending') {
    filteredPosts.sort((a, b) => b.likesCount + b.commentsCount - (a.likesCount + a.commentsCount));
  } else if (activeFeedTab === 'school') {
    const myInst = user?.institutionAbbr || 'DELSU';
    filteredPosts = filteredPosts.filter(
      (p) => p.authorInstitution === myInst || p.institutionId === user?.institutionId
    );
  }

  // 2. Interest tag filter
  if (selectedInterestFilter !== 'All') {
    filteredPosts = filteredPosts.filter(
      (p) =>
        p.interests?.includes(selectedInterestFilter) ||
        p.tags?.some((t) => t.toLowerCase() === selectedInterestFilter.toLowerCase())
    );
  }

  const handleCommentSubmit = (postId) => {
    const text = commentInputs[postId]?.trim();
    if (!text) return;
    addCommentToPost(postId, text);
    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const handleShare = (post) => {
    navigator.clipboard?.writeText?.(window.location.href);
    addToast({ type: 'success', message: 'Post link copied to clipboard!' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Feed Tabs Bar */}
      <div
        className="glass-panel"
        style={{
          padding: '8px',
          background: 'var(--bg-secondary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px',
        }}
      >
        <div style={{ display: 'flex', gap: '6px' }}>
          {[
            { id: 'for-you', label: 'For You', icon: Sparkles },
            { id: 'following', label: 'Following', icon: Users },
            { id: 'trending', label: 'Trending', icon: Flame },
            { id: 'school', label: `${user?.institutionAbbr || 'My School'} Campus`, icon: Building },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeFeedTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFeedTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.84rem',
                  fontWeight: isActive ? 700 : 500,
                  background: isActive ? 'var(--grad-primary)' : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  boxShadow: isActive ? 'var(--shadow-glow)' : 'none',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={onOpenCreatePost}
          className="btn-primary"
          style={{ padding: '8px 16px', fontSize: '0.82rem' }}
        >
          <PlusSquare size={16} />
          <span>New Post</span>
        </button>
      </div>

      {/* Interest Filter Badges Carousel */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
        }}
      >
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Filter size={14} /> Filter:
        </span>
        <button
          onClick={() => setSelectedInterestFilter('All')}
          style={{
            padding: '5px 12px',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.78rem',
            fontWeight: 600,
            background: selectedInterestFilter === 'All' ? 'var(--primary)' : 'var(--bg-tertiary)',
            color: selectedInterestFilter === 'All' ? '#ffffff' : 'var(--text-secondary)',
            border: '1px solid var(--border-color)',
            flexShrink: 0,
          }}
        >
          All Topics
        </button>
        {INTEREST_CATEGORIES.map((cat) => {
          const isSelected = selectedInterestFilter === cat.name;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedInterestFilter(cat.name)}
              style={{
                padding: '5px 12px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.78rem',
                fontWeight: 600,
                background: isSelected ? 'var(--primary)' : 'var(--bg-tertiary)',
                color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                flexShrink: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Posts Stream */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {filteredPosts.length === 0 ? (
          <div
            className="glass-panel"
            style={{
              padding: '48px 24px',
              textAlign: 'center',
              background: 'var(--bg-secondary)',
            }}
          >
            <Sparkles size={36} color="var(--primary)" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>No Posts Found in this View</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '400px', margin: '8px auto 16px' }}>
              Be the pioneer student to spark a conversation here or switch your feed filter!
            </p>
            <button onClick={onOpenCreatePost} className="btn-primary">
              Publish First Post
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => {
            const isMe = user?.id === post.authorId;
            const isFollowing = followingIds.includes(post.authorId);
            const showComments = activeCommentPostId === post.id;

            return (
              <article
                key={post.id}
                className="glass-panel"
                style={{
                  padding: '20px',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                {/* Author Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    onClick={() =>
                      viewStudentProfile({
                        id: post.authorId,
                        fullName: post.authorName,
                        username: post.authorUsername,
                        avatar: post.authorAvatar,
                        institutionAbbr: post.authorInstitution,
                        academicLevel: post.authorLevel,
                      })
                    }
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
                  >
                    <img
                      src={post.authorAvatar}
                      alt={post.authorName}
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid var(--border-color)',
                      }}
                    />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.94rem' }}>{post.authorName}</span>
                        <span className="badge badge-purple" style={{ fontSize: '0.68rem' }}>
                          {post.authorInstitution}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        @{post.authorUsername} • {post.authorLevel} • {post.createdAt}
                      </div>
                    </div>
                  </div>

                  {!isMe && (
                    <button
                      onClick={() => toggleFollowUser(post.authorId)}
                      style={{
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.74rem',
                        fontWeight: 600,
                        background: isFollowing ? 'var(--bg-tertiary)' : 'rgba(58, 134, 255, 0.15)',
                        color: isFollowing ? 'var(--text-secondary)' : 'var(--primary)',
                        border: `1px solid ${isFollowing ? 'var(--border-color)' : 'rgba(58, 134, 255, 0.3)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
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
                  )}
                </div>

                {/* Content */}
                <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                  {post.content}
                </p>

                {/* Media Image */}
                {post.media?.length > 0 && (
                  <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                    <img
                      src={post.media[0].url}
                      alt="post media"
                      style={{
                        width: '100%',
                        maxHeight: '400px',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </div>
                )}

                {/* Tags */}
                {post.tags?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {post.tags.map((tag, i) => (
                      <span
                        key={i}
                        onClick={() => setSelectedInterestFilter(tag)}
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          color: 'var(--primary)',
                          background: 'rgba(58, 134, 255, 0.1)',
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-full)',
                          cursor: 'pointer',
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Post Metrics & Actions */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '10px',
                    borderTop: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    {/* Like */}
                    <button
                      onClick={() => toggleLikePost(post.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: post.isLiked ? 'var(--accent-pink)' : 'var(--text-secondary)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                      }}
                    >
                      <Heart size={18} fill={post.isLiked ? 'var(--accent-pink)' : 'none'} />
                      <span>{post.likesCount}</span>
                    </button>

                    {/* Comments Toggle */}
                    <button
                      onClick={() => setActiveCommentPostId(showComments ? null : post.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: showComments ? 'var(--primary)' : 'var(--text-secondary)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                      }}
                    >
                      <MessageCircle size={18} />
                      <span>{post.commentsCount}</span>
                    </button>

                    {/* Share */}
                    <button
                      onClick={() => handleShare(post)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: 'var(--text-secondary)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                      }}
                    >
                      <Share2 size={18} />
                      <span>{post.sharesCount}</span>
                    </button>
                  </div>

                  {/* Bookmark */}
                  <button
                    onClick={() => toggleBookmarkPost(post.id)}
                    style={{
                      color: post.isBookmarked ? 'var(--accent-gold)' : 'var(--text-secondary)',
                    }}
                    title="Bookmark post"
                  >
                    <Bookmark size={18} fill={post.isBookmarked ? 'var(--accent-gold)' : 'none'} />
                  </button>
                </div>

                {/* Comment Drawer */}
                {showComments && (
                  <div
                    style={{
                      background: 'var(--bg-tertiary)',
                      borderRadius: 'var(--radius-md)',
                      padding: '14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                    }}
                  >
                    {/* Comments List */}
                    {post.comments?.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {post.comments.map((comment) => (
                          <div
                            key={comment.id}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '10px',
                              fontSize: '0.82rem',
                            }}
                          >
                            <img
                              src={comment.authorAvatar}
                              alt={comment.authorName}
                              style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                            />
                            <div style={{ flex: 1, background: 'var(--bg-secondary)', padding: '8px 12px', borderRadius: 'var(--radius-sm)' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontWeight: 700 }}>{comment.authorName}</span>
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{comment.createdAt}</span>
                              </div>
                              <p style={{ marginTop: '3px', color: 'var(--text-secondary)' }}>{comment.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                        No comments yet. Be the first to reply!
                      </div>
                    )}

                    {/* Comment Input */}
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <input
                        type="text"
                        value={commentInputs[post.id] || ''}
                        onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleCommentSubmit(post.id);
                        }}
                        placeholder="Write a constructive campus comment..."
                        style={{ flex: 1, fontSize: '0.84rem' }}
                      />
                      <button
                        onClick={() => handleCommentSubmit(post.id)}
                        className="btn-primary"
                        style={{ padding: '8px 14px', fontSize: '0.8rem' }}
                      >
                        <Send size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};
