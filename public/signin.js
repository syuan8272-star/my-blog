// Sign in / up for the feed page. Needs supabase-js v2 loaded first and the #auth-modal markup in index.astro.
// Reuses the Supabase project from auth.js; the publishable key is safe in client code.
const sb = supabase.createClient('https://tvzfdtjgiyvvmsbeuwqn.supabase.co', 'sb_publishable_jh9t38kJ5iQ5nlc2uyI-wQ_huwwHPr1');
const $ = (id) => document.getElementById(id);
const msg = (text, ok) => { $('auth-msg').textContent = text; $('auth-msg').style.color = ok ? '#059669' : '#e11d48'; };

async function submit(mode) {
  const email = $('auth-email').value.trim(), password = $('auth-password').value;
  if (!email || password.length < 6) return msg('Enter an email and a password of 6+ characters.');
  const { data, error } = mode === 'up' ? await sb.auth.signUp({ email, password }) : await sb.auth.signInWithPassword({ email, password });
  if (error) return msg(error.message);
  if (mode === 'up' && !data.session) return msg('Check your email to confirm your account.', true);
  $('auth-modal').close();
}

sb.auth.onAuthStateChange((_e, session) => {
  window.syUser = session?.user || null;
  document.querySelectorAll('[data-signed-in]').forEach((el) => (el.hidden = !window.syUser));
  document.querySelectorAll('[data-signed-out]').forEach((el) => (el.hidden = !!window.syUser));
  document.querySelectorAll('[data-user-email]').forEach((el) => (el.textContent = window.syUser?.email || ''));
  document.dispatchEvent(new Event('sy-auth'));
});

// delegated, so buttons rendered later (Profile tab) work too
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-auth-open]')) { msg(''); $('auth-modal').showModal(); }
  if (e.target.closest('[data-auth-out]')) sb.auth.signOut();
});
$('auth-cancel').onclick = () => $('auth-modal').close();
$('auth-form').onsubmit = (e) => { e.preventDefault(); submit('in'); };
$('auth-signup').onclick = () => submit('up');
