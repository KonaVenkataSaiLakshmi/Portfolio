// Plays a numbered image sequence on scroll without decoding on the main thread.
// Compressed frames stay in memory; only the frames around the current one are decoded.
const DECODED_RANGE = 10;
const MAX_DOWNLOADS = 6;
const MAX_DECODES = 3;

// Every 16th frame first, then the gaps, so the whole scroll range works early on.
const loadOrder = (count) => {
  const order = [];
  const seen = new Set();
  for (const step of [16, 8, 4, 2, 1]) {
    for (let index = 0; index < count; index += step) {
      if (!seen.has(index)) {
        seen.add(index);
        order.push(index);
      }
    }
  }
  return order;
};

export const createFrameSequence = ({ count, urlFor, draw, onError }) => {
  const controller = new AbortController();
  const queue = loadOrder(count);
  const blobs = new Map();
  const bitmaps = new Map();
  const decoding = new Set();
  let target = 0;
  let shown = null;
  let started = false;
  let stopped = false;

  const nearest = (indexes) => {
    let best = null;
    for (const index of indexes) {
      if (best === null || Math.abs(index - target) < Math.abs(best - target)) best = index;
    }
    return best;
  };

  const paint = (force = false) => {
    const index = nearest(bitmaps.keys());
    // With nothing ready, the last picture stays on the canvas.
    if (index === null || (index === shown && !force)) return;
    draw(bitmaps.get(index));
    shown = index;
  };

  const decodeNearby = () => {
    if (stopped) return;
    const fallback = nearest(blobs.keys());
    const isWanted = (index) => index === fallback || Math.abs(index - target) <= DECODED_RANGE;

    for (const [index, bitmap] of bitmaps) {
      if (!isWanted(index)) {
        bitmap.close();
        bitmaps.delete(index);
      }
    }

    const waiting = [...blobs.keys()]
      .filter((index) => isWanted(index) && !bitmaps.has(index) && !decoding.has(index))
      .sort((a, b) => Math.abs(a - target) - Math.abs(b - target));

    for (const index of waiting.slice(0, MAX_DECODES - decoding.size)) {
      decoding.add(index);
      createImageBitmap(blobs.get(index))
        .then((bitmap) => {
          if (stopped) {
            bitmap.close();
            return;
          }
          bitmaps.set(index, bitmap);
          paint();
        })
        .catch(() => blobs.delete(index))
        .finally(() => {
          decoding.delete(index);
          decodeNearby();
        });
    }
  };

  const downloadNext = async () => {
    while (queue.length > 0 && !stopped) {
      const index = queue.shift();
      try {
        const response = await fetch(urlFor(index), { signal: controller.signal, priority: "low" });
        if (!response.ok) throw new Error(`Frame ${index} returned ${response.status}`);
        blobs.set(index, await response.blob());
        decodeNearby();
      } catch {
        // A missing frame is covered by its nearest neighbor.
      }
    }
  };

  return {
    start() {
      if (started || stopped) return;
      started = true;
      Promise.all(Array.from({ length: MAX_DOWNLOADS }, downloadNext)).then(() => {
        if (!stopped && blobs.size === 0) onError?.();
      });
    },
    show(index) {
      const next = Math.max(0, Math.min(Math.round(index), count - 1));
      if (next === target) return;
      target = next;
      paint();
      decodeNearby();
    },
    redraw: () => paint(true),
    destroy() {
      stopped = true;
      controller.abort();
      bitmaps.forEach((bitmap) => bitmap.close());
      bitmaps.clear();
      blobs.clear();
    },
  };
};
