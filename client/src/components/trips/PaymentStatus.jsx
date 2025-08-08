import React from 'react';
import {
  CreditCard,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  IndianRupee,
  RefreshCw,
  Shield
} from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button/Button';
import { Card } from '../ui/Card';

/**
 * PaymentStatusIndicator Component
 * 
 * A component for displaying payment status with appropriate styling and icons
 */
export function PaymentStatusIndicator({ 
  status, 
  amount, 
  method = 'card',
  size = 'md',
  showAmount = true,
  className = '' 
}) {
  const getStatusConfig = (status) => {
    const configs = {
      'completed': {
        variant: 'success',
        label: 'Paid',
        icon: CheckCircle,
        description: 'Payment completed successfully'
      },
      'pending': {
        variant: 'warning',
        label: 'Pending',
        icon: Clock,
        description: 'Payment is being processed'
      },
      'failed': {
        variant: 'danger',
        label: 'Failed',
        icon: XCircle,
        description: 'Payment failed'
      },
      'refunded': {
        variant: 'info',
        label: 'Refunded',
        icon: RefreshCw,
        description: 'Payment has been refunded'
      },
      'disputed': {
        variant: 'warning',
        label: 'Disputed',
        icon: AlertTriangle,
        description: 'Payment is under dispute'
      }
    };

    return configs[status] || {
      variant: 'secondary',
      label: status || 'Unknown',
      icon: CreditCard,
      description: 'Unknown payment status'
    };
  };

  const getMethodIcon = (method) => {
    switch (method.toLowerCase()) {
      case 'card':
      case 'credit_card':
      case 'debit_card':
        return CreditCard;
      case 'cash':
        return IndianRupee;
      default:
        return CreditCard;
    }
  };

  const config = getStatusConfig(status);
  const MethodIcon = getMethodIcon(method);
  const StatusIcon = config.icon;

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="flex items-center space-x-1">
        <MethodIcon className="w-4 h-4 text-gray-400" />
        <StatusIcon className={`w-4 h-4 ${
          config.variant === 'success' ? 'text-green-600' :
          config.variant === 'warning' ? 'text-yellow-600' :
          config.variant === 'danger' ? 'text-red-600' :
          config.variant === 'info' ? 'text-blue-600' :
          'text-gray-600'
        }`} />
      </div>
      
      <Badge variant={config.variant} size={size} title={config.description}>
        {config.label}
      </Badge>
      
      {showAmount && amount && (
        <span className="text-sm font-medium text-gray-900">
          ${amount.toFixed(2)}
        </span>
      )}
    </div>
  );
}

/**
 * PaymentDetails Component
 * 
 * A comprehensive payment details display with breakdown and status
 */
