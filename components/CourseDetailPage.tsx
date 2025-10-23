
import React from 'react';
import { Course, Unit } from '../types';
import { ArrowLeftIcon, VideoIcon, NoteIcon, DppIcon } from './icons';

interface CourseDetailPageProps {
  course: Course;
  onSelectUnit: (unit: Unit) => void;
  onBack: () => void;
}

const UnitCard: React.FC<{ unit: Unit, onSelectUnit: (unit: Unit) => void }> = ({ unit, onSelectUnit }) => (
  <div onClick={() => onSelectUnit(unit)} className="bg-white rounded-2xl shadow-md mb-4 p-4 flex items-start gap-4 cursor-pointer">
    <div className="w-1.5 h-16 bg-indigo-500 rounded-full mt-1"></div>
    <div className="flex-grow">
      <h3 className="font-bold text-gray-800 text-md mb-3">{unit.title}</h3>
      <div className="flex items-center gap-4 text-gray-500 text-sm">
        <span className="flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full">
          <VideoIcon className="w-4 h-4" /> {unit.videoCount} Videos
        </span>
        <span className="flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full">
          <NoteIcon className="w-4 h-4" /> {unit.noteCount} Notes
        </span>
        <span className="flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full">
          <DppIcon className="w-4 h-4" /> {unit.dppCount} DPP
        </span>
      </div>
    </div>
  </div>
);


export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({ course, onSelectUnit, onBack }) => {
  return (
    <div className="w-full min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm p-4 flex items-center gap-4 sticky top-0 z-10">
        <button onClick={onBack} className="text-gray-700">
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold">{course.title}</h1>
      </header>

      <main className="p-4">
        {course.units.length > 0 ? (
          course.units.map(unit => (
            <UnitCard key={unit.id} unit={unit} onSelectUnit={onSelectUnit} />
          ))
        ) : (
          <div className="text-center mt-20 text-gray-500">
             <p className="text-lg">No units available for this course yet.</p>
          </div>
        )}
      </main>
    </div>
  );
};