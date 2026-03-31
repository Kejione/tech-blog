import { getSortedPosts, getAllCategories } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import CategoryFilter from '@/components/CategoryFilter';
import Link from 'next/link';

export default function HomePage() {
  const posts = getSortedPosts();
  const categories = getAllCategories();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          欢迎来到我的技术博客
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          分享技术心得、开发经验和学习笔记
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/blog"
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all"
          >
            浏览文章
          </Link>
          <Link
            href="/about"
            className="px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-full font-medium hover:border-blue-300 hover:shadow-md transition-all"
          >
            了解更多
          </Link>
        </div>
      </section>

      {/* Featured Posts */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">最新文章</h2>
          <Link 
            href="/blog" 
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            查看全部 →
          </Link>
        </div>
        
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(0, 6).map(post => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-500">还没有文章，开始创作吧！</p>
          </div>
        )}
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">分类浏览</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <Link
                key={category.name}
                href={`/blog?category=${category.name}`}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-gray-700 hover:border-blue-300 hover:shadow-md transition-all"
              >
                {category.name} ({category.count})
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
