import { contentEs } from '@/config/content/es';

export type TabId = 'paddock' | 'track' | 'world' | 'lab' | 'share';

export interface BottomNavigationProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

interface NavItem {
  id: TabId;
  label: string;
  icon: string;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const items: NavItem[] = [
    { id: 'paddock', label: contentEs.app.nav.paddock, icon: '🐓' },
    { id: 'track', label: contentEs.app.nav.track, icon: '🏁' },
    { id: 'world', label: contentEs.app.nav.world, icon: '🌍' },
    { id: 'lab', label: contentEs.app.nav.lab, icon: '🔬' },
    { id: 'share', label: contentEs.app.nav.share, icon: '🏆' },
  ];

  return (
    <nav className="sticky bottom-0 z-30 w-full border-t border-border/80 bg-surface/95 px-2 py-1.5 backdrop-blur-md pb-safe">
      <div className="mx-auto flex max-w-lg items-center justify-around">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-theme px-3 py-1.5 text-[11px] font-bold transition-all cursor-pointer active:scale-95 ${
                isActive ? 'text-primary scale-105' : 'text-text-muted hover:text-text-main'
              }`}
            >
              <span className="text-lg leading-none">{item.icon}</span>
              <span className="tracking-wide">{item.label}</span>
              {isActive && <span className="h-1 w-3 rounded-full bg-primary" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
