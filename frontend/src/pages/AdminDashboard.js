import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Users, BookOpen, DollarSign, TrendingUp } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'sonner';

const AdminDashboard = ({ user, onLogout }) => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalFaculty: 0,
    totalRevenue: 0,
    pendingAdmissions: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch dashboard statistics
      setStats({
        totalStudents: 245,
        totalFaculty: 45,
        totalRevenue: 1250000,
        pendingAdmissions: 23,
      });
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: Users,
      color: 'from-sky-400 to-blue-500',
      testId: 'total-students-card',
    },
    {
      title: 'Total Faculty',
      value: stats.totalFaculty,
      icon: BookOpen,
      color: 'from-purple-400 to-pink-500',
      testId: 'total-faculty-card',
    },
    {
      title: 'Total Revenue',
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'from-green-400 to-emerald-500',
      testId: 'total-revenue-card',
    },
    {
      title: 'Pending Admissions',
      value: stats.pendingAdmissions,
      icon: TrendingUp,
      color: 'from-orange-400 to-red-500',
      testId: 'pending-admissions-card',
    },
  ];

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
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2" data-testid="admin-dashboard-title">
              Admin Dashboard
            </h1>
            <p className="text-gray-600">Welcome back, {user.name}!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  data-testid={stat.testId}
                  className="glass p-6 rounded-2xl card-hover"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-600 font-semibold">{stat.title}</h3>
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}
                    >
                      <Icon size={24} className="text-white" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-2xl" data-testid="recent-admissions-section">
              <h2 className="text-xl font-bold mb-4">Recent Admissions</h2>
              <div className="space-y-3">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-center justify-between p-4 bg-white rounded-lg">
                    <div>
                      <p className="font-semibold">Application #{10000 + item}</p>
                      <p className="text-sm text-gray-600">Pending Review</p>
                    </div>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                      Pending
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass p-6 rounded-2xl" data-testid="quick-actions-section">
              <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full py-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                  Add New Student
                </button>
                <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                  Create Course
                </button>
                <button className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;