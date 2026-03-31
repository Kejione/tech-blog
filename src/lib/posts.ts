import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Post, Category } from '@/types';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export function getSortedPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const allPosts = fileNames
    .filter(fileName => fileName.endsWith('.mdx'))
    .map(fileName => {
      const slug = fileName.replace(/\.mdx$/, '');
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        date: data.date || new Date().toISOString(),
        description: data.description || '',
        tags: data.tags || [],
        category: data.category || '未分类',
        coverImage: data.coverImage,
      } as Post;
    });

  return allPosts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): { content: string; data: Post } {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    content,
    data: {
      slug,
      title: data.title || slug,
      date: data.date || new Date().toISOString(),
      description: data.description || '',
      tags: data.tags || [],
      category: data.category || '未分类',
      coverImage: data.coverImage,
    } as Post,
  };
}

export function getAllCategories(): Category[] {
  const posts = getSortedPosts();
  const categoryMap = new Map<string, number>();

  posts.forEach(post => {
    const count = categoryMap.get(post.category) || 0;
    categoryMap.set(post.category, count + 1);
  });

  return Array.from(categoryMap.entries()).map(([name, count]) => ({
    name,
    count,
  }));
}

export function getPostsByCategory(category: string): Post[] {
  const posts = getSortedPosts();
  return posts.filter(post => post.category === category);
}

export function getPostsByTag(tag: string): Post[] {
  const posts = getSortedPosts();
  return posts.filter(post => post.tags.includes(tag));
}
