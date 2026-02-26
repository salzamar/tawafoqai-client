import { useState, useEffect } from 'react';

export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return windowSize;
};

export const useIsMobile = (breakpoint = 768) => {
  const { width } = useWindowSize();
  return width < breakpoint;
};

export const useIsTablet = (min = 768, max = 1024) => {
  const { width } = useWindowSize();
  return width >= min && width <= max;
};

export const useIsDesktop = (breakpoint = 1024) => {
  const { width } = useWindowSize();
  return width >= breakpoint;
};

export default useWindowSize;