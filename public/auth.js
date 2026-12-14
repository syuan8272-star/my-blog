// Requires the supabase-js v2 CDN script loaded before this file.
const SUPABASE_URL = 'https://tvzfdtjgiyvvmsbeuwqn.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_jh9t38kJ5iQ5nlc2uyI-wQ_huwwHPr1'; // publishable keys are safe to ship in client code

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const $ = (id) => document.getElementById(id);

let prefs = {};

function applyTheme(theme) {
  for (const el of [document.documentElement, document.body]) {
    el.classList.remove('dark', 'light');
    el.classList.add(theme);
  }
  localStorage.setItem('theme', theme);
}

function msg(text, ok) {
  const el = $('auth-msg');
  el.textContent = text;
  el.style.color = ok ? 'var(--color-accent)' : '#e5484d';
}

async function submit(mode) {
  const email = $('auth-email').value.trim();
  const password = $('auth-password').value;
  if (!email || password.length < 6) return msg('Enter an email and a password of 6+ characters.');
  const { data, error } = mode === 'up'
    ? await sb.auth.signUp({ email, password })
    : await sb.auth.signInWithPassword({ email, password });
  if (error) return msg(error.message);
  if (mode === 'up' && !data.session) return msg('Check your email to confirm your account.', true);
  $('auth-modal').close();
}

sb.auth.onAuthStateChange((_event, session) => {
  const user = session?.user;
  $('auth-user').hidden = !user;
  $('auth-open').hidden = !!user;
  if (!user) return;
  $('auth-email-label').textContent = user.email;
  prefs = user.user_metadata?.preferences || {};
  if (prefs.theme) applyTheme(prefs.theme);
});

$('auth-open').onclick = () => { msg(''); $('auth-modal').showModal(); };
$('auth-cancel').onclick = () => $('auth-modal').close();
$('auth-form').onsubmit = (e) => { e.preventDefault(); submit('in'); };
$('auth-signup').onclick = () => submit('up');
$('auth-out').onclick = () => sb.auth.signOut();

$('theme-toggle').onclick = async () => {
  const theme = document.body.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(theme);
  prefs = { ...prefs, theme };
  const { data } = await sb.auth.getUser();
  if (data.user) await sb.auth.updateUser({ data: { preferences: prefs } }); // signed-out: local only
};
