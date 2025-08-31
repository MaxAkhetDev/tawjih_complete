import React, { useState, useEffect } from 'react';

interface ImageDebugProps {
  imageUrl: string;
}

const ImageDebugTester: React.FC<ImageDebugProps> = ({ imageUrl }) => {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [errorDetails, setErrorDetails] = useState<string>('');

  useEffect(() => {
    const testImage = () => {
      const img = new Image();
      
      img.onload = () => {
        console.log('✅ Image loaded successfully:', imageUrl);
        setStatus('success');
      };
      
      img.onerror = (e) => {
        console.error('❌ Image failed to load:', imageUrl, e);
        setStatus('error');
        setErrorDetails('Failed to load image');
      };
      
      // Test direct
      img.src = imageUrl;
      
      // Test avec timeout
      setTimeout(() => {
        if (status === 'loading') {
          setStatus('error');
          setErrorDetails('Timeout - Image took too long to load');
        }
      }, 5000);
    };

    testImage();
  }, [imageUrl]);

  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-semibold mb-2">Image Debug Test</h3>
      <p className="text-sm text-gray-600 mb-2">URL: {imageUrl}</p>
      
      <div className={`p-2 rounded ${
        status === 'loading' ? 'bg-yellow-100 text-yellow-800' :
        status === 'success' ? 'bg-green-100 text-green-800' :
        'bg-red-100 text-red-800'
      }`}>
        Status: {status}
        {errorDetails && <div>Error: {errorDetails}</div>}
      </div>
      
      {status === 'success' && (
        <div className="mt-2">
          <img src={imageUrl} alt="Test" className="max-w-20 max-h-20 object-cover rounded" />
        </div>
      )}
    </div>
  );
};

export default ImageDebugTester;
