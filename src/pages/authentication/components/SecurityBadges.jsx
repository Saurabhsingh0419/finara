import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'Bank-Level Security',
      description: '256-bit SSL encryption'
    },
    {
      icon: 'Lock',
      title: 'Data Protection',
      description: 'GDPR & SOC 2 compliant'
    },
    {
      icon: 'Eye',
      title: 'Privacy First',
      description: 'Your data stays private'
    },
    {
      icon: 'Zap',
      title: 'Secure Processing',
      description: 'Real-time fraud detection'
    }
  ];

  const trustBadges = [
    {
      name: 'SSL Secured',
      icon: 'ShieldCheck',
      color: 'text-green-600'
    },
    {
      name: 'FDIC Insured',
      icon: 'Building2',
      color: 'text-blue-600'
    },
    {
      name: 'SOC 2 Certified',
      icon: 'Award',
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Security Features */}
      <div className="grid grid-cols-2 gap-4">
        {securityFeatures?.map((feature, index) => (
          <div
            key={index}
            className="flex items-start space-x-3 p-4 bg-muted/50 rounded-lg border border-border/50"
          >
            <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name={feature?.icon} size={16} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground mb-1">
                {feature?.title}
              </h4>
              <p className="text-xs text-muted-foreground">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Trust Badges */}
      <div className="flex items-center justify-center space-x-6 py-4 border-t border-border">
        {trustBadges?.map((badge, index) => (
          <div key={index} className="flex items-center space-x-2">
            <Icon name={badge?.icon} size={16} className={badge?.color} />
            <span className="text-xs font-medium text-muted-foreground">
              {badge?.name}
            </span>
          </div>
        ))}
      </div>
      {/* Security Notice */}
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-accent mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="text-sm font-medium text-foreground mb-1">
              Your Security is Our Priority
            </h4>
            <p className="text-xs text-muted-foreground">
              Finara uses industry-leading security measures to protect your financial data. 
              We never store your banking credentials and all connections are encrypted end-to-end.
            </p>
          </div>
        </div>
      </div>
      {/* Connection Status */}
      <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span>Secure connection established</span>
        <Icon name="ShieldCheck" size={12} className="text-green-600" />
      </div>
    </div>
  );
};

export default SecurityBadges;