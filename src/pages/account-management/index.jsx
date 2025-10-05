import React, { useState, useMemo } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import AccountTable from './components/AccountTable';
import AccountForm from './components/AccountForm';
import AccountStats from './components/AccountStats';
import AccountSearch from './components/AccountSearch';

const AccountManagement = () => {
  // Mock data for accounts
  const [accounts, setAccounts] = useState([
    {
      id: '1',
      name: 'Main Checking',
      type: 'checking',
      balance: 5420.50,
      institution: 'Chase Bank',
      accountNumber: '****1234',
      routingNumber: '021000021',
      status: 'active',
      isDefault: true,
      lastUpdated: '2025-01-02T10:30:00Z',
      description: 'Primary checking account for daily expenses'
    },
    {
      id: '2',
      name: 'Emergency Savings',
      type: 'savings',
      balance: 15000.00,
      institution: 'Bank of America',
      accountNumber: '****5678',
      routingNumber: '011401533',
      status: 'active',
      isDefault: false,
      lastUpdated: '2025-01-01T15:45:00Z',
      description: 'Emergency fund - 6 months expenses'
    },
    {
      id: '3',
      name: 'Travel Rewards Card',
      type: 'credit',
      balance: -1250.75,
      institution: 'Capital One',
      accountNumber: '****9012',
      routingNumber: '',
      status: 'active',
      isDefault: false,
      lastUpdated: '2024-12-30T09:15:00Z',
      description: 'Credit card for travel and rewards'
    },
    {
      id: '4',
      name: 'Investment Portfolio',
      type: 'investment',
      balance: 45780.25,
      institution: 'Fidelity',
      accountNumber: '****3456',
      routingNumber: '',
      status: 'active',
      isDefault: false,
      lastUpdated: '2024-12-29T16:20:00Z',
      description: 'Long-term investment account'
    },
    {
      id: '5',
      name: 'Old Savings',
      type: 'savings',
      balance: 0.00,
      institution: 'Wells Fargo',
      accountNumber: '****7890',
      routingNumber: '121000248',
      status: 'closed',
      isDefault: false,
      lastUpdated: '2024-11-15T12:00:00Z',
      description: 'Closed savings account'
    }
  ]);

  // UI State
  const [activeTab, setActiveTab] = useState('list'); // 'list', 'form', 'stats'
  const [editingAccount, setEditingAccount] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [isLoading, setIsLoading] = useState(false);

  // Filter accounts based on search term
  const filteredAccounts = useMemo(() => {
    return accounts?.filter(account =>
      account?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      account?.type?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      account?.institution?.toLowerCase()?.includes(searchTerm?.toLowerCase())
    );
  }, [accounts, searchTerm]);

  // Handle sorting
  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Handle account creation/editing
  const handleSubmitAccount = async (accountData) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (editingAccount) {
        // Update existing account
        setAccounts(prev => prev?.map(account => 
          account?.id === editingAccount?.id 
            ? { ...accountData, lastUpdated: new Date()?.toISOString() }
            : account
        ));
      } else {
        // Create new account
        const newAccount = {
          ...accountData,
          id: Date.now()?.toString(),
          lastUpdated: new Date()?.toISOString(),
          status: 'active'
        };
        
        // If this is set as default, remove default from others
        if (newAccount?.isDefault) {
          setAccounts(prev => prev?.map(account => ({ ...account, isDefault: false })));
        }
        
        setAccounts(prev => [...prev, newAccount]);
      }
      
      // Reset form state
      setEditingAccount(null);
      setActiveTab('list');
    } catch (error) {
      console.error('Error saving account:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle account editing
  const handleEditAccount = (account) => {
    setEditingAccount(account);
    setActiveTab('form');
  };

  // Handle account deletion
  const handleDeleteAccount = async (accountId) => {
    const account = accounts?.find(acc => acc?.id === accountId);
    
    if (account?.isDefault) {
      alert('Cannot delete the default account. Please set another account as default first.');
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this account? This action cannot be undone.')) {
      setAccounts(prev => prev?.filter(acc => acc?.id !== accountId));
    }
  };

  // Handle setting default account
  const handleSetDefaultAccount = async (accountId) => {
    if (window.confirm('Set this account as your default account?')) {
      setAccounts(prev => prev?.map(account => ({
        ...account,
        isDefault: account?.id === accountId
      })));
    }
  };

  // Handle adding new account
  const handleAddAccount = () => {
    setEditingAccount(null);
    setActiveTab('form');
  };

  // Handle canceling form
  const handleCancelForm = () => {
    setEditingAccount(null);
    setActiveTab('list');
  };

  // Tab configuration
  const tabs = [
    { id: 'list', label: 'Accounts', icon: 'List', count: accounts?.length },
    { id: 'stats', label: 'Overview', icon: 'BarChart3', count: null },
    { id: 'form', label: editingAccount ? 'Edit Account' : 'Add Account', icon: editingAccount ? 'Edit' : 'Plus', count: null }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Wallet" size={24} className="text-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Account Management</h1>
                  <p className="text-muted-foreground">
                    Manage your financial accounts and track balances
                  </p>
                </div>
              </div>
              
              {/* Quick Stats */}
              <div className="hidden lg:flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">{accounts?.length}</p>
                  <p className="text-sm text-muted-foreground">Total Accounts</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-success">
                    ${accounts?.reduce((sum, acc) => sum + Math.max(0, acc?.balance), 0)?.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Assets</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-destructive">
                    ${Math.abs(accounts?.reduce((sum, acc) => sum + Math.min(0, acc?.balance), 0))?.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Debt</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile Tab Navigation */}
        <div className="lg:hidden mb-6">
          <div className="flex space-x-1 bg-muted p-1 rounded-lg">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab?.id
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
                {tab?.count !== null && (
                  <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs">
                    {tab?.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          {activeTab === 'list' && (
            <div className="space-y-6">
              <AccountSearch
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                onAddAccount={handleAddAccount}
                totalAccounts={accounts?.length}
                filteredCount={filteredAccounts?.length}
              />
              
              <AccountTable
                accounts={filteredAccounts}
                onEditAccount={handleEditAccount}
                onDeleteAccount={handleDeleteAccount}
                onSetDefaultAccount={handleSetDefaultAccount}
                searchTerm={searchTerm}
                sortConfig={sortConfig}
                onSort={handleSort}
              />
            </div>
          )}

          {activeTab === 'stats' && (
            <AccountStats accounts={accounts} />
          )}

          {activeTab === 'form' && (
            <div className="max-w-2xl mx-auto">
              <AccountForm
                account={editingAccount}
                onSubmit={handleSubmitAccount}
                onCancel={handleCancelForm}
                isLoading={isLoading}
              />
            </div>
          )}
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          {activeTab === 'list' && (
            <div className="space-y-4">
              <AccountSearch
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                onAddAccount={handleAddAccount}
                totalAccounts={accounts?.length}
                filteredCount={filteredAccounts?.length}
              />
              
              {/* Mobile Account Cards */}
              <div className="space-y-4">
                {filteredAccounts?.map((account) => (
                  <div key={account?.id} className="bg-card border border-border rounded-lg p-4 shadow-sm">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon 
                            name={account?.type === 'checking' ? 'CreditCard' : account?.type === 'savings' ? 'PiggyBank' : account?.type === 'credit' ? 'CreditCard' : 'TrendingUp'} 
                            size={20} 
                            className="text-primary" 
                          />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium text-foreground">{account?.name}</h3>
                            {account?.isDefault && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-accent/10 text-accent">
                                <Icon name="Star" size={10} className="mr-1" />
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground capitalize">{account?.type} • {account?.institution}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Edit"
                          onClick={() => handleEditAccount(account)}
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Trash2"
                          onClick={() => handleDeleteAccount(account?.id)}
                          className="text-destructive hover:text-destructive"
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className={`text-lg font-semibold ${
                        account?.balance >= 0 ? 'text-success' : 'text-destructive'
                      }`}>
                        ${Math.abs(account?.balance)?.toLocaleString()}
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        account?.status === 'active' ? 'text-success bg-success/10' :
                        account?.status === 'inactive' ? 'text-muted-foreground bg-muted' :
                        'text-destructive bg-destructive/10'
                      }`}>
                        {account?.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <AccountStats accounts={accounts} />
          )}

          {activeTab === 'form' && (
            <AccountForm
              account={editingAccount}
              onSubmit={handleSubmitAccount}
              onCancel={handleCancelForm}
              isLoading={isLoading}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountManagement;