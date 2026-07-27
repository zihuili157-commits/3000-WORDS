'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, Trophy, Map, BarChart3, ShoppingBag, LogOut, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';

export function Navigation() {
  const pathname = usePathname();
  const { signOut, profile } = useAuth();
  const [showProfile, setShowProfile] = useState(false);

  const navItems = [
    { href: '/', label: '首页', icon: Home },
    { href: '/learn', label: '学习', icon: BookOpen },
    { href: '/quiz', label: '闯关', icon: Trophy },
    { href: '/scenes', label: '旅行', icon: Map },
    { href: '/stats', label: '统计', icon: BarChart3 },
    { href: '/shop', label: '商店', icon: ShoppingBag },
  ];

  const handleLogout = () => {
    if (confirm('确定要退出登录吗？')) {
      signOut();
    }
  };

  // 获取用户显示名
  const displayName = profile?.username || profile?.email?.split('@')[0] || '同学';
  // 获取用户头像
  const avatarEmoji = profile?.avatar_url || '🌸';

  return (
    <>
      {/* 用户信息浮层 */}
      {showProfile && (
        <div className="fixed inset-0 z-[60]" onClick={() => setShowProfile(false)}>
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
          <div
            className="absolute bottom-20 left-1/2 -translate-x-1/2 w-80 bg-white rounded-2xl shadow-2xl p-6 animate-in slide-in-from-bottom-4 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 头像和用户名 */}
            <div className="text-center mb-4">
              <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-4xl shadow-sm">
                {avatarEmoji}
              </div>
              <h3 className="text-xl font-bold text-gray-900">{displayName}</h3>
              <p className="text-sm text-gray-500 mt-1">{profile?.email}</p>
            </div>

            {/* 分割线 */}
            <div className="border-t border-gray-100 my-4" />

            {/* 操作按钮 */}
            <div className="space-y-2">
              <Link
                href="/profile"
                onClick={() => setShowProfile(false)}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors text-gray-700"
              >
                <User className="w-5 h-5 text-indigo-500" />
                <span className="font-medium">个人资料</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-red-50 transition-colors text-red-600"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">退出登录</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-lg">
        <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                  isActive ? 'text-indigo-600' : 'text-gray-400 hover:text-indigo-400'
                }`}
              >
                <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'scale-110' : ''} transition-transform`} />
                <span className="text-[10px] font-bold">{item.label}</span>
              </Link>
            );
          })}
          {/* 用户头像按钮 */}
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex flex-col items-center justify-center w-full h-full transition-colors text-gray-400 hover:text-indigo-400"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-sm">
              {avatarEmoji}
            </div>
            <span className="text-[10px] font-bold mt-0.5">我的</span>
          </button>
        </div>
      </nav>
    </>
  );
}
