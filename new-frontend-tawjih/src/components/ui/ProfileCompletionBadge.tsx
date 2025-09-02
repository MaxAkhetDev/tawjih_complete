import React from 'react';
import { CheckCircle, AlertCircle, Clock } from 'lucide-react';

interface ProfileCompletionBadgeProps {
  percentage: number;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export const ProfileCompletionBadge: React.FC<ProfileCompletionBadgeProps> = ({
  percentage,
  size = 'md',
  showText = true,
  className = ''
}) => {
  const getIcon = () => {
    if (percentage >= 100) return <CheckCircle className="h-4 w-4" />;
    if (percentage >= 75) return <Clock className="h-4 w-4" />;
    return <AlertCircle className="h-4 w-4" />;
  };

  const getColorClasses = () => {
    if (percentage >= 100) return 'bg-green-100 text-green-800 border-green-200';
    if (percentage >= 75) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (percentage >= 50) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-2 py-1 text-xs';
      case 'lg':
        return 'px-4 py-2 text-base';
      default:
        return 'px-3 py-1 text-sm';
    }
  };

  return (
    <span 
      className={`inline-flex items-center gap-1 rounded-full border font-medium ${getColorClasses()} ${getSizeClasses()} ${className}`}
    >
      {getIcon()}
      {showText && (
        <span>
          {percentage}% {percentage >= 100 ? 'Complet' : 'Complété'}
        </span>
      )}
    </span>
  );
};
