import { readdir } from 'fs/promises';
import { join } from 'path';
import { GalleryClient } from './components/GalleryClient';

const assetsDir = join(process.cwd(), 'public', 'assets');

export default async function GalleryPage() {
  let files: string[] = [];

  try {
    files = await readdir(assetsDir);
  } catch (error) {
    return <div className="p-10 text-center text-red-500">Erro: Pasta não encontrada.</div>;
  }

  const images = files
    .filter((file) => /\.(png|jpg|jpeg|webp|gif)$/i.test(file))
    .sort();

  return (
    <main className="min-h-screen bg-white text-gray-900 py-16 px-4 md:px-8 lg:px-12">
      <div className="max-w-[1600px] mx-auto">
        <GalleryClient images={images} />
      </div>
    </main>
  );
}