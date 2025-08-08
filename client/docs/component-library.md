# Component Library Documentation

## Overview

This document provides a comprehensive catalog of all reusable components in the Cabs Admin Management System. Components are organized by category with detailed information about their file paths, props interfaces, and usage patterns.

## Component Hierarchy

### Layout Components
Components that provide page structure and navigation.

#### Layout
**File Path**: `client/src/components/Layout/Layout.jsx`

**Props Interface**:
```javascript
{
  children: ReactNode // Page content to render
}
```

**Description**: Main layout wrapper that provides consistent page structure with sidebar and header.

**Dependencies**:
- `Sidebar` component
- `Header` component

**Usage Pattern**:
```javascript
<Layout>
  <YourPageContent />
</Layout>
```

#### Header
**File Path**: `client/src/components/Layout/Header.jsx`

**Props Interface**:
```javascript
{
  onToggleSidebar: () => void // Function to toggle sidebar visibility
}
```

**Description**: Top navigation bar with sidebar toggle and page title.

**Dependencies**:
- `lucide-react` icons (Menu, Search, Settings)

#### Sidebar
**File Path**: `client/src/components/Layout/Sidebar.jsx`

**Props Interface**:
```javascript
{
  isOpen: boolean,           // Sidebar visibility state
  onClose: () => void        // Function to close sidebar
}
```

**Description**: Navigation sidebar with menu items and responsive behavior.

**Dependencies**:
- `react-router-dom` (NavLink)
- `lucide-react` icons (User, Car, MapPin, Route, Bell, BarChart3, Settings, X)

**Navigation Items**:
- Dashboard (`/dashboard`)
- Users (`/users`)
- Cars (`/cars`)
- Locations (`/locations`)
- Routes (`/routes`)
- Notifications (`/notifications`)

#### FormLayout
**File Path**: `client/src/components/Layout/FormLayout.jsx`

**Props Interface**:
```javascript
{
  title: string,             // Form title
  description?: string,      // Optional form description
  children: ReactNode,       // Form fields
  onSubmit: (e) => void,     // Form submit handler
  footer?: ReactNode         // Optional footer content (buttons)
}
```

**Description**: Specialized layout for form pages with consistent styling and structure.

**Dependencies**:
- `Layout` component



**Dependencies**:
- `Badge` component
- `Button` component
- `ThemeToggle` component
- `useDriverAuth` hook

#### DriverUserInfo
**File Path**: `client/src/components/Layout/DriverUserInfo.jsx`

**Props Interface**:
```javascript
{
  driver: Object // Driver data object from Redux store
}
```

**Description**: Displays driver information including avatar, name, status, and rating with loading states.

**Dependencies**:
- `Badge` component
- `useDriverAuth` hook

#### DriverNavigation
**File Path**: `client/src/components/Layout/DriverNavigation.jsx`

**Props Interface**:
```javascript
{
  items: Array,              // Array of navigation items
  onItemClick: () => void    // Handler for navigation item clicks
}
```

**Description**: Driver navigation menu with active states, disabled states, and hover effects using design system tokens.

**Navigation Items Structure**:
```javascript
{
  name: string,      // Display name
  href: string,      // Route path
  icon: string,      // Emoji or icon
  current: boolean,  // Active state
  disabled?: boolean // Disabled state
}
```

#### DriverSidebarFooter
**File Path**: `client/src/components/Layout/DriverSidebarFooter.jsx`

**Props Interface**: None

**Description**: Footer section for driver sidebar with settings link and logout button.

**Dependencies**:
- `LogoutButton` component

### UI Components
Base reusable UI components with design system integration.

#### AccessDeniedMessage
**File Path**: `client/src/components/ui/AccessDeniedMessage.jsx`

**Props Interface**:
```javascript
{
  title?: string,            // Main title text (default: "Access Denied")
  message?: string,          // Descriptive message (default: "You need to be logged in to access this page.")
  buttonText?: string,       // Action button text (default: "Go to Login")
  onButtonClick?: () => void, // Button click handler
  icon?: string              // Icon to display (default: "🔒")
}
```

**Description**: Reusable component for displaying access denied messages with consistent styling and dark mode support using design system tokens.

**Dependencies**:
- `Button` component

**Features**:
- Customizable title, message, and button text
- Dark mode support with design system tokens
- Responsive design with proper spacing
- Accessibility features (ARIA labels)

