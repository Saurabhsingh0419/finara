import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import TransactionFilters from './components/TransactionFilters';
import ReceiptScanner from './components/ReceiptScanner';
import TransactionTable from './components/TransactionTable';
import AddTransactionModal from './components/AddTransactionModal';

const TransactionManagement = () => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [filters, setFilters] = useState({});
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize with mock data
  useEffect(() => {
    const loadTransactions = async () => {
      setIsLoading(true);
      // Simulate API loading
      await new Promise(resolve => setTimeout(resolve, 1000));
      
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
        }
      ];

      setTransactions(mockTransactions);
      setFilteredTransactions(mockTransactions);
      setIsLoading(false);
    };

    loadTransactions();
  }, []);

  // Apply filters to transactions
  useEffect(() => {
    let filtered = [...transactions];

    // Search filter
    if (filters?.searchQuery) {
      filtered = filtered?.filter(transaction =>
        transaction?.description?.toLowerCase()?.includes(filters?.searchQuery?.toLowerCase()) ||
        transaction?.merchant?.toLowerCase()?.includes(filters?.searchQuery?.toLowerCase())
      );
    }

    // Category filter
    if (filters?.category) {
      filtered = filtered?.filter(transaction => transaction?.category === filters?.category);
    }

    // Type filter
    if (filters?.type) {
      filtered = filtered?.filter(transaction => transaction?.type === filters?.type);
    }

    // Account filter
    if (filters?.account) {
      filtered = filtered?.filter(transaction => transaction?.account?.includes(filters?.account));
    }

    // Recurring filter
    if (filters?.recurring !== '') {
      const isRecurring = filters?.recurring === 'true';
      filtered = filtered?.filter(transaction => transaction?.recurring === isRecurring);
    }

    // Date range filter
    if (filters?.dateRange?.start) {
      filtered = filtered?.filter(transaction => 
        new Date(transaction.date) >= new Date(filters.dateRange.start)
      );
    }
    if (filters?.dateRange?.end) {
      filtered = filtered?.filter(transaction => 
        new Date(transaction.date) <= new Date(filters.dateRange.end)
      );
    }

    // Amount range filter
    if (filters?.amountRange?.min) {
      filtered = filtered?.filter(transaction => 
        Math.abs(transaction?.amount) >= parseFloat(filters?.amountRange?.min)
      );
    }
    if (filters?.amountRange?.max) {
      filtered = filtered?.filter(transaction => 
        Math.abs(transaction?.amount) <= parseFloat(filters?.amountRange?.max)
      );
    }

    setFilteredTransactions(filtered);
  }, [transactions, filters]);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleReceiptProcessed = (extractedData) => {
    // Add the extracted transaction to the list
    const newTransaction = {
      ...extractedData,
      id: `txn-${Date.now()}`,
      type: 'expense',
      account: 'Primary Checking',
      status: 'completed'
    };

    setTransactions(prev => [newTransaction, ...prev]);
    
    // Show success message
    alert(`Receipt processed successfully! Transaction for ${extractedData?.description} (${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })?.format(extractedData?.amount)}) has been added.`);
  };

  const handleAddTransaction = () => {
    setEditingTransaction(null);
    setIsAddModalOpen(true);
  };

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setIsAddModalOpen(true);
  };

  const handleDeleteTransaction = (transactionId) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      setTransactions(prev => prev?.filter(t => t?.id !== transactionId));
    }
  };

  const handleDuplicateTransaction = (transaction) => {
    const duplicatedTransaction = {
      ...transaction,
      id: `txn-${Date.now()}`,
      description: `${transaction?.description} (Copy)`,
      date: new Date()?.toISOString()?.split('T')?.[0]
    };

    setTransactions(prev => [duplicatedTransaction, ...prev]);
  };

  const handleBulkDelete = (transactionIds) => {
    if (window.confirm(`Are you sure you want to delete ${transactionIds?.length} transaction${transactionIds?.length !== 1 ? 's' : ''}?`)) {
      setTransactions(prev => prev?.filter(t => !transactionIds?.includes(t?.id)));
    }
  };

  const handleBulkCategorize = (transactionIds) => {
    // This would open a category selection modal in a real app
    const category = prompt('Enter new category for selected transactions:');
    if (category) {
      setTransactions(prev => 
        prev?.map(t => 
          transactionIds?.includes(t?.id) 
            ? { ...t, category: category?.toLowerCase() }
            : t
        )
      );
    }
  };

  const handleSaveTransaction = (transactionData) => {
    if (editingTransaction) {
      // Update existing transaction
      setTransactions(prev => 
        prev?.map(t => t?.id === editingTransaction?.id ? transactionData : t)
      );
    } else {
      // Add new transaction
      setTransactions(prev => [transactionData, ...prev]);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-muted-foreground">Loading transactions...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Transaction Management</h1>
            <p className="text-muted-foreground mt-2">
              Track, categorize, and analyze your financial transactions with AI-powered insights
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Button
              variant="default"
              onClick={handleAddTransaction}
              iconName="Plus"
              iconPosition="left"
            >
              Add Transaction
            </Button>
          </div>
        </div>

        {/* AI Receipt Scanner */}
        <ReceiptScanner onReceiptProcessed={handleReceiptProcessed} />

        {/* Transaction Filters */}
        <TransactionFilters
          onFiltersChange={handleFiltersChange}
          resultsCount={filteredTransactions?.length}
        />

        {/* Transaction Table */}
        <TransactionTable
          transactions={filteredTransactions}
          onEdit={handleEditTransaction}
          onDelete={handleDeleteTransaction}
          onDuplicate={handleDuplicateTransaction}
          onBulkDelete={handleBulkDelete}
          onBulkCategorize={handleBulkCategorize}
        />

        {/* Add/Edit Transaction Modal */}
        <AddTransactionModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleSaveTransaction}
          editTransaction={editingTransaction}
        />

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Transactions</p>
                <p className="text-2xl font-bold text-foreground">{filteredTransactions?.length}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name="Receipt" size={24} className="text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Expenses</p>
                <p className="text-2xl font-bold text-error">
                  {new Intl.NumberFormat('en-US', { 
                    style: 'currency', 
                    currency: 'USD' 
                  })?.format(
                    filteredTransactions?.filter(t => t?.amount < 0)?.reduce((sum, t) => sum + Math.abs(t?.amount), 0)
                  )}
                </p>
              </div>
              <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center">
                <Icon name="TrendingDown" size={24} className="text-error" />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Income</p>
                <p className="text-2xl font-bold text-success">
                  {new Intl.NumberFormat('en-US', { 
                    style: 'currency', 
                    currency: 'USD' 
                  })?.format(
                    filteredTransactions?.filter(t => t?.amount > 0)?.reduce((sum, t) => sum + t?.amount, 0)
                  )}
                </p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                <Icon name="TrendingUp" size={24} className="text-success" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionManagement;