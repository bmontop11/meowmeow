/* mewo-meow-meow: Supabase browser connection.
   Replace both values below with your own Project URL and Publishable Key.
   Load this file as a module on an HTTP localhost server, not file://.
*/
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = https://yyefobtftubxhduwiywu.supabase.co/rest/v1/;
const SUPABASE_PUBLISHABLE_KEY = sb_publishable_3TC86gDhRChSwkvGHFRG7A_Bwmu0GyJ';

if (!SUPABASE_URL.startsWith('https://') || !SUPABASE_PUBLISHABLE_KEY.startsWith('sb_publishable_')) {
  console.warn('Supabase: add your Project URL and Publishable Key to supabase.js');
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export const AuthService = {
  async signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },
  async register(name, email, password) {
    const { data, error } = await supabase.auth.signUp({
      email, password, options: { data: { display_name: name } }
    });
    if (error) throw error;
    return { ...data, needsEmailConfirmation: !data.session };
  },
  async google() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google', options: { redirectTo: new URL('account.html', location.href).href }
    });
    if (error) throw error;
    return data;
  },
  async resetPassword(email) {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: new URL('login.html', location.href).href
    });
    if (error) throw error;
    return data;
  }
};
