
import React, { useRef, useEffect } from 'react';
import { MOCK_VIDEOS } from '../constants';
import VideoCard from './VideoCard';

const VideoFeed: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div 
      ref={containerRef}
      className="video-container h-full w-full bg-black scroll-smooth"
    >
      {MOCK_VIDEOS.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
};

export default VideoFeed;
