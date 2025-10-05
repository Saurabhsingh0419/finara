import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AccountTable = ({ 
  accounts, 
  onEditAccount, 
  onDeleteAccount, 
  onSetDefaultAccount,
  searchTerm,
  sortConfig,
  onSort 
}) => {
  const [selectedAccounts, setSelectedAccounts] = useState([]);

  // Filter and sort accounts
  const filteredAndSortedAccounts = useMemo(() => {
    let filtered = accounts?.filter(account =>
      account?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      account?.type?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      account?.institution?.toLowerCase()?.includes(searchTerm?.toLowerCase())
    );

    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        let aValue = a?.[sortConfig?.key];
        let bValue = b?.[sortConfig?.key];

        if (sortConfig?.key === 'balance') {
          aValue = parseFloat(aValue);
          bValue = parseFloat(bValue);
        } else if (sortConfig?.key === 'lastUpdated') {
          aValue = new Date(aValue);
          bValue = new Date(bValue);
        } else {
          aValue = aValue?.toString()?.toLowerCase();
          bValue = bValue?.toString()?.toLowerCase();
        }

        if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [accounts, searchTerm, sortConfig]);

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedAccounts(filteredAndSortedAccounts?.map(account => account?.id));
    } else {
      setSelectedAccounts([]);
    }
  };

  const handleSelectAccount = (accountId, checked) => {
    if (checked) {
      setSelectedAccounts(prev => [...prev, accountId]);
    } else {
      setSelectedAccounts(prev => prev?.filter(id => id !== accountId));
    }
  };

  const handleBulkDelete = () => {
    if (selectedAccounts?.length > 0) {
      const accountsToDelete = selectedAccounts?.map(id => 
        accounts?.find(account => account?.id === id)
      );
      
      if (window.confirm(`Are you sure you want to delete ${selectedAccounts?.length} account(s)? This action cannot be undone.`)) {
        accountsToDelete?.forEach(account => onDeleteAccount(account?.id));
        setSelectedAccounts([]);
      }
    }
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig?.key !== columnKey) {
      return <Icon name="ArrowUpDown" size={16} className="text-muted-foreground" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={16} className="text-foreground" />
      : <Icon name="ArrowDown" size={16} className="text-foreground" />;
  };

  const getAccountTypeIcon = (type) => {
    const icons = {
      'checking': 'CreditCard',
      'savings': 'PiggyBank',
      'credit': 'CreditCard',
      'investment': 'TrendingUp'
    };
    return icons?.[type?.toLowerCase()] || 'Wallet';
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'active': { color: 'text-success bg-success/10', label: 'Active' },
      'inactive': { color: 'text-muted-foreground bg-muted', label: 'Inactive' },
      'closed': { color: 'text-destructive bg-destructive/10', label: 'Closed' }
    };
    
    const config = statusConfig?.[status?.toLowerCase()] || statusConfig?.active;
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      {/* Table Header with Bulk Actions */}
      {selectedAccounts?.length > 0 && (
        <div className="px-6 py-4 border-b border-border bg-muted/50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">
              {selectedAccounts?.length} account(s) selected
            </span>
            <Button
              variant="destructive"
              size="sm"
              iconName="Trash2"
              iconPosition="left"
              onClick={handleBulkDelete}
            >
              Delete Selected
            </Button>
          </div>
        </div>
      )}
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30">
            <tr>
              <th className="w-12 px-6 py-4 text-left">
                <input
                  type="checkbox"
                  checked={selectedAccounts?.length === filteredAndSortedAccounts?.length && filteredAndSortedAccounts?.length > 0}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                  className="rounded border-border focus:ring-2 focus:ring-primary"
                />
              </th>
              <th 
                className="px-6 py-4 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => onSort('name')}
              >
                <div className="flex items-center space-x-2">
                  <span>Account</span>
                  {getSortIcon('name')}
                </div>
              </th>
              <th 
                className="px-6 py-4 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => onSort('type')}
              >
                <div className="flex items-center space-x-2">
                  <span>Type</span>
                  {getSortIcon('type')}
                </div>
              </th>
              <th 
                className="px-6 py-4 text-right text-sm font-medium text-foreground cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => onSort('balance')}
              >
                <div className="flex items-center justify-end space-x-2">
                  <span>Balance</span>
                  {getSortIcon('balance')}
                </div>
              </th>
              <th 
                className="px-6 py-4 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => onSort('status')}
              >
                <div className="flex items-center space-x-2">
                  <span>Status</span>
                  {getSortIcon('status')}
                </div>
              </th>
              <th 
                className="px-6 py-4 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => onSort('lastUpdated')}
              >
                <div className="flex items-center space-x-2">
                  <span>Last Updated</span>
                  {getSortIcon('lastUpdated')}
                </div>
              </th>
              <th className="px-6 py-4 text-right text-sm font-medium text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredAndSortedAccounts?.map((account) => (
              <tr 
                key={account?.id} 
                className="hover:bg-muted/30 transition-colors"
              >
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedAccounts?.includes(account?.id)}
                    onChange={(e) => handleSelectAccount(account?.id, e?.target?.checked)}
                    className="rounded border-border focus:ring-2 focus:ring-primary"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon 
                        name={getAccountTypeIcon(account?.type)} 
                        size={20} 
                        className="text-primary" 
                      />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-foreground">{account?.name}</span>
                        {account?.isDefault && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-accent/10 text-accent">
                            <Icon name="Star" size={12} className="mr-1" />
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{account?.institution}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-foreground capitalize">{account?.type}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`font-mono text-sm font-medium ${
                    account?.balance >= 0 ? 'text-success' : 'text-destructive'
                  }`}>
                    {formatCurrency(account?.balance)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {getStatusBadge(account?.status)}
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-muted-foreground">
                    {formatDate(account?.lastUpdated)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end space-x-2">
                    {!account?.isDefault && (
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Star"
                        onClick={() => onSetDefaultAccount(account?.id)}
                        className="text-muted-foreground hover:text-accent"
                      />
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Edit"
                      onClick={() => onEditAccount(account)}
                      className="text-muted-foreground hover:text-foreground"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Trash2"
                      onClick={() => onDeleteAccount(account?.id)}
                      className="text-muted-foreground hover:text-destructive"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Empty State */}
      {filteredAndSortedAccounts?.length === 0 && (
        <div className="px-6 py-12 text-center">
          <Icon name="Wallet" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No accounts found</h3>
          <p className="text-muted-foreground">
            {searchTerm ? 'Try adjusting your search criteria.' : 'Get started by creating your first account.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default AccountTable;