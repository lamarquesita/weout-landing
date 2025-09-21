"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface VideoBackgroundProps {
  src: string;
  mobileSrc?: string;
  className?: string;
}

export function VideoBackground({ 
  src, 
  mobileSrc, 
  className = "" 
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Memoized mobile check to prevent unnecessary re-renders
  const checkMobile = useCallback(() => {
    const mobile = window.innerWidth < 768;
    if (mobile !== isMobile) {
      setIsMobile(mobile);
    }
  }, [isMobile]);

  useEffect(() => {
    // Initial check
    checkMobile();

    // Throttled resize listener for better performance
    let timeoutId: NodeJS.Timeout;
    const throttledResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(checkMobile, 100);
    };

    window.addEventListener('resize', throttledResize);
    return () => {
      window.removeEventListener('resize', throttledResize);
      clearTimeout(timeoutId);
    };
  }, [checkMobile]);

  useEffect(() => {
    const video = videoRef.current;
    if (video && isVideoLoaded) {
      // Use intersection observer for better performance
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              video.play().catch(() => {
                // Silently handle autoplay failures
              });
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(video);
      return () => observer.disconnect();
    }
  }, [isVideoLoaded]);

  const videoSource = isMobile && mobileSrc ? mobileSrc : src;

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Optimized fallback background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-green-50 via-green-100/50 to-white" 
        style={{
          background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.60) 0%, rgba(0, 0, 0, 0.60) 100%)'
        }} 
      />
      
      <video
        ref={videoRef}
        className="h-full w-full object-cover object-center"
        autoPlay
        loop
        muted
        playsInline
        preload={isMobile ? "none" : "metadata"}
        onLoadedData={() => setIsVideoLoaded(true)}
        onError={() => {
          console.log("Video failed to load, using fallback background");
        }}
        key={videoSource}
        poster="/hero-poster.jpg" // Add a poster image for faster loading
      >
        <source src={videoSource} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Optimized gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent md:from-black/10" />
    </div>
  );
}