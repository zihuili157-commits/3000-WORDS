-- 日语3000词 Supabase 数据库 Schema
-- 在 Supabase SQL Editor 中执行以下 SQL

-- 启用 UUID 扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 用户资料表（避免与 auth.users 冲突）
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(50),
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 如果表已存在，添加新列
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS username VARCHAR(50);
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS avatar_url TEXT;

-- 用户进度表
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE UNIQUE,
  next_learn_index INTEGER DEFAULT 0,
  learned_words JSONB DEFAULT '[]'::jsonb,
  review_words JSONB DEFAULT '[]'::jsonb,
  coins INTEGER DEFAULT 0,
  streak_days INTEGER DEFAULT 0,
  last_study_date DATE,
  study_history JSONB DEFAULT '[]'::jsonb,
  shop_items JSONB DEFAULT '[]'::jsonb,
  daily_tasks JSONB DEFAULT '[]'::jsonb,
  daily_tasks_date DATE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_user_profiles_email ON user_profiles(email);
CREATE INDEX IF NOT EXISTS idx_user_progress_user_id ON user_progress(user_id);

-- 启用行级安全策略 (RLS)
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- 用户资料表 RLS 策略：用户只能查看自己的数据
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT
  USING (auth.uid()::text = id::text);

-- 用户进度表 RLS 策略：用户只能查看和修改自己的进度
CREATE POLICY "Users can view own progress" ON user_progress
  FOR SELECT
  USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can insert own progress" ON user_progress
  FOR INSERT
  WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update own progress" ON user_progress
  FOR UPDATE
  USING (auth.uid()::text = user_id::text);

-- 自动更新 updated_at 的触发器
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_user_progress_updated_at
  BEFORE UPDATE ON user_progress
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
