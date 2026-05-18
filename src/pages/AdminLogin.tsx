import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useStore } from '../store/useStore';
import { Lock } from 'lucide-react';

export function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  
  const setAdminAuthenticated = useStore((state) => state.setAdminAuthenticated);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'Admin' && password === '123456789') {
      setAdminAuthenticated(true);
      setError(false);
      navigate('/admin/dashboard');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-md border border-cream-200">
        <div className="flex justify-center mb-6">
          <div className="bg-coffee-100 p-4 rounded-full text-coffee-700">
            <Lock size={32} />
          </div>
        </div>
        <h1 className="text-3xl font-serif text-center font-bold text-coffee-900 mb-8">Admin Access</h1>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-coffee-800 mb-2">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-coffee-400 text-coffee-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-coffee-800 mb-2">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-coffee-400 text-coffee-900"
            />
          </div>
          
          {error && (
            <p className="text-red-500 text-sm text-center">Invalid username or password.</p>
          )}

          <button
            type="submit"
            className="w-full py-4 bg-coffee-800 text-cream-50 rounded-xl font-bold flex items-center justify-center hover:bg-coffee-700 transition shadow-sm"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
