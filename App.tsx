
import React, { useState, useEffect, useMemo } from 'react';
import Layout from './components/Layout';
import CreatePost from './components/CreatePost';
import PostCard from './components/PostCard';
import { Post, Comment } from './types';
import { generateEmpatheticResponse, moderateAndCategorizePost } from './services/gemini';
import { Sparkles, Heart, ShieldAlert } from 'lucide-react';

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    userId: 'u1',
    userNickname: 'BlueBird99',
    avatarSeed: '1',
    content: "Lately I've been struggling with maladaptive daydreaming during classes. It feels like my brain just checks out for hours. Anyone else feel like they're living in two worlds?",
    timestamp: Date.now() - 3600000,
    category: 'Maladaptive Daydreaming',
    likes: 12,
    tags: ['daydreaming', 'focus', 'school'],
    comments: [
      { id: 'c1', userId: 'u2', userNickname: 'CloudSeeker', content: "Total same. It started in middle school for me.", timestamp: Date.now() - 1800000 }
    ]
  },
  {
    id: '2',
    userId: 'u3',
    userNickname: 'QuietSoul',
    avatarSeed: '2',
    content: "The social anxiety before going to parties is so real. I spend 3 hours thinking of all the ways I might embarrass myself. Gen Z life is exhausting sometimes.",
    timestamp: Date.now() - 7200000,
    category: 'Anxiety',
    likes: 45,
    tags: ['socialanxiety', 'overthinking', 'genz'],
    comments: []
  }
];

const NICKNAMES = ['HappySloth', 'NeonPanda', 'StarGazer', 'VelvetOwl', 'TealTiger', 'SwiftFox'];

type SortOption = 'Recent' | 'Liked' | 'Support';

function App() {
  const [userNickname, setUserNickname] = useState<string>('');
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('Recent');

  useEffect(() => {
    const savedNick = localStorage.getItem('talk_it_out_nick');
    if (savedNick) {
      setUserNickname(savedNick);
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (nickname: string) => {
    if (!nickname.trim()) return;
    setIsLoggingIn(true);
    setTimeout(() => {
      setUserNickname(nickname);
      setIsAuthenticated(true);
      setIsLoggingIn(false);
      localStorage.setItem('talk_it_out_nick', nickname);
    }, 300);
  };

  const generateRandomNick = () => {
    const random = NICKNAMES[Math.floor(Math.random() * NICKNAMES.length)];
    const num = Math.floor(Math.random() * 999);
    const newNick = `${random}${num}`;
    setUserNickname(newNick);
    return newNick;
  };

  const addNewPost = (content: string) => {
    const tempId = Math.random().toString(36).substr(2, 9);
    const newPost: Post = {
      id: tempId,
      userId: 'current-user',
      userNickname: userNickname || 'Anonymous',
      avatarSeed: 'current',
      content,
      timestamp: Date.now(),
      category: 'Support', // Default category for instant feel
      likes: 0,
      tags: [],
      comments: []
    };

    // 1. Update UI Instantly
    setPosts(prev => [newPost, ...prev]);

    // 2. Silent Background Processing
    (async () => {
      try {
        const analysis = await moderateAndCategorizePost(content);
        if (analysis && !analysis.isSafe) {
          setPosts(prev => prev.filter(p => p.id !== tempId));
          return;
        }

        if (analysis) {
          setPosts(prev => prev.map(p => 
            p.id === tempId ? { ...p, category: analysis.category, tags: analysis.suggestedTags } : p
          ));
        }

        const aiSupport = await generateEmpatheticResponse(content);
        const aiComment: Comment = {
          id: 'ai-' + Math.random(),
          userId: 'ai-helper',
          userNickname: 'Supportive Friend (AI)',
          content: aiSupport,
          timestamp: Date.now()
        };

        setPosts(prev => prev.map(p => 
          p.id === tempId ? { ...p, comments: [...p.comments, aiComment] } : p
        ));
      } catch (err) {
        console.warn("Silent processing error", err);
      }
    })();
  };

  const handleUpdatePost = (id: string, content: string, category: string, tags: string[]) => {
    setPosts(prev => prev.map(post => 
      post.id === id ? { ...post, content, category, tags } : post
    ));
  };

  const handleLike = (id: string) => {
    setPosts(prev => prev.map(post => 
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const handleComment = (postId: string, text: string) => {
    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      userId: 'current-user',
      userNickname: userNickname || 'Anonymous',
      content: text,
      timestamp: Date.now()
    };
    setPosts(prev => prev.map(p => 
      p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p
    ));
  };

  const sortedPosts = useMemo(() => {
    const p = [...posts];
    if (sortBy === 'Recent') return p.sort((a, b) => b.timestamp - a.timestamp);
    if (sortBy === 'Liked') return p.sort((a, b) => b.likes - a.likes);
    if (sortBy === 'Support') return p.sort((a, b) => a.comments.length - b.comments.length);
    return p;
  }, [posts, sortBy]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-500 rounded-2xl mb-6 shadow-lg shadow-teal-100">
              <Heart className="text-white w-8 h-8 fill-current" />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Talk it Out</h1>
            <p className="text-slate-500 text-sm">A safe, anonymous space for Gen Z to share and heal.</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Secret Nickname</label>
              <input 
                type="text" 
                placeholder="e.g. StarryDreamer"
                value={userNickname}
                onChange={(e) => setUserNickname(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin(userNickname)}
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 transition-all text-slate-800"
              />
              <button onClick={generateRandomNick} className="text-xs font-bold text-teal-600 hover:text-teal-700 px-1 flex items-center gap-1">
                <Sparkles size={12} /> Random name
              </button>
            </div>

            <button 
              onClick={() => handleLogin(userNickname)}
              disabled={isLoggingIn || !userNickname.trim()}
              className="w-full py-4 rounded-2xl bg-teal-500 text-white font-bold text-lg hover:bg-teal-600 disabled:bg-slate-200 transition-all shadow-lg shadow-teal-50"
            >
              {isLoggingIn ? 'Joining...' : 'Enter Anonymously'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Layout userNickname={userNickname}>
      <div className="bg-gradient-to-br from-teal-500 to-blue-600 rounded-3xl p-8 mb-8 text-white shadow-xl shadow-teal-50">
        <h2 className="text-3xl font-bold mb-2">Hey, {userNickname}! 👋</h2>
        <p className="text-teal-50 opacity-90">Your voice matters here. No judgment, just support.</p>
      </div>

      <CreatePost onPostCreated={addNewPost} userNickname={userNickname} />

      <div className="space-y-6 pb-20">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-slate-800">Community Stories</h3>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-600 outline-none hover:border-teal-300 transition-all"
          >
            <option value="Recent">Most Recent</option>
            <option value="Liked">Most Liked</option>
            <option value="Support">Support Needed</option>
          </select>
        </div>

        {sortedPosts.map(post => (
          <PostCard 
            key={post.id} 
            post={post} 
            onLike={handleLike} 
            onComment={handleComment}
            onUpdatePost={handleUpdatePost}
          />
        ))}
      </div>
    </Layout>
  );
}

export default App;
