import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { supabase } from '../utils/supabaseClient';
import PrivateCommandCenter from './PrivateCommandCenter';
import ErrorBoundary from './ErrorBoundary';
import AuthModal from '../components/AuthModal';

function PortalSkeleton() {
  return (
    <div className="portal-loading" role="status">
      <span className="skeleton-block skeleton-block--wide" />
      <span>Opening private portal…</span>
    </div>
  );
}

function ProtectedPortal() {
  const { session, user, authReady, signOut, updateFavoriteNote } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'vault';
  const [activity, setActivity] = useState({ favorites: [], inquiries: [], consignments: [], deals: [], events: [] });
  const [firmPulse, setFirmPulse] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncPulse, setSyncPulse] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const isMember = Boolean(session && user && !user.is_anonymous);

  const setTab = (next) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('tab', next);
    setSearchParams(nextParams, { replace: true });
  };

  useEffect(() => {
    if (!authReady) return;
    setAuthOpen(!isMember);
  }, [authReady, isMember]);

  useEffect(() => {
    if (!isMember) {
      setLoading(false);
      return undefined;
    }
    let cancelled = false;
    setLoading(true);
    Promise.all([
      supabase.from('favorites').select('*').eq('account_id', user.id).order('created_at', { ascending: false }),
      supabase.from('inquiries').select('*').eq('account_id', user.id).order('created_at', { ascending: false }),
      supabase.from('consignment_submissions').select('*').eq('account_id', user.id).order('created_at', { ascending: false }),
      supabase.from('closed_deals').select('*').eq('account_id', user.id).order('closed_at', { ascending: false }),
      supabase.from('member_events').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(12),
      supabase.from('vault_activity').select('saved_allocations, inquiries, consignments, updated_at').eq('user_id', user.id).maybeSingle(),
      supabase.from('firm_updates').select('*').eq('published', true).order('published_at', { ascending: false }),
    ]).then(([favorites, inquiries, consignments, deals, events, vault, pulse]) => {
      if (cancelled) return;
      const cloudVault = vault.data || {};
      setActivity({
        favorites: cloudVault.saved_allocations?.length ? cloudVault.saved_allocations : (favorites.data || []),
        inquiries: cloudVault.inquiries?.length ? cloudVault.inquiries : (inquiries.data || []),
        consignments: cloudVault.consignments?.length ? cloudVault.consignments : (consignments.data || []),
        deals: deals.data || [],
        events: events.data || [],
      });
      setFirmPulse(pulse.data || []);
      setLoading(false);
    }).catch(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, [isMember, user]);

  useEffect(() => {
    if (!isMember) return undefined;
    const channel = supabase.channel(`portal-telemetry-${user.id}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'favorites', filter: `account_id=eq.${user.id}` }, () => {
        setSyncPulse(true);
        window.setTimeout(() => setSyncPulse(false), 1800);
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [isMember, user]);

  const memberSince = useMemo(
    () => (user ? new Date(user.created_at || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : null),
    [user],
  );

  if (!authReady) return <PortalSkeleton />;

  return (
    <section className="portal-page">
      <ErrorBoundary>
        <PrivateCommandCenter
          user={isMember ? user : null}
          activity={activity}
          loading={loading}
          signOut={signOut}
          memberSince={memberSince}
          syncPulse={syncPulse}
          tab={tab}
          setTab={setTab}
          firmPulse={firmPulse}
          updateFavoriteNote={updateFavoriteNote}
          onRequestAuth={() => setAuthOpen(true)}
        />
      </ErrorBoundary>
      {authOpen && !isMember ? <AuthModal gated onClose={() => setAuthOpen(false)} /> : null}
    </section>
  );
}

export default ProtectedPortal;
