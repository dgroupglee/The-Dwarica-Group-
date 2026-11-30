import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/useAuth';
import { useCart } from '../context/useCart';
import { Button } from './ui/button';

const navItems = [
  { label: 'Strategies', href: '/#strategies' },
  { label: 'Engine', href: '/#compounding-engine' },
  { label: 'Vision', href: '/#manifesto' },
  { label: 'Capital Desk', href: '/#capital-desk' },
];

export default function Navigation() {
  const { savedItems, user } = useAuth();
  const { items: cartItems, setOpen: setCartOpen } = useCart();
  const authenticated = Boolean(user && !user.is_anonymous);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { setMobileOpen(false); return; }
      if (event.key !== 'Tab') return;
      const menu = document.getElementById('mobile-navigation');
      const focusable = menu ? [...menu.querySelectorAll('a, button')].filter((item) => !item.disabled) : [];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--canvas)]/80 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1420px] items-center justify-between gap-3 px-3 sm:px-4 md:min-h-[82px] md:gap-5 md:px-6">
        <div className="min-w-0 flex-1">
          <Link to="/" className="flex min-w-0 items-center gap-2 text-white no-underline md:gap-3">
            <img src="/dgroup-mark.svg" alt="DGroup" className="h-6 w-6 object-contain drop-shadow-[0_0_20px_rgba(199,212,224,0.28)] md:h-8 md:w-8" />
            <span className="nav-wordmark-full block max-w-[52vw] truncate text-left text-[0.7rem] font-medium uppercase tracking-[0.16em] text-white md:max-w-none md:text-xl md:tracking-[0.18em]">
              The Dwarica Group
            </span>
            <span className="nav-wordmark-mobile hidden text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white">DGROUP</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-6 text-[10px] uppercase tracking-[0.22em] text-white/70 md:flex">
          {navItems.map((item) => (
            <Link key={item.label} to={item.href} className="transition hover:text-[var(--silver)]">
              {item.label}
            </Link>
          ))}
          <Link to="/portal" className="transition hover:text-[var(--silver)]">Private Portal</Link>
          <Link to="/lp-portal" className="transition hover:text-[var(--silver)]">LP Portal</Link>
          {authenticated ? <Link to="/house-view" className="transition hover:text-[var(--silver)]">House View</Link> : null}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <Link to="/market" aria-label="Marketplace" className="inline-flex h-9 items-center border border-[var(--silver)]/50 bg-zinc-950/50 px-2.5 text-[9px] font-medium uppercase tracking-[0.16em] text-white no-underline transition hover:border-[var(--silver)] hover:bg-zinc-900 md:hidden">Market</Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-white/10 text-white transition hover:border-[var(--silver)] hover:text-[var(--silver)] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <motion.path d={mobileOpen ? 'M5 5L19 19' : 'M4 7H20'} animate={{ pathLength: 1 }} />
              <motion.path d={mobileOpen ? 'M19 5L5 19' : 'M4 12H20'} animate={{ pathLength: 1 }} />
              {!mobileOpen ? <motion.path d="M4 17H20" animate={{ pathLength: 1 }} /> : null}
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open allocation cart, ${cartItems.length} selected items`}
            title="Open allocation cart"
            className="private-vault-access relative inline-flex h-10 w-10 items-center justify-center border border-white/10 bg-white/0 text-white transition hover:border-[var(--silver)] hover:text-[var(--silver)] md:h-11 md:w-11"
          >
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M4 8.5h16v11H4zM6.5 8.5V6.8A2.8 2.8 0 0 1 9.3 4h5.4a2.8 2.8 0 0 1 2.8 2.8v1.7M9 12h6M9 15h6" />
            </svg>
            {cartItems.length > 0 ? <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--silver)] px-1 text-[8px] font-semibold text-[var(--canvas)] md:h-5 md:min-w-5 md:text-[9px]">{cartItems.length}</span> : null}
          </button>
          <Button
            render={
              <Link
                to="/market"
                data-ripple
                className="no-underline"
              />
            }
            variant="default"
            size="sm"
            className="hidden md:inline-flex"
            nativeButton={false}
          >
            Marketplace
          </Button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation"
            className="border-t border-white/10 px-4 pb-5 md:hidden"
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="mx-auto flex w-full max-w-[1420px] flex-col gap-1 pt-3">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/5 px-2 py-4 text-[10px] uppercase tracking-[0.22em] text-white/70 transition hover:text-[var(--silver)]"
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/market" onClick={() => setMobileOpen(false)} className="px-2 py-4 text-[10px] uppercase tracking-[0.22em] text-[var(--silver)]">Marketplace</Link>
              <Link to="/portal" onClick={() => setMobileOpen(false)} className="px-2 py-4 text-[10px] uppercase tracking-[0.22em] text-white/70 transition hover:text-[var(--silver)]">Private Portal</Link>
              <Link to="/lp-portal" onClick={() => setMobileOpen(false)} className="px-2 py-4 text-[10px] uppercase tracking-[0.22em] text-white/70 transition hover:text-[var(--silver)]">LP Portal</Link>
              {authenticated ? <Link to="/house-view" onClick={() => setMobileOpen(false)} className="px-2 py-4 text-[10px] uppercase tracking-[0.22em] text-white/70 transition hover:text-[var(--silver)]">House View</Link> : null}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
