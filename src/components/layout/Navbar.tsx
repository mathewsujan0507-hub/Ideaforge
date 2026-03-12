'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, BookMarked, BarChart3 } from 'lucide-react';
import { cn } from '@/utils';
import { useSavedStore } from '@/lib/store';

const NAV_LINKS = [
  { href: '/', label: 'Home', icon: Sparkles },
  { href: '/results', label: 'Results', icon: BarChart3 },
  { href: '/saved', label: 'Saved', icon: BookMarked },
];

export function Navbar() {
  const pathname = usePathname();
  const savedCount = useSavedStore((s) => s.savedIdeas.length);

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border/30 bg-surface/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent flex items-center justify-center shadow-glow group-hover:shadow-glow-accent transition-all duration-300">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-display font-bold text-lg text-white tracking-tight">
            IdeaForge
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          {NAV_LINKS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-brand-500/20 text-brand-400'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-surface-card'
                )}
              >
                <Icon size={15} />
                <span className="hidden sm:inline">{label}</span>
                {label === 'Saved' && savedCount > 0 && (
                  <span className="ml-0.5 min-w-[18px] h-[18px] rounded-full bg-accent text-white text-xs flex items-center justify-center leading-none px-1">
                    {savedCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
