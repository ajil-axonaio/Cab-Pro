import React, { useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  BarChart,
  PieChart,
  Calendar,
  Clock,
  IndianRupee,
  MapPin,
  Users,
  Star
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { TRIP_STATUS, TRIP_TYPE } from '../../store/tripSlice';

/**
 * TripMetricsCard Component
 * 
 * A reusable card for displaying trip metrics with trend indicators
 */
export function TripMetricsCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  color = 'bg-blue-500',
  format = 'number',
  period = 'vs last period',
  className = '' 
}) {
  const formatValue = (val) => {
    switch (format) {
      case 'currency':
        return `$${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      case 'percentage':
        return `${val.toFixed(1)}%`;
      case 'rating':
        return val.toFixed(1);
      case 'time':
        return `${Math.round(val)} min`;
      case 'distance':
        return `${val.toFixed(1)} km`;
      default:
        return val.toLocaleString();
    }
  };

  const isPositive = change >= 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mb-2">
            {formatValue(value)}
          </p>
          {change !== undefined && (
            <div className={`flex items-center space-x-1 text-sm ${
              isPositive ? 'text-green-600' : 'text-red-600'
            }`}>
              <TrendIcon className="w-4 h-4" />
              <span>{Math.abs(change).toFixed(1)}% {period}</span>
            </div>
          )}
        </div>
        <div className={`p-4 rounded-xl ${color}`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
    </Card>
  );
}

/**
 * TripDistributionChart Component
 * 
 * A simple chart showing trip distribution by status or type
 */
export function TripDistributionChart({ 
  data, 
  title, 
  type = 'status',
  className = '' 
}) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  const getColor = (key, index) => {
    if (type === 'status') {
      const colors = {
        [TRIP_STATUS.COMPLETED]: 'bg-green-500',
        [TRIP_STATUS.CANCELLED]: 'bg-red-500',
        [TRIP_STATUS.ONGOING]: 'bg-blue-500',
        [TRIP_STATUS.ASSIGNED]: 'bg-yellow-500',
        [TRIP_STATUS.REQUESTED]: 'bg-gray-500'
      };
      return colors[key] || 'bg-gray-400';
    }
    
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500'];
    return colors[index % colors.length];
  };

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center space-x-2 mb-6">
        <PieChart className="w-5 h-5 text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>

      <div className="space-y-4">
        {data.map((item, index) => {
          const percentage = total > 0 ? (item.count / total) * 100 : 0;
          
          return (
            <div key={item.key || item.type} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${getColor(item.key || item.type, index)}`}></div>
                  <span className="text-sm font-medium text-gray-900">
                    {item.label || item.type}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-gray-900">{item.count}</span>
                  <span className="text-xs text-gray-500 ml-2">
                    ({percentage.toFixed(1)}%)
                  </span>
                </div>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${getColor(item.key || item.type, index)}`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

/**
 * TripTimelineChart Component
 * 
 * A simple timeline chart showing trip activity over time
 */
export function TripTimelineChart({ 
  data, 
  title = "Trip Activity Timeline",
  period = 'hourly',
  className = '' 
}) {
  const maxValue = Math.max(...data.map(item => item.count));

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center space-x-2 mb-6">
        <BarChart className="w-5 h-5 text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>

      <div className="space-y-3">
        {data.map((item, index) => {
          const percentage = maxValue > 0 ? (item.count / maxValue) * 100 : 0;
          
          return (
            <div key={item.period || index} className="flex items-center space-x-3">
              <div className="w-16 text-xs text-gray-500 text-right">
                {item.label || item.period}
              </div>
              
              <div className="flex-1 bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
              
              <div className="w-12 text-xs text-gray-600 text-right">
                {item.count}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

/**
 * TripPerformanceInsights Component
 * 
 * Shows key insights and recommendations based on trip data
 */
export function TripPerformanceInsights({ trips, className = '' }) {
  const insights = useMemo(() => {
    const completed = trips.filter(trip => trip.status === TRIP_STATUS.COMPLETED);
    const cancelled = trips.filter(trip => trip.status === TRIP_STATUS.CANCELLED);
    
    const insights = [];

    // Cancellation rate insight
    const cancellationRate = trips.length > 0 ? (cancelled.length / trips.length) * 100 : 0;
    if (cancellationRate > 15) {
      insights.push({
        type: 'warning',
        title: 'High Cancellation Rate',
        description: `${cancellationRate.toFixed(1)}% of trips are being cancelled. Consider reviewing driver assignment and customer communication.`,
        icon: TrendingDown,
        color: 'text-orange-600'
      });
    }

    // Peak hours insight
    const hourlyData = Array.from({ length: 24 }, (_, hour) => {
      const tripsInHour = trips.filter(trip => {
        const tripHour = new Date(trip.requestedAt).getHours();
        return tripHour === hour;
      });
      return { hour, count: tripsInHour.length };
    });

    const peakHour = hourlyData.reduce((peak, current) => 
      current.count > peak.count ? current : peak, hourlyData[0]);

    if (peakHour.count > 0) {
      insights.push({
        type: 'info',
        title: 'Peak Activity Hour',
        description: `Most trips occur at ${peakHour.hour}:00 with ${peakHour.count} trips. Ensure adequate driver availability during this time.`,
        icon: Clock,
        color: 'text-blue-600'
      });
    }

    // Revenue insight
    const totalRevenue = completed.reduce((sum, trip) => sum + trip.fare.total, 0);
    const averageRevenue = completed.length > 0 ? totalRevenue / completed.length : 0;
    
    if (averageRevenue > 0) {
      insights.push({
        type: 'success',
        title: 'Revenue Performance',
        description: `Average trip value is $${averageRevenue.toFixed(2)}. Total revenue from completed trips: $${totalRevenue.toFixed(2)}.`,
        icon: IndianRupee,
        color: 'text-green-600'
      });
    }

    // Rating insight
    const ratedTrips = completed.filter(trip => trip.rating?.passenger);
    if (ratedTrips.length > 0) {
      const averageRating = ratedTrips.reduce((sum, trip) => sum + trip.rating.passenger, 0) / ratedTrips.length;
      
      if (averageRating >= 4.5) {
        insights.push({
          type: 'success',
          title: 'Excellent Service Rating',
          description: `Average customer rating is ${averageRating.toFixed(1)}/5.0. Keep up the excellent service quality!`,
          icon: Star,
          color: 'text-green-600'
        });
      } else if (averageRating < 3.5) {
        insights.push({
          type: 'warning',
          title: 'Service Quality Concern',
          description: `Average rating is ${averageRating.toFixed(1)}/5.0. Consider reviewing service quality and driver training.`,
          icon: Star,
          color: 'text-orange-600'
        });
      }
    }

    return insights;
  }, [trips]);

  if (insights.length === 0) {
    return null;
  }

  return (
    <Card className={`p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Insights</h3>
      
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
            <insight.icon className={`w-5 h-5 mt-0.5 ${insight.color}`} />
            <div className="flex-1">
              <h4 className="text-sm font-medium text-gray-900 mb-1">
                {insight.title}
              </h4>
              <p className="text-sm text-gray-600">
                {insight.description}
              </p>
            </div>
            <Badge 
              variant={insight.type === 'warning' ? 'warning' : insight.type === 'success' ? 'success' : 'info'}
              size="sm"
            >
              {insight.type}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}

/**
 * TripSummaryStats Component
 * 
 * A comprehensive summary of trip statistics
 */
export function TripSummaryStats({ trips, timeRange = 'all', className = '' }) {
  const stats = useMemo(() => {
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
      ratingCount: ratedTrips.length
    };
  }, [trips]);

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${className}`}>
      <TripMetricsCard
        title="Total Trips"
        value={stats.totalTrips}
        icon={MapPin}
        color="bg-blue-500"
      />
      
      <TripMetricsCard
        title="Completion Rate"
        value={stats.completionRate}
        format="percentage"
        icon={TrendingUp}
        color="bg-green-500"
      />
      
      <TripMetricsCard
        title="Total Revenue"
        value={stats.totalRevenue}
        format="currency"
        icon={IndianRupee}
        color="bg-purple-500"
      />
      
      <TripMetricsCard
        title="Average Rating"
        value={stats.averageRating}
        format="rating"
        icon={Star}
        color="bg-yellow-500"
      />
      
      <TripMetricsCard
        title="Average Trip Value"
        value={stats.averageRevenue}
        format="currency"
        icon={IndianRupee}
        color="bg-indigo-500"
      />
      
      <TripMetricsCard
        title="Average Distance"
        value={stats.averageDistance}
        format="distance"
        icon={MapPin}
        color="bg-cyan-500"
      />
      
      <TripMetricsCard
        title="Average Duration"
        value={stats.averageDuration}
        format="time"
        icon={Clock}
        color="bg-pink-500"
      />
      
      <TripMetricsCard
        title="Active Trips"
        value={stats.ongoingTrips}
        icon={Users}
        color="bg-orange-500"
      />
    </div>
  );
}
