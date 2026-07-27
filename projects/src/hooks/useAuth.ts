'use client';

import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';

export interface UserProfile {
  id: string;
  email: string;
  username: string | null;
  avatar_url: string | null;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 加载用户资料（从 user_metadata）
  const loadProfile = useCallback(async (userId: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      return {
        id: user.id,
        email: user.email || '',
        username: user.user_metadata?.username || null,
        avatar_url: user.user_metadata?.avatar_url || null,
      } as UserProfile;
    } catch (err) {
      console.error('Failed to load profile:', err);
      return null;
    }
  }, []);

  useEffect(() => {
    const initAuth = async () => {
      console.log('initAuth start');
      try {
        console.log('initAuth calling getSession...');
        const { data: { session } } = await supabase.auth.getSession();
        
        console.log('initAuth getSession result:', session?.user?.email);
        const currentUser = session?.user ?? null;
        setUser(currentUser);

        if (currentUser) {
          const profileData = await loadProfile(currentUser.id);
          setProfile(profileData);
          console.log('initAuth profile loaded:', profileData?.username);
        }
      } catch (err) {
        console.error('Failed to init auth:', err);
      } finally {
        setLoading(false);
        console.log('initAuth complete, loading=false');
      }
    };

    initAuth();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('onAuthStateChange:', event, session?.user?.email);
      const currentUser = session?.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        const profileData = await loadProfile(currentUser.id);
        setProfile(profileData);
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [loadProfile]);

  const signIn = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    console.log('signIn start', { email });

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      console.log('signIn response', { data, error });

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          throw new Error('邮箱或密码错误');
        }
        if (error.message.includes('Email not confirmed')) {
          throw new Error('请先确认邮箱');
        }
        throw error;
      }

      if (data.user) {
        setUser(data.user);
        const profileData = await loadProfile(data.user.id);
        setProfile(profileData);
        console.log('signIn success', data.user.email);
      }
    } catch (err: any) {
      console.error('signIn error', err);
      setError(err.message || '登录失败');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadProfile]);

  const signUp = useCallback(async (email: string, password: string, username?: string, avatarUrl?: string) => {
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
          data: {
            username: username || email.split('@')[0],
            avatar_url: avatarUrl || '',
          },
        },
      });

      if (error) {
        if (error.message.includes('already registered') || error.message.includes('already been registered')) {
          throw new Error('该邮箱已注册，请直接登录');
        }
        if (error.message.includes('password')) {
          throw new Error('密码长度至少6位');
        }
        throw error;
      }

      if (data.user) {
        if (data.user.identities && data.user.identities.length === 0) {
          throw new Error('该邮箱已注册，请直接登录');
        }

        if (data.session) {
          setUser(data.user);
        } else {
          setError('注册成功！请检查邮箱确认链接（垃圾邮件箱也可能有）');
          return;
        }

        // 创建用户记录（包含用户名和头像）
        const { error: dbError } = await supabase
          .from('app_users')
          .upsert({
            id: data.user.id,
            email: data.user.email!,
            username: username || email.split('@')[0],
            avatar_url: avatarUrl || null,
          });

        if (dbError) {
          console.error('Failed to create user record:', dbError);
        } else {
          // 加载刚创建的 profile
          const profileData = await loadProfile(data.user.id);
          setProfile(profileData);
        }
      }
    } catch (err: any) {
      setError(err.message || '注册失败');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadProfile]);

  const updateProfile = useCallback(async (updates: { username?: string; avatar_url?: string }) => {
    if (!user) return;

    try {
      // 使用 auth.updateUser 更新 user_metadata
      const { data, error } = await supabase.auth.updateUser({
        data: {
          ...updates,
        },
      });

      if (error) {
        console.error('Failed to update profile:', error);
        throw error;
      }

      const newProfile: UserProfile = {
        id: data.user.id,
        email: data.user.email || '',
        username: data.user.user_metadata?.username || null,
        avatar_url: data.user.user_metadata?.avatar_url || null,
      };

      setProfile(newProfile);
      return newProfile;
    } catch (err: any) {
      console.error('Failed to update profile:', err);
      throw err;
    }
  }, [user]);

  const signOut = useCallback(async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
      setProfile(null);
    } catch (err: any) {
      setError(err.message || '退出失败');
    }
  }, []);

  return { user, profile, loading, error, signIn, signUp, signOut, updateProfile };
}
