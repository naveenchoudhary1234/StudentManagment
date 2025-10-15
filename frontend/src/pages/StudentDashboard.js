import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Calendar, DollarSign, Award, TrendingUp } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'sonner';

const StudentDashboard = ({ user, onLogout }) => {
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudentData();
  }, []);

  const fetchStudentData = async () => {
    try {
      // Mock data for now
      setStudentData({
        attendance: '85%',
        pendingFees: 15000,
        upcomingExams: 3,
        lastResult: 'A+',
      });
    } catch (error) {
      toast.error('Failed to load student data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} active="dashboard" onLogout={onLogout} />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8" data-testid="student-dashboard-title">
            Student Dashboard
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass p-6 rounded-2xl" data-testid="attendance-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">Attendance</h3>
                <Calendar size={24} className="text-sky-500" />
              </div>
              <p className="text-3xl font-bold">{studentData?.attendance}</p>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="fees-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">Pending Fees</h3>
                <DollarSign size={24} className="text-green-500" />
              </div>
              <p className="text-3xl font-bold">₹{studentData?.pendingFees}</p>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="exams-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">Upcoming Exams</h3>
                <Award size={24} className="text-purple-500" />
              </div>
              <p className="text-3xl font-bold">{studentData?.upcomingExams}</p>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="result-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-semibold">Last Result</h3>
                <TrendingUp size={24} className="text-orange-500" />
              </div>
              <p className="text-3xl font-bold">{studentData?.lastResult}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;