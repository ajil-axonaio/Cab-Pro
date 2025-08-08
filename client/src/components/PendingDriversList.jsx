// src/components/PendingDriversList.jsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { approveDriver, rejectDriver, setFilters } from '../store/driverSlice';
import { DRIVER_STATUS, VERIFICATION_STATUS } from '../store/driverSlice';
import { ResponsiveTable, StatusBadge } from './ui/table';
import { Filter } from './ui/Filter';
import { Button } from './ui/Button/Button';
import { Select } from './ui/Select';

export function PendingDriversList() {
  const dispatch = useDispatch();
  const { pendingRegistrations, filters } = useSelector(state => state.drivers);
  
  const [selectedDrivers, setSelectedDrivers] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);

  // Filter pending registrations
  const filteredDrivers = pendingRegistrations.filter(driver => {
    const matchesSearch = !filters.searchTerm || 
      `${driver.personalInfo.firstName} ${driver.personalInfo.lastName} ${driver.personalInfo.email}`
        .toLowerCase()
        .includes(filters.searchTerm.toLowerCase());
    
    const matchesStatus = filters.verificationStatus === 'all' || 
      driver.verificationStatus === filters.verificationStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (driverId, adminNotes = '') => {
    dispatch(approveDriver({ driverId, adminNotes }));
  };

  const handleReject = (driverId, reason, adminNotes = '') => {
    dispatch(rejectDriver({ driverId, reason, adminNotes }));
  };

  const handleBulkApprove = () => {
    selectedDrivers.forEach(driverId => {
      handleApprove(driverId, 'Bulk approved');
    });
    setSelectedDrivers([]);
    setShowBulkActions(false);
  };

  const handleBulkReject = () => {
    const reason = prompt('Enter rejection reason:');
    if (reason) {
      selectedDrivers.forEach(driverId => {
        handleReject(driverId, reason, 'Bulk rejected');
      });
      setSelectedDrivers([]);
      setShowBulkActions(false);
    }
  };

  const handleDriverSelect = (driverId, selected) => {
    if (selected) {
      setSelectedDrivers(prev => [...prev, driverId]);
    } else {
      setSelectedDrivers(prev => prev.filter(id => id !== driverId));
    }
  };

  const handleSelectAll = (selected) => {
    if (selected) {
      setSelectedDrivers(filteredDrivers.map(d => d.id));
    } else {
      setSelectedDrivers([]);
    }
  };

  // Table configuration
  const columns = [
    {
      key: 'select',
      header: (
        <input
          type="checkbox"
          checked={selectedDrivers.length === filteredDrivers.length && filteredDrivers.length > 0}
          onChange={(e) => handleSelectAll(e.target.checked)}
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
      ),
      render: (value, driver) => (
        <input
          type="checkbox"
          checked={selectedDrivers.includes(driver.id)}
          onChange={(e) => handleDriverSelect(driver.id, e.target.checked)}
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
      ),
      className: 'w-12'
    },
    {
      key: 'name',
      header: 'Driver Name',
      primary: true,
      render: (value, driver) => (
        <div>
          <div className="font-medium text-gray-900">
            {driver.personalInfo.firstName} {driver.personalInfo.lastName}
          </div>
          <div className="text-sm text-gray-500">{driver.personalInfo.email}</div>
        </div>
      )
    },
    {
      key: 'phone',
      header: 'Phone',
      render: (value, driver) => driver.personalInfo.phone,
      className: 'text-sm text-gray-700'
    },
    {
      key: 'vehicle',
      header: 'Vehicle',
      render: (value, driver) => (
        <div className="text-sm">
          <div className="text-gray-900">
            {driver.vehicleInfo.year} {driver.vehicleInfo.make} {driver.vehicleInfo.model}
          </div>
          <div className="text-gray-500">{driver.vehicleInfo.plateNumber}</div>
        </div>
      )
    },
    {
      key: 'registrationDate',
      header: 'Applied',
      render: (value, driver) => new Date(driver.registrationDate).toLocaleDateString(),
      className: 'text-sm text-gray-700'
    },
    {
      key: 'verificationStatus',
      header: 'Status',
      render: (value) => {
        const getVariant = (status) => {
          switch (status) {
            case VERIFICATION_STATUS.PENDING: return 'warning';
            case VERIFICATION_STATUS.UNDER_REVIEW: return 'info';
            case VERIFICATION_STATUS.DOCUMENTS_REQUIRED: return 'danger';
            case VERIFICATION_STATUS.APPROVED: return 'success';
            case VERIFICATION_STATUS.REJECTED: return 'danger';
            default: return 'default';
          }
        };
        return <StatusBadge status={value} variant={getVariant(value)} />;
      }
    }
  ];

  const actions = [
    {
      type: 'button',
      onClick: (driver) => handleApprove(driver.id),
      label: 'Approve',
      variant: 'success',
      condition: (driver) => driver.verificationStatus !== VERIFICATION_STATUS.APPROVED
    },
    {
      type: 'button',
      onClick: (driver) => {
        const reason = prompt('Enter rejection reason:');
        if (reason) handleReject(driver.id, reason);
      },
      label: 'Reject',
      variant: 'danger',
      condition: (driver) => driver.verificationStatus !== VERIFICATION_STATUS.REJECTED
    },
    {
      type: 'button',
      onClick: (driver) => {
        // This would open the detailed review modal
        console.log('View details for driver:', driver.id);
      },
      label: 'Details',
      variant: 'primary'
    }
  ];

  const emptyState = (
    <div className="text-center py-12">
      <div className="text-6xl mb-4">👥</div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">No Pending Applications</h3>
      <p className="text-gray-600 mb-6">All driver applications have been reviewed.</p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pending Driver Applications</h1>
          <p className="text-gray-600">Review and approve new driver registrations</p>
        </div>
        
        {selectedDrivers.length > 0 && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">
              {selectedDrivers.length} selected
            </span>
            <Button
              variant="success"
              size="sm"
              onClick={handleBulkApprove}
            >
              Bulk Approve
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleBulkReject}
            >
              Bulk Reject
            </Button>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Filter
            value={filters.searchTerm}
            onChange={(e) => dispatch(setFilters({ searchTerm: e.target.value }))}
            placeholder="Search by name or email..."
          />
        </div>
        
        <Select
          value={filters.verificationStatus}
          onChange={(e) => dispatch(setFilters({ verificationStatus: e.target.value }))}
          options={[
            { value: 'all', label: 'All Statuses' },
            { value: VERIFICATION_STATUS.PENDING, label: 'Pending' },
            { value: VERIFICATION_STATUS.UNDER_REVIEW, label: 'Under Review' },
            { value: VERIFICATION_STATUS.DOCUMENTS_REQUIRED, label: 'Documents Required' }
          ]}
          className="w-48"
        />
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="text-2xl font-bold text-blue-600">
            {pendingRegistrations.filter(d => d.verificationStatus === VERIFICATION_STATUS.PENDING).length}
          </div>
          <div className="text-sm text-gray-600">New Applications</div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="text-2xl font-bold text-yellow-600">
            {pendingRegistrations.filter(d => d.verificationStatus === VERIFICATION_STATUS.UNDER_REVIEW).length}
          </div>
          <div className="text-sm text-gray-600">Under Review</div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="text-2xl font-bold text-red-600">
            {pendingRegistrations.filter(d => d.verificationStatus === VERIFICATION_STATUS.DOCUMENTS_REQUIRED).length}
          </div>
          <div className="text-sm text-gray-600">Documents Required</div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="text-2xl font-bold text-gray-600">
            {pendingRegistrations.length}
          </div>
          <div className="text-sm text-gray-600">Total Pending</div>
        </div>
      </div>

      {/* Table */}
      <ResponsiveTable
        data={filteredDrivers}
        columns={columns}
        actions={actions}
        emptyState={emptyState}
      />
    </div>
  );
}
