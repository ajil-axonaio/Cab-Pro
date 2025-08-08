# API Integration Plan

## Overview

This document outlines the comprehensive API integration strategy for transitioning the Cabs Admin Management System from dummy data to live backend integration. It includes endpoint specifications, data migration strategies, and implementation patterns for all ride-sharing features.

**Current State**: Frontend-only with Redux dummy data
**Target State**: Full-stack application with RESTful API integration
**Migration Strategy**: Phased approach with backward compatibility

## API Architecture

### Base Configuration
```javascript
// API Configuration
const API_CONFIG = {
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};

// API Versioning
const API_VERSION = 'v1';
const API_BASE = `${API_CONFIG.baseURL}/${API_VERSION}`;
```

### Authentication Headers
```javascript
// JWT Token Management
const getAuthHeaders = () => ({
  'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
  'X-User-ID': localStorage.getItem('userId'),
  'X-User-Role': localStorage.getItem('userRole')
});
```

## Endpoint Specifications

### 1. Authentication Endpoints

#### POST /auth/login
**Purpose**: User authentication
**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "hashedPassword"
}
```
**Response**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "name": "John Doe",
      "email": "user@example.com",
      "role": "admin",
      "permissions": ["users:view", "cars:manage"]
    },
    "token": "jwt_token_here",
    "refreshToken": "refresh_token_here",
    "expiresIn": 3600
  }
}
```

#### POST /auth/logout
**Purpose**: User logout and token invalidation
**Headers**: Authorization required
**Response**:
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

#### POST /auth/refresh
**Purpose**: Refresh JWT token
**Request Body**:
```json
{
  "refreshToken": "refresh_token_here"
}
```

### 2. Trip Management Endpoints

#### GET /trips
**Purpose**: Retrieve trips with filtering and pagination
**Query Parameters**:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)
- `status`: Filter by trip status
- `driverId`: Filter by driver
- `passengerId`: Filter by passenger
- `dateFrom`: Start date filter
- `dateTo`: End date filter

**Response**:
```json
{
  "success": true,
  "data": {
    "trips": [
      {
        "id": "trip_123",
        "passenger": {
          "id": "passenger_456",
          "name": "John Doe",
          "phone": "+1234567890",
          "avatar": "https://example.com/avatar.jpg"
        },
        "driver": {
          "id": "driver_789",
          "name": "Jane Smith",
          "phone": "+1987654321",
          "rating": 4.8,
          "vehicle": "Toyota Camry - ABC123"
        },
        "pickup": {
          "name": "Downtown Mall",
          "address": "123 Main St",
          "coordinates": { "lat": 40.7128, "lng": -74.0060 }
        },
        "dropoff": {
          "name": "Airport Terminal",
          "address": "456 Airport Rd",
          "coordinates": { "lat": 40.6892, "lng": -74.1745 }
        },
        "status": "completed",
        "type": "standard",
        "requestedAt": "2024-12-01T10:00:00Z",
        "completedAt": "2024-12-01T10:45:00Z",
        "distance": 15.2,
        "duration": 45,
        "fare": {
          "base": 3.50,
          "distance": 19.00,
          "time": 15.75,
          "surge": 1.2,
          "total": 45.90,
          "currency": "USD"
        },
        "payment": {
          "method": "card",
          "status": "completed",
          "transactionId": "txn_123456"
        },
        "rating": {
          "passenger": 5,
          "driver": 4
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "pages": 8
    }
  }
}
```

#### POST /trips
**Purpose**: Create new trip
**Request Body**:
```json
{
  "passengerId": "passenger_456",
  "pickup": {
    "name": "Downtown Mall",
    "address": "123 Main St",
    "coordinates": { "lat": 40.7128, "lng": -74.0060 }
  },
  "dropoff": {
    "name": "Airport Terminal",
    "address": "456 Airport Rd",
    "coordinates": { "lat": 40.6892, "lng": -74.1745 }
  },
  "type": "standard",
  "scheduledFor": "2024-12-01T15:00:00Z", // Optional for scheduled rides
  "notes": "Please call when arrived"
}
```

#### PUT /trips/:id/assign
**Purpose**: Assign driver to trip
**Request Body**:
```json
{
  "driverId": "driver_789",
  "vehicleId": "vehicle_123"
}
```

#### PUT /trips/:id/status
**Purpose**: Update trip status
**Request Body**:
```json
{
  "status": "ongoing",
  "location": { // Optional for ongoing trips
    "lat": 40.7200,
    "lng": -74.0100
  }
}
```

### 3. Coupon Management Endpoints

