import React, { useState } from 'react';
import { MessageSquare, Shield, Zap, RefreshCw } from 'lucide-react';

const AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
];

interface LoginProps {
  onLogin: (username: string, fullName: string, avatar: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !fullName.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      onLogin(username, fullName, selectedAvatar);
      setIsSubmitting(false);
    }, 1000);
  };

  const randomizeAvatar = () => {
    const randId = Math.floor(Math.random() * 1000);
    setSelectedAvatar(`https://picsum.photos/150/150?random=${randId}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-[-20%] left-[-20%] w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md p-8 bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl relative z-10 mx-4">
        <div className="flex flex-col items-center mb-8">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30 mb-4 animate-pulse">
            <MessageSquare className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-violet-400 to-indigo-300 bg-clip-text text-transparent">
            OmniChat
          </h1>
          <p className="text-slate-400 text-sm mt-1">Join the full-stack real-time collaboration hub</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
              Full Name
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors shadow-inner"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
              Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. john_d"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors shadow-inner"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-slate-300 text-xs font-semibold uppercase tracking-wider">
                Select Avatar
              </label>
              <button
                type="button"
                onClick={randomizeAvatar}
                className="text-slate-400 hover:text-violet-400 text-xs flex items-center gap-1 transition-colors"
              >
                <RefreshCw className="h-3 w-3" /> Randomize
              </button>
            </div>

            <div className="flex justify-between mt-3">
              {AVATARS.map((av, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedAvatar(av)}
                  className={`relative rounded-full overflow-hidden border-2 transition-all duration-200 ${
                    selectedAvatar === av ? 'border-violet-500 scale-110 shadow-lg shadow-violet-500/40' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={av} alt="Avatar option" className="w-12 h-12 object-cover" />
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-violet-600/30 active:scale-[0.98] disabled:opacity-50"
          >
            {isSubmitting ? 'Connecting...' : 'Join Workspace'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800/50 flex justify-around text-center text-slate-500 text-xs">
          <div className="flex flex-col items-center gap-1">
            <Shield className="h-4 w-4 text-violet-400" />
            <span>Secure Chat</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Zap className="h-4 w-4 text-indigo-400" />
            <span>Realtime Engine</span>
          </div>
        </div>
      </div>
    </div>
  );
}