export function PaymentDetails({ 
  payment, 
  fare, 
  onRetryPayment,
  onRefundPayment,
  className = '' 
}) {
  const getStatusActions = (status) => {
    switch (status) {
      case 'failed':
        return [
          {
            label: 'Retry Payment',
            variant: 'primary',
            onClick: onRetryPayment,
            icon: RefreshCw
          }
        ];
      case 'completed':
        return [
          {
            label: 'Refund',
            variant: 'outline',
            onClick: onRefundPayment,
            icon: RefreshCw
          }
        ];
      default:
        return [];
    }
  };

  const actions = getStatusActions(payment.status);

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center space-x-2 mb-4">
        <CreditCard className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Payment Details</h3>
      </div>

      {/* Payment Status */}
      <div className="flex items-center justify-between mb-6">
        <PaymentStatusIndicator
          status={payment.status}
          amount={fare.total}
          method={payment.method}
          showAmount={false}
        />
        <span className="text-xl font-bold text-gray-900">
          ${fare.total.toFixed(2)}
        </span>
      </div>

      {/* Payment Method */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-2">
          <CreditCard className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-700">Payment Method</span>
        </div>
        <p className="text-sm text-gray-900 capitalize">
          {payment.method.replace('_', ' ')}
          {payment.last4 && ` ending in ${payment.last4}`}
        </p>
      </div>

      {/* Fare Breakdown */}
      <div className="space-y-3 mb-6">
        <h4 className="text-sm font-medium text-gray-900">Fare Breakdown</h4>
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Base fare</span>
            <span className="text-sm text-gray-900">${fare.base.toFixed(2)}</span>
          </div>
          
          {fare.surge > 1 && (
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">
                Surge pricing ({fare.surge}x)
              </span>
              <span className="text-sm text-orange-600">
                +${((fare.total - fare.base) * (fare.surge - 1)).toFixed(2)}
              </span>
            </div>
          )}
          
          {fare.discount && (
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Discount</span>
              <span className="text-sm text-green-600">
                -${fare.discount.toFixed(2)}
              </span>
            </div>
          )}
          
          {fare.tip && (
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Tip</span>
              <span className="text-sm text-gray-900">
                +${fare.tip.toFixed(2)}
              </span>
            </div>
          )}
        </div>
        
        <div className="border-t border-gray-200 pt-2">
          <div className="flex justify-between">
            <span className="text-base font-semibold text-gray-900">Total</span>
            <span className="text-base font-bold text-gray-900">
              ${fare.total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Transaction Details */}
      {payment.transactionId && (
        <div className="mb-6 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Transaction ID</span>
          </div>
          <p className="text-xs text-gray-600 font-mono">
            {payment.transactionId}
          </p>
        </div>
      )}

      {/* Payment Timestamps */}
      <div className="space-y-2 mb-6">
        {payment.processedAt && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Processed</span>
            <span className="text-gray-900">
              {new Date(payment.processedAt).toLocaleString()}
            </span>
          </div>
        )}
        
        {payment.refundedAt && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Refunded</span>
            <span className="text-gray-900">
              {new Date(payment.refundedAt).toLocaleString()}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      {actions.length > 0 && (
        <div className="flex space-x-2">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant}
              size="sm"
              onClick={action.onClick}
              className="flex items-center space-x-1"
            >
              <action.icon className="w-4 h-4" />
              <span>{action.label}</span>
            </Button>
          ))}
        </div>
      )}

      {/* Error Message */}
      {payment.status === 'failed' && payment.errorMessage && (
        <div className="mt-4 p-3 bg-red-50 rounded-lg">
          <div className="flex items-start space-x-2">
            <XCircle className="w-4 h-4 text-red-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-800">Payment Failed</p>
              <p className="text-sm text-red-700">{payment.errorMessage}</p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}

/**
 * PaymentSummary Component
 * 
 * A compact payment summary for use in lists or cards
 */
export function PaymentSummary({ 
  payment, 
  fare, 
  showDetails = false,
  className = '' 
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between">
        <PaymentStatusIndicator
          status={payment.status}
          method={payment.method}
          showAmount={false}
          size="sm"
        />
        <span className="text-lg font-semibold text-gray-900">
          ${fare.total.toFixed(2)}
        </span>
      </div>
      
      {showDetails && (
        <div className="text-xs text-gray-500 space-y-1">
          {payment.method && (
            <p>Payment: {payment.method.replace('_', ' ')}</p>
          )}
          {payment.processedAt && (
            <p>Processed: {new Date(payment.processedAt).toLocaleDateString()}</p>
          )}
          {fare.surge > 1 && (
            <p className="text-orange-600">Surge: {fare.surge}x</p>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * PaymentStatusBadge Component
 * 
 * A simple badge for payment status
 */
export function PaymentStatusBadge({ status, className = '' }) {
  const getVariant = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'pending': return 'warning';
      case 'failed': return 'danger';
      case 'refunded': return 'info';
      case 'disputed': return 'warning';
      default: return 'secondary';
    }
  };

  const getLabel = (status) => {
    switch (status) {
      case 'completed': return 'Paid';
      case 'pending': return 'Pending';
      case 'failed': return 'Failed';
      case 'refunded': return 'Refunded';
      case 'disputed': return 'Disputed';
      default: return status || 'Unknown';
    }
  };

  return (
    <Badge variant={getVariant(status)} className={className}>
      {getLabel(status)}
    </Badge>
  );
}
