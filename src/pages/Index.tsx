import { useState } from 'react';
import SideBar from '@/components/menu/SideBar';
import Header from '@/components/menu/Header';
import Practice from '@/components/section/Practice';

const Index = () => {
  const [activePage, setActivePage] = useState('practice');

  return (
    <div className="flex min-h-screen bg-background">
      <SideBar activePage={activePage} onNavigate={setActivePage} />

      <div className="flex-1 flex flex-col min-h-screen">
        <main className="flex-1 overflow-auto">
          {activePage === 'practice' && <Practice />}
          {activePage === 'bank' && (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
              Question Bank — coming soon
            </div>
          )}
          {activePage === 'settings' && (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
              Settings — coming soon
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Index;
