import { useQuery } from '@tanstack/react-query';
import { fetchBlogById } from '../lib/api';
import { Skeleton } from './ui/skeleton';
import {  Share2, ThumbsUp, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';

const BlogDetail = ({ id }: { id: number }) => {
  const { data: blog, isLoading } = useQuery({
    queryKey: ['blog', id],
    queryFn: () => fetchBlogById(id),
    enabled: !!id,
  });

  if (isLoading) return <Skeleton className="h-[600px] w-full rounded-2xl" />;
  if (!blog) return null;

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="relative h-[300px] w-full bg-slate-200">
        <img 
          src={blog.coverImage} 
          alt={blog.title} 
          className="w-full h-full object-cover"
          onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80')}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      <div className="p-8 md:p-10">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-sm tracking-wide uppercase mb-3">
          <span>{blog.category[0]}</span>
          <span className="text-slate-300">•</span>
          <span>5 min read</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
          {blog.title}
        </h1>

        <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 mb-8 rounded-lg">
          <Share2 size={16} /> Share Article
        </Button>

        <div className="grid grid-cols-3 border border-slate-200 rounded-xl bg-slate-50 p-4 mb-10 text-center">
          <div className="border-r border-slate-200 px-4">
            <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Category</p>
            <p className="font-bold text-slate-900 text-sm md:text-base">{blog.category[0] || 'Finance'}</p>
          </div>
          <div className="border-r border-slate-200 px-4">
            <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Read Time</p>
            <p className="font-bold text-slate-900 text-sm md:text-base">5 Mins</p>
          </div>
          <div className="px-4">
            <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Date</p>
            <p className="font-bold text-slate-900 text-sm md:text-base">
              {new Date(blog.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>

        <div className="prose prose-slate prose-lg max-w-none">
          <p className="text-xl text-slate-600 leading-relaxed mb-8 font-light">
            {blog.description}
          </p>
          <div className="whitespace-pre-wrap text-slate-800 leading-8">
            {blog.content}
          </div>
          <div className="my-8 p-6 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
            <p className="text-blue-900 italic font-medium text-lg">
              "The accountant of the future will be a data scientist, a storyteller, and a strategic partner, all rolled into one."
            </p>
          </div>
        </div>

        <hr className="my-10 border-slate-200" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-slate-200 overflow-hidden">
              <img src="https://i.pravatar.cc/150?u=camonk" alt="Author" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Written by Arjun Mehta</p>
              <p className="text-sm text-slate-500">Senior Financial Analyst</p>
            </div>
          </div>
          <div className="flex gap-4 text-slate-400">
            <ThumbsUp className="cursor-pointer hover:text-blue-600 transition" size={20} />
            <MessageSquare className="cursor-pointer hover:text-blue-600 transition" size={20} />
          </div>
        </div>

      </div>
    </article>
  );
};

export default BlogDetail;