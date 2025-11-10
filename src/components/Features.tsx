import { Code, Palette, Zap, Heart } from 'lucide-react';

const features = [
  {
    icon: Code,
    title: 'コンポーネント',
    description: 'React のコンポーネント分割を学べます',
  },
  {
    icon: Palette,
    title: 'Tailwind CSS',
    description: 'モダンなスタイリング手法を実践',
  },
  {
    icon: Zap,
    title: 'Hooks',
    description: 'useState, useEffect などの使い方',
  },
  {
    icon: Heart,
    title: 'アイコン',
    description: 'lucide-react でアイコンを簡単に',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">学べる内容</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition"
            >
              <feature.icon className="text-blue-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
