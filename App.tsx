import React, { useState } from 'react';
import { HomePage } from './components/HomePage';
import { CourseDetailPage } from './components/CourseDetailPage';
import { UnitDetailPage } from './components/UnitDetailPage';
import { VideoPage } from './components/VideoPage';
import { VideoPlayerPage } from './components/VideoPlayerPage';
import { Course, Unit, Lecture } from './types';
import { mockCourses } from './data';
// Uncomment the lines below to use Firebase
// import { db } from './firebaseConfig';
// import { collection, getDocs } from 'firebase/firestore';

type Page = 'home' | 'course' | 'unit' | 'video' | 'player';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(null);

  // Note: Using mock data by default. To fetch from Firebase, uncomment this block
  // and the related imports above. Make sure your firebaseConfig.ts is set up.
  /*
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "courses"));
        const coursesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Course[];
        // To see courses from both mock data and firebase, you can do this:
        // setCourses([...mockCourses, ...coursesData]);
        // Or to only use firebase:
        if (coursesData.length > 0) {
            setCourses(coursesData);
        }
      } catch (error) {
        console.error("Error fetching courses from Firestore: ", error);
        // Fallback to mock data if Firestore fails
        setCourses(mockCourses);
      }
    };
    fetchCourses();
  }, []);
  */

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    setCurrentPage('course');
  };

  const handleSelectUnit = (unit: Unit) => {
    setSelectedUnit(unit);
    setCurrentPage('unit');
  };

  const handleSelectLecture = (lecture: Lecture) => {
    setSelectedLecture(lecture);
    setCurrentPage('video');
  };

  const handleWatchOnline = (lecture: Lecture) => {
    setSelectedLecture(lecture);
    setCurrentPage('player');
  };

  const handleToggleFavorite = (courseId: string) => {
    setCourses(prevCourses =>
      prevCourses.map(course =>
        course.id === courseId
          ? { ...course, isFavorite: !course.isFavorite }
          : course
      )
    );
  };

  const handleBack = () => {
    if (currentPage === 'player') {
      setCurrentPage('video');
    } else if (currentPage === 'video') {
      setCurrentPage('unit');
    } else if (currentPage === 'unit') {
      setCurrentPage('course');
    } else if (currentPage === 'course') {
      setCurrentPage('home');
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage courses={courses} onSelectCourse={handleSelectCourse} onToggleFavorite={handleToggleFavorite} />;
      case 'course':
        if (selectedCourse) {
          return <CourseDetailPage course={selectedCourse} onSelectUnit={handleSelectUnit} onBack={handleBack} />;
        }
        // Fallback to home if no course is selected
        setCurrentPage('home');
        return null;
      case 'unit':
        if (selectedUnit) {
          return <UnitDetailPage unit={selectedUnit} onSelectLecture={handleSelectLecture} onBack={handleBack} />;
        }
        // Fallback
        setCurrentPage('course');
        return null;
      case 'video':
        if (selectedLecture) {
          return <VideoPage lecture={selectedLecture} onWatchOnline={handleWatchOnline} onBack={handleBack} />;
        }
        // Fallback
        setCurrentPage('unit');
        return null;
      case 'player':
        if (selectedLecture) {
          return <VideoPlayerPage lecture={selectedLecture} onBack={handleBack} />;
        }
        // Fallback
        setCurrentPage('video');
        return null;
      default:
        return <HomePage courses={courses} onSelectCourse={handleSelectCourse} onToggleFavorite={handleToggleFavorite} />;
    }
  };

  return <div className="max-w-md mx-auto bg-white shadow-lg">{renderPage()}</div>;
};

export default App;