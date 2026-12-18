/**
 * Applies a dual-layer MBS Properties logo watermark onto an uploaded property image:
 * 1) Subtle centered ghost watermark (~18% opacity) to discourage cropping theft.
 * 2) Crisp bottom-right dark-glass corner badge with official white MBS logo.
 * Also resizes overly large photos (max 1800px) for fast page loading.
 */
export async function applyMbsLogoWatermark(file: File): Promise<{ blob: Blob; ext: string; mime: string }> {
  const loadImage = (src: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
      img.src = src;
    });

  const objectUrl = URL.createObjectURL(file);

  try {
    const [photo, logo] = await Promise.all([
      loadImage(objectUrl),
      loadImage('/brand/mbs-logo-white.png'),
    ]);

    const maxWidth = 1800;
    const scale = photo.naturalWidth > maxWidth ? maxWidth / photo.naturalWidth : 1;
    const width = Math.max(1, Math.round(photo.naturalWidth * scale));
    const height = Math.max(1, Math.round(photo.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context is unavailable.');
    }

    // Draw base property photo
    ctx.drawImage(photo, 0, 0, width, height);

    const logoRatio = logo.naturalHeight / Math.max(1, logo.naturalWidth);

    // 1. Subtle centered anti-crop ghost watermark
    const centerLogoWidth = Math.min(width * 0.34, 460);
    const centerLogoHeight = centerLogoWidth * logoRatio;
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 10;
    ctx.drawImage(
      logo,
      (width - centerLogoWidth) / 2,
      (height - centerLogoHeight) / 2,
      centerLogoWidth,
      centerLogoHeight
    );
    ctx.restore();

    // 2. Bottom-right MBS logo badge at 30% transparency (0.70 opacity)
    const badgeLogoWidth = Math.max(96, Math.min(width * 0.19, 240));
    const badgeLogoHeight = badgeLogoWidth * logoRatio;
    const padX = Math.max(10, Math.round(badgeLogoWidth * 0.12));
    const padY = Math.max(7, Math.round(badgeLogoWidth * 0.08));
    const margin = Math.max(14, Math.round(width * 0.025));

    const boxW = badgeLogoWidth + padX * 2;
    const boxH = badgeLogoHeight + padY * 2;
    const boxX = width - boxW - margin;
    const boxY = height - boxH - margin;
    const radius = Math.max(8, Math.round(boxH * 0.16));

    ctx.save();
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = 'rgba(7, 21, 38, 0.55)';
    ctx.strokeStyle = 'rgba(200, 164, 93, 0.7)';
    ctx.lineWidth = Math.max(1.5, Math.round(width * 0.0018));
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, radius);
    ctx.fill();
    ctx.stroke();

    ctx.drawImage(logo, boxX + padX, boxY + padY, badgeLogoWidth, badgeLogoHeight);
    ctx.restore();

    const mime = 'image/webp';
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => {
          if (b) resolve(b);
          else {
            canvas.toBlob(
              (jb) => (jb ? resolve(jb) : reject(new Error('Failed to export watermarked image.'))),
              'image/jpeg',
              0.9
            );
          }
        },
        mime,
        0.9
      );
    });

    const outMime = blob.type || 'image/jpeg';
    const ext = outMime.includes('webp') ? 'webp' : 'jpg';
    return { blob, ext, mime: outMime };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
