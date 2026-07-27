import type { Metadata } from 'next';
import { AppWrapper } from '@/components/AppWrapper';
import './globals.css';

export const metadata: Metadata = {
  title: '日语3000词 - 游戏化背单词',
  description: '一个游戏化的日语背单词网站，让学习变得有趣',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="bg-game-warm min-h-screen pb-20">
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}
