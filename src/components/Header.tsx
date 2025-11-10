import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-blue-600">React Sample</h1>
          </div>

          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition">ホーム</a>
            <a href="#features" className="text-gray-700 hover:text-blue-600 transition">機能</a>
            <a href="#form" className="text-gray-700 hover:text-blue-600 transition">フォーム</a>
            <a href="#gallery" className="text-gray-700 hover:text-blue-600 transition">ギャラリー</a>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="メニュー"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <a href="#home" className="text-gray-700 hover:text-blue-600 py-2">ホーム</a>
              <a href="#features" className="text-gray-700 hover:text-blue-600 py-2">機能</a>
              <a href="#form" className="text-gray-700 hover:text-blue-600 py-2">フォーム</a>
              <a href="#gallery" className="text-gray-700 hover:text-blue-600 py-2">ギャラリー</a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
