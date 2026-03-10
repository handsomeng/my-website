import { useState } from 'react';
import { Heart, Mail, Search, User, Settings } from 'lucide-react';
import { SiGithub, SiX, SiLinkedin } from 'react-icons/si';
// 不导入 framer-motion 和设计系统组件，直接使用原生组件

function App() {
  const [count, setCount] = useState(0);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  return (
    <div className="min-h-screen bg-[#151515] text-[#E9EBDF] font-inter">
      {/* 头部标题 */}
      <header className="text-center py-16 px-6">
        <h1 className="text-6xl font-light leading-tight tracking-tight mb-4">
          基于 Figma 设计稿的
          <br />
          <span className="text-[#CBCCC4]">设计系统预览</span>
        </h1>
        <p className="text-lg text-[#8B867F] max-w-2xl mx-auto">
          使用 Figma MCP 深度解析设计稿，提取 Design Tokens 并构建可复用组件库
        </p>
      </header>

      {/* 简单的组件展示 */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <h2 className="text-3xl font-light mb-8 text-center">
          🧩 基础组件测试
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 按钮测试 */}
          <div className="bg-[#242424] rounded-lg border border-[#433E38] p-6">
            <h3 className="text-lg font-light text-[#E9EBDF] mb-4">Button 测试</h3>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <button 
                  className="bg-[#E9EBDF] text-[#151515] px-5 py-2.5 rounded-lg hover:bg-[#CBCCC4] transition-colors"
                  onClick={() => setCount(count + 1)}
                >
                  Primary ({count})
                </button>
                <button className="bg-[#242424] text-[#E9EBDF] border border-[#8B867F] px-5 py-2.5 rounded-lg hover:bg-[#433E38] transition-colors">
                  Secondary
                </button>
                <button className="bg-[#0E352C] text-[#E9EBDF] px-3 py-1.5 text-sm rounded-lg hover:bg-[#433E38] transition-colors">
                  Accent Small
                </button>
              </div>
            </div>
          </div>

          {/* 输入框测试 */}
          <div className="bg-[#242424] rounded-lg border border-[#433E38] p-6">
            <h3 className="text-lg font-light text-[#E9EBDF] mb-4">Input 测试</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-normal text-[#E9EBDF] mb-2">邮箱地址</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8B867F]">
                    <Mail size={16} />
                  </div>
                  <input
                    type="email"
                    placeholder="请输入邮箱"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 px-3 py-2 bg-[#242424] border border-[#433E38] rounded-lg text-[#E9EBDF] placeholder-[#8B867F] focus:outline-none focus:ring-2 focus:ring-[#E9EBDF] focus:border-[#E9EBDF]"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-normal text-[#E9EBDF] mb-2">用户名</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8B867F]">
                    <User size={16} />
                  </div>
                  <input
                    type="text"
                    placeholder="请输入用户名"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 px-3 py-2 bg-[#242424] border border-[#433E38] rounded-lg text-[#E9EBDF] placeholder-[#8B867F] focus:outline-none focus:ring-2 focus:ring-[#E9EBDF] focus:border-[#E9EBDF]"
                  />
                </div>
                <p className="mt-1 text-xs text-[#8B867F]">用户名用于登录系统</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 图标测试 */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <h2 className="text-3xl font-light mb-8 text-center">
          🎯 图标系统测试
        </h2>

        <div className="bg-[#242424] rounded-lg border border-[#433E38] p-6">
          <h3 className="text-lg font-light text-[#E9EBDF] mb-4">图标库集成</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center space-y-2">
              <div className="text-2xl"><Heart /></div>
              <div className="text-sm">Lucide React</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl"><SiGithub /></div>
              <div className="text-sm">React Icons</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl"><User /></div>
              <div className="text-sm">System Icons</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl"><Settings /></div>
              <div className="text-sm">UI Icons</div>
            </div>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="text-center py-12 px-6 border-t border-[#433E38]">
        <div className="space-y-4">
          <p className="text-[#CBCCC4]">
            设计系统基础版本测试成功！
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-transparent text-[#E9EBDF] border border-[#433E38] px-4 py-2 text-sm rounded-lg hover:bg-[#242424] transition-colors flex items-center gap-2">
              <SiGithub size={16} />
              GitHub
            </button>
            <button className="bg-transparent text-[#E9EBDF] border border-[#433E38] px-4 py-2 text-sm rounded-lg hover:bg-[#242424] transition-colors flex items-center gap-2">
              <SiX size={16} />
              Twitter
            </button>
            <button className="bg-transparent text-[#E9EBDF] border border-[#433E38] px-4 py-2 text-sm rounded-lg hover:bg-[#242424] transition-colors flex items-center gap-2">
              <SiLinkedin size={16} />
              LinkedIn
            </button>
          </div>
          <p className="text-xs text-[#8B867F]">
            Powered by Vite + React + TailwindCSS (无动画版本)
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
