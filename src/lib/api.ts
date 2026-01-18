import axios from 'axios';
import type { Blog, NewBlog } from '../types';

const API_URL = 'http://localhost:3001/blogs';

export const fetchBlogs = async (): Promise<Blog[]> => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const fetchBlogById = async (id: number): Promise<Blog> => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createBlog = async (newBlog: NewBlog): Promise<Blog> => {
  const response = await axios.post(API_URL, {
    ...newBlog,
    date: new Date().toISOString(),
    id: Date.now()
  });
  return response.data;
};