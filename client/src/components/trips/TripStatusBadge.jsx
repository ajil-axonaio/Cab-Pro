import React from 'react';
import { Badge } from '../ui/Badge';
import { TRIP_STATUS } from '../../store/tripSlice';

/**
 * TripStatusBadge Component
 * 
 * A specialized badge component for displaying trip status
 * with consistent styling and color coding.
 */
export function TripStatusBadge({ status, size = 'md', showIcon = false, className = '' }) {
  const getStatusConfig = (status) => {
    const configs = {
      [TRIP_STATUS.COMPLETED]: {
        variant: 'success',
        label: 'Completed',
        icon: '✓',
        description: 'Trip has been successfully completed'
      },
      [TRIP_STATUS.CANCELLED]: {
        variant: 'danger',
        label: 'Cancelled',
        icon: '✕',
        description: 'Trip was cancelled'
      },
      [TRIP_STATUS.ONGOING]: {
        variant: 'info',
        label: 'In Progress',
        icon: '🚗',
        description: 'Trip is currently in progress'
      },
      [TRIP_STATUS.ASSIGNED]: {
        variant: 'warning',
        label: 'Assigned',
        icon: '👤',
        description: 'Driver has been assigned to the trip'
      },
      [TRIP_STATUS.REQUESTED]: {
        variant: 'secondary',
        label: 'Requested',
        icon: '📍',
        description: 'Trip has been requested and is waiting for assignment'
      }
    };

    return configs[status] || {
      variant: 'secondary',
      label: status || 'Unknown',
      icon: '?',
      description: 'Unknown trip status'
    };
  };

  const config = getStatusConfig(status);

  return (
    <Badge 
      variant={config.variant} 
      size={size} 
      className={className}
      title={config.description}
    >
      {showIcon && (
        <span className="mr-1" role="img" aria-label={config.label}>
          {config.icon}
        </span>
      )}
      {config.label}
    </Badge>
  );
}

/**
 * TripStatusIndicator Component
 * 
 * A more detailed status indicator with progress visualization
 */
export function TripStatusIndicator({ status, timeline = {}, className = '' }) {
  const statusSteps = [
    { key: TRIP_STATUS.REQUESTED, label: 'Requested', time: timeline.requestedAt },
    { key: TRIP_STATUS.ASSIGNED, label: 'Assigned', time: timeline.assignedAt },
    { key: TRIP_STATUS.ONGOING, label: 'In Progress', time: timeline.startedAt },
    { key: TRIP_STATUS.COMPLETED, label: 'Completed', time: timeline.completedAt }
  ];

  const getCurrentStepIndex = () => {
    switch (status) {
      case TRIP_STATUS.REQUESTED:
        return 0;
      case TRIP_STATUS.ASSIGNED:
        return 1;
      case TRIP_STATUS.ONGOING:
        return 2;
      case TRIP_STATUS.COMPLETED:
        return 3;
      case TRIP_STATUS.CANCELLED:
        return -1; // Special case for cancelled
      default:
        return 0;
    }
  };

  const currentStep = getCurrentStepIndex();

  if (status === TRIP_STATUS.CANCELLED) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <span className="text-sm font-medium text-red-700">
          Cancelled
          {timeline.cancelledAt && (
            <span className="text-xs text-red-500 ml-2">
              {new Date(timeline.cancelledAt).toLocaleString()}
            </span>
          )}
        </span>
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {statusSteps.map((step, index) => {
        const isCompleted = index <= currentStep;
        const isCurrent = index === currentStep;
        
        return (
          <div key={step.key} className="flex items-center space-x-3">
            <div className={`
              w-3 h-3 rounded-full transition-colors
              ${isCompleted 
                ? isCurrent 
                  ? 'bg-blue-500 ring-2 ring-blue-200' 
                  : 'bg-green-500'
                : 'bg-gray-300'
              }
            `}></div>
            <div className="flex-1">
              <span className={`
                text-sm font-medium
                ${isCompleted ? 'text-gray-900' : 'text-gray-500'}
              `}>
                {step.label}
              </span>
              {step.time && (
                <span className="text-xs text-gray-500 ml-2">
                  {new Date(step.time).toLocaleString()}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * TripStatusSummary Component
 * 
 * A compact summary showing status with key metrics
 */
export function TripStatusSummary({ 
  trip, 
  showTimeline = false, 
  showMetrics = true,
  className = '' 
}) {
  const formatDuration = (start, end) => {
    if (!start || !end) return null;
    const duration = Math.floor((new Date(end) - new Date(start)) / 60000);
    const hours = Math.floor(duration / 60);
    const minutes = duration % 60;
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  const getTripDuration = () => {
    if (trip.completedAt && trip.startedAt) {
      return formatDuration(trip.startedAt, trip.completedAt);
    }
    if (trip.status === TRIP_STATUS.ONGOING && trip.startedAt) {
      return formatDuration(trip.startedAt, new Date().toISOString());
    }
    return null;
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Status Badge */}
      <div className="flex items-center justify-between">
        <TripStatusBadge status={trip.status} showIcon />
        {showMetrics && (
          <div className="text-right">
            <div className="text-sm font-medium text-gray-900">
              ${trip.fare.total}
            </div>
            <div className="text-xs text-gray-500">
              {trip.distance} km
            </div>
          </div>
        )}
      </div>

      {/* Duration */}
      {getTripDuration() && (
        <div className="text-sm text-gray-600">
          Duration: <span className="font-medium">{getTripDuration()}</span>
        </div>
      )}

      {/* Timeline */}
      {showTimeline && (
        <TripStatusIndicator 
          status={trip.status}
          timeline={{
            requestedAt: trip.requestedAt,
            assignedAt: trip.assignedAt,
            startedAt: trip.startedAt,
            completedAt: trip.completedAt,
            cancelledAt: trip.cancelledAt
          }}
        />
      )}

      {/* Additional Info */}
      {trip.cancellationReason && (
        <div className="p-2 bg-red-50 rounded-lg">
          <p className="text-xs text-red-700">
            <span className="font-medium">Cancellation reason:</span> {trip.cancellationReason}
          </p>
        </div>
      )}

      {trip.notes && (
        <div className="p-2 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-700">
            <span className="font-medium">Notes:</span> {trip.notes}
          </p>
        </div>
      )}
    </div>
  );
}
