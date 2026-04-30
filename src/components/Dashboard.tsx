import { 
  BarChart2, 
  MessageSquare, 
  Users, 
  Zap, 
  Activity,
  ArrowUpRight,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { User, Channel, Message } from '../types/chat';

interface DashboardProps {
  users: User[];
  channels: Channel[];
  messages: { [sessionId: string]: Message[] };
}

export default function Dashboard({ users, channels, messages }: DashboardProps) {
  // Aggregate statistics
  const totalChannels = channels.length;
  const totalUsers = users.length;
  
  let totalMessages = 0;
  const channelBreakdown: { [name: string]: number } = {};
  
  Object.entries(messages).forEach(([sessionId, msgs]) => {
    totalMessages += msgs.length;
    // Attempt to map sessionId to readable name
    const channel = channels.find(c => c.id === sessionId);
    const user = users.find(u => u.id === sessionId);
    const label = channel ? `#${channel.name}` : user ? `@${user.username}` : sessionId;
    channelBreakdown[label] = (channelBreakdown[label] || 0) + msgs.length;
  });

  // Most Active User
  const userMessageCounts: { [userId: string]: number } = {};
  Object.values(messages).forEach(msgs => {
    msgs.forEach(m => {
      userMessageCounts[m.senderId] = (userMessageCounts[m.senderId] || 0) + 1;
    });
  });

  let topUserId = '';
  let maxMsgs = -1;
  Object.entries(userMessageCounts).forEach(([uId, count]) => {
    if (count > maxMsgs) {
      maxMsgs = count;
      topUserId = uId;
    }
  });

  const topUser = users.find(u => u.id === topUserId) || users[0];

  return (
    <div className="flex-1 bg-slate-950 text-slate-100 p-8 h-screen overflow-y-auto">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Dashboard Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-5">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <BarChart2 className="h-6 w-6 text-violet-400" /> OmniChat Dashboard
            </h1>
            <p className="text-sm text-slate-400 mt-1">Real-time statistics of your workspace activity.</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-400">
            <Cpu className="h-4 w-4 animate-spin text-emerald-500" style={{ animationDuration: '3s' }} />
            System Live
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 relative overflow-hidden group">
            <div className="absolute top-[-10%] right-[-10%] w-24 h-24 bg-violet-600/10 rounded-full blur-2xl group-hover:bg-violet-600/20 transition-all" />
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Total Messages</span>
              <MessageSquare className="h-5 w-5 text-violet-400" />
            </div>
            <p className="text-3xl font-extrabold text-white mt-3">{totalMessages}</p>
            <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold mt-2">
              <ArrowUpRight className="h-3 w-3" /> 12% increase
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 relative overflow-hidden group">
            <div className="absolute top-[-10%] right-[-10%] w-24 h-24 bg-indigo-600/10 rounded-full blur-2xl group-hover:bg-indigo-600/20 transition-all" />
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Channels</span>
              <Users className="h-5 w-5 text-indigo-400" />
            </div>
            <p className="text-3xl font-extrabold text-white mt-3">{totalChannels}</p>
            <div className="flex items-center gap-1 text-[10px] text-indigo-400 font-semibold mt-2">
              All Public / Ready
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 relative overflow-hidden group">
            <div className="absolute top-[-10%] right-[-10%] w-24 h-24 bg-pink-600/10 rounded-full blur-2xl group-hover:bg-pink-600/20 transition-all" />
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Active Users</span>
              <Activity className="h-5 w-5 text-pink-400" />
            </div>
            <p className="text-3xl font-extrabold text-white mt-3">{totalUsers}</p>
            <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold mt-2">
              {users.filter(u => u.status === 'online').length} currently online
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 relative overflow-hidden group">
            <div className="absolute top-[-10%] right-[-10%] w-24 h-24 bg-amber-600/10 rounded-full blur-2xl group-hover:bg-amber-600/20 transition-all" />
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Most Active User</span>
              <TrendingUp className="h-5 w-5 text-amber-400" />
            </div>
            {topUser ? (
              <div className="flex items-center gap-2 mt-3">
                <img src={topUser.avatar} alt={topUser.fullName} className="w-8 h-8 rounded-full object-cover border border-amber-500/50" />
                <div className="overflow-hidden">
                  <p className="text-sm font-bold text-white truncate">{topUser.fullName}</p>
                  <p className="text-[10px] text-slate-400">{maxMsgs} messages</p>
                </div>
              </div>
            ) : (
              <p className="text-3xl font-extrabold text-white mt-3">0</p>
            )}
            <div className="flex items-center gap-1 text-[10px] text-amber-400 font-semibold mt-2">
              Leading the discussion
            </div>
          </div>
        </div>

        {/* Charts & Graphs Simulation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Channel Traffic Bar Chart */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 md:col-span-2">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-6">Channel Traffic breakdown</h3>
            <div className="space-y-4">
              {Object.entries(channelBreakdown).map(([label, count]) => {
                const percentage = Math.min(100, Math.max(8, (count / (totalMessages || 1)) * 100));
                return (
                  <div key={label} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-200">{label}</span>
                      <span className="text-slate-400">{count} msgs</span>
                    </div>
                    <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
                      <div 
                        className="bg-gradient-to-r from-violet-600 to-indigo-500 h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Connected Users Activity List */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Workspace Roster</h3>
            <div className="space-y-3 overflow-y-auto max-h-[300px] pr-2">
              {users.map((u) => (
                <div key={u.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800/50">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img src={u.avatar} alt={u.fullName} className="w-8 h-8 rounded-full object-cover" />
                      <div className={`absolute bottom-0 right-0 w-2 h-2 rounded-full border border-slate-950 ${
                        u.status === 'online' ? 'bg-emerald-500' : u.status === 'idle' ? 'bg-amber-500' : 'bg-slate-500'
                      }`} />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">{u.fullName}</h4>
                      <p className="text-[10px] text-slate-500 truncate w-32">@{u.username}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
                    u.role === 'admin' ? 'bg-violet-500/10 text-violet-400 border border-violet-500/30' :
                    u.role === 'bot' ? 'bg-pink-500/10 text-pink-400 border border-pink-500/30' :
                    'bg-slate-800 text-slate-400 border border-slate-700/30'
                  }`}>
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Features */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">Diagnostic Tools</h3>
          <p className="text-slate-400 text-xs mb-4">Simulate internal backend webhooks or server tests for continuous testing.</p>
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => { alert('Triggered background system heartbeat simulation.'); }}
              className="px-4 py-2 bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all shadow"
            >
              <Zap className="h-3.5 w-3.5 text-violet-400" /> Heartbeat
            </button>
            <button 
              onClick={() => { alert('Re-fetching mock data stream: complete.'); }}
              className="px-4 py-2 bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all shadow"
            >
              <Activity className="h-3.5 w-3.5 text-emerald-400" /> Ping WS Server
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
