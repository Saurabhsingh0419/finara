import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const TransactionTable = ({ 
  transactions = [], 
  onEdit, 
  onDelete, 
  onDuplicate,
  onBulkDelete,
  onBulkCategorize 
}) => {
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [selectedTransactions, setSelectedTransactions] = useState(new Set());
  const [expandedRow, setExpandedRow] = useState(null);

  // Mock transaction data
  const mockTransactions = [
    {
      id: 'txn-001',
      date: '2025-01-03',
      description: 'Whole Foods Market',
      category: 'food',
      amount: -87.45,
      type: 'expense',
      account: 'Primary Checking',
      recurring: false,
      status: 'completed',
      merchant: 'Whole Foods Market',
      location: 'Austin, TX'
    },
    {
      id: 'txn-002',
      date: '2025-01-03',
      description: 'Salary Deposit',
      category: 'income',
      amount: 5200.00,
      type: 'income',
      account: 'Primary Checking',
      recurring: true,
      status: 'completed',
      merchant: 'Acme Corp',
      location: 'Direct Deposit'
    },
    {
      id: 'txn-003',
      date: '2025-01-02',
      description: 'Netflix Subscription',
      category: 'entertainment',
      amount: -15.99,
      type: 'expense',
      account: 'Rewards Credit Card',
      recurring: true,
      status: 'completed',
      merchant: 'Netflix Inc',
      location: 'Online'
    },
    {
      id: 'txn-004',
      date: '2025-01-02',
      description: 'Gas Station',
      category: 'transportation',
      amount: -45.20,
      type: 'expense',
      account: 'Rewards Credit Card',
      recurring: false,
      status: 'completed',
      merchant: 'Shell',
      location: 'Austin, TX'
    },
    {
      id: 'txn-005',
      date: '2025-01-01',
      description: 'Rent Payment',
      category: 'bills',
      amount: -1800.00,
      type: 'expense',
      account: 'Primary Checking',
      recurring: true,
      status: 'completed',
      merchant: 'Property Management Co',
      location: 'Austin, TX'
    },
    {
      id: 'txn-006',
      date: '2024-12-31',
      description: 'Amazon Purchase',
      category: 'shopping',
      amount: -129.99,
      type: 'expense',
      account: 'Rewards Credit Card',
      recurring: false,
      status: 'completed',
      merchant: 'Amazon.com',
      location: 'Online'
    },
    {
      id: 'txn-007',
      date: '2024-12-30',
      description: 'Investment Transfer',
      category: 'transfer',
      amount: -1000.00,
      type: 'transfer',
      account: 'High Yield Savings',
      recurring: false,
      status: 'completed',
      merchant: 'Investment Account',
      location: 'Internal Transfer'
    },
    {
      id: 'txn-008',
      date: '2024-12-29',
      description: 'Coffee Shop',
      category: 'food',
      amount: -8.75,
      type: 'expense',
      account: 'Primary Checking',
      recurring: false,
      status: 'completed',
      merchant: 'Local Coffee Co',
      location: 'Austin, TX'
    }
  ];

  const displayTransactions = transactions?.length > 0 ? transactions : mockTransactions;

  const sortedTransactions = useMemo(() => {
    const sorted = [...displayTransactions]?.sort((a, b) => {
      const aValue = a?.[sortConfig?.key];
      const bValue = b?.[sortConfig?.key];

      if (sortConfig?.key === 'date') {
        return sortConfig?.direction === 'asc' 
          ? new Date(aValue) - new Date(bValue)
          : new Date(bValue) - new Date(aValue);
      }

      if (sortConfig?.key === 'amount') {
        return sortConfig?.direction === 'asc' 
          ? aValue - bValue 
          : bValue - aValue;
      }

      if (typeof aValue === 'string') {
        return sortConfig?.direction === 'asc'
          ? aValue?.localeCompare(bValue)
          : bValue?.localeCompare(aValue);
      }

      return 0;
    });

    return sorted;
  }, [displayTransactions, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectTransaction = (transactionId) => {
    const newSelected = new Set(selectedTransactions);
    if (newSelected?.has(transactionId)) {
      newSelected?.delete(transactionId);
    } else {
      newSelected?.add(transactionId);
    }
    setSelectedTransactions(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedTransactions?.size === sortedTransactions?.length) {
      setSelectedTransactions(new Set());
    } else {
      setSelectedTransactions(new Set(sortedTransactions.map(t => t.id)));
    }
  };

  const handleBulkDelete = () => {
    if (selectedTransactions?.size > 0 && onBulkDelete) {
      onBulkDelete(Array.from(selectedTransactions));
      setSelectedTransactions(new Set());
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      food: 'UtensilsCrossed',
      transportation: 'Car',
      shopping: 'ShoppingBag',
      entertainment: 'Film',
      bills: 'Receipt',
      healthcare: 'Heart',
      income: 'TrendingUp',
      transfer: 'ArrowLeftRight',
      other: 'MoreHorizontal'
    };
    return icons?.[category] || 'MoreHorizontal';
  };

  const getStatusColor = (status) => {
    const colors = {
      completed: 'text-success',
      pending: 'text-warning',
      failed: 'text-error'
    };
    return colors?.[status] || 'text-muted-foreground';
  };

  const formatAmount = (amount) => {
    const isNegative = amount < 0;
    const absAmount = Math.abs(amount);
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(absAmount);

    return {
      formatted,
      isNegative,
      className: isNegative ? 'text-error' : 'text-success'
    };
  };

  const toggleRowExpansion = (transactionId) => {
    setExpandedRow(expandedRow === transactionId ? null : transactionId);
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Bulk Actions Bar */}
      {selectedTransactions?.size > 0 && (
        <div className="bg-primary/5 border-b border-border p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">
              {selectedTransactions?.size} transaction{selectedTransactions?.size !== 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleBulkDelete}
                iconName="Trash2"
                iconPosition="left"
              >
                Delete Selected
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBulkCategorize && onBulkCategorize(Array.from(selectedTransactions))}
                iconName="Tag"
                iconPosition="left"
              >
                Categorize
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="w-12 p-4">
                <Checkbox
                  checked={selectedTransactions?.size === sortedTransactions?.length && sortedTransactions?.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('date')}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Date
                  <Icon 
                    name={sortConfig?.key === 'date' && sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                    size={16} 
                  />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('description')}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Description
                  <Icon 
                    name={sortConfig?.key === 'description' && sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                    size={16} 
                  />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('category')}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Category
                  <Icon 
                    name={sortConfig?.key === 'category' && sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                    size={16} 
                  />
                </button>
              </th>
              <th className="text-right p-4">
                <button
                  onClick={() => handleSort('amount')}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground ml-auto"
                >
                  Amount
                  <Icon 
                    name={sortConfig?.key === 'amount' && sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                    size={16} 
                  />
                </button>
              </th>
              <th className="text-left p-4">
                <span className="text-sm font-medium text-muted-foreground">Account</span>
              </th>
              <th className="text-center p-4">
                <span className="text-sm font-medium text-muted-foreground">Recurring</span>
              </th>
              <th className="text-center p-4">
                <span className="text-sm font-medium text-muted-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedTransactions?.map((transaction) => {
              const amount = formatAmount(transaction?.amount);
              const isExpanded = expandedRow === transaction?.id;
              
              return (
                <React.Fragment key={transaction?.id}>
                  <tr className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <Checkbox
                        checked={selectedTransactions?.has(transaction?.id)}
                        onChange={() => handleSelectTransaction(transaction?.id)}
                      />
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-foreground">
                        {new Date(transaction.date)?.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <Icon name={getCategoryIcon(transaction?.category)} size={16} className="text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{transaction?.description}</p>
                          <p className="text-xs text-muted-foreground">{transaction?.merchant}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground capitalize">
                        {transaction?.category}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <span className={`text-sm font-medium ${amount?.className}`}>
                        {amount?.isNegative ? '-' : '+'}{amount?.formatted}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-muted-foreground">{transaction?.account}</span>
                    </td>
                    <td className="p-4 text-center">
                      {transaction?.recurring ? (
                        <Icon name="RotateCcw" size={16} className="text-primary" />
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleRowExpansion(transaction?.id)}
                          iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEdit && onEdit(transaction)}
                          iconName="Edit"
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onDuplicate && onDuplicate(transaction)}
                          iconName="Copy"
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onDelete && onDelete(transaction?.id)}
                          iconName="Trash2"
                        />
                      </div>
                    </td>
                  </tr>
                  {/* Expanded Row Details */}
                  {isExpanded && (
                    <tr className="bg-muted/20">
                      <td colSpan="8" className="p-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Transaction ID:</span>
                            <p className="font-mono text-foreground">{transaction?.id}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Status:</span>
                            <p className={`font-medium capitalize ${getStatusColor(transaction?.status)}`}>
                              {transaction?.status}
                            </p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Location:</span>
                            <p className="text-foreground">{transaction?.location}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Type:</span>
                            <p className="text-foreground capitalize">{transaction?.type}</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Mobile Card Layout */}
      <div className="lg:hidden">
        {sortedTransactions?.map((transaction) => {
          const amount = formatAmount(transaction?.amount);
          
          return (
            <div key={transaction?.id} className="border-b border-border p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={selectedTransactions?.has(transaction?.id)}
                    onChange={() => handleSelectTransaction(transaction?.id)}
                  />
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name={getCategoryIcon(transaction?.category)} size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{transaction?.description}</p>
                    <p className="text-sm text-muted-foreground">{transaction?.merchant}</p>
                  </div>
                </div>
                <span className={`text-lg font-semibold ${amount?.className}`}>
                  {amount?.isNegative ? '-' : '+'}{amount?.formatted}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                <span>{new Date(transaction.date)?.toLocaleDateString()}</span>
                <span className="capitalize">{transaction?.category}</span>
                {transaction?.recurring && <Icon name="RotateCcw" size={16} className="text-primary" />}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{transaction?.account}</span>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit && onEdit(transaction)}
                    iconName="Edit"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDuplicate && onDuplicate(transaction)}
                    iconName="Copy"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete && onDelete(transaction?.id)}
                    iconName="Trash2"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Empty State */}
      {sortedTransactions?.length === 0 && (
        <div className="p-12 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Receipt" size={32} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">No transactions found</h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your filters or add your first transaction
          </p>
          <Button variant="default" iconName="Plus" iconPosition="left">
            Add Transaction
          </Button>
        </div>
      )}
    </div>
  );
};

export default TransactionTable;