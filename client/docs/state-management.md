# State Management Documentation

## Overview

The Cabs Admin Management System uses Redux Toolkit for global state management, following modern Redux patterns with feature-based slice organization. This document provides comprehensive documentation of the store configuration, slice structure, and state management patterns.

**Store Configuration File**: `client/src/store/index.js`

## Store Architecture

### Store Configuration
```javascript
// client/src/store/index.js
import { configureStore } from '@reduxjs/toolkit';
import dashboardReducer from './dashboardSlice';
import carReducer from './carSlice';
import userReducer from './userSlice';
import tripReducer from './tripSlice';
import couponReducer from './couponSlice';
import fareReducer from './fareSlice';

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    cars: carReducer,
    users: userReducer,
    trips: tripReducer,
    coupons: couponReducer,
    fares: fareReducer
  }
});
```

### State Structure
The global state is organized into feature-based slices:

```javascript
{
  dashboard: {
    driver: { /* driver profile data */ },
    totals: { /* statistics data */ },
    tripsList: [ /* trips array */ ],
    income: { /* income tracking data */ }
  },
  cars: [ /* array of car objects */ ],
  users: [ /* array of user objects */ ],
  trips: [ /* array of trip objects with full ride-sharing data */ ],
  coupons: [ /* array of coupon objects with discount management */ ],
  fares: {
    configuration: { /* fare calculation rules and rates */ },
    calculationHistory: [ /* fare calculation history */ ],
    currentEstimate: { /* current fare estimate */ },
    surgeStatus: { /* real-time surge pricing status */ }
  }
}
```

## Slice Documentation

### Dashboard Slice
**File Path**: `client/src/store/dashboardSlice.js`

**Purpose**: Manages dashboard-related state including driver profile, statistics, trips, and income tracking.

**Initial State Structure**:
```javascript
{
  driver: {
    name: string,           // Driver name
    email: string,          // Driver email
    avatarUrl: string,      // Avatar image URL
    car: {
      model: string,        // Car model
      rating: number,       // Driver rating (1-5)
      mileage: string,      // Vehicle mileage
      battery: string,      // Battery status
      time: string          // Time/voltage info
    },
    stats: [                // Driver statistics array
      {
        label: string,      // Stat label
        value: string       // Stat value
      }
    ]
  },
  totals: {
    passengers: {
      value: number,        // Total passenger count
      change: number,       // Percentage change
      data: number[]        // Chart data array
    },
    trips: {
      value: number,        // Total trips count
      change: number,       // Percentage change
      data: number[]        // Chart data array
    }
  },
  tripsList: [              // Recent trips array
    {
      id: number,           // Trip ID
      passenger: string,    // Passenger name
      date: string,         // Trip date
      status: string,       // Trip status
      amount: string,       // Trip amount
      avatar: string        // Passenger avatar URL
    }
  ],
  income: {
    period: string,         // Selected period ('Week', 'Month', 'Year')
    data: number[]          // Income data array
  }
}
```

**Actions**:
- `setIncomePeriod(period)`: Updates the income tracking period

**Usage Pattern**:
```javascript
// Component usage
const { driver, totals, tripsList, income } = useSelector(state => state.dashboard);
const dispatch = useDispatch();

// Update income period
dispatch(setIncomePeriod('Month'));
```

### Car Slice
**File Path**: `client/src/store/carSlice.js`

**Purpose**: Manages car/vehicle data with full CRUD operations.

**State Structure**: Array of car objects
```javascript
[
  {
    id: string,             // Unique car ID (nanoid)
    make: string,           // Car manufacturer
    model: string,          // Car model
    year: number,           // Manufacturing year
    plate: string,          // License plate number
    status: string          // Car status ('Available', 'In Service', 'Rented', etc.)
  }
]
```

**Initial State**: Pre-populated with sample car data
```javascript
[
  { id: nanoid(), make: 'Toyota', model: 'Corolla', year: 2019, plate: 'ABC-1234', status: 'Available' },
  { id: nanoid(), make: 'Honda', model: 'Civic', year: 2020, plate: 'XYZ-5678', status: 'In Service' },
  { id: nanoid(), make: 'Ford', model: 'Focus', year: 2018, plate: 'FOC-9012', status: 'Available' },
  { id: nanoid(), make: 'Tesla', model: 'Model 3', year: 2022, plate: 'TES-3456', status: 'Rented' },
  { id: nanoid(), make: 'BMW', model: 'X1', year: 2021, plate: 'BMW-7890', status: 'Available' }
]
```

