import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

const images = [
  { id: 1, color: 'bg-red-400', label: '画像 1' },
  { id: 2, color: 'bg-blue-400', label: '画像 2' },
  { id: 3, color: 'bg-green-400', label: '画像 3' },
  { id: 4, color: 'bg-yellow-400', label: '画像 4' },
  { id: 5, color: 'bg-purple-400', label: '画像 5' },
  { id: 6, color: 'bg-pink-400', label: '画像 6' },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">ギャラリー</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image.id)}
              className={`${image.color} aspect-square rounded-lg cursor-pointer hover:scale-105 transition flex items-center justify-center`}
            >
              <div className="text-center text-white">
                <ImageIcon size={48} className="mx-auto mb-2" />
                <p className="font-semibold">{image.label}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedImage && (
          <div className="mt-8 p-6 bg-white rounded-lg shadow-md">
            <p className="text-lg">
              選択された画像: <span className="font-bold">画像 {selectedImage}</span>
            </p>
            <button
              onClick={() => setSelectedImage(null)}
              className="mt-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
            >
              選択解除
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
