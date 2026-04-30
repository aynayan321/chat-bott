import { useState, useEffect, useCallback } from 'react';
import { User, Message, Channel, ChatSession } from '../types/chat';
import confetti from 'canvas-confetti';

const INITIAL_USERS: User[] = [
  { id: 'user_1', username: 'sarah_j', fullName: 'Sarah Jenkins', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', status: 'online', bio: 'Tech Lead | Coffee Addict | TypeScript Fan', role: 'admin' },
  { id: 'user_2', username: 'gamer_max', fullName: 'Max Power', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', status: 'idle', bio: 'Living one respawn at a time. 🎮', role: 'user' },
  { id: 'user_3', username: 'fit_leo', fullName: 'Leo Coach', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150', status: 'online', bio: 'Fitness coach. Never skip leg day! 💪', role: 'user' },
  { id: 'user_4', username: 'joke_bot', fullName: 'HaHa Bot', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150', status: 'online', bio: 'Beep boop. I tell bad dad jokes.', role: 'bot' },
  { id: 'user_5', username: 'nova_ai', fullName: 'Nova AI', avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150', status: 'online', bio: 'Intelligent conversationalist.', role: 'bot' },
];

const INITIAL_CHANNELS: Channel[] = [
  { id: 'chan_general', name: 'general', description: 'Company-wide announcements and chatter.', type: 'public', membersCount: 5, unreadCount: 0 },
  { id: 'chan_tech', name: 'tech-talk', description: 'Deep dives into code and infrastructure.', type: 'public', membersCount: 3, unreadCount: 2 },
  { id: 'chan_gaming', name: 'gaming-hub', description: 'What are you playing this weekend?', type: 'public', membersCount: 4, unreadCount: 0 },
  { id: 'chan_random', name: 'random', description: 'Fun links, off-topic stuff, and memes.', type: 'public', membersCount: 5, unreadCount: 0 },
];

const INITIAL_MESSAGES: { [sessionId: string]: Message[] } = {
  chan_general: [
    { id: 'msg_1', senderId: 'user_1', content: 'Welcome to the OmniChat workstation!', timestamp: new Date(Date.now() - 3600000 * 4).toISOString(), type: 'text', readReceipt: 'read' },
    { id: 'msg_2', senderId: 'user_2', content: 'Hyped to be here. Check out the custom dashboard!', timestamp: new Date(Date.now() - 3600000 * 3.5).toISOString(), type: 'text', readReceipt: 'read' },
  ],
  chan_tech: [
    { id: 'msg_3', senderId: 'user_1', content: 'Has anyone tested the new React 19 server components?', timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), type: 'text', readReceipt: 'read' },
    { id: 'msg_4', senderId: 'user_5', content: 'I can provide an overview of React 19 updates if you type `/ai react19`.', timestamp: new Date(Date.now() - 3600000 * 1.8).toISOString(), type: 'text', readReceipt: 'read' },
  ],
  user_1: [
    { id: 'msg_dm_1', senderId: 'user_1', content: 'Hey there! Let me know if you need any admin help.', timestamp: new Date(Date.now() - 3600000 * 5).toISOString(), type: 'text', readReceipt: 'read' },
  ],
};

const JOKES = [
  "Why don't scientists trust atoms? Because they make up everything!",
  "What do you call a fake noodle? An impasta.",
  "How does a penguin build its house? Igloos it together.",
  "Why did the scarecrow win an award? Because he was outstanding in his field!",
  "What do you call a bear with no teeth? A gummy bear.",
];

export function useChatState() {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('omnichat_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeView, setActiveView] = useState<'chat' | 'dashboard' | 'settings'>('chat');
  const [selectedSession, setSelectedSession] = useState<ChatSession>({
    id: 'chan_general',
    type: 'channel',
    name: 'general',
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('omnichat_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [channels, setChannels] = useState<Channel[]>(() => {
    const saved = localStorage.getItem('omnichat_channels');
    return saved ? JSON.parse(saved) : INITIAL_CHANNELS;
  });

  const [messages, setMessages] = useState<{ [sessionId: string]: Message[] }>(() => {
    const saved = localStorage.getItem('omnichat_messages');
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [typingUsers, setTypingUsers] = useState<{ [sessionId: string]: string[] }>({});
  const [pinnedMessages, setPinnedMessages] = useState<{ [sessionId: string]: string[] }>({});
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Save changes to LocalStorage
  useEffect(() => {
    if (currentUser) localStorage.setItem('omnichat_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('omnichat_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('omnichat_channels', JSON.stringify(channels));
  }, [channels]);

  useEffect(() => {
    localStorage.setItem('omnichat_messages', JSON.stringify(messages));
  }, [messages]);

  // Login
  const login = useCallback((username: string, fullName: string, avatar: string) => {
    const newUser: User = {
      id: 'user_current',
      username: username.toLowerCase().replace(/\s+/g, '_'),
      fullName,
      avatar: avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      status: 'online',
      bio: 'Full Stack Engineer exploring OmniChat.',
      role: 'user',
    };
    setCurrentUser(newUser);
    // Add to users if not present
    setUsers(prev => [...prev.filter(u => u.id !== 'user_current'), newUser]);
  }, []);

  // Logout
  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('omnichat_user');
  }, []);

  // Send Message
  const sendMessage = useCallback((content: string, type: 'text' | 'image' | 'voice' = 'text', fileUrl?: string, fileName?: string) => {
    if (!currentUser) return;

    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      content,
      timestamp: new Date().toISOString(),
      type,
      readReceipt: 'sent',
      fileUrl,
      fileName,
    };

    setMessages(prev => {
      const sessionMsgs = prev[selectedSession.id] || [];
      return {
        ...prev,
        [selectedSession.id]: [...sessionMsgs, newMessage],
      };
    });

    // Handle commands
    if (content.startsWith('/')) {
      handleCommand(content);
    } else {
      // Trigger Bot response if DM or certain triggers
      triggerAutoReply(content);
    }
  }, [currentUser, selectedSession]);

  // Add reaction
  const addReaction = useCallback((messageId: string, emoji: string) => {
    if (!currentUser) return;
    setMessages(prev => {
      const sessionMsgs = prev[selectedSession.id] || [];
      return {
        ...prev,
        [selectedSession.id]: sessionMsgs.map(m => {
          if (m.id !== messageId) return m;
          const reactions = { ...(m.reactions || {}) };
          const usersReacted = reactions[emoji] || [];
          if (usersReacted.includes(currentUser.id)) {
            reactions[emoji] = usersReacted.filter(id => id !== currentUser.id);
          } else {
            reactions[emoji] = [...usersReacted, currentUser.id];
          }
          return { ...m, reactions };
        }),
      };
    });
  }, [currentUser, selectedSession]);

  // Toggle Pin Message
  const togglePin = useCallback((messageId: string) => {
    setPinnedMessages(prev => {
      const pinned = prev[selectedSession.id] || [];
      if (pinned.includes(messageId)) {
        return { ...prev, [selectedSession.id]: pinned.filter(id => id !== messageId) };
      }
      return { ...prev, [selectedSession.id]: [...pinned, messageId] };
    });
  }, [selectedSession]);

  // Handle Commands
  const handleCommand = (cmd: string) => {
    const parts = cmd.split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');

    let botReply = '';
    let isConfetti = false;

    switch (command) {
      case '/help':
        botReply = 'Commands list: \n`/help` - Show this \n`/joke` - Get a dad joke \n`/clear` - Clear chat history \n`/confetti` - Celebrate \n`/ai [prompt]` - Ask Nova AI';
        break;
      case '/joke':
        botReply = JOKES[Math.floor(Math.random() * JOKES.length)];
        break;
      case '/clear':
        setMessages(prev => ({ ...prev, [selectedSession.id]: [] }));
        return;
      case '/confetti':
        confetti();
        botReply = 'Let\'s celebrate! 🎉';
        isConfetti = true;
        break;
      case '/ai':
        botReply = `[Nova AI] Processing "${args}": According to my simulation, OmniChat is looking fantastic.`;
        break;
      default:
        botReply = `Unknown command "${command}". Type \`/help\` for choices.`;
    }

    setTimeout(() => {
      if (isConfetti) confetti();
      const botMsg: Message = {
        id: `msg_bot_${Date.now()}`,
        senderId: 'user_5', // Nova AI
        content: botReply,
        timestamp: new Date().toISOString(),
        type: 'text',
        readReceipt: 'read',
      };
      setMessages(prev => ({
        ...prev,
        [selectedSession.id]: [...(prev[selectedSession.id] || []), botMsg],
      }));
    }, 1000);
  };

  // Bot Auto Reply Simulation
  const triggerAutoReply = (userMessage: string) => {
    if (selectedSession.type === 'dm') {
      const recipientId = selectedSession.id;
      const recipient = users.find(u => u.id === recipientId);

      if (!recipient || recipient.role === 'admin') return;

      // Start typing indicator
      setTypingUsers(prev => {
        const sessionTyping = prev[selectedSession.id] || [];
        return { ...prev, [selectedSession.id]: [...sessionTyping, recipientId] };
      });

      setTimeout(() => {
        let replyText = '';
        if (recipientId === 'user_4') { // Joke bot
          replyText = JOKES[Math.floor(Math.random() * JOKES.length)];
        } else if (recipientId === 'user_2') { // Gamer
          replyText = `That sounds epic. GG! Let's play some battle royale later.`;
        } else if (recipientId === 'user_3') { // Fitness
          replyText = `Remember to maintain a proper posture while typing! Keep your core engaged! 🏋️‍♀️`;
        } else {
          replyText = `Thanks for your message! I'm around. "${userMessage.substring(0, 30)}..." - truly fascinating stuff.`;
        }

        const replyMsg: Message = {
          id: `msg_bot_${Date.now()}`,
          senderId: recipientId,
          content: replyText,
          timestamp: new Date().toISOString(),
          type: 'text',
          readReceipt: 'read',
        };

        setMessages(prev => ({
          ...prev,
          [selectedSession.id]: [...(prev[selectedSession.id] || []), replyMsg],
        }));

        setTypingUsers(prev => {
          const sessionTyping = prev[selectedSession.id] || [];
          return { ...prev, [selectedSession.id]: sessionTyping.filter(id => id !== recipientId) };
        });
      }, 2500);
    } else {
      // In channel, maybe bot responds to keywords
      if (userMessage.toLowerCase().includes('react')) {
        setTimeout(() => {
          const botMsg: Message = {
            id: `msg_bot_${Date.now()}`,
            senderId: 'user_5', // Nova AI
            content: 'React mentioned! Check out hooks and functional styling for full-stack vibes.',
            timestamp: new Date().toISOString(),
            type: 'text',
            readReceipt: 'read',
          };
          setMessages(prev => ({
            ...prev,
            [selectedSession.id]: [...(prev[selectedSession.id] || []), botMsg],
          }));
        }, 3000);
      }
    }
  };

  const createChannel = useCallback((name: string, description: string) => {
    const newChan: Channel = {
      id: `chan_${Date.now()}`,
      name: name.toLowerCase().replace(/\s+/g, '-'),
      description,
      type: 'public',
      membersCount: 1,
      unreadCount: 0,
    };
    setChannels(prev => [...prev, newChan]);
    setSelectedSession({ id: newChan.id, type: 'channel', name: newChan.name });
  }, []);

  const updateProfile = useCallback((fullName: string, bio: string) => {
    if (!currentUser) return;
    const updated = { ...currentUser, fullName, bio };
    setCurrentUser(updated);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updated : u));
  }, [currentUser]);

  return {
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
  };
}
