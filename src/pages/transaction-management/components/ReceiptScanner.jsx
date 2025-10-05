import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReceiptScanner = ({ onReceiptProcessed }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStatus, setProcessingStatus] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e?.dataTransfer?.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e?.target?.files);
    handleFiles(files);
  };

  const handleFiles = async (files) => {
    const validFiles = files?.filter(file => 
      file?.type?.startsWith('image/') && file?.size <= 10 * 1024 * 1024 // 10MB limit
    );

    if (validFiles?.length === 0) {
      alert('Please select valid image files (max 10MB each)');
      return;
    }

    for (const file of validFiles) {
      await processReceipt(file);
    }
  };

  const processReceipt = async (file) => {
    setIsProcessing(true);
    setProcessingStatus('Uploading receipt...');

    try {
      // Simulate Google Gemini API processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      setProcessingStatus('Analyzing receipt with AI...');
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      setProcessingStatus('Extracting transaction details...');
      
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock extracted transaction data
      const extractedData = {
        id: `receipt-${Date.now()}`,
        description: 'Whole Foods Market',
        amount: 87.45,
        category: 'food',
        date: new Date()?.toISOString()?.split('T')?.[0],
        merchant: 'Whole Foods Market',
        items: [
          { name: 'Organic Bananas', price: 3.99 },
          { name: 'Greek Yogurt', price: 5.49 },
          { name: 'Salmon Fillet', price: 18.99 },
          { name: 'Mixed Greens', price: 4.99 },
          { name: 'Olive Oil', price: 12.99 },
          { name: 'Bread', price: 3.49 },
          { name: 'Tax', price: 6.51 }
        ],
        confidence: 0.94,
        receiptImage: URL.createObjectURL(file)
      };

      setProcessingStatus('Transaction extracted successfully!');
      
      // Call the callback with extracted data
      if (onReceiptProcessed) {
        onReceiptProcessed(extractedData);
      }

      setTimeout(() => {
        setIsProcessing(false);
        setProcessingStatus('');
      }, 1000);

    } catch (error) {
      console.error('Receipt processing error:', error);
      setProcessingStatus('Error processing receipt. Please try again.');
      setTimeout(() => {
        setIsProcessing(false);
        setProcessingStatus('');
      }, 2000);
    }
  };

  const openFileDialog = () => {
    fileInputRef?.current?.click();
  };

  const openCamera = () => {
    // For mobile devices, this would open the camera
    if (navigator.mediaDevices && navigator.mediaDevices?.getUserMedia) {
      fileInputRef?.current?.click(); // Fallback to file input for now
    } else {
      fileInputRef?.current?.click();
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">AI Receipt Scanner</h3>
          <p className="text-sm text-muted-foreground">
            Upload receipt images to automatically extract transaction details
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Zap" size={20} className="text-primary" />
          <span className="text-sm font-medium text-primary">AI Powered</span>
        </div>
      </div>

      {isProcessing ? (
        <div className="border-2 border-dashed border-primary rounded-lg p-8 text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <div>
              <p className="text-lg font-medium text-foreground">Processing Receipt</p>
              <p className="text-sm text-muted-foreground">{processingStatus}</p>
            </div>
            <div className="w-full max-w-xs bg-muted rounded-full h-2">
              <div className="bg-primary h-2 rounded-full transition-all duration-300 w-3/4"></div>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
            isDragOver 
              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="Upload" size={32} className="text-primary" />
            </div>
            
            <div>
              <p className="text-lg font-medium text-foreground mb-2">
                Drop receipt images here
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Supports JPG, PNG, HEIC up to 10MB each
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="default"
                onClick={openFileDialog}
                iconName="FolderOpen"
                iconPosition="left"
              >
                Browse Files
              </Button>
              
              <Button
                variant="outline"
                onClick={openCamera}
                iconName="Camera"
                iconPosition="left"
                className="sm:hidden"
              >
                Take Photo
              </Button>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Icon name="Shield" size={14} />
                <span>Secure Processing</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="Zap" size={14} />
                <span>Instant Results</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="CheckCircle" size={14} />
                <span>94% Accuracy</span>
              </div>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            capture="environment"
          />
        </div>
      )}

      {/* Processing Tips */}
      <div className="mt-4 p-4 bg-muted/50 rounded-lg">
        <h4 className="text-sm font-medium text-foreground mb-2">Tips for best results:</h4>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Ensure receipt is well-lit and clearly visible</li>
          <li>• Include the entire receipt from top to bottom</li>
          <li>• Avoid shadows and reflections</li>
          <li>• Keep the receipt flat and straight</li>
        </ul>
      </div>
    </div>
  );
};

export default ReceiptScanner;