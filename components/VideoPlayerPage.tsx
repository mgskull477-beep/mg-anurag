
import React from 'react';
import { Lecture } from '../types';
import { ArrowLeftIcon } from './icons';

interface VideoPlayerPageProps {
  lecture: Lecture;
  onBack: () => void;
}

export const VideoPlayerPage: React.FC<VideoPlayerPageProps> = ({ lecture, onBack }) => {
  return (
    <div className="w-full h-screen bg-black flex flex-col">
       <header className="bg-black text-white p-4 flex items-center gap-4 z-10 w-full shrink-0">
        <button onClick={onBack}>
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold truncate">{lecture.title}</h1>
      </header>
      <div className="flex-grow flex items-center justify-center">
        <video
          className="w-full h-auto max-h-full"
          src={lecture.videoUrl}
          controls
          autoPlay
        >
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
};