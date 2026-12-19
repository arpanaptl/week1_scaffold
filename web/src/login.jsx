
import React, { useState } from 'react';
import Button from './components/Button.jsx';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const styles = {
    page: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #e0e7ff, #f5f3ff, #dbeafe)',
      fontFamily: 'Arial, sans-serif',
      padding: '20px',
      boxSizing: 'border-box'
    },
    card: {
      width: '100%',
      maxWidth: '420px',
      background: '#fff',
      padding: '38px',
      borderRadius: '22px',
      boxShadow: '0 15px 45px rgba(40,50,100,0.12)',
      boxSizing: 'border-box'
    },
    input: {
      width: '100%',
      padding: '14px',
      marginTop: '8px',
      marginBottom: '18px',
      border: '1px solid #dce1eb',
      borderRadius: '9px',
      fontSize: '14px',
      boxSizing: 'border-box'
    },
    label: {
      fontSize: '13px',
      fontWeight: '600',
      color: '#374151'
    },
    primary: {
      width: '100%',
      padding: '14px',
      background: '#4f46e5',
      color: 'white',
      border: 'none',
      borderRadius: '9px',
      fontSize: '15px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop: '5px'
    }
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');

    if (!email || !password || (!isLogin && !name)) {
      setMessage('Please fill in all required fields.');
      return;
    }

    if (!isLogin && password.length < 8) {
      setMessage('Password must be at least 8 characters.');
      return;
    }

    setLoading(true);

    try {
      const endpoint = isLogin
        ? '/api/v1/auth/login'
        : '/api/v1/auth/register';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(
          isLogin ? { email, password } : { name, email, password }
        )
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong.');
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      setMessage(
        isLogin
          ? 'Login successful! Welcome back.'
          : 'Account created successfully!'
      );

    } catch (error) {
      setMessage(error.message || 'Unable to connect to server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            width: '52px',
            height: '52px',
            background: '#eef2ff',
            color: '#4f46e5',
            borderRadius: '15px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '25px',
            fontWeight: 'bold'
          }}>
            W
          </div>

          <h2 style={{ color: '#111827', marginBottom: '8px' }}>
            {isLogin ? 'Welcome Back!' : 'Create Your Account'}
          </h2>

          <p style={{ color: '#6b7280', fontSize: '14px' }}>
            {isLogin
              ? 'Please enter your details to sign in.'
              : 'Sign up to get started with us.'}
          </p>
        </div>

        <div style={{
          display: 'flex',
          background: '#f3f4f6',
          padding: '5px',
          borderRadius: '10px',
          marginBottom: '25px'
        }}>
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              setMessage('');
            }}
            style={{
              flex: 1,
              padding: '11px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              background: isLogin ? '#fff' : 'transparent',
              color: isLogin ? '#4f46e5' : '#6b7280',
              fontWeight: 'bold'
            }}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => {
              setIsLogin(false);
              setMessage('');
            }}
            style={{
              flex: 1,
              padding: '11px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              background: !isLogin ? '#fff' : 'transparent',
              color: !isLogin ? '#4f46e5' : '#6b7280',
              fontWeight: 'bold'
            }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <label style={styles.label}>Full Name</label>
              <input
                style={styles.input}
                placeholder="Enter your full name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </>
          )}

          <label style={styles.label}>Email Address</label>
          <input
            style={styles.input}
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          {isLogin && (
            <div style={{
              textAlign: 'right',
              marginTop: '-8px',
              marginBottom: '18px'
            }}>
              <span style={{
                color: '#4f46e5',
                fontSize: '13px'
              }}>
                Forgot Password?
              </span>
            </div>
          )}

          <Button
            type="submit"
            disabled={loading}
            style={{
              ...styles.primary,
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading
              ? 'Please wait...'
              : isLogin
                ? 'Login to Account'
                : 'Create Account'}
          </Button>
        </form>

        {message && (
          <p style={{
            textAlign: 'center',
            color:
              message.toLowerCase().includes('successful') ||
              message.toLowerCase().includes('created')
                ? '#15803d'
                : '#dc2626',
            fontSize: '13px',
            marginTop: '15px'
          }}>
            {message}
          </p>
        )}

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          margin: '23px 0',
          color: '#9ca3af',
          fontSize: '12px'
        }}>
          <div style={{
            flex: 1,
            height: '1px',
            background: '#e5e7eb'
          }} />
          OR CONTINUE WITH
          <div style={{
            flex: 1,
            height: '1px',
            background: '#e5e7eb'
          }} />
        </div>

        <button
          type="button"
          style={{
            width: '100%',
            padding: '13px',
            background: '#fff',
            border: '1px solid #dce1eb',
            borderRadius: '9px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px'
          }}
        >
          <span style={{
            fontWeight: 'bold',
            fontSize: '19px',
            color: '#4285F4'
          }}>
            G
          </span>
          Continue with Google
        </button>

        <p style={{
          textAlign: 'center',
          color: '#9ca3af',
          fontSize: '12px',
          marginTop: '25px'
        }}>
          By continuing, you agree to our Terms & Privacy Policy.
        </p>
      </div>
    </div>
  );
}

export default App;
