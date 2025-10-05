import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const IntegrationSettings = ({ integrations, onUpdate }) => {
  const [connectedServices, setConnectedServices] = useState(integrations?.connectedServices || []);
  const [apiPermissions, setApiPermissions] = useState(integrations?.apiPermissions || {});

  const availableIntegrations = [
    {
      id: 'plaid',
      name: 'Plaid',
      description: 'Connect your bank accounts securely',
      icon: 'Landmark',
      category: 'Banking',
      isConnected: true,
      connectedAccounts: 3,
      lastSync: '2025-10-05T14:30:00Z'
    },
    {
      id: 'mint',
      name: 'Mint',
      description: 'Import transactions from Mint',
      icon: 'Leaf',
      category: 'Financial',
      isConnected: false,
      connectedAccounts: 0,
      lastSync: null
    },
    {
      id: 'quickbooks',
      name: 'QuickBooks',
      description: 'Sync business expenses and income',
      icon: 'Calculator',
      category: 'Business',
      isConnected: true,
      connectedAccounts: 1,
      lastSync: '2025-10-04T09:15:00Z'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      description: 'Track PayPal transactions',
      icon: 'CreditCard',
      category: 'Payment',
      isConnected: false,
      connectedAccounts: 0,
      lastSync: null
    },
    {
      id: 'stripe',
      name: 'Stripe',
      description: 'Monitor business payments',
      icon: 'Zap',
      category: 'Payment',
      isConnected: true,
      connectedAccounts: 2,
      lastSync: '2025-10-05T12:00:00Z'
    },
    {
      id: 'google_sheets',
      name: 'Google Sheets',
      description: 'Export data to Google Sheets',
      icon: 'FileSpreadsheet',
      category: 'Productivity',
      isConnected: false,
      connectedAccounts: 0,
      lastSync: null
    }
  ];

  const apiPermissionsList = [
    {
      id: 'read_transactions',
      name: 'Read Transactions',
      description: 'Allow third-party apps to read your transaction data',
      granted: apiPermissions?.read_transactions || false
    },
    {
      id: 'read_accounts',
      name: 'Read Accounts',
      description: 'Allow access to account information and balances',
      granted: apiPermissions?.read_accounts || false
    },
    {
      id: 'read_budgets',
      name: 'Read Budgets',
      description: 'Allow access to budget and goal information',
      granted: apiPermissions?.read_budgets || false
    },
    {
      id: 'write_transactions',
      name: 'Write Transactions',
      description: 'Allow apps to create or modify transactions',
      granted: apiPermissions?.write_transactions || false
    },
    {
      id: 'export_data',
      name: 'Export Data',
      description: 'Allow bulk data export and reporting',
      granted: apiPermissions?.export_data || false
    }
  ];

  const handleConnect = (integrationId) => {
    // Mock connection process
    const updatedIntegrations = availableIntegrations?.map(integration => 
      integration?.id === integrationId 
        ? { ...integration, isConnected: true, connectedAccounts: 1, lastSync: new Date()?.toISOString() }
        : integration
    );
    console.log('Connecting to:', integrationId);
  };

  const handleDisconnect = (integrationId) => {
    // Mock disconnection process
    const updatedIntegrations = availableIntegrations?.map(integration => 
      integration?.id === integrationId 
        ? { ...integration, isConnected: false, connectedAccounts: 0, lastSync: null }
        : integration
    );
    console.log('Disconnecting from:', integrationId);
  };

  const handlePermissionChange = (permissionId, granted) => {
    setApiPermissions(prev => ({
      ...prev,
      [permissionId]: granted
    }));
  };

  const handleSyncNow = (integrationId) => {
    console.log('Syncing:', integrationId);
  };

  const formatLastSync = (timestamp) => {
    if (!timestamp) return 'Never';
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    return date?.toLocaleDateString();
  };

  const groupedIntegrations = availableIntegrations?.reduce((acc, integration) => {
    if (!acc?.[integration?.category]) {
      acc[integration.category] = [];
    }
    acc?.[integration?.category]?.push(integration);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {/* Connected Services */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">Connected Services</h3>
        
        {Object.entries(groupedIntegrations)?.map(([category, integrations]) => (
          <div key={category} className="mb-6 last:mb-0">
            <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">
              {category}
            </h4>
            <div className="space-y-3">
              {integrations?.map((integration) => (
                <div key={integration?.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                      <Icon name={integration?.icon} size={24} className="text-muted-foreground" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h5 className="text-sm font-medium text-foreground">{integration?.name}</h5>
                        {integration?.isConnected && (
                          <div className="w-2 h-2 bg-success rounded-full"></div>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{integration?.description}</p>
                      {integration?.isConnected && (
                        <div className="flex items-center space-x-4 mt-1 text-xs text-muted-foreground">
                          <span>{integration?.connectedAccounts} account{integration?.connectedAccounts !== 1 ? 's' : ''}</span>
                          <span>Last sync: {formatLastSync(integration?.lastSync)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {integration?.isConnected ? (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="RefreshCw"
                          iconPosition="left"
                          onClick={() => handleSyncNow(integration?.id)}
                        >
                          Sync
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDisconnect(integration?.id)}
                        >
                          Disconnect
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="default"
                        size="sm"
                        iconName="Plus"
                        iconPosition="left"
                        onClick={() => handleConnect(integration?.id)}
                      >
                        Connect
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* API Permissions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">API Permissions</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Control what data third-party applications can access
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            iconName="Key"
            iconPosition="left"
          >
            Generate API Key
          </Button>
        </div>

        <div className="space-y-4">
          {apiPermissionsList?.map((permission) => (
            <div key={permission?.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon 
                  name={permission?.granted ? "CheckCircle" : "Circle"} 
                  size={20} 
                  className={permission?.granted ? "text-success" : "text-muted-foreground"} 
                />
                <div>
                  <p className="text-sm font-medium text-foreground">{permission?.name}</p>
                  <p className="text-xs text-muted-foreground">{permission?.description}</p>
                </div>
              </div>
              <Checkbox
                checked={permission?.granted}
                onChange={(e) => handlePermissionChange(permission?.id, e?.target?.checked)}
              />
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium text-foreground">Revoke All Permissions</h4>
              <p className="text-xs text-muted-foreground mt-1">
                Remove access for all third-party applications
              </p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              iconName="Shield"
              iconPosition="left"
            >
              Revoke All
            </Button>
          </div>
        </div>
      </div>
      {/* Webhook Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Webhook Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">Transaction Webhooks</p>
              <p className="text-xs text-muted-foreground">Receive real-time notifications for new transactions</p>
              <p className="text-xs text-muted-foreground mt-1">
                Endpoint: https://api.yourapp.com/webhooks/transactions
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-xs text-success">Active</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">Budget Webhooks</p>
              <p className="text-xs text-muted-foreground">Get notified when budget limits are reached</p>
              <p className="text-xs text-muted-foreground mt-1">
                Endpoint: Not configured
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              iconName="Settings"
              iconPosition="left"
            >
              Configure
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationSettings;
