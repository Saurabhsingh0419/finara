import React from 'react';
import Icon from '../../../components/AppIcon';

const AccountStats = ({ accounts }) => {
  // Calculate statistics
  const totalAccounts = accounts?.length;
  const activeAccounts = accounts?.filter(account => account?.status === 'active')?.length;
  const totalBalance = accounts?.reduce((sum, account) => sum + account?.balance, 0);
  const averageBalance = totalAccounts > 0 ? totalBalance / totalAccounts : 0;

  // Account type breakdown
  const accountTypeBreakdown = accounts?.reduce((breakdown, account) => {
    breakdown[account.type] = (breakdown?.[account?.type] || 0) + 1;
    return breakdown;
  }, {});

  // Balance by type
  const balanceByType = accounts?.reduce((breakdown, account) => {
    breakdown[account.type] = (breakdown?.[account?.type] || 0) + account?.balance;
    return breakdown;
  }, {});

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const getTypeIcon = (type) => {
    const icons = {
      'checking': 'CreditCard',
      'savings': 'PiggyBank',
      'credit': 'CreditCard',
      'investment': 'TrendingUp'
    };
    return icons?.[type] || 'Wallet';
  };

  const getTypeColor = (type) => {
    const colors = {
      'checking': 'text-blue-600 bg-blue-50',
      'savings': 'text-green-600 bg-green-50',
      'credit': 'text-orange-600 bg-orange-50',
      'investment': 'text-purple-600 bg-purple-50'
    };
    return colors?.[type] || 'text-gray-600 bg-gray-50';
  };

  const stats = [
    {
      label: 'Total Accounts',
      value: totalAccounts,
      icon: 'Wallet',
      color: 'text-primary bg-primary/10'
    },
    {
      label: 'Active Accounts',
      value: activeAccounts,
      icon: 'CheckCircle',
      color: 'text-success bg-success/10'
    },
    {
      label: 'Total Balance',
      value: formatCurrency(totalBalance),
      icon: 'DollarSign',
      color: 'text-accent bg-accent/10'
    },
    {
      label: 'Average Balance',
      value: formatCurrency(averageBalance),
      icon: 'TrendingUp',
      color: 'text-warning bg-warning/10'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats?.map((stat, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4 shadow-sm">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat?.color}`}>
                <Icon name={stat?.icon} size={20} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat?.label}</p>
                <p className="text-lg font-semibold text-foreground">{stat?.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Account Type Breakdown */}
      {Object.keys(accountTypeBreakdown)?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">Account Breakdown</h3>
          <div className="space-y-4">
            {Object.entries(accountTypeBreakdown)?.map(([type, count]) => (
              <div key={type} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getTypeColor(type)}`}>
                    <Icon name={getTypeIcon(type)} size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground capitalize">{type}</p>
                    <p className="text-xs text-muted-foreground">
                      {count} account{count !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    {formatCurrency(balanceByType?.[type] || 0)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {((balanceByType?.[type] || 0) / totalBalance * 100)?.toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <button className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors text-left">
            <Icon name="Plus" size={20} className="text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">Add Account</p>
              <p className="text-xs text-muted-foreground">Create new account</p>
            </div>
          </button>
          
          <button className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors text-left">
            <Icon name="ArrowRightLeft" size={20} className="text-accent" />
            <div>
              <p className="text-sm font-medium text-foreground">Transfer</p>
              <p className="text-xs text-muted-foreground">Between accounts</p>
            </div>
          </button>
          
          <button className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors text-left">
            <Icon name="Download" size={20} className="text-success" />
            <div>
              <p className="text-sm font-medium text-foreground">Export</p>
              <p className="text-xs text-muted-foreground">Download data</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountStats;