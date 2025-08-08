// src/components/DriverVerificationModal.jsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { 
  approveDriver, 
  rejectDriver, 
  addVerificationNote,
  markDocumentAsReviewed 
} from '../store/driverSlice';
import { VERIFICATION_STATUS } from '../store/driverSlice';
import { Button } from './ui/Button/Button';
import { Textarea } from './ui/Textarea';
import { Input } from './ui/Input';

export function DriverVerificationModal({ driver, isOpen, onClose }) {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('personal');
  const [adminNotes, setAdminNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [newNote, setNewNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !driver) return null;

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    { id: 'license', label: 'License', icon: '🪪' },
    { id: 'vehicle', label: 'Vehicle', icon: '🚗' },
    { id: 'banking', label: 'Banking', icon: '🏦' },
    { id: 'documents', label: 'Documents', icon: '📄' },
    { id: 'notes', label: 'Notes', icon: '📝' }
  ];

  const handleApprove = async () => {
    setIsSubmitting(true);
    try {
      dispatch(approveDriver({ 
        driverId: driver.id, 
        adminNotes: adminNotes || 'Application approved' 
      }));
      onClose();
    } catch (error) {
      console.error('Error approving driver:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      alert('Please provide a rejection reason');
      return;
    }
    
    setIsSubmitting(true);
    try {
      dispatch(rejectDriver({ 
        driverId: driver.id, 
        reason: rejectionReason,
        adminNotes: adminNotes || 'Application rejected'
      }));
      onClose();
    } catch (error) {
      console.error('Error rejecting driver:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      dispatch(addVerificationNote({
        driverId: driver.id,
        note: newNote,
        adminId: 'current-admin' // This would come from auth state
      }));
      setNewNote('');
    }
  };

  const renderPersonalInfo = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">First Name</label>
          <div className="mt-1 text-sm text-gray-900">{driver.personalInfo.firstName}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Last Name</label>
          <div className="mt-1 text-sm text-gray-900">{driver.personalInfo.lastName}</div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <div className="mt-1 text-sm text-gray-900">{driver.personalInfo.email}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Phone</label>
          <div className="mt-1 text-sm text-gray-900">{driver.personalInfo.phone}</div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
        <div className="mt-1 text-sm text-gray-900">
          {new Date(driver.personalInfo.dateOfBirth).toLocaleDateString()}
          <span className="ml-2 text-gray-500">
            (Age: {Math.floor((new Date() - new Date(driver.personalInfo.dateOfBirth)) / (365.25 * 24 * 60 * 60 * 1000))})
          </span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Address</label>
        <div className="mt-1 text-sm text-gray-900">{driver.personalInfo.address}</div>
      </div>

      <div className="border-t pt-4">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Emergency Contact</h4>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700">Name</label>
            <div className="mt-1 text-sm text-gray-900">{driver.personalInfo.emergencyContact.name}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700">Phone</label>
            <div className="mt-1 text-sm text-gray-900">{driver.personalInfo.emergencyContact.phone}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700">Relationship</label>
            <div className="mt-1 text-sm text-gray-900">{driver.personalInfo.emergencyContact.relationship}</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLicenseInfo = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">License Number</label>
          <div className="mt-1 text-sm text-gray-900 font-mono">{driver.licenseInfo.licenseNumber}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">License Type</label>
          <div className="mt-1 text-sm text-gray-900 capitalize">{driver.licenseInfo.licenseType}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Issue Date</label>
          <div className="mt-1 text-sm text-gray-900">
            {new Date(driver.licenseInfo.issueDate).toLocaleDateString()}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
          <div className="mt-1 text-sm text-gray-900">
            {new Date(driver.licenseInfo.expiryDate).toLocaleDateString()}
            {new Date(driver.licenseInfo.expiryDate) <= new Date() && (
              <span className="ml-2 text-red-600 font-medium">EXPIRED</span>
            )}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Issuing State</label>
          <div className="mt-1 text-sm text-gray-900">{driver.licenseInfo.issuingState}</div>
        </div>
      </div>
    </div>
  );

  const renderVehicleInfo = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Make</label>
          <div className="mt-1 text-sm text-gray-900">{driver.vehicleInfo.make}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Model</label>
          <div className="mt-1 text-sm text-gray-900">{driver.vehicleInfo.model}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Year</label>
          <div className="mt-1 text-sm text-gray-900">{driver.vehicleInfo.year}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Color</label>
          <div className="mt-1 text-sm text-gray-900">{driver.vehicleInfo.color}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Plate Number</label>
          <div className="mt-1 text-sm text-gray-900 font-mono">{driver.vehicleInfo.plateNumber}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Vehicle Type</label>
          <div className="mt-1 text-sm text-gray-900 capitalize">{driver.vehicleInfo.vehicleType}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Registration Number</label>
          <div className="mt-1 text-sm text-gray-900">{driver.vehicleInfo.registrationNumber}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Insurance Policy</label>
          <div className="mt-1 text-sm text-gray-900">{driver.vehicleInfo.insurancePolicyNumber}</div>
        </div>
      </div>
    </div>
  );

  const renderBankingInfo = () => (
    <div className="space-y-4">
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-yellow-800">
              Banking information is sensitive. Only view when necessary for verification.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Account Holder</label>
          <div className="mt-1 text-sm text-gray-900">{driver.bankingInfo?.accountHolderName}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Bank Name</label>
          <div className="mt-1 text-sm text-gray-900">{driver.bankingInfo?.bankName}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Account Number</label>
          <div className="mt-1 text-sm text-gray-900 font-mono">{driver.bankingInfo?.accountNumber}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Routing Number</label>
          <div className="mt-1 text-sm text-gray-900 font-mono">{driver.bankingInfo?.routingNumber}</div>
        </div>
      </div>
    </div>
  );

  const renderDocuments = () => (
    <div className="space-y-4">
      <div className="text-sm text-gray-600 mb-4">
        Review uploaded documents for verification. Click on document names to view full size.
      </div>
      
      {driver.documents && Object.entries(driver.documents).map(([docType, docUrl]) => (
        <div key={docType} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
          <div className="flex items-center">
            <div className="text-2xl mr-3">📄</div>
            <div>
              <div className="font-medium text-gray-900 capitalize">
                {docType.replace(/([A-Z])/g, ' $1').trim()}
              </div>
              <div className="text-sm text-gray-500">Click to view document</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(docUrl, '_blank')}
            >
              View
            </Button>
            <Button
              variant="success"
              size="sm"
              onClick={() => dispatch(markDocumentAsReviewed({
                driverId: driver.id,
                documentType: docType,
                approved: true,
                reviewNotes: 'Document approved'
              }))}
            >
              Approve
            </Button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderNotes = () => (
    <div className="space-y-4">
      {/* Existing Notes */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Verification Notes</h4>
        <div className="space-y-3 max-h-60 overflow-y-auto">
          {driver.verificationNotes?.map((note) => (
            <div key={note.id} className="bg-gray-50 rounded-lg p-3">
              <div className="text-sm text-gray-900">{note.note}</div>
              <div className="text-xs text-gray-500 mt-1">
                {new Date(note.timestamp).toLocaleString()} - Admin: {note.adminId}
              </div>
            </div>
          )) || (
            <div className="text-sm text-gray-500 italic">No notes yet</div>
          )}
        </div>
      </div>

      {/* Add New Note */}
      <div className="border-t pt-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Add Note</h4>
        <div className="space-y-2">
          <Textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Add a verification note..."
            rows={3}
          />
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddNote}
            disabled={!newNote.trim()}
          >
            Add Note
          </Button>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal': return renderPersonalInfo();
      case 'license': return renderLicenseInfo();
      case 'vehicle': return renderVehicleInfo();
      case 'banking': return renderBankingInfo();
      case 'documents': return renderDocuments();
      case 'notes': return renderNotes();
      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Driver Verification - {driver.personalInfo.firstName} {driver.personalInfo.lastName}
            </h2>
            <p className="text-sm text-gray-600">
              Applied: {new Date(driver.registrationDate).toLocaleDateString()}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2
                  ${activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {renderTabContent()}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6">
          <div className="space-y-4">
            {/* Admin Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin Notes (optional)
              </label>
              <Textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Add notes about this verification decision..."
                rows={2}
              />
            </div>

            {/* Rejection Reason (only show if rejecting) */}
            <div className="space-y-2">
              <Input
                label="Rejection Reason (required for rejection)"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Provide a clear reason for rejection..."
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3">
              <Button
                variant="ghost"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={handleReject}
                disabled={isSubmitting || !rejectionReason.trim()}
              >
                {isSubmitting ? 'Rejecting...' : 'Reject Application'}
              </Button>
              <Button
                variant="success"
                onClick={handleApprove}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Approving...' : 'Approve Driver'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
