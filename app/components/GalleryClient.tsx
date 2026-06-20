
'use client';

import Image from 'next/image';
import { OpenSourceCard } from './OpenSourceCard';
import { ImageModal } from './ImageModal';
import { useImageModal } from '../hooks/useImageModal';

interface GalleryClientProps {
  images: string[];
}

export function GalleryClient({ images }: GalleryClientProps) {
  const {
    isOpen,
    currentIndex,
    openModal,
    closeModal,
    navigateTo,
    nextImage,
    prevImage,
  } = useImageModal(images.length);

  return (
    <>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        
        <div className="sm:col-span-2 lg:col-span-1 row-span-2">
          <div className="h-full">
            <OpenSourceCard 
              link="https://github.com/kozenetpro/Signal-Over-Noise.git"
            />
          </div>
        </div>

        {images.map((fileName, index) => {
          const altText = fileName
            .substring(0, fileName.lastIndexOf('.'))
            .replace(/-/g, ' ');
          
          return (
            <article 
              key={fileName} 
              className="group relative w-full bg-white rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
              onClick={() => openModal(index)}
            >
              <div 
                className="relative w-full" 
                style={{ paddingBottom: '100%' }}
              >
                <Image
                  src={`/assets/${fileName}`}
                  alt={altText}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={index < 4}
                />
                
              </div>
            </article>
          );
        })}
      </section>

      <ImageModal
        isOpen={isOpen}
        onClose={closeModal}
        images={images}
        currentIndex={currentIndex}
        onNavigate={navigateTo}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </>
  );
}