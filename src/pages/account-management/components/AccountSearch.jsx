import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AccountSearch = ({ 
  searchTerm, 
  onSearchChange, 
  onAddAccount,
  totalAccounts,
  filteredCount 
}) => {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [filters, setFilters] = useState({
    type: '',
    status: '',
    institution: '',
    balanceMin: '',
    balanceMax: ''
  });

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      status: '',
      institution: '',
      balanceMin: '',
      balanceMax: ''
    });
    onSearchChange('');
  };

  const hasActiveFilters = searchTerm || Object.values(filters)?.some(value => value !== '');

  return (
    <div className="space-y-4">
      {/* Main Search Bar */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Icon 
            name="Search" 
            size={20} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          <input
            type="text"
            placeholder="Search accounts by name, type, or institution..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <Icon name="X" size={16} />
            </button>
          )}
        </div>

        <Button
          variant="outline"
          iconName="Filter"
          iconPosition="left"
          onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
          className={isAdvancedOpen ? 'bg-muted' : ''}
        >
          Filters
        </Button>

        <Button
          iconName="Plus"
          iconPosition="left"
          onClick={onAddAccount}
        >
          Add Account
        </Button>
      </div>
      {/* Advanced Filters */}
      {isAdvancedOpen && (
        <div className="bg-card border border-border rounded-lg p-4 shadow-sm animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Account Type Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Account Type
              </label>
              <select
                value={filters?.type}
                onChange={(e) => handleFilterChange('type', e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Types</option>
                <option value="checking">Checking</option>
                <option value="savings">Savings</option>
                <option value="credit">Credit</option>
                <option value="investment">Investment</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Status
              </label>
              <select
                value={filters?.status}
                onChange={(e) => handleFilterChange('status', e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            {/* Institution Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Institution
              </label>
              <select
                value={filters?.institution}
                onChange={(e) => handleFilterChange('institution', e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Institutions</option>
                <option value="Chase Bank">Chase Bank</option>
                <option value="Bank of America">Bank of America</option>
                <option value="Wells Fargo">Wells Fargo</option>
                <option value="Citibank">Citibank</option>
                <option value="Capital One">Capital One</option>
              </select>
            </div>

            {/* Balance Range */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Min Balance
              </label>
              <input
                type="number"
                placeholder="0.00"
                value={filters?.balanceMin}
                onChange={(e) => handleFilterChange('balanceMin', e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Max Balance
              </label>
              <input
                type="number"
                placeholder="10000.00"
                value={filters?.balanceMax}
                onChange={(e) => handleFilterChange('balanceMax', e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <div className="text-sm text-muted-foreground">
              Showing {filteredCount} of {totalAccounts} accounts
            </div>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                iconPosition="left"
                onClick={clearFilters}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      )}
      {/* Search Results Summary */}
      {searchTerm && (
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Search" size={16} />
          <span>
            Found {filteredCount} account{filteredCount !== 1 ? 's' : ''} matching "{searchTerm}"
          </span>
          {filteredCount !== totalAccounts && (
            <button
              onClick={() => onSearchChange('')}
              className="text-primary hover:text-primary/80 underline"
            >
              Show all
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default AccountSearch;