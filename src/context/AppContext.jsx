import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import {
  SEED_POSTS,
  SEED_PRODUCTS,
  SEED_CONVERSATIONS,
  SEED_LEADERBOARD,
} from '../data/mockData';

const AppContext = createContext(null);

const safeParseStoredArray = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

export const AppProvider = ({ children }) => {
  const { user, updateProfile } = useAuth();

  // Navigation State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [targetProfileUser, setTargetProfileUser] = useState(null); // For viewing other student profiles

  // Theme State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('campusunify_theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('campusunify_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Toast System
  const [toasts, setToasts] = useState([]);
  const addToast = (toast) => {
    const id = Date.now();
    const newToast = { id, type: 'info', duration: 4000, ...toast };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, newToast.duration);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // 1. Social Posts State
  const [posts, setPosts] = useState(() => safeParseStoredArray('campusunify_posts', SEED_POSTS));

  useEffect(() => {
    localStorage.setItem('campusunify_posts', JSON.stringify(posts));
  }, [posts]);

  const createPost = ({ content, media = [], tags = [], interests = [], institutionId = null }) => {
    if (!user) {
      addToast({ type: 'error', message: 'Please sign in to publish posts' });
      return;
    }
    const newPost = {
      id: `post-${Date.now()}`,
      authorId: user.id,
      authorName: user.fullName,
      authorUsername: user.username,
      authorAvatar: user.avatar,
      authorInstitution: user.institutionAbbr || 'DELSU',
      authorLevel: user.academicLevel || '100L',
      content,
      media,
      tags,
      interests: interests.length > 0 ? interests : user.interests || ['General'],
      institutionId: institutionId || user.institutionId,
      likesCount: 0,
      isLiked: false,
      commentsCount: 0,
      sharesCount: 0,
      isBookmarked: false,
      createdAt: 'Just now',
      comments: [],
    };

    setPosts([newPost, ...posts]);
    // Reward points for content creation
    updateProfile({ points: (user.points || 0) + 15 });
    addToast({ type: 'success', message: 'Post published to the campus community! (+15 points)' });
  };

  const toggleLikePost = (postId) => {
    if (!user) {
      addToast({ type: 'error', message: 'Sign in to like posts' });
      return;
    }
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const isLiked = !p.isLiked;
          return {
            ...p,
            isLiked,
            likesCount: isLiked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1),
          };
        }
        return p;
      })
    );
  };

  const addCommentToPost = (postId, commentText) => {
    if (!user) {
      addToast({ type: 'error', message: 'Sign in to comment' });
      return;
    }
    const newComment = {
      id: `c-${Date.now()}`,
      authorName: user.fullName,
      authorUsername: user.username,
      authorAvatar: user.avatar,
      content: commentText,
      likesCount: 0,
      createdAt: 'Just now',
    };

    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            commentsCount: p.commentsCount + 1,
            comments: [...(p.comments || []), newComment],
          };
        }
        return p;
      })
    );
    addToast({ type: 'success', message: 'Comment posted (+5 points)' });
    updateProfile({ points: (user.points || 0) + 5 });
  };

  const toggleBookmarkPost = (postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, isBookmarked: !p.isBookmarked } : p))
    );
    addToast({ type: 'info', message: 'Bookmark status updated' });
  };

  const deletePost = (postId) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    addToast({ type: 'info', message: 'Post deleted successfully' });
  };

  // 2. Messaging State
  const [conversations, setConversations] = useState(() =>
    safeParseStoredArray('campusunify_conversations', SEED_CONVERSATIONS)
  );

  const [activeConvId, setActiveConvId] = useState('conv-1');

  useEffect(() => {
    localStorage.setItem('campusunify_conversations', JSON.stringify(conversations));
  }, [conversations]);

  const sendMessage = (convId, text, attachment = null) => {
    if (!user) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newMsg = {
      id: `m-${Date.now()}`,
      senderId: user.id,
      text,
      time: timeStr,
      isMe: true,
      attachment,
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === convId) {
          return {
            ...c,
            lastMessage: text || 'Sent an attachment',
            lastTime: timeStr,
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );
  };

  // Start or open direct chat with another student
  const startDirectMessage = (otherUser, initialMessage = '') => {
    // Check if conversation already exists
    let existing = conversations.find((c) => c.participantId === otherUser.id);
    if (!existing) {
      existing = {
        id: `conv-${Date.now()}`,
        participantId: otherUser.id,
        name: otherUser.fullName,
        avatar: otherUser.avatar,
        institution: otherUser.institutionAbbr || 'Delta Campus',
        isOnline: true,
        lastMessage: initialMessage || 'Started a conversation',
        lastTime: 'Just now',
        unreadCount: 0,
        messages: initialMessage
          ? [
              {
                id: `m-${Date.now()}`,
                senderId: user.id,
                text: initialMessage,
                time: 'Just now',
                isMe: true,
              },
            ]
          : [],
      };
      setConversations([existing, ...conversations]);
    }
    setActiveConvId(existing.id);
    setActiveTab('messages');
  };

  // 3. Marketplace State
  const [products, setProducts] = useState(() =>
    safeParseStoredArray('campusunify_products', SEED_PRODUCTS)
  );

  const [savedProductIds, setSavedProductIds] = useState([]);

  useEffect(() => {
    localStorage.setItem('campusunify_products', JSON.stringify(products));
  }, [products]);

  const addProduct = (prodData) => {
    if (!user) {
      addToast({ type: 'error', message: 'Sign in to list items on the marketplace' });
      return;
    }
    const newProd = {
      id: `prod-${Date.now()}`,
      sellerId: user.id,
      sellerName: user.fullName,
      sellerAvatar: user.avatar,
      title: prodData.title,
      description: prodData.description,
      price: Number(prodData.price),
      category: prodData.category,
      categorySlug: prodData.category.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      condition: prodData.condition || 'Used - Like New',
      location: prodData.location || `${user.institutionAbbr} Campus`,
      institution: user.institutionAbbr || 'DELSU',
      image: prodData.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      isAvailable: true,
      views: 1,
      createdAt: 'Just now',
    };

    setProducts([newProd, ...products]);
    addToast({ type: 'success', message: 'Listing published! Student buyers can now message you.' });
  };

  const toggleSaveProduct = (prodId) => {
    setSavedProductIds((prev) =>
      prev.includes(prodId) ? prev.filter((id) => id !== prodId) : [...prev, prodId]
    );
    addToast({ type: 'info', message: 'Favorites updated' });
  };

  // 4. Leaderboard & Gaming Points
  const [leaderboard, setLeaderboard] = useState(SEED_LEADERBOARD);

  const awardGameScore = (gameName, score) => {
    if (!user) return;
    const earnedPoints = Math.round(score / 5);
    const newTotal = (user.points || 0) + earnedPoints;
    updateProfile({ points: newTotal });

    // Update leaderboard entry
    setLeaderboard((prev) => {
      const exists = prev.find((entry) => entry.studentId === user.id);
      if (exists) {
        return prev
          .map((entry) =>
            entry.studentId === user.id
              ? {
                  ...entry,
                  gamingPoints: entry.gamingPoints + earnedPoints,
                  totalPoints: entry.totalPoints + earnedPoints,
                }
              : entry
          )
          .sort((a, b) => b.totalPoints - a.totalPoints)
          .map((item, idx) => ({ ...item, rank: idx + 1 }));
      } else {
        const newEntry = {
          rank: prev.length + 1,
          studentId: user.id,
          name: user.fullName,
          username: user.username,
          avatar: user.avatar,
          institution: user.institutionAbbr || 'Delta Campus',
          socialPoints: 50,
          gamingPoints: earnedPoints,
          learningPoints: 20,
          totalPoints: 70 + earnedPoints,
          badge: '🎯 Rising Challenger',
        };
        return [...prev, newEntry]
          .sort((a, b) => b.totalPoints - a.totalPoints)
          .map((item, idx) => ({ ...item, rank: idx + 1 }));
      }
    });

    addToast({
      type: 'success',
      message: `Challenge complete! Scored ${score} pts (+${earnedPoints} Leaderboard Points)`,
    });
  };

  // 5. Follow / Unfollow System
  const [followingIds, setFollowingIds] = useState(['usr-2', 'usr-3']);

  const toggleFollowUser = (targetUserId) => {
    if (!user) {
      addToast({ type: 'error', message: 'Sign in to follow students' });
      return;
    }
    if (targetUserId === user.id) return;

    setFollowingIds((prev) => {
      const isFollowing = prev.includes(targetUserId);
      if (isFollowing) {
        addToast({ type: 'info', message: 'Unfollowed student' });
        return prev.filter((id) => id !== targetUserId);
      } else {
        addToast({ type: 'success', message: 'Following student! Their posts will appear in Following feed.' });
        return [...prev, targetUserId];
      }
    });
  };

  // 6. Notifications System
  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      title: 'DELSU Hackathon Update',
      message: 'Blessing Chukwuma and 14 others liked your post.',
      time: '15m ago',
      read: false,
      type: 'like',
    },
    {
      id: 'notif-2',
      title: 'New Student Follower',
      message: 'Kome Asagba (Dennis Osadebay University) started following you.',
      time: '1h ago',
      read: false,
      type: 'follow',
    },
    {
      id: 'notif-3',
      title: 'Official Announcement',
      message: '2026/2027 Post-UTME First Batch Screening Cut-Off Marks released.',
      time: '3h ago',
      read: true,
      type: 'announcement',
    },
  ]);

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    addToast({ type: 'info', message: 'All notifications marked as read' });
  };

  // View profile helper
  const viewStudentProfile = (student) => {
    setTargetProfileUser(student);
    setActiveTab('profile');
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        targetProfileUser,
        setTargetProfileUser,
        viewStudentProfile,
        theme,
        toggleTheme,
        toasts,
        addToast,
        removeToast,
        // Posts
        posts,
        createPost,
        toggleLikePost,
        addCommentToPost,
        toggleBookmarkPost,
        deletePost,
        // Messaging
        conversations,
        activeConvId,
        setActiveConvId,
        sendMessage,
        startDirectMessage,
        // Marketplace
        products,
        addProduct,
        savedProductIds,
        toggleSaveProduct,
        // Leaderboard & Games
        leaderboard,
        awardGameScore,
        // Following
        followingIds,
        toggleFollowUser,
        // Notifications
        notifications,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
