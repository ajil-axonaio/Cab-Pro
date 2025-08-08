# Routing and Navigation Documentation

## Overview

The Cabs Admin Management System uses React Router v6 for client-side routing with a declarative routing structure. This document provides comprehensive documentation of the routing configuration, navigation patterns, and page relationships.

**Main Routing File**: `client/src/App.jsx`
**Navigation Component**: `client/src/components/Layout/Sidebar.jsx`

## Routing Architecture

### Router Configuration
```javascript
// client/src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/cars" element={<CarsPage />} />
        <Route path="/cars/add" element={<CarFormPage />} />
        <Route path="/cars/edit/:id" element={<CarFormPage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}
```

### Route Structure

| Route | Component | File Path | Description | Status |
|-------|-----------|-----------|-------------|---------|
| `/dashboard` | `Dashboard` | `client/src/pages/Dashboard.jsx` | Main dashboard with analytics and real-time data | ✅ Active |
| `/users` | `UsersPage` | `client/src/pages/UsersPage.jsx` | User management interface | 🚧 Under Construction |
| `/cars` | `CarsPage` | `client/src/pages/CarsPage.jsx` | Vehicle management listing | ✅ Active |
| `/cars/add` | `CarFormPage` | `client/src/pages/CarFormPage.jsx` | Add new vehicle form | ✅ Active |
| `/cars/edit/:id` | `CarFormPage` | `client/src/pages/CarFormPage.jsx` | Edit existing vehicle form | ✅ Active |
| `/locations` | `LocationsPage` | `client/src/pages/LocationsPage.jsx` | Location management | 🚧 Under Construction |
| `/notifications` | `NotificationsPage` | `client/src/pages/NotificationsPage.jsx` | Notification center | 🚧 Under Construction |
| `/routes` | `RoutesPage` | `client/src/pages/RoutesPage.jsx` | Route management | ❌ Commented Out |
| `/*` | `Navigate` | - | Fallback redirect to dashboard | ✅ Active |

## Navigation Structure

### Sidebar Navigation
**File Path**: `client/src/components/Layout/Sidebar.jsx`

The sidebar provides the main navigation interface with the following menu items:

```javascript
const navItems = [
  { to: '/dashboard', icon: BarChart3, label: 'Dashboard' },
  { to: '/users', icon: User, label: 'Users' },
  { to: '/cars', icon: Car, label: 'Cars' },
  { to: '/locations', icon: MapPin, label: 'Locations' },
  { to: '/routes', icon: RouteIcon, label: 'Routes' },
  { to: '/notifications', icon: Bell, label: 'Notifications' }
];
```

### Navigation Item Details

#### 1. Dashboard
- **Route**: `/dashboard`
- **Icon**: `BarChart3` (Lucide React)
- **Purpose**: Main landing page with analytics and overview
- **Features**:
  - Real-time vehicle tracking map
  - Driver profile card
  - Statistics cards (passengers, trips)
  - Income tracker chart
  - Recent trips list

#### 2. Users
- **Route**: `/users`
- **Icon**: `User` (Lucide React)
- **Purpose**: User management and administration
- **Current Status**: Under construction
- **Planned Features**:
  - User listing and search
  - User creation and editing
  - Role management
  - User profile management

#### 3. Cars
- **Route**: `/cars`
- **Icon**: `Car` (Lucide React)
- **Purpose**: Vehicle fleet management
- **Features**:
  - Vehicle listing with responsive table
  - Search and filter functionality
  - Pagination
  - Add/Edit/Delete operations
  - Status management

#### 4. Locations
- **Route**: `/locations`
- **Icon**: `MapPin` (Lucide React)
- **Purpose**: Location and area management
- **Current Status**: Under construction
- **Planned Features**:
  - Service area management
  - Location-based analytics
  - Geofencing configuration

#### 5. Routes
- **Route**: `/routes`
- **Icon**: `RouteIcon` (Lucide React)
- **Purpose**: Route planning and management
- **Current Status**: Commented out in routing
- **Planned Features**:
  - Route optimization
  - Popular route analytics
  - Route planning tools

#### 6. Notifications
- **Route**: `/notifications`
- **Icon**: `Bell` (Lucide React)
- **Purpose**: Notification center and alerts
- **Current Status**: Under construction
- **Planned Features**:
  - System notifications
  - User alerts
  - Notification preferences

## Page Components Analysis

### Dashboard Page
**File Path**: `client/src/pages/Dashboard.jsx`

**Purpose**: Main dashboard providing overview of system status and key metrics.

**Layout Structure**:
```javascript
<Layout>
  {/* Full-width map section */}
  <div className="w-full h-64 md:h-150 p-4 lg:p-6 mb-4">
    <MapComponent vehicles={vehicles} />
  </div>

  {/* Widgets grid */}
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 lg:p-6">
    <div className="lg:col-span-8 space-y-6">
      <DriverProfileCard />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatsCard title="Total Passengers" {...passengers} />
        <StatsCard title="Total Trips" {...trips} />
      </div>
      <IncomeTracker />
    </div>
    <aside className="lg:col-span-4">
      <TripsList />
    </aside>
  </div>
</Layout>
```

**State Dependencies**:
- Redux dashboard slice for statistics and driver data
- Real-time vehicle position updates

**Features**:
- Live vehicle tracking map
- Driver profile with car information
- Statistics cards with trend indicators
- Income tracking with period selection
- Recent trips sidebar

### Cars Page
**File Path**: `client/src/pages/CarsPage.jsx`

**Purpose**: Vehicle management interface with CRUD operations.

**Layout Structure**:
```javascript
<Layout>
  <div className="container mx-auto p-4">
    <h1 className="text-2xl font-semibold mb-4">Car Administration</h1>
    <CarList />
  </div>
</Layout>
```

**Features**:
- Vehicle listing with responsive table
- Search and filter functionality
- Pagination for large datasets
- Add new vehicle button
- Edit/Delete actions per vehicle
- Status badges for vehicle states

**Navigation Flow**:
- `/cars` → Vehicle listing
- `/cars/add` → Add new vehicle form
- `/cars/edit/:id` → Edit existing vehicle form

### Car Form Page
**File Path**: `client/src/pages/CarFormPage.jsx`

**Purpose**: Form interface for adding and editing vehicles.

**Layout Structure**:
```javascript
<FormLayout
  title={isEditing ? "Edit Car" : "Add New Car"}
  description="Fill in the car details below"
  onSubmit={handleSubmit}
  footer={<>
    <Button variant="outline" onClick={handleCancel}>Cancel</Button>
    <Button type="submit">{isEditing ? "Update" : "Save"}</Button>
  </>}
>
  {/* Form fields */}
</FormLayout>
```

**Features**:
- Dynamic form title based on mode (Add/Edit)
- Form validation
- Auto-population for edit mode
- Cancel and save actions
- Navigation back to cars list

**URL Parameters**:
- `/cars/add` → Add mode (no parameters)
- `/cars/edit/:id` → Edit mode (car ID parameter)

### Users Page
**File Path**: `client/src/pages/UsersPage.jsx`

**Purpose**: User management interface (under construction).

**Current Implementation**:
```javascript
<Layout>
  <div className="p-8 text-gray-700">Users Page (under construction)</div>
</Layout>
```

**Planned Features**:
- User listing with search and filter
- User creation and editing forms
- Role assignment and management
- User profile management

### Locations Page
**File Path**: `client/src/pages/LocationsPage.jsx`

**Purpose**: Location management interface (under construction).

**Current Implementation**:
```javascript
<Layout>
  <div className="p-8">Locations Page</div>
</Layout>
```

**Planned Features**:
- Service area management
- Location-based analytics
- Geofencing configuration

### Notifications Page
**File Path**: `client/src/pages/NotificationsPage.jsx`

**Purpose**: Notification center (under construction).

**Current Implementation**:
```javascript
<Layout>
  <div className="p-8">Notifications Page</div>
</Layout>
```

**Planned Features**:
- System notifications listing
- User alerts management
- Notification preferences

## Navigation Patterns

### 1. Active State Management
The sidebar uses React Router's `NavLink` component for automatic active state management:

```javascript
<NavLink
  to={to}
  className={({ isActive }) =>
    `flex items-center gap-3 p-3 rounded-lg transition-colors ${
      isActive
        ? 'bg-blue-100 text-blue-700 font-medium'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
    }`
  }
>
  <Icon size={20} />
  <span className="text-sm">{label}</span>
</NavLink>
```

**Features**:
- Automatic active state detection
- Visual feedback for current page
- Hover states for better UX
- Consistent styling across all nav items

### 2. Responsive Navigation
The sidebar implements responsive behavior:

```javascript
// Mobile backdrop
{sidebarOpen && (
  <div
    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
    onClick={() => setSidebarOpen(false)}
  />
)}

// Sidebar with responsive classes
<div className={`
  fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200
  transform transition-transform duration-300 ease-in-out lg:translate-x-0
  ${isOpen ? 'translate-x-0' : '-translate-x-full'}
`}>
```