#### Button
**File Path**: `client/src/components/ui/Button/Button.jsx`

**Props Interface**:
```javascript
{
  variant?: 'primary' | 'secondary' | 'outline', // Button style variant
  children: ReactNode,                           // Button content
  onClick?: (e) => void,                        // Click handler
  type?: 'button' | 'submit' | 'reset',        // Button type
  className?: string                            // Additional CSS classes
}
```

**Description**: Themeable button component with multiple variants and design system integration.

**Variants**:
- `primary`: Primary action button with blue background
- `secondary`: Secondary action button with gray background
- `outline`: Outlined button with transparent background

**Theme Integration**: Uses CSS custom properties for colors and states.

#### Input
**File Path**: `client/src/components/ui/Input.jsx`

**Props Interface**:
```javascript
{
  name: string,              // Input name attribute
  type?: string,             // Input type (default: 'text')
  placeholder?: string,      // Placeholder text
  value: string,             // Input value
  label?: string,            // Optional label text
  onChange: (e) => void,     // Change handler
  className?: string         // Additional CSS classes
}
```

**Description**: Styled input component with optional label and theme integration.

**Features**:
- Automatic label association
- Theme-aware styling
- Focus states with design system colors

#### Select
**File Path**: `client/src/components/ui/Select.jsx`

**Props Interface**:
```javascript
{
  name: string,              // Select name attribute
  value: string,             // Selected value
  onChange: (e) => void,     // Change handler
  options?: string[],        // Array of option values
  className?: string         // Additional CSS classes
}
```

**Description**: Styled select dropdown with theme integration.

**Features**:
- Dynamic option rendering
- Theme-aware styling
- Consistent with Input component design

#### Textarea
**File Path**: `client/src/components/ui/Textarea.jsx`

**Props Interface**:
```javascript
{
  className?: string,        // Additional CSS classes
  ...props                   // All standard textarea props
}
```

**Description**: Styled textarea component for multi-line text input.

**Note**: Currently uses hardcoded colors instead of design system tokens.

#### Filter
**File Path**: `client/src/components/ui/Filter.jsx`

**Props Interface**:
```javascript
{
  value: string,                    // Filter input value
  onChange: (e) => void,           // Change handler
  placeholder?: string             // Placeholder text (default: 'Search cars...')
}
```

**Description**: Search/filter input component that wraps the Input component.

**Dependencies**:
- `Input` component

#### Pagination
**File Path**: `client/src/components/ui/Pagination.jsx`

**Props Interface**:
```javascript
{
  current: number,           // Current page number
  total: number,             // Total number of pages
  onPageChange: (page) => void // Page change handler
}
```

**Description**: Pagination component with smart page number display and ellipsis.

**Features**:
- Smart page number truncation
- Ellipsis for large page ranges
- Responsive design
- Theme-aware styling

**Dependencies**:
- `Button` component

### Table Components
Comprehensive table system with responsive design.

#### ResponsiveTable
**File Path**: `client/src/components/ui/table/ResponsiveTable.jsx`

**Props Interface**:
```javascript
{
  data?: Array,              // Table data array
  columns?: Array,           // Column configuration
  actions?: Array,           // Action buttons configuration
  emptyState?: ReactNode,    // Custom empty state component
  className?: string,        // Additional CSS classes
  onRowClick?: (item) => void, // Row click handler
  loading?: boolean          // Loading state
}
```

**Column Configuration**:
```javascript
{
  key: string,               // Data property key
  header: string,            // Column header text
  width?: string,            // Column width
  className?: string,        // Column CSS classes
  primary?: boolean,         // Primary column for mobile view
  render?: (value, item) => ReactNode // Custom render function
}
```

**Action Configuration**:
```javascript
{
  type: 'button' | 'link',   // Action type
  label: string,             // Action label
  variant?: string,          // Button variant
  onClick?: (item) => void,  // Click handler (for buttons)
  to?: string | (item) => string // Link destination (for links)
}
```

**Description**: Responsive table that switches between desktop table view and mobile card view.

**Features**:
- Automatic responsive behavior
- Loading states with skeleton
- Empty state handling
- Action buttons with variants
- Custom column rendering

**Dependencies**:
- `MobileCard`, `ActionButton`, `MobileActionButton`, `TableSkeleton`, `DefaultEmptyState`

#### StatusBadge
**File Path**: `client/src/components/ui/table/StatusBadge.jsx`

**Props Interface**:
```javascript
{
  status: string,            // Status text
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'default' // Badge variant
}
```

**Description**: Status indicator badge with color-coded variants.

#### MobileCard
**File Path**: `client/src/components/ui/table/MobileCard.jsx`

**Props Interface**:
```javascript
{
  item: Object,              // Data item
  columns: Array,            // Column configuration
  actions: Array             // Action configuration
}
```

**Description**: Mobile-optimized card view for table data.

**Features**:
- Primary column highlighting
- Secondary information display
- Action buttons at bottom

#### ActionButton & MobileActionButton
**File Path**: `client/src/components/ui/table/ActionButtons.jsx`

**Props Interface**:
```javascript
{
  action: Object,            // Action configuration
  item: Object               // Data item
}
```

**Description**: Action buttons for table rows with support for both links and buttons.

**Features**:
- Link and button variants
- Color variants (primary, danger, etc.)
- Mobile-optimized styling

#### TableSkeleton
**File Path**: `client/src/components/ui/table/TableSkeleton.jsx`

**Description**: Loading skeleton for table components with animated placeholders.

#### DefaultEmptyState
**File Path**: `client/src/components/ui/table/EmptyState.jsx`

**Description**: Default empty state component for tables with no data.

### Feature Components
Business logic components for specific application features.

#### CarForm
**File Path**: `client/src/components/CarForm.jsx`

**Props Interface**:
```javascript
{
  editCarId?: string,        // ID of car to edit (optional)
  onDone?: () => void        // Callback when form is completed
}
```

**Description**: Form component for creating and editing car records.

**Features**:
- Create and edit modes
- Redux integration for state management
- Form validation
- Auto-population for edit mode

**Dependencies**:
- Redux store (`carSlice`)
- `Input` component

**Form Fields**:
- Make (text)
- Model (text)
- Year (number)
- Plate (text)
- Status (select: Active/Inactive)

#### CarList
**File Path**: `client/src/components/CarList.jsx`

**Props Interface**: No props (uses Redux state)

**Description**: Complete car management interface with listing, filtering, and pagination.

**Features**:
- Car listing with responsive table
- Search/filter functionality
- Pagination
- CRUD operations (Create, Read, Update, Delete)
- Status badges
- Action buttons (Edit, Delete)

**Dependencies**:
- Redux store (`carSlice`)
- `Filter`, `Pagination`, `Button`, `ResponsiveTable`, `StatusBadge` components
- React Router (`Link`)

#### UserForm
**File Path**: `client/src/components/UserForm.jsx`

**Props Interface**:
```javascript
{
  editUserId?: string,       // ID of user to edit (optional)
  onDone?: () => void        // Callback when form is completed
}
```

**Description**: Form component for creating and editing user records.

**Features**:
- Create and edit modes
- Redux integration
- Password confirmation validation
- Role assignment

**Dependencies**:
- Redux store (`userSlice`)
- `FormLayout`, `Input`, `Textarea` components

**Form Fields**:
- Name (text)
- Username (text)
- Email (email)
- Phone (tel)
- Password (password)
- Confirm Password (password)
- Gender (select)
- Date of Birth (date)
- Address (textarea)
- Role (text)

#### DriverProfileCard
**File Path**: `client/src/components/DriverProfileCard.jsx`

**Props Interface**: No props (uses Redux state)

**Description**: Dashboard component displaying driver profile information and statistics.

**Features**:
- Driver avatar and basic info
- Car information with rating
- Statistics grid
- Responsive layout

**Dependencies**:
- Redux store (`dashboardSlice`)
- `lucide-react` icons (User, Star)

**Data Structure**:
- Driver: name, email, avatarUrl
- Car: model, rating
- Stats: array of label/value pairs

#### StatsCard
**File Path**: `client/src/components/StatsCard.jsx`

**Props Interface**:
```javascript
{
  title: string,             // Card title
  value: number,             // Main statistic value
  change: number,            // Percentage change
  data: number[],            // Chart data array
  color: string              // Color theme ('green', 'red', etc.)
}
```

**Description**: Dashboard statistics card with embedded chart visualization.

**Features**:
- Large value display with formatting
- Percentage change indicator
- Embedded area chart
- Color-coded themes

**Dependencies**:
- `highcharts` and `highcharts-react-official`
- `lucide-react` icons (TrendingUp)