**Actions**:

1. **addCar**: Creates a new car with auto-generated ID
   ```javascript
   // Prepared action creator with nanoid generation
   addCar({ make, model, year, plate, status })
   ```

2. **updateCar**: Updates existing car by ID
   ```javascript
   updateCar({ id, ...updates })
   ```

3. **deleteCar**: Removes car by ID
   ```javascript
   deleteCar(carId)
   ```

**Usage Pattern**:
```javascript
// Component usage
const cars = useSelector(state => state.cars);
const dispatch = useDispatch();

// Add new car
dispatch(addCar({
  make: 'Toyota',
  model: 'Camry',
  year: 2023,
  plate: 'NEW-1234',
  status: 'Available'
}));

// Update car
dispatch(updateCar({
  id: 'car-id',
  status: 'In Service'
}));

// Delete car
dispatch(deleteCar('car-id'));
```

### User Slice
**File Path**: `client/src/store/userSlice.js`

**Purpose**: Manages user data with CRUD operations for user management.

**State Structure**: Array of user objects
```javascript
[
  {
    id: string,             // Unique user ID (nanoid)
    name: string,           // Full name
    username: string,       // Username
    email: string,          // Email address
    phone: string,          // Phone number
    password: string,       // Password (hashed in real app)
    gender: string,         // Gender
    dob: string,            // Date of birth
    address: string,        // Address
    role: string            // User role
  }
]
```

**Initial State**: Empty array `[]`

**Actions**:

1. **addUser**: Creates a new user with auto-generated ID
   ```javascript
   // Prepared action creator with nanoid generation
   addUser(userData)
   ```

2. **updateUser**: Updates existing user by ID
   ```javascript
   updateUser({ id, ...updates })
   ```

3. **deleteUser**: Removes user by ID
   ```javascript
   deleteUser(userId)
   ```

**Usage Pattern**:
```javascript
// Component usage
const users = useSelector(state => state.users);
const dispatch = useDispatch();

// Add new user
dispatch(addUser({
  name: 'John Doe',
  username: 'johndoe',
  email: 'john@example.com',
  phone: '123-456-7890',
  password: 'hashedpassword',
  gender: 'Male',
  dob: '1990-01-01',
  address: '123 Main St',
  role: 'Admin'
}));

// Update user
dispatch(updateUser({
  id: 'user-id',
  role: 'Super Admin'
}));

// Delete user
dispatch(deleteUser('user-id'));
```

### Task Slice (Partial Implementation)
**File Path**: `client/src/store/taskSlice.js`

**Purpose**: Task management functionality (implementation appears incomplete).

**Constants**:
```javascript
export const TASK_STATUS = {
  NOT_STARTED: 'not_started'
  // Additional statuses likely to be added
};
```

**Note**: This slice appears to be under development and may be related to project task management features.

### Trip Slice
**File Path**: `client/src/store/tripSlice.js`

**Purpose**: Manages comprehensive trip data for the ride-sharing application including trip creation, assignment, tracking, and completion.

**State Structure**: Array of trip objects with complete ride-sharing workflow
```javascript
[
  {
    id: string,                    // Unique trip ID (nanoid)
    passenger: {
      id: string,                  // Passenger ID
      name: string,                // Passenger name
      phone: string,               // Passenger phone
      avatar: string               // Passenger avatar URL
    },
    driver: {                      // null for unassigned trips
      id: string,                  // Driver ID
      name: string,                // Driver name
      phone: string,               // Driver phone
      rating: number,              // Driver rating (1-5)
      vehicle: string              // Vehicle description
    },
    pickup: {
      name: string,                // Pickup location name
      address: string,             // Pickup address
      coordinates: { lat, lng }    // Pickup coordinates
    },
    dropoff: {
      name: string,                // Dropoff location name
      address: string,             // Dropoff address
      coordinates: { lat, lng }    // Dropoff coordinates
    },
    status: string,                // Trip status (requested, assigned, ongoing, completed, cancelled)
    type: string,                  // Trip type (standard, premium, shared, scheduled)
    requestedAt: string,           // ISO timestamp
    assignedAt: string,            // ISO timestamp (null if not assigned)
    startedAt: string,             // ISO timestamp (null if not started)
    completedAt: string,           // ISO timestamp (null if not completed)
    cancelledAt: string,           // ISO timestamp (null if not cancelled)
    distance: number,              // Trip distance in km
    estimatedDuration: number,     // Estimated duration in minutes
    actualDuration: number,        // Actual duration in minutes (null if not completed)
    fare: {
      base: number,                // Base fare amount
      surge: number,               // Surge multiplier
      total: number,               // Total fare amount
      currency: string             // Currency code
    },
    payment: {
      method: string,              // Payment method (card, cash, wallet)
      status: string               // Payment status (pending, completed)
    },
    rating: {                      // null if not rated
      passenger: number,           // Passenger rating (1-5)
      driver: number               // Driver rating (1-5)
    },
    notes: string                  // Optional trip notes
  }
]
```

