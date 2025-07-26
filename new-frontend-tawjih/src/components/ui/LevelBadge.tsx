// @ts-nocheck
import React from 'react';

const LevelBadge = ({ level }) => {
  const getLevelStyles = () => {
    const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
    
    switch (level) {
      case 'A1':
        return `${baseClasses} bg-red-100 text-red-800`;
      case 'A2':
        return `${baseClasses} bg-orange-100 text-orange-800`;
      case 'B1':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case 'B2':
        return `${baseClasses} bg-blue-100 text-blue-800`;
      case 'C1':
        return `${baseClasses} bg-purple-100 text-purple-800`;
      case 'C2':
        return `${baseClasses} bg-green-100 text-green-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  return (
    <span className={getLevelStyles()}>
      {level}
    </span>
  );
};

export default LevelBadge;