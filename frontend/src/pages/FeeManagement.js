import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { DollarSign, CreditCard } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'sonner';

const FeeManagement = ({ user, onLogout }) => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user.role === 'student') {
      fetchStudentFees();
    }
  }, [user]);

  const fetchStudentFees = async () => {
    setLoading(true);
    try {
      // Mock implementation - replace with actual student ID
      const studentId = user.studentId || 'mock-student-id';
      const response = await api.get(`/fee/student/${studentId}`);
      setFees(response.data.fees || []);
    } catch (error) {
      toast.error('Failed to load fee details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} active="fees" onLogout={onLogout} />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8" data-testid="fee-management-title">
            Fee Management
          </h1>

          <div className="glass p-6 rounded-2xl" data-testid="fee-section">
            <div className="flex items-center gap-3 mb-4">
              <DollarSign size={24} className="text-green-500" />
              <h2 className="text-2xl font-bold">Fee Details</h2>
            </div>

            {loading ? (
              <div className="flex justify-center py-12">
                <div className="spinner"></div>
              </div>
            ) : fees.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No fee records found</p>
              </div>
            ) : (
              <div className="space-y-4">
                {fees.map((fee) => (
                  <div key={fee._id} className="p-4 bg-white rounded-lg flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{fee.feeType}</p>
                      <p className="text-sm text-gray-600">Due: {new Date(fee.dueDate).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">₹{fee.amount}</p>
                      <button className="mt-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2">
                        <CreditCard size={18} />
                        Pay Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeeManagement;