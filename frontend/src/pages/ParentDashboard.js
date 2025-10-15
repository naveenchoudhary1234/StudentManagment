import React from 'react';
import Sidebar from '../components/Sidebar';
import { User, Calendar, DollarSign, Award } from 'lucide-react';

const ParentDashboard = ({ user, onLogout }) => {
  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} active="dashboard" onLogout={onLogout} />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8" data-testid="parent-dashboard-title">
            Parent Dashboard
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass p-6 rounded-2xl" data-testid="child-info-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">Child's Info</h3>
                <User size={24} className="text-sky-500" />
              </div>
              <p className="text-lg font-bold">View Details</p>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="attendance-status-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">Attendance</h3>
                <Calendar size={24} className="text-green-500" />
              </div>
              <p className="text-3xl font-bold">88%</p>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="fee-status-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">Fee Status</h3>
                <DollarSign size={24} className="text-purple-500" />
              </div>
              <p className="text-lg font-bold">Up to Date</p>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="performance-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">Performance</h3>
                <Award size={24} className="text-orange-500" />
              </div>
              <p className="text-3xl font-bold">A+</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;