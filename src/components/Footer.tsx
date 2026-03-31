export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-600 text-sm">
            © {new Date().getFullYear()} 我的博客。All rights reserved.
          </div>
          <div className="flex items-center space-x-6 text-sm text-gray-600">
            <span>用 Next.js & Tailwind CSS 构建</span>
            <span>•</span>
            <span>部署在 Vercel</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
