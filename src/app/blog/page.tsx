import { getSortedPosts, getAllCategories } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import SearchAndFilter from '@/components/SearchAndFilter';

export default function BlogPage() {
  const allPosts = getSortedPosts();
  const categories = getAllCategories();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          所有文章
        </h1>
        <p className="text-gray-600">探索技术世界，记录学习轨迹</p>
      </div>

      <SearchAndFilter posts={allPosts} categories={categories} />
    </div>
  );
}
