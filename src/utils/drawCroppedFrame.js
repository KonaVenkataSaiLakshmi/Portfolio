// The bottom strip of the generated clips is left out of the picture. The sides are
// trimmed by the same share, so the frame keeps its shape and stays centered.
const VISIBLE_SHARE = 0.925;

export const drawCroppedFrame = (ctx, img, x, y, width, height) => {
  const sourceWidth = img.naturalWidth * VISIBLE_SHARE;
  const sourceHeight = img.naturalHeight * VISIBLE_SHARE;
  ctx.drawImage(img, (img.naturalWidth - sourceWidth) / 2, 0, sourceWidth, sourceHeight, x, y, width, height);
};
