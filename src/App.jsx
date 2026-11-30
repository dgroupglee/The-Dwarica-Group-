import { Link, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './publicHome.css';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import FirmIdentitySection from './components/FirmIdentitySection';
import SectorTargetsSection from './components/SectorTargetsSection';
import HowWeAcquireSection from './components/HowWeAcquireSection';
import GenerateDeployCompoundSection from './components/GenerateDeployCompoundSection';
import SevenStrategiesAccordion from './components/SevenStrategiesAccordion';
import RealAssetsSection from './components/RealAssetsSection';
import CapitalMarketsSection from './components/CapitalMarketsSection';
import PrincipalsSection from './components/PrincipalsSection';
import JoinFirmSection from './components/JoinFirmSection';
import CapitalDeskSection from './components/CapitalDeskSection';
import AcquisitionCriteriaSection from './components/AcquisitionCriteriaSection';
import FrontPageEffects from './components/FrontPageEffects';
import MarketGateway from './market/MarketGateway';
import TimepiecesRealm from './market/TimepiecesRealm';
import AutomobilesRealm from './market/AutomobilesRealm';
import ConsignmentRealm from './market/ConsignmentRealm';
import { useAuth } from './context/useAuth';
import PortalPage from './portal/PortalPage';
import ScrollRevealSystem from './components/ScrollRevealSystem';
import SmoothScrollSystem from './components/SmoothScrollSystem';
import AuthCallbackPage from './pages/AuthCallbackPage';
import LPPortalPage from './pages/LPPortalPage';
import ResetPassword from './components/ResetPassword';
import { supabase } from './utils/supabaseClient';
import { CinematicInteractionSystems, FilmGrainOverlay } from './components/CinematicSystems';
import HouseViewPage from './pages/HouseViewPage';
import AdminPage from './pages/AdminPage';
import MarketplaceCartDrawer from './components/MarketplaceCartDrawer';
import { useCart } from './context/useCart';
import { ProtectedRoute } from './components/ProtectedRoute';
import DashboardSettings from './components/DashboardSettings';
import AuthEntryPage from './pages/AuthEntryPage';
import TypographyPreviewPage from './pages/TypographyPreviewPage';

function HomePage() {
  return (
    <div className="public-home">
      <FrontPageEffects />
      <HeroSection />
      <FirmIdentitySection />
      <SectorTargetsSection />
      <HowWeAcquireSection />
      <GenerateDeployCompoundSection />
      <SevenStrategiesAccordion />
      <RealAssetsSection />
      <CapitalMarketsSection />
      <PrincipalsSection />
      <JoinFirmSection />
      <AcquisitionCriteriaSection />
      <CapitalDeskSection />
      <section className="front-final-cta" data-section-label="12 / CLOSING" aria-labelledby="front-final-title">
        <span className="front-kicker" data-front-reveal>12 / The next step</span>
        <h2 id="front-final-title" data-front-reveal>Start a <em>conversation</em>.</h2>
        <div data-front-reveal>
          <a className="front-button front-button--primary" href="#capital-desk">Request investor access</a>
          <Link className="front-button front-button--quiet" to="/market">Explore the marketplace</Link>
        </div>
      </section>
      <footer className="front-footer" data-section-label="13 / FOOTER">
        <span className="front-footer__monogram" aria-hidden="true">DG</span>
        <Link to="/" className="front-footer__brand" aria-label="The Dwarica Group home"><img src="/dgroup-mark.svg" alt="" /></Link>
        <nav className="front-footer__links" aria-label="Footer navigation">
          <a href="#strategies">Strategies</a>
          <a href="#who-we-are">Vision</a>
          <Link to="/market">Marketplace</Link>
          <Link to="/lp-portal">LP Portal</Link>
          <Link to="/auth/login">Login</Link>
        </nav>
        <p>Disclosure language pending counsel review.</p>
        <span>© {new Date().getFullYear()} The Dwarica Group</span>
      </footer>
      <FloatingAllocationCta />
    </div>
  );
}

function FloatingAllocationCta() {
  useEffect(() => {
    const hero = document.querySelector('#hero');
    const contact = document.querySelector('#capital-desk');
    const footer = document.querySelector('.front-footer');
    const button = document.querySelector('.floating-allocation-cta');
    if (!button) return undefined;
    const heroObserver = hero ? new IntersectionObserver(([entry]) => button.classList.toggle('is-visible', !entry.isIntersecting), { threshold: 0.05 }) : null;
    const contactObserver = contact ? new IntersectionObserver(([entry]) => button.classList.toggle('contact-nearby', entry.isIntersecting), { threshold: 0.1 }) : null;
    const footerObserver = footer ? new IntersectionObserver(([entry]) => button.classList.toggle('footer-nearby', entry.isIntersecting), { threshold: 0.1 }) : null;
    if (heroObserver && hero) heroObserver.observe(hero);
    if (contactObserver && contact) contactObserver.observe(contact);
    if (footerObserver && footer) footerObserver.observe(footer);
    return () => { heroObserver?.disconnect(); contactObserver?.disconnect(); footerObserver?.disconnect(); };
  }, []);
  return (
    <a href="#capital-desk" data-ripple className="floating-allocation-cta">
      <span>Request investor access</span>
      <strong>→</strong>
    </a>
  );
}

function CardTiltSystem() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const cards = [...document.querySelectorAll('.join-panel, .investor-pitch-section .strategy-meta-card')];
    const cleanups = cards.map((card) => {
      const move = (event) => {
        const bounds = card.getBoundingClientRect();
        const x = ((event.clientY - bounds.top) / bounds.height - 0.5) * -10;
        const y = ((event.clientX - bounds.left) / bounds.width - 0.5) * 10;
        card.style.transform = `perspective(1000px) rotateX(${Math.max(-5, Math.min(5, x))}deg) rotateY(${Math.max(-5, Math.min(5, y))}deg)`;
      };
      const leave = () => { card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'; };
      card.addEventListener('mousemove', move);
      card.addEventListener('mouseleave', leave);
      return () => { card.removeEventListener('mousemove', move); card.removeEventListener('mouseleave', leave); };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}

function AuthSessionRedirect() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        navigate('/reset-password', { replace: true });
        return;
      }
      if (event === 'SIGNED_IN' && session && !session.user?.is_anonymous) {
        const currentPath = window.location.pathname;
        if (currentPath === '/auth/callback') navigate('/portal', { replace: true });
      }
    });
    return () => listener.subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (window.location.hash.includes('type=recovery')) {
      navigate('/reset-password', { replace: true });
      return;
    }
    if (location.pathname !== '/auth/callback') return;
    supabase.auth.getSession().then(({ data: { session } }) => navigate(session ? '/portal' : '/', { replace: true }));
  }, [location.pathname, navigate]);

  return null;
}

