import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faGithub, 
  faTwitter, 
  faLinkedin, 
  faMedium 
} from '@fortawesome/free-brands-svg-icons';

const AuthorCard = () => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg">
      {/* 卡片头部背景 */}
      <div className="h-24 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
      
      {/* 头像区域 */}
      <div className="flex justify-center -mt-16">
        <img 
          src="/author-avatar.jpg" // 替换为你的头像路径
          alt="博主头像" 
          className="w-32 h-32 rounded-full border-4 border-white object-cover"
        />
      </div>
      
      {/* 个人信息 */}
      <div className="text-center p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">张小明</h2>
        <p className="text-gray-500 mb-4">前端开发者 & 技术写作者</p>
        
        <p className="text-gray-600 text-sm mb-6">
          热衷于分享 React、Gatsby 和前端工程化相关知识，
          致力于打造优雅且高效的 Web 应用。
        </p>
        
        {/* 社交链接 */}
        <div className="flex justify-center space-x-4">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="GitHub"
          >
            <FontAwesomeIcon icon={faGithub} size="lg" />
          </a>
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Twitter"
          >
            <FontAwesomeIcon icon={faTwitter} size="lg" />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="LinkedIn"
          >
            <FontAwesomeIcon icon={faLinkedin} size="lg" />
          </a>
          <a 
            href="https://medium.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Medium"
          >
            <FontAwesomeIcon icon={faMedium} size="lg" />
          </a>
        </div>
      </div>
      
      {/* 博客统计 */}
      <div className="bg-gray-50 border-t border-gray-100 px-6 py-4">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-xl font-bold text-gray-800">42</p>
            <p className="text-xs text-gray-500">文章</p>
          </div>
          <div>
            <p className="text-xl font-bold text-gray-800">12k</p>
            <p className="text-xs text-gray-500">阅读量</p>
          </div>
          <div>
            <p className="text-xl font-bold text-gray-800">24</p>
            <p className="text-xs text-gray-500">分类</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorCard;
    