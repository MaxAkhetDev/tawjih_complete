import React, { useState } from 'react';
import { User, FileText, Image as ImageIcon } from 'lucide-react';
import { getFileUrl, isImageFile } from '../../utils/fileUtils';

interface FileDisplayProps {
  filePath: string | null | undefined;
  alt?: string;
  className?: string;
  fallbackIcon?: 'user' | 'file' | 'image';
  showFileName?: boolean;
  onClick?: () => void;
  isAvatar?: boolean;
}

const FileDisplay: React.FC<FileDisplayProps> = ({
  filePath,
  alt = '',
  className = '',
  fallbackIcon = 'user',
  showFileName = false,
  onClick,
  isAvatar = false
}) => {
  const [imageError, setImageError] = useState(false);
  const [loading, setLoading] = useState(true);
  const fileUrl = getFileUrl(filePath);
  const isImage = isImageFile(filePath);

  const getFallbackIcon = () => {
    const iconClass = "h-10 w-10 text-gray-400";
    switch (fallbackIcon) {
      case 'file':
        return <FileText className={iconClass} />;
      case 'image':
        return <ImageIcon className={iconClass} />;
      case 'user':
      default:
        return <User className={iconClass} />;
    }
  };

  const handleImageError = () => {
    setImageError(true);
    setLoading(false);
  };

  const handleImageLoad = () => {
    console.log('✅ Image chargée avec succès:', fileUrl);
    setLoading(false);
  };

  // Ne pas afficher le fallback trop rapidement
  if (!filePath) {
    console.log('📄 Pas de filePath fourni');
    return (
      <div 
        className={`bg-gray-100 flex flex-col items-center justify-center ${className} ${onClick ? 'cursor-pointer hover:bg-gray-200' : ''}`}
        onClick={onClick}
      >
        {getFallbackIcon()}
        {showFileName && (
          <span className="text-xs text-gray-500 mt-2 text-center">
            Aucun fichier
          </span>
        )}
      </div>
    );
  }

  if (!fileUrl) {
    console.log('🔗 Pas d\'URL générée pour:', filePath);
    return (
      <div 
        className={`bg-red-100 flex flex-col items-center justify-center ${className} ${onClick ? 'cursor-pointer hover:bg-red-200' : ''}`}
        onClick={onClick}
      >
        {getFallbackIcon()}
        {showFileName && (
          <span className="text-xs text-red-500 mt-2 text-center">
            URL invalide
          </span>
        )}
      </div>
    );
  }

  if (!isImage) {
    console.log('📎 Fichier non-image:', filePath);
    return (
      <div 
        className={`bg-blue-100 flex flex-col items-center justify-center ${className} ${onClick ? 'cursor-pointer hover:bg-blue-200' : ''}`}
        onClick={onClick}
      >
        {getFallbackIcon()}
        {showFileName && filePath && (
          <span className="text-xs text-blue-500 mt-2 text-center truncate max-w-full">
            {filePath.split('/').pop() || 'Fichier'}
          </span>
        )}
      </div>
    );
  }

  if (imageError) {
    console.log('🚫 Erreur d\'image pour:', fileUrl);
    return (
      <div 
        className={`bg-orange-100 flex flex-col items-center justify-center ${className} ${onClick ? 'cursor-pointer hover:bg-orange-200' : ''}`}
        onClick={onClick}
      >
        {getFallbackIcon()}
        {showFileName && filePath && (
          <span className="text-xs text-orange-500 mt-2 text-center truncate max-w-full">
            Erreur: {filePath.split('/').pop()}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${onClick ? 'cursor-pointer' : ''}`} onClick={onClick}>
      {loading && (
        <div className={`absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center ${className}`}>
          <div className="text-xs text-gray-500">Chargement...</div>
        </div>
      )}
      <img
        src={fileUrl}
        alt={alt}
        className={`${className} ${loading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200 ${
          isAvatar 
            ? 'absolute inset-0 w-full h-full object-cover object-center' 
            : ''
        }`}
        onError={handleImageError}
        onLoad={handleImageLoad}
        loading="lazy"
      />
      {showFileName && filePath && (
        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 truncate">
          {filePath.split('/').pop()}
        </div>
      )}
    </div>
  );
};

export default FileDisplay;
