'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type Mode = 'signup' | 'login' | 'forgot';
const copy = {
  signup: { eyebrow: 'A seat at the table', title: 'Good food. Good company.', quote: '“The best meals are the ones we remember together.”', heading: 'Create your account', description: 'Save your favourite spots and join the conversation.', button: 'Create account' },
  login: { eyebrow: 'Welcome back', title: 'Your next favourite is waiting.', quote: '“There is always room for one more good bite.”', heading: 'Log in', description: 'Pick up where your cravings left off.', button: 'Log in' },
  forgot: { eyebrow: 'A fresh start', title: 'Your table is still yours.', quote: '“Every good story deserves another serving.”', heading: 'Reset your password', description: 'Use the recovery code you saved when you signed up.', button: 'Set new password' },
};

export default function AuthForm({ mode, returnTo = '/' }: { mode: Mode; returnTo?: string }) {
  const router = useRouter();
  const words = copy[mode];
  const destination = returnTo.startsWith('/') && !returnTo.startsWith('//') ? returnTo : '/';
  const loginHref = `/login?returnTo=${encodeURIComponent(destination)}`;
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [username, setUsername] = useState('');
  const [recoveryCode, setRecoveryCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [newRecoveryCode, setNewRecoveryCode] = useState('');
  const [copied, setCopied] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setBusy(true);
    const payload = mode === 'signup' ? { name, gender, username, password }
      : mode === 'login' ? { username, password }
        : { username, recoveryCode, password };
    const endpoint = mode === 'signup' ? '/api/auth/signup' : mode === 'login' ? '/api/auth/login' : '/api/auth/forgot-password';
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Something went wrong. Please try again.');
      if (typeof result.recoveryCode === 'string') setNewRecoveryCode(result.recoveryCode);
      else router.push(destination);
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Something went wrong. Please try again.'); }
    finally { setBusy(false); }
  }

  async function copyCode() {
    await navigator.clipboard.writeText(newRecoveryCode);
    setCopied(true);
  }

  return <main className="auth-page">
    <Link className="brand-mark auth-brand" href="/"><span className="brand-dot" />zomato lite</Link>
    <section className="auth-layout">
      <div className="auth-story"><span className="auth-orbit orbit-one" /><span className="auth-orbit orbit-two" /><p className="eyebrow">{words.eyebrow}</p><h1>{words.title}</h1><div className="auth-quote"><span aria-hidden="true">“</span><p>{words.quote.replace(/[“”]/g, '')}</p><small>— A note from the neighbourhood</small></div><div className="auth-story-foot"><span className="auth-star">✦</span><span>Find it. Taste it. Tell a friend.</span></div></div>
      <div className="auth-card-wrap"><div className="auth-card"><Link className="auth-back" href="/">← Back to restaurants</Link>
        {newRecoveryCode ? <div className="recovery-success"><span className="success-mark">✓</span><p className="eyebrow">Keep this somewhere safe</p><h2>{mode === 'signup' ? 'Your account is ready.' : 'Password updated.'}</h2><p>{mode === 'signup' ? 'Save this one-time recovery code. Next, log in with your new username and password to continue.' : 'Your old recovery code has been replaced. Save this new one for next time.'}</p><div className="recovery-code">{newRecoveryCode}</div><button type="button" className="button auth-submit" onClick={copyCode}>{copied ? 'Copied!' : 'Copy recovery code'}</button><Link className="auth-continue" href={mode === 'signup' ? loginHref : destination}>{mode === 'signup' ? 'Continue to log in' : 'Continue'} <span aria-hidden="true">→</span></Link></div> : <>
          <header className="auth-heading"><p className="eyebrow">Zomato Lite account</p><h2>{words.heading}</h2><p>{words.description}</p></header>
          <form className="auth-form" onSubmit={submit}>
            {mode === 'signup' && <><label htmlFor="name">Name</label><input id="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" minLength={2} maxLength={80} required /><label htmlFor="gender">Gender</label><select id="gender" value={gender} onChange={(event) => setGender(event.target.value)} required><option value="" disabled>Choose an option</option><option>Woman</option><option>Man</option><option>Non-binary</option><option>Prefer not to say</option></select></>}
            <label htmlFor="username">Username</label><input id="username" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Choose a username" minLength={3} maxLength={24} pattern="[A-Za-z0-9._-]+" required />
            {mode === 'forgot' && <><label htmlFor="recovery">Recovery code</label><input id="recovery" autoComplete="off" value={recoveryCode} onChange={(event) => setRecoveryCode(event.target.value.toUpperCase())} placeholder="16-character code" maxLength={16} required /></>}
            <label htmlFor="password">{mode === 'forgot' ? 'New password' : 'Password'}</label><div className="password-field"><input id="password" type={showPassword ? 'text' : 'password'} autoComplete={mode === 'signup' ? 'new-password' : mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={mode === 'forgot' ? 'Choose a new password' : 'At least 10 characters'} minLength={10} maxLength={200} required /><button type="button" onClick={() => setShowPassword((value) => !value)}>{showPassword ? 'Hide' : 'Show'}</button></div>
            {mode === 'signup' && <p className="field-hint">Use 10 characters or more. Your password is stored as a secure hash.</p>}
            {error && <p className="notice auth-error" role="alert">{error}</p>}
            <button className="button auth-submit" type="submit" disabled={busy}>{busy ? 'One moment…' : words.button}<span aria-hidden="true">↗</span></button>
          </form>
          <div className="auth-switch">{mode === 'signup' ? <>Already have an account? <Link href={loginHref}>Log in</Link></> : mode === 'login' ? <>New to the neighbourhood? <Link href={`/signup?returnTo=${encodeURIComponent(destination)}`}>Create an account</Link><Link className="forgot-link" href={`/forgot-password?returnTo=${encodeURIComponent(destination)}`}>Forgot password?</Link></> : <>Remember your password? <Link href={loginHref}>Go back to login</Link></>}</div>
        </>}
      </div></div>
    </section>
    <footer className="auth-footer">Good food tastes better when you find your people.</footer>
  </main>;
}
