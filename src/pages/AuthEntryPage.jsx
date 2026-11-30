import { useNavigate } from 'react-router-dom';
import AuthModal from '../components/AuthModal';

export default function AuthEntryPage({ mode = 'login' }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <AuthModal
        gated
        onClose={() => navigate('/')}
      />
    </div>
  );
}
