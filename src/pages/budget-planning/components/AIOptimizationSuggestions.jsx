import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIOptimizationSuggestions = ({ suggestions, onImplementSuggestion }) => {
  const [implementingId, setImplementingId] = useState(null);

  const handleImplement = async (suggestionId) => {
    setImplementingId(suggestionId);
    await onImplementSuggestion(suggestionId);
    setImplementingId(null);
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-success bg-success/10 border-success/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-muted-foreground bg-muted/50 border-border';
      default: return 'text-muted-foreground bg-muted/50 border-border';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'reduce': return 'TrendingDown';
      case 'reallocate': return 'ArrowRightLeft';
      case 'optimize': return 'Zap';
      case 'automate': return 'Bot';
      default: return 'Lightbulb';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Brain" size={20} color="white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">AI Optimization Suggestions</h2>
            <p className="text-sm text-muted-foreground">Personalized recommendations based on your spending patterns</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Clock" size={14} />
          <span>Updated 2 hours ago</span>
        </div>
      </div>
      <div className="space-y-4">
        {suggestions?.map((suggestion) => (
          <div key={suggestion?.id} className="bg-muted/30 rounded-lg p-4 border border-border">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name={getTypeIcon(suggestion?.type)} size={16} color="white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground mb-1">{suggestion?.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{suggestion?.description}</p>
                  <div className="flex items-center space-x-4">
                    <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(suggestion?.impact)}`}>
                      {suggestion?.impact?.charAt(0)?.toUpperCase() + suggestion?.impact?.slice(1)} Impact
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Potential savings: <span className="font-medium text-success">${suggestion?.potentialSavings?.toLocaleString()}/month</span>
                    </div>
                  </div>
                </div>
              </div>
              <Button
                variant={suggestion?.implemented ? "secondary" : "default"}
                size="sm"
                loading={implementingId === suggestion?.id}
                disabled={suggestion?.implemented}
                onClick={() => handleImplement(suggestion?.id)}
                iconName={suggestion?.implemented ? "Check" : "ArrowRight"}
                iconPosition="right"
                iconSize={14}
              >
                {suggestion?.implemented ? 'Implemented' : 'Apply'}
              </Button>
            </div>

            {suggestion?.details && (
              <div className="bg-background/50 rounded-md p-3 mt-3">
                <h4 className="text-sm font-medium text-foreground mb-2">Implementation Details:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {suggestion?.details?.map((detail, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <Icon name="ChevronRight" size={12} className="mt-0.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {suggestion?.confidence && (
              <div className="mt-3 flex items-center space-x-2">
                <span className="text-xs text-muted-foreground">AI Confidence:</span>
                <div className="flex-1 bg-muted rounded-full h-1.5 max-w-20">
                  <div 
                    className="bg-primary h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${suggestion?.confidence}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-foreground">{suggestion?.confidence}%</span>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-accent/5 rounded-lg border border-accent/20">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="Target" size={16} className="text-accent" />
          <span className="text-sm font-medium text-accent">Total Optimization Potential</span>
        </div>
        <div className="text-2xl font-bold text-foreground">
          ${suggestions?.reduce((sum, s) => sum + s?.potentialSavings, 0)?.toLocaleString()}
          <span className="text-sm font-normal text-muted-foreground ml-2">per month</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Implementing all suggestions could save you ${(suggestions?.reduce((sum, s) => sum + s?.potentialSavings, 0) * 12)?.toLocaleString()} annually
        </p>
      </div>
    </div>
  );
};

export default AIOptimizationSuggestions;