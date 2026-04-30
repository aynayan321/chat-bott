import { useChatState } from './hooks/useChatState';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';

export default function App() {
  const {
    currentUser,
    login,
    logout,
    activeView,
    setActiveView,
    selectedSession,
    setSelectedSession,
    users,
    channels,
    messages,
    sendMessage,
    addReaction,
    typingUsers,
    createChannel,
    theme,
    setTheme,
    pinnedMessages,
    togglePin,
    updateProfile,
  } = useChatState();

  if (!currentUser) {
    return <Login onLogin={login} />;
  }

  const sessionTypingUsers = typingUsers[selectedSession.id] || [];

  return (
    <div className={`flex h-screen overflow-hidden ${theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-slate-950 text-slate-100'}`}>
      <Sidebar
        currentUser={currentUser}
        activeView={activeView}
        setActiveView={setActiveView}
        selectedSession={selectedSession}
        setSelectedSession={setSelectedSession}
        users={users}
        channels={channels}
        typingUsers={typingUsers}
        onCreateChannel={createChannel}
        onLogout={logout}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {activeView === 'chat' && (
          <ChatWindow
            currentUser={currentUser}
            selectedSession={selectedSession}
            messages={messages[selectedSession.id] || []}
            users={users}
            typingUsers={sessionTypingUsers}
            pinnedMessages={pinnedMessages[selectedSession.id] || []}
            onSendMessage={sendMessage}
            onAddReaction={addReaction}
            onTogglePin={togglePin}
          />
        )}

        {activeView === 'dashboard' && (
          <Dashboard
            users={users}
            channels={channels}
            messages={messages}
          />
        )}

        {activeView === 'settings' && (
          <Settings
            currentUser={currentUser}
            theme={theme}
            setTheme={setTheme}
            onUpdateProfile={updateProfile}
            messages={messages}
          />
        )}
      </div>
    </div>
  );
}
