import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { SEED_STUDENTS, DELTA_INSTITUTIONS } from '../data/mockData';

const AuthContext = createContext(null);

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const isUuid = (val) => typeof val === 'string' && UUID_REGEX.test(val);

const DEFAULT_AVATAR =
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80';
const DEFAULT_COVER =
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&auto=format&fit=crop&q=80';

const mapSupabaseProfileToUser = (profile, fallback = {}) => {
  if (!profile) return null;
  const inst = profile.institutions || {};
  const matchedLocalInst =
    DELTA_INSTITUTIONS.find(
      (i) => i.abbreviation === inst.abbreviation || i.name === inst.name
    ) || null;

  return {
    id: profile.id,
    fullName: profile.full_name || fallback.fullName || profile.username || 'Student',
    username: profile.username || fallback.username || 'student',
    email: profile.email || fallback.email || '',
    phone: profile.phone || fallback.phone || '',
    state: profile.state || fallback.state || 'Delta State',
    institutionId: profile.institution_id || fallback.institutionId || matchedLocalInst?.id || null,
    institutionName:
      inst.name || fallback.institutionName || matchedLocalInst?.name || 'Delta State University, Abraka',
    institutionAbbr:
      inst.abbreviation || fallback.institutionAbbr || matchedLocalInst?.abbreviation || 'DELSU',
    faculty: profile.faculty || fallback.faculty || 'Faculty of Science',
    department: fallback.department || 'Computer Science',
    departmentId: profile.department_id || null,
    academicLevel: profile.academic_level || fallback.academicLevel || '100L',
    admissionStatus: profile.admission_status || fallback.admissionStatus || 'Newly Admitted',
    avatar: profile.avatar_url || fallback.avatar || DEFAULT_AVATAR,
    cover: profile.cover_url || fallback.cover || DEFAULT_COVER,
    bio: profile.bio || fallback.bio || 'Student on CampusUnify.',
    interests: fallback.interests || ['Technology', 'Education & Study'],
    role: profile.role || 'Student',
    isVerified: Boolean(profile.is_verified),
    points: typeof profile.points === 'number' ? profile.points : 100,
    followersCount: fallback.followersCount ?? 0,
    followingCount: fallback.followingCount ?? 0,
    badges: fallback.badges || ['New Pioneer'],
    privacySettings: profile.privacy_settings,
  };
};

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
        // Initialize students pool safely
        let initialStudents = SEED_STUDENTS;
        try {
          const storedStudents = localStorage.getItem('campusunify_students_pool');
          if (storedStudents) {
            const parsed = JSON.parse(storedStudents);
            if (Array.isArray(parsed) && parsed.length > 0) {
              initialStudents = parsed;
            }
          }
        } catch {
          initialStudents = SEED_STUDENTS;
        }
        setAllStudents(initialStudents);

        if (isSupabaseConfigured && supabase) {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            // Fetch profile with institution details
            const { data: profile } = await supabase
              .from('profiles')
              .select('*, institutions(id, name, abbreviation)')
              .eq('id', session.user.id)
              .single();

            if (profile) {
              setUser(mapSupabaseProfileToUser(profile));
            }
          }
        } else {
          // Local persistence fallback: only restore if user explicitly logged in
          const savedUser = localStorage.getItem('campusunify_current_user');
          if (savedUser) {
            try {
              const parsedUser = JSON.parse(savedUser);
              setUser(parsedUser && typeof parsedUser === 'object' ? parsedUser : null);
            } catch {
              localStorage.removeItem('campusunify_current_user');
              setUser(null);
            }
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
        let loginEmail = email;
        if (!email.includes('@')) {
          const { data: byUsername } = await supabase
            .from('profiles')
            .select('email')
            .eq('username', email)
            .maybeSingle();
          if (byUsername?.email) {
            loginEmail = byUsername.email;
          }
        }

        const { data, error } = await supabase.auth.signInWithPassword({ email: loginEmail, password });
        if (error) throw error;
        const { data: profile } = await supabase
          .from('profiles')
          .select('*, institutions(id, name, abbreviation)')
          .eq('id', data.user.id)
          .single();
        const mappedUser = mapSupabaseProfileToUser(profile, { email: data.user.email });
        persistUser(mappedUser);
        return { success: true, user: mappedUser };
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

        // Resolve a valid institution UUID if one is seeded in Supabase
        let resolvedInstitutionId = isUuid(formData.institutionId) ? formData.institutionId : null;
        if (!resolvedInstitutionId && formData.institutionAbbr) {
          const { data: instRow } = await supabase
            .from('institutions')
            .select('id')
            .eq('abbreviation', formData.institutionAbbr)
            .maybeSingle();
          resolvedInstitutionId = instRow?.id || null;
        }

        const newProfile = {
          id: data.user.id,
          full_name: formData.fullName,
          username: formData.username,
          email: formData.email,
          phone: formData.phone || '',
          state: formData.state || 'Delta State',
          institution_id: resolvedInstitutionId,
          faculty: formData.faculty || 'Faculty of Science',
          department_id: isUuid(formData.departmentId) ? formData.departmentId : null,
          academic_level: formData.academicLevel || '100L',
          admission_status: formData.admissionStatus || 'Newly Admitted',
          avatar_url: formData.avatar || DEFAULT_AVATAR,
          bio: formData.bio || 'Proud student in Delta State.',
          points: 100,
        };

        if (data.session) {
          const { error: upsertError } = await supabase.from('profiles').upsert(newProfile);
          if (upsertError) throw upsertError;
          const mappedUser = mapSupabaseProfileToUser(newProfile, formData);
          persistUser(mappedUser);
          return { success: true, user: mappedUser };
        }

        return {
          success: false,
          error: 'Account created! Please check your email to confirm your address before signing in.',
        };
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

    if (isSupabaseConfigured && supabase && isUuid(user.id)) {
      const dbUpdates = {};
      if (updates.fullName !== undefined) dbUpdates.full_name = updates.fullName;
      if (updates.bio !== undefined) dbUpdates.bio = updates.bio;
      if (updates.avatar !== undefined) dbUpdates.avatar_url = updates.avatar;
      if (updates.cover !== undefined) dbUpdates.cover_url = updates.cover;
      if (updates.faculty !== undefined) dbUpdates.faculty = updates.faculty;
      if (updates.academicLevel !== undefined) dbUpdates.academic_level = updates.academicLevel;
      if (updates.admissionStatus !== undefined) dbUpdates.admission_status = updates.admissionStatus;
      if (updates.points !== undefined) dbUpdates.points = updates.points;
      if (Object.keys(dbUpdates).length > 0) {
        supabase.from('profiles').update(dbUpdates).eq('id', user.id).then(({ error }) => {
          if (error) console.error('Profile sync error:', error);
        });
      }
    }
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