#### GET /coupons
**Purpose**: Retrieve coupons with filtering
**Query Parameters**:
- `status`: Filter by coupon status
- `type`: Filter by coupon type
- `active`: Filter active/inactive coupons

**Response**:
```json
{
  "success": true,
  "data": {
    "coupons": [
      {
        "id": "coupon_123",
        "code": "WELCOME20",
        "name": "Welcome Discount",
        "description": "20% off your first ride",
        "type": "percentage",
        "value": 20,
        "maxDiscount": 10.00,
        "minOrderValue": 5.00,
        "usageLimit": 1000,
        "usedCount": 234,
        "userUsageLimit": 1,
        "status": "active",
        "validFrom": "2024-01-01T00:00:00Z",
        "validUntil": "2024-12-31T23:59:59Z",
        "applicableToNewUsers": true,
        "applicableRideTypes": ["standard", "premium"],
        "createdAt": "2024-01-01T00:00:00Z",
        "createdBy": "admin_user"
      }
    ]
  }
}
```

#### POST /coupons
**Purpose**: Create new coupon
**Request Body**:
```json
{
  "code": "SAVE15",
  "name": "Save 15%",
  "description": "15% off any ride",
  "type": "percentage",
  "value": 15,
  "maxDiscount": 8.00,
  "minOrderValue": 10.00,
  "usageLimit": 500,
  "userUsageLimit": 2,
  "validFrom": "2024-12-01T00:00:00Z",
  "validUntil": "2024-12-31T23:59:59Z",
  "applicableToNewUsers": true,
  "applicableToExistingUsers": true,
  "applicableRideTypes": ["standard", "premium"]
}
```

#### POST /coupons/validate
**Purpose**: Validate coupon for use
**Request Body**:
```json
{
  "code": "WELCOME20",
  "userId": "user_123",
  "rideType": "standard",
  "orderValue": 25.00
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "valid": true,
    "coupon": { /* coupon object */ },
    "discount": {
      "amount": 5.00,
      "percentage": 20,
      "finalAmount": 20.00
    }
  }
}
```

### 4. Fare Management Endpoints

#### GET /fares/estimate
**Purpose**: Calculate fare estimate
**Query Parameters**:
- `rideType`: Type of ride (standard, premium, shared)
- `pickupLat`: Pickup latitude
- `pickupLng`: Pickup longitude
- `dropoffLat`: Dropoff latitude
- `dropoffLng`: Dropoff longitude
- `scheduledTime`: Optional scheduled time

**Response**:
```json
{
  "success": true,
  "data": {
    "estimate": {
      "rideType": "standard",
      "breakdown": {
        "baseFare": 3.50,
        "distanceFare": 15.25,
        "timeFare": 12.50,
        "bookingFee": 1.00,
        "subtotal": 32.25,
        "surgeMultiplier": 1.2,
        "surgedAmount": 38.70,
        "serviceFee": 1.94,
        "taxes": 4.16,
        "totalFare": 44.80
      },
      "estimatedRange": {
        "min": 40.32,
        "max": 49.28
      },
      "distance": 12.2,
      "estimatedDuration": 35
    }
  }
}
```

#### GET /fares/rates
**Purpose**: Get current rate configuration
**Response**:
```json
{
  "success": true,
  "data": {
    "rateCards": {
      "standard": {
        "baseFare": 3.50,
        "distanceRate": 1.25,
        "timeRate": 0.35,
        "minimumFare": 5.00,
        "bookingFee": 1.00
      }
    },
    "surgeZones": [
      {
        "id": "zone_123",
        "name": "Downtown",
        "currentSurge": 1.5,
        "coordinates": [/* polygon coordinates */]
      }
    ]
  }
}
```

#### PUT /fares/rates/:rideType
**Purpose**: Update rate card (Admin only)
**Request Body**:
```json
{
  "baseFare": 4.00,
  "distanceRate": 1.35,
  "timeRate": 0.40,
  "minimumFare": 6.00
}
```

### 5. Vehicle Management Endpoints

#### GET /vehicles
**Purpose**: Retrieve vehicles with filtering
**Query Parameters**:
- `status`: Filter by vehicle status
- `driverId`: Filter by assigned driver
- `location`: Filter by proximity to coordinates

