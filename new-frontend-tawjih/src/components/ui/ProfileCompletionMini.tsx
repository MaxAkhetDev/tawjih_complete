import React from 'react';
import { CheckCircle, AlertTriangle, Clock } from 'lucide-react';

interface ProfileCompletionMiniProps {
  percentage: number;
  className?: string;
}

export const ProfileCompletionMini: React.FC<ProfileCompletionMiniProps> = ({
  percentage,
  className = ''
}) => {
  const getIcon = () => {
    if (percentage >= 100) return <CheckCircle className="h-3 w-3" />;
    if (percentage >= 75) return <Clock className="h-3 w-3" />;
    return <AlertTriangle className="h-3 w-3" />;
  };

  const getColorClasses = () => {
    if (percentage >= 100) return 'bg-green-100 text-green-700 border-green-200';
    if (percentage >= 75) return 'bg-blue-100 text-blue-700 border-blue-200';
    if (percentage >= 50) return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-red-100 text-red-700 border-red-200';
  };

  return (
    <span 
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${getColorClasses()} ${className}`}
    >
      {getIcon()}
      <span>{percentage}%</span>
    </span>
  );
};