**Responsive Features**:
- Hidden by default on mobile
- Overlay backdrop on mobile
- Toggle button in header
- Smooth slide animations
- Always visible on desktop (lg+ breakpoint)

### 3. Programmatic Navigation
Components use React Router hooks for navigation:

```javascript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

// Navigate to cars list after form submission
const handleSubmit = () => {
  // ... form logic
  navigate('/cars');
};

// Cancel and return to list
const handleCancel = () => {
  navigate('/cars');
};
```

### 4. Link-based Navigation
Direct navigation using React Router's `Link` component:

```javascript
import { Link } from 'react-router-dom';

// Add car button
<Link to="/cars/add">
  <Button variant="primary">Add Car</Button>
</Link>

// Edit car action
{
  type: 'link',
  to: (item) => `/cars/edit/${item.id}`,
  label: 'Edit',
  variant: 'primary'
}
```

## Route Protection and Authentication

### Current State
The application currently has no authentication or route protection implemented. All routes are publicly accessible.

### Planned Implementation
Future authentication system should include:

```javascript
// Example protected route structure
<Routes>
  <Route path="/login" element={<LoginPage />} />
  <Route path="/" element={<ProtectedRoute />}>
    <Route path="dashboard" element={<Dashboard />} />
    <Route path="users" element={<RequireRole role="admin"><UsersPage /></RequireRole>} />
    <Route path="cars" element={<CarsPage />} />
    {/* ... other protected routes */}
  </Route>
</Routes>
```

### Role-Based Access Control
Planned role-based navigation filtering:

```javascript
// Filter navigation items based on user role
const getFilteredNavItems = (userRole) => {
  return navItems.filter(item => {
    switch (item.to) {
      case '/users':
        return ['admin', 'super_admin'].includes(userRole);
      case '/notifications':
        return ['admin', 'super_admin'].includes(userRole);
      default:
        return true; // All roles can access
    }
  });
};
```

## URL Structure and SEO

### Current URL Patterns
- **Dashboard**: `/dashboard`
- **Entity Listing**: `/{entity}` (e.g., `/cars`, `/users`)
- **Entity Creation**: `/{entity}/add` (e.g., `/cars/add`)
- **Entity Editing**: `/{entity}/edit/{id}` (e.g., `/cars/edit/123`)

### SEO Considerations
- Clean, semantic URLs
- Consistent naming patterns
- RESTful resource structure
- Descriptive path segments

### Future URL Enhancements
```javascript
// Planned URL structure
/dashboard                    // Dashboard
/users                       // User listing
/users/add                   // Add user
/users/edit/:id              // Edit user
/users/:id                   // View user profile
/cars                        // Car listing
/cars/add                    // Add car
/cars/edit/:id               // Edit car
/cars/:id                    // View car details
/locations                   // Location management
/routes                      // Route management
/notifications               // Notification center
/settings                    // Application settings
/profile                     // User profile
```

## Error Handling and Fallbacks

### Current Fallback Strategy
```javascript
// Catch-all route redirects to dashboard
<Route path="/*" element={<Navigate to="/dashboard" replace />} />
```

### Planned Error Handling
```javascript
// Enhanced error handling
<Routes>
  <Route path="/404" element={<NotFoundPage />} />
  <Route path="/unauthorized" element={<UnauthorizedPage />} />
  <Route path="/error" element={<ErrorPage />} />
  {/* ... other routes */}
  <Route path="/*" element={<Navigate to="/404" replace />} />
</Routes>
```

## Performance Considerations

### Code Splitting
Implement lazy loading for better performance:

```javascript
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const CarsPage = lazy(() => import('./pages/CarsPage'));

// Wrap routes in Suspense
<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/cars" element={<CarsPage />} />
  </Routes>
</Suspense>
```

### Route Preloading
Preload routes on hover for better UX:

```javascript
// Preload route on navigation hover
<NavLink
  to="/cars"
  onMouseEnter={() => import('./pages/CarsPage')}
>
  Cars
</NavLink>
```

## Development and Maintenance

### Adding New Routes
1. Create page component in `client/src/pages/`
2. Add route to `App.jsx`
3. Add navigation item to `Sidebar.jsx`
4. Update this documentation

### Route Testing
```javascript
// Example route testing
test('navigates to cars page', () => {
  render(
    <MemoryRouter initialEntries={['/cars']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText('Car Administration')).toBeInTheDocument();
});
```

### Navigation Testing
```javascript
// Example navigation testing
test('sidebar navigation works', () => {
  render(
    <MemoryRouter>
      <Sidebar isOpen={true} onClose={jest.fn()} />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByText('Cars'));
  expect(window.location.pathname).toBe('/cars');
});
```