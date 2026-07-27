'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { ArrowLeft, Camera, Save, Check } from 'lucide-react';
import Link from 'next/link';

// 预设头像列表
const AVATAR_OPTIONS = [
  { id: 'cat', emoji: '🐱', label: '小猫' },
  { id: 'dog', emoji: '🐶', label: '小狗' },
  { id: 'rabbit', emoji: '🐰', label: '兔子' },
  { id: 'bear', emoji: '🐻', label: '小熊' },
  { id: 'panda', emoji: '🐼', label: '熊猫' },
  { id: 'fox', emoji: '🦊', label: '狐狸' },
  { id: 'lion', emoji: '🦁', label: '狮子' },
  { id: 'tiger', emoji: '🐯', label: '老虎' },
  { id: 'koala', emoji: '🐨', label: '考拉' },
  { id: 'frog', emoji: '🐸', label: '青蛙' },
  { id: 'penguin', emoji: '🐧', label: '企鹅' },
  { id: 'owl', emoji: '🦉', label: '猫头鹰' },
  { id: 'sakura', emoji: '🌸', label: '樱花' },
  { id: 'star', emoji: '⭐', label: '星星' },
  { id: 'moon', emoji: '🌙', label: '月亮' },
  { id: 'sun', emoji: '☀️', label: '太阳' },
  { id: 'rainbow', emoji: '🌈', label: '彩虹' },
  { id: 'flower', emoji: '🌺', label: '花朵' },
  { id: 'leaf', emoji: '🍀', label: '四叶草' },
  { id: 'butterfly', emoji: '🦋', label: '蝴蝶' },
  { id: 'dolphin', emoji: '🐬', label: '海豚' },
  { id: 'unicorn', emoji: '🦄', label: '独角兽' },
  { id: 'dragon', emoji: '🐲', label: '龙' },
  { id: 'phoenix', emoji: '🔥', label: '火焰' },
];

export default function ProfilePage() {
  const { profile, updateProfile } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState(profile?.username || '');
  const [selectedAvatar, setSelectedAvatar] = useState(
    AVATAR_OPTIONS.find(a => a.emoji === profile?.avatar_url)?.id || 'sakura'
  );
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!username.trim()) return;

    setSaving(true);
    try {
      const avatar = AVATAR_OPTIONS.find(a => a.id === selectedAvatar)?.emoji || '🌸';
      await updateProfile({
        username: username.trim(),
        avatar_url: avatar,
      });
      // 保存成功后跳转首页
      router.push('/');
    } catch (err) {
      console.error('Failed to save profile:', err);
      setSaving(false);
    }
  };

  const currentAvatar = AVATAR_OPTIONS.find(a => a.id === selectedAvatar)?.emoji || '🌸';
  const displayName = profile?.username || profile?.email?.split('@')[0] || '同学';

  return (
    <div className="min-h-screen bg-game-warm pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-6">
        <div className="flex items-center gap-3 max-w-2xl mx-auto">
          <Link href="/" className="text-white/80 hover:text-white transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-xl font-bold text-white">个人资料</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        {/* 当前头像展示 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4 text-center">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-5xl shadow-sm">
            {currentAvatar}
          </div>
          <h2 className="text-xl font-bold text-gray-900">{displayName}</h2>
          <p className="text-sm text-gray-500 mt-1">{profile?.email}</p>
        </div>

        {/* 修改用户名 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
          <h3 className="text-lg font-bold text-gray-900 mb-4">修改昵称</h3>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            placeholder="输入新昵称"
            maxLength={20}
          />
          <p className="text-xs text-gray-400 mt-2">最多 20 个字符</p>
        </div>

        {/* 选择头像 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
          <h3 className="text-lg font-bold text-gray-900 mb-4">选择头像</h3>
          <div className="grid grid-cols-8 gap-3">
            {AVATAR_OPTIONS.map((avatar) => (
              <button
                key={avatar.id}
                type="button"
                onClick={() => setSelectedAvatar(avatar.id)}
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all ${
                  selectedAvatar === avatar.id
                    ? 'bg-indigo-100 ring-2 ring-indigo-500 scale-110'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
                title={avatar.label}
              >
                {avatar.emoji}
              </button>
            ))}
          </div>
        </div>

        {/* 保存按钮 */}
        <button
          onClick={handleSave}
          disabled={saving || !username.trim()}
          className="w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all bg-gradient-to-r from-indigo-500 to-purple-600 hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {saving ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              保存中...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Save className="w-5 h-5" />
              保存修改
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
