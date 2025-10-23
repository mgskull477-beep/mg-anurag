import React, { useState } from 'react';
import { Course } from '../types';
import { MenuIcon, PlayIcon, SearchIcon, HeartIcon, HomeIcon } from './icons';
import { SideNav } from './SideNav';

interface HomePageProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  onToggleFavorite: (courseId: string) => void;
}

interface CourseCardProps {
  course: Course;
  onSelectCourse: (course: Course) => void;
  onToggleFavorite: (courseId: string) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onSelectCourse, onToggleFavorite }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-6 mx-4">
      <div className="relative">
        <img className="w-full h-48 object-cover" src={course.thumbnailUrl} alt={course.title} />
        <button 
          onClick={() => onToggleFavorite(course.id)} 
          className="absolute top-3 right-3 bg-white/70 backdrop-blur-sm rounded-full p-2 transition-transform duration-200 ease-in-out hover:scale-110"
          aria-label={course.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <HeartIcon className={`w-6 h-6 ${course.isFavorite ? 'text-red-500' : 'text-gray-600'}`} filled={course.isFavorite} />
        </button>
        {course.isFree && (
          <div className="absolute top-3 left-3 bg-white text-blue-600 font-bold px-3 py-1 rounded-md text-sm">FREE</div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg mb-4">{course.title}</h3>
        <button onClick={() => onSelectCourse(course)} className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition-colors">
          Let's Study
        </button>
      </div>
    </div>
  );
};

export const HomePage: React.FC<HomePageProps> = ({ courses, onSelectCourse, onToggleFavorite }) => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);

  const displayedCourses = showFavorites ? courses.filter(c => c.isFavorite) : courses;

  return (
    <div className="w-full min-h-screen bg-gray-100 pb-24">
      <SideNav isOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsNavOpen(true)} className="p-1 -ml-1 text-gray-700">
            <MenuIcon className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold">MG Anurag</h1>
        </div>
        <div className="flex items-center gap-4">
            <a href="https://youtube.com/@anurag_12th" target="_blank" rel="noopener noreferrer" className="bg-red-500 text-white rounded-md p-2 block">
                <PlayIcon className="w-5 h-5" />
            </a>
        </div>
      </header>

      {/* Search and Filter */}
      <div className="p-4 flex items-center gap-3">
        <div className="relative flex-grow">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search Here...."
            className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button 
          onClick={() => setShowFavorites(!showFavorites)} 
          className={`font-semibold px-4 py-2.5 rounded-lg whitespace-nowrap transition-colors ${showFavorites ? 'bg-pink-100 text-pink-600' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
        >
          {showFavorites ? 'Show All' : 'My Favourite'}
        </button>
      </div>

      {/* Course List */}
      <main>
        {displayedCourses.length > 0 ? (
          displayedCourses.map(course => (
            <CourseCard key={course.id} course={course} onSelectCourse={onSelectCourse} onToggleFavorite={onToggleFavorite} />
          ))
        ) : (
          <div className="text-center mt-20 px-4 text-gray-500">
            <HeartIcon className="w-16 h-16 mx-auto text-red-200 mb-4" filled={true} />
            <h3 className="text-lg font-semibold text-gray-700">No Favourites Yet</h3>
            <p>Tap the heart on any course to add it here.</p>
         </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_5px_rgba(0,0,0,0.1)] rounded-t-2xl p-2 flex justify-around items-center">
        <button onClick={() => setShowFavorites(false)} className={`flex flex-col items-center transition-colors ${!showFavorites ? 'text-indigo-600' : 'text-gray-500'}`}>
          <HomeIcon className="w-7 h-7" />
          <span className="text-xs font-semibold">My Batch</span>
        </button>
        <button onClick={() => setShowFavorites(true)} className={`flex flex-col items-center transition-colors ${showFavorites ? 'text-indigo-600' : 'text-gray-500'}`}>
          <HeartIcon className="w-7 h-7" />
          <span className="text-xs font-semibold">My Favourite</span>
        </button>
      </footer>
    </div>
  );
};