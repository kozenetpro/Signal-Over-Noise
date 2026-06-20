import { useState, useCallback } from 'react';

interface UseImageModalReturn {
  isOpen: boolean;
  currentIndex: number;
  openModal: (index: number) => void;
  closeModal: () => void;
  navigateTo: (index: number) => void;
  nextImage: () => void;
  prevImage: () => void;
}

export function useImageModal(totalImages: number): UseImageModalReturn {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = useCallback((index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const navigateTo = useCallback((index: number) => {
    if (index >= 0 && index < totalImages) {
      setCurrentIndex(index);
    }
  }, [totalImages]);

  const nextImage = useCallback(() => {
    if (currentIndex < totalImages - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, totalImages]);

  const prevImage = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  return {
    isOpen,
    currentIndex,
    openModal,
    closeModal,
    navigateTo,
    nextImage,
    prevImage,
  };
}