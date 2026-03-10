import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-[#151515] text-[#E9EBDF] p-8">
      <h1 className="text-4xl font-light mb-8 text-center">
        设计系统测试页面
      </h1>
      
      <div className="max-w-md mx-auto text-center">
        <button 
          className="bg-[#E9EBDF] text-[#151515] px-6 py-2 rounded-lg hover:bg-[#CBCCC4] transition-colors"
          onClick={() => setCount(count + 1)}
        >
          点击计数: {count}
        </button>
        
        <p className="mt-4 text-[#CBCCC4]">
          如果你看到这个页面，说明基础 React 和 TailwindCSS 工作正常
        </p>
        
        <div className="mt-6 p-4 bg-[#242424] rounded-lg border border-[#433E38]">
          <h3 className="text-lg mb-2">测试内容</h3>
          <ul className="text-sm text-[#8B867F] space-y-1">
            <li>✅ React 渲染</li>
            <li>✅ TailwindCSS 样式</li>
            <li>✅ 状态管理</li>
            <li>✅ 事件处理</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
