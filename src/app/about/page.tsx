export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl border border-gray-100 p-8 md:p-12 shadow-sm">
        <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          关于我
        </h1>
        
        <div className="prose prose-lg max-w-none text-gray-600">
          <p className="text-lg leading-relaxed mb-6">
            你好！欢迎来到我的技术博客。
          </p>
          
          <p className="leading-relaxed mb-6">
            我是一名热爱技术的开发者，喜欢探索新技术、分享学习心得。
            这个博客是我记录技术成长、分享经验的地方。
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            📝 博客内容
          </h2>
          <ul className="space-y-2 mb-6">
            <li>• 技术教程和实战经验</li>
            <li>• 学习笔记和心得总结</li>
            <li>• 项目分享和开源贡献</li>
            <li>• 行业动态和技术趋势</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            🚀 技术栈
          </h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Python'].map(tech => (
              <span 
                key={tech}
                className="px-3 py-1 bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 rounded-full text-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            📬 联系我
          </h2>
          <p className="leading-relaxed">
            如果你有任何问题或想法，欢迎通过以下方式联系我：
          </p>
          <ul className="space-y-2 mt-4">
            <li>• Email: your.email@example.com</li>
            <li>• GitHub: @yourusername</li>
            <li>• Twitter: @yourusername</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
