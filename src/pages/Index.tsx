import { useEffect, useRef } from "react";
import HeroSection from "@/components/HeroSection";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_065045_c44942da-53c6-4804-b734-f9e07fc22e08.mp4";

const FADE_DURATION = 0.5; // seconds, both fade-in and fade-out
const REPLAY_DELAY_MS = 100;

const Index = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // JS-controlled fade loop: 0.5s fade-in at start, 0.5s fade-out at end.
    const tick = () => {
      const duration = video.duration;
      if (Number.isFinite(duration) && duration > 0) {
        const t = video.currentTime;
        const fadeIn = Math.min(t / FADE_DURATION, 1);
        const fadeOut = Math.min(
          Math.max((duration - t) / FADE_DURATION, 0),
          1
        );
        video.style.opacity = String(Math.min(fadeIn, fadeOut));
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const handleEnded = () => {
      video.style.opacity = "0";
      window.setTimeout(() => {
        video.currentTime = 0;
        void video.play();
      }, REPLAY_DELAY_MS);
    };

    video.addEventListener("ended", handleEnded);
    void video.play().catch(() => {
      /* autoplay may require user interaction in some browsers */
    });
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Background video, no gradient overlays */}
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0 }}
      />

      {/* All content above the video */}
      <div className="relative z-10">
        <HeroSection />
      </div>
    </div>
  );
};

export default Index;