**Actions**:

1. **createTrip**: Creates a new trip request
   ```javascript
   createTrip({
     passenger: { id, name, phone, avatar },
     pickup: { name, address, coordinates },
     dropoff: { name, address, coordinates },
     type: 'standard',
     estimatedDuration: 30,
     distance: 12.5
   })
   ```

2. **assignDriver**: Assigns a driver to a requested trip
   ```javascript
   assignDriver({
     tripId: 'trip-id',
     driver: { id, name, phone, rating, vehicle }
   })
   ```

3. **startTrip**: Marks trip as ongoing when driver starts the ride
   ```javascript
   startTrip({ tripId: 'trip-id' })
   ```

4. **completeTrip**: Marks trip as completed with final details
   ```javascript
   completeTrip({
     tripId: 'trip-id',
     actualDuration: 35,
     finalFare: 28.50
   })
   ```

5. **cancelTrip**: Cancels a trip with reason
   ```javascript
   cancelTrip({
     tripId: 'trip-id',
     reason: 'Driver unavailable'
   })
   ```

6. **updateTripLocation**: Updates real-time location during trip
   ```javascript
   updateTripLocation({
     tripId: 'trip-id',
     currentLocation: { lat: 40.7128, lng: -74.0060 }
   })
   ```

7. **addTripRating**: Adds passenger/driver ratings after completion
   ```javascript
   addTripRating({
     tripId: 'trip-id',
     rating: { passenger: 5, driver: 4 }
   })
   ```

**Usage Pattern**:
```javascript
// Component usage
const trips = useSelector(state => state.trips);
const dispatch = useDispatch();

// Create new trip
dispatch(createTrip({
  passenger: { id: 'p1', name: 'John Doe', phone: '+1234567890' },
  pickup: { name: 'Home', address: '123 Main St', coordinates: { lat: 40.7128, lng: -74.0060 } },
  dropoff: { name: 'Office', address: '456 Work Ave', coordinates: { lat: 40.7589, lng: -73.9851 } },
  type: 'standard'
}));

// Filter trips by status
const ongoingTrips = trips.filter(trip => trip.status === 'ongoing');
```

### Coupon Slice
**File Path**: `client/src/store/couponSlice.js`

**Purpose**: Manages coupon and discount system for the ride-sharing application including creation, validation, redemption, and usage tracking.

**State Structure**: Array of coupon objects with comprehensive discount management
```javascript
[
  {
    id: string,                    // Unique coupon ID (nanoid)
    code: string,                  // Coupon code (e.g., 'WELCOME20')
    name: string,                  // Display name
    description: string,           // Coupon description
    type: string,                  // Coupon type (percentage, fixed_amount, free_ride, first_ride)
    value: number,                 // Discount value (percentage or amount)
    maxDiscount: number,           // Maximum discount amount
    minOrderValue: number,         // Minimum order value required
    usageLimit: number,            // Total usage limit
    usedCount: number,             // Current usage count
    userUsageLimit: number,        // Per-user usage limit
    status: string,                // Coupon status (active, inactive, expired, used_up)
    validFrom: string,             // ISO timestamp
    validUntil: string,            // ISO timestamp
    applicableToNewUsers: boolean, // Applicable to new users
    applicableToExistingUsers: boolean, // Applicable to existing users
    applicableRideTypes: string[], // Applicable ride types
    dayOfWeekRestriction: number[], // Day restrictions (0=Sunday, 6=Saturday)
    requiresVerification: boolean, // Requires user verification
    verificationField: string,     // Field to verify (e.g., 'student_id')
    createdAt: string,             // ISO timestamp
    createdBy: string,             // Creator user ID
    lastModified: string,          // ISO timestamp
    usageHistory: [                // Usage tracking
      {
        userId: string,
        tripId: string,
        usedAt: string
      }
    ]
  }
]
```

