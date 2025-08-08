# Cabs Admin Management System

A comprehensive MERN stack cab tracking and management application with real-time monitoring capabilities and advanced administrative features.

## 🚀 Project Overview

This project provides a modern, responsive admin dashboard for managing cab operations including real-time tracking, driver management, passenger management, vehicle management, coupon systems, and fare management.

## 🏗️ Architecture

- **Frontend**: Vite + React.js with JavaScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS v4.1 with Vite Plugin
- **Charts**: Highcharts v11.x
- **Real-time**: Socket.io-client
- **Routing**: React Router v6.x

## 📁 Project Structure

```
cabs-admin-management/
├── client/
│   ├── docs/                          # Comprehensive project documentation
│   │   ├── task-management-plan.md
│   │   ├── ui-design-specifications.md
│   │   ├── reusable-components-library.md
│   │   ├── color-theme-documentation.md
│   │   ├── api-integration-plan.md
│   │   └── development-roadmap.md
│   ├── src/
│   │   ├── components/                 # Reusable UI components
│   │   ├── pages/                      # Page components
│   │   ├── hooks/                      # Custom React hooks
│   │   ├── utils/                      # Utility functions
│   │   ├── styles/                     # Global styles and themes
│   │   └── assets/                     # Static assets
│   └── public/                         # Public assets
└── README.md
```

## 🎯 Core Features

### Dashboard Modules
- **Trip Management**: Real-time trip tracking and history
- **Driver Management**: Complete CRUD operations and performance metrics
- **Passenger Management**: User profiles and trip analytics
- **Vehicle Management**: Fleet tracking and maintenance scheduling
- **Coupon Management**: Discount system with analytics
- **Fare Management**: Dynamic pricing and rate configuration

### Technical Features
- Real-time cab movement tracking with WebSocket connections
- Interactive maps integration (Leaflet/Google Maps)
- Advanced data visualization with Highcharts
- Role-based access control
- Responsive design (320px to 1920px+ viewports)
- WCAG 2.1 AA accessibility compliance
- Light/Dark theme support

## 📚 Documentation

Comprehensive documentation is available in the `client/docs/` directory:

- **[Task Management Plan](client/docs/task-management-plan.md)**: Development phases and progress tracking
- **[UI Design Specifications](client/docs/ui-design-specifications.md)**: Component patterns and responsive guidelines
- **[Reusable Components Library](client/docs/reusable-components-library.md)**: Component catalog and usage examples
- **[Color Theme Documentation](client/docs/color-theme-documentation.md)**: Theme system and color palette
- **[API Integration Plan](client/docs/api-integration-plan.md)**: Backend communication strategy
- **[Development Roadmap](client/docs/development-roadmap.md)**: Implementation timeline and milestones

## 🛠️ Development Setup

```bash
# Clone the repository
git clone <repository-url>
cd cabs-admin-management

# Navigate to client directory
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

### Tailwind CSS v4.1 Configuration

This project uses the latest Tailwind CSS v4.1 with Vite plugin integration:

- **Configuration**: No `tailwind.config.js` file needed - configuration is done directly in CSS
- **Import**: Uses `@import "tailwindcss"` in the main CSS file
- **Plugin**: Configured via `@tailwindcss/vite` plugin in `vite.config.js`
- **Hot Reload**: Full HMR support with instant style updates

## 🎨 Design System - ✅ COMPLETE FOUNDATION

**✅ IMPLEMENTED**: Comprehensive design system foundation with 700+ design tokens

- **Color System**: Complete palette with semantic tokens for theme-aware components
  - Primary: Blue (#3B82F6) with 10 shades
  - Secondary: Green (#10B981) with 10 shades
  - Tertiary: Amber (#F59E0B) with 10 shades
  - Status: Success, Warning, Error, Info colors
  - Neutral: Gray scale with 10 shades
- **Theme Management**: Light/Dark mode with React Context provider
- **Typography**: Inter font with 10 sizes, 9 weights, 6 line heights
- **Spacing**: 8px grid system with 60+ spacing tokens
- **Components**: Theme-aware components with design token integration
- **Accessibility**: WCAG 2.1 AA compliance with proper contrast ratios

**🚨 DEVELOPMENT REQUIREMENT**: All components MUST use the design system foundation. See `client/doc/design-system-implementation-guide.md` for implementation guidelines.

## 🧩 Component Architecture

The application follows a modular component architecture with:
- **Data Display Components**: DataTable, ChartContainer, StatCard
- **Form Components**: FormInput, FormSelect, DatePicker
- **Navigation Components**: Sidebar, TopNavbar, Breadcrumb
- **UI Components**: Modal, Tooltip, Dropdown, LoadingSpinner

## 🔧 State Management

Redux Toolkit is used for global state management with:
- Feature-based slice organization
- RTK Query for API data fetching
- Real-time updates via WebSocket integration
- Optimistic updates for better UX

## 📱 Responsive Design

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1439px
- **Large Desktop**: 1440px+

## 🚀 Deployment

The application is designed for deployment on modern hosting platforms with:
- Static asset optimization
- Code splitting and lazy loading
- Progressive Web App (PWA) capabilities
- Environment-based configuration

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📚 Documentation

### Core System Documentation
- [Component Library](./client/docs/component-library.md) - Complete UI component documentation
- [Authentication System](./client/docs/authentication.md) - Auth system documentation
- [State Management](./client/docs/state-management.md) - Redux store structure and patterns

### Driver Management System
- [Driver Flow Documentation](./client/docs/driver-flow-documentation.md) - Complete driver workflow and system architecture
- [Driver Credentials Guide](./client/docs/driver-credentials-guide.md) - Authentication, credentials, and security protocols
- [Driver Quick Reference](./client/docs/driver-quick-reference.md) - Developer quick start guide and test credentials
- [Driver Workflow Diagrams](./client/docs/driver-workflow-diagram.md) - Visual flow diagrams and system architecture

## 🤝 Contributing

Please read the documentation in `client/docs/` before contributing to understand the project architecture and development guidelines.

---

**Status**: Driver Management System Complete ✅
**Next Phase**: API Integration & Real-time Features
