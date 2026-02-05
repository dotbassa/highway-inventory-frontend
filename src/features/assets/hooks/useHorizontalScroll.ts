/**
 * useHorizontalScroll - Hook para manejar scroll horizontal con botones
 */

import { useEffect, useState } from "react";

export function useHorizontalScroll() {
  const [gridScrollRef, setGridScrollRef] = useState<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Función para verificar si hay scroll disponible
  const checkScrollAvailability = () => {
    if (gridScrollRef) {
      const scrollContainer = gridScrollRef.querySelector('.MuiDataGrid-virtualScroller') as HTMLElement;
      if (scrollContainer) {
        const hasHorizontalScroll = scrollContainer.scrollWidth > scrollContainer.clientWidth;
        const isAtLeft = scrollContainer.scrollLeft === 0;
        const isAtRight = scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth - 1;
        
        setCanScrollLeft(hasHorizontalScroll && !isAtLeft);
        setCanScrollRight(hasHorizontalScroll && !isAtRight);
      }
    }
  };

  // Función para scroll horizontal con las flechas
  const handleScrollLeft = () => {
    if (gridScrollRef) {
      const scrollContainer = gridScrollRef.querySelector('.MuiDataGrid-virtualScroller');
      if (scrollContainer) {
        scrollContainer.scrollBy({ left: -300, behavior: 'smooth' });
        setTimeout(checkScrollAvailability, 400);
      }
    }
  };

  const handleScrollRight = () => {
    if (gridScrollRef) {
      const scrollContainer = gridScrollRef.querySelector('.MuiDataGrid-virtualScroller');
      if (scrollContainer) {
        scrollContainer.scrollBy({ left: 300, behavior: 'smooth' });
        setTimeout(checkScrollAvailability, 400);
      }
    }
  };

  // Efecto para detectar cambios en el scroll
  useEffect(() => {
    if (!gridScrollRef) return;

    const scrollContainer = gridScrollRef.querySelector('.MuiDataGrid-virtualScroller') as HTMLElement;
    if (!scrollContainer) return;

    checkScrollAvailability();

    const handleScroll = () => {
      checkScrollAvailability();
    };

    scrollContainer.addEventListener('scroll', handleScroll);

    const resizeObserver = new ResizeObserver(() => {
      checkScrollAvailability();
    });
    resizeObserver.observe(scrollContainer);

    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
    };
  }, [gridScrollRef]);

  return {
    gridScrollRef,
    setGridScrollRef,
    canScrollLeft,
    canScrollRight,
    handleScrollLeft,
    handleScrollRight,
  };
}
