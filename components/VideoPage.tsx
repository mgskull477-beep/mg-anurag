
import React from 'react';
import { Lecture } from '../types';
import { ArrowLeftIcon, CalendarIcon, WatchIcon } from './icons';

interface VideoPageProps {
  lecture: Lecture;
  onWatchOnline: (lecture: Lecture) => void;
  onBack: () => void;
}

export const VideoPage: React.FC<VideoPageProps> = ({ lecture, onWatchOnline, onBack }) => {
  return (
    <div className="w-full min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm p-4 flex items-center gap-4 sticky top-0 z-10">
        <button onClick={onBack} className="text-gray-700">
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold truncate">{lecture.title}</h1>
      </header>

      <main className="p-4">
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <img src={lecture.thumbnailUrl} alt={lecture.title} className="w-full h-56 object-cover" />
          <div className="p-4">
            <h2 className="bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg text-center mb-4">{lecture.title}</h2>
            <div className="flex items-center justify-center gap-2 text-gray-500 bg-gray-200 py-2 rounded-lg">
                <CalendarIcon className="w-5 h-5" />
                <span>{lecture.date}</span>
            </div>
          </div>
        </div>

        <div className="mt-8">
            <button onClick={() => onWatchOnline(lecture)} className="w-full bg-black text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-3 hover:bg-gray-800 transition-colors">
                Watch Online
                <WatchIcon className="w-6 h-6"/>
            </button>
        </div>
      </main>
    </div>
  );
};