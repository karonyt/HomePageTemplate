import { Github, Twitter, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">React Sample</h3>
            <p className="text-gray-400">
              初心者向けReactテンプレート
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">リンク</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-white transition">ホーム</a></li>
              <li><a href="#features" className="hover:text-white transition">機能</a></li>
              <li><a href="#form" className="hover:text-white transition">フォーム</a></li>
              <li><a href="#gallery" className="hover:text-white transition">ギャラリー</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">SNS</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Github size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} React Sample. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
