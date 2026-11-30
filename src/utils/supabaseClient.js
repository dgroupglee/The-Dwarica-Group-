import { createClient } from '@supabase/supabase-js'

const cleanEnvValue = (value) => String(value || '').trim().replace(/^['"]|['"]$/g, '')
const supabaseUrl = cleanEnvValue(import.meta.env.VITE_SUPABASE_URL)
const supabaseAnonKey = cleanEnvValue(import.meta.env.VITE_SUPABASE_ANON_KEY)

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase environment variables are missing. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY before starting the app.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: 'dgroup-auth',
  },
})

export async function sendMagicLink(email) {
  return supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: window.location.origin + '/portal' },
  });
}

export async function ensureAccount(email, accountId = null, accountType = 'client') {
  const normalizedEmail = email.trim().toLowerCase();
  const { data, error } = await supabase.from('accounts').upsert({ ...(accountId ? { id: accountId } : {}), email: normalizedEmail, account_type: accountType }, { onConflict: 'email' }).select().single();
  return { data, error };
}

export async function recordActivity(accountId, action, itemId = null, detail = null) {
  const result = await supabase.from('account_activity').insert({ account_id: accountId, action, item_id: itemId, detail });
  await supabase.from('audit_logs').insert({ user_id: accountId, action, resource_type: 'account_activity', resource_id: itemId, metadata: detail ? { detail } : {} });
  return result;
}

export async function checkAuthRateLimit(email) {
  const key = String(email || '').trim().toLowerCase();
  if (!key) return true;

  try {
    const { data, error } = await supabase.rpc('consume_auth_rate_limit', { p_key: key });
    if (error) {
      if (error.code === 'auth/too-many-requests' || /too many access attempts/i.test(String(error.message || ''))) {
        return false;
      }
      return true;
    }
    return data !== false;
  } catch (error) {
    return true;
  }
}

export async function saveFavorite(accountId, item) {
  return supabase.from('favorites').upsert({ account_id: accountId, item_id: item.id, item_name: item.name, item_category: item.category, item_price: item.price, item_image: item.image || null }, { onConflict: 'account_id,item_id' });
}

export async function removeFavorite(accountId, itemId) {
  return supabase.from('favorites').delete().eq('account_id', accountId).eq('item_id', itemId);
}

export async function triggerAutoAccountProvisioning(actionType, metadata = {}) {
  try {
    const { data: sessionData } = await supabase.auth.getSession();
    let user = sessionData?.session?.user ?? null;

    if (!user) {
      const { data: authData, error: authError } = await supabase.auth.signInAnonymously();
      if (authError) throw authError;
      user = authData?.user ?? null;
    }

    if (!user) {
      return { ok: true, localOnly: true, actionType, metadata };
    }

    const { error } = await supabase.from('account_activity').insert([
      {
        account_id: user.id,
        action: actionType,
        detail: JSON.stringify(metadata),
      },
    ]);

    if (error) throw error;

    return { ok: true, userId: user.id, actionType, metadata };
  } catch (error) {
    return {
      ok: false,
      error: error.message || 'Unknown provisioning error',
      actionType,
      metadata,
    };
  }
}

export async function reserveAsset(assetId, userId) {
  if (!assetId || !userId) {
    return { data: null, error: new Error('Asset and user are required to reserve inventory.') };
  }

  return supabase.rpc('reserve_asset', {
    asset_id: assetId,
    user_id: userId,
  });
}
