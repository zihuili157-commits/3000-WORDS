'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';

// 预设头像列表（emoji 风格）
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
];

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('sakura');
  const { signIn, signUp, loading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('handleSubmit called', { isLogin, email, password: password ? '***' : '(empty)', username });

    if (!email || !password) {
      console.log('Email or password is empty');
      return;
    }

    try {
      if (isLogin) {
        console.log('Calling signIn...');
        await signIn(email, password);
        console.log('signIn completed');
      } else {
        if (!username.trim()) {
          console.log('Username is empty');
          return;
        }
        console.log('Calling signUp...');
        const avatar = AVATAR_OPTIONS.find(a => a.id === selectedAvatar)?.emoji || '🌸';
        await signUp(email, password, username.trim(), avatar);
        console.log('signUp completed');
      }
    } catch (err: any) {
      console.error('handleSubmit error:', err);
    }
  };

  const switchMode = (toLogin: boolean) => {
    setIsLogin(toLogin);
    // 切换模式时清除错误
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">日语3000词</h1>
          <p className="text-white/80">游戏化日语学习</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Tab Switch */}
          <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-xl">
            <button
              type="button"
              onClick={() => switchMode(true)}
              className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                isLogin
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              登录
            </button>
            <button
              type="button"
              onClick={() => switchMode(false)}
              className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                !isLogin
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              注册
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 注册时显示用户名和头像选择 */}
            {!isLogin && (
              <>
                {/* 头像选择 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    选择头像
                  </label>
                  <div className="grid grid-cols-8 gap-2">
                    {AVATAR_OPTIONS.map((avatar) => (
                      <button
                        key={avatar.id}
                        type="button"
                        onClick={() => setSelectedAvatar(avatar.id)}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${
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

                {/* 用户名 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    用户名
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="你的昵称"
                    required
                    maxLength={20}
                    disabled={loading}
                  />
                </div>
              </>
            )}

            {/* 邮箱 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                邮箱
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="your@email.com"
                required
                disabled={loading}
              />
            </div>

            {/* 密码 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                密码
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="至少6位密码"
                required
                minLength={6}
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !email || !password || (!isLogin && !username.trim())}
              className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  处理中...
                </span>
              ) : (
                isLogin ? '登录' : '注册'
              )}
            </button>
          </form>

          {/* Switch Mode */}
          <p className="text-center text-sm text-gray-600 mt-6">
            {isLogin ? '还没有账号？' : '已有账号？'}
            <button
              type="button"
              onClick={() => switchMode(!isLogin)}
              className="text-indigo-600 font-medium hover:text-indigo-700 ml-1"
            >
              {isLogin ? '立即注册' : '去登录'}
            </button>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-white/60 text-sm mt-6">
          登录即表示同意服务条款和隐私政策
        </p>
      </div>
    </div>
  );
}
