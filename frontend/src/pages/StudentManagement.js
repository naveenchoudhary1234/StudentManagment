import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Search, Plus, Edit, Trash } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'sonner';

const StudentManagement = ({ user, onLogout }) => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await api.get('/student');
      setStudents(response.data.students || []);
    } catch (error) {
      toast.error('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter((student) =>
    student.personalInfo?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} active="students" onLogout={onLogout} />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold" data-testid="student-management-title">
              Student Management
            </h1>
            <button
              data-testid="add-student-button"
              className="btn-primary flex items-center gap-2"
              onClick={() => toast.info('Add Student feature coming soon')}
            >
              <Plus size={20} />
              <span>Add Student</span>
            </button>
          </div>

          <div className="glass p-6 rounded-2xl mb-6">
            <div className="relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                data-testid="search-student-input"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="spinner"></div>
              </div>
            ) : filteredStudents.length === 0 ? (
              <div className="text-center py-12" data-testid="no-students-message">
                <p className="text-gray-500 text-lg">No students found</p>
              </div>
            ) : (
              <div className="overflow-x-auto" data-testid="students-table">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold">Student ID</th>
                      <th className="text-left py-3 px-4 font-semibold">Name</th>
                      <th className="text-left py-3 px-4 font-semibold">Course</th>
                      <th className="text-left py-3 px-4 font-semibold">Semester</th>
                      <th className="text-left py-3 px-4 font-semibold">Status</th>
                      <th className="text-left py-3 px-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student) => (
                      <tr key={student._id} className="border-b border-gray-100 hover:bg-sky-50 transition-colors">
                        <td className="py-3 px-4">{student.studentId}</td>
                        <td className="py-3 px-4 font-semibold">{student.personalInfo?.name}</td>
                        <td className="py-3 px-4">{student.academicInfo?.course}</td>
                        <td className="py-3 px-4">{student.academicInfo?.semester}</td>
                        <td className="py-3 px-4">
                          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                            {student.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 hover:bg-sky-100 rounded-lg transition-colors">
                              <Edit size={18} className="text-sky-600" />
                            </button>
                            <button className="p-2 hover:bg-red-100 rounded-lg transition-colors">
                              <Trash size={18} className="text-red-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentManagement;