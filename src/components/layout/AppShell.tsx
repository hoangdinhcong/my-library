import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { MobileHeader } from './MobileHeader';
import { BottomNav } from './BottomNav';

interface AppShellProps {
  currentPath: string;
  children: ReactNode;
  sidebar?: ReactNode;
  toc?: ReactNode;
}

export function AppShell({ currentPath, children, sidebar, toc }: AppShellProps) {
  return (
    <div
      className="flex min-h-screen"
      style={{ position: 'relative', zIndex: 1 }}
    >
      <Sidebar currentPath={currentPath} />
      <div className="flex min-w-0 flex-1 flex-col" style={{ paddingLeft: '0' }}>
        {/* Mobile header — visible only on mobile */}
        <MobileHeader />
        <div className="flex flex-1 lg:pl-[260px]">
          {sidebar}
          <main
            className="flex-1 pb-16 lg:pb-0"
            style={{ minWidth: 0 }}
          >
            <div className="flex">
              <div className="flex-1 min-w-0">{children}</div>
              {toc}
            </div>
          </main>
        </div>
      </div>
      <BottomNav currentPath={currentPath} />
    </div>
  );
}
