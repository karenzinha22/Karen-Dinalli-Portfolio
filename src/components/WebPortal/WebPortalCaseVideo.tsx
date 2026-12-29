import { useEffect, useRef, useState } from 'react';

type WebPortalCaseVideoProps = {
  src: string;
  poster: string;
  label: string;
  caption?: string;
  width?: number;
  height?: number;
};

export function WebPortalCaseVideo({
  src,
  poster,
  label,
  caption,
  width = 1280,
  height = 720,
}: WebPortalCaseVideoProps) {
  const frameRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [nearView, setNearView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReduceMotion(media.matches);
    syncMotion();
    media.addEventListener('change', syncMotion);
    return () => media.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNearView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px 0px' },
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed) return;

    if (!nearView || reduceMotion) {
      video.pause();
      return;
    }

    if (video.readyState === 0) {
      video.load();
    }

    const play = video.play();
    if (play) {
      play.catch(() => {
        // Autoplay can be blocked; the poster remains visible.
      });
    }
  }, [nearView, reduceMotion, failed]);

  const shouldLoadVideo = nearView && !reduceMotion && !failed;

  return (
    <figure ref={frameRef} className="wp-problem-video">
      <div className="wp-problem-video__frame">
        {failed ? (
          <img src={poster} alt={label} width={width} height={height} />
        ) : (
          <video
            ref={videoRef}
            poster={poster}
            width={width}
            height={height}
            muted
            loop
            playsInline
            preload={shouldLoadVideo ? 'metadata' : 'none'}
            autoPlay={shouldLoadVideo}
            disablePictureInPicture
            aria-label={label}
            onError={() => setFailed(true)}
          >
            {shouldLoadVideo ? <source src={src} type="video/mp4" /> : null}
          </video>
        )}
      </div>
      {caption ? <figcaption className="wp-caption">{caption}</figcaption> : null}
    </figure>
  );
}
