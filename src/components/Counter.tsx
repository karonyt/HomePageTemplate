import { useState } from 'react';
import { Plus, Minus, RotateCcw } from 'lucide-react';

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">カウンター</h2>

        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <div className="text-6xl font-bold text-blue-600 mb-8">
            {count}
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => setCount(count - 1)}
              className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition flex items-center gap-2"
            >
              <Minus size={20} />
              減らす
            </button>

            <button
              onClick={() => setCount(0)}
              className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition flex items-center gap-2"
            >
              <RotateCcw size={20} />
              リセット
            </button>

            <button
              onClick={() => setCount(count + 1)}
              className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition flex items-center gap-2"
            >
              <Plus size={20} />
              増やす
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
