import React from 'react';
import Sidebar from '../components/Sidebar';
import { BookOpen, Plus } from 'lucide-react';
import { toast } from 'sonner';

const AcademicManagement = ({ user, onLogout }) => {
  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} active="academic" onLogout={onLogout} />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold" data-testid="academic-management-title">
              Academic Management
            </h1>
            <button
              data-testid="add-course-button"
              className="btn-primary flex items-center gap-2"
              onClick={() => toast.info('Add Course feature coming soon')}
            >
              <Plus size={20} />
              <span>Add Course</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-2xl" data-testid="courses-section">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen size={24} className="text-sky-500" />
                <h2 className="text-2xl font-bold">Courses</h2>
              </div>
              <p className="text-gray-600 mb-4">Manage courses and curriculum</p>
              <button className="w-full py-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                View All Courses
              </button>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="subjects-section">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen size={24} className="text-purple-500" />
                <h2 className="text-2xl font-bold">Subjects</h2>
              </div>
              <p className="text-gray-600 mb-4">Manage subjects and syllabus</p>
              <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                View All Subjects
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademicManagement;