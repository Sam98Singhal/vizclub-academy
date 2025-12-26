import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoId?: string; // YouTube ID or similar
  videoUrl?: string; // Direct MP4 URL
}

const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, videoId = "igk5d8ZAmkI", videoUrl }) => {
  const [videoError, setVideoError] = useState(false);
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
      setVideoError(false); // Reset error state on open
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-md transition-opacity duration-300" 
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div className="relative w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.3)] border border-white/10 animate-fade-in-up flex items-center justify-center">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 bg-black/60 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all border border-white/5"
        >
          <X size={24} />
        </button>

        {/* Try to play MP4 if available and no error occurred */}
        {videoUrl && !videoError ? (
          <video 
            src={videoUrl} 
            className="w-full h-full object-contain relative z-20"
            controls 
            autoPlay 
            playsInline
            onError={() => {
              // Avoid logging the full synthetic event to prevent circular JSON errors
              console.warn("Video file failed to load, falling back to YouTube."); 
              setVideoError(true);
            }}
          >
            Your browser does not support the video tag.
          </video>
        ) : (
          /* Fallback or default to YouTube */
          <iframe 
            width="100%" 
            height="100%" 
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&showinfo=0`} 
            title="The Vision" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="relative z-10"
          ></iframe>
        )}
      </div>
    </div>
  );
};

export default VideoModal;