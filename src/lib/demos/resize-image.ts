// src/lib/demos/resize-image.ts
// The same resize function the One Height admin runs before every photo
// upload, copied from src/lib/components/admin/PropertyForm.svelte in that
// project. The demo calls this exact code, so what you see is what the
// admin does.
//
// HOW IT WORKS:
// 1. createImageBitmap decodes the photo. imageOrientation 'from-image'
//    applies the phone's rotation flag, so a portrait photo stays upright.
// 2. If it's wider than maxWidth, the height is scaled by the same ratio,
//    so nothing gets stretched.
// 3. The bitmap is drawn onto a canvas of the new size.
// 4. canvas.toBlob re-encodes it as JPEG at the given quality.
//
// WHY in the browser and not on the server:
// The photo shrinks before it leaves the phone, so the upload itself is
// smaller and faster, and the server never handles a 6 MB original.
//
// WHERE IT CAN BREAK:
// - Very old browsers without createImageBitmap: the caller catches the
//   error and keeps the original file.
// - toBlob can return null (out of memory on a huge image): we return the
//   original instead of nothing.
// - A PNG with transparency becomes JPEG, so transparent areas turn black.
//   Fine for property photos, wrong for logos.

export async function resizeImage(file: File, maxWidth = 1600, quality = 0.8): Promise<File> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  let width = bitmap.width;
  let height = bitmap.height;
  if (width > maxWidth) {
    height = Math.round((height * maxWidth) / width);
    width = maxWidth;
  }
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return file;
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const blob: Blob | null = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/jpeg', quality)
  );
  if (!blob) return file;
  const name = file.name.replace(/\.[^.]+$/, '') + '.jpg';
  return new File([blob], name, { type: 'image/jpeg' });
}

/** Reads a file's pixel size, for showing before and after. */
export async function dimensions(file: File): Promise<{ width: number; height: number }> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const size = { width: bitmap.width, height: bitmap.height };
  bitmap.close();
  return size;
}

/** 3.4 MB, 812 KB. Uses 1024 steps, the way Windows Explorer shows sizes. */
export function fileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
