import React from 'react';
import {
  AlertTriangle,
  RefreshCw,
  Wifi,
  WifiOff,
  AlertCircle,
  XCircle,
  Home
} from 'lucide-react';
import { Button } from '../ui/Button/Button';
import { Card } from '../ui/Card';

/**
 * TripErrorBoundary Component
 * 
 * Error boundary specifically for trip-related components
 */
export class TripErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null 
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error,
      errorInfo
    });

    // Log error to monitoring service
    console.error('Trip component error:', error, errorInfo);
    
    // In production, send to error tracking service
    if (process.env.NODE_ENV === 'production') {
      // Example: Sentry.captureException(error, { extra: errorInfo });
    }
  }

  handleRetry = () => {
    this.setState({ 
      hasError: false, 
      error: null, 
      errorInfo: null 
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <TripErrorFallback
          error={this.state.error}
          onRetry={this.handleRetry}
          showDetails={process.env.NODE_ENV === 'development'}
        />
      );
    }

    return this.props.children;
  }
}

/**
 * TripErrorFallback Component
 * 
 * Fallback UI displayed when trip components encounter errors
 */
export function TripErrorFallback({ 
  error, 
  onRetry, 
  showDetails = false,
  className = '' 
}) {
  return (
    <Card className={`p-8 text-center ${className}`}>
      <div className="flex flex-col items-center space-y-4">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-red-600" />
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Something went wrong
          </h3>
          <p className="text-gray-600 mb-4">
            We encountered an error while loading the trip information. 
            Please try again or contact support if the problem persists.
          </p>
        </div>

        <div className="flex space-x-3">
          <Button variant="primary" onClick={onRetry}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
          <Button variant="outline" onClick={() => window.location.href = '/'}>
            <Home className="w-4 h-4 mr-2" />
            Go Home
          </Button>
        </div>

        {showDetails && error && (
          <details className="mt-6 w-full">
            <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
              Error Details (Development)
            </summary>
            <div className="mt-2 p-4 bg-gray-50 rounded-lg text-left">
              <pre className="text-xs text-gray-700 whitespace-pre-wrap">
                {error.toString()}
                {error.stack && `\n\nStack trace:\n${error.stack}`}
              </pre>
            </div>
          </details>
        )}
      </div>
    </Card>
  );
}

/**
 * TripLoadingError Component
 * 
 * Error state for failed data loading
 */
export function TripLoadingError({ 
  message = 'Failed to load trip data', 
  onRetry,
  className = '' 
}) {
  return (
    <Card className={`p-6 text-center ${className}`}>
      <div className="flex flex-col items-center space-y-4">
        <XCircle className="w-12 h-12 text-red-500" />
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Loading Error
          </h3>
          <p className="text-gray-600">{message}</p>
        </div>
        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        )}
      </div>
    </Card>
  );
}

/**
 * TripNetworkError Component
 * 
 * Network connectivity error state
 */
export function TripNetworkError({ 
  onRetry,
  isOnline = navigator.onLine,
  className = '' 
}) {
  return (
    <Card className={`p-6 text-center border-orange-200 bg-orange-50 ${className}`}>
      <div className="flex flex-col items-center space-y-4">
        {isOnline ? (
          <Wifi className="w-12 h-12 text-orange-500" />
        ) : (
          <WifiOff className="w-12 h-12 text-red-500" />
        )}
        
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {isOnline ? 'Connection Issue' : 'No Internet Connection'}
          </h3>
          <p className="text-gray-600">
            {isOnline 
              ? 'Unable to connect to the server. Please check your connection and try again.'
              : 'Please check your internet connection and try again.'
            }
          </p>
        </div>

        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        )}
      </div>
    </Card>
  );
}

/**
 * TripNotFound Component
 * 
 * Error state for when a specific trip is not found
 */
export function TripNotFound({ 
  tripId, 
  onGoBack,
  className = '' 
}) {
  return (
    <Card className={`p-8 text-center ${className}`}>
      <div className="flex flex-col items-center space-y-4">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
          <AlertCircle className="w-8 h-8 text-gray-500" />
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Trip Not Found
          </h3>
          <p className="text-gray-600 mb-4">
            {tripId 
              ? `Trip #${tripId.slice(-6)} could not be found. It may have been deleted or you may not have permission to view it.`
              : 'The requested trip could not be found.'
            }
          </p>
        </div>

        <div className="flex space-x-3">
          {onGoBack && (
            <Button variant="outline" onClick={onGoBack}>
              Go Back
            </Button>
          )}
          <Button variant="primary" onClick={() => window.location.href = '/trips'}>
            View All Trips
          </Button>
        </div>
      </div>
    </Card>
  );
}

/**
 * TripPermissionError Component
 * 
 * Error state for insufficient permissions
 */
export function TripPermissionError({ 
  action = 'view this trip',
  onGoBack,
  className = '' 
}) {
  return (
    <Card className={`p-8 text-center border-red-200 bg-red-50 ${className}`}>
      <div className="flex flex-col items-center space-y-4">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
          <XCircle className="w-8 h-8 text-red-600" />
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-red-900 mb-2">
            Access Denied
          </h3>
          <p className="text-red-700 mb-4">
            You don't have permission to {action}. 
            Please contact your administrator if you believe this is an error.
          </p>
        </div>

        <div className="flex space-x-3">
          {onGoBack && (
            <Button variant="outline" onClick={onGoBack}>
              Go Back
            </Button>
          )}
          <Button variant="primary" onClick={() => window.location.href = '/trips'}>
            View Available Trips
          </Button>
        </div>
      </div>
    </Card>
  );
}

/**
 * TripEmptyState Component
 * 
 * Empty state when no trips are available
 */
export function TripEmptyState({ 
  title = 'No trips found',
  description = 'There are no trips to display at the moment.',
  actionLabel = 'Create Trip',
  onAction,
  icon: Icon = AlertCircle,
  className = '' 
}) {
  return (
    <Card className={`p-12 text-center ${className}`}>
      <div className="flex flex-col items-center space-y-4">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
          <Icon className="w-8 h-8 text-gray-400" />
        </div>
        
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {title}
          </h3>
          <p className="text-gray-500 mb-4">
            {description}
          </p>
        </div>

        {onAction && (
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </div>
    </Card>
  );
}

/**
 * withTripErrorBoundary HOC
 * 
 * Higher-order component that wraps components with error boundary
 */
export function withTripErrorBoundary(Component) {
  const WrappedComponent = (props) => (
    <TripErrorBoundary>
      <Component {...props} />
    </TripErrorBoundary>
  );

  WrappedComponent.displayName = `withTripErrorBoundary(${Component.displayName || Component.name})`;
  
  return WrappedComponent;
}
