// Utilitaire pour gérer les URLs d'images avec les problèmes CORS
export const getImageUrl = (filePath: string | undefined | null): string | undefined => {
  if (!filePath) return undefined;
  
  // Si c'est déjà une URL complète
  if (filePath.startsWith('http')) {
    return filePath;
  }
  
  // Construire l'URL complète
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
  
  // Si le chemin commence par storage/, on l'utilise tel quel
  if (filePath.startsWith('storage/')) {
    return `${baseUrl}/${filePath}`;
  }
  
  // Sinon, on assume que c'est dans storage/
  return `${baseUrl}/storage/${filePath}`;
};

// Test si une URL d'image est accessible (sans CORS)
export const testImageUrl = (url: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
};
