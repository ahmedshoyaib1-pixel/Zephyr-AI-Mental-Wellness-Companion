
import React from 'react';
import { MessageCircle, ThumbsUp, Plus } from 'lucide-react';
import { CommunityPost } from '../../types';

const posts: CommunityPost[] = [
  {
    id: 1,
    author: 'Anonymous Panda',
    title: "Feeling overwhelmed with final exams",
    content: "Does anyone have tips for managing stress during exam week? It feels like too much to handle right now and I can't focus...",
    comments: 12,
  },
  {
    id: 2,
    author: 'Anonymous Cat',
    title: "A small win today!",
    content: "I've been struggling with social anxiety, but today I managed to make a phone call I'd been putting off for weeks. It feels so good!",
    comments: 23,
  },
  {
    id: 3,
    author: 'Anonymous Owl',
    title: "How do you deal with loneliness?",
    content: "I moved to a new city for work and haven't made any friends yet. The weekends are especially tough. What helps you guys?",
    comments: 8,
  },
];

const PostCard: React.FC<{ post: CommunityPost }> = ({ post }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
      <div className="flex items-center mb-2">
        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
          <span className="text-sm">{post.author.slice(10, 12)}</span>
        </div>
        <span className="font-semibold text-sm text-slate-600">{post.author}</span>
      </div>
      <h3 className="font-bold text-lg text-slate-800 mb-2">{post.title}</h3>
      <p className="text-slate-600 text-sm mb-4 line-clamp-2">{post.content}</p>
      <div className="flex justify-between items-center text-sm text-slate-500">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-1 hover:text-indigo-600">
            <ThumbsUp size={16} />
            <span>Like</span>
          </button>
          <div className="flex items-center space-x-1">
            <MessageCircle size={16} />
            <span>{post.comments} Comments</span>
          </div>
        </div>
        <a href="#" className="font-semibold text-indigo-600 hover:underline">Read More</a>
      </div>
    </div>
  );
};

const CommunityScreen: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Community Forum</h1>
          <p className="text-slate-500 mt-1">A safe space to share and connect.</p>
        </div>
         <button className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors shadow-md flex items-center space-x-2">
            <Plus size={20} />
            <span>New Post</span>
        </button>
      </div>
      <div className="space-y-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default CommunityScreen;