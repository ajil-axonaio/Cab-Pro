import React, { memo, useMemo, useCallback, useState, useEffect } from 'react';
import { TRIP_STATUS, TRIP_TYPE } from '../../store/tripSlice';

/**
 * Performance optimization utilities for trip components
 */

/**
 * Memoized trip filtering hook
 * Optimizes trip filtering operations to prevent unnecessary recalculations
 */
export const useMemoizedTripFilters = (trips, filters) => {
  return useMemo(() => {
    let filtered = trips;

    // Search filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(trip =>
        trip.passenger.name.toLowerCase().includes(searchLower) ||
        trip.driver?.name.toLowerCase().includes(searchLower) ||
        trip.pickup.name.toLowerCase().includes(searchLower) ||
        trip.dropoff.name.toLowerCase().includes(searchLower) ||
        trip.id.toLowerCase().includes(searchLower)
      );
    }

    // Status filter
    if (filters.statusFilter && filters.statusFilter !== 'all') {
      filtered = filtered.filter(trip => trip.status === filters.statusFilter);
    }

    // Type filter
    if (filters.typeFilter && filters.typeFilter !== 'all') {
      filtered = filtered.filter(trip => trip.type === filters.typeFilter);
    }

    // Date range filter
    if (filters.dateRange && filters.dateRange !== 'all') {
      const now = new Date();
      let startDate = new Date();
      
      switch (filters.dateRange) {
        case 'today':
          startDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          startDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          startDate.setMonth(now.getMonth() - 1);
          break;
        case 'quarter':
          startDate.setMonth(now.getMonth() - 3);
          break;
        default:
          startDate = null;
      }

      if (startDate) {
        filtered = filtered.filter(trip => new Date(trip.requestedAt) >= startDate);
      }
    }

    return filtered.sort((a, b) => new Date(b.requestedAt) - new Date(a.requestedAt));
  }, [trips, filters.searchTerm, filters.statusFilter, filters.typeFilter, filters.dateRange]);
};

/**
 * Memoized trip analytics calculations
 * Optimizes analytics computations for large datasets
 */
export const useMemoizedTripAnalytics = (trips) => {
  return useMemo(() => {
    const completed = trips.filter(trip => trip.status === TRIP_STATUS.COMPLETED);
    const cancelled = trips.filter(trip => trip.status === TRIP_STATUS.CANCELLED);
    const ongoing = trips.filter(trip => trip.status === TRIP_STATUS.ONGOING);
    
    const totalRevenue = completed.reduce((sum, trip) => sum + trip.fare.total, 0);
    const totalDistance = completed.reduce((sum, trip) => sum + trip.distance, 0);
    const totalDuration = completed.reduce((sum, trip) => sum + (trip.actualDuration || trip.estimatedDuration), 0);
    
    const ratedTrips = completed.filter(trip => trip.rating?.passenger);
    const averageRating = ratedTrips.length > 0 
      ? ratedTrips.reduce((sum, trip) => sum + trip.rating.passenger, 0) / ratedTrips.length 
      : 0;

    // Trip type distribution
    const typeDistribution = Object.values(TRIP_TYPE).map(type => ({
      type,
      count: trips.filter(trip => trip.type === type).length,
      revenue: completed.filter(trip => trip.type === type).reduce((sum, trip) => sum + trip.fare.total, 0)
    }));

    // Peak hours analysis
    const hourlyData = Array.from({ length: 24 }, (_, hour) => {
      const tripsInHour = trips.filter(trip => {
        const tripHour = new Date(trip.requestedAt).getHours();
        return tripHour === hour;
      });
      return {
        hour,
        count: tripsInHour.length,
        revenue: tripsInHour.filter(trip => trip.status === TRIP_STATUS.COMPLETED)
          .reduce((sum, trip) => sum + trip.fare.total, 0)
      };
    });

    const peakHour = hourlyData.reduce((peak, current) => 
      current.count > peak.count ? current : peak, hourlyData[0]);

    return {
      totalTrips: trips.length,
      completedTrips: completed.length,
      cancelledTrips: cancelled.length,
      ongoingTrips: ongoing.length,
      completionRate: trips.length > 0 ? (completed.length / trips.length) * 100 : 0,
      cancellationRate: trips.length > 0 ? (cancelled.length / trips.length) * 100 : 0,
      totalRevenue,
      averageRevenue: completed.length > 0 ? totalRevenue / completed.length : 0,
      totalDistance,
      averageDistance: completed.length > 0 ? totalDistance / completed.length : 0,
      totalDuration,
      averageDuration: completed.length > 0 ? totalDuration / completed.length : 0,
      averageRating,
      ratingCount: ratedTrips.length,
      typeDistribution,
      peakHour,
      hourlyData
    };
  }, [trips]);
};

