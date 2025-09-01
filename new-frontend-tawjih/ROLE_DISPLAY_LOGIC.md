# 🎭 Logique d'affichage des rôles dans la messagerie

## 📋 **Règles d'affichage des rôles** :

### **Vue Étudiant** :
- ❌ **Aucun rôle affiché** pour les conseillers/employés/secrétaires/admins
- ✅ **Badge "👑 Responsable"** pour identifier son conseiller assigné
- 💭 **Logique** : L'étudiant sait juste que ce sont les responsables de l'application

### **Vue Employé/Secrétaire/Admin** :
- ✅ **Rôle "Étudiant" affiché** avec icône et badge
- ❌ **Aucun rôle affiché** pour les autres employés/secrétaires/admins
- 💭 **Logique** : Ils doivent savoir qu'ils parlent à un étudiant, mais se connaissent entre eux

---

## 🔧 **Implémentation technique** :

### **Fonction de contrôle** :
```typescript
const shouldShowRole = (contactRole: string) => {
  if (isStudent) {
    return false; // Les étudiants ne voient jamais les rôles
  }
  
  // Les non-étudiants voient seulement le rôle des étudiants
  return contactRole === 'etudiant';
};
```

### **Application dans l'interface** :
- **Liste des contacts** : Icône et badge conditionnels
- **Header de conversation** : Rôle affiché seulement si nécessaire
- **Modal de diffusion** : Seulement les noms (pas de rôles)

---

## 📱 **Exemples d'affichage** :

### **Étudiant voit** :
```
💬 Conseillers disponibles
┌─────────────────────────────┐
│ 👑 Responsable              │
│ Jean Dupont                 │
│ jean.dupont@exemple.com     │
├─────────────────────────────┤
│ Marie Martin                │
│ marie.martin@exemple.com    │
├─────────────────────────────┤
│ Paul Durand                 │
│ paul.durand@exemple.com     │
└─────────────────────────────┘
```

### **Employé voit** :
```
📚 Étudiants disponibles
┌─────────────────────────────┐
│ 👤 Étudiant                 │
│ Ahmed Benali                │
│ ahmed.benali@exemple.com    │
├─────────────────────────────┤
│ 👤 Étudiant                 │
│ Fatima Zahra                │
│ fatima.zahra@exemple.com    │
├─────────────────────────────┤
│ Sophie Laurent              │ ← Pas de rôle (c'est un autre employé)
│ sophie.laurent@exemple.com  │
└─────────────────────────────┘
```

---

## ✅ **Avantages de cette approche** :

### **1. Clarté pour les employés** :
- Identification immédiate des étudiants avec qui ils discutent
- Pas de confusion avec les rôles internes (employé/secrétaire/admin)

### **2. Simplicité pour les étudiants** :
- Interface épurée sans terminologie administrative
- Focus sur les personnes plutôt que sur la hiérarchie

### **3. Sécurité** :
- Les étudiants ne voient pas la structure organisationnelle
- Ils savent juste qui est leur responsable direct

---

## 🎯 **Cas d'usage** :

### **Étudiant contacte un conseiller** :
- Voit : "Marie Martin" (avec badge Responsable si c'est son conseiller)
- Ne voit pas : "Secrétaire" ou "Employé"

### **Employé contacte un étudiant** :
- Voit : "Ahmed Benali 👤 Étudiant"
- Comprend immédiatement qu'il s'agit d'un étudiant

### **Employé contacte un collègue** :
- Voit : "Sophie Laurent"
- Pas besoin de préciser qu'elle est aussi employée

### **Admin fait un broadcast** :
- Voit : Liste des étudiants avec badge "👤 Étudiant"
- Peut facilement identifier ses destinataires

---

## 🧪 **Tests recommandés** :

### **En tant qu'étudiant** :
- [ ] Vérifier qu'aucun rôle n'est affiché dans la liste des contacts
- [ ] Confirmer que le badge "👑 Responsable" apparaît pour le conseiller assigné
- [ ] Contrôler le header de conversation (pas de rôle affiché)

### **En tant qu'employé/secrétaire** :
- [ ] Vérifier que les étudiants ont le badge "👤 Étudiant"
- [ ] Confirmer qu'aucun rôle n'est affiché pour les collègues
- [ ] Tester le modal de diffusion (seulement les noms)

### **En tant qu'admin** :
- [ ] Vérifier l'affichage mixte (étudiants avec rôle, autres sans)
- [ ] Tester les conversations avec différents types d'utilisateurs

---

## 🔮 **Évolutions possibles** :

### **Personnalisation par rôle** :
- Couleurs d'interface différentes selon le type d'utilisateur
- Icônes spécialisées par domaine (étudiant en informatique, médecine, etc.)

### **Informations contextuelles** :
- Pour les employés : niveau d'étude, spécialité de l'étudiant
- Pour les étudiants : disponibilité du conseiller, heures de bureau
