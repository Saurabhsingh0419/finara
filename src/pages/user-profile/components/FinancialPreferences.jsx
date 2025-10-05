import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FinancialPreferences = ({ preferences, onUpdate }) => {
  const [settings, setSettings] = useState({
    defaultCurrency: preferences?.defaultCurrency || 'USD',
    dateFormat: preferences?.dateFormat || 'MM/DD/YYYY',
    numberFormat: preferences?.numberFormat || 'US',
    fiscalYearStart: preferences?.fiscalYearStart || 'January',
    dataRetention: preferences?.dataRetention || '7years',
    exportFormat: preferences?.exportFormat || 'CSV',
    privacySettings: {
      shareAnalytics: preferences?.privacySettings?.shareAnalytics || false,
      marketingEmails: preferences?.privacySettings?.marketingEmails || true,
      dataProcessing: preferences?.privacySettings?.dataProcessing || true
    },
    displaySettings: {
      showAccountNumbers: preferences?.displaySettings?.showAccountNumbers || false,
      hideSmallBalances: preferences?.displaySettings?.hideSmallBalances || false,
      groupSimilarTransactions: preferences?.displaySettings?.groupSimilarTransactions || true
    }
  });
  const [isSaving, setIsSaving] = useState(false);

  const currencyOptions = [
    { value: 'USD', label: 'US Dollar ($)' },
    { value: 'EUR', label: 'Euro (€)' },
    { value: 'GBP', label: 'British Pound (£)' },
    { value: 'CAD', label: 'Canadian Dollar (C$)' },
    { value: 'AUD', label: 'Australian Dollar (A$)' },
    { value: 'JPY', label: 'Japanese Yen (¥)' },
    { value: 'CHF', label: 'Swiss Franc (CHF)' },
    { value: 'CNY', label: 'Chinese Yuan (¥)' }
  ];

  const dateFormatOptions = [
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (US)' },
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (UK)' },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (ISO)' },
    { value: 'DD.MM.YYYY', label: 'DD.MM.YYYY (German)' }
  ];

  const numberFormatOptions = [
    { value: 'US', label: '1,234.56 (US)' },
    { value: 'EU', label: '1.234,56 (European)' },
    { value: 'IN', label: '1,23,456.78 (Indian)' }
  ];

  const fiscalYearOptions = [
    { value: 'January', label: 'January (Calendar Year)' },
    { value: 'April', label: 'April (UK Tax Year)' },
    { value: 'July', label: 'July (Australia)' },
    { value: 'October', label: 'October (US Government)' }
  ];

  const dataRetentionOptions = [
    { value: '1year', label: '1 Year' },
    { value: '3years', label: '3 Years' },
    { value: '5years', label: '5 Years' },
    { value: '7years', label: '7 Years (Recommended)' },
    { value: 'forever', label: 'Forever' }
  ];

  const exportFormatOptions = [
    { value: 'CSV', label: 'CSV (Comma Separated)' },
    { value: 'Excel', label: 'Excel (.xlsx)' },
    { value: 'PDF', label: 'PDF Report' },
    { value: 'JSON', label: 'JSON Data' }
  ];

  const handleSettingChange = (category, field, value) => {
    if (category) {
      setSettings(prev => ({
        ...prev,
        [category]: {
          ...prev?.[category],
          [field]: value
        }
      }));
    } else {
      setSettings(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Mock save process
    setTimeout(() => {
      onUpdate(settings);
      setIsSaving(false);
    }, 1500);
  };

  const handleExportData = () => {
    // Mock data export
    console.log('Exporting data in format:', settings?.exportFormat);
  };

  return (
    <div className="space-y-6">
      {/* Currency and Formatting */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Currency & Formatting</h3>
          <Button
            variant="default"
            size="sm"
            loading={isSaving}
            iconName="Save"
            iconPosition="left"
            onClick={handleSave}
          >
            Save Preferences
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Default Currency"
            description="Primary currency for all financial data"
            options={currencyOptions}
            value={settings?.defaultCurrency}
            onChange={(value) => handleSettingChange(null, 'defaultCurrency', value)}
          />

          <Select
            label="Date Format"
            description="How dates are displayed throughout the app"
            options={dateFormatOptions}
            value={settings?.dateFormat}
            onChange={(value) => handleSettingChange(null, 'dateFormat', value)}
          />

          <Select
            label="Number Format"
            description="Number and currency formatting style"
            options={numberFormatOptions}
            value={settings?.numberFormat}
            onChange={(value) => handleSettingChange(null, 'numberFormat', value)}
          />

          <Select
            label="Fiscal Year Start"
            description="When your financial year begins"
            options={fiscalYearOptions}
            value={settings?.fiscalYearStart}
            onChange={(value) => handleSettingChange(null, 'fiscalYearStart', value)}
          />
        </div>
      </div>
      {/* Display Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Display Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Eye" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Show Account Numbers</p>
                <p className="text-xs text-muted-foreground">Display full account numbers in lists</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.displaySettings?.showAccountNumbers}
              onChange={(e) => handleSettingChange('displaySettings', 'showAccountNumbers', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="EyeOff" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Hide Small Balances</p>
                <p className="text-xs text-muted-foreground">Hide accounts with balances under $10</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.displaySettings?.hideSmallBalances}
              onChange={(e) => handleSettingChange('displaySettings', 'hideSmallBalances', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Group" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Group Similar Transactions</p>
                <p className="text-xs text-muted-foreground">Automatically group recurring transactions</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.displaySettings?.groupSimilarTransactions}
              onChange={(e) => handleSettingChange('displaySettings', 'groupSimilarTransactions', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Data Management */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Data Management</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Data Retention Period"
            description="How long to keep your financial data"
            options={dataRetentionOptions}
            value={settings?.dataRetention}
            onChange={(value) => handleSettingChange(null, 'dataRetention', value)}
          />

          <Select
            label="Export Format"
            description="Default format for data exports"
            options={exportFormatOptions}
            value={settings?.exportFormat}
            onChange={(value) => handleSettingChange(null, 'exportFormat', value)}
          />
        </div>

        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium text-foreground">Export Your Data</h4>
              <p className="text-xs text-muted-foreground mt-1">
                Download all your financial data in your preferred format
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconPosition="left"
              onClick={handleExportData}
            >
              Export Data
            </Button>
          </div>
        </div>
      </div>
      {/* Privacy Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Privacy & Data Usage</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="BarChart3" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Share Anonymous Analytics</p>
                <p className="text-xs text-muted-foreground">Help improve Finara with usage data</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.privacySettings?.shareAnalytics}
              onChange={(e) => handleSettingChange('privacySettings', 'shareAnalytics', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Mail" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Marketing Emails</p>
                <p className="text-xs text-muted-foreground">Receive tips and product updates</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.privacySettings?.marketingEmails}
              onChange={(e) => handleSettingChange('privacySettings', 'marketingEmails', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Shield" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Data Processing</p>
                <p className="text-xs text-muted-foreground">Allow AI analysis of spending patterns</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.privacySettings?.dataProcessing}
              onChange={(e) => handleSettingChange('privacySettings', 'dataProcessing', e?.target?.checked)}
            />
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium text-foreground">Delete Account</h4>
              <p className="text-xs text-muted-foreground mt-1">
                Permanently delete your account and all associated data
              </p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              iconName="Trash2"
              iconPosition="left"
            >
              Delete Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialPreferences;