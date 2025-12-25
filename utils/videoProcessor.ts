
import { VideoFrame } from "../types";

export const extractFrames = (videoFile: File, count: number = 8): Promise<VideoFrame[]> => {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    const url = URL.createObjectURL(videoFile);
    video.src = url;
    video.load();

    video.onloadedmetadata = async () => {
      const duration = video.duration;
      const frames: VideoFrame[] = [];
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        reject(new Error("Failed to create canvas context"));
        return;
      }

      // We want to sample frames at regular intervals
      const interval = duration / (count + 1);

      for (let i = 1; i <= count; i++) {
        const time = i * interval;
        video.currentTime = time;
        
        await new Promise((res) => {
          video.onseeked = () => {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            // Compress image to save tokens and bandwidth
            const base64 = canvas.toDataURL('image/jpeg', 0.6);
            frames.push({ base64, timestamp: time });
            res(true);
          };
        });
      }

      URL.revokeObjectURL(url);
      resolve(frames);
    };

    video.onerror = (err) => {
      reject(err);
    };
  });
};
