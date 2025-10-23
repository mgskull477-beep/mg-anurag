
import React, { useState } from 'react';
import { Unit, Lecture } from '../types';
import { ArrowLeftIcon, CalendarIcon } from './icons';

interface UnitDetailPageProps {
  unit: Unit;
  onSelectLecture: (lecture: Lecture) => void;
  onBack: () => void;
}

const LectureCard: React.FC<{ lecture: Lecture, onSelectLecture: (lecture: Lecture) => void }> = ({ lecture, onSelectLecture }) => (
    <div onClick={() => onSelectLecture(lecture)} className="bg-white rounded-2xl shadow-md mb-4 p-4 flex items-center gap-4 cursor-pointer">
        <div className="relative flex-shrink-0">
            <img src={lecture.thumbnailUrl} alt={lecture.title} className="w-32 h-20 object-cover rounded-lg" />
            <span className="absolute bottom-1 right-1 bg-black/60 text-white text-xs px-1.5 py-0.5 rounded">{lecture.duration}</span>
        </div>
        <div className="flex-grow">
            <h3 className="font-bold text-gray-800 text-md mb-2">{lecture.title}</h3>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
                <CalendarIcon className="w-4 h-4" />
                <span>{lecture.date}</span>
            </div>
        </div>
    </div>
);

const EmptyState: React.FC<{ message: string }> = ({ message }) => (
    <div className="flex flex-col items-center justify-center text-center mt-20 text-gray-500">
        <svg className="w-24 h-24 text-indigo-200 mb-4" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M15 4H9V6H15V4ZM15 7H9V9H15V7Z" fillOpacity="0.5"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M9 10H15V12H9V10Z" fillOpacity="0.5"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M5 2C3.34315 2 2 3.34315 2 5V19C2 20.6569 3.34315 22 5 22H19C20.6569 22 22 20.6569 22 19V5C22 3.34315 20.6569 2 19 2H5ZM4 5C4 4.44772 4.44772 4 5 4H19C19.5523 4 20 4.44772 20 5V19C20 19.5523 19.5523 20 19 20H5C4.44772 20 4 19.5523 4 19V5Z" />
        </svg>
        <p className="text-lg font-semibold text-indigo-500">{message}</p>
    </div>
);

export const UnitDetailPage: React.FC<UnitDetailPageProps> = ({ unit, onSelectLecture, onBack }) => {
  const [activeTab, setActiveTab] = useState<'lectures' | 'notes'>('lectures');

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm p-4 flex items-center gap-4 sticky top-0 z-10">
        <button onClick={onBack} className="text-gray-700">
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold">{unit.title}</h1>
      </header>

      {/* Tabs */}
      <div className="bg-white flex border-b">
        <button 
          onClick={() => setActiveTab('lectures')}
          className={`flex-1 py-3 text-center font-semibold transition-colors ${activeTab === 'lectures' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
        >
          LECTURES
        </button>
        <button 
          onClick={() => setActiveTab('notes')}
          className={`flex-1 py-3 text-center font-semibold transition-colors ${activeTab === 'notes' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
        >
          NOTES
        </button>
      </div>

      <main className="p-4">
        {activeTab === 'lectures' && (
          <div>
            {unit.lectures.length > 0 ? (
              unit.lectures.map(lecture => (
                <LectureCard key={lecture.id} lecture={lecture} onSelectLecture={onSelectLecture} />
              ))
            ) : (
              <EmptyState message="No Lectures Found...!!" />
            )}
          </div>
        )}
        {activeTab === 'notes' && (
           <EmptyState message="No Notes Found...!!" />
        )}
      </main>
    </div>
  );
};