import { MDXRemote } from 'next-mdx-remote/rsc';
import { getPostBySlug, getSortedPosts } from '@/lib/posts';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  const posts = getSortedPosts();
  return posts.map(post => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  let post;
  
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link 
        href="/blog" 
        className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8 font-medium"
      >
        ← 返回文章列表
      </Link>

      <article className="bg-white rounded-2xl border border-gray-100 p-8 md:p-12 shadow-sm">
        {/* Header */}
        <header className="mb-8 pb-8 border-b border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 text-sm font-medium rounded-full">
              {post.data.category}
            </span>
            <time className="text-gray-500 text-sm">{formatDate(post.data.date)}</time>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {post.data.title}
          </h1>
          
          <p className="text-xl text-gray-600">
            {post.data.description}
          </p>

          {post.data.tags && post.data.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {post.data.tags.map(tag => (
                <span 
                  key={tag}
                  className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <MDXRemote 
            source={post.content}
            options={{
              mdxOptions: {
                format: 'mdx',
              },
            }}
          />
        </div>
      </article>
    </div>
  );
}
