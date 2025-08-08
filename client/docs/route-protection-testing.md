# Route Protection Testing Guide

## Overview

This document provides a comprehensive testing guide for the route protection system implemented in Milestone 2.2. The system includes role-based access control, permission-based route protection, and navigation filtering.

## Test Credentials

### Regular User
- **Email**: `user@example.com`
- **Password**: `user123`
- **Role**: User
- **Permissions**: `dashboard_view`, `trips_view`, `notifications_view`

### Admin User
- **Email**: `admin@example.com`
- **Password**: `admin123`
- **Role**: Admin
- **Permissions**: All admin permissions including user management, car management, location management

### Super Admin User
- **Email**: `superadmin@example.com`
- **Password**: `super123`
- **Role**: Super Admin
- **Permissions**: All permissions including system administration and user role management

### Driver Users

#### Approved Driver (Full Access)
- **Email**: `john.smith@example.com`
- **Password**: `driver123`
- **Role**: Driver
- **Status**: Approved/Approved
- **Permissions**: `dashboard_view`, `trips_view`, `trips_manage`, `notifications_view`
- **Features**: Can accept trips, view earnings, manage profile
- **Stats**: 1,250 trips, 4.8 rating, $45,600 earnings

#### Active Driver (Currently Online)
- **Email**: `maria.garcia@example.com`
- **Password**: `driver123`
- **Role**: Driver
- **Status**: Active/Approved
- **Permissions**: `dashboard_view`, `trips_view`, `trips_manage`, `notifications_view`
- **Features**: Can accept trips, currently online and available
- **Stats**: 890 trips, 4.9 rating, $32,400 earnings

#### Pending Driver (Awaiting Approval)
- **Email**: `david.johnson@example.com`
- **Password**: `driver123`
- **Role**: Driver
- **Status**: Pending/Under Review
- **Permissions**: `dashboard_view`, `notifications_view`
- **Features**: Limited access, cannot accept trips, shows pending status
- **Stats**: 0 trips, awaiting admin approval

#### Top Performing Driver
- **Email**: `sarah.wilson@example.com`
- **Password**: `driver123`
- **Role**: Driver
- **Status**: Approved/Approved
- **Permissions**: `dashboard_view`, `trips_view`, `trips_manage`, `notifications_view`
- **Features**: Full access, highest performance metrics
- **Stats**: 2,100 trips, 4.95 rating, $78,900 earnings

#### Driver with Issues
- **Email**: `mike.brown@example.com`
- **Password**: `driver123`
- **Role**: Driver
- **Status**: Active/Approved (with expired documents)
- **Permissions**: `dashboard_view`, `trips_view`, `trips_manage`, `notifications_view`
- **Features**: Can accept trips but has document issues
- **Stats**: 450 trips, 3.8 rating, $15,600 earnings

#### Rejected Driver
- **Email**: `rejected.driver@example.com`
- **Password**: `driver123`
- **Role**: Driver
- **Status**: Rejected/Rejected
- **Permissions**: `dashboard_view`, `notifications_view`
- **Features**: Cannot accept trips, shows rejection notice
- **Stats**: 0 trips, application rejected due to failed background check

#### Suspended Driver
- **Email**: `suspended.driver@example.com`
- **Password**: `driver123`
- **Role**: Driver
- **Status**: Suspended/Approved
- **Permissions**: `dashboard_view`, `notifications_view`
- **Features**: Cannot accept trips, shows suspension notice
- **Stats**: 320 trips, 4.2 rating, suspended due to complaints

#### Inactive Driver
- **Email**: `inactive.driver@example.com`
- **Password**: `driver123`
- **Role**: Driver
- **Status**: Inactive/Approved
- **Permissions**: `dashboard_view`, `notifications_view`
- **Features**: Cannot accept trips, account inactive
- **Stats**: 150 trips, 4.6 rating, last active 30 days ago

## Testing Scenarios

### 1. Authentication Flow Testing

#### Test 1.1: Login with Different Roles
1. Navigate to `http://localhost:3003`
2. Should redirect to `/login` if not authenticated
3. Login with each test credential
4. Verify successful authentication and redirect to `/dashboard`

#### Test 1.2: Token Persistence
1. Login with any user
2. Refresh the browser
3. Verify user remains authenticated
4. Verify role and permissions are maintained

