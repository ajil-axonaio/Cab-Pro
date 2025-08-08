import React, { useState, useEffect } from 'react';
import {
  Calculator,
  IndianRupee,
  Clock,
  MapPin,
  TrendingUp,
  Info,
  AlertCircle
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button/Button';
import { TRIP_TYPE } from '../../store/tripSlice';

/**
 * FareCalculator Component
 * 
 * A comprehensive fare calculation component that estimates trip costs
 * based on distance, duration, trip type, and surge pricing.
 */
export function FareCalculator({ 
  distance = 0, 
  duration = 0, 
  tripType = TRIP_TYPE.STANDARD,
  surgeMultiplier = 1.0,
  onFareCalculated,
  className = '' 
}) {
  const [calculatedFare, setCalculatedFare] = useState(null);
  const [breakdown, setBreakdown] = useState(null);

  // Fare calculation logic
  useEffect(() => {
    if (distance > 0 && duration > 0) {
      const fare = calculateFare(distance, duration, tripType, surgeMultiplier);
      setCalculatedFare(fare);
      setBreakdown(fare.breakdown);
      onFareCalculated?.(fare);
    }
  }, [distance, duration, tripType, surgeMultiplier, onFareCalculated]);

  const calculateFare = (distance, duration, type, surge) => {
    // Base fare structure
    const baseFares = {
      [TRIP_TYPE.STANDARD]: { base: 3.50, perKm: 2.20, perMin: 0.35 },
      [TRIP_TYPE.PREMIUM]: { base: 5.00, perKm: 3.50, perMin: 0.50 },
      [TRIP_TYPE.SHARED]: { base: 2.50, perKm: 1.80, perMin: 0.25 },
      [TRIP_TYPE.SCHEDULED]: { base: 4.00, perKm: 2.40, perMin: 0.40 }
    };

    const rates = baseFares[type] || baseFares[TRIP_TYPE.STANDARD];
    
    // Calculate components
    const baseFare = rates.base;
    const distanceFare = distance * rates.perKm;
    const timeFare = duration * rates.perMin;
    const subtotal = baseFare + distanceFare + timeFare;
    
    // Apply surge pricing
    const surgeAmount = surge > 1 ? (subtotal * (surge - 1)) : 0;
    const total = subtotal + surgeAmount;

    // Service fee (2.5% of subtotal)
    const serviceFee = subtotal * 0.025;
    const finalTotal = total + serviceFee;

    return {
      base: baseFare,
      distance: distanceFare,
      time: timeFare,
      subtotal,
      surge: surgeAmount,
      serviceFee,
      total: finalTotal,
      surgeMultiplier: surge,
      breakdown: {
        baseFare: { amount: baseFare, description: 'Base fare' },
        distanceFare: { amount: distanceFare, description: `${distance} km × $${rates.perKm}/km` },
        timeFare: { amount: timeFare, description: `${duration} min × $${rates.perMin}/min` },
        surgeAmount: surge > 1 ? { amount: surgeAmount, description: `${surge}x surge pricing` } : null,
        serviceFee: { amount: serviceFee, description: 'Service fee (2.5%)' }
      }
    };
  };

  const getTripTypeInfo = (type) => {
    const info = {
      [TRIP_TYPE.STANDARD]: {
        name: 'Standard',
        description: 'Regular ride with standard pricing',
        color: 'bg-blue-100 text-blue-800'
      },
      [TRIP_TYPE.PREMIUM]: {
        name: 'Premium',
        description: 'Higher-end vehicles with premium service',
        color: 'bg-purple-100 text-purple-800'
      },
      [TRIP_TYPE.SHARED]: {
        name: 'Shared',
        description: 'Shared ride with reduced pricing',
        color: 'bg-green-100 text-green-800'
      },
      [TRIP_TYPE.SCHEDULED]: {
        name: 'Scheduled',
        description: 'Pre-scheduled ride with advance booking',
        color: 'bg-orange-100 text-orange-800'
      }
    };

    return info[type] || info[TRIP_TYPE.STANDARD];
  };

  const typeInfo = getTripTypeInfo(tripType);

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center space-x-2 mb-6">
        <Calculator className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Fare Calculator</h3>
      </div>

      {/* Trip Type */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Trip Type</span>
          <Badge className={typeInfo.color}>
            {typeInfo.name}
          </Badge>
        </div>
        <p className="text-xs text-gray-500">{typeInfo.description}</p>
      </div>

      {/* Trip Details */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center space-x-2">
          <MapPin className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Distance</p>
            <p className="text-sm font-medium text-gray-900">{distance} km</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Duration</p>
            <p className="text-sm font-medium text-gray-900">{duration} min</p>
          </div>
        </div>
      </div>

      {/* Surge Pricing Alert */}
      {surgeMultiplier > 1 && (
        <div className="flex items-start space-x-2 p-3 bg-orange-50 rounded-lg mb-6">
          <TrendingUp className="w-4 h-4 text-orange-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-orange-800">
              Surge Pricing Active
            </p>
            <p className="text-xs text-orange-700">
              Fares are {surgeMultiplier}x higher due to high demand
            </p>
          </div>
        </div>
      )}

      {/* Fare Breakdown */}
      {calculatedFare && breakdown && (
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-900">Fare Breakdown</h4>
          
          <div className="space-y-3">
            {Object.entries(breakdown).map(([key, item]) => {
              if (!item) return null;
              
              return (
                <div key={key} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">{item.description}</span>
                    {key === 'surgeAmount' && (
                      <AlertCircle className="w-3 h-3 text-orange-500" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    ${item.amount.toFixed(2)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Total */}
          <div className="border-t border-gray-200 pt-3">
            <div className="flex items-center justify-between">
              <span className="text-base font-semibold text-gray-900">Total Fare</span>
              <span className="text-xl font-bold text-blue-600">
                ${calculatedFare.total.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Additional Info */}
          <div className="flex items-start space-x-2 p-3 bg-blue-50 rounded-lg">
            <Info className="w-4 h-4 text-blue-600 mt-0.5" />
            <div>
              <p className="text-xs text-blue-800">
                This is an estimated fare. Final fare may vary based on actual route and traffic conditions.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* No calculation available */}
      {(!distance || !duration) && (
        <div className="text-center py-8">
          <Calculator className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-500">
            Enter distance and duration to calculate fare
          </p>
        </div>
      )}
    </Card>
  );
}

/**
 * FareComparison Component
 * 
 * Compares fares across different trip types
 */
export function FareComparison({ distance, duration, className = '' }) {
  const [comparisons, setComparisons] = useState([]);

  useEffect(() => {
    if (distance > 0 && duration > 0) {
      const types = [TRIP_TYPE.SHARED, TRIP_TYPE.STANDARD, TRIP_TYPE.PREMIUM, TRIP_TYPE.SCHEDULED];
      const results = types.map(type => {
        const calculator = new FareCalculator();
        const fare = calculator.calculateFare(distance, duration, type, 1.0);
        return {
          type,
          fare: fare.total,
          savings: type === TRIP_TYPE.SHARED ? 0 : fare.total - results[0]?.fare || 0
        };
      });
      setComparisons(results);
    }
  }, [distance, duration]);

  if (comparisons.length === 0) return null;

  return (
    <Card className={`p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Fare Comparison</h3>
      
      <div className="space-y-3">
        {comparisons.map((comparison, index) => {
          const typeInfo = getTripTypeInfo(comparison.type);
          const isLowest = index === 0;
          
          return (
            <div 
              key={comparison.type}
              className={`flex items-center justify-between p-3 rounded-lg border ${
                isLowest ? 'border-green-200 bg-green-50' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Badge className={typeInfo.color} size="sm">
                  {typeInfo.name}
                </Badge>
                {isLowest && (
                  <Badge variant="success" size="sm">
                    Best Value
                  </Badge>
                )}
              </div>
              
              <div className="text-right">
                <p className="text-lg font-semibold text-gray-900">
                  ${comparison.fare.toFixed(2)}
                </p>
                {comparison.savings > 0 && (
                  <p className="text-xs text-gray-500">
                    +${comparison.savings.toFixed(2)} vs Shared
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

/**
 * SurgePricingIndicator Component
 * 
 * Shows current surge pricing status
 */
export function SurgePricingIndicator({ 
  surgeMultiplier = 1.0, 
  area = 'Current Area',
  className = '' 
}) {
  const getSurgeLevel = (multiplier) => {
    if (multiplier >= 2.5) return { level: 'Very High', color: 'bg-red-500', textColor: 'text-red-700' };
    if (multiplier >= 2.0) return { level: 'High', color: 'bg-orange-500', textColor: 'text-orange-700' };
    if (multiplier >= 1.5) return { level: 'Moderate', color: 'bg-yellow-500', textColor: 'text-yellow-700' };
    if (multiplier > 1.0) return { level: 'Low', color: 'bg-blue-500', textColor: 'text-blue-700' };
    return { level: 'Normal', color: 'bg-green-500', textColor: 'text-green-700' };
  };

  const surge = getSurgeLevel(surgeMultiplier);

  return (
    <div className={`flex items-center space-x-3 p-4 bg-gray-50 rounded-lg ${className}`}>
      <div className={`w-3 h-3 rounded-full ${surge.color}`}></div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{area}</p>
        <p className={`text-xs ${surge.textColor}`}>
          {surge.level} demand • {surgeMultiplier}x pricing
        </p>
      </div>
      <div className="text-right">
        <p className="text-lg font-bold text-gray-900">{surgeMultiplier}x</p>
      </div>
    </div>
  );
}
