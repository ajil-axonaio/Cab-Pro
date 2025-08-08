import { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  Star,
  MessageSquare,
  Filter,
  Search,
  TrendingUp,
  Users,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button/Button';
import { TRIP_STATUS } from '../../store/tripSlice';

export function TripRatingsPage() {
  const trips = useSelector(state => state.trips.trips);
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  // Filter trips with ratings
  const ratedTrips = useMemo(() => {
    let filtered = trips.filter(trip => 
      trip.status === TRIP_STATUS.COMPLETED && trip.rating?.passenger
    );

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(trip =>
        trip.passenger.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.driver?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Rating filter
    if (ratingFilter !== 'all') {
      const rating = parseInt(ratingFilter);
      filtered = filtered.filter(trip => trip.rating.passenger === rating);
    }

    // Sort
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
        break;
      case 'rating-high':
        filtered.sort((a, b) => b.rating.passenger - a.rating.passenger);
        break;
      case 'rating-low':
        filtered.sort((a, b) => a.rating.passenger - b.rating.passenger);
        break;
      default:
        break;
    }

    return filtered;
  }, [trips, searchTerm, ratingFilter, sortBy]);

  // Calculate rating statistics
  const ratingStats = useMemo(() => {
    const allRatedTrips = trips.filter(trip => 
      trip.status === TRIP_STATUS.COMPLETED && trip.rating?.passenger
    );

    if (allRatedTrips.length === 0) {
      return {
        averageRating: 0,
        totalRatings: 0,
        distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
        positivePercentage: 0
      };
    }

    const totalRating = allRatedTrips.reduce((sum, trip) => sum + trip.rating.passenger, 0);
    const averageRating = totalRating / allRatedTrips.length;

    const distribution = allRatedTrips.reduce((acc, trip) => {
      acc[trip.rating.passenger] = (acc[trip.rating.passenger] || 0) + 1;
      return acc;
    }, {});

    const positiveRatings = allRatedTrips.filter(trip => trip.rating.passenger >= 4).length;
    const positivePercentage = (positiveRatings / allRatedTrips.length) * 100;

    return {
      averageRating,
      totalRatings: allRatedTrips.length,
      distribution,
      positivePercentage
    };
  }, [trips]);

  const StarRating = ({ rating, size = 'sm' }) => {
    const sizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6'
    };

    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${sizeClasses[size]} ${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const RatingCard = ({ trip }) => {
    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    };

    const getRatingColor = (rating) => {
      if (rating >= 4) return 'text-green-600';
      if (rating >= 3) return 'text-yellow-600';
      return 'text-red-600';
    };

    return (
      <Card className="p-6 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{trip.passenger.name}</h3>
              <p className="text-sm text-gray-500">Trip #{trip.id.slice(-6)}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-1">
              <StarRating rating={trip.rating.passenger} />
              <span className={`font-semibold ${getRatingColor(trip.rating.passenger)}`}>
                {trip.rating.passenger}.0
              </span>
            </div>
            <p className="text-xs text-gray-500">{formatDate(trip.completedAt)}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Driver:</span>
            <span className="font-medium text-gray-900">{trip.driver?.name || 'N/A'}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Route:</span>
            <span className="font-medium text-gray-900 text-right">
              {trip.pickup.name} → {trip.dropoff.name}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Fare:</span>
            <span className="font-medium text-gray-900">${trip.fare.total}</span>
          </div>
        </div>

        {trip.notes && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <div className="flex items-start space-x-2">
              <MessageSquare className="w-4 h-4 text-gray-400 mt-0.5" />
              <p className="text-sm text-gray-700">{trip.notes}</p>
            </div>
          </div>
        )}
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Ratings & Reviews</h1>
          <p className="mt-2 text-gray-600">
            Customer feedback and rating analysis for service improvement
          </p>
        </div>
      </div>

      {/* Rating Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {ratingStats.averageRating.toFixed(1)}
          </div>
          <StarRating rating={Math.round(ratingStats.averageRating)} size="md" />
          <p className="text-sm text-gray-600 mt-2">Average Rating</p>
        </Card>

        <Card className="p-6 text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">
            {ratingStats.totalRatings}
          </div>
          <MessageSquare className="w-6 h-6 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Total Reviews</p>
        </Card>

        <Card className="p-6 text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">
            {ratingStats.positivePercentage.toFixed(1)}%
          </div>
          <ThumbsUp className="w-6 h-6 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Positive (4-5★)</p>
        </Card>

        <Card className="p-6 text-center">
          <div className="text-3xl font-bold text-amber-600 mb-2">
            {((100 - ratingStats.positivePercentage)).toFixed(1)}%
          </div>
          <ThumbsDown className="w-6 h-6 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Needs Improvement</p>
        </Card>
      </div>

      {/* Rating Distribution */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Rating Distribution</h3>
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = ratingStats.distribution[rating] || 0;
            const percentage = ratingStats.totalRatings > 0 ? (count / ratingStats.totalRatings) * 100 : 0;
            
            return (
              <div key={rating} className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 w-16">
                  <span className="text-sm font-medium">{rating}</span>
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-600 w-16 text-right">
                  {count} ({percentage.toFixed(1)}%)
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by passenger, driver, or trip ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>

          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="recent">Most Recent</option>
              <option value="rating-high">Highest Rating</option>
              <option value="rating-low">Lowest Rating</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {ratedTrips.length} reviews
          </div>
          {(searchTerm || ratingFilter !== 'all') && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchTerm('');
                setRatingFilter('all');
              }}
            >
              Clear Filters
            </Button>
          )}
        </div>
      </Card>

      {/* Reviews List */}
      {ratedTrips.length === 0 ? (
        <Card className="p-12 text-center">
          <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews found</h3>
          <p className="text-gray-500">
            {searchTerm || ratingFilter !== 'all' 
              ? 'Try adjusting your filters to see more reviews.'
              : 'Reviews will appear here once trips are completed and rated.'
            }
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {ratedTrips.map((trip) => (
            <RatingCard key={trip.id} trip={trip} />
          ))}
        </div>
      )}
    </div>
  );
}