### 2. Route Protection Testing

#### Test 2.1: Dashboard Access (All Users)
- **Route**: `/dashboard`
- **Expected**: Accessible to all authenticated users
- **Test**: Login with each role and verify dashboard access

#### Test 2.2: User Management Routes (Admin+ Only)
- **Routes**: `/users`, `/users/add`, `/users/edit/:id`
- **Expected**: 
  - Regular User: Redirected to `/unauthorized`
  - Admin: Full access
  - Super Admin: Full access
- **Test**: 
  1. Login as regular user, try to access `/users`
  2. Should redirect to unauthorized page
  3. Login as admin/super admin, verify full access

#### Test 2.3: Car Management Routes (Admin+ Only)
- **Routes**: `/cars`, `/cars/add`, `/cars/edit/:id`
- **Expected**: Same as user management
- **Test**: Similar to Test 2.2

#### Test 2.4: Finance Routes (Admin+ Only)
- **Routes**: `/finance/*`
- **Expected**: Admin and Super Admin only
- **Test**: Verify regular users cannot access finance section

#### Test 2.5: Notifications (All Users)
- **Route**: `/notifications`
- **Expected**: Accessible to all authenticated users
- **Test**: Verify all roles can access notifications

#### Test 2.6: Driver Routes (Driver Role Only)
- **Routes**: `/driver/dashboard`, `/driver/trips/*`, `/driver/profile`
- **Expected**:
  - Regular User/Admin: Redirected to `/unauthorized` or login
  - Approved Drivers: Full access to driver dashboard and features
  - Pending Drivers: Limited access, cannot accept trips
  - Rejected/Suspended Drivers: Limited access, shows status messages
- **Test**:
  1. Login as regular user, try to access `/driver/dashboard`
  2. Should redirect to unauthorized or login page
  3. Login as approved driver, verify full dashboard access
  4. Login as pending driver, verify limited access with status message
  5. Login as rejected driver, verify rejection notice
  6. Login as suspended driver, verify suspension notice

#### Test 2.7: Driver Trip Management Routes
- **Routes**: `/driver/trips/available`, `/driver/trips/active`, `/driver/trips/history`
- **Expected**:
  - Approved/Active Drivers: Full access to all trip routes
  - Pending Drivers: Cannot access trip management routes
  - Rejected/Suspended Drivers: Cannot access trip management routes
- **Test**:
  1. Login as approved driver, verify access to all trip routes
  2. Login as pending driver, verify trip routes are blocked
  3. Login as suspended driver, verify trip routes are blocked

#### Test 2.8: Driver Registration Routes (Public)
- **Routes**: `/driver/register`, `/driver/login`, `/driver/registration-success`
- **Expected**: Accessible to all users (public routes)
- **Test**: Verify these routes are accessible without authentication

#### Test 2.6: Driver Routes (Driver Role Only)
- **Routes**: `/driver/dashboard`, `/driver/trips/*`, `/driver/profile`
- **Expected**:
  - Regular User/Admin: Redirected to `/unauthorized` or login
  - Approved Drivers: Full access to driver dashboard and features
  - Pending Drivers: Limited access, cannot accept trips
  - Rejected/Suspended Drivers: Limited access, shows status messages
- **Test**:
  1. Login as regular user, try to access `/driver/dashboard`
  2. Should redirect to unauthorized or login page
  3. Login as approved driver, verify full dashboard access
  4. Login as pending driver, verify limited access with status message
  5. Login as rejected driver, verify rejection notice
  6. Login as suspended driver, verify suspension notice

#### Test 2.7: Driver Trip Management Routes
- **Routes**: `/driver/trips/available`, `/driver/trips/active`, `/driver/trips/history`
- **Expected**:
  - Approved/Active Drivers: Full access to all trip routes
  - Pending Drivers: Cannot access trip management routes
  - Rejected/Suspended Drivers: Cannot access trip management routes
- **Test**:
  1. Login as approved driver, verify access to all trip routes
  2. Login as pending driver, verify trip routes are blocked
  3. Login as suspended driver, verify trip routes are blocked