#### IncomeTracker
**File Path**: `client/src/components/IncomeTracker.jsx`

**Props Interface**: No props (uses Redux state)

**Description**: Dashboard component for tracking income with period selection.

**Features**:
- Period selector (Week/Month/Year)
- Column chart visualization
- Redux state management

**Dependencies**:
- Redux store (`dashboardSlice`)
- `highcharts` and `highcharts-react-official`

#### TripsList
**File Path**: `client/src/components/TripsList.jsx`

**Props Interface**: No props (uses Redux state)

**Description**: Dashboard component displaying recent trips list.

**Features**:
- Trip listing with passenger info
- Status indicators
- Amount display
- Avatar images

**Dependencies**:
- Redux store (`dashboardSlice`)

#### MapComponent
**File Path**: `client/src/components/MapComponent.jsx`

**Props Interface**:
```javascript
{
  vehicles: Array            // Array of vehicle position data
}
```

**Description**: Interactive map component for real-time vehicle tracking.

**Features**:
- Real-time vehicle position display
- Interactive map controls
- Responsive design

**Dependencies**:
- `leaflet` and `react-leaflet`

#### HighchartsChart
**File Path**: `client/src/components/HighchartsChart.jsx`

**Props Interface**:
```javascript
{
  options: Object            // Highcharts configuration object
}
```

**Description**: Wrapper component for Highcharts with fallback rendering.

**Features**:
- Line and column chart support
- Fallback SVG rendering
- Custom styling

#### RatingModal
**File Path**: `client/src/components/RatingModal.jsx`

**Description**: Modal component for rating functionality (implementation details not fully analyzed).

## Component Dependencies Graph

### Layout Hierarchy
```
Layout
├── Sidebar
│   └── NavLink (react-router-dom)
│   └── Lucide Icons
└── Header
    └── Lucide Icons
```

### Form Hierarchy
```
FormLayout
├── Layout
└── Form Components
    ├── Input
    ├── Select
    ├── Textarea
    └── Button
```

### Table Hierarchy
```
ResponsiveTable
├── MobileCard
│   └── MobileActionButton
├── ActionButton
├── TableSkeleton
└── DefaultEmptyState
```

### Feature Component Dependencies
```
CarList
├── Filter
│   └── Input
├── Pagination
│   └── Button
├── ResponsiveTable
│   └── [Table Components]
└── StatusBadge

Dashboard Components
├── DriverProfileCard
├── StatsCard
│   └── Highcharts
├── IncomeTracker
│   └── Highcharts
├── TripsList
└── MapComponent
    └── Leaflet
```

## Usage Patterns

### Standard Form Pattern
```javascript
<FormLayout
  title="Form Title"
  description="Form description"
  onSubmit={handleSubmit}
  footer={<Button type="submit">Save</Button>}
>
  <Input name="field1" label="Field 1" value={value1} onChange={handleChange} />
  <Select name="field2" value={value2} onChange={handleChange} options={options} />
</FormLayout>
```

### Table with Actions Pattern
```javascript
<ResponsiveTable
  data={items}
  columns={[
    { key: 'name', header: 'Name', primary: true },
    { key: 'status', header: 'Status', render: (value) => <StatusBadge status={value} /> }
  ]}
  actions={[
    { type: 'link', to: (item) => `/edit/${item.id}`, label: 'Edit' },
    { type: 'button', onClick: handleDelete, label: 'Delete', variant: 'danger' }
  ]}
/>
```

### Dashboard Widget Pattern
```javascript
<StatsCard
  title="Total Users"
  value={1234}
  change={12.5}
  data={[10, 20, 15, 25, 30]}
  color="green"
/>
```

## Theme Integration

All components use CSS custom properties from the design system:

- **Colors**: `var(--text-primary)`, `var(--bg-card)`, etc.
- **Spacing**: `var(--space-4)`, `var(--space-6)`, etc.
- **Borders**: `var(--border-primary)`, `var(--radius-lg)`, etc.
- **Transitions**: `var(--duration-200)`, `var(--ease-out)`, etc.

## Accessibility Features

- **Focus Management**: All interactive components have proper focus states
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Proper ARIA attributes and semantic HTML
- **Color Contrast**: WCAG 2.1 AA compliant color combinations
- **Responsive Design**: Mobile-first approach with touch-friendly targets

