import React, { useEffect, useLayoutEffect, useState } from 'react';

export default function useWindowSize() {
  const [size, setSize] = useState([window.innerWidth, window.innerHeight]);
  useEffect(() => {
    const updateSize = (event) => {
      setSize([event.target.innerWidth, event.target.innerHeight]);
    }
    window.addEventListener('resize', updateSize);
    // updateSize();
    // return () => window.removeEventListener('resize', updateSize);
  }, []);
  return size;
}