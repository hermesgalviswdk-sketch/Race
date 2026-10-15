import { contentEs } from '@/config/content/es';

export type TabId = 'paddock' | 'track' | 'world' | 'lab' | 'share';

export interface BottomNavigationProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

interface NavItem {
  id: TabId;
  label: string;
  iconName: string;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const items: NavItem[] = [
    { id: 'paddock', label: contentEs.app.nav.paddock, iconName: 'cruelty_free' },
    { id: 'track', label: contentEs.app.nav.track, iconName: 'sports_score' },
    { id: 'world', label: contentEs.app.nav.world, iconName: 'public' },
    { id: 'lab', label: contentEs.app.nav.lab, iconName: 'biotech' },
    { id: 'share', label: contentEs.app.nav.share, iconName: 'emoji_events' },
  ];

  return (
    <nav className="fixed bottom-0 z-50 w-full border-t border-border/60 bg-surface/90 backdrop-blur-xl px-2 py-1.5 pb-safe shadow-[0_-4px_16px_rgba(0,0,0,0.3)]">
      <div className="mx-auto flex max-w-lg items-center justify-around">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl px-3 py-1 transition-all cursor-pointer active:scale-95 ${
                isActive
                  ? 'text-primary'
                  : 'text-text-muted hover:text-white'
              }`}
            >
              <span className={`material-symbols-outlined text-[22px] transition-transform ${isActive ? 'scale-110 font-bold' : ''}`}>
                {item.iconName}
              </span>
              <span className={`text-[10px] font-bold tracking-tight ${isActive ? 'text-primary' : 'text-text-muted'}`}>
                {item.label}
              </span>
              {isActive ? (
                <span className="h-1 w-3 rounded-full bg-primary mt-0.5 shadow-sm shadow-primary/50" />
              ) : (
                <span className="h-1 w-3 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
