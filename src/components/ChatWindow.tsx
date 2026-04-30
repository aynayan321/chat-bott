import React, { useState, useEffect, useRef } from 'react';
import { 
  Hash, 
  Send, 
  Smile, 
  Image, 
  Mic, 
  Search, 
  Pin, 
  CheckCheck, 
  Sparkles, 
  Paperclip,
  Bookmark
} from 'lucide-react';
import { User, Message, ChatSession } from '../types/chat';

interface ChatWindowProps {
  currentUser: User | null;
  selectedSession: ChatSession;
  messages: Message[];
  users: User[];
  typingUsers: string[];
  pinnedMessages: string[];
  onSendMessage: (content: string, type: 'text' | 'image' | 'voice', fileUrl?: string, fileName?: string) => void;
  onAddReaction: (messageId: string, emoji: string) => void;
  onTogglePin: (messageId: string) => void;
}

const EMOJI_PALETTE = ['👍', '❤️', '😂', '🔥', '🎉', '🚀', '👀'];

export default function ChatWindow({
  currentUser,
  selectedSession,
  messages,
  users,
  typingUsers,
  pinnedMessages,
  onSendMessage,
  onAddReaction,
  onTogglePin,
}: ChatWindowProps) {
  const [inputMessage, setInputMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showPinnedOnly, setShowPinnedOnly] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, selectedSession.id]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    onSendMessage(inputMessage, 'text');
    setInputMessage('');
    setShowEmojiPicker(false);
  };

  const handleImageSend = () => {
    const randId = Math.floor(Math.random() * 1000);
    const mockUrls = [
      'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=500',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500'
    ];
    const pickUrl = mockUrls[randId % mockUrls.length];
    onSendMessage('Shared an image', 'image', pickUrl, `screenshot_${randId}.jpg`);
  };

  const handleVoiceSend = () => {
    if (!isRecording) {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        onSendMessage('Audio message (0:04)', 'voice');
      }, 3000);
    }
  };

  const getUserDetails = (userId: string) => {
    return users.find(u => u.id === userId) || {
      fullName: 'Unknown User',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      role: 'user',
    };
  };

  const filteredMessages = messages.filter(m => {
    const matchesSearch = m.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPinned = showPinnedOnly ? pinnedMessages.includes(m.id) : true;
    return matchesSearch && matchesPinned;
  });

  return (
    <div className="flex-1 flex flex-col bg-slate-900 text-slate-100 h-screen relative">
      {/* Chat Header */}
      <div className="h-16 border-b border-slate-800 px-6 flex items-center justify-between bg-slate-900/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          {selectedSession.type === 'channel' ? (
            <div className="h-9 w-9 rounded-lg bg-slate-800 flex items-center justify-center">
              <Hash className="h-5 w-5 text-violet-400" />
            </div>
          ) : (
            <img src={selectedSession.avatar} alt={selectedSession.name} className="w-9 h-9 rounded-full object-cover border border-slate-800" />
          )}
          <div>
            <h3 className="font-semibold text-white text-sm flex items-center gap-2">
              {selectedSession.type === 'channel' ? `#${selectedSession.name}` : selectedSession.name}
              {selectedSession.status === 'online' && <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />}
            </h3>
            <p className="text-xs text-slate-400">
              {selectedSession.type === 'channel' 
                ? 'Discussion space' 
                : selectedSession.status === 'idle' ? 'Away' : 'Active now'}
            </p>
          </div>
        </div>

        {/* Header Tools */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowPinnedOnly(!showPinnedOnly)}
            className={`p-2 rounded-lg transition-colors ${showPinnedOnly ? 'bg-amber-500/10 text-amber-500' : 'text-slate-400 hover:text-slate-200'}`}
            title="Pinned Messages"
          >
            <Bookmark className="h-4.5 w-4.5" />
          </button>

          {showSearch ? (
            <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs">
              <Search className="h-3.5 w-3.5 text-slate-500 mr-2" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-white focus:outline-none w-32 md:w-48"
              />
              <button 
                onClick={() => { setShowSearch(false); setSearchQuery(''); }}
                className="text-slate-500 hover:text-slate-300 ml-1 text-[10px]"
              >
                ✕
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setShowSearch(true)}
              className="p-2 text-slate-400 hover:text-slate-200 rounded-lg transition-colors"
            >
              <Search className="h-4.5 w-4.5" />
            </button>
          )}
        </div>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {filteredMessages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-2">
            <Sparkles className="h-10 w-10 text-slate-700 animate-pulse" />
            <p className="text-sm">No messages match your view</p>
            <p className="text-xs text-slate-600">Start sending the first one below!</p>
          </div>
        ) : (
          filteredMessages.map((msg) => {
            const isMe = msg.senderId === currentUser?.id;
            const sender = getUserDetails(msg.senderId);
            const isPinned = pinnedMessages.includes(msg.id);

            return (
              <div key={msg.id} className={`flex gap-3 group relative ${isMe ? 'flex-row-reverse' : ''}`}>
                {/* Avatar */}
                <img 
                  src={sender.avatar} 
                  alt={sender.fullName} 
                  className="w-10 h-10 rounded-full object-cover mt-0.5 shadow border border-slate-800" 
                />

                <div className={`flex flex-col max-w-[70%] ${isMe ? 'items-end' : 'items-start'}`}>
                  {/* Name & Time */}
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-slate-300">{sender.fullName}</span>
                    <span className="text-[10px] text-slate-500">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {isPinned && <Pin className="h-3 w-3 text-amber-500" />}
                  </div>

                  {/* Bubble Content */}
                  <div 
                    className={`rounded-2xl px-4 py-2.5 text-sm shadow-md transition-all ${
                      isMe 
                        ? 'bg-violet-600 text-white rounded-br-none' 
                        : 'bg-slate-800 text-slate-100 rounded-bl-none border border-slate-700/50'
                    }`}
                  >
                    {msg.type === 'text' && (
                      <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                    )}

                    {msg.type === 'image' && (
                      <div className="space-y-1">
                        <img 
                          src={msg.fileUrl} 
                          alt="Attachment" 
                          className="rounded-lg max-w-full max-h-60 object-cover mt-1 border border-slate-700 shadow-inner" 
                        />
                        {msg.fileName && <p className="text-[10px] opacity-60 flex items-center gap-1"><Paperclip className="h-3 w-3" /> {msg.fileName}</p>}
                      </div>
                    )}

                    {msg.type === 'voice' && (
                      <div className="flex items-center gap-3 py-1">
                        <div className="h-8 w-8 rounded-full bg-slate-900/40 flex items-center justify-center animate-pulse">
                          <Mic className="h-4 w-4 text-violet-400" />
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <div className="w-32 bg-slate-600 h-1.5 rounded-full overflow-hidden">
                            <div className="w-1/3 bg-violet-400 h-full" />
                          </div>
                          <span className="text-[10px] opacity-60">0:04</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Read Receipt & Reactions */}
                  <div className="flex items-center gap-2 mt-1.5">
                    {/* Reactions Display */}
                    {msg.reactions && Object.entries(msg.reactions).map(([emoji, userIds]) => {
                      if (!userIds || userIds.length === 0) return null;
                      const hasReacted = userIds.includes(currentUser?.id || '');
                      return (
                        <button
                          key={emoji}
                          onClick={() => onAddReaction(msg.id, emoji)}
                          className={`flex items-center gap-1 px-1.5 py-0.5 rounded-full text-xs border ${
                            hasReacted 
                              ? 'bg-violet-500/20 border-violet-500 text-violet-400 font-semibold' 
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <span>{emoji}</span>
                          <span>{userIds.length}</span>
                        </button>
                      );
                    })}

                    {isMe && (
                      <CheckCheck className={`h-3.5 w-3.5 ${msg.readReceipt === 'read' ? 'text-violet-400' : 'text-slate-500'}`} />
                    )}
                  </div>

                  {/* Message Actions Popup on Hover */}
                  <div className={`absolute top-0 opacity-0 group-hover:opacity-100 flex items-center bg-slate-950 border border-slate-800 rounded-lg shadow-xl z-20 transition-opacity ${isMe ? 'right-12' : 'left-12'}`}>
                    {EMOJI_PALETTE.map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => onAddReaction(msg.id, emoji)}
                        className="p-1.5 hover:bg-slate-900 text-sm transition-colors"
                      >
                        {emoji}
                      </button>
                    ))}
                    <button
                      onClick={() => onTogglePin(msg.id)}
                      className={`p-1.5 hover:bg-slate-900 border-l border-slate-800 transition-colors ${isPinned ? 'text-amber-500' : 'text-slate-400 hover:text-amber-400'}`}
                      title={isPinned ? 'Unpin message' : 'Pin message'}
                    >
                      <Pin className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}

        {/* Typing Indicators */}
        {typingUsers.length > 0 && (
          <div className="flex items-center gap-2 text-xs text-slate-400 animate-pulse">
            <div className="flex space-x-1">
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <span>someone is typing...</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Bar */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/60 backdrop-blur-md sticky bottom-0">
        <form onSubmit={handleSend} className="flex items-center gap-2 max-w-4xl mx-auto relative">
          
          {/* Action Tools */}
          <div className="flex items-center gap-1">
            <button 
              type="button" 
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className={`p-2 rounded-lg transition-colors ${showEmojiPicker ? 'text-violet-400 bg-violet-500/10' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
              title="Insert Emoji"
            >
              <Smile className="h-5 w-5" />
            </button>
            <button 
              type="button" 
              onClick={handleImageSend}
              className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-900 rounded-lg transition-colors"
              title="Send Mock Image"
            >
              <Image className="h-5 w-5" />
            </button>
            <button 
              type="button" 
              onClick={handleVoiceSend}
              className={`p-2 rounded-lg transition-colors ${isRecording ? 'text-red-500 bg-red-500/10 animate-ping' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
              title="Send Voice Note"
            >
              <Mic className="h-5 w-5" />
            </button>
          </div>

          {/* Text Area */}
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={`Type a message in ${selectedSession.type === 'channel' ? '#' + selectedSession.name : selectedSession.name} (or type /help)...`}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 shadow-inner"
          />

          <button 
            type="submit"
            className="p-3 bg-violet-600 hover:bg-violet-500 text-white rounded-xl shadow-lg shadow-violet-600/30 active:scale-95 transition-all"
          >
            <Send className="h-4.5 w-4.5" />
          </button>

          {/* Emoji Picker Popover */}
          {showEmojiPicker && (
            <div className="absolute bottom-16 left-2 bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-2xl z-30 flex flex-wrap gap-2 max-w-xs">
              {['👍', '❤️', '😂', '🔥', '🎉', '🚀', '👀', '💯', '👋', '💻', '💡', '🌟', '🍿', '🎧'].map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => { setInputMessage(prev => prev + emoji); }}
                  className="text-lg p-2 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </form>

        <div className="text-[10px] text-slate-600 text-center mt-2 max-w-4xl mx-auto flex justify-center gap-4">
          <span>Commands: <b>/joke</b>, <b>/confetti</b>, <b>/clear</b>, <b>/ai [ask]</b></span>
        </div>
      </div>
    </div>
  );
}
