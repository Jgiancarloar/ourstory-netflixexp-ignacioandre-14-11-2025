import React, { useState, useEffect, useRef } from "react";

const IntroNetflix = ({ onFinish }) => {
  const [showVideo, setShowVideo] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    // Cuando termine el video
    const handleEnded = () => {
      setShowVideo(false);
      if (onFinish) onFinish(); // para que el padre sepa que terminó
    };

    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("ended", handleEnded);
    };
  }, [onFinish]);

  if (!showVideo) return null; // desaparece después de terminar

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <video
        ref={videoRef}
        src="./intro-netflix.mp4"
        autoPlay
        muted
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default IntroNetflix;
