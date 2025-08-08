# Project Architecture Documentation

## Overview

The Cabs Admin Management System is a comprehensive MERN stack ride-sharing application with real-time monitoring capabilities and advanced administrative features. This document provides a detailed analysis of the project architecture, structure, and technology stack.

## Technology Stack

### Frontend Core
- **Framework**: Vite + React.js 18.2.0 with JavaScript
- **Build Tool**: Vite 7.0.4 with Hot Module Replacement (HMR)
- **State Management**: Redux Toolkit 2.0.0 with feature-based slice organization
- **Styling**: Tailwind CSS v4.1.11 with Vite Plugin integration
- **Routing**: React Router v6.20.0 with declarative routing

### UI & Visualization
- **Charts**: Highcharts v11.4.8 with React integration (highcharts-react-official v3.2.2)
- **Icons**: Lucide React v0.294.0 for consistent iconography
- **Maps**: Leaflet v1.9.0 with React Leaflet v4.2.0 for real-time tracking
- **Forms**: React Select v5.8.0, React DatePicker v4.24.0, React Dropzone v14.2.0

### Real-time & Communication
- **WebSocket**: Socket.io-client v4.7.0 for real-time updates
- **HTTP Client**: Axios v1.6.0 for API communication
- **Notifications**: React Hot Toast v2.5.2 for user feedback

### Development & Quality
- **Linting**: ESLint v9.30.1 with React-specific rules
- **Code Formatting**: Prettier with Tailwind CSS plugin
- **Testing**: Vitest with jsdom environment and coverage reporting
- **Type Safety**: TypeScript definitions for React components

## Project Structure

```
cabs-admin-management/
├── client/                          # Frontend application
│   ├── docs/                        # Project documentation
│   │   ├── project-architecture.md  # This document
│   │   ├── component-library.md     # Component documentation
│   │   ├── design-system.md         # Design system guidelines
│   │   ├── user-roles.md           # User roles and permissions
│   │   └── development-roadmap.md   # Implementation timeline
│   ├── src/                         # Source code
│   │   ├── components/              # Reusable UI components
│   │   │   ├── Layout/              # Layout components
│   │   │   ├── ui/                  # Base UI components
│   │   │   └── [feature-components] # Feature-specific components
│   │   ├── pages/                   # Page components
│   │   ├── store/                   # Redux store and slices
│   │   ├── styles/                  # Global styles and themes
│   │   ├── utils/                   # Utility functions
│   │   ├── hooks/                   # Custom React hooks
│   │   └── assets/                  # Static assets
│   ├── public/                      # Public assets
│   ├── package.json                 # Dependencies and scripts
│   ├── vite.config.js              # Vite configuration
│   ├── vitest.config.js            # Testing configuration
│   ├── .eslintrc.json              # ESLint configuration
│   └── .prettierrc.json            # Prettier configuration
└── README.md                        # Project overview
```

## Application Architecture

### Component Architecture
The application follows a modular component architecture with clear separation of concerns:

- **Layout Components**: Provide consistent page structure and navigation
- **UI Components**: Reusable, theme-aware components with design system integration
- **Page Components**: Feature-specific pages that compose UI components
- **Feature Components**: Business logic components for specific functionality

### State Management Architecture
Redux Toolkit is used for global state management with:

- **Feature-based Slices**: Organized by domain (dashboard, cars, users)
- **Centralized Store**: Single source of truth for application state
- **Optimistic Updates**: Enhanced UX with immediate UI feedback
- **Real-time Integration**: WebSocket updates synchronized with Redux state

### Routing Architecture
React Router v6 provides declarative routing with:

- **Nested Routes**: Hierarchical route structure
- **Protected Routes**: Role-based access control (planned)
- **Dynamic Routes**: Parameter-based routing for CRUD operations
- **Fallback Routing**: Default redirects and error handling

## Core Features

### Dashboard Modules
- **Trip Management**: Real-time trip tracking and history
- **Driver Management**: Complete CRUD operations and performance metrics
- **Passenger Management**: User profiles and trip analytics
- **Vehicle Management**: Fleet tracking and maintenance scheduling
- **Coupon Management**: Discount system with analytics
- **Fare Management**: Dynamic pricing and rate configuration

### Technical Features
- **Real-time Tracking**: WebSocket-based live vehicle monitoring
- **Interactive Maps**: Leaflet integration for geographical visualization
- **Data Visualization**: Highcharts for analytics and reporting
- **Role-based Access**: Multi-level user permissions (planned)
- **Responsive Design**: Mobile-first approach (320px to 1920px+ viewports)
- **Accessibility**: WCAG 2.1 AA compliance
- **Theme Support**: Light/Dark mode with system preference detection

## Design System Integration

### Theme Management
- **CSS Custom Properties**: 700+ design tokens for consistent theming
- **Automatic Theme Switching**: System preference detection with manual override
- **Component Theme Awareness**: All components support light/dark modes

### Responsive Design Breakpoints
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1439px
- **Large Desktop**: 1440px+

## Development Workflow

### Build Process
- **Development**: Vite dev server with HMR on port 3000
- **Production**: Optimized build with code splitting and sourcemaps
- **Linting**: Automated code quality checks with ESLint
- **Testing**: Vitest with coverage reporting and jsdom environment

### Code Quality
- **Consistent Formatting**: Prettier with Tailwind CSS plugin
- **Type Safety**: PropTypes validation for component interfaces
- **Performance**: Optimized rendering and bundle size management
- **Accessibility**: Built-in WCAG compliance patterns

## Deployment Considerations

### Production Optimization
- **Static Asset Optimization**: Vite's built-in optimization
- **Code Splitting**: Automatic route-based code splitting
- **Progressive Web App**: PWA capabilities for enhanced mobile experience
- **Environment Configuration**: Environment-based feature flags

### Scalability Features
- **Modular Architecture**: Easy feature addition and maintenance
- **Component Reusability**: Consistent UI patterns across the application
- **State Management**: Scalable Redux patterns for complex state
- **Real-time Capabilities**: WebSocket infrastructure for live updates

## Security Considerations

### Frontend Security
- **Input Validation**: Client-side validation with server-side verification
- **XSS Prevention**: React's built-in XSS protection
- **CSRF Protection**: Token-based authentication (planned)
- **Secure Communication**: HTTPS enforcement for production

### Access Control
- **Role-based Permissions**: Multi-level user access control
- **Route Protection**: Authentication-based route access
- **API Security**: Secure API communication patterns
- **Session Management**: Secure user session handling

## Performance Optimization

### Runtime Performance
- **Component Optimization**: Efficient re-rendering patterns
- **State Management**: Optimized Redux selectors and updates
- **Bundle Optimization**: Tree-shaking and code splitting
- **Asset Loading**: Lazy loading and progressive enhancement

### User Experience
- **Loading States**: Comprehensive loading and skeleton patterns
- **Error Handling**: Graceful error recovery and user feedback
- **Offline Support**: Progressive Web App capabilities
- **Accessibility**: Screen reader support and keyboard navigation

## Future Extensibility

### Planned Enhancements
- **Advanced Analytics**: Enhanced reporting and data visualization
- **Mobile Application**: React Native companion app
- **API Integration**: RESTful API with real-time capabilities
- **Advanced Permissions**: Granular role-based access control

### Architecture Flexibility
- **Microservices Ready**: Modular architecture supports service separation
- **Database Agnostic**: Flexible data layer integration
- **Third-party Integration**: Extensible plugin architecture
- **Internationalization**: Multi-language support framework