**Actions**:

1. **addCoupon**: Creates a new coupon
   ```javascript
   addCoupon({
     code: 'SAVE15',
     name: 'Save 15%',
     description: '15% off any ride',
     type: 'percentage',
     value: 15,
     maxDiscount: 8.00,
     minOrderValue: 10.00,
     usageLimit: 500,
     userUsageLimit: 2,
     validFrom: '2024-12-01T00:00:00Z',
     validUntil: '2024-12-31T23:59:59Z',
     applicableRideTypes: ['standard', 'premium']
   })
   ```

2. **validateCoupon**: Validates coupon for use
   ```javascript
   validateCoupon({
     code: 'WELCOME20',
     userId: 'user-123',
     rideType: 'standard',
     orderValue: 25.00
   })
   ```

3. **applyCoupon**: Applies coupon to a trip
   ```javascript
   applyCoupon({
     couponId: 'coupon-id',
     userId: 'user-123',
     tripId: 'trip-id'
   })
   ```

4. **calculateDiscount**: Calculates discount amount
   ```javascript
   calculateDiscount({
     coupon: couponObject,
     orderValue: 30.00
   })
   ```

**Usage Pattern**:
```javascript
// Component usage
const coupons = useSelector(state => state.coupons);
const dispatch = useDispatch();

// Validate and apply coupon
const handleApplyCoupon = (code, orderValue) => {
  const validation = dispatch(validateCoupon({
    code,
    userId: currentUser.id,
    rideType: 'standard',
    orderValue
  }));

  if (validation.valid) {
    dispatch(applyCoupon({
      couponId: validation.coupon.id,
      userId: currentUser.id,
      tripId: currentTrip.id
    }));
  }
};
```

### Fare Slice
**File Path**: `client/src/store/fareSlice.js`

**Purpose**: Manages fare calculation, dynamic pricing, surge pricing, and rate configuration for the ride-sharing application.

**State Structure**: Complex object with fare configuration and calculation data
```javascript
{
  configuration: {
    rateCards: {
      standard: {
        id: string,                // Rate card ID
        name: string,              // Rate card name
        baseFare: number,          // Base fare amount
        distanceRate: number,      // Rate per km
        timeRate: number,          // Rate per minute
        minimumFare: number,       // Minimum fare amount
        maximumFare: number,       // Maximum fare amount
        bookingFee: number,        // Booking fee
        serviceFeePercentage: number, // Service fee percentage
        cancellationFee: number,   // Cancellation fee
        waitingTimeRate: number,   // Rate per minute for waiting
        freeWaitingTime: number,   // Free waiting time in minutes
        active: boolean,           // Rate card status
        validFrom: string,         // ISO timestamp
        validUntil: string         // ISO timestamp
      },
      premium: { /* similar structure */ },
      shared: { /* similar structure */ }
    },
    surgeZones: [
      {
        id: string,                // Zone ID
        name: string,              // Zone name
        coordinates: [             // Polygon coordinates
          { lat: number, lng: number }
        ],
        currentSurge: {            // Current surge level
          multiplier: number,
          label: string
        },
        peakHours: [               // Peak hour definitions
          {
            start: string,         // Time (HH:MM)
            end: string,           // Time (HH:MM)
            surge: { multiplier, label }
          }
        ],
        active: boolean
      }
    ],
    specialRates: {
      nightSurcharge: {
        active: boolean,
        startTime: string,         // Time (HH:MM)
        endTime: string,           // Time (HH:MM)
        surchargePercentage: number
      },
      weekendSurcharge: {
        active: boolean,
        days: number[],            // Day numbers (0=Sunday)
        surchargePercentage: number
      },
      holidaySurcharge: {
        active: boolean,
        dates: string[],           // Holiday dates (YYYY-MM-DD)
        surchargePercentage: number
      }
    },
    taxes: {
      salesTax: {
        rate: number,              // Tax rate percentage
        applicable: boolean
      },
      cityTax: {
        rate: number,
        applicable: boolean
      }
    }
  },
  calculationHistory: [           // Fare calculation history
    {
      id: string,
      tripId: string,
      rideType: string,
      distance: number,
      duration: number,
      surge: number,
      baseFare: number,
      distanceFare: number,
      timeFare: number,
      bookingFee: number,
      serviceFee: number,
      taxes: number,
      totalFare: number,
      calculatedAt: string
    }
  ],
  currentEstimate: {             // Current fare estimate
    rideType: string,
    breakdown: {
      baseFare: number,
      distanceFare: number,
      timeFare: number,
      bookingFee: number,
      subtotal: number,
      surgeMultiplier: number,
      surgedAmount: number,
      serviceFee: number,
      taxes: number,
      totalFare: number
    },
    estimatedRange: {
      min: number,
      max: number
    },
    calculatedAt: string
  },
  surgeStatus: {
    lastUpdated: string,
    globalSurge: {
      multiplier: number,
      label: string
    }
  }
}
```

