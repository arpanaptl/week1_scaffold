import { useState } from 'react';
import { Button } from '../shared-ui/components/Button.jsx';
import { Input } from '../shared-ui/components/Input.jsx';
import { Badge } from '../shared-ui/components/Badge.jsx';
import { Header } from '../shared-ui/components/Header.jsx';
import { Footer } from '../shared-ui/components/Footer.jsx';

export default function App() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setMessage('');
    setError(false);
    try {
      const response = await fetch(`/api/v1/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mode === 'register' ? { name, email, password } : { email, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Request failed');
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setMessage(data.message);
    } catch (err) {
      setError(true);
      setMessage(err.message || 'Could not connect to backend');
    }
  }

  return <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1 grid place-items-center px-4 py-12">
      <section className="w-full max-w-md rounded-card bg-white p-8 shadow-xl">
        <div className="text-center mb-7"><div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-brand-500 text-xl font-bold text-white">W</div><h1 className="text-2xl font-bold text-slate-900">Welcome</h1><p className="mt-1 text-sm text-slate-500">Sign in or create your account</p></div>
        <div className="mb-6 grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1">
          <button className={`rounded-md py-2 text-sm font-semibold ${mode === 'login' ? 'bg-white shadow' : 'text-slate-500'}`} onClick={() => {setMode('login');setMessage('');}}>Login</button>
          <button className={`rounded-md py-2 text-sm font-semibold ${mode === 'register' ? 'bg-white shadow' : 'text-slate-500'}`} onClick={() => {setMode('register');setMessage('');}}>Sign Up</button>
        </div>
        <form onSubmit={submit} className="space-y-4">
          {mode === 'register' && <Input label="Name" value={name} onChange={e => setName(e.target.value)} required placeholder="Your name" />}
          <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" />
          <Input label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} placeholder="At least 8 characters" />
          <Button type="submit" className="w-full">{mode === 'login' ? 'Login' : 'Create account'}</Button>
        </form>
        {message && <p role="status" className={`mt-4 text-sm ${error ? 'text-red-600' : 'text-green-700'}`}>{message}</p>}
        <div className="mt-5 text-center"><Badge>Week 1 scaffold</Badge></div>
      </section>
    </main>
    <Footer />
  </div>;
}
