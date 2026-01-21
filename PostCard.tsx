
import React, { useState } from 'react';
import { Post } from '../types';
import { Heart, MessageCircle, Share2, Edit3, X, Check, Loader2, ShieldCheck } from 'lucide-react';
import { moderateAndCategorizePost } from '../services/gemini';

interface PostCardProps {
  post: Post;
  onLike: (id: string) => void;
  onComment: (id: string, text: string) => void;
  onUpdatePost?: (id: string, content: string, category: string, tags: string[]) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment, onUpdatePost }) => {
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  const isOwner = post.userId === 'current-user';

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike(post.id);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onComment(post.id, commentText);
    setCommentText('');
  };

  const handleSaveEdit = async () => {
    if (!editContent.trim()) return;
    if (editContent === post.content) {
      setIsEditing(false);
      return;
    }

    setIsAnalyzing(true);
    setEditError(null);

    try {
      const analysis = await moderateAndCategorizePost(editContent);
      if (analysis && !analysis.isSafe) {
        setEditError("Your update was flagged for safety. Please revise.");
        setIsAnalyzing(false);
        return;
      }

      if (onUpdatePost && analysis) {
        onUpdatePost(post.id, editContent, analysis.category, analysis.suggestedTags);
      } else if (onUpdatePost) {
        onUpdatePost(post.id, editContent, post.category, post.tags);
      }
      setIsEditing(false);
    } catch (err) {
      if (onUpdatePost) onUpdatePost(post.id, editContent, post.category, post.tags);
      setIsEditing(false);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full bg-gradient-to-tr flex items-center justify-center text-white font-bold
              ${post.category === 'Anxiety' ? 'from-purple-400 to-indigo-500' : 
                post.category === 'Maladaptive Daydreaming' ? 'from-pink-400 to-rose-500' :
                'from-teal-400 to-cyan-500'}
            `}>
              {post.userNickname.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                {post.userNickname}
                <span className="text-[10px] uppercase font-bold tracking-widest bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                  {post.category}
                </span>
              </h4>
              <p className="text-[10px] text-slate-400 font-medium">
                {new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
          
          {isOwner && !isEditing && (
            <button onClick={() => setIsEditing(true)} className="text-slate-400 hover:text-teal-600 p-2 rounded-lg transition-colors">
              <Edit3 size={16} />
            </button>
          )}
        </div>

        {isEditing ? (
          <div className="space-y-3">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full h-24 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm text-slate-700 leading-relaxed transition-all"
            />
            {editError && <p className="text-xs text-rose-500 font-bold px-1">{editError}</p>}
            <div className="flex justify-end gap-2">
              <button onClick={() => setIsEditing(false)} disabled={isAnalyzing} className="px-3 py-1.5 text-xs font-bold text-slate-400 hover:text-slate-600">Cancel</button>
              <button onClick={handleSaveEdit} disabled={isAnalyzing} className="px-4 py-1.5 bg-teal-500 text-white rounded-lg text-xs font-bold hover:bg-teal-600 disabled:opacity-50 flex items-center gap-2">
                {isAnalyzing ? <Loader2 size={12} className="animate-spin" /> : <Check size={12} />}
                Save
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">{post.content}</p>
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, idx) => (
                  <span key={idx} className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded-md">#{tag}</span>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex items-center gap-6 pt-5 mt-5 border-t border-slate-50">
          <button onClick={handleLike} className={`flex items-center gap-2 text-xs font-bold transition-colors ${isLiked ? 'text-rose-500' : 'text-slate-400 hover:text-rose-500'}`}>
            <Heart size={18} className={isLiked ? 'fill-current' : ''} />
            {post.likes + (isLiked ? 1 : 0)}
          </button>
          <button onClick={() => setShowComments(!showComments)} className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-teal-600 transition-colors">
            <MessageCircle size={18} />
            {post.comments.length}
          </button>
          <button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-blue-500 transition-colors">
            <Share2 size={18} /> Share
          </button>
        </div>
      </div>

      {showComments && (
        <div className="bg-slate-50 border-t border-slate-100 p-5 space-y-4">
          {post.comments.map(comment => (
            <div key={comment.id} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex shrink-0 items-center justify-center text-slate-500 font-bold text-[10px]">
                {comment.userNickname.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-[10px] font-extrabold text-slate-800 mb-0.5">{comment.userNickname}</p>
                <p className="text-xs text-slate-600 leading-snug">{comment.content}</p>
              </div>
            </div>
          ))}

          <form onSubmit={handleCommentSubmit} className="flex gap-2 pt-2">
            <input 
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Support them..."
              className="flex-1 px-4 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-teal-500/10 transition-all"
            />
            <button type="submit" disabled={!commentText.trim()} className="px-4 py-2 bg-teal-500 text-white text-xs font-bold rounded-xl hover:bg-teal-600 disabled:opacity-50 transition-colors">Post</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default PostCard;
