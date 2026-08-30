import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function ResetPassword({ onComplete }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handlePasswordUpdate = async (event) => {
    event.preventDefault();
    setMessage({ type: '', text: '' });
    if (newPassword.length < 8) {
      setMessage({ type: 'error', text: 'Password must be at least 8 characters long.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match.' });
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      const expired = /expired|invalid|session|token/i.test(error.message || '');
      setMessage({ type: 'error', text: expired ? 'This reset link has expired. Request a new password reset link and try again.' : error.message || 'Failed to update password.' });
    } else {
      setMessage({ type: 'success', text: 'Password updated. Redirecting to your private portal…' });
      window.setTimeout(() => onComplete?.(), 900);
    }
    setLoading(false);
  };

  return <main className="password-reset-page"><div className="password-reset-card"><span className="section-kicker">Private access recovery</span><h1>Reset your password.</h1><p>Choose a new password for your DGroup account.</p>{message.text ? <div className={`auth-alert ${message.type === 'error' ? 'alert-error' : 'alert-success'}`} role="alert">{message.text}</div> : null}<form onSubmit={handlePasswordUpdate}><label>New password<input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required minLength="8" autoComplete="new-password" placeholder="At least 8 characters" /></label><label>Confirm password<input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required minLength="8" autoComplete="new-password" placeholder="Repeat your new password" /></label><button type="submit" disabled={loading} className="primary-button">{loading ? 'Updating password…' : 'Update password'}</button></form></div></main>;
}
