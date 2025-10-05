import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AccountCard = ({ account, isAddNew = false, onAddNew }) => {
  const navigate = useNavigate();

  if (isAddNew) {
    return (
      <div className="bg-card border-2 border-dashed border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-200 cursor-pointer group">
        <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
            <Icon name="Plus" size={32} className="text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Add New Account</h3>
          <p className="text-sm text-muted-foreground mb-4">Connect your bank account or add manually</p>
          <Button 
            variant="outline" 
            onClick={onAddNew}
            iconName="Plus"
            iconPosition="left"
            className="mt-2"
          >
            Add Account
          </Button>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const getAccountIcon = (type) => {
    switch (type) {
      case 'checking': return 'CreditCard';
      case 'savings': return 'PiggyBank';
      case 'investment': return 'TrendingUp';
      case 'credit': return 'CreditCard';
      default: return 'Wallet';
    }
  };

  const getBalanceColor = (balance) => {
    if (balance < 0) return 'text-error';
    if (balance < 1000) return 'text-warning';
    return 'text-success';
  };

  const handleCardClick = () => {
    navigate('/account-management', { state: { selectedAccount: account?.id } });
  };

  return (
    <div 
      className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all duration-200 cursor-pointer group"
      onClick={handleCardClick}
    >
      {/* Account Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={getAccountIcon(account?.type)} size={24} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
              {account?.name}
            </h3>
            <p className="text-sm text-muted-foreground capitalize">{account?.type} Account</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {account?.isDefault && (
            <div className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
              Default
            </div>
          )}
          <Icon name="ChevronRight" size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
      </div>
      {/* Balance */}
      <div className="mb-4">
        <p className="text-sm text-muted-foreground mb-1">Current Balance</p>
        <p className={`text-2xl font-bold ${getBalanceColor(account?.balance)}`}>
          {formatCurrency(account?.balance)}
        </p>
      </div>
      {/* Recent Activity */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-foreground">Recent Activity</p>
          <p className="text-xs text-muted-foreground">Last 7 days</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex-1 bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(Math.abs(account?.weeklyChange) / 1000 * 100, 100)}%` }}
            />
          </div>
          <p className={`text-sm font-medium ${account?.weeklyChange >= 0 ? 'text-success' : 'text-error'}`}>
            {account?.weeklyChange >= 0 ? '+' : ''}{formatCurrency(account?.weeklyChange)}
          </p>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="flex space-x-2">
        <Button 
          variant="outline" 
          size="sm" 
          iconName="ArrowUpRight"
          iconPosition="left"
          onClick={(e) => {
            e?.stopPropagation();
            navigate('/transaction-management', { state: { action: 'add', accountId: account?.id } });
          }}
          className="flex-1"
        >
          Transfer
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          iconName="MoreHorizontal"
          onClick={(e) => {
            e?.stopPropagation();
            // Handle more actions
          }}
        />
      </div>
      {/* Account Number (masked) */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground">
          ****{account?.accountNumber?.slice(-4) || '0000'}
        </p>
      </div>
    </div>
  );
};

export default AccountCard;