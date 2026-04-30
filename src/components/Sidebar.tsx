import { useState } from 'react';
import { 
  Hash, 
  MessageSquare, 
  BarChart2, 
  Settings, 
  LogOut, 
  Plus 
} from 'lucide-react';
import { User, Channel, ChatSession } from '../types/chat';

interface SidebarProps {
  currentUser: User | null;
  activeView: 'chat' | 'dashboard' | 'settings';
  setActiveView: (view: 'chat' | 'dashboard' | 'settings') => void;
  selectedSession: ChatSession;
  setSelectedSession: (session: ChatSession) => void;
  users: User[];
  channels: Channel[];
  typingUsers: { [sessionId: string]: string[] };
  onCreateChannel: (name: string, description: string) => void;
  onLogout: () => void;
}

export default function Sidebar({
  currentUser,
  activeView,
  setActiveView,
  selectedSession,
  setSelectedSession,
  users,
  channels,
  typingUsers,
  onCreateChannel,
  onLogout,
}: SidebarProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newChanName, setNewChanName] = useState('');
  const [newChanDesc, setNewChanDesc] = useState('');

  const handleCreateChannelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChanName.trim()) return;
    onCreateChannel(newChanName, newChanDesc);
    setNewChanName('');
    setNewChanDesc('');
    setIsModalOpen(false);
  };

  const directMessageBuddies = users.filter(u => u.id !== currentUser?.id);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-emerald-500';
      case 'idle': return 'bg-amber-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="w-64 flex flex-col h-screen bg-slate-950 border-r border-slate-800 text-slate-300">
      {/* Workspace Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow">
            <MessageSquare className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-white text-md tracking-wide">OmniChat</span>
        </div>
      </div>

      {/* Main View Navigation */}
      <div className="px-3 py-4 space-y-1">
        <button
          onClick={() => setActiveView('chat')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeView === 'chat' ? 'bg-violet-600/20 text-violet-400 font-semibold' : 'hover:bg-slate-900 text-slate-400'
          }`}
        >
          <MessageSquare className="h-4 w-4" />
          <span>Messaging</span>
        </button>

        <button
          onClick={() => setActiveView('dashboard')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeView === 'dashboard' ? 'bg-violet-600/20 text-violet-400 font-semibold' : 'hover:bg-slate-900 text-slate-400'
          }`}
        >
          <BarChart2 className="h-4 w-4" />
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => setActiveView('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeView === 'settings' ? 'bg-violet-600/20 text-violet-400 font-semibold' : 'hover:bg-slate-900 text-slate-400'
          }`}
        >
          <Settings className="h-4 w-4" />
          <span>Settings</span>
        </button>
      </div>

      {/* Conditional Sidebar Lists for Chat View */}
      {activeView === 'chat' && (
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-6">
          {/* Channels Section */}
          <div>
            <div className="flex items-center justify-between px-2 mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Channels</span>
              <button
                onClick={() => setIsModalOpen(true)}
                className="p-1 hover:bg-slate-900 rounded-md text-slate-400 hover:text-white transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-0.5">
              {channels.map((chan) => {
                const isSelected = selectedSession.id === chan.id;
                return (
                  <button
                    key={chan.id}
                    onClick={() => setSelectedSession({ id: chan.id, type: 'channel', name: chan.name })}
                    className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      isSelected ? 'bg-slate-900 text-white font-medium' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                  >
                    <Hash className={`h-4 w-4 ${isSelected ? 'text-violet-400' : 'text-slate-500'}`} />
                    <span className="truncate">{chan.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Messages Section */}
          <div>
            <div className="px-2 mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Direct Messages</span>
            </div>

            <div className="space-y-0.5">
              {directMessageBuddies.map((buddy) => {
                const isSelected = selectedSession.id === buddy.id;
                const typing = typingUsers[buddy.id]?.length > 0;

                return (
                  <button
                    key={buddy.id}
                    onClick={() => setSelectedSession({ id: buddy.id, type: 'dm', name: buddy.fullName, avatar: buddy.avatar, status: buddy.status })}
                    className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      isSelected ? 'bg-slate-900 text-white font-medium' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                  >
                    <div className="relative">
                      <img src={buddy.avatar} alt={buddy.fullName} className="w-6 h-6 rounded-full object-cover" />
                      <div className={`absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full border border-slate-950 ${getStatusColor(buddy.status)}`} />
                    </div>
                    <div className="flex-1 text-left truncate">
                      <span className="block truncate">{buddy.fullName}</span>
                      {typing ? (
                        <span className="block text-[10px] text-violet-400 animate-pulse">Typing...</span>
                      ) : (
                        <span className="block text-[10px] text-slate-500 truncate">{buddy.bio}</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Fallback space filler if not in chat view */}
      {activeView !== 'chat' && <div className="flex-1" />}

      {/* User Footer Profile */}
      {currentUser && (
        <div className="p-4 border-t border-slate-800 bg-slate-900/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={currentUser.avatar} alt={currentUser.fullName} className="w-9 h-9 rounded-full object-cover border border-violet-500" />
            <div className="overflow-hidden">
              <h4 className="text-sm font-semibold text-white truncate">{currentUser.fullName}</h4>
              <p className="text-xs text-slate-500 truncate">@{currentUser.username}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            title="Logout"
            className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Create Channel Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Create a New Channel</h3>
            <form onSubmit={handleCreateChannelSubmit} className="space-y-4">
              <div>
                <label className="block text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. dev-resources"
                  value={newChanName}
                  onChange={(e) => setNewChanName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-violet-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">Description (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Awesome tutorials"
                  value={newChanDesc}
                  onChange={(e) => setNewChanDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-violet-500 text-sm"
                />
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white rounded-lg transition-colors shadow-lg shadow-violet-600/30"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
