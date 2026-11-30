import { useMemo, useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { useAuth } from '../context/useAuth';
import { supabase } from '../utils/supabaseClient';

const defaultProfile = {
  full_name: '',
  phone: '',
  shipping_address: '',
  legal_entity: '',
};

export default function DashboardSettings() {
  const { user, session } = useAuth();
  const [profile, setProfile] = useState({
    full_name: user?.user_metadata?.full_name || user?.user_metadata?.name || '',
    phone: user?.user_metadata?.phone || '',
    shipping_address: user?.user_metadata?.shipping_address || '',
    legal_entity: user?.user_metadata?.legal_entity || '',
  });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const currentEmail = useMemo(() => user?.email || session?.user?.email || '', [user, session]);

  const handleProfileUpdate = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    const { error: profileError } = await supabase.auth.updateUser({
      data: {
        full_name: profile.full_name,
        phone: profile.phone,
        shipping_address: profile.shipping_address,
        legal_entity: profile.legal_entity,
      },
    });

    if (profileError) {
      setError(profileError.message);
      setSaving(false);
      return;
    }

    const { error: rowError } = await supabase.from('profiles').upsert({
      id: user.id,
      email: currentEmail,
      full_name: profile.full_name,
      phone: profile.phone,
      shipping_address: profile.shipping_address,
      legal_entity: profile.legal_entity,
    }, { onConflict: 'id' });

    if (rowError) {
      setError(rowError.message);
      setSaving(false);
      return;
    }

    setMessage('Profile updated successfully.');
    setSaving(false);
  };

  const handleSecurityUpdate = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (passwordForm.newPassword.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: currentEmail,
      password: passwordForm.currentPassword,
    });

    if (signInError) {
      setError('Current password is incorrect or the session cannot be re-authenticated.');
      return;
    }

    const { error: updateError } = await supabase.auth.updateUser({ password: passwordForm.newPassword });
    if (updateError) {
      setError(updateError.message);
      return;
    }

    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setMessage('Security settings updated.');
  };

  if (!user) {
    return <div className="p-8 text-zinc-300">Sign in to manage account settings.</div>;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6 text-zinc-100">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-zinc-400">Account</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Settings</h2>
        </div>
        <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-300">Session active</Badge>
      </div>

      {message ? <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{message}</div> : null}
      {error ? <div className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div> : null}

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="mb-4 bg-zinc-900/60">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="border-zinc-800 bg-zinc-950/80">
            <CardHeader>
              <CardTitle>Principal profile</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProfileUpdate} className="grid gap-4 md:grid-cols-2">
                <div className="col-span-2 md:col-span-1">
                  <label className="mb-2 block text-xs uppercase tracking-[0.22em] text-zinc-400">Legal name</label>
                  <Input value={profile.full_name} onChange={(event) => setProfile((current) => ({ ...current, full_name: event.target.value }))} className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="mb-2 block text-xs uppercase tracking-[0.22em] text-zinc-400">Phone</label>
                  <Input value={profile.phone} onChange={(event) => setProfile((current) => ({ ...current, phone: event.target.value }))} className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                </div>
                <div className="col-span-2">
                  <label className="mb-2 block text-xs uppercase tracking-[0.22em] text-zinc-400">Shipping address</label>
                  <Input value={profile.shipping_address} onChange={(event) => setProfile((current) => ({ ...current, shipping_address: event.target.value }))} className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="mb-2 block text-xs uppercase tracking-[0.22em] text-zinc-400">Entity name</label>
                  <Input value={profile.legal_entity} onChange={(event) => setProfile((current) => ({ ...current, legal_entity: event.target.value }))} className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                </div>
                <div className="col-span-2 flex justify-end">
                  <Button type="submit" disabled={saving} className="bg-zinc-100 text-zinc-900 hover:bg-zinc-200">
                    {saving ? 'Saving...' : 'Save Profile'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="border-zinc-800 bg-zinc-950/80">
            <CardHeader>
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSecurityUpdate} className="grid gap-4">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.22em] text-zinc-400">Current password</label>
                  <Input type="password" value={passwordForm.currentPassword} onChange={(event) => setPasswordForm((current) => ({ ...current, currentPassword: event.target.value }))} className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.22em] text-zinc-400">New password</label>
                  <Input type="password" value={passwordForm.newPassword} onChange={(event) => setPasswordForm((current) => ({ ...current, newPassword: event.target.value }))} className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.22em] text-zinc-400">Confirm new password</label>
                  <Input type="password" value={passwordForm.confirmPassword} onChange={(event) => setPasswordForm((current) => ({ ...current, confirmPassword: event.target.value }))} className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                </div>
                <div className="flex justify-end">
                  <Button type="submit" className="bg-zinc-100 text-zinc-900 hover:bg-zinc-200">Update Security</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card className="border-zinc-800 bg-zinc-950/80">
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-zinc-300">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                  <span>Logged in</span>
                  <span>Today</span>
                </div>
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                  <span>Reserved asset</span>
                  <span>Pending review</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Updated profile</span>
                  <span>Today</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
