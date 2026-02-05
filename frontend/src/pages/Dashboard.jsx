import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  const getRoleColor = (role) => {
    switch (role) {
      case 'Super Admin':
        return 'bg-red-100 text-red-800';
      case 'Payroll Admin':
        return 'bg-blue-100 text-blue-800';
      case 'HR Admin':
        return 'bg-purple-100 text-purple-800';
      case 'Employee':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDashboardMessage = (role) => {
    switch (role) {
      case 'Super Admin':
        return 'Welcome, Super Admin! You have full system access. You can manage organizations and view all payroll data.';
      case 'Payroll Admin':
        return 'Welcome, Payroll Admin! You can manage payroll operations and generate salary slips.';
      case 'HR Admin':
        return 'Welcome, HR Admin! You can manage employee payroll information and records.';
      case 'Employee':
        return 'Welcome! You can view your payslips and tax information.';
      default:
        return 'Welcome to the Payroll Management System!';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Dashboard</h1>
          <p className="text-gray-600 mb-8">
            {getDashboardMessage(user?.role)}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* User Profile Card */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Profile</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="text-lg font-semibold text-gray-800">{user?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="text-lg font-semibold text-gray-800">{user?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Role</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getRoleColor(user?.role)}`}>
                    {user?.role}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Role-Based Features */}
          <div className="mt-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Features Available</h2>
            {user?.role === 'Super Admin' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                  <h3 className="font-semibold text-red-900">Organization Management</h3>
                  <p className="text-red-700 text-sm mt-1">Create and manage organizations</p>
                </div>
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                  <h3 className="font-semibold text-red-900">System Configuration</h3>
                  <p className="text-red-700 text-sm mt-1">Configure system-wide settings</p>
                </div>
              </div>
            )}
            {user?.role === 'Payroll Admin' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <h3 className="font-semibold text-blue-900">Payroll Management</h3>
                  <p className="text-blue-700 text-sm mt-1">Process and manage payroll (Module 2)</p>
                </div>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <h3 className="font-semibold text-blue-900">Salary Processing</h3>
                  <p className="text-blue-700 text-sm mt-1">Calculate and generate salary slips</p>
                </div>
              </div>
            )}
            {user?.role === 'HR Admin' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                  <h3 className="font-semibold text-purple-900">Employee Management</h3>
                  <p className="text-purple-700 text-sm mt-1">Manage employee payroll data</p>
                </div>
                <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                  <h3 className="font-semibold text-purple-900">Payroll Records</h3>
                  <p className="text-purple-700 text-sm mt-1">View and manage employee records</p>
                </div>
              </div>
            )}
            {user?.role === 'Employee' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                  <h3 className="font-semibold text-green-900">View Payslips</h3>
                  <p className="text-green-700 text-sm mt-1">Access your salary slips</p>
                </div>
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                  <h3 className="font-semibold text-green-900">Tax Information</h3>
                  <p className="text-green-700 text-sm mt-1">View tax details and documents</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
