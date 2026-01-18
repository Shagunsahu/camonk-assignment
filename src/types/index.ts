// src/types/index.ts
export interface Blog {
  id: number;
  title: string;
  category: string[];
  description: string;
  date: string;
  coverImage: string;
  content: string;
}

export interface NewBlog {
  title: string;
  description: string;
  content: string;
  coverImage: string;
  category: string[];
}