## Driver Management Components

### DriverRegistrationForm
**File Path**: `client/src/components/DriverRegistrationForm.jsx`

**Description**: Multi-step form for driver registration with validation and state management.

**Features**:
- **Responsive Design**: Fully responsive across all screen sizes (mobile, tablet, desktop)
- **Multi-step Wizard**: 4-step registration process with progress indicators
- **Mobile-First**: Optimized mobile experience with touch-friendly controls
- **Adaptive Layouts**: Grid layouts that adjust based on screen size (1-col mobile, 2-col tablet, 3-col desktop)
- **Form Validation**: Real-time validation with error handling
- **Progress Tracking**: Visual step indicators (mobile progress bar, desktop step circles)
- **Accessibility**: Proper labels, focus management, and keyboard navigation

**Responsive Breakpoints**:
- **Mobile (< 640px)**: Single column layout, progress bar, stacked buttons
- **Tablet (640px - 1024px)**: Two-column grids, horizontal step indicator
- **Desktop (> 1024px)**: Three-column grids where appropriate, full feature set

**Dependencies**:
- Redux `driverSlice` for state management
- Form validation utilities
- `Input`, `Select`, `Textarea`, `FileUpload` components
- `FormLayout` for consistent form structure







## Performance Considerations

- **Code Splitting**: Components can be lazy-loaded
- **Memoization**: Complex components use React.memo where appropriate
- **Bundle Size**: Tree-shakable exports and minimal dependencies
- **Rendering**: Optimized re-rendering patterns with proper key usage

## New Reusable Layout Components

### OverviewPageLayout
**File Path**: `client/src/components/ui/OverviewPage.jsx`

**Props Interface**:
```javascript
{
  title: string,                    // Main page title
  subtitle: string,                 // Page description/subtitle
  kpiCards?: array,                // Array of KPI card configurations
  quickActions?: array,            // Array of quick action card configurations
  summarySection?: ReactNode,      // Optional summary content
  children?: ReactNode             // Additional page content
}
```

**Description**: Comprehensive layout component for overview/dashboard pages that provides a consistent structure with KPI cards, quick actions, and summary sections.

**Features**:
- Responsive grid layouts for KPI cards and quick actions
- Consistent spacing and typography
- Optional summary section with custom content
- Extensible with additional children content

**Usage Pattern**:
```javascript
<OverviewPageLayout
  title="Driver Management"
  subtitle="Comprehensive driver onboarding and management dashboard"
  kpiCards={kpiCards}
  quickActions={quickActions}
  summarySection={summarySection}
>
  <AdditionalContent />
</OverviewPageLayout>
```

### KPICard
**File Path**: `client/src/components/ui/OverviewPage.jsx`

**Props Interface**:
```javascript
{
  title: string,                   // KPI title/label
  value: number,                   // The main KPI value
  change?: number,                 // Percentage change from previous period
  icon: LucideIcon,               // Icon component to display
  color: string,                  // Background color classes
  iconColor: string,              // Icon color classes
  isCount?: boolean,              // Whether to format as count instead of currency
  formatValue?: (value) => string // Custom value formatting function
}
```

**Description**: Reusable card component for displaying key performance indicators with optional change indicators and custom formatting.

**Features**:
- Automatic currency formatting with Intl.NumberFormat
- Percentage change indicators with color coding (green/red/gray)
- Custom value formatting support
- Hover effects and smooth transitions
- Responsive design with proper spacing

**Color Schemes**:
- Blue: `bg-blue-50 border-blue-200` / `text-blue-600`
- Green: `bg-green-50 border-green-200` / `text-green-600`
- Orange: `bg-orange-50 border-orange-200` / `text-orange-600`
- Purple: `bg-purple-50 border-purple-200` / `text-purple-600`

### QuickActionCard
**File Path**: `client/src/components/ui/OverviewPage.jsx`

**Props Interface**:
```javascript
{
  title: string,                  // Action title
  description: string,            // Action description
  icon: LucideIcon,              // Icon component to display
  link: string,                  // Navigation link (React Router path)
  color: string,                 // Background color classes
  iconColor: string              // Icon color classes
}
```

**Description**: Clickable card component for navigation and quick actions with hover effects and smooth transitions.

**Features**:
- React Router Link integration for navigation
- Hover scale effect (105% scale on hover)
- Icon animation on hover (110% scale)
- Consistent spacing and typography
- Accessible focus states