**Response**:
```json
{
  "success": true,
  "data": {
    "vehicles": [
      {
        "id": "vehicle_123",
        "make": "Toyota",
        "model": "Camry",
        "year": 2022,
        "plate": "ABC123",
        "status": "available",
        "driver": {
          "id": "driver_789",
          "name": "John Driver"
        },
        "location": {
          "lat": 40.7128,
          "lng": -74.0060,
          "lastUpdated": "2024-12-01T10:30:00Z"
        },
        "maintenance": {
          "lastService": "2024-11-15T00:00:00Z",
          "nextService": "2024-12-15T00:00:00Z",
          "mileage": 45000
        }
      }
    ]
  }
}
```

#### POST /vehicles
**Purpose**: Add new vehicle
**Request Body**:
```json
{
  "make": "Honda",
  "model": "Civic",
  "year": 2023,
  "plate": "XYZ789",
  "color": "Blue",
  "vin": "1HGBH41JXMN109186"
}
```

#### PUT /vehicles/:id/location
**Purpose**: Update vehicle location (Real-time)
**Request Body**:
```json
{
  "lat": 40.7150,
  "lng": -74.0080,
  "heading": 45,
  "speed": 25
}
```

### 6. User Management Endpoints

#### GET /users
**Purpose**: Retrieve users with filtering
**Query Parameters**:
- `role`: Filter by user role
- `status`: Filter by user status
- `search`: Search by name or email

**Response**:
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "user_123",
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "+1234567890",
        "role": "driver",
        "status": "active",
        "profile": {
          "avatar": "https://example.com/avatar.jpg",
          "rating": 4.8,
          "totalTrips": 150,
          "joinedAt": "2024-01-15T00:00:00Z"
        },
        "verification": {
          "email": true,
          "phone": true,
          "documents": true
        }
      }
    ]
  }
}
```

#### POST /users
**Purpose**: Create new user
**Request Body**:
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1987654321",
  "password": "hashedPassword",
  "role": "passenger",
  "profile": {
    "dateOfBirth": "1990-05-15",
    "gender": "female",
    "address": "123 Main St, City"
  }
}
```

### 7. Analytics Endpoints

#### GET /analytics/dashboard
**Purpose**: Get dashboard analytics data
**Query Parameters**:
- `period`: Time period (day, week, month, year)
- `startDate`: Start date for custom period
- `endDate`: End date for custom period

**Response**:
```json
{
  "success": true,
  "data": {
    "summary": {
      "totalTrips": 1250,
      "totalRevenue": 45678.90,
      "activeDrivers": 89,
      "activePassengers": 567
    },
    "trends": {
      "trips": [120, 135, 142, 158, 167],
      "revenue": [4500, 4800, 5200, 5600, 5900]
    },
    "topMetrics": {
      "averageRating": 4.7,
      "completionRate": 94.5,
      "averageFare": 36.54
    }
  }
}
```

## Data Migration Strategy

### Phase 1: API Integration Setup (Week 1)
1. **API Client Configuration**
   ```javascript
   // api/client.js
   import axios from 'axios';

   const apiClient = axios.create({
     baseURL: API_BASE,
     timeout: API_CONFIG.timeout,
     headers: API_CONFIG.headers
   });

   // Request interceptor for auth
   apiClient.interceptors.request.use(config => {
     const token = localStorage.getItem('authToken');
     if (token) {
       config.headers.Authorization = `Bearer ${token}`;
     }
     return config;
   });

   // Response interceptor for error handling
   apiClient.interceptors.response.use(
     response => response.data,
     error => {
       if (error.response?.status === 401) {
         // Handle token expiration
         localStorage.removeItem('authToken');
         window.location.href = '/login';
       }
       return Promise.reject(error);
     }
   );
   ```

2. **Environment Configuration**
   ```javascript
   // .env.development
   REACT_APP_API_URL=http://localhost:3001/api
   REACT_APP_WS_URL=ws://localhost:3001

   // .env.production
   REACT_APP_API_URL=https://api.cabsadmin.com/api
   REACT_APP_WS_URL=wss://api.cabsadmin.com
   ```

### Phase 2: Redux Thunk Integration (Week 2)
1. **Async Action Creators**
   ```javascript
   // store/tripSlice.js
   import { createAsyncThunk } from '@reduxjs/toolkit';
   import { tripAPI } from '../api/trips';

   export const fetchTrips = createAsyncThunk(
     'trips/fetchTrips',
     async (params, { rejectWithValue }) => {
       try {
         const response = await tripAPI.getTrips(params);
         return response.data;
       } catch (error) {
         return rejectWithValue(error.response.data);
       }
     }
   );

   export const createTrip = createAsyncThunk(
     'trips/createTrip',
     async (tripData, { rejectWithValue }) => {
       try {
         const response = await tripAPI.createTrip(tripData);
         return response.data;
       } catch (error) {
         return rejectWithValue(error.response.data);
       }
     }
   );
   ```

