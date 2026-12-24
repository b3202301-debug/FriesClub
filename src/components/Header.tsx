import { IMAGES } from '../data/seed';
import type { TabId } from '../types';
import { FriesImage } from './FriesImage';
import { Icon } from './Icon';

interface HeaderProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
}

const DESKTOP_NAV: { id: TabId; label: string }[] = [
  { id: 'home', label: '首頁' },
  { id: 'explore', label: '探索' },
  { id: 'community', label: '交流' },
  { id: 'profile', label: '我的' },
];

export function Header({ activeTab, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand lockup matching Stitch mobile header */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-full pr-1"
        >
          <span className="w-9 h-9 rounded-full bg-light-secondary-container border border-light-outline-variant overflow-hidden flex items-center justify-center shrink-0">
            <FriesImage
              src={IMAGES.mascot}
              alt="FriesClub 吉祥物"
              className="w-full h-full object-cover"
            />
          </span>
          <span className="font-headline text-headline-md text-light-primary tracking-wide whitespace-nowrap shrink-0">
            FriesClub
          </span>
        </button>

        {/* Zone 2: Desktop single-line nav links */}
        <nav
          aria-label="桌面導覽"
          className="hidden lg:flex items-center gap-8 text-label-lg"
        >
          {DESKTOP_NAV.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
                  isActive
                    ? 'text-light-primary font-semibold'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-light-primary transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <button
          type="button"
          onClick={() => onNavigate('upload')}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container active:scale-95 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <Icon name="add_a_photo" className="text-[18px]" />
          <span className="text-label-md whitespace-nowrap">上傳薯條</span>
        </button>
      </div>
    </header>
  );
}
