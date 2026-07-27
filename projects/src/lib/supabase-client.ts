// Supabase 客户端配置
// 用户需要在 Supabase Dashboard 中执行 SQL 创建表

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://tgwfdmbgppimogqortlc.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRnd2ZkbWJncHBpbW9ncW9ydGxjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUwNDAyMjcsImV4cCI6MjEwMDYxNjIyN30.nxVpxk1DMhiZgYDQSiK6ROX2ZGPc4xhh1BXQM5u8uIc';

// 创建 Supabase 客户端（前端使用）
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});

// SQL 建表语句（需要在 Supabase SQL Editor 中执行）
export const SUPABASE_SQL = `
-- 用户学习进度表
CREATE TABLE IF NOT EXISTS user_progress (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) UNIQUE,
  learned_words jsonb DEFAULT '[]',
  review_schedule jsonb DEFAULT '{}',
  coins integer DEFAULT 0,
  experience integer DEFAULT 0,
  current_level integer DEFAULT 1,
  next_learn_index integer DEFAULT 0,
  daily_streak integer DEFAULT 0,
  last_login_date date,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

-- 城市探索进度表
CREATE TABLE IF NOT EXISTS city_progress (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id),
  city_name text,
  visited_spots jsonb DEFAULT '[]',
  completed_dialogues jsonb DEFAULT '[]',
  created_at timestamp DEFAULT now()
);

-- 每日学习历史
CREATE TABLE IF NOT EXISTS learning_history (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id),
  date date,
  words_learned integer DEFAULT 0,
  words_reviewed integer DEFAULT 0,
  coins_earned integer DEFAULT 0,
  created_at timestamp DEFAULT now()
);

-- RLS策略
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE city_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "用户可以读写自己的进度" ON user_progress;
CREATE POLICY "用户可以读写自己的进度" ON user_progress FOR ALL USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "用户可以读写自己的城市进度" ON city_progress;
CREATE POLICY "用户可以读写自己的城市进度" ON city_progress FOR ALL USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "用户可以读写自己的学习历史" ON learning_history;
CREATE POLICY "用户可以读写自己的学习历史" ON learning_history FOR ALL USING (auth.uid() = user_id);
`;