2. **Enhanced Slice with API Integration**
   ```javascript
   const tripSlice = createSlice({
     name: 'trips',
     initialState: {
       items: [],
       loading: false,
       error: null,
       pagination: null
     },
     reducers: {
       // Existing reducers for optimistic updates
     },
     extraReducers: (builder) => {
       builder
         .addCase(fetchTrips.pending, (state) => {
           state.loading = true;
           state.error = null;
         })
         .addCase(fetchTrips.fulfilled, (state, action) => {
           state.loading = false;
           state.items = action.payload.trips;
           state.pagination = action.payload.pagination;
         })
         .addCase(fetchTrips.rejected, (state, action) => {
           state.loading = false;
           state.error = action.payload;
         });
     }
   });
   ```

### Phase 3: Gradual Migration (Weeks 3-4)
1. **Feature Flag System**
   ```javascript
   // utils/featureFlags.js
   export const FEATURE_FLAGS = {
     USE_API_TRIPS: process.env.REACT_APP_USE_API_TRIPS === 'true',
     USE_API_COUPONS: process.env.REACT_APP_USE_API_COUPONS === 'true',
     USE_API_FARES: process.env.REACT_APP_USE_API_FARES === 'true'
   };

   // In components
   const TripsList = () => {
     const dispatch = useDispatch();

     useEffect(() => {
       if (FEATURE_FLAGS.USE_API_TRIPS) {
         dispatch(fetchTrips());
       }
       // Otherwise use existing dummy data
     }, [dispatch]);
   };
   ```

2. **Data Validation and Transformation**
   ```javascript
   // utils/dataTransformers.js
   export const transformTripData = (apiTrip) => {
     return {
       id: apiTrip.id,
       passenger: {
         id: apiTrip.passenger.id,
         name: apiTrip.passenger.name,
         phone: apiTrip.passenger.phone,
         avatar: apiTrip.passenger.avatar || '/images/default-avatar.jpg'
       },
       // Transform other fields to match existing structure
     };
   };
   ```

### Phase 4: Real-time Integration (Week 5)
1. **WebSocket Integration**
   ```javascript
   // services/websocket.js
   import io from 'socket.io-client';

   class WebSocketService {
     constructor() {
       this.socket = null;
       this.listeners = new Map();
     }

     connect(token) {
       this.socket = io(process.env.REACT_APP_WS_URL, {
         auth: { token }
       });

       this.socket.on('trip_update', this.handleTripUpdate.bind(this));
       this.socket.on('location_update', this.handleLocationUpdate.bind(this));
     }

     handleTripUpdate(data) {
       // Dispatch Redux action to update trip
       store.dispatch(updateTrip(data));
     }
   }
   ```

## Error Handling Strategy

### 1. API Error Types
```javascript
export const API_ERROR_TYPES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  NOT_FOUND_ERROR: 'NOT_FOUND_ERROR',
  SERVER_ERROR: 'SERVER_ERROR'
};
```

### 2. Error Handling Middleware
```javascript
// middleware/errorHandler.js
export const errorHandlerMiddleware = (store) => (next) => (action) => {
  if (action.type.endsWith('/rejected')) {
    const error = action.payload;

    // Log error for monitoring
    console.error('API Error:', error);

    // Show user-friendly message
    store.dispatch(showNotification({
      type: 'error',
      message: getErrorMessage(error)
    }));
  }

  return next(action);
};
```

### 3. Offline Support
```javascript
// utils/offlineSupport.js
export const queueOfflineAction = (action) => {
  const offlineQueue = JSON.parse(localStorage.getItem('offlineQueue') || '[]');
  offlineQueue.push({
    action,
    timestamp: Date.now()
  });
  localStorage.setItem('offlineQueue', JSON.stringify(offlineQueue));
};

export const processOfflineQueue = async () => {
  const offlineQueue = JSON.parse(localStorage.getItem('offlineQueue') || '[]');

  for (const item of offlineQueue) {
    try {
      await store.dispatch(item.action);
    } catch (error) {
      console.error('Failed to process offline action:', error);
    }
  }

  localStorage.removeItem('offlineQueue');
};
```

## Testing Strategy

### 1. API Mocking for Development
```javascript
// __mocks__/api.js
export const mockAPI = {
  trips: {
    getTrips: jest.fn(() => Promise.resolve({ data: mockTrips })),
    createTrip: jest.fn((data) => Promise.resolve({ data: { id: 'new_trip', ...data } }))
  }
};
```