/**
 * Optimized callback factories
 * Creates memoized callbacks to prevent unnecessary re-renders
 */
export const useOptimizedCallbacks = (dispatch, actions) => {
  const callbacks = useMemo(() => {
    const result = {};
    
    Object.entries(actions).forEach(([key, action]) => {
      result[key] = useCallback((...args) => {
        dispatch(action(...args));
      }, [dispatch, action]);
    });
    
    return result;
  }, [dispatch, actions]);

  return callbacks;
};

/**
 * Virtual scrolling hook for large trip lists
 * Optimizes rendering of large datasets by only rendering visible items
 */
export const useVirtualScrolling = (items, containerHeight = 600, itemHeight = 120) => {
  const [scrollTop, setScrollTop] = useState(0);
  
  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight) + 1,
      items.length
    );
    
    return {
      startIndex,
      endIndex,
      visibleItems: items.slice(startIndex, endIndex),
      totalHeight: items.length * itemHeight,
      offsetY: startIndex * itemHeight
    };
  }, [items, scrollTop, containerHeight, itemHeight]);

  const handleScroll = useCallback((e) => {
    setScrollTop(e.target.scrollTop);
  }, []);

  return {
    ...visibleItems,
    handleScroll
  };
};

/**
 * Debounced search hook
 * Optimizes search input by debouncing user input
 */
export const useDebouncedSearch = (initialValue = '', delay = 300) => {
  const [value, setValue] = useState(initialValue);
  const [debouncedValue, setDebouncedValue] = useState(initialValue);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  const handleChange = useCallback((newValue) => {
    setValue(newValue);
  }, []);

  return [debouncedValue, handleChange, value];
};

/**
 * Memoized trip status calculations
 * Optimizes status-based filtering and counting
 */
export const useMemoizedTripCounts = (trips) => {
  return useMemo(() => {
    const counts = {
      total: trips.length,
      ongoing: 0,
      completed: 0,
      cancelled: 0,
      assigned: 0,
      requested: 0
    };

    trips.forEach(trip => {
      switch (trip.status) {
        case TRIP_STATUS.ONGOING:
          counts.ongoing++;
          break;
        case TRIP_STATUS.COMPLETED:
          counts.completed++;
          break;
        case TRIP_STATUS.CANCELLED:
          counts.cancelled++;
          break;
        case TRIP_STATUS.ASSIGNED:
          counts.assigned++;
          break;
        case TRIP_STATUS.REQUESTED:
          counts.requested++;
          break;
      }
    });

    return counts;
  }, [trips]);
};

/**
 * Performance monitoring hook
 * Tracks component render performance in development
 */
export const usePerformanceMonitor = (componentName) => {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const startTime = performance.now();
      
      return () => {
        const endTime = performance.now();
        const renderTime = endTime - startTime;
        
        if (renderTime > 16) { // More than one frame (60fps)
          console.warn(`${componentName} render took ${renderTime.toFixed(2)}ms`);
        }
      };
    }
  });
};

/**
 * Memoized component wrapper
 * Higher-order component for automatic memoization with custom comparison
 */
export const withMemoization = (Component, compareProps) => {
  const MemoizedComponent = memo(Component, compareProps);
  MemoizedComponent.displayName = `Memoized(${Component.displayName || Component.name})`;
  return MemoizedComponent;
};

/**
 * Trip comparison functions for React.memo
 */
export const tripComparisonFunctions = {
  // Compare trips by ID and status only
  shallow: (prevProps, nextProps) => {
    return (
      prevProps.trip?.id === nextProps.trip?.id &&
      prevProps.trip?.status === nextProps.trip?.status
    );
  },
  
  // Deep comparison for trip objects
  deep: (prevProps, nextProps) => {
    return JSON.stringify(prevProps.trip) === JSON.stringify(nextProps.trip);
  },
  
  // Compare only essential trip properties
  essential: (prevProps, nextProps) => {
    const prev = prevProps.trip;
    const next = nextProps.trip;
    
    if (!prev && !next) return true;
    if (!prev || !next) return false;
    
    return (
      prev.id === next.id &&
      prev.status === next.status &&
      prev.fare?.total === next.fare?.total &&
      prev.passenger?.name === next.passenger?.name &&
      prev.driver?.name === next.driver?.name
    );
  }
};
