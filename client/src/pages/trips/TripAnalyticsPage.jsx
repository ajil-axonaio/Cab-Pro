import { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  BarChart,
  TrendingUp,
  IndianRupee,
  Clock,
  MapPin,
  Users,
  Calendar,
  Activity
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import {
  TripSummaryStats,
  TripDistributionChart,
  TripTimelineChart,
  TripPerformanceInsights
} from '../../components/trips/TripAnalytics';
import { TRIP_STATUS, TRIP_TYPE } from '../../store/tripSlice';

export function TripAnalyticsPage() {
  const trips = useSelector(state => state.trips.trips);
  const [timeRange, setTimeRange] = useState('month');

  // Filter trips by time range
  const filteredTrips = useMemo(() => {
    const now = new Date();
    let startDate = new Date();

    switch (timeRange) {
      case 'week':
        startDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case 'quarter':
        startDate.setMonth(now.getMonth() - 3);
        break;
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        return trips;
    }

    return trips.filter(trip => new Date(trip.requestedAt) >= startDate);
  }, [trips, timeRange]);

  // Calculate analytics
  const analytics = useMemo(() => {
    const completed = filteredTrips.filter(trip => trip.status === TRIP_STATUS.COMPLETED);
    const cancelled = filteredTrips.filter(trip => trip.status === TRIP_STATUS.CANCELLED);
    
    const totalRevenue = completed.reduce((sum, trip) => sum + trip.fare.total, 0);
    const totalDistance = completed.reduce((sum, trip) => sum + trip.distance, 0);
    const totalDuration = completed.reduce((sum, trip) => sum + (trip.actualDuration || trip.estimatedDuration), 0);
    
    const averageRating = completed
      .filter(trip => trip.rating?.passenger)
      .reduce((sum, trip, _, arr) => sum + trip.rating.passenger / arr.length, 0);

    const completionRate = filteredTrips.length > 0 ? (completed.length / filteredTrips.length) * 100 : 0;
    const cancellationRate = filteredTrips.length > 0 ? (cancelled.length / filteredTrips.length) * 100 : 0;

    // Trip type distribution
    const typeDistribution = Object.values(TRIP_TYPE).map(type => ({
      type,
      count: filteredTrips.filter(trip => trip.type === type).length,
      revenue: completed.filter(trip => trip.type === type).reduce((sum, trip) => sum + trip.fare.total, 0)
    }));

    // Peak hours analysis
    const hourlyData = Array.from({ length: 24 }, (_, hour) => {
      const tripsInHour = filteredTrips.filter(trip => {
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
      totalTrips: filteredTrips.length,
      completedTrips: completed.length,
      cancelledTrips: cancelled.length,
      totalRevenue,
      averageRevenue: completed.length > 0 ? totalRevenue / completed.length : 0,
      totalDistance,
      averageDistance: completed.length > 0 ? totalDistance / completed.length : 0,
      totalDuration,
      averageDuration: completed.length > 0 ? totalDuration / completed.length : 0,
      averageRating: averageRating || 0,
      completionRate,
      cancellationRate,
      typeDistribution,
      peakHour,
      hourlyData
    };
  }, [filteredTrips]);



  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Trip Analytics</h1>
          <p className="mt-2 text-gray-600">
            Comprehensive insights and performance metrics for trip management
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
            <option value="quarter">Last 3 Months</option>
            <option value="year">Last Year</option>
            <option value="all">All Time</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <TripSummaryStats trips={filteredTrips} timeRange={timeRange} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trip Type Distribution */}
        <TripDistributionChart
          data={analytics.typeDistribution.map(type => ({
            key: type.type,
            label: type.type,
            count: type.count
          }))}
          title="Trip Type Distribution"
          type="type"
        />

        {/* Trip Status Distribution */}
        <TripDistributionChart
          data={[
            { key: TRIP_STATUS.COMPLETED, label: 'Completed', count: analytics.completedTrips },
            { key: TRIP_STATUS.CANCELLED, label: 'Cancelled', count: analytics.cancelledTrips },
            { key: TRIP_STATUS.ONGOING, label: 'Ongoing', count: filteredTrips.filter(t => t.status === TRIP_STATUS.ONGOING).length },
            { key: TRIP_STATUS.ASSIGNED, label: 'Assigned', count: filteredTrips.filter(t => t.status === TRIP_STATUS.ASSIGNED).length },
            { key: TRIP_STATUS.REQUESTED, label: 'Requested', count: filteredTrips.filter(t => t.status === TRIP_STATUS.REQUESTED).length }
          ].filter(item => item.count > 0)}
          title="Trip Status Distribution"
          type="status"
        />

        {/* Peak Hours Timeline */}
        <TripTimelineChart
          data={analytics.hourlyData
            .filter(hour => hour.count > 0)
            .sort((a, b) => b.count - a.count)
            .slice(0, 12)
            .map(hour => ({
              period: hour.hour,
              label: `${hour.hour}:00`,
              count: hour.count
            }))}
          title="Peak Hours Analysis"
          period="hourly"
        />
      </div>

      {/* Performance Insights */}
      <TripPerformanceInsights trips={filteredTrips} />
    </div>
  );
}
