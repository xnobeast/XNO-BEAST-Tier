import { useEffect, useRef, useState } from 'react';

const VIDEO_URL = '/assets/aistudio/1127_363507fd.mp4';
const SENSITIVITY = 0.8;
const DAMPING = 10;
const MAX_FRAME_WIDTH = 1440;

interface CachedFrame {
  time: number;
  bitmap: ImageBitmap;
}

type VideoWithRVFC = HTMLVideoElement & {
  requestVideoFrameCallback?: (
    callback: (now: number, metadata: { mediaTime: number }) => void
  ) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

function drawCoverFrame(
  ctx: CanvasRenderingContext2D,
  bitmap: ImageBitmap,
  cw: number,
  ch: number
) {
  const sw = bitmap.width;
  const sh = bitmap.height;
  if (!sw || !sh || !cw || !ch) return;

  const scale = Math.max(cw / sw, ch / sh);
  const dw = sw * scale;
  const dh = sh * scale;
  const dx = (cw - dw) * 0.7;
  const dy = (ch - dh) * 0.5;

  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(bitmap, dx, dy, dw, dh);
}

function findNearestFrame(frames: CachedFrame[], targetTime: number): CachedFrame | null {
  if (frames.length === 0) return null;
  let lo = 0;
  let hi = frames.length - 1;

  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (frames[mid].time < targetTime) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }

  if (lo > 0) {
    const prevDiff = Math.abs(frames[lo - 1].time - targetTime);
    const currDiff = Math.abs(frames[lo].time - targetTime);
    if (prevDiff < currDiff) return frames[lo - 1];
  }
  return frames[lo];
}

