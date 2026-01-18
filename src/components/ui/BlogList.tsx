import { useQuery } from '@tanstack/react-query';
import type { Blog } from '../../types';
import { fetchBlogs } from '../../lib/api';
import { Skeleton } from './skeleton';
import { TrendingUp, Briefcase, BookOpen } from 'lucide-react';

interface BlogListProps {
  onSelectBlog: (id: number) => void;
  selectedId: number | null;
}

const BlogList = ({ onSelectBlog, selectedId }: BlogListProps) => {
  const { data: blogs, isLoading, isError } = useQuery<Blog[]>({
    queryKey: ['blogs'],
    queryFn: fetchBlogs,
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-40 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (isError) return <div className="text-red-500">Error loading blogs.</div>;

  const getIcon = (cat: string) => {
    const lower = cat.toLowerCase();
    if (lower.includes('fin')) return <TrendingUp size={16} className="text-blue-600" />;
    if (lower.includes('job') || lower.includes('career')) return <Briefcase size={16} className="text-purple-600" />;
    return <BookOpen size={16} className="text-slate-600" />;
  };

  return (
    <div className="space-y-4">
      {blogs?.map((blog: Blog) => {
        const isSelected = selectedId === blog.id;
        const mainCat = blog.category[0] || 'General';
        return (
          <div 
            key={blog.id} 
            onClick={() => onSelectBlog(blog.id)}
            className={`
              relative group cursor-pointer bg-white p-5 rounded-2xl transition-all duration-200
              ${isSelected 
                ? 'shadow-lg ring-1 ring-blue-100 transform scale-[1.02]' 
                : 'shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-100'
              }
            `}
          >
            {isSelected && (
              <div className="absolute left-0 top-4 bottom-4 w-1.5 bg-blue-600 rounded-r-full" />
            )}
            <div className={`flex flex-col gap-3 ${isSelected ? 'pl-3' : ''}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  {getIcon(mainCat)}
                  <span>{mainCat}</span>
                </div>
                <span className="text-xs text-slate-400">2 days ago</span>
              </div>
              <h3 className={`font-bold text-lg leading-snug ${isSelected ? 'text-blue-700' : 'text-slate-900'}`}>
                {blog.title}
              </h3>
              <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
                {blog.description}
              </p>
              <div className="pt-2">
                <span className="inline-block px-3 py-1 bg-slate-50 text-slate-600 text-xs font-medium rounded-full border border-slate-100">
                  Featured
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BlogList;