import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, GraduationCap, Award, TrendingUp, Sparkles } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap size={32} className="text-sky-500" />
            <h1 className="text-2xl font-bold gradient-text">ERP System</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/admission"
              data-testid="apply-admission-link"
              className="px-6 py-2 text-sky-600 font-semibold hover:text-sky-700 transition-colors"
            >
              Apply Now
            </Link>
            <Link
              to="/login"
              data-testid="login-link"
              className="btn-primary"
            >
              Login
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 fade-in">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md mb-6">
            <Sparkles size={20} className="text-sky-500" />
            <span className="text-sm font-semibold text-gray-700">AI-Powered Education Management</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Transform Your Institution with
            <span className="gradient-text"> Smart ERP Solution</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Complete school and college management system with admission, academics, attendance, fees, and examination modules powered by AI
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/admission"
              data-testid="hero-apply-button"
              className="btn-primary text-lg"
            >
              Apply for Admission
            </Link>
            <Link
              to="/register"
              data-testid="register-link"
              className="px-8 py-3 bg-white text-sky-600 font-semibold rounded-lg border-2 border-sky-500 hover:bg-sky-50 transition-all"
            >
              Register
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-4">Core Modules</h2>
        <p className="text-center text-gray-600 mb-12 text-lg">Everything you need to manage your institution efficiently</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: BookOpen,
              title: 'Admission Management',
              description: 'Online application, document upload, fee payment, and application tracking',
              color: 'from-sky-400 to-blue-500',
            },
            {
              icon: Users,
              title: 'Student Information',
              description: 'Complete student profiles with academic history, family details, and documents',
              color: 'from-purple-400 to-pink-500',
            },
            {
              icon: GraduationCap,
              title: 'Academic Management',
              description: 'Manage courses, subjects, faculty allocation, and timetables',
              color: 'from-green-400 to-emerald-500',
            },
            {
              icon: Award,
              title: 'Attendance Tracking',
              description: 'Subject-wise attendance with automated email alerts and reports',
              color: 'from-orange-400 to-red-500',
            },
            {
              icon: TrendingUp,
              title: 'Fee Management',
              description: 'Online payments, receipts, dues tracking with Razorpay integration',
              color: 'from-cyan-400 to-blue-500',
            },
            {
              icon: Sparkles,
              title: 'Examination & AI',
              description: 'Results, grades, performance prediction, and AI-powered insights',
              color: 'from-violet-400 to-purple-500',
            },
          ].map((feature, index) => (
            <div
              key={index}
              data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="glass p-8 rounded-2xl card-hover slide-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}>
                <feature.icon size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="glass p-12 rounded-3xl text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8">Join thousands of institutions using our ERP system</p>
          <Link
            to="/admission"
            data-testid="cta-apply-button"
            className="btn-primary text-lg"
          >
            Apply for Admission Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-600">
          <p>&copy; 2025 ERP System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;