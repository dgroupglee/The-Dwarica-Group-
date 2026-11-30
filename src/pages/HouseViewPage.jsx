import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function HouseViewPage() {
  const { user, authReady } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (authReady && (!user || user.is_anonymous)) navigate('/', { replace: true });
  }, [authReady, navigate, user]);

  if (!authReady || !user || user.is_anonymous) return <main className="house-view-loading"><span className="section-kicker">Private access / verifying session</span></main>;

  return (
    <main className="house-view-page">
      <div className="house-view-inner">
        <header className="house-view-header">
          <h1>House View</h1>
          <p className="text-sm font-light text-zinc-300 leading-relaxed tracking-wide antialiased" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: 'italic' }}>— Content for this section is pending co-authorship with the Principal. —</p>
        </header>
      </div>
    </main>
  );
}