#### Test 2.8: Driver Registration Routes (Public)
- **Routes**: `/driver/register`, `/driver/login`, `/driver/registration-success`
- **Expected**: Accessible to all users (public routes)
- **Test**: Verify these routes are accessible without authentication

### 3. Navigation Filtering Testing

#### Test 3.1: Regular User Navigation
**Expected Visible Items**:
- Dashboard
- Trips (view only)
- Notifications
- Test Protection

**Expected Hidden Items**:
- Users
- Cars
- Locations
- Finance

#### Test 3.2: Admin User Navigation
**Expected Visible Items**:
- Dashboard
- Trips (full access)
- Users
- Cars
- Locations
- Finance
- Notifications
- Test Protection

#### Test 3.3: Super Admin Navigation
**Expected Visible Items**:
- All navigation items
- Full access to all sub-menus

#### Test 3.4: Driver Navigation (Approved Drivers)
**Expected Visible Items**:
- Dashboard
- Available Trips
- Active Trips
- Trip History
- Profile
- Earnings
- Online/Offline Toggle

**Expected Hidden Items**:
- Users
- Cars
- Locations
- Finance
- Admin functions

#### Test 3.5: Driver Navigation (Pending Drivers)
**Expected Visible Items**:
- Dashboard (with pending status)
- Profile (limited editing)
- Notifications

**Expected Hidden Items**:
- Trip management sections
- Earnings (until approved)
- Online/Offline toggle

#### Test 3.6: Driver Navigation (Rejected/Suspended Drivers)
**Expected Visible Items**:
- Dashboard (with status message)
- Profile (view only)
- Notifications

**Expected Hidden Items**:
- All trip management features
- Earnings
- Online/Offline toggle

#### Test 3.4: Sub-menu Filtering
1. Login as different roles
2. Expand navigation items with sub-menus (Trips, Finance)
3. Verify sub-items are filtered based on permissions
4. Look for orange dot indicator on items with filtered sub-menus

### 4. Visual Indicators Testing

#### Test 4.1: Role Badge in Header
1. Login with different roles
2. Check header user menu
3. Verify role badge shows correct color and text:
   - User: Blue badge
   - Admin: Green badge
   - Super Admin: Purple badge

#### Test 4.2: Access Level Indicators
1. Navigate to `/test-protection`
2. Verify access level indicators show correct information
3. Check route access status for different routes
4. Verify permission indicators work correctly

#### Test 4.3: Restricted Access Indicators
1. Look for orange dot indicators in navigation
2. Verify they appear when sub-items are filtered
3. Hover over indicators to see tooltip

### 5. Error Handling Testing

#### Test 5.1: Unauthorized Access
1. Login as regular user
2. Manually navigate to `/users` in browser
3. Verify redirect to `/unauthorized` page
4. Test unauthorized page functionality:
   - Go Back button
   - Go to Dashboard button
   - Sign Out button

#### Test 5.2: Invalid Routes
1. Navigate to non-existent route (e.g., `/invalid-route`)
2. Verify redirect to dashboard for authenticated users
3. Verify redirect to login for unauthenticated users

#### Test 5.3: Authentication Errors
1. Test with invalid credentials
2. Verify error messages display correctly
3. Test network errors (if applicable)

### 6. Permission-Based Component Rendering

#### Test 6.1: Conditional Rendering
1. Navigate to different pages as different roles
2. Verify buttons and actions are hidden/shown based on permissions
3. Check that restricted actions are not available

#### Test 6.2: Form Field Access
1. Access user forms as different roles
2. Verify role selection is restricted based on current user's permissions
3. Test edit permissions for different user types

### 7. Performance Testing

#### Test 7.1: Navigation Performance
1. Login and navigate between different routes
2. Verify navigation is smooth and responsive
3. Check for any performance issues with permission checking

#### Test 7.2: Permission Checking Performance
1. Navigate to pages with many permission checks
2. Verify no noticeable delays
3. Check browser console for any performance warnings

## Expected Results Summary

### Regular User (`user@example.com`)
- ✅ Can access: Dashboard, Trips (view), Notifications, Test Protection
- ❌ Cannot access: Users, Cars, Locations, Finance
- 🔍 Navigation shows: 4 items (Dashboard, Trips, Notifications, Test Protection)

