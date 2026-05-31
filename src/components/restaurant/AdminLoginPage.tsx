'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAppStore } from './store';

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'restaurant2024';

export default function AdminLoginPage() {
  const { loginAdmin, setRoute } = useAppStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate brief loading
    setTimeout(() => {
      if (username === ADMIN_USER && password === ADMIN_PASS) {
        loginAdmin(username, password);
        setRoute('admin');
      } else {
        setError('Ungültige Anmeldedaten. Bitte versuchen Sie es erneut.');
        setLoading(false);
      }
    }, 800);
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = '#e8622a';
    e.target.style.boxShadow = '0 0 0 3px rgba(232, 98, 42, 0.15)';
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = '#e8ddd3';
    e.target.style.boxShadow = 'none';
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4"
      style={{ backgroundColor: '#fdfaf6' }}
    >
      <motion.div
        className="w-full max-w-md rounded-2xl bg-white p-10"
        style={{ boxShadow: '0 4px 24px rgba(0, 0, 0, 0.08)' }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Logo */}
        <div className="flex flex-col items-center">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-full"
            style={{ backgroundColor: '#e8622a' }}
          >
            <span className="font-heading text-2xl font-bold text-white">S</span>
          </div>
          <h1
            className="mt-3 font-heading text-xl font-bold"
            style={{ color: '#6b4f3a' }}
          >
            Saffron Garden
          </h1>
        </div>

        {/* Heading */}
        <div className="mt-6 text-center">
          <h2 className="font-heading text-2xl font-bold" style={{ color: '#2d2416' }}>
            Admin Anmeldung
          </h2>
          <p className="mt-2 text-sm" style={{ color: '#7a6652' }}>
            Melden Sie sich an, um auf das Admin-Panel zuzugreifen
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {/* Username */}
          <div>
            <label
              htmlFor="username"
              className="mb-1.5 block text-sm font-medium"
              style={{ color: '#2d2416' }}
            >
              Benutzername
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-xl border py-3 px-4 text-sm outline-none transition-all duration-200"
              style={{
                borderColor: '#e8ddd3',
                color: '#2d2416',
                backgroundColor: '#ffffff',
              }}
              onFocus={handleFocus}
              onBlur={handleBlur}
              placeholder="Benutzername eingeben"
              autoComplete="username"
              disabled={loading}
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium"
              style={{ color: '#2d2416' }}
            >
              Passwort
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border py-3 px-4 text-sm outline-none transition-all duration-200"
              style={{
                borderColor: '#e8ddd3',
                color: '#2d2416',
                backgroundColor: '#ffffff',
              }}
              onFocus={handleFocus}
              onBlur={handleBlur}
              placeholder="Passwort eingeben"
              autoComplete="current-password"
              disabled={loading}
            />
          </div>

          {/* Error Message */}
          {error && (
            <motion.p
              className="rounded-lg px-3 py-2 text-sm font-medium"
              style={{ backgroundColor: '#fef2f2', color: '#dc2626' }}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {error}
            </motion.p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="btn-hover flex w-full items-center justify-center gap-2 rounded-[999px] py-3 font-heading text-base font-bold text-white transition-all disabled:opacity-70"
            style={{ backgroundColor: '#e8622a' }}
          >
            {loading ? (
              <>
                <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Anmelden…
              </>
            ) : (
              'Anmelden'
            )}
          </button>
        </form>

        {/* Credential Hint */}
        <p
          className="mt-6 text-center text-xs"
          style={{ color: '#7a6652' }}
        >
          Demo: admin / restaurant2024
        </p>

        {/* Back to site */}
        <div className="mt-4 text-center">
          <button
            onClick={() => setRoute('home')}
            className="text-xs transition-colors hover:underline"
            style={{ color: '#e8622a' }}
          >
            ← Zurück zur Website
          </button>
        </div>
      </motion.div>
    </div>
  );
}
