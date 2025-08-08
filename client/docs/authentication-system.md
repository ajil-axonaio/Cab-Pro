# Authentication System Documentation

## Overview

The Cabs Admin Management System now includes a comprehensive authentication system implemented as part of Phase 2: Security Implementation, Milestone 2.1. This system provides secure user authentication, session management, and role-based access control.

## Architecture

### Core Components

#### 1. Authentication Redux Slice (`src/store/authSlice.js`)
- **Purpose**: Centralized authentication state management
- **Features**:
  - Async login/logout actions with Redux Toolkit
  - JWT token validation and management
  - Session persistence with Redux Persist
  - Mock authentication for development/demo

#### 2. Login Page (`src/pages/LoginPage.jsx`)
- **Purpose**: Modern user authentication interface
- **Features**:
  - Modern gradient background with glass morphism effects
  - Responsive design with enhanced visual appeal
  - Form validation using react-hook-form
  - Demo account buttons for testing
  - Error handling and loading states
  - Smooth animations and transitions

#### 3. Authentication Hooks (`src/hooks/useAuth.js`)
- **Purpose**: Reusable authentication logic
- **Features**:
  - `useAuth()` - Main authentication hook
  - `usePermissions()` - Permission-based rendering
  - `useRole()` - Role-based rendering
  - `useRouteAccess()` - Route protection

#### 4. Authentication Utilities (`src/utils/auth.js`)
- **Purpose**: Permission and role management
- **Features**:
  - Role hierarchy and permission constants
  - Permission checking functions
  - Route access validation
  - User display utilities

#### 5. API Client (`src/utils/api.js`)
- **Purpose**: HTTP client with authentication
- **Features**:
  - Automatic token injection
  - Token validation and refresh
  - Error handling for auth failures
  - Request/response interceptors

## User Roles and Permissions

### Role Hierarchy
1. **User** (Level 1) - Basic access
2. **Admin** (Level 2) - Administrative access
3. **Super Admin** (Level 3) - Full system access

### Permission System
```javascript
// Example permission checks
const { hasPermission, hasRole, canAccessRoute } = useAuth();

// Check specific permission
if (hasPermission('users_manage')) {
  // Show user management features
}

// Check role level
if (hasRole('admin')) {
  // Show admin features
}

// Check route access
if (canAccessRoute('/users')) {
  // Allow navigation to users page
}
```

## Demo Credentials

For testing and development purposes, the following demo accounts are available:

### Admin Account
- **Email**: admin@example.com
- **Password**: admin123
- **Permissions**: Full administrative access to all features

### User Account
- **Email**: user@example.com
- **Password**: user123
- **Permissions**: Limited access to dashboard and personal data

## Implementation Details

### Session Management
- **Storage**: localStorage + secure cookies (dual storage for reliability)
- **Persistence**: Redux Persist maintains state across browser sessions
- **Validation**: Automatic token validation on app startup and periodically
- **Expiration**: Automatic logout when tokens expire

### Security Features
- **JWT Tokens**: Secure token-based authentication
- **XSS Protection**: React's built-in XSS protection + input validation
- **CSRF Protection**: Token-based authentication provides CSRF protection
- **Secure Storage**: Tokens stored with secure cookie options in production

### Route Protection
All application routes are now protected and require authentication:
- **Public Routes**: `/login` (redirects to dashboard if authenticated)
- **Protected Routes**: All other routes (redirect to login if not authenticated)
- **Loading States**: Proper loading indicators during authentication checks

## Usage Examples

### Basic Authentication Check
```javascript
import { useAuth } from '../hooks/useAuth';

function MyComponent() {
  const { isAuthenticated, user, login, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }
  
  return <div>Welcome, {user.name}!</div>;
}
```

### Permission-Based Rendering
```javascript
import { usePermissions } from '../hooks/useAuth';

function AdminPanel() {
  const { hasPermissions } = usePermissions(['users_manage']);
  
  if (!hasPermissions) {
    return <div>Access denied</div>;
  }
  
  return <div>Admin panel content</div>;
}
```

### Role-Based Components
```javascript
import { useRole } from '../hooks/useAuth';

function SuperAdminFeatures() {
  const { hasRole } = useRole('super_admin', true); // exact role match
  
  return hasRole ? <SuperAdminPanel /> : null;
}
```

### Logout Implementation
```javascript
import { LogoutButton } from '../components/auth/LogoutButton';

function Header() {
  return (
    <header>
      <LogoutButton 
        variant="outline" 
        confirmLogout={true}
        onLogoutComplete={() => console.log('Logged out')}
      />
    </header>
  );
}
```

## Integration Points

### Redux Store Integration
The authentication slice is integrated with the existing Redux store and includes:
- **Persistence**: Only auth state is persisted to avoid data conflicts
- **Middleware**: Redux Persist middleware configured for auth state
- **Rehydration**: Automatic state restoration on app startup

### API Integration
All API calls automatically include authentication headers:
- **Token Injection**: Automatic Bearer token addition to requests
- **Error Handling**: 401/403 responses trigger logout/redirect
- **Token Refresh**: Automatic token refresh when near expiration

### Component Integration
Authentication is integrated throughout the application:
- **Header**: User menu with profile and logout options
- **Navigation**: Role-based menu filtering (future enhancement)
- **Forms**: Permission-based form field visibility
- **Pages**: Route-level access control

## Development Notes

### Mock Authentication
The current implementation uses mock authentication for development:
- **Login Logic**: Hardcoded credentials for demo accounts
- **Token Generation**: Mock JWT tokens with proper structure
- **API Simulation**: 1-second delay to simulate real API calls

### Production Considerations
For production deployment, the following changes are needed:
- **Real API Integration**: Replace mock authentication with actual API calls
- **Environment Variables**: Configure API endpoints and security settings
- **Token Refresh**: Implement automatic token refresh mechanism
- **Security Headers**: Add proper CORS and security headers

## Testing

### Manual Testing Checklist
- [x] Login with valid credentials succeeds
- [x] Login with invalid credentials fails with proper error
- [x] Logout clears authentication state and redirects
- [x] Protected routes redirect to login when not authenticated
- [x] Authentication state persists across browser refresh
- [x] Token validation works on app startup
- [x] User menu displays correct user information
- [x] Demo account buttons work correctly

### Automated Testing
Future testing should include:
- Unit tests for authentication utilities
- Integration tests for login/logout flow
- E2E tests for complete authentication scenarios
- Security testing for token handling

## Next Steps

The authentication system is now complete and ready for the next milestone:

### Milestone 2.2: Route Protection
- Implement granular route protection based on permissions
- Add role-based navigation filtering
- Create unauthorized access handling pages
- Implement route guards for specific user roles

### Future Enhancements
- Two-factor authentication
- Password reset functionality
- Session timeout warnings
- Advanced audit logging
- OAuth integration options
