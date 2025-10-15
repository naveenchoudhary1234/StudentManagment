import React from 'react';
import Sidebar from '../components/Sidebar';
import { Calendar, Plus } from 'lucide-react';
import { toast } from 'sonner';

const AttendanceManagement = ({ user, onLogout }) => {
  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} active="attendance" onLogout={onLogout} />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold" data-testid="attendance-management-title">
              Attendance Management
            </h1>
            <button
              data-testid="mark-attendance-button"
              className="btn-primary flex items-center gap-2"
              onClick={() => toast.info('Mark Attendance feature coming soon')}
            >
              <Plus size={20} />
              <span>Mark Attendance</span>
            </button>
          </div>

          <div className="glass p-6 rounded-2xl" data-testid="attendance-section">
            <div className="flex items-center gap-3 mb-4">
              <Calendar size={24} className="text-sky-500" />
              <h2 className="text-2xl font-bold">Attendance Records</h2>
            </div>
            <p className="text-gray-600 mb-4">View and manage student attendance</p>
            <div className="text-center py-12">
              <p className="text-gray-500">No attendance records found</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceManagement;