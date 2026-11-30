import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabaseClient';

export default function AccountSettings({ user, onRequestAuth }) {
  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || user?.user_metadata?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.user_metadata?.phone || '');
  const [interests, setInterests] = useState(user?.user_metadata?.interest_areas || []);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [avatarFile, setAvatarFile] = useState(null);
  const [notifications, setNotifications] = useState({
    allocations: user?.user_metadata?.notify_allocations !== false,
    pulses: user?.user_metadata?.notify_pulses !== false,
    consignments: user?.user_metadata?.notify_consignments !== false,
    marketing: user?.user_metadata?.notify_marketing === true,
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [mfaFactors, setMfaFactors] = useState([]);
  const [mfaEnrollment, setMfaEnrollment] = useState(null);
  const [mfaCode, setMfaCode] = useState('');

  useEffect(() => {
    if (!user) return undefined;
    supabase.auth.mfa.listFactors().then(({ data }) => setMfaFactors(data?.totp || [])).catch(() => undefined);
    return undefined;
  }, [user]);

  if (!user) {
    return (
      <section className="account-settings">
        <span className="section-kicker">Account</span>
        <h2>Sign in to manage your profile.</h2>
        <button type="button" className="primary-button" onClick={onRequestAuth}>Sign in</button>
      </section>
    );
  }

  const saveProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    const updates = {
      data: {
        full_name: fullName,
        phone,
        interest_areas: interests,
        notify_allocations: notifications.allocations,
        notify_pulses: notifications.pulses,
        notify_consignments: notifications.consignments,
        notify_marketing: notifications.marketing,
      },
    };
    if (email && email !== user.email) updates.email = email;
    const { error: profileError } = await supabase.auth.updateUser(updates);
    if (profileError) {
      setError(profileError.message);
      setSaving(false);
      return;
    }
    let avatarUrl = user.user_metadata?.avatar_url || null;
    if (avatarFile) {
      const path = `${user.id}/${Date.now()}-${avatarFile.name.replace(/[^a-z0-9._-]/gi, '-')}`;
      const { error: uploadError } = await supabase.storage.from('avatars').upload(path, avatarFile, { upsert: true, contentType: avatarFile.type });
      if (uploadError) { setError(uploadError.message); setSaving(false); return; }
      const { data: publicAvatar } = supabase.storage.from('avatars').getPublicUrl(path);
      avatarUrl = publicAvatar.publicUrl;
      await supabase.auth.updateUser({ data: { avatar_url: avatarUrl } });
    }
    const { error: profileRowError } = await supabase.from('profiles').upsert({ id: user.id, email, full_name: fullName, avatar_url: avatarUrl }, { onConflict: 'id' });
    if (profileRowError) { setError(profileRowError.message); setSaving(false); return; }
    setMessage('Profile updated.');
    setSaving(false);
  };

  const savePassword = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    if (!currentPassword) { setError('Enter your current password before changing it.'); return; }
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    if (password !== confirm) { setError('Passwords do not match.'); return; }
    setSaving(true);
    const { error: currentPasswordError } = await supabase.auth.signInWithPassword({ email: user.email, password: currentPassword });
    if (currentPasswordError) { setError('Current password is incorrect.'); setSaving(false); return; }
    const { error: passwordError } = await supabase.auth.updateUser({ password });
    if (passwordError) setError(passwordError.message);
    else {
      setMessage('Password updated.');
      setPassword('');
      setConfirm('');
      setCurrentPassword('');
    }
    setSaving(false);
  };

  const beginMfaEnrollment = async () => {
    setError('');
    const { data, error: enrollmentError } = await supabase.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'DGroup authenticator' });
    if (enrollmentError) { setError(enrollmentError.message); return; }
    setMfaEnrollment(data);
  };

  const verifyMfaEnrollment = async (event) => {
    event.preventDefault();
    if (!mfaEnrollment?.id) return;
    const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId: mfaEnrollment.id });
    if (challengeError) { setError(challengeError.message); return; }
    const { error: verifyError } = await supabase.auth.mfa.verify({ factorId: mfaEnrollment.id, challengeId: challenge.id, code: mfaCode.trim() });
    if (verifyError) { setError(verifyError.message); return; }
    setMfaFactors((current) => [...current, { id: mfaEnrollment.id, status: 'verified', friendly_name: 'DGroup authenticator' }]);
    setMfaEnrollment(null);
    setMfaCode('');
    setMessage('Two-factor authentication enabled.');
  };

  return (
    <section className="account-settings">
      <span className="section-kicker">Account settings & profile</span>
      <h2>Your private access record.</h2>
      {message ? <p className="auth-alert alert-success" role="status">{message}</p> : null}
      {error ? <p className="auth-alert alert-error" role="alert">{error}</p> : null}
      <form className="account-settings-form" onSubmit={saveProfile}>
        <label>Full name<input value={fullName} onChange={(event) => setFullName(event.target.value)} autoComplete="name" /></label>
        <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" /></label>
        <label>Phone<input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" /></label>
        <label>Avatar<input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => setAvatarFile(event.target.files?.[0] || null)} /></label>
        <fieldset className="notification-prefs"><legend>Interest areas</legend>{['Timepieces', 'Fine jewelry', 'Automobiles', 'Capital allocations'].map((interest) => <label key={interest}><input type="checkbox" checked={interests.includes(interest)} onChange={(event) => setInterests((current) => event.target.checked ? [...new Set([...current, interest])] : current.filter((item) => item !== interest))} /> {interest}</label>)}</fieldset>
        <fieldset className="notification-prefs">
          <legend>Notification preferences</legend>
          <label><input type="checkbox" checked={notifications.allocations} onChange={(event) => setNotifications((current) => ({ ...current, allocations: event.target.checked }))} /> Allocation and inquiry updates</label>
          <label><input type="checkbox" checked={notifications.pulses} onChange={(event) => setNotifications((current) => ({ ...current, pulses: event.target.checked }))} /> Firm pulse posts</label>
          <label><input type="checkbox" checked={notifications.consignments} onChange={(event) => setNotifications((current) => ({ ...current, consignments: event.target.checked }))} /> Consignment status</label>
          <label><input type="checkbox" checked={notifications.marketing} onChange={(event) => setNotifications((current) => ({ ...current, marketing: event.target.checked }))} /> Firm outreach and opportunities</label>
        </fieldset>
        <button type="submit" className="primary-button" disabled={saving}>{saving ? 'Saving…' : 'Save profile'}</button>
      </form>
      <form className="account-settings-form" onSubmit={savePassword}>
        <h3>Change password</h3>
        <label>Current password<input type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} autoComplete="current-password" /></label>
        <label>New password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={8} autoComplete="new-password" /></label>
        <label>Confirm password<input type="password" value={confirm} onChange={(event) => setConfirm(event.target.value)} minLength={8} autoComplete="new-password" /></label>
        <button type="submit" className="secondary-button" disabled={saving}>Update password</button>
      </form>
      <section className="account-settings-form" aria-labelledby="mfa-heading">
        <h3 id="mfa-heading">Two-factor authentication</h3>
        {mfaFactors.some((factor) => factor.status === 'verified') ? <p className="auth-alert alert-success">Authenticator app protection is active.</p> : <p>Protect your private account with an authenticator app.</p>}
        {mfaEnrollment ? (
          <form onSubmit={verifyMfaEnrollment}>
            <p>Scan the setup code with your authenticator app, then enter the six-digit code.</p>
            {mfaEnrollment.totp?.qr_code ? <img src={mfaEnrollment.totp.qr_code} alt="Authenticator setup code" width="180" height="180" /> : null}
            <label>Verification code<input required inputMode="numeric" pattern="[0-9]{6}" value={mfaCode} onChange={(event) => setMfaCode(event.target.value)} /></label>
            <button type="submit" className="primary-button">Verify authenticator</button>
          </form>
        ) : <button type="button" className="secondary-button" onClick={beginMfaEnrollment} disabled={mfaFactors.some((factor) => factor.status === 'verified')}>Enable two-factor authentication</button>}
      </section>
    </section>
  );
}
