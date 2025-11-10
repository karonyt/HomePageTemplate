import { Rocket } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Rocket className="mx-auto mb-6" size={64} />
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          React初心者用テンプレート
        </h2>
        <p className="text-xl md:text-2xl mb-8">
          様々な要素を学べるサンプルページです
        </p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
          はじめる
        </button>
      </div>
    </section>
  );
}
