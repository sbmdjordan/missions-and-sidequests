import { useEffect, useState } from 'react';
import { loadPhoto } from '../lib/photos';

// Lazily loads an evidence photo from IndexedDB by key.
export function EvidencePhoto({ photoKey }: { photoKey: string }) {
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    let alive = true;
    loadPhoto(photoKey).then((data) => {
      if (alive) setSrc(data);
    });
    return () => {
      alive = false;
    };
  }, [photoKey]);

  if (!src) return null;
  return (
    <img
      src={src}
      alt="evidence"
      style={{ width: '100%', borderRadius: 10, border: '2px solid var(--ink)', marginTop: 8 }}
    />
  );
}
