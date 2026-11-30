import { useAuth } from './useAuth';

export function useMemberAccess() {
  const { session, user, authReady } = useAuth();
  const isMember = Boolean(session && user && !user.is_anonymous);
  return {
    session,
    user,
    authReady,
    isMember,
    isGuest: authReady && !isMember,
    loading: !authReady,
  };
}
