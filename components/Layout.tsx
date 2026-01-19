
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, showNav = true }) => {
  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative bg-background-light dark:bg-background-dark">
      <main className={`flex-1 ${showNav ? 'pb-32' : ''}`}>
        {children}
      </main>
    </div>
  );
};

export default Layout;