### Admin User (`admin@example.com`)
- ✅ Can access: All routes except super admin specific features
- 🔍 Navigation shows: All items
- 🎯 Has management permissions for users, cars, locations, trips, finance

### Super Admin (`superadmin@example.com`)
- ✅ Can access: All routes and features
- 🔍 Navigation shows: All items with full sub-menus
- 🎯 Has all permissions including system administration

### Driver Users

#### Approved Driver (`john.smith@example.com`)
- ✅ Can access: Driver dashboard, trip management, profile, earnings
- ❌ Cannot access: Admin routes, user management, car management, finance
- 🔍 Navigation shows: Driver-specific items only
- 🎯 Can accept trips, view earnings, manage profile
- 📊 Stats: 1,250 trips, 4.8 rating, $45,600 earnings

#### Active Driver (`maria.garcia@example.com`)
- ✅ Can access: All driver features, currently online
- ❌ Cannot access: Admin routes
- 🔍 Navigation shows: Driver items with online status
- 🎯 Can accept new trips, full driver functionality
- 📊 Stats: 890 trips, 4.9 rating, $32,400 earnings

#### Pending Driver (`david.johnson@example.com`)
- ✅ Can access: Limited dashboard, profile (view), notifications
- ❌ Cannot access: Trip management, earnings, admin routes
- 🔍 Navigation shows: Limited items with pending status
- 🎯 Shows pending approval message, cannot accept trips
- 📊 Stats: 0 trips, awaiting approval

#### Top Performing Driver (`sarah.wilson@example.com`)
- ✅ Can access: All driver features with premium stats
- ❌ Cannot access: Admin routes
- 🔍 Navigation shows: Driver items with performance indicators
- 🎯 Full functionality with highest performance metrics
- 📊 Stats: 2,100 trips, 4.95 rating, $78,900 earnings

#### Driver with Issues (`mike.brown@example.com`)
- ✅ Can access: Driver features with warnings
- ❌ Cannot access: Admin routes
- 🔍 Navigation shows: Driver items with warning indicators
- 🎯 Can accept trips but shows document expiration warnings
- 📊 Stats: 450 trips, 3.8 rating, expired documents

#### Rejected Driver (`rejected.driver@example.com`)
- ✅ Can access: Dashboard (rejection notice), notifications
- ❌ Cannot access: Trip management, earnings, admin routes
- 🔍 Navigation shows: Minimal items with rejection status
- 🎯 Shows rejection reason, cannot accept trips
- 📊 Stats: 0 trips, application rejected

#### Suspended Driver (`suspended.driver@example.com`)
- ✅ Can access: Dashboard (suspension notice), profile (view), notifications
- ❌ Cannot access: Trip management, earnings, admin routes
- 🔍 Navigation shows: Limited items with suspension status
- 🎯 Shows suspension reason and duration, cannot accept trips
- 📊 Stats: 320 trips, suspended due to complaints

#### Inactive Driver (`inactive.driver@example.com`)
- ✅ Can access: Dashboard (reactivation prompt), profile, notifications
- ❌ Cannot access: Trip management until reactivated
- 🔍 Navigation shows: Limited items with inactive status
- 🎯 Shows reactivation options, cannot accept trips
- 📊 Stats: 150 trips, last active 30 days ago

## Troubleshooting

### Common Issues

1. **Navigation items not filtering**
   - Check browser console for errors
   - Verify user permissions in Redux store
   - Check permission constants match route requirements

2. **Route protection not working**
   - Verify ProtectedRoute components are properly configured
   - Check permission mappings in `utils/auth.js`
   - Ensure user has correct permissions in mock data

3. **Visual indicators not showing**
   - Check component imports
   - Verify CSS classes are loading
   - Check for JavaScript errors in console

### Debug Tools

1. **Test Protection Page**: Navigate to `/test-protection` to see detailed permission and route access information
2. **Browser DevTools**: Check Redux store state for authentication and user data
3. **Network Tab**: Monitor API calls and authentication requests
4. **Console**: Look for permission-related errors or warnings

## Conclusion

The route protection system provides comprehensive security through:
- Role-based access control
- Permission-based route protection
- Dynamic navigation filtering
- Visual access indicators
- Proper error handling

All tests should pass to ensure the system is working correctly before production deployment.