**Actions**:

1. **calculateFareEstimate**: Calculates fare estimate for a trip
   ```javascript
   calculateFareEstimate({
     rideType: 'standard',
     distance: 12.5,
     estimatedDuration: 30,
     pickupLocation: { lat: 40.7128, lng: -74.0060 },
     currentTime: new Date().toISOString()
   })
   ```

2. **updateRateCard**: Updates rate card configuration
   ```javascript
   updateRateCard({
     rideType: 'standard',
     updates: {
       baseFare: 4.00,
       distanceRate: 1.35,
       timeRate: 0.40
     }
   })
   ```

3. **updateGlobalSurge**: Updates global surge pricing
   ```javascript
   updateGlobalSurge({
     surgeLevel: { multiplier: 1.5, label: 'Medium Demand' }
   })
   ```

4. **addFareCalculation**: Adds calculation to history
   ```javascript
   addFareCalculation({
     tripId: 'trip-123',
     rideType: 'standard',
     distance: 12.5,
     totalFare: 28.50
   })
   ```

**Usage Pattern**:
```javascript
// Component usage
const { configuration, currentEstimate } = useSelector(state => state.fares);
const dispatch = useDispatch();

// Calculate fare estimate
const handleCalculateFare = (tripData) => {
  dispatch(calculateFareEstimate({
    rideType: tripData.type,
    distance: tripData.distance,
    estimatedDuration: tripData.duration,
    pickupLocation: tripData.pickup.coordinates
  }));
};

// Get current estimate
const fareEstimate = currentEstimate?.breakdown?.totalFare || 0;
```

## Redux Patterns and Best Practices

### 1. Feature-Based Organization
Each slice represents a distinct feature domain:
- **dashboard**: Dashboard-specific state and UI data
- **cars**: Vehicle management data
- **users**: User management data

### 2. Immutable Updates
All slices use Redux Toolkit's Immer integration for immutable updates:
```javascript
// Direct mutation syntax (handled by Immer)
updateCar(state, action) {
  const idx = state.findIndex(c => c.id === action.payload.id);
  if (idx !== -1) state[idx] = { ...state[idx], ...action.payload };
}
```

### 3. Prepared Action Creators
Complex actions use prepared action creators for data processing:
```javascript
addCar: {
  reducer(state, action) {
    state.push(action.payload);
  },
  prepare({ make, model, year, plate, status }) {
    return {
      payload: {
        id: nanoid(),  // Auto-generate ID
        make,
        model,
        year,
        plate,
        status
      }
    };
  }
}
```

### 4. Selector Patterns
Components use useSelector for state access:
```javascript
// Simple selector
const cars = useSelector(state => state.cars);

// Computed selector
const availableCars = useSelector(state =>
  state.cars.filter(car => car.status === 'Available')
);

// Multiple state slices
const { driver, totals } = useSelector(state => state.dashboard);
```

### 5. Action Dispatch Patterns
Components use useDispatch for state updates:
```javascript
const dispatch = useDispatch();

// Simple action
dispatch(deleteCar(carId));

// Action with payload
dispatch(updateCar({ id: carId, status: 'Available' }));

// Multiple actions
const handleSubmit = () => {
  dispatch(addCar(formData));
  dispatch(setIncomePeriod('Month'));
};
```

## State Management Patterns

### 1. CRUD Operations
Standard Create, Read, Update, Delete patterns:
```javascript
// Create
dispatch(addCar(newCarData));

// Read
const cars = useSelector(state => state.cars);

// Update
dispatch(updateCar({ id, ...updates }));

// Delete
dispatch(deleteCar(id));
```

