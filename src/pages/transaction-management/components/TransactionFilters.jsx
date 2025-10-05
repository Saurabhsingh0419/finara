import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const TransactionFilters = ({ onFiltersChange, resultsCount = 0 }) => {
  const [filters, setFilters] = useState({
    dateRange: { start: '', end: '' },
    category: '',
    type: '',
    amountRange: { min: '', max: '' },
    account: '',
    recurring: '',
    searchQuery: ''
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    { value: 'food', label: 'Food & Dining' },
    { value: 'transportation', label: 'Transportation' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'bills', label: 'Bills & Utilities' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'income', label: 'Income' },
    { value: 'transfer', label: 'Transfer' },
    { value: 'other', label: 'Other' }
  ];

  const typeOptions = [
    { value: '', label: 'All Types' },
    { value: 'income', label: 'Income' },
    { value: 'expense', label: 'Expense' },
    { value: 'transfer', label: 'Transfer' }
  ];

  const accountOptions = [
    { value: '', label: 'All Accounts' },
    { value: 'checking-001', label: 'Primary Checking' },
    { value: 'savings-001', label: 'High Yield Savings' },
    { value: 'credit-001', label: 'Rewards Credit Card' },
    { value: 'investment-001', label: 'Investment Account' }
  ];

  const recurringOptions = [
    { value: '', label: 'All Transactions' },
    { value: 'true', label: 'Recurring Only' },
    { value: 'false', label: 'One-time Only' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleDateRangeChange = (type, value) => {
    const newDateRange = { ...filters?.dateRange, [type]: value };
    const newFilters = { ...filters, dateRange: newDateRange };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleAmountRangeChange = (type, value) => {
    const newAmountRange = { ...filters?.amountRange, [type]: value };
    const newFilters = { ...filters, amountRange: newAmountRange };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      dateRange: { start: '', end: '' },
      category: '',
      type: '',
      amountRange: { min: '', max: '' },
      account: '',
      recurring: '',
      searchQuery: ''
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const hasActiveFilters = () => {
    return filters?.searchQuery || 
           filters?.category || 
           filters?.type || 
           filters?.account || 
           filters?.recurring || 
           filters?.dateRange?.start || 
           filters?.dateRange?.end ||
           filters?.amountRange?.min || 
           filters?.amountRange?.max;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search transactions by description..."
            value={filters?.searchQuery}
            onChange={(e) => handleFilterChange('searchQuery', e?.target?.value)}
            className="w-full"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
            iconPosition="right"
          >
            Advanced Filters
          </Button>
          {hasActiveFilters() && (
            <Button
              variant="ghost"
              onClick={clearAllFilters}
              iconName="X"
              iconPosition="left"
            >
              Clear All
            </Button>
          )}
        </div>
      </div>
      {/* Results Count */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-muted-foreground">
          {resultsCount} transaction{resultsCount !== 1 ? 's' : ''} found
        </span>
        {hasActiveFilters() && (
          <div className="flex items-center gap-2">
            <Icon name="Filter" size={16} className="text-primary" />
            <span className="text-sm text-primary font-medium">Filters Active</span>
          </div>
        )}
      </div>
      {/* Advanced Filters */}
      {isExpanded && (
        <div className="border-t border-border pt-4 space-y-4">
          {/* Date Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="date"
              label="From Date"
              value={filters?.dateRange?.start}
              onChange={(e) => handleDateRangeChange('start', e?.target?.value)}
            />
            <Input
              type="date"
              label="To Date"
              value={filters?.dateRange?.end}
              onChange={(e) => handleDateRangeChange('end', e?.target?.value)}
            />
          </div>

          {/* Category and Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Category"
              options={categoryOptions}
              value={filters?.category}
              onChange={(value) => handleFilterChange('category', value)}
            />
            <Select
              label="Transaction Type"
              options={typeOptions}
              value={filters?.type}
              onChange={(value) => handleFilterChange('type', value)}
            />
          </div>

          {/* Amount Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="number"
              label="Min Amount ($)"
              placeholder="0.00"
              value={filters?.amountRange?.min}
              onChange={(e) => handleAmountRangeChange('min', e?.target?.value)}
            />
            <Input
              type="number"
              label="Max Amount ($)"
              placeholder="10000.00"
              value={filters?.amountRange?.max}
              onChange={(e) => handleAmountRangeChange('max', e?.target?.value)}
            />
          </div>

          {/* Account and Recurring */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Account"
              options={accountOptions}
              value={filters?.account}
              onChange={(value) => handleFilterChange('account', value)}
            />
            <Select
              label="Recurring Status"
              options={recurringOptions}
              value={filters?.recurring}
              onChange={(value) => handleFilterChange('recurring', value)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionFilters;