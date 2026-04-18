import { BookOpen, LayoutDashboard, Settings, GraduationCap } from 'lucide-react';

interface SideBarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { id: 'practice', label: 'Practice', icon: LayoutDashboard },
  { id: 'bank', label: 'Question Bank', icon: BookOpen },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const SideBar = ({ activePage, onNavigate }: SideBarProps) => {
  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-sidebar border-r border-sidebar-border">
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-sidebar-border">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/20">
          <GraduationCap className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="text-base font-bold text-foreground tracking-tight">Snow PastQ ❄️</h1>
          <p className="text-xs text-muted-foreground">Practice Engine</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => {
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium
                transition-all duration-200 ease-out
                focus:outline-none focus:ring-2 focus:ring-primary/30
                ${active
                  ? 'bg-primary/15 text-primary glow-blue-sm'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }
              `}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-sidebar-border">
        <p className="text-xs text-muted-foreground">100% Offline · v1.0</p>
      </div>
    </aside>
  );
};

export default SideBar;
