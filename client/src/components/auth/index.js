// src/components/auth/index.js
// Export all authentication-related components for easy importing

export {
  ProtectedRoute,
  AdminRoute,
  SuperAdminRoute,
  UserManagementRoute,
  CarManagementRoute,
  TripManagementRoute,
  DriverManagementRoute,
  PublicRoute,
  withPermission,
  withRole
} from './ProtectedRoute';

export { LogoutButton, LogoutMenuItem } from './LogoutButton';

export { default as AuthErrorBoundary, withAuthErrorBoundary } from './AuthErrorBoundary';
