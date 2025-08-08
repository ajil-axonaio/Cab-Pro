import React, { useState } from 'react';
import {
  CheckCircle,
  XCircle,
  Phone,
  MessageCircle,
  Edit,
  MapPin,
  Clock,
  AlertTriangle,
  User,
  Car
} from 'lucide-react';
import { Button } from '../ui/Button/Button';
import { Modal } from '../ui/Modal';
import { TRIP_STATUS } from '../../store/tripSlice';

/**
 * TripActions Component
 * 
 * A comprehensive action panel for trip management with context-aware buttons
 * based on trip status and user permissions.
 */
export function TripActions({ 
  trip, 
  onCompleteTrip, 
  onCancelTrip, 
  onAssignDriver,
  onStartTrip,
  onEditTrip,
  onContactPassenger,
  onContactDriver,
  onViewLocation,
  className = '' 
}) {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  const handleCancelTrip = () => {
    if (cancelReason.trim()) {
      onCancelTrip?.(trip.id, cancelReason);
      setShowCancelModal(false);
      setCancelReason('');
    }
  };

  const getAvailableActions = () => {
    const actions = [];

    switch (trip.status) {
      case TRIP_STATUS.REQUESTED:
        actions.push(
          {
            key: 'assign',
            label: 'Assign Driver',
            icon: User,
            variant: 'primary',
            onClick: () => onAssignDriver?.(trip.id),
            description: 'Assign a driver to this trip request'
          },
          {
            key: 'edit',
            label: 'Edit Trip',
            icon: Edit,
            variant: 'outline',
            onClick: () => onEditTrip?.(trip),
            description: 'Modify trip details'
          },
          {
            key: 'cancel',
            label: 'Cancel',
            icon: XCircle,
            variant: 'outline',
            onClick: () => setShowCancelModal(true),
            description: 'Cancel this trip request',
            destructive: true
          }
        );
        break;

      case TRIP_STATUS.ASSIGNED:
        actions.push(
          {
            key: 'start',
            label: 'Start Trip',
            icon: CheckCircle,
            variant: 'primary',
            onClick: () => onStartTrip?.(trip.id),
            description: 'Mark trip as started'
          },
          {
            key: 'contact-driver',
            label: 'Call Driver',
            icon: Phone,
            variant: 'outline',
            onClick: () => onContactDriver?.(trip.driver),
            description: 'Contact the assigned driver'
          },
          {
            key: 'cancel',
            label: 'Cancel',
            icon: XCircle,
            variant: 'outline',
            onClick: () => setShowCancelModal(true),
            description: 'Cancel this trip',
            destructive: true
          }
        );
        break;

      case TRIP_STATUS.ONGOING:
        actions.push(
          {
            key: 'complete',
            label: 'Complete Trip',
            icon: CheckCircle,
            variant: 'primary',
            onClick: () => onCompleteTrip?.(trip.id),
            description: 'Mark trip as completed'
          },
          {
            key: 'location',
            label: 'View Location',
            icon: MapPin,
            variant: 'outline',
            onClick: () => onViewLocation?.(trip),
            description: 'View current trip location'
          },
          {
            key: 'contact-driver',
            label: 'Call Driver',
            icon: Phone,
            variant: 'outline',
            onClick: () => onContactDriver?.(trip.driver),
            description: 'Contact the driver'
          },
          {
            key: 'contact-passenger',
            label: 'Call Passenger',
            icon: Phone,
            variant: 'outline',
            onClick: () => onContactPassenger?.(trip.passenger),
            description: 'Contact the passenger'
          }
        );
        break;

      case TRIP_STATUS.COMPLETED:
        actions.push(
          {
            key: 'edit',
            label: 'Edit Details',
            icon: Edit,
            variant: 'outline',
            onClick: () => onEditTrip?.(trip),
            description: 'Edit completed trip details'
          }
        );
        break;

      case TRIP_STATUS.CANCELLED:
        // No actions available for cancelled trips
        break;

      default:
        break;
    }

    // Common actions available for most statuses
    if ([TRIP_STATUS.ASSIGNED, TRIP_STATUS.ONGOING].includes(trip.status)) {
      actions.push({
        key: 'message',
        label: 'Message',
        icon: MessageCircle,
        variant: 'outline',
        onClick: () => {
          // Could open a messaging interface
          console.log('Open messaging for trip:', trip.id);
        },
        description: 'Send a message'
      });
    }

    return actions;
  };

  const availableActions = getAvailableActions();

  if (availableActions.length === 0) {
    return (
      <div className={`text-center py-4 ${className}`}>
        <p className="text-sm text-gray-500">No actions available for this trip</p>
      </div>
    );
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Primary Actions */}
      <div className="grid grid-cols-1 gap-2">
        {availableActions
          .filter(action => action.variant === 'primary')
          .map((action) => (
            <Button
              key={action.key}
              variant={action.variant}
              onClick={action.onClick}
              className="w-full justify-center"
              title={action.description}
            >
              <action.icon className="w-4 h-4 mr-2" />
              {action.label}
            </Button>
          ))}
      </div>

      {/* Secondary Actions */}
      <div className="grid grid-cols-2 gap-2">
        {availableActions
          .filter(action => action.variant === 'outline' && !action.destructive)
          .map((action) => (
            <Button
              key={action.key}
              variant={action.variant}
              size="sm"
              onClick={action.onClick}
              title={action.description}
            >
              <action.icon className="w-4 h-4 mr-1" />
              {action.label}
            </Button>
          ))}
      </div>

      {/* Destructive Actions */}
      {availableActions.some(action => action.destructive) && (
        <div className="pt-2 border-t border-gray-200">
          {availableActions
            .filter(action => action.destructive)
            .map((action) => (
              <Button
                key={action.key}
                variant="outline"
                size="sm"
                onClick={action.onClick}
                className="w-full text-red-600 border-red-200 hover:bg-red-50"
                title={action.description}
              >
                <action.icon className="w-4 h-4 mr-2" />
                {action.label}
              </Button>
            ))}
        </div>
      )}

      {/* Cancel Trip Modal */}
      <Modal
        isOpen={showCancelModal}
        onClose={() => {
          setShowCancelModal(false);
          setCancelReason('');
        }}
        title="Cancel Trip"
        size="md"
      >
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-4 bg-yellow-50 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-yellow-800">
                Are you sure you want to cancel this trip?
              </h4>
              <p className="text-sm text-yellow-700 mt-1">
                This action cannot be undone. The passenger and driver (if assigned) will be notified.
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cancellation Reason <span className="text-red-500">*</span>
            </label>
            <textarea
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Please provide a reason for cancelling this trip..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <Button
              variant="outline"
              onClick={() => {
                setShowCancelModal(false);
                setCancelReason('');
              }}
              className="flex-1"
            >
              Keep Trip
            </Button>
            <Button
              variant="primary"
              onClick={handleCancelTrip}
              disabled={!cancelReason.trim()}
              className="flex-1 bg-red-600 hover:bg-red-700"
            >
              Cancel Trip
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

/**
 * QuickActions Component
 * 
 * A compact version with only the most important actions
 */
export function QuickActions({ 
  trip, 
  onCompleteTrip, 
  onCancelTrip,
  onContactDriver,
  onContactPassenger,
  className = '' 
}) {
  const getQuickActions = () => {
    switch (trip.status) {
      case TRIP_STATUS.ONGOING:
        return [
          {
            key: 'complete',
            label: 'Complete',
            icon: CheckCircle,
            variant: 'primary',
            onClick: () => onCompleteTrip?.(trip.id)
          },
          {
            key: 'call',
            label: 'Call',
            icon: Phone,
            variant: 'outline',
            onClick: () => onContactDriver?.(trip.driver)
          }
        ];

      case TRIP_STATUS.ASSIGNED:
        return [
          {
            key: 'call',
            label: 'Call Driver',
            icon: Phone,
            variant: 'outline',
            onClick: () => onContactDriver?.(trip.driver)
          },
          {
            key: 'cancel',
            label: 'Cancel',
            icon: XCircle,
            variant: 'outline',
            onClick: () => onCancelTrip?.(trip.id, 'Cancelled by admin')
          }
        ];

      case TRIP_STATUS.REQUESTED:
        return [
          {
            key: 'cancel',
            label: 'Cancel',
            icon: XCircle,
            variant: 'outline',
            onClick: () => onCancelTrip?.(trip.id, 'Cancelled by admin')
          }
        ];

      default:
        return [];
    }
  };

  const actions = getQuickActions();

  if (actions.length === 0) return null;

  return (
    <div className={`flex space-x-2 ${className}`}>
      {actions.map((action) => (
        <Button
          key={action.key}
          variant={action.variant}
          size="sm"
          onClick={action.onClick}
          className="px-3"
        >
          <action.icon className="w-4 h-4" />
        </Button>
      ))}
    </div>
  );
}
