
import React, { useRef, useState, useEffect } from 'react';
import { IMAGES } from '../constants';

interface CameraViewProps {
  onBack: () => void;
  onCapture: (base64: string) => void;
}

const CameraView: React.FC<CameraViewProps> = ({ onBack, onCapture }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    const initCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' },
          audio: false 
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    };
    initCamera();
    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const handleCapture = () => {
    setIsRecording(true);
    // Simulate recording duration
    setTimeout(() => {
      if (canvasRef.current && videoRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        ctx?.drawImage(videoRef.current, 0, 0);
        const base64 = canvasRef.current.toDataURL('image/jpeg').split(',')[1];
        onCapture(base64);
      }
    }, 2000);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark overflow-hidden h-screen w-full flex flex-col">
      <div className="relative z-20 flex items-center justify-between p-4 pt-6 bg-transparent">
        <div 
          onClick={onBack}
          className="flex items-center justify-center size-10 rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-sm text-[#151415] dark:text-white cursor-pointer"
        >
          <span className="material-symbols-outlined">chevron_left</span>
        </div>
        <h2 className="text-[#151415] dark:text-white text-lg font-bold leading-tight tracking-tight">Breathing Measurement</h2>
        <div className="flex items-center justify-center size-10 rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-sm text-[#151415] dark:text-white cursor-pointer">
          <span className="material-symbols-outlined">help</span>
        </div>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            ref={videoRef}
            autoPlay 
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute inset-0 z-10 camera-mask pointer-events-none"></div>
        <div className="relative z-20 w-64 h-64 border-2 border-primary/60 shadow-[0_0_0_4px_rgba(251,244,216,0.3)] rounded-[3rem] flex items-center justify-center">
          <div className="absolute inset-0 rounded-[3rem] bg-primary/10 border border-primary/20 animate-pulse"></div>
          <div className="size-2 rounded-full bg-accent-yellow shadow-sm"></div>
        </div>

        <div className="mt-12 px-6 z-20">
          <div className="bg-white/90 dark:bg-black/60 backdrop-blur-md px-6 py-4 rounded-xl shadow-lg border border-white/20">
            <p className="text-[#151415] dark:text-white text-base font-medium leading-normal text-center">
              {isRecording ? "Analyzing breathing patterns..." : "Please record while your cat is quiet or sleeping"}
            </p>
            <div className="flex justify-center mt-2 gap-1">
              <div className={`w-1.5 h-1.5 rounded-full ${isRecording ? 'bg-primary' : 'bg-primary/40'}`}></div>
              <div className={`w-1.5 h-1.5 rounded-full ${isRecording ? 'bg-primary' : 'bg-primary/40'}`}></div>
              <div className={`w-1.5 h-1.5 rounded-full ${isRecording ? 'bg-primary' : 'bg-primary/40'}`}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-30 pb-8 pt-4 bg-background-light dark:bg-background-dark rounded-t-[2.5rem] -mt-8 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-center gap-10 p-6 mb-2">
          <button className="flex items-center justify-center rounded-full size-12 bg-primary/20 dark:bg-white/10 text-primary">
            <span className="material-symbols-outlined">photo_library</span>
          </button>
          <button 
            disabled={isRecording}
            onClick={handleCapture}
            className={`relative flex items-center justify-center rounded-full size-20 transition-all ${isRecording ? 'bg-red-500' : 'bg-accent-yellow'} text-neutral-800 shadow-xl border-4 border-white dark:border-background-dark`}
          >
            <span className="material-symbols-outlined !text-4xl">{isRecording ? 'stop_circle' : 'videocam'}</span>
            <span className="absolute -bottom-1 text-[10px] font-bold tracking-widest uppercase">
              {isRecording ? 'REC' : 'START'}
            </span>
          </button>
          <button className="flex items-center justify-center rounded-full size-12 bg-primary/20 dark:bg-white/10 text-primary">
            <span className="material-symbols-outlined">flare</span>
          </button>
        </div>

        <div className="flex gap-2 border-t border-neutral-100 dark:border-neutral-800 px-6 pt-4">
          <div className="flex flex-1 flex-col items-center justify-center gap-1 text-[#747075]">
            <span className="material-symbols-outlined">home</span>
            <p className="text-xs font-medium">Home</p>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-1 text-[#151415] dark:text-white">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>air</span>
            <p className="text-xs font-semibold">Measure</p>
            <div className="h-1 w-1 bg-primary rounded-full"></div>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-1 text-[#747075]">
            <span className="material-symbols-outlined">monitor_heart</span>
            <p className="text-xs font-medium">Health</p>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-1 text-[#747075]">
            <span className="material-symbols-outlined">pets</span>
            <p className="text-xs font-medium">Profile</p>
          </div>
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default CameraView;
