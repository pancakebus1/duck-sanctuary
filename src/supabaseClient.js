// Supabase client initialization (works via CDN ESM import with zero build step)
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const SUPABASE_URL = 'YOUR_SUPABASE_URL';
export const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

export const isConfigured =
  SUPABASE_URL !== 'YOUR_SUPABASE_URL' && SUPABASE_ANON_KEY !== 'YOUR_SUPABASE_ANON_KEY';

export const supabase = isConfigured ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

export async function ensureAuthAndProfile() {
  if (!isConfigured) {
    console.warn('Supabase not configured yet. Running in local demo mode.');
    return null;
  }

  let { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    const { data, error } = await supabase.auth.signInAnonymously();
    if (error) {
      console.error('Anonymous sign-in failed:', error.message);
      return null;
    }
    session = data.session;
  }

  const userId = session.user.id;
  let { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (!profile) {
    const { data: inserted } = await supabase
      .from('profiles')
      .insert([{ id: userId }])
      .select()
      .single();
    profile = inserted;
  }

  return profile;
}
