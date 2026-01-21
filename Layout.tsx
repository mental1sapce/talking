
import React from 'react';
import { Heart, Home, Search, MessageCircle, Bell, User as UserIcon, LifeBuoy } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  userNickname: string;
}

const Layout: React.FC<LayoutProps> = ({ children, userNickname }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-teal-500 p-2 rounded-xl">
              <Heart className="text-white w-6 h-6 fill-current" />
            </div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Talk it Out</h1>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-slate-500 font-medium">
            <button className="flex items-center gap-1 hover:text-teal-600 transition-colors">
              <Home size={20} /> Home
            </button>
            <button className="flex items-center gap-1 hover:text-teal-600 transition-colors">
              <Search size={20} /> Discover
            </button>
            <button className="flex items-center gap-1 hover:text-teal-600 transition-colors">
              <LifeBuoy size={20} /> Resources
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-all">
              <Bell size={22} />
            </button>
            <div className="flex items-center gap-2 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-800">{userNickname || 'Anonymous'}</p>
                <p className="text-xs text-slate-400">Anonymous Mode</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white font-bold">
                {userNickname?.charAt(0).toUpperCase() || '?'}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl mx-auto w-full flex flex-col md:flex-row gap-6 p-4 md:py-8">
        <aside className="hidden lg:flex flex-col gap-6 w-64 shrink-0">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4">Quick Links</h3>
            <ul className="space-y-4">
              <li><button className="flex items-center gap-3 text-slate-600 hover:text-teal-600 w-full text-left transition-colors font-medium"><Home size={18}/> Feed</button></li>
              <li><button className="flex items-center gap-3 text-slate-600 hover:text-teal-600 w-full text-left transition-colors font-medium"><Search size={18}/> Explore Tags</button></li>
              <li><button className="flex items-center gap-3 text-slate-600 hover:text-teal-600 w-full text-left transition-colors font-medium"><MessageCircle size={18}/> My Posts</button></li>
              <li><button className="flex items-center gap-3 text-slate-600 hover:text-teal-600 w-full text-left transition-colors font-medium"><UserIcon size={18}/> Profile Settings</button></li>
            </ul>
          </div>

          <div className="bg-teal-600 p-6 rounded-2xl shadow-lg shadow-teal-100 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold text-lg mb-2">Need Help?</h3>
              <p className="text-teal-100 text-sm mb-4">You're never alone. Talk to a professional anytime.</p>
              <button className="bg-white text-teal-600 font-bold py-2 px-4 rounded-xl text-sm hover:bg-teal-50 transition-colors w-full">
                Crisis Helpline
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-20">
              <LifeBuoy size={100} />
            </div>
          </div>
        </aside>

        <section className="flex-1 space-y-6">
          {children}
        </section>

        <aside className="hidden xl:block w-72 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4">Trending Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['#AnxietySupport', '#Mindfulness', '#Daydreaming', '#SocialFear', '#SelfCare', '#Exams', '#Friendship'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-semibold rounded-full border border-slate-100 hover:border-teal-300 hover:text-teal-600 cursor-pointer transition-all">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
            <h3 className="font-bold text-amber-800 mb-2">Community Tip</h3>
            <p className="text-amber-700 text-sm leading-relaxed">
              When sharing your experience, try to focus on how you're feeling right now. It helps others connect and offer better support!
            </p>
          </div>
        </aside>
      </main>

      {/* Mobile Nav Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50">
        <button className="text-teal-600"><Home size={24} /></button>
        <button className="text-slate-400"><Search size={24} /></button>
        <button className="text-slate-400"><Bell size={24} /></button>
        <button className="text-slate-400"><UserIcon size={24} /></button>
      </div>
    </div>
  );
};

export default Layout;
