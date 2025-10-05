import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SpendingAnomalyDetection = ({ anomalies, onDismissAnomaly, onSetAlert }) => {
  const [selectedAnomaly, setSelectedAnomaly] = useState(null);
  const [alertSettings, setAlertSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    threshold: 20
  });

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-error bg-error/10 border-error/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-accent bg-accent/10 border-accent/20';
      default: return 'text-muted-foreground bg-muted/50 border-border';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'Info';
      default: return 'Bell';
    }
  };

  const getAnomalyTypeIcon = (type) => {
    switch (type) {
      case 'unusual_amount': return 'DollarSign';
      case 'frequency_spike': return 'TrendingUp';
      case 'new_merchant': return 'Store';
      case 'category_shift': return 'ArrowRightLeft';
      case 'time_pattern': return 'Clock';
      default: return 'AlertCircle';
    }
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleDismiss = (anomalyId) => {
    onDismissAnomaly(anomalyId);
    if (selectedAnomaly?.id === anomalyId) {
      setSelectedAnomaly(null);
    }
  };

  const handleAlertSettingsUpdate = () => {
    onSetAlert(alertSettings);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-warning rounded-lg flex items-center justify-center">
            <Icon name="Shield" size={20} color="white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Spending Anomaly Detection</h2>
            <p className="text-sm text-muted-foreground">AI-powered alerts for unusual spending patterns</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Settings"
            iconSize={14}
            onClick={() => setSelectedAnomaly('settings')}
          >
            Alert Settings
          </Button>
        </div>
      </div>
      {/* Anomaly Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-error/5 rounded-lg p-4 border border-error/20">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertTriangle" size={16} className="text-error" />
            <span className="text-sm font-medium text-error">High Priority</span>
          </div>
          <div className="text-2xl font-bold text-foreground">
            {anomalies?.filter(a => a?.severity === 'high')?.length}
          </div>
        </div>

        <div className="bg-warning/5 rounded-lg p-4 border border-warning/20">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertCircle" size={16} className="text-warning" />
            <span className="text-sm font-medium text-warning">Medium Priority</span>
          </div>
          <div className="text-2xl font-bold text-foreground">
            {anomalies?.filter(a => a?.severity === 'medium')?.length}
          </div>
        </div>

        <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Info" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">Low Priority</span>
          </div>
          <div className="text-2xl font-bold text-foreground">
            {anomalies?.filter(a => a?.severity === 'low')?.length}
          </div>
        </div>

        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Last Updated</span>
          </div>
          <div className="text-sm font-medium text-foreground">
            2 hours ago
          </div>
        </div>
      </div>
      {/* Anomaly List */}
      <div className="space-y-4">
        {anomalies?.map((anomaly) => (
          <div 
            key={anomaly?.id}
            className={`bg-muted/30 rounded-lg p-4 border transition-all duration-200 cursor-pointer hover:bg-muted/50 ${
              selectedAnomaly?.id === anomaly?.id ? 'ring-2 ring-primary border-primary/50' : 'border-border'
            }`}
            onClick={() => setSelectedAnomaly(anomaly)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name={getAnomalyTypeIcon(anomaly?.type)} size={16} className="text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-medium text-foreground">{anomaly?.title}</h3>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(anomaly?.severity)}`}>
                      {anomaly?.severity?.charAt(0)?.toUpperCase() + anomaly?.severity?.slice(1)}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{anomaly?.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>Detected: {formatDate(anomaly?.detectedAt)}</span>
                    <span>Amount: ${anomaly?.amount?.toLocaleString()}</span>
                    <span>Category: {anomaly?.category}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  iconSize={14}
                  onClick={(e) => {
                    e?.stopPropagation();
                    handleDismiss(anomaly?.id);
                  }}
                />
                <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
              </div>
            </div>

            {selectedAnomaly?.id === anomaly?.id && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2">Analysis Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Confidence:</span>
                        <span className="font-medium text-foreground">{anomaly?.confidence}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Deviation:</span>
                        <span className="font-medium text-foreground">{anomaly?.deviation}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Historical Average:</span>
                        <span className="font-medium text-foreground">${anomaly?.historicalAverage?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2">Recommendations</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {anomaly?.recommendations?.map((rec, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Icon name="ChevronRight" size={12} className="mt-0.5 flex-shrink-0" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Alert Settings Modal */}
      {selectedAnomaly === 'settings' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-300 p-4">
          <div className="bg-card rounded-lg border border-border p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Alert Settings</h3>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                iconSize={16}
                onClick={() => setSelectedAnomaly(null)}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-foreground">Email Notifications</span>
                  <p className="text-xs text-muted-foreground">Receive alerts via email</p>
                </div>
                <button
                  onClick={() => setAlertSettings(prev => ({ ...prev, emailNotifications: !prev?.emailNotifications }))}
                  className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                    alertSettings?.emailNotifications ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                    alertSettings?.emailNotifications ? 'translate-x-5' : 'translate-x-1'
                  }`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-foreground">Push Notifications</span>
                  <p className="text-xs text-muted-foreground">Receive instant alerts</p>
                </div>
                <button
                  onClick={() => setAlertSettings(prev => ({ ...prev, pushNotifications: !prev?.pushNotifications }))}
                  className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                    alertSettings?.pushNotifications ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                    alertSettings?.pushNotifications ? 'translate-x-5' : 'translate-x-1'
                  }`} />
                </button>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Alert Threshold</label>
                <p className="text-xs text-muted-foreground mb-2">Minimum deviation percentage to trigger alerts</p>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={alertSettings?.threshold}
                  onChange={(e) => setAlertSettings(prev => ({ ...prev, threshold: parseInt(e?.target?.value) }))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>5%</span>
                  <span className="font-medium text-foreground">{alertSettings?.threshold}%</span>
                  <span>50%</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedAnomaly(null)}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleAlertSettingsUpdate}
              >
                Save Settings
              </Button>
            </div>
          </div>
        </div>
      )}
      {anomalies?.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="CheckCircle" size={32} className="text-success" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">No Anomalies Detected</h3>
          <p className="text-sm text-muted-foreground">Your spending patterns look normal. Keep up the good work!</p>
        </div>
      )}
    </div>
  );
};

export default SpendingAnomalyDetection;