import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  User as UserIcon, 
  Palette, 
  Volume2, 
  VolumeX, 
  Download, 
  Save 
} from 'lucide-react';
import { User } from '../types/chat';

interface SettingsProps {
  currentUser: User | null;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  onUpdateProfile: (fullName: string, bio: string) => void;
  messages: any;
}

export default function Settings({
  currentUser,
  theme,
  setTheme,
  onUpdateProfile,
  messages,
}: SettingsProps) {
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showSavedAlert, setShowSavedAlert] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(fullName, bio);
    setShowSavedAlert(true);
    setTimeout(() => setShowSavedAlert(false), 3000);
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(messages, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "omnichat_history.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="flex-1 bg-slate-950 text-slate-100 p-8 h-screen overflow-y-auto">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Settings Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-5">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <SettingsIcon className="h-6 w-6 text-violet-400" /> Account Settings
            </h1>
            <p className="text-sm text-slate-400 mt-1">Configure profile details and interface options.</p>
          </div>
        </div>

        {showSavedAlert && (
          <div className="p-3 bg-emerald-500/20 border border-emerald-500 text-emerald-400 rounded-lg text-xs font-semibold animate-fade-in">
            Success! Your settings have been updated.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Section 1: Profile */}
          <div className="md:col-span-1">
            <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <UserIcon className="h-4 w-4 text-violet-400" /> Profile Setup
            </h3>
            <p className="text-xs text-slate-500 mt-1">Update your presence details across the server.</p>
          </div>

          <div className="md:col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-violet-500 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Bio / Status</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-violet-500 text-sm resize-none"
                  placeholder="Tell your workspace buddies about you..."
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-violet-600/30 active:scale-95"
                >
                  <Save className="h-3.5 w-3.5" /> Save Profile
                </button>
              </div>
            </form>
          </div>

          {/* Section 2: Preferences */}
          <div className="md:col-span-1">
            <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <Palette className="h-4 w-4 text-violet-400" /> Display & Audio
            </h3>
            <p className="text-xs text-slate-500 mt-1">Adjust preferences for a customized experience.</p>
          </div>

          <div className="md:col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800/50 pb-4">
              <div>
                <h4 className="text-xs font-semibold text-slate-200">System Theme</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Toggle between Dark and Light background styles.</p>
              </div>
              <div className="flex items-center bg-slate-950 rounded-lg p-1 border border-slate-800">
                <button
                  onClick={() => setTheme('dark')}
                  className={`text-xs px-3 py-1 rounded-md font-semibold transition-colors ${
                    theme === 'dark' ? 'bg-violet-600/20 text-violet-400 border border-violet-500/20' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Dark
                </button>
                <button
                  onClick={() => setTheme('light')}
                  className={`text-xs px-3 py-1 rounded-md font-semibold transition-colors ${
                    theme === 'light' ? 'bg-violet-600/20 text-violet-400 border border-violet-500/20' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Light
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-semibold text-slate-200">Audible Alerts</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Enable sounds for incoming real-time DMs.</p>
              </div>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-lg transition-colors border ${
                  soundEnabled ? 'border-violet-500/30 text-violet-400 bg-violet-600/10' : 'border-slate-800 text-slate-500 bg-slate-950'
                }`}
              >
                {soundEnabled ? <Volume2 className="h-4.5 w-4.5" /> : <VolumeX className="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>

          {/* Section 3: Data Utility */}
          <div className="md:col-span-1">
            <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <Download className="h-4 w-4 text-violet-400" /> Export Tools
            </h3>
            <p className="text-xs text-slate-500 mt-1">Collect application backups or review databases.</p>
          </div>

          <div className="md:col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-6">
            <h4 className="text-xs font-semibold text-slate-200">Full Archive Download</h4>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              Clicking the button below will output all current active message records to a raw JSON file.
            </p>
            <button
              onClick={handleExportData}
              className="px-4 py-2 bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 text-xs font-semibold rounded-lg flex items-center gap-2 transition-all shadow"
            >
              <Download className="h-3.5 w-3.5 text-violet-400" /> Export JSON
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
