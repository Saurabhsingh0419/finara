import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AccountForm = ({ 
  account = null, 
  onSubmit, 
  onCancel, 
  isLoading = false 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'checking',
    balance: '',
    institution: '',
    accountNumber: '',
    routingNumber: '',
    description: '',
    isDefault: false
  });

  const [errors, setErrors] = useState({});

  // Account type options
  const accountTypes = [
    { value: 'checking', label: 'Checking Account', icon: 'CreditCard' },
    { value: 'savings', label: 'Savings Account', icon: 'PiggyBank' },
    { value: 'credit', label: 'Credit Card', icon: 'CreditCard' },
    { value: 'investment', label: 'Investment Account', icon: 'TrendingUp' }
  ];

  // Popular institutions
  const institutions = [
    'Chase Bank',
    'Bank of America',
    'Wells Fargo',
    'Citibank',
    'Capital One',
    'American Express',
    'Discover',
    'Other'
  ];

  useEffect(() => {
    if (account) {
      setFormData({
        name: account?.name || '',
        type: account?.type || 'checking',
        balance: account?.balance?.toString() || '',
        institution: account?.institution || '',
        accountNumber: account?.accountNumber || '',
        routingNumber: account?.routingNumber || '',
        description: account?.description || '',
        isDefault: account?.isDefault || false
      });
    }
  }, [account]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Account name is required';
    }

    if (!formData?.institution?.trim()) {
      newErrors.institution = 'Institution is required';
    }

    if (!formData?.balance?.trim()) {
      newErrors.balance = 'Initial balance is required';
    } else if (isNaN(parseFloat(formData?.balance))) {
      newErrors.balance = 'Please enter a valid amount';
    }

    if (formData?.type === 'checking' || formData?.type === 'savings') {
      if (!formData?.accountNumber?.trim()) {
        newErrors.accountNumber = 'Account number is required';
      }
      if (!formData?.routingNumber?.trim()) {
        newErrors.routingNumber = 'Routing number is required';
      } else if (!/^\d{9}$/?.test(formData?.routingNumber)) {
        newErrors.routingNumber = 'Routing number must be 9 digits';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (validateForm()) {
      const submitData = {
        ...formData,
        balance: parseFloat(formData?.balance),
        id: account?.id || Date.now()?.toString()
      };
      onSubmit(submitData);
    }
  };

  const getAccountTypeIcon = (type) => {
    const typeConfig = accountTypes?.find(t => t?.value === type);
    return typeConfig?.icon || 'Wallet';
  };

  const isEditing = !!account;

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon 
              name={getAccountTypeIcon(formData?.type)} 
              size={20} 
              className="text-primary" 
            />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              {isEditing ? 'Edit Account' : 'Add New Account'}
            </h2>
            <p className="text-sm text-muted-foreground">
              {isEditing ? 'Update account information' : 'Create a new financial account'}
            </p>
          </div>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Account Name */}
        <Input
          label="Account Name"
          type="text"
          placeholder="e.g., Main Checking, Emergency Savings"
          value={formData?.name}
          onChange={(e) => handleInputChange('name', e?.target?.value)}
          error={errors?.name}
          required
        />

        {/* Account Type */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Account Type <span className="text-destructive">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {accountTypes?.map((type) => (
              <button
                key={type?.value}
                type="button"
                onClick={() => handleInputChange('type', type?.value)}
                className={`p-4 border rounded-lg text-left transition-all duration-200 ${
                  formData?.type === type?.value
                    ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50 text-foreground'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon name={type?.icon} size={20} />
                  <span className="font-medium">{type?.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Institution */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Financial Institution <span className="text-destructive">*</span>
          </label>
          <select
            value={formData?.institution}
            onChange={(e) => handleInputChange('institution', e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="">Select institution</option>
            {institutions?.map((institution) => (
              <option key={institution} value={institution}>
                {institution}
              </option>
            ))}
          </select>
          {errors?.institution && (
            <p className="text-sm text-destructive">{errors?.institution}</p>
          )}
        </div>

        {/* Initial Balance */}
        <Input
          label="Initial Balance"
          type="number"
          step="0.01"
          placeholder="0.00"
          value={formData?.balance}
          onChange={(e) => handleInputChange('balance', e?.target?.value)}
          error={errors?.balance}
          description="Enter the current balance for this account"
          required
        />

        {/* Account Details (for checking/savings) */}
        {(formData?.type === 'checking' || formData?.type === 'savings') && (
          <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
            <h3 className="text-sm font-medium text-foreground">Account Details</h3>
            
            <Input
              label="Account Number"
              type="text"
              placeholder="Enter account number"
              value={formData?.accountNumber}
              onChange={(e) => handleInputChange('accountNumber', e?.target?.value)}
              error={errors?.accountNumber}
              required
            />

            <Input
              label="Routing Number"
              type="text"
              placeholder="9-digit routing number"
              value={formData?.routingNumber}
              onChange={(e) => handleInputChange('routingNumber', e?.target?.value)}
              error={errors?.routingNumber}
              description="Used for direct deposits and transfers"
              required
            />
          </div>
        )}

        {/* Description */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Description (Optional)
          </label>
          <textarea
            value={formData?.description}
            onChange={(e) => handleInputChange('description', e?.target?.value)}
            placeholder="Add any additional notes about this account..."
            rows={3}
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
        </div>

        {/* Default Account */}
        <div className="flex items-center space-x-3 p-4 bg-accent/5 rounded-lg">
          <input
            type="checkbox"
            id="isDefault"
            checked={formData?.isDefault}
            onChange={(e) => handleInputChange('isDefault', e?.target?.checked)}
            className="rounded border-border focus:ring-2 focus:ring-primary"
          />
          <div className="flex-1">
            <label htmlFor="isDefault" className="text-sm font-medium text-foreground cursor-pointer">
              Set as default account
            </label>
            <p className="text-xs text-muted-foreground">
              This account will be used as the default for new transactions
            </p>
          </div>
          <Icon name="Star" size={20} className="text-accent" />
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-3 pt-4 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={isLoading}
            iconName={isEditing ? "Save" : "Plus"}
            iconPosition="left"
          >
            {isEditing ? 'Update Account' : 'Create Account'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AccountForm;