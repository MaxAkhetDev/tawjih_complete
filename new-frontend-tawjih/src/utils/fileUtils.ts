// Utilitaires pour la gestion des URLs de fichiers Laravel

/**
 * Construit l'URL complète pour accéder aux fichiers stockés dans Laravel storage
 * @param filePath - Le chemin du fichier retourné par l'API (ex: "profiles/photo.jpg" ou "/storage/profiles/photo.jpg")
 * @returns L'URL complète pour accéder au fichier
 */
export const getFileUrl = (filePath: string | null | undefined): string | null => {
  if (!filePath) return null;
  
  const baseUrl = import.meta.env.VITE_STORAGE_URL || import.meta.env.VITE_API_URL || 'http://localhost:8000';
  
  // Si le chemin commence déjà par http/https, on le retourne tel quel
  if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
    return filePath;
  }
  
  // Si le chemin commence par /storage, on ajoute juste le domaine
  if (filePath.startsWith('/storage/')) {
    return `${baseUrl}${filePath}`;
  }
  
  // Si le chemin commence par storage/ (sans /), on ajoute le / manquant
  if (filePath.startsWith('storage/')) {
    return `${baseUrl}/${filePath}`;
  }
  
  // Sinon, on assume que c'est un chemin relatif dans storage
  return `${baseUrl}/storage/${filePath}`;
};

/**
 * Génère plusieurs URLs possibles pour un fichier et teste leur accessibilité
 * @param filePath - Le chemin du fichier
 * @returns Une promesse qui résout avec la première URL accessible
 */
export const getWorkingFileUrl = async (filePath: string | null | undefined): Promise<string | null> => {
  if (!filePath) return null;
  
  const possibleUrls = [
    getFileUrl(filePath),
    `http://localhost:8000/storage/${filePath}`,
    `http://127.0.0.1:8000/storage/${filePath}`,
    `http://localhost:8000/public/storage/${filePath}`,
    `http://localhost:8000/${filePath}`,
  ].filter(Boolean) as string[];
  
  for (const url of possibleUrls) {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      if (response.ok) {
        console.log('✅ URL accessible trouvée:', url);
        return url;
      }
    } catch (error) {
      // Continue avec l'URL suivante
    }
  }
  
  console.warn('❌ Aucune URL accessible trouvée pour:', filePath);
  return possibleUrls[0] || null; // Retourne la première par défaut
};

/**
 * Construit l'URL pour les photos de profil
 * @param profilePicture - Le chemin de la photo de profil
 * @returns L'URL complète de la photo ou null
 */
export const getProfilePictureUrl = (profilePicture: string | null | undefined): string | null => {
  return getFileUrl(profilePicture);
};

/**
 * Construit l'URL pour les documents/certificats
 * @param documentPath - Le chemin du document
 * @returns L'URL complète du document ou null
 */
export const getDocumentUrl = (documentPath: string | null | undefined): string | null => {
  return getFileUrl(documentPath);
};

/**
 * Vérifie si une URL de fichier est valide
 * @param fileUrl - L'URL à vérifier
 * @returns true si l'URL semble valide
 */
export const isValidFileUrl = (fileUrl: string | null | undefined): boolean => {
  if (!fileUrl) return false;
  
  try {
    new URL(fileUrl);
    return true;
  } catch {
    return false;
  }
};

/**
 * Obtient l'extension d'un fichier à partir de son URL ou chemin
 * @param filePath - Le chemin ou URL du fichier
 * @returns L'extension du fichier (sans le point) ou null
 */
export const getFileExtension = (filePath: string | null | undefined): string | null => {
  if (!filePath) return null;
  
  const lastDot = filePath.lastIndexOf('.');
  if (lastDot === -1) return null;
  
  return filePath.substring(lastDot + 1).toLowerCase();
};

/**
 * Vérifie si un fichier est une image basé sur son extension
 * @param filePath - Le chemin ou URL du fichier
 * @returns true si c'est une image
 */
export const isImageFile = (filePath: string | null | undefined): boolean => {
  const extension = getFileExtension(filePath);
  if (!extension) return false;
  
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp'];
  return imageExtensions.includes(extension);
};

/**
 * Construit l'URL de download pour un fichier avec authentification
 * @param fileId - L'ID du fichier dans la base de données
 * @param fileName - Le nom du fichier (optionnel, pour le download)
 * @returns L'URL pour télécharger le fichier
 */
export const getDownloadUrl = (fileId: string | number, fileName?: string): string => {
  const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
  const downloadUrl = `${baseUrl}/api/v1/fichiers/${fileId}/download`;
  
  if (fileName) {
    return `${downloadUrl}?filename=${encodeURIComponent(fileName)}`;
  }
  
  return downloadUrl;
};

export default {
  getFileUrl,
  getProfilePictureUrl,
  getDocumentUrl,
  isValidFileUrl,
  getFileExtension,
  isImageFile,
  getDownloadUrl
};
