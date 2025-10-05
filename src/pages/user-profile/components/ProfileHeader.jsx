import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProfileHeader = ({ user, onPhotoUpdate }) => {
  const [isUploading, setIsUploading] = useState(false);

  const handlePhotoUpload = async (event) => {
    const file = event?.target?.files?.[0];
    if (!file) return;

    setIsUploading(true);
    // Mock upload process
    setTimeout(() => {
      onPhotoUpdate(URL.createObjectURL(file));
      setIsUploading(false);
    }, 2000);
  };

  const userInitials = user?.firstName && user?.lastName 
    ? `${user?.firstName?.charAt(0)}${user?.lastName?.charAt(0)}`
    : user?.email?.charAt(0)?.toUpperCase() || 'U';

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
        {/* Profile Photo */}
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-muted">
            {user?.profilePhoto ? (
              <Image
                src={user?.profilePhoto}
                alt={`${user?.firstName} ${user?.lastName}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-semibold">
                {userInitials}
              </div>
            )}
          </div>
          
          {/* Upload Button */}
          <label className="absolute -bottom-2 -right-2 cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
              disabled={isUploading}
            />
            <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-md hover:bg-primary/90 transition-colors">
              {isUploading ? (
                <Icon name="Loader2" size={16} className="animate-spin" />
              ) : (
                <Icon name="Camera" size={16} />
              )}
            </div>
          </label>
        </div>

        {/* User Info */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">
                {user?.firstName} {user?.lastName}
              </h1>
              <p className="text-muted-foreground">{user?.email}</p>
              <div className="flex items-center mt-2 space-x-4 text-sm text-muted-foreground">
                <span className="flex items-center">
                  <Icon name="Calendar" size={16} className="mr-1" />
                  Joined {new Date(user.createdAt)?.toLocaleDateString()}
                </span>
                <span className="flex items-center">
                  <Icon name="Shield" size={16} className="mr-1" />
                  {user?.isVerified ? 'Verified' : 'Unverified'}
                </span>
              </div>
            </div>

            {/* Verification Status */}
            <div className="mt-4 sm:mt-0">
              {user?.isVerified ? (
                <div className="flex items-center px-3 py-1 bg-success/10 text-success rounded-full text-sm">
                  <Icon name="CheckCircle" size={16} className="mr-1" />
                  Verified Account
                </div>
              ) : (
                <Button variant="outline" size="sm" iconName="AlertCircle" iconPosition="left">
                  Complete Verification
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;