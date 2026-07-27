'use client';

import { usePathname } from 'next/navigation';
import { AuthGuard } from '@/components/AuthGuard';
import { Navigation } from '@/components/layout/Navigation';

export function AppWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <AuthGuard>
      {children}
      <Navigation />
    </AuthGuard>
  );
}
