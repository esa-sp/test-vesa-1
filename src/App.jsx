
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Code2, Rocket } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 overflow-hidden relative">
      {/* 背景装饰 */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center px-4"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm mb-6">
          <Sparkles size={14} />
          <span>Vesa 软件工程大师作品</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 animate-gradient">
            Hello World
          </span>
        </h1>

        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          欢迎来到由 Vesa 构建的现代 Web 应用。这是一个基于 React 和 Tailwind CSS 的高性能、响应式且美观的起点。
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition-all"
          >
            <Rocket size={20} />
            开始探索
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-2xl border border-slate-700 transition-all"
          >
            <Code2 size={20} />
            查看代码
          </motion.button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { title: "高性能", desc: "基于 Vite 5.x 极速构建" },
            { title: "现代设计", desc: "Tailwind CSS 原子化样式" },
            { title: "响应式", desc: "完美适配各种屏幕尺寸" }
          ].map((feature, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
              <h3 className="text-white font-bold mb-2">{feature.title}</h3>
              <p className="text-slate-500 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default App;
