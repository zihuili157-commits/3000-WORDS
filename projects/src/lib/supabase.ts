import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://tgwfdmbgppimogqortlc.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRnd2ZkbWJncHBpbW9ncW9ydGxjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUwNDAyMjcsImV4cCI6MjEwMDYxNjIyN30.nxVpxk1DMhiZgYDQSiK6ROX2ZGPc4xhh1BXQM5u8uIc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  global: {
    headers: {
      'X-Client-Info': 'supabase-js-web',
    },
  },
});

export type Database = {
  public: {
    Tables: {
      app_users: {
        Row: {
          id: string;
          email: string;
          username: string | null;
          avatar_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          username?: string | null;
          avatar_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          username?: string | null;
          avatar_url?: string | null;
          created_at?: string;
        };
      };
      user_progress: {
        Row: {
          user_id: string;
          next_learn_index: number;
          learned_words: number[];
          review_words: number[];
          coins: number;
          streak_days: number;
          last_study_date: string;
          study_history: Record<string, unknown>;
          xp: number;
          level: number;
          hearts: number;
          last_heart_restore: string;
          completed_levels: number[];
          completed_attractions: string[];
          shop_items: Record<string, number>;
          daily_tasks: Record<string, unknown>;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          next_learn_index?: number;
          learned_words?: number[];
          review_words?: number[];
          coins?: number;
          streak_days?: number;
          last_study_date?: string;
          study_history?: Record<string, unknown>;
          xp?: number;
          level?: number;
          hearts?: number;
          last_heart_restore?: string;
          completed_levels?: number[];
          completed_attractions?: string[];
          shop_items?: Record<string, number>;
          daily_tasks?: Record<string, unknown>;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          next_learn_index?: number;
          learned_words?: number[];
          review_words?: number[];
          coins?: number;
          streak_days?: number;
          last_study_date?: string;
          study_history?: Record<string, unknown>;
          xp?: number;
          level?: number;
          hearts?: number;
          last_heart_restore?: string;
          completed_levels?: number[];
          completed_attractions?: string[];
          shop_items?: Record<string, number>;
          daily_tasks?: Record<string, unknown>;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};
