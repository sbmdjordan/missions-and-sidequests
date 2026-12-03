import { get, set, del } from 'idb-keyval';

// Evidence photos live in IndexedDB (not localStorage) and are downscaled to a
// small JPEG before saving, so the persisted game state stays tiny.

const MAX_DIM = 1024;
const QUALITY = 0.7;

export async function savePhoto(file: File): Promise<string> {
  const dataUrl = await downscale(file);
  const key = `photo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  await set(key, dataUrl);
  return key;
}

export async function loadPhoto(key: string): Promise<string | undefined> {
  return get<string>(key);
}

export async function deletePhoto(key: string): Promise<void> {
  await del(key);
}

function downscale(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > height && width > MAX_DIM) {
        height = Math.round((height * MAX_DIM) / width);
        width = MAX_DIM;
      } else if (height > MAX_DIM) {
        width = Math.round((width * MAX_DIM) / height);
        height = MAX_DIM;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('no canvas context'));
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', QUALITY));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('image load failed'));
    };
    img.src = url;
  });
}
