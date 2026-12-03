import { TranslationDict } from '../data/i18n';
import { TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  t: TranslationDict;
}

export function BottomNav({ activeTab, onSelectTab, t }: BottomNavProps) {
  const navItems: { id: TabId; icon: string; label: string }[] = [
    { id: 'summary', icon: 'bar_chart', label: t.navSummary },
    { id: 'record', icon: 'shopping_bag', label: t.navRecord },
    { id: 'quotation', icon: 'description', label: t.navQuote },
    { id: 'account', icon: 'account_circle', label: t.navAuth },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 inset-x-0 z-30 bg-surface-container-lowest border-t border-outline-variant"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-4 gap-gutter-xs px-gutter-sm py-gutter-xs">
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-md font-label text-label-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                active
                  ? 'bg-surface-variant text-primary'
                  : 'text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[22px]"
                style={
                  active
                    ? { fontVariationSettings: "'FILL' 1" }
                    : undefined
                }
              >
                {item.icon}
              </span>
              <span className="truncate max-w-full whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