function PasswordResetRoute() {
  const navigate = useNavigate();
  return <ResetPassword onComplete={() => { window.history.replaceState({}, document.title, `${window.location.origin}/portal`); navigate('/portal', { replace: true }); }} />;
}

function EmailAccessModal() {
  const { emailPrompt, setEmailPrompt, submitEmailAccess } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  useEffect(() => { if (emailPrompt) { setEmail(''); setError(''); } }, [emailPrompt]);
  const close = () => { setError(''); setEmail(''); setEmailPrompt(null); };
  const submit = async (event) => {
    event.preventDefault();
    const result = await submitEmailAccess(email);
    if (!result.ok) setError(result.message || 'Please try again.');
    else setEmail('');
  };
  const isInquiry = emailPrompt?.type === 'inquiry';
  const isGuestCart = emailPrompt?.type === 'guest_cart';
  const isGuestNudge = isGuestCart || emailPrompt?.type === 'favorite_added';
  const title = isInquiry ? 'Continue your private inquiry.' : isGuestNudge ? 'Join The Dwarica Group' : 'Save your private selections.';
  const subtitle = isGuestNudge
    ? 'Join The Dwarica Group to save pieces, track allocations, and unlock member-only intel.'
    : `Enter your email to receive a secure magic link and ${isInquiry ? 'continue with a principal.' : 'access the full details.'}`;
  return <AnimatePresence>{emailPrompt ? <motion.div className={isGuestNudge ? 'guest-access-nudge-backdrop' : 'market-modal-backdrop'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}><motion.div className={isGuestNudge ? 'guest-access-nudge' : 'market-modal access-modal'} initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .98 }} onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="private-access-title"><button type="button" className="modal-close" onClick={close} aria-label="Close access form"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18" /></svg></button><span className="section-kicker">Private access</span><h2 id="private-access-title">{title}</h2><p>{subtitle}</p><form onSubmit={submit}><label className="sr-only" htmlFor="access-email">Email address</label><input id="access-email" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Direct email" autoFocus /><button type="submit" data-ripple className="primary-button">{isInquiry ? 'Continue securely' : isGuestNudge ? 'Create Private Access' : 'Save my picks'}</button>{error ? <span className="success-note" role="alert">{error}</span> : null}</form></motion.div></motion.div> : null}</AnimatePresence>;
}

function AppContent() {
  const location = useLocation();
  const { items, open, setOpen, removeItem, clear } = useCart();
  const isPublicHome = location.pathname === '/';
  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[#F5F5F7]">
      <Navigation />
      <main>
        <AuthSessionRedirect />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/market" element={<MarketGateway />} />
          <Route path="/market/timepieces" element={<TimepiecesRealm />} />
          <Route path="/market/automobiles" element={<AutomobilesRealm />} />
          <Route path="/market/consign" element={<ConsignmentRealm />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<PortalPage />} />
            <Route path="/dashboard/settings" element={<DashboardSettings />} />
            <Route path="/dashboard/settings/profile" element={<DashboardSettings />} />
            <Route path="/dashboard/settings/security" element={<DashboardSettings />} />
            <Route path="/dashboard/settings/banking" element={<DashboardSettings />} />
            <Route path="/portal" element={<PortalPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/pipeline" element={<AdminPage />} />
            <Route path="/admin/inventory" element={<AdminPage />} />
          </Route>

          <Route path="/auth/login" element={<AuthEntryPage mode="login" />} />
          <Route path="/auth/register" element={<AuthEntryPage mode="register" />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route path="/auth/reset" element={<PasswordResetRoute />} />
          <Route path="/reset-password" element={<PasswordResetRoute />} />
          <Route path="/typography-preview" element={<TypographyPreviewPage />} />
          <Route path="/lp-portal" element={<LPPortalPage />} />
          <Route path="/house-view" element={<HouseViewPage />} />
        </Routes>
      </main>
      <EmailAccessModal />
      <MarketplaceCartDrawer items={items} open={open} onClose={() => setOpen(false)} onRemove={removeItem} onSubmitted={clear} />
      <CardTiltSystem />
      <ScrollRevealSystem />
      {!isPublicHome ? <SmoothScrollSystem /> : null}
      {!isPublicHome ? <CinematicInteractionSystems /> : null}
      {!isPublicHome ? <FilmGrainOverlay /> : null}
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