**Dependencies**:
- `react-router-dom` (Link)

### TabLayout
**File Path**: `client/src/components/ui/TabLayout.jsx`

**Props Interface**:
```javascript
{
  title: string,                  // Page title
  subtitle: string,               // Page description
  tabs: array,                   // Array of tab configurations
  activeTab: string,             // Currently active tab ID
  onTabChange: (tabId) => void,  // Tab change handler
  actionButton?: ReactNode,      // Action button in header
  children: ReactNode            // Tab content
}
```

**Tab Configuration**:
```javascript
{
  id: string,                    // Unique tab identifier
  label: string,                 // Tab display label
  icon: LucideIcon              // Tab icon component
}
```

**Description**: Comprehensive layout component for tabbed interfaces that includes header, navigation tabs, and content area.

**Features**:
- Responsive tab navigation with icons
- Active tab highlighting with blue accent
- Optional action button in header
- Consistent spacing and layout
- Hover states for inactive tabs

**Dependencies**:
- `PageHeader` component
- `TabNavigation` component

### TabNavigation
**File Path**: `client/src/components/ui/TabLayout.jsx`

**Props Interface**:
```javascript
{
  tabs: array,                   // Array of tab configurations
  activeTab: string,             // Currently active tab ID
  onTabChange: (tabId) => void   // Tab change handler
}
```

**Description**: Reusable tab navigation component with icon support and active state styling.

**Features**:
- Icon and text labels
- Active state with blue border and text
- Hover states for better UX
- Accessible button elements

### PageHeader
**File Path**: `client/src/components/ui/TabLayout.jsx`

**Props Interface**:
```javascript
{
  title: string,                 // Page title
  subtitle: string,              // Page subtitle/description
  actionButton?: ReactNode       // Optional action button element
}
```

**Description**: Reusable page header component with title, subtitle, and optional action button.

**Features**:
- Responsive layout (stacked on mobile, side-by-side on desktop)
- Consistent typography hierarchy
- Optional action button positioning

### ContentCard
**File Path**: `client/src/components/ui/TabLayout.jsx`

**Props Interface**:
```javascript
{
  title?: string,                // Optional card title
  children: ReactNode,           // Card content
  className?: string             // Additional CSS classes
}
```

**Description**: Simple card wrapper for content sections with optional title and consistent styling.

**Features**:
- White background with border and shadow
- Rounded corners and padding
- Optional title with consistent typography
- Extensible with custom classes

### SummaryGrid
**File Path**: `client/src/components/ui/TabLayout.jsx`

**Props Interface**:
```javascript
{
  items: array,                  // Array of summary item objects
  title?: string                 // Grid title (default: "Summary")
}
```

**Summary Item Object**:
```javascript
{
  value: string,                 // Display value
  label: string,                 // Item label
  color?: string                 // Optional text color class
}
```

**Description**: Grid component for displaying summary statistics in a consistent layout.

**Features**:
- Responsive grid (1 column on mobile, 3 columns on desktop)
- Center-aligned content
- Optional color coding for values
- Consistent spacing and typography

## Component Usage Examples

### Creating an Overview Page
```javascript
import { OverviewPageLayout } from '../components/ui/OverviewPage';
import { Users, Activity, Clock, Star } from 'lucide-react';

const kpiCards = [
  {
    title: 'Total Drivers',
    value: 150,
    change: 12.5,
    icon: Users,
    color: 'bg-blue-50 border-blue-200',
    iconColor: 'text-blue-600',
    isCount: true
  },
  {
    title: 'Active Drivers',
    value: 125,
    change: 8.3,
    icon: Activity,
    color: 'bg-green-50 border-green-200',
    iconColor: 'text-green-600',
    isCount: true
  }
];

const quickActions = [
  {
    title: 'Driver Applications',
    description: 'Review and process new driver applications',
    icon: Users,
    link: '/drivers/applications',
    color: 'bg-blue-50 border-blue-200',
    iconColor: 'text-blue-600'
  }
];

function DriverOverviewPage() {
  return (
    <OverviewPageLayout
      title="Driver Management"
      subtitle="Comprehensive driver onboarding and management dashboard"
      kpiCards={kpiCards}
      quickActions={quickActions}
    />
  );
}
```

