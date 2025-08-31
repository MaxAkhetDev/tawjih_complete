# Script de test pour les candidatures

# 1. Connexion pour obtenir le token
echo "=== CONNEXION ==="
curl -X POST http://localhost:8000/api/v1/login \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password"
  }'

echo -e "\n\n=== REMPLACEZ YOUR_TOKEN_HERE PAR LE TOKEN OBTENU ==="

# 2. Récupérer toutes les candidatures groupées par étudiant
echo -e "\n\n=== CANDIDATURES PAR ÉTUDIANTS ==="
curl -X GET http://localhost:8000/api/v1/all-candidatures/by-students \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Accept: application/json"

# 3. Récupérer toutes les candidatures (liste plate)
echo -e "\n\n=== TOUTES LES CANDIDATURES ==="
curl -X GET http://localhost:8000/api/v1/all-candidatures \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Accept: application/json"

# 4. Récupérer les statistiques
echo -e "\n\n=== STATISTIQUES ==="
curl -X GET http://localhost:8000/api/v1/candidatures-stats \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Accept: application/json"