export function ScrubVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const prevXRef = useRef<number | null>(null);
  const prevTouchXRef = useRef<number | null>(null);
  const durationRef = useRef<number>(0);
  const targetTimeRef = useRef<number>(0);
  const displayTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);

  const framesRef = useRef<CachedFrame[]>([]);
  const lastDrawnFrameRef = useRef<CachedFrame | null>(null);
  const canvasReadyRef = useRef(false);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const syncCanvasSize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.floor(window.innerWidth * dpr);
      const nextH = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        const ctx = canvas.getContext('2d');
        if (ctx && lastDrawnFrameRef.current) {
          drawCoverFrame(ctx, lastDrawnFrameRef.current.bitmap, nextW, nextH);
        }
      }
    };

    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize, { passive: true });
    return () => window.removeEventListener('resize', syncCanvasSize);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const decoder = document.createElement('video') as VideoWithRVFC;
    decoder.src = VIDEO_URL;
    decoder.muted = true;
    decoder.playsInline = true;
    decoder.preload = 'auto';
    decoder.playbackRate = 1.5;

    let rvfcId: number | null = null;
    let rafExtractId: number | null = null;
    let lastCapturedTime = -1;

    const captureCurrentFrame = async (mediaTime: number) => {
      if (cancelled || decoder.readyState < 2) return;
      if (Math.abs(mediaTime - lastCapturedTime) < 0.015) return;
      lastCapturedTime = mediaTime;

      try {
        const vw = decoder.videoWidth;
        const vh = decoder.videoHeight;
        if (!vw || !vh) return;

        const targetW = Math.min(vw, MAX_FRAME_WIDTH);
        const targetH = Math.round((vh / vw) * targetW);
        const bitmap = await createImageBitmap(decoder, {
          resizeWidth: targetW,
          resizeHeight: targetH,
          resizeQuality: 'high',
        });

        if (cancelled) {
          bitmap.close();
          return;
        }
        framesRef.current.push({ time: mediaTime, bitmap });
      } catch {
        // Fallback to native <video> scrubbing if bitmap capture fails
      }
    };

    const finishExtraction = () => {
      if (cancelled) return;
      if (framesRef.current.length >= 15) {
        framesRef.current.sort((a, b) => a.time - b.time);
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        const initialFrame = findNearestFrame(framesRef.current, displayTimeRef.current);
        if (canvas && ctx && initialFrame) {
          drawCoverFrame(ctx, initialFrame.bitmap, canvas.width, canvas.height);
          lastDrawnFrameRef.current = initialFrame;
        }
        canvasReadyRef.current = true;
        setCanvasReady(true);
      }
    };

    const stepRVFC = (_now: number, metadata: { mediaTime: number }) => {
      if (cancelled || decoder.ended) return;
      void captureCurrentFrame(metadata.mediaTime);
      if (decoder.requestVideoFrameCallback) {
        rvfcId = decoder.requestVideoFrameCallback(stepRVFC);
      }
    };

    const stepRAF = () => {
      if (cancelled || decoder.ended) return;
      void captureCurrentFrame(decoder.currentTime);
      rafExtractId = requestAnimationFrame(stepRAF);
    };

    const handleLoadedMetadata = () => {
      if (cancelled) return;
      if (Number.isFinite(decoder.duration) && decoder.duration > 0) {
        durationRef.current = decoder.duration;
      }
      void decoder.play().then(() => {
        if (cancelled) return;
        if (decoder.requestVideoFrameCallback) {
          rvfcId = decoder.requestVideoFrameCallback(stepRVFC);
        } else {
          rafExtractId = requestAnimationFrame(stepRAF);
        }
      }).catch(() => {
        // Autoplay of hidden decoder blocked; native <video> scrubbing remains active
      });
    };

    decoder.addEventListener('loadedmetadata', handleLoadedMetadata);
    decoder.addEventListener('ended', finishExtraction);

    return () => {
      cancelled = true;
      if (rvfcId !== null && decoder.cancelVideoFrameCallback) {
        decoder.cancelVideoFrameCallback(rvfcId);
      }
      if (rafExtractId !== null) {
        cancelAnimationFrame(rafExtractId);
      }
      decoder.pause();
      decoder.removeEventListener('loadedmetadata', handleLoadedMetadata);
      decoder.removeEventListener('ended', finishExtraction);
      decoder.src = '';
      decoder.load();
      framesRef.current.forEach((f) => f.bitmap.close());
      framesRef.current = [];
    };
  }, []);

  useEffect(() => {
    const applyDelta = (delta: number) => {
      const video = videoRef.current;
      const duration =
        durationRef.current > 0
          ? durationRef.current
          : video && Number.isFinite(video.duration)
            ? video.duration
            : 0;
      if (duration <= 0) return;

      const width = window.innerWidth || 1;
      const offset = -(delta / width) * SENSITIVITY * duration;
      targetTimeRef.current = Math.max(
        0,
        Math.min(duration, targetTimeRef.current + offset)
      );
    };

    const handleMouseMove = (e: MouseEvent) => {
      const currentX = e.clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }
      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;
      applyDelta(delta);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        prevTouchXRef.current = e.touches[0].clientX;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const currentX = e.touches[0].clientX;
      if (prevTouchXRef.current === null) {
        prevTouchXRef.current = currentX;
        return;
      }
      const delta = currentX - prevTouchXRef.current;
      prevTouchXRef.current = currentX;
      applyDelta(delta);
    };

    const handleTouchEnd = () => {
      prevTouchXRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const diff = targetTimeRef.current - displayTimeRef.current;
      if (Math.abs(diff) > 0.0005) {
        const alpha = 1 - Math.exp(-DAMPING * dt);
        displayTimeRef.current += diff * alpha;
      } else {
        displayTimeRef.current = targetTimeRef.current;
      }

      if (framesRef.current.length >= 15 && canvasReadyRef.current) {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        const nextFrame = findNearestFrame(framesRef.current, displayTimeRef.current);
        if (canvas && ctx && nextFrame && nextFrame !== lastDrawnFrameRef.current) {
          drawCoverFrame(ctx, nextFrame.bitmap, canvas.width, canvas.height);
          lastDrawnFrameRef.current = nextFrame;
        }
      } else {
        const video = videoRef.current;
        if (
          video &&
          Number.isFinite(video.duration) &&
          video.duration > 0 &&
          !isSeekingRef.current &&
          Math.abs(video.currentTime - displayTimeRef.current) > 0.008
        ) {
          isSeekingRef.current = true;
          video.currentTime = displayTimeRef.current;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  const handleSeeked = () => {
    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      return;
    }

    if (Math.abs(video.currentTime - displayTimeRef.current) > 0.012) {
      video.currentTime = displayTimeRef.current;
    } else {
      isSeekingRef.current = false;
    }
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      durationRef.current = video.duration;
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={handleLoadedMetadata}
        onSeeked={handleSeeked}
        aria-hidden="true"
        className={`fixed inset-0 z-0 w-full h-full object-cover pointer-events-none bg-neutral-900 transition-opacity duration-300 ${
          canvasReady ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ objectPosition: '70% center' }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`fixed inset-0 z-0 w-full h-full pointer-events-none transition-opacity duration-300 ${
          canvasReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}
