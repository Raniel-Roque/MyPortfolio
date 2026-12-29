'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { withViewTransition } from '../lib/viewTransition';
import ThemeIcon from './ThemeIcon';

const links = [
  { id: 'projects', href: '/#projects', label: 'Projects' },
  { id: 'experience', href: '/#experience', label: 'Experience' },
  { id: 'skills', href: '/#skills', label: 'Skills' },
  { id: 'contact', href: '/#contact', label: 'Contact' },
];

function toggleTheme() {
  const root = document.documentElement;
  withViewTransition('theme', () => {
    const dark = root.classList.toggle('dark');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  });
}

export default function Navigation() {
  const pathname = usePathname();
  const [section, setSection] = useState<string | null>(null);
  const home = pathname === '/';

  // On the home page the menu follows the part being read.
  useEffect(() => {
    if (!home) return;
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setSection(links.find((link) => visible.has(link.id))?.id ?? null);
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    for (const link of links) {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [home]);

  const current = home ? section : 'projects';

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 glass glass-top">
        <div className="wrap flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="flex min-h-11 items-center gap-2 type-name">
            Raniel Roque
            <span aria-hidden="true" className="h-2.5 w-2.5 bg-crimson" />
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="-mr-[11px] flex h-11 w-11 items-center justify-center rounded-control text-ink transition-colors hover:text-accent"
            aria-label="Switch between light and dark theme"
          >
            <ThemeIcon />
          </button>
        </div>
      </header>
      {/* Bottom of the screen on phones, centered in the header from md up. */}
      <nav
        aria-label="Main"
        className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-2 md:bottom-auto md:top-[1.125rem]"
      >
        <div className="pointer-events-auto flex max-w-full overflow-x-auto rounded-bar p-1 glass glass-menu glass-box [scrollbar-width:none] md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:[backdrop-filter:none]">
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              aria-current={current === link.id ? (home ? 'location' : 'true') : undefined}
              className="menu-link text-[0.9375rem] max-[359px]:px-2 max-[359px]:text-sm sm:text-base"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
