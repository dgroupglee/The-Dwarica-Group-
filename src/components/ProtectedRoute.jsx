import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/useAuth';
import { supabase } from '../utils/supabaseClient';

export function ProtectedRoute({ adminOnly = false, redirectTo = '/auth/login' }) {
  const { loading: authLoading } = useAuth();
  const location = useLocation();
  const [routeSession, setRouteSession] = useState(null);
  const [routeSessionReady, setRouteSessionReady] = useState(false);

  useEffect(() => {
    let active = true;
    setRouteSessionReady(false);
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setRouteSession(data?.session ?? null);
      setRouteSessionReady(true);
    }).catch(() => {
      if (!active) return;
      setRouteSession(null);
      setRouteSessionReady(true);
    });
    return () => { active = false; };
  }, [location.pathname]);

  const loading = authLoading || !routeSessionReady;

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-[#09090b] text-zinc-400">
        <div className="animate-pulse text-center font-mono text-xs tracking-[0.28em] uppercase">
          Authenticating secure session...
        </div>
      </div>
    );
  }

  if (!routeSession) {
    return <Navigate to={redirectTo} replace />;
  }

  if (adminOnly) {
    const email = (routeSession.user?.email || '').toLowerCase();
    const isPrincipal = email === 'dwaricawill@gmail.com';
    if (!isPrincipal) {
      return <Navigate to="/market" replace />;
    }
  }

  return <Outlet />;
}
