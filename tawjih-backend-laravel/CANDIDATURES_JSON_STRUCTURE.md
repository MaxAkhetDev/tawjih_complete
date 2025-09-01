# Structure JSON Explicite - Candidatures

## 📋 Structure de réponse mise à jour

Maintenant vous pouvez accéder facilement à toutes les propriétés depuis le frontend !

### 🎯 **GET /api/v1/all-candidatures/by-students**

```json
{
  "total_students": 2,
  "total_candidatures": 4,
  "data": [
    {
      "etudiant": {
        "id": 1,
        "nom": "Alami",
        "prenom": "Ahmed",
        "cne": "G123456789",
        "email": "ahmed.alami@example.com",
        "tel": "0612345678"
      },
      "candidatures_count": 2,
      "candidatures": [
        {
          "id": 1,
          "date_c": "2025-01-15",
          "ordre_c": 1,
          "status": "En attente",
          "created_at": "2025-01-15T10:30:00.000000Z",
          "updated_at": "2025-01-15T10:30:00.000000Z",
          "option": {
            "id": 5,
            "ville": {
              "id": 1,
              "nom_fr": "Rabat",
              "nom_ar": "الرباط",
              "region_fr": "Rabat-Salé-Kénitra",
              "region_ar": "الرباط سلا القنيطرة",
              "pays_fr": "Maroc",
              "pays_ar": "المغرب"
            },
            "universite": {
              "id": 2,
              "nom_fr": "Université Mohammed V",
              "nom_ar": "جامعة محمد الخامس",
              "abr": "UM5",
              "tel": "0537123456",
              "email": "contact@um5.ac.ma",
              "duree_formation": "3 ans",
              "tarif": "15000",
              "internat": true,
              "status": "active"
            },
            "branche": {
              "id": 3,
              "nom_fr": "Informatique",
              "nom_ar": "الإعلاميات",
              "description_fr": "Formation en développement logiciel",
              "description_ar": "تكوين في تطوير البرمجيات",
              "niveau": "Licence",
              "domaine_fr": "Sciences et Technologies",
              "domaine_ar": "العلوم والتكنولوجيا",
              "specialite_fr": "Génie Logiciel",
              "specialite_ar": "هندسة البرمجيات"
            }
          }
        }
      ]
    }
  ]
}
```

### 🎯 **GET /api/v1/all-candidatures**

```json
{
  "total": 4,
  "candidatures": [
    {
      "id": 1,
      "date_c": "2025-01-15",
      "ordre_c": 1,
      "status": "En attente",
      "created_at": "2025-01-15T10:30:00.000000Z",
      "updated_at": "2025-01-15T10:30:00.000000Z",
      "etudiant": {
        "id": 1,
        "nom": "Alami",
        "prenom": "Ahmed",
        "nom_complet": "Alami Ahmed",
        "cne": "G123456789",
        "email": "ahmed.alami@example.com",
        "tel": "0612345678"
      },
      "option": {
        "id": 5,
        "ville": {
          "id": 1,
          "nom_fr": "Rabat",
          "nom_ar": "الرباط",
          "region_fr": "Rabat-Salé-Kénitra",
          "region_ar": "الرباط سلا القنيطرة",
          "pays_fr": "Maroc",
          "pays_ar": "المغرب"
        },
        "universite": {
          "id": 2,
          "nom_fr": "Université Mohammed V",
          "nom_ar": "جامعة محمد الخامس",
          "abr": "UM5",
          "tel": "0537123456",
          "email": "contact@um5.ac.ma",
          "duree_formation": "3 ans",
          "tarif": "15000",
          "internat": true,
          "status": "active"
        },
        "branche": {
          "id": 3,
          "nom_fr": "Informatique",
          "nom_ar": "الإعلاميات",
          "description_fr": "Formation en développement logiciel",
          "description_ar": "تكوين في تطوير البرمجيات",
          "niveau": "Licence",
          "domaine_fr": "Sciences et Technologies",
          "domaine_ar": "العلوم والتكنولوجيا",
          "specialite_fr": "Génie Logiciel",
          "specialite_ar": "هندسة البرمجيات"
        }
      }
    }
  ]
}
```

## 🎨 **Utilisation côté Frontend**

### JavaScript/TypeScript
```javascript
// Récupérer les candidatures
const response = await fetch('/api/v1/all-candidatures');
const data = await response.json();

// Accéder aux données spécifiques
data.candidatures.forEach(candidature => {
    console.log('Nom université (FR):', candidature.option.universite.nom_fr);
    console.log('Nom université (AR):', candidature.option.universite.nom_ar);
    console.log('Ville:', candidature.option.ville.nom_fr);
    console.log('Branche:', candidature.option.branche.nom_fr);
    console.log('Étudiant:', candidature.etudiant.nom_complet);
    console.log('Tarif:', candidature.option.universite.tarif);
    console.log('Internat:', candidature.option.universite.internat ? 'Oui' : 'Non');
});
```

### React
```jsx
// Dans un composant React
const [candidatures, setCandidatures] = useState([]);

useEffect(() => {
    fetch('/api/v1/all-candidatures', {
        headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setCandidatures(data.candidatures));
}, []);

return (
    <div>
        {candidatures.map(candidature => (
            <div key={candidature.id}>
                <h3>{candidature.etudiant.nom_complet}</h3>
                <p>Université: {candidature.option.universite.nom_fr}</p>
                <p>Ville: {candidature.option.ville.nom_fr}</p>
                <p>Branche: {candidature.option.branche.nom_fr}</p>
                <p>Statut: {candidature.status}</p>
                <p>Tarif: {candidature.option.universite.tarif} DH</p>
            </div>
        ))}
    </div>
);
```

## ✅ **Propriétés disponibles**

### Étudiant
- `id`, `nom`, `prenom`, `nom_complet`, `cne`, `email`, `tel`

### Ville
- `id`, `nom_fr`, `nom_ar`, `region_fr`, `region_ar`, `pays_fr`, `pays_ar`

### Université
- `id`, `nom_fr`, `nom_ar`, `abr`, `tel`, `email`, `duree_formation`, `tarif`, `internat`, `status`

### Branche
- `id`, `nom_fr`, `nom_ar`, `description_fr`, `description_ar`, `niveau`, `domaine_fr`, `domaine_ar`, `specialite_fr`, `specialite_ar`

### Candidature
- `id`, `date_c`, `ordre_c`, `status`, `created_at`, `updated_at`
