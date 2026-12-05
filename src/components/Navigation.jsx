import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/useAuth';
import { useCart } from '../context/useCart';
import { Button } from './ui/button';
import DGMark from './DGMark';
import { MARKETPLACE_ENABLED } from '../config/features';

const navItems = [
  { label: 'About', href: '/#about' },
  { label: 'Strategies', href: '/#strategies' },
];

export default function Navigation() {
  const location = useLocation();
  const { savedItems, user } = useAuth();
  const { items: cartItems, setOpen: setCartOpen } = useCart();
  const authenticated = Boolean(user && !user.is_anonymous);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isFrontPage = location.pathname === '/';
  const isMarketplace = location.pathname.startsWith('/market');
  const headerRef = useRef(null);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { setMobileOpen(false); return; }
      if (event.key !== 'Tab') return;
      const menu = document.getElementById('front-mobile-navigation') || document.getElementById('mobile-navigation');
      const focusable = menu ? [...menu.querySelectorAll('a, button')].filter((item) => !item.disabled) : [];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!isFrontPage) return undefined;
    const syncScrollState = () => headerRef.current?.classList.toggle('is-scrolled', window.scrollY > 24);
    syncScrollState();
    window.addEventListener('scroll', syncScrollState, { passive: true });
    return () => window.removeEventListener('scroll', syncScrollState);
  }, [isFrontPage]);

  if (isFrontPage) {
    return (
      <header ref={headerRef} className="front-nav">
        <div className="front-nav__inner">
          <Link to="/" className="front-nav__brand" aria-label="The Dwarica Group home">
            <DGMark className="front-nav__mark" color="#5588c2" data-opening-header-mark="true" />
            <span className="front-nav__wordmark">The Dwarica Group</span>
            <span className="front-nav__short-name">DG</span>
          </Link>
          <span className="front-nav__section-indicator" data-front-section-indicator aria-hidden="true">
            00 / THE DWARICA GROUP
          </span>
          <nav className="front-nav__links" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#strategies">Strategies</a>
            {MARKETPLACE_ENABLED ? <Link className="front-nav__market" to="/market">Marketplace</Link> : null}
            <Link to="/lp-portal">LP Portal</Link>
            <Link to={authenticated ? '/portal' : '/auth/login'}>{authenticated ? 'Dashboard' : 'Login'}</Link>
          </nav>
          <button
            type="button"
            className="front-nav__toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="front-mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
        <AnimatePresence initial={false}>
          {mobileOpen ? (
            <motion.nav
              id="front-mobile-navigation"
              className="front-nav__mobile"
              aria-label="Mobile navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
            >
              <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
              <a href="#strategies" onClick={() => setMobileOpen(false)}>Strategies</a>
              {MARKETPLACE_ENABLED ? <Link to="/market" onClick={() => setMobileOpen(false)}>Marketplace</Link> : null}
              <Link to="/lp-portal" onClick={() => setMobileOpen(false)}>LP Portal</Link>
              <Link to={authenticated ? '/portal' : '/auth/login'} onClick={() => setMobileOpen(false)}>{authenticated ? 'Dashboard' : 'Login'}</Link>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    );
  }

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
          {MARKETPLACE_ENABLED ? <Link to="/market" aria-label="Marketplace" className="inline-flex h-9 items-center border border-[var(--silver)]/50 bg-zinc-950/50 px-2.5 text-[9px] font-medium uppercase tracking-[0.16em] text-white no-underline transition hover:border-[var(--silver)] hover:bg-zinc-900 md:hidden">Market</Link> : null}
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
          {isMarketplace ? (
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
          ) : null}
          {MARKETPLACE_ENABLED ? <Button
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
          </Button> : null}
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
              {MARKETPLACE_ENABLED ? <Link to="/market" onClick={() => setMobileOpen(false)} className="px-2 py-4 text-[10px] uppercase tracking-[0.22em] text-[var(--silver)]">Marketplace</Link> : null}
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
