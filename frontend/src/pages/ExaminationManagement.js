import React from 'react';
import Sidebar from '../components/Sidebar';
import { Award, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const ExaminationManagement = ({ user, onLogout }) => {
  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} active="examination" onLogout={onLogout} />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8" data-testid="examination-management-title">
            Examination Management
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-2xl" data-testid="exams-section">
              <div className="flex items-center gap-3 mb-4">
                <Calendar size={24} className="text-sky-500" />
                <h2 className="text-2xl font-bold">Examinations</h2>
              </div>
              <p className="text-gray-600 mb-4">View examination schedule</p>
              <div className="text-center py-8">
                <p className="text-gray-500">No upcoming examinations</p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="results-section">
              <div className="flex items-center gap-3 mb-4">
                <Award size={24} className="text-purple-500" />
                <h2 className="text-2xl font-bold">Results</h2>
              </div>
              <p className="text-gray-600 mb-4">View examination results</p>
              <div className="text-center py-8">
                <p className="text-gray-500">No results published yet</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExaminationManagement;