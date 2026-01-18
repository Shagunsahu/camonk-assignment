import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBlog } from '../lib/api';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';

const CreateBlogModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    coverImage: '',
    content: ''
  });

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      setIsOpen(false);
      setFormData({ title: '', description: '', category: '', coverImage: '', content: '' });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const categoryArray = formData.category.split(',').map(c => c.trim()).filter(c => c);
    mutation.mutate({
      ...formData,
      category: categoryArray.length > 0 ? categoryArray : ['General']
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-slate-900 hover:bg-slate-800 text-white">
          + Create Post
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[525px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create a New Blog</DialogTitle>
          <DialogDescription>
            Fill in the details below. All fields are required.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input 
              id="title" 
              placeholder="e.g. The Future of AI" 
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required 
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Input 
              id="description" 
              placeholder="A brief summary..." 
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required 
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="category">Categories (comma separated)</Label>
            <Input 
              id="category" 
              placeholder="TECH, FINANCE, LIFE" 
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="image">Cover Image URL</Label>
            <Input 
              id="image" 
              placeholder="https://..." 
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
              required 
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="content">Content</Label>
            <Textarea 
              id="content" 
              placeholder="Write your blog post here..." 
              className="h-32"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              required 
            />
          </div>

          <div className="flex justify-end mt-4">
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Publishing...' : 'Publish'}
            </Button>
          </div>
          {mutation.isError && (
            <p className="text-red-500 text-sm">Failed to create blog. Check if the server is running.</p>
          )}

        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateBlogModal;