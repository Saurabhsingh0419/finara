import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const NotificationPreferences = ({ preferences, onUpdate }) => {
  const [settings, setSettings] = useState({
    emailNotifications: preferences?.emailNotifications || true,
    pushNotifications: preferences?.pushNotifications || true,
    smsNotifications: preferences?.smsNotifications || false,
    financialAlerts: {
      transactionAlerts: preferences?.financialAlerts?.transactionAlerts || true,
      budgetWarnings: preferences?.financialAlerts?.budgetWarnings || true,
      goalMilestones: preferences?.financialAlerts?.goalMilestones || true,
      spendingAnomalies: preferences?.financialAlerts?.spendingAnomalies || true,
      accountBalance: preferences?.financialAlerts?.accountBalance || false
    },
    frequency: {
      budgetReports: preferences?.frequency?.budgetReports || 'weekly',
      spendingSummary: preferences?.frequency?.spendingSummary || 'monthly',
      goalProgress: preferences?.frequency?.goalProgress || 'weekly'
    },
    quietHours: {
      enabled: preferences?.quietHours?.enabled || false,
      startTime: preferences?.quietHours?.startTime || '22:00',
      endTime: preferences?.quietHours?.endTime || '08:00'
    }
  });
  const [isSaving, setIsSaving] = useState(false);

  const frequencyOptions = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'never', label: 'Never' }
  ];

  const handleToggle = (category, field, value) => {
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

  return (
    <div className="space-y-6">
      {/* General Notification Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Notification Channels</h3>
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

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Mail" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Email Notifications</p>
                <p className="text-xs text-muted-foreground">Receive notifications via email</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.emailNotifications}
              onChange={(e) => handleToggle(null, 'emailNotifications', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Bell" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Push Notifications</p>
                <p className="text-xs text-muted-foreground">Receive browser push notifications</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.pushNotifications}
              onChange={(e) => handleToggle(null, 'pushNotifications', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="MessageSquare" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">SMS Notifications</p>
                <p className="text-xs text-muted-foreground">Receive important alerts via SMS</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.smsNotifications}
              onChange={(e) => handleToggle(null, 'smsNotifications', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Financial Alerts */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Financial Alerts</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="CreditCard" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Transaction Alerts</p>
                <p className="text-xs text-muted-foreground">Get notified of new transactions</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.financialAlerts?.transactionAlerts}
              onChange={(e) => handleToggle('financialAlerts', 'transactionAlerts', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="AlertTriangle" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Budget Warnings</p>
                <p className="text-xs text-muted-foreground">Alerts when approaching budget limits</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.financialAlerts?.budgetWarnings}
              onChange={(e) => handleToggle('financialAlerts', 'budgetWarnings', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Target" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Goal Milestones</p>
                <p className="text-xs text-muted-foreground">Celebrate when you reach savings goals</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.financialAlerts?.goalMilestones}
              onChange={(e) => handleToggle('financialAlerts', 'goalMilestones', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="TrendingUp" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Spending Anomalies</p>
                <p className="text-xs text-muted-foreground">AI-detected unusual spending patterns</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.financialAlerts?.spendingAnomalies}
              onChange={(e) => handleToggle('financialAlerts', 'spendingAnomalies', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Wallet" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Low Balance Alerts</p>
                <p className="text-xs text-muted-foreground">Notify when account balance is low</p>
              </div>
            </div>
            <Checkbox
              checked={settings?.financialAlerts?.accountBalance}
              onChange={(e) => handleToggle('financialAlerts', 'accountBalance', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Report Frequency */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Report Frequency</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Budget Reports"
            options={frequencyOptions}
            value={settings?.frequency?.budgetReports}
            onChange={(value) => handleToggle('frequency', 'budgetReports', value)}
          />

          <Select
            label="Spending Summary"
            options={frequencyOptions}
            value={settings?.frequency?.spendingSummary}
            onChange={(value) => handleToggle('frequency', 'spendingSummary', value)}
          />

          <Select
            label="Goal Progress"
            options={frequencyOptions}
            value={settings?.frequency?.goalProgress}
            onChange={(value) => handleToggle('frequency', 'goalProgress', value)}
          />
        </div>
      </div>
      {/* Quiet Hours */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Quiet Hours</h3>
            <p className="text-sm text-muted-foreground">Disable notifications during specified hours</p>
          </div>
          <Checkbox
            checked={settings?.quietHours?.enabled}
            onChange={(e) => handleToggle('quietHours', 'enabled', e?.target?.checked)}
          />
        </div>

        {settings?.quietHours?.enabled && (
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Start Time</label>
              <input
                type="time"
                value={settings?.quietHours?.startTime}
                onChange={(e) => handleToggle('quietHours', 'startTime', e?.target?.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">End Time</label>
              <input
                type="time"
                value={settings?.quietHours?.endTime}
                onChange={(e) => handleToggle('quietHours', 'endTime', e?.target?.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPreferences;