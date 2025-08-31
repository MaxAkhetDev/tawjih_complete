import React from 'react';
import { User } from 'lucide-react';
import { getFileUrl } from '../../utils/fileUtils';

interface AvatarProps {
  imagePath?: string | null;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  onClick?: () => void;
}

const Avatar: React.FC<AvatarProps> = ({
  imagePath,
  alt = 'Avatar',
  size = 'md',
  className = '',
  onClick
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10', 
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6', 
    xl: 'h-8 w-8'
  };

  const imageUrl = getFileUrl(imagePath);
  const [imageError, setImageError] = React.useState(false);
  const [imageLoaded, setImageLoaded] = React.useState(false);

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  const handleImageLoad = () => {
    setImageError(false);
    setImageLoaded(true);
  };

  return (
    <div 
      className={`
        ${sizeClasses[size]} 
        rounded-xl 
        overflow-hidden 
        bg-gray-100 
        relative
        flex 
        items-center 
        justify-center
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {/* Image */}
      {imageUrl && !imageError && (
        <img
          src={imageUrl}
          alt={alt}
          className={`
            absolute 
            inset-0 
            w-full 
            h-full 
            object-cover 
            object-center
            transition-opacity 
            duration-200
            ${imageLoaded ? 'opacity-100' : 'opacity-0'}
          `}
          onError={handleImageError}
          onLoad={handleImageLoad}
          loading="lazy"
        />
      )}
      
      {/* Fallback Icon */}
      {(!imageUrl || imageError || !imageLoaded) && (
        <User 
          className={`${iconSizes[size]} text-gray-400`} 
        />
      )}
      
      {/* Loading state */}
      {imageUrl && !imageLoaded && !imageError && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
    </div>
  );
};

export default Avatar;
