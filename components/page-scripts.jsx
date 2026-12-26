'use client';

import { useEffect } from 'react';

// The page scripts read the DOM as they load, so they are added after hydration.
export default function PageScripts({ scripts }) {
  useEffect(() => {
    for (const [src, type] of [['/src/navigation.js', ''], ...scripts.map(src => [src, 'module'])]) {
      if (document.querySelector(`script[data-page-script="${src}"]`)) continue;
      const element = document.createElement('script');
      element.src = src;
      if (type) element.type = type;
      element.async = false;
      element.dataset.pageScript = src;
      document.body.appendChild(element);
    }
  }, [scripts]);

  return null;
}
