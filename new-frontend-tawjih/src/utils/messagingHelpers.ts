// Utilitaires pour adapter les données du backend Laravel aux besoins du frontend

export const formatUserName = (user: { first_name: string; last_name: string }) => {
  return `${user.first_name} ${user.last_name}`;
};

export const getUserInitial = (user: { first_name: string; last_name: string }) => {
  return user.first_name.charAt(0).toUpperCase();
};

export const formatMessageTime = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

  if (diffInHours < 24) {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  } else if (diffInHours < 24 * 7) {
    return date.toLocaleDateString('fr-FR', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
  } else {
    return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit' });
  }
};

export const getRoleDisplayName = (role: string) => {
  const roleMap: Record<string, string> = {
    'etudiant': 'Étudiant',
    'secretaire': 'Secrétaire',
    'employee': 'Employé',
    'admin': 'Administrateur'
  };
  return roleMap[role] || role;
};

export const truncateMessage = (content: string, maxLength = 50) => {
  if (content.length <= maxLength) return content;
  return content.substring(0, maxLength) + '...';
};
