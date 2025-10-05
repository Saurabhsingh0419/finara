import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const RecentTransactions = ({ transactions, onFilterChange }) => {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('all');

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(Math.abs(amount));
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getTransactionIcon = (category) => {
    const iconMap = {
      'food': 'UtensilsCrossed',
      'transport': 'Car',
      'shopping': 'ShoppingBag',
      'entertainment': 'Film',
      'utilities': 'Zap',
      'healthcare': 'Heart',
      'income': 'TrendingUp',
      'transfer': 'ArrowRightLeft',
      'investment': 'PieChart',
      'other': 'MoreHorizontal'
    };
    return iconMap?.[category] || 'MoreHorizontal';
  };

  const getCategoryColor = (category) => {
    const colorMap = {
      'food': 'bg-orange-500',
      'transport': 'bg-blue-500',
      'shopping': 'bg-purple-500',
      'entertainment': 'bg-pink-500',
      'utilities': 'bg-yellow-500',
      'healthcare': 'bg-red-500',
      'income': 'bg-green-500',
      'transfer': 'bg-gray-500',
      'investment': 'bg-indigo-500',
      'other': 'bg-slate-500'
    };
    return colorMap?.[category] || 'bg-slate-500';
  };

  const filterOptions = [
    { value: 'all', label: 'All Transactions' },
    { value: 'income', label: 'Income' },
    { value: 'expense', label: 'Expenses' },
    { value: 'transfer', label: 'Transfers' },
    { value: 'anomaly', label: 'Anomalies' }
  ];

  const handleFilterChange = (value) => {
    setSelectedFilter(value);
    onFilterChange(value);
  };

  const handleViewAll = () => {
    navigate('/transaction-management');
  };

  const handleTransactionClick = (transactionId) => {
    navigate('/transaction-management', { state: { selectedTransaction: transactionId } });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Recent Transactions</h2>
          <p className="text-sm text-muted-foreground">Last 30 days</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select
            options={filterOptions}
            value={selectedFilter}
            onChange={handleFilterChange}
            className="w-40"
          />
          <Button
            variant="outline"
            size="sm"
            iconName="ExternalLink"
            iconPosition="right"
            onClick={handleViewAll}
          >
            View All
          </Button>
        </div>
      </div>
      {/* Anomaly Alert */}
      {transactions?.some(t => t?.isAnomaly) && (
        <div className="mb-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-warning" />
            <div>
              <p className="text-sm font-medium text-warning">Spending Anomaly Detected</p>
              <p className="text-xs text-muted-foreground">
                Unusual spending pattern found in your recent transactions
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              iconName="ArrowRight"
              onClick={() => handleFilterChange('anomaly')}
            >
              Review
            </Button>
          </div>
        </div>
      )}
      {/* Transactions List */}
      <div className="space-y-3">
        {transactions?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Receipt" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No transactions found</p>
            <Button
              variant="outline"
              size="sm"
              iconName="Plus"
              iconPosition="left"
              className="mt-2"
              onClick={() => navigate('/transaction-management', { state: { action: 'add' } })}
            >
              Add Transaction
            </Button>
          </div>
        ) : (
          transactions?.map((transaction) => (
            <div
              key={transaction?.id}
              className={`p-4 border rounded-lg cursor-pointer hover:shadow-sm transition-all duration-200 ${
                transaction?.isAnomaly ? 'border-warning/50 bg-warning/5' : 'border-border hover:border-primary/50'
              }`}
              onClick={() => handleTransactionClick(transaction?.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getCategoryColor(transaction?.category)}`}>
                    <Icon name={getTransactionIcon(transaction?.category)} size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-foreground">{transaction?.description}</h4>
                      {transaction?.isAnomaly && (
                        <Icon name="AlertCircle" size={14} className="text-warning" />
                      )}
                      {transaction?.isRecurring && (
                        <Icon name="RotateCcw" size={14} className="text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <span>{transaction?.account}</span>
                      <span>•</span>
                      <span className="capitalize">{transaction?.category}</span>
                      <span>•</span>
                      <span>{formatDate(transaction?.date)}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction?.type === 'income' ? 'text-success' : 'text-foreground'
                  }`}>
                    {transaction?.type === 'income' ? '+' : '-'}{formatCurrency(transaction?.amount)}
                  </p>
                  {transaction?.isAnomaly && (
                    <p className="text-xs text-warning">Unusual amount</p>
                  )}
                </div>
              </div>

              {/* Transaction Tags */}
              {transaction?.tags && transaction?.tags?.length > 0 && (
                <div className="flex items-center space-x-2 mt-2">
                  {transaction?.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-xs text-muted-foreground rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            onClick={() => navigate('/transaction-management', { state: { action: 'add' } })}
            className="flex-1"
          >
            Add Transaction
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Camera"
            iconPosition="left"
            onClick={() => navigate('/transaction-management', { state: { action: 'scan' } })}
            className="flex-1"
          >
            Scan Receipt
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecentTransactions;