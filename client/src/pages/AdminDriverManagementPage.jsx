// src/pages/AdminDriverManagementPage.jsx
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Layout } from '../components/Layout/Layout';
import { PendingDriversList } from '../components/PendingDriversList';
import { DriverVerificationModal } from '../components/DriverVerificationModal';
import { Button } from '../components/ui/Button/Button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs';

export function AdminDriverManagementPage() {
  const { drivers, pendingRegistrations } = useSelector(state => state.drivers);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [activeTab, setActiveTab] = useState('pending');

  const handleViewDriverDetails = (driver) => {
    setSelectedDriver(driver);
    setShowVerificationModal(true);
  };

  const handleCloseModal = () => {
    setSelectedDriver(null);
    setShowVerificationModal(false);
  };

  const approvedDriversCount = drivers.filter(d => d.status === 'approved').length;
  const activeDriversCount = drivers.filter(d => d.status === 'active').length;
  const pendingCount = pendingRegistrations.length;

  return (
    <Layout>
      <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Driver Management</h1>
          <p className="text-gray-600">Manage driver applications and active drivers</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            Export Data
          </Button>
          <Button variant="primary">
            Driver Analytics
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <span className="text-yellow-600 text-lg">⏳</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Applications</p>
              <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-lg">✅</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Approved Drivers</p>
              <p className="text-2xl font-bold text-gray-900">{approvedDriversCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-lg">🚗</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Drivers</p>
              <p className="text-2xl font-bold text-gray-900">{activeDriversCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 text-lg">📊</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Drivers</p>
              <p className="text-2xl font-bold text-gray-900">{drivers.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="border-b border-gray-200 px-6">
            <TabsTrigger value="pending" className="relative">
              Pending Applications
              {pendingCount > 0 && (
                <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
                  {pendingCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="approved">
              Approved Drivers
            </TabsTrigger>
            <TabsTrigger value="active">
              Active Drivers
            </TabsTrigger>
            <TabsTrigger value="analytics">
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="p-6">
            <PendingDriversList onViewDetails={handleViewDriverDetails} />
          </TabsContent>

          <TabsContent value="approved" className="p-6">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Approved Drivers List</h3>
              <p className="text-gray-600 mb-6">
                This section will show all approved drivers who can start accepting rides.
              </p>
              <Button variant="outline">
                View Approved Drivers
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="active" className="p-6">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🚗</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Active Drivers</h3>
              <p className="text-gray-600 mb-6">
                Monitor currently active drivers and their real-time status.
              </p>
              <Button variant="outline">
                View Active Drivers
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="p-6">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Driver Analytics</h3>
              <p className="text-gray-600 mb-6">
                Comprehensive analytics and insights about driver performance and metrics.
              </p>
              <Button variant="outline">
                View Analytics Dashboard
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button variant="outline" className="justify-start">
            <span className="mr-2">📧</span>
            Send Bulk Email to Drivers
          </Button>
          <Button variant="outline" className="justify-start">
            <span className="mr-2">📋</span>
            Export Driver Reports
          </Button>
          <Button variant="outline" className="justify-start">
            <span className="mr-2">⚙️</span>
            Driver Settings & Policies
          </Button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
              <span className="text-sm text-gray-900">New driver application received</span>
            </div>
            <span className="text-xs text-gray-500">2 minutes ago</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
              <span className="text-sm text-gray-900">Driver John Smith approved</span>
            </div>
            <span className="text-xs text-gray-500">1 hour ago</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
              <span className="text-sm text-gray-900">Document review required for Maria Garcia</span>
            </div>
            <span className="text-xs text-gray-500">3 hours ago</span>
          </div>
        </div>
      </div>

      {/* Driver Verification Modal */}
      <DriverVerificationModal
        driver={selectedDriver}
        isOpen={showVerificationModal}
        onClose={handleCloseModal}
      />
    </div>
    </Layout>
  );
}

export default AdminDriverManagementPage;