### 2. Integration Testing
```javascript
// tests/integration/tripAPI.test.js
describe('Trip API Integration', () => {
  test('should fetch trips successfully', async () => {
    const response = await tripAPI.getTrips({ page: 1, limit: 10 });
    expect(response.data.trips).toBeDefined();
    expect(response.data.pagination).toBeDefined();
  });

  test('should handle API errors gracefully', async () => {
    // Mock network error
    jest.spyOn(axios, 'get').mockRejectedValue(new Error('Network Error'));

    await expect(tripAPI.getTrips()).rejects.toThrow('Network Error');
  });
});
```

## Performance Optimization

### 1. Request Optimization
```javascript
// utils/requestOptimization.js
export const debounceRequest = (fn, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
};

// Usage in search
const debouncedSearch = debounceRequest((query) => {
  dispatch(searchTrips(query));
}, 300);
```

### 2. Caching Strategy
```javascript
// utils/cache.js
class APICache {
  constructor(ttl = 5 * 60 * 1000) { // 5 minutes default
    this.cache = new Map();
    this.ttl = ttl;
  }

  get(key) {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }

    return item.data;
  }

  set(key, data) {
    this.cache.set(key, {
      data,
      expiry: Date.now() + this.ttl
    });
  }
}
```

## Security Considerations

### 1. Token Management
```javascript
// utils/tokenManager.js
export class TokenManager {
  static setToken(token) {
    localStorage.setItem('authToken', token);
  }

  static getToken() {
    return localStorage.getItem('authToken');
  }

  static removeToken() {
    localStorage.removeItem('authToken');
  }

  static isTokenExpired(token) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return Date.now() >= payload.exp * 1000;
    } catch {
      return true;
    }
  }
}
```

### 2. Request Validation
```javascript
// utils/validation.js
export const validateTripData = (data) => {
  const errors = {};

  if (!data.passengerId) {
    errors.passengerId = 'Passenger ID is required';
  }

  if (!data.pickup?.coordinates) {
    errors.pickup = 'Pickup location is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
```

## Monitoring and Analytics

### 1. API Performance Monitoring
```javascript
// utils/monitoring.js
export const trackAPICall = (endpoint, duration, success) => {
  // Send to analytics service
  analytics.track('api_call', {
    endpoint,
    duration,
    success,
    timestamp: Date.now()
  });
};
```

### 2. Error Tracking
```javascript
// utils/errorTracking.js
export const trackError = (error, context) => {
  // Send to error tracking service (e.g., Sentry)
  errorTracker.captureException(error, {
    tags: { context },
    extra: { userAgent: navigator.userAgent }
  });
};
```

## Deployment Considerations

### 1. Environment-Specific Configuration
```javascript
// config/environments.js
export const environments = {
  development: {
    apiUrl: 'http://localhost:3001/api',
    wsUrl: 'ws://localhost:3001',
    enableMocking: true
  },
  staging: {
    apiUrl: 'https://staging-api.cabsadmin.com/api',
    wsUrl: 'wss://staging-api.cabsadmin.com',
    enableMocking: false
  },
  production: {
    apiUrl: 'https://api.cabsadmin.com/api',
    wsUrl: 'wss://api.cabsadmin.com',
    enableMocking: false
  }
};
```

### 2. Build-time Optimization
```javascript
// webpack.config.js
module.exports = {
  resolve: {
    alias: {
      // Use mock API in development
      '@/api': process.env.NODE_ENV === 'development'
        ? path.resolve(__dirname, 'src/api/mock')
        : path.resolve(__dirname, 'src/api/real')
    }
  }
};
```

## Migration Checklist

### Pre-Migration
- [ ] API endpoints documented and tested
- [ ] Authentication system implemented
- [ ] Error handling strategy defined
- [ ] Feature flags configured
- [ ] Mock data matches API response format

### During Migration
- [ ] Gradual feature rollout using feature flags
- [ ] Monitor API performance and error rates
- [ ] Validate data consistency between dummy and API data
- [ ] Test offline functionality
- [ ] Verify real-time updates work correctly

### Post-Migration
- [ ] Remove dummy data and related code
- [ ] Update documentation
- [ ] Performance optimization based on real usage
- [ ] Security audit of API integration
- [ ] Monitoring and alerting setup

## Conclusion

This API integration plan provides a comprehensive roadmap for transitioning from dummy data to a full backend integration. The phased approach ensures minimal disruption to existing functionality while enabling robust, scalable, and secure API communication. The implementation should prioritize data consistency, error handling, and user experience throughout the migration process.