import React from 'react';
import Sidebar from '../components/Sidebar';
import { Users, Calendar, BookOpen, Award } from 'lucide-react';

const FacultyDashboard = ({ user, onLogout }) => {
  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} active="dashboard" onLogout={onLogout} />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8" data-testid="faculty-dashboard-title">
            Faculty Dashboard
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass p-6 rounded-2xl" data-testid="my-students-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">My Students</h3>
                <Users size={24} className="text-sky-500" />
              </div>
              <p className="text-3xl font-bold">56</p>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="classes-today-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">Classes Today</h3>
                <Calendar size={24} className="text-purple-500" />
              </div>
              <p className="text-3xl font-bold">4</p>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="subjects-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">Subjects</h3>
                <BookOpen size={24} className="text-green-500" />
              </div>
              <p className="text-3xl font-bold">3</p>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="pending-evaluations-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">Pending Evaluations</h3>
                <Award size={24} className="text-orange-500" />
              </div>
              <p className="text-3xl font-bold">12</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;