import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { SEED_STUDENTS } from '../data/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login'); // 'login' | 'register' | 'forgot' | 'onboarding'
  const [allStudents, setAllStudents] = useState([]);

  // Initialize Auth state from LocalStorage or Supabase
  useEffect(() => {
    const initAuth = async () => {
      try {
        // Initialize students pool
        const storedStudents = localStorage.getItem('campusunify_students_pool');
        const initialStudents = storedStudents ? JSON.parse(storedStudents) : SEED_STUDENTS;
        setAllStudents(initialStudents);

        if (isSupabaseConfigured && supabase) {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            // Fetch profile
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single();

            if (profile) {
              setUser(profile);
            }
          }
        } else {
          // Local persistence fallback: only restore if user explicitly logged in
          const savedUser = localStorage.getItem('campusunify_current_user');
          if (savedUser) {
            setUser(JSON.parse(savedUser));
          } else {
            // No user logged in yet. Require user to log in or create an account!
            setUser(null);
          }
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  // Sync current user to local storage
  const persistUser = (newUser) => {
    setUser(newUser);
    if (newUser) {
      localStorage.setItem('campusunify_current_user', JSON.stringify(newUser));
      // update in student pool as well
      setAllStudents((prev) => {
        const index = prev.findIndex((s) => s.id === newUser.id);
        const updated = index >= 0
          ? prev.map((s) => (s.id === newUser.id ? { ...s, ...newUser } : s))
          : [newUser, ...prev];
        localStorage.setItem('campusunify_students_pool', JSON.stringify(updated));
        return updated;
      });
    } else {
      localStorage.removeItem('campusunify_current_user');
    }
  };

  const [adminPassword, setAdminPasswordState] = useState(() => {
    // Initialize admin password to the master account password if not set
    return localStorage.getItem('campusunify_admin_password') || 'Bigi001';
  });

  const changeAdminPassword = (newPassword) => {
    if (!newPassword || newPassword.trim().length < 4) {
      return { success: false, error: 'Password must be at least 4 characters long' };
    }
    const clean = newPassword.trim();
    localStorage.setItem('campusunify_admin_password', clean);
    setAdminPasswordState(clean);
    return { success: true };
  };

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      // 1. Admin Login Check
      const isAdminAttempt = email.toLowerCase() === 'admin@campusunify.ng' || email.toLowerCase() === 'admin' || email === 'IBGOO1';
      if (isAdminAttempt) {
        const storedAdminPassword = localStorage.getItem('campusunify_admin_password') || 'Bigi001';
        if (password !== storedAdminPassword) {
          return {
            success: false,
            error: 'Incorrect administrator password. If you forgot or want to reset it, use the "Create / Change Admin Password" option below.',
          };
        }

        const adminUser = allStudents.find((s) => s.role === 'Super Admin' || s.email === 'admin@campusunify.ng') || {
          id: 'usr-admin-master',
          fullName: 'Dr. Tariowei Briggs',
          username: 'admin_tari',
          email: 'admin@campusunify.ng',
          phone: '+234 803 000 9988',
          state: 'Delta State',
          institutionName: 'Delta State University, Abraka',
          institutionAbbr: 'DELSU',
          faculty: 'Faculty of Science',
          department: 'Computer Science',
          academicLevel: 'Postgraduate',
          admissionStatus: 'Graduate',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
          bio: 'CampusUnify Platform Administrator & Chief Moderator.',
          interests: ['Technology', 'Education', 'Student Politics & SUG'],
          role: 'Super Admin',
          isVerified: true,
          points: 5400,
          followersCount: 3400,
          followingCount: 150,
          badges: ['Super Admin', 'Platform Founder', 'Verified Dean'],
        };
        persistUser(adminUser);
        return { success: true, user: adminUser, isAdmin: true };
      }

      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();
        persistUser(profile);
        return { success: true, user: profile };
      } else {
        // Find in local pool
        const found = allStudents.find(
          (s) => s.email.toLowerCase() === email.toLowerCase() || s.username.toLowerCase() === email.toLowerCase()
        );
        if (found) {
          persistUser(found);
          return { success: true, user: found };
        } else {
          // If student not found in pool, prompt to register or create initial session if desired
          // But as requested: "new users to create acount befor accesing the site"
          return {
            success: false,
            error: 'No student account found with this email. Please click "Create Account" below to join!',
          };
        }
      }
    } catch (err) {
      return { success: false, error: err.message || 'Login failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (formData) => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              full_name: formData.fullName,
              username: formData.username,
            },
          },
        });
        if (error) throw error;

        // Upsert profile in Supabase
        const newProfile = {
          id: data.user.id,
          full_name: formData.fullName,
          username: formData.username,
          email: formData.email,
          phone: formData.phone || '',
          state: formData.state || 'Delta State',
          institution_id: formData.institutionId,
          faculty: formData.faculty,
          department_id: formData.departmentId,
          academic_level: formData.academicLevel,
          admission_status: formData.admissionStatus,
          avatar_url: formData.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
          bio: formData.bio || 'Proud student in Delta State.',
          points: 100,
        };

        await supabase.from('profiles').upsert(newProfile);
        persistUser(newProfile);
        return { success: true, user: newProfile };
      } else {
        // Local state registration
        const newStudent = {
          id: `usr-${Date.now()}`,
          fullName: formData.fullName,
          username: formData.username,
          email: formData.email,
          phone: formData.phone || '',
          state: formData.state || 'Delta State',
          institutionId: formData.institutionId || 'inst-1',
          institutionName: formData.institutionName || 'Delta State University, Abraka',
          institutionAbbr: formData.institutionAbbr || 'DELSU',
          faculty: formData.faculty || 'Faculty of Science',
          department: formData.department || 'Computer Science',
          academicLevel: formData.academicLevel || '100L',
          admissionStatus: formData.admissionStatus || 'Newly Admitted',
          avatar: formData.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
          cover: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&auto=format&fit=crop&q=80',
          bio: formData.bio || 'Student on CampusUnify.',
          interests: formData.interests || ['Technology', 'Education & Study'],
          role: 'Student',
          isVerified: false,
          points: 100,
          followersCount: 0,
          followingCount: 0,
          badges: ['New Pioneer'],
        };

        persistUser(newStudent);
        return { success: true, user: newStudent };
      }
    } catch (err) {
      return { success: false, error: err.message || 'Registration failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    persistUser(null);
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    persistUser(updated);
  };

  const updateInterests = (interests) => {
    if (!user) return;
    const updated = { ...user, interests };
    persistUser(updated);
  };

  // Quick switch between personas (DELSU, FUPRE, DOU, Aspirant, Admin)
  const quickSwitchPersona = (userId) => {
    const target = allStudents.find((s) => s.id === userId);
    if (target) {
      persistUser(target);
    }
  };

  const openAuth = (mode = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuth = () => {
    setAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: Boolean(user),
        allStudents,
        authModalOpen,
        authModalMode,
        openAuth,
        closeAuth,
        login,
        register,
        logout,
        updateProfile,
        updateInterests,
        quickSwitchPersona,
        adminPassword,
        changeAdminPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
