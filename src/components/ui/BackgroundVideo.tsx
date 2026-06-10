import { useEffect, useRef } from "react";

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Force play on mount to handle autoplay mobile conditions safely
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay blocked or waiting for user interaction:", err);
      });
    }
  }, []);

  return (
    <div 
      id="background-video-container" 
      className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        id="bg-video-element"
        src="https://res.cloudinary.com/dxd5fcgdv/video/upload/v1780952398/kling_20260609_VIDEO_fa_a_um_mo_1254_0_qf2y6i.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-contain sm:object-cover opacity-60 mix-blend-screen"
        style={{ filter: "brightness(0.7) contrast(1.1) saturate(1.2)" }}
      />

      {/* Cybernetic Grid Overlay for Virtual Reality Vibe */}
      <div 
        id="vr-grid-overlay" 
        className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" 
      />

      {/* Futuristic Vignette / Gradient overlays to keep accessibility contrast pristine */}
      <div 
        id="vr-vignette-radial" 
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.85)_95%)] pointer-events-none" 
      />
      <div 
        id="vr-vignette-linear" 
        className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/75 pointer-events-none" 
      />
    </div>
  );
}
