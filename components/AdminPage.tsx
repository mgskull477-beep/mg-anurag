
{/* Fix: This file was placeholder text. Creating the AdminPage component. */}
import React, { useState } from 'react';
import { db } from '../firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';
import { ArrowLeftIcon } from './icons';

interface AdminPageProps {
    onBack: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onBack }) => {
    const [courseTitle, setCourseTitle] = useState('');
    const [thumbnailUrl, setThumbnailUrl] = useState('');
    const [isFree, setIsFree] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!courseTitle || !thumbnailUrl) {
            setMessage('Please fill in all fields.');
            return;
        }

        setIsSubmitting(true);
        setMessage('');

        try {
            await addDoc(collection(db, "courses"), {
                title: courseTitle,
                thumbnailUrl: thumbnailUrl,
                isFree: isFree,
                isFavorite: false, // Default value
                units: [], // Default value
            });
            setMessage('Course added successfully!');
            setCourseTitle('');
            setThumbnailUrl('');
            setIsFree(false);
        } catch (error) {
            console.error("Error adding document: ", error);
            setMessage('Failed to add course. Please check console for details.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full min-h-screen bg-gray-100">
            <header className="bg-white shadow-sm p-4 flex items-center gap-4 sticky top-0 z-10">
                <button onClick={onBack} className="text-gray-700">
                    <ArrowLeftIcon className="w-6 h-6" />
                </button>
                <h1 className="text-xl font-bold">Admin Panel</h1>
            </header>

            <main className="p-4">
                <div className="bg-white rounded-2xl shadow-md p-6">
                    <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Add New Course</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="courseTitle" className="block text-sm font-medium text-gray-700">
                                Course Title
                            </label>
                            <input
                                type="text"
                                id="courseTitle"
                                value={courseTitle}
                                onChange={(e) => setCourseTitle(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="e.g., Introduction to React"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="thumbnailUrl" className="block text-sm font-medium text-gray-700">
                                Thumbnail URL
                            </label>
                            <input
                                type="text"
                                id="thumbnailUrl"
                                value={thumbnailUrl}
                                onChange={(e) => setThumbnailUrl(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="https://picsum.photos/800/450"
                                required
                            />
                        </div>
                        <div className="flex items-center">
                            <input
                                id="isFree"
                                type="checkbox"
                                checked={isFree}
                                onChange={(e) => setIsFree(e.target.checked)}
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                            />
                            <label htmlFor="isFree" className="ml-2 block text-sm text-gray-900">
                                Is this course free?
                            </label>
                        </div>
                        <div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300"
                            >
                                {isSubmitting ? 'Adding...' : 'Add Course'}
                            </button>
                        </div>
                    </form>
                    {message && (
                        <p className={`mt-4 text-center text-sm ${message.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
                            {message}
                        </p>
                    )}
                </div>
            </main>
        </div>
    );
};
