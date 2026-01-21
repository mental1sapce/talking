
import React, { useState } from 'react';
import { PenLine, Sparkles, Send } from 'lucide-react';

interface CreatePostProps {
  onPostCreated: (content: string) => void;
  userNickname: string;
}

const CreatePost: React.FC<CreatePostProps> = ({ onPostCreated, userNickname }) => {
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || content.length < 10) {
      setError("Please share a bit more (min 10 characters).");
      return;
    }

    // Emit immediately for instant feedback
    onPostCreated(content);
    setContent('');
    setError(null);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-6">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
            <PenLine size={24} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">What's on your heart?</h3>
            <p className="text-xs text-slate-400">Share your thoughts anonymously</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <textarea
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Tell your story... someone here understands."
            className="w-full h-32 p-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 resize-none text-slate-700 leading-relaxed transition-all"
          />

          {error && (
            <div className="mt-3 p-3 bg-rose-50 border border-rose-100 rounded-lg text-rose-700 text-sm font-medium">
              {error}
            </div>
          )}

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
              <Sparkles size={14} className="text-teal-500" />
              AI checks for safety instantly
            </div>
            
            <button
              type="submit"
              disabled={!content.trim()}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-white shadow-lg shadow-teal-100 transition-all
                ${!content.trim() ? 'bg-slate-300 shadow-none cursor-not-allowed' : 'bg-teal-500 hover:bg-teal-600 active:scale-95'}
              `}
            >
              <Send size={18} />
              Post Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