### Creating a Tabbed Page
```javascript
import { TabLayout } from '../components/ui/TabLayout';
import { Clock, CheckCircle, XCircle } from 'lucide-react';

const tabs = [
  { id: 'pending', label: 'Pending Applications', icon: Clock },
  { id: 'approved', label: 'Approved Drivers', icon: CheckCircle },
  { id: 'rejected', label: 'Rejected Applications', icon: XCircle }
];

function DriverApplicationsPage() {
  const [activeTab, setActiveTab] = useState('pending');

  return (
    <TabLayout
      title="Driver Applications"
      subtitle="Review and manage driver applications and approvals"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      actionButton={<Button variant="primary">Add Driver</Button>}
    >
      <TabContent activeTab={activeTab} />
    </TabLayout>
  );
}
```

## Best Practices for New Components

1. **Consistent Color Schemes**: Use the established color patterns for KPI cards and quick actions
2. **Responsive Design**: All components are mobile-first and responsive by default
3. **Icon Integration**: Use Lucide React icons consistently across components
4. **Hover Effects**: Implement subtle hover effects for better user experience
5. **Accessibility**: Ensure proper focus states and keyboard navigation
6. **Reusability**: Design components to be flexible and reusable across different contexts
7. **Performance**: Use React.memo for components that don't need frequent re-renders

## Component Standardization

All overview pages (/finance, /drivers, /trips) have been standardized to use the same reusable components:

### Unified Overview Page Structure
- **Finance Overview**: Now uses `OverviewPageLayout` with consistent KPI cards and quick actions
- **Drivers Overview**: Already using standardized components with proper color schemes
- **Trips Overview**: Updated with consistent border classes and color schemes

### Consistent Color Schemes
All KPI and Quick Action cards use standardized color schemes with both background and border classes:
- **Blue**: `bg-blue-50 border-blue-200` / `text-blue-600`
- **Green**: `bg-green-50 border-green-200` / `text-green-600`
- **Purple**: `bg-purple-50 border-purple-200` / `text-purple-600`
- **Orange**: `bg-orange-50 border-orange-200` / `text-orange-600`
- **Amber**: `bg-amber-50 border-amber-200` / `text-amber-600`

## Migration Guide

When migrating existing pages to use the new layout components:

1. **Replace custom layouts** with `OverviewPageLayout` for dashboard-style pages
2. **Use TabLayout** for pages with multiple views or categories
3. **Extract KPI displays** into `KPICard` components for consistency
4. **Convert navigation cards** to `QuickActionCard` components
5. **Wrap content sections** in `ContentCard` for consistent styling
6. **Use SummaryGrid** for statistical displays
7. **Always include border classes** with background colors for visual consistency

## Trip Components

### TripCard
**File Path**: `client/src/components/trips/TripCard.jsx`

**Description**: Reusable card component for displaying trip information with consistent styling and responsive design.

**Key Features**:
- Status badges with color coding
- Route visualization with pickup/dropoff
- Trip metrics (distance, fare, duration)
- Context-aware action buttons
- Rating display for completed trips
- Responsive design for mobile/desktop

### TripDetailsModal
**File Path**: `client/src/components/trips/TripDetailsModal.jsx`

**Description**: Comprehensive modal for displaying detailed trip information including route, participants, timeline, and payment details.

### TripFilters
**File Path**: `client/src/components/trips/TripFilters.jsx`

**Description**: Comprehensive filtering component for trip data with search, status, type, and date range filters.

### ActiveTripMonitor
**File Path**: `client/src/components/trips/ActiveTripMonitor.jsx`

**Description**: Specialized component for monitoring active trips with real-time updates, progress tracking, and status indicators.

### FareCalculator
**File Path**: `client/src/components/trips/FareCalculator.jsx`

**Description**: Dynamic fare calculation component that estimates trip costs based on distance, duration, trip type, and surge pricing.

### PaymentStatus
**File Path**: `client/src/components/trips/PaymentStatus.jsx`

**Description**: Payment tracking and status indicator components for displaying payment information with appropriate styling and icons.

### TripAnalytics
**File Path**: `client/src/components/trips/TripAnalytics.jsx`

**Description**: Performance metrics and analytics components including charts, KPI cards, and insights for trip data analysis.

### TripErrorHandling
**File Path**: `client/src/components/trips/TripErrorHandling.jsx`

**Description**: Error boundaries and fallback components for graceful error handling in trip-related functionality.