### 2. Form State Integration
Forms integrate with Redux for persistent state:
```javascript
// Form component pattern
const CarForm = ({ editCarId }) => {
  const existingCar = useSelector(state =>
    state.cars.find(c => c.id === editCarId)
  );

  const [formData, setFormData] = useState(
    existingCar || initialFormState
  );

  const handleSubmit = () => {
    if (editCarId) {
      dispatch(updateCar({ id: editCarId, ...formData }));
    } else {
      dispatch(addCar(formData));
    }
  };
};
```

### 3. List Management
Array-based state for entity lists:
```javascript
// Filtering
const filteredCars = useSelector(state =>
  state.cars.filter(car =>
    car.make.toLowerCase().includes(filter.toLowerCase())
  )
);

// Pagination
const paginatedCars = filteredCars.slice(
  (page - 1) * pageSize,
  page * pageSize
);
```

### 4. Dashboard Data Aggregation
Complex state structures for dashboard widgets:
```javascript
// Dashboard component
const Dashboard = () => {
  const { totals, tripsList, income } = useSelector(state => state.dashboard);

  return (
    <>
      <StatsCard {...totals.passengers} />
      <StatsCard {...totals.trips} />
      <IncomeTracker period={income.period} data={income.data} />
      <TripsList trips={tripsList} />
    </>
  );
};
```

## Performance Considerations

### 1. Selector Optimization
- Use specific selectors to minimize re-renders
- Consider memoized selectors for computed values
- Avoid creating objects in selectors

### 2. Action Optimization
- Batch related actions when possible
- Use prepared action creators for complex payloads
- Minimize action frequency for real-time updates

### 3. State Structure
- Keep state normalized when dealing with relational data
- Avoid deeply nested state structures
- Use arrays for lists, objects for entities

## Future Enhancements

### 1. Async Actions
Consider adding async thunks for API integration:
```javascript
// Example async thunk
export const fetchCars = createAsyncThunk(
  'cars/fetchCars',
  async () => {
    const response = await api.getCars();
    return response.data;
  }
);
```

### 2. Middleware Integration
Potential middleware additions:
- **Redux Persist**: For state persistence
- **Redux Logger**: For development debugging
- **Custom Middleware**: For API synchronization

### 3. RTK Query Integration
For advanced API state management:
```javascript
// Example RTK Query API slice
export const carsApi = createApi({
  reducerPath: 'carsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/' }),
  endpoints: (builder) => ({
    getCars: builder.query({
      query: () => 'cars',
    }),
    updateCar: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `cars/${id}`,
        method: 'PATCH',
        body: patch,
      }),
    }),
  }),
});
```

### 4. Real-time Integration
WebSocket integration for live updates:
```javascript
// Example real-time middleware
const websocketMiddleware = (store) => (next) => (action) => {
  if (action.type === 'cars/updateCar') {
    // Emit to WebSocket
    socket.emit('carUpdate', action.payload);
  }
  return next(action);
};
```

## Testing Patterns

### 1. Reducer Testing
```javascript
// Example reducer test
describe('carSlice', () => {
  test('should add car', () => {
    const initialState = [];
    const action = addCar({
      make: 'Toyota',
      model: 'Camry',
      year: 2023,
      plate: 'TEST-123',
      status: 'Available'
    });

    const result = carReducer(initialState, action);
    expect(result).toHaveLength(1);
    expect(result[0].make).toBe('Toyota');
  });
});
```

### 2. Component Integration Testing
```javascript
// Example component test with Redux
test('CarList displays cars from store', () => {
  const store = configureStore({
    reducer: { cars: carReducer },
    preloadedState: { cars: mockCars }
  });

  render(
    <Provider store={store}>
      <CarList />
    </Provider>
  );

  expect(screen.getByText('Toyota Corolla')).toBeInTheDocument();
});
```

## Migration and Maintenance

### 1. State Migration
When updating state structure:
```javascript
// Example state migration
const migrateState = (persistedState) => {
  if (persistedState.version < 2) {
    // Migrate cars array to normalized structure
    persistedState.cars = {
      byId: {},
      allIds: []
    };
  }
  return persistedState;
};
```

### 2. Deprecation Strategy
- Maintain backward compatibility during transitions
- Use feature flags for gradual rollouts
- Document breaking changes clearly

### 3. Performance Monitoring
- Monitor action frequency and payload sizes
- Track component re-render patterns
- Optimize selectors based on usage patterns