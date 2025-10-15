import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Users, Calendar, DollarSign, ClipboardCheck, GraduationCap, LogOut } from 'lucide-react';

const Sidebar = ({ user, active, onLogout }) => {
  const navigate = useNavigate();

  const adminMenuItems = [
    { name: 'Dashboard', path: '/dashboard/admin', icon: BookOpen },
    { name: 'Students', path: '/students', icon: Users },
    { name: 'Academic', path: '/academic', icon: GraduationCap },
    { name: 'Attendance', path: '/attendance', icon: ClipboardCheck },
    { name: 'Fees', path: '/fees', icon: DollarSign },
    { name: 'Examination', path: '/examination', icon: Calendar },
  ];

  const facultyMenuItems = [
    { name: 'Dashboard', path: '/dashboard/faculty', icon: BookOpen },
    { name: 'Students', path: '/students', icon: Users },
    { name: 'Attendance', path: '/attendance', icon: ClipboardCheck },
    { name: 'Examination', path: '/examination', icon: Calendar },
  ];

  const studentMenuItems = [
    { name: 'Dashboard', path: '/dashboard/student', icon: BookOpen },
    { name: 'Fees', path: '/fees', icon: DollarSign },
    { name: 'Examination', path: '/examination', icon: Calendar },
  ];

  let menuItems = [];
  if (user?.role === 'admin') menuItems = adminMenuItems;
  else if (user?.role === 'faculty') menuItems = facultyMenuItems;
  else if (user?.role === 'student') menuItems = studentMenuItems;

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold gradient-text">ERP System</h1>
        <p className="text-sm text-gray-600 mt-1">{user?.role?.toUpperCase()}</p>
      </div>

      <nav className="flex-1 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.name.toLowerCase();
          return (
            <Link
              key={item.name}
              to={item.path}
              data-testid={`sidebar-${item.name.toLowerCase()}`}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-sky-50'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-4 px-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-semibold">
            {user?.name?.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{user?.name}</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          data-testid="logout-button"
          className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg w-full transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;