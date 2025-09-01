# 🧪 Guide de Test Email Mailtrap

## ✅ **Script de test exécuté :**
```bash
php test-email.php
```

## 📧 **Vérifications à faire dans Mailtrap :**

### 1. Connectez-vous à Mailtrap
- URL: https://mailtrap.io/inboxes
- Utilisez vos identifiants Mailtrap

### 2. Vérifiez votre inbox sandbox
- Vous devriez voir 1 ou 2 nouveaux emails
- Email 1: Test simple avec sujet "Test Email Mailtrap"
- Email 2: Test avec template HTML formaté

### 3. Contenu attendu de l'email template :
- **Expéditeur :** "Tawjih Ba3d Lbac" <test_mail@gmail.com>
- **Sujet :** "Nouveau message de Test Sender"
- **Contenu HTML :** Template formaté avec informations complètes
- **Design :** Email responsive avec header bleu, contenu structuré

## 🔧 **Test via API (Fiddler) :**

### Configuration Fiddler :
```
POST http://localhost:8000/api/v1/messages/send-private
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
    "receiver_id": 2,
    "content": "Test automatique d'email depuis l'API"
}
```

### Résultat attendu :
1. ✅ **Réponse API :** Status 201, message créé
2. ✅ **Email automatique :** Envoyé vers l'email de l'utilisateur ID 2
3. ✅ **Visible dans Mailtrap :** Email avec le vrai contenu du message

## 🔍 **En cas de problème :**

### Vérifier les logs Laravel :
```bash
type storage\logs\laravel.log | findstr -i "mail\|smtp\|error"
```

### Vérifier la configuration :
```bash
php artisan config:show mail
```

### Test de connectivité Mailtrap :
```bash
telnet sandbox.smtp.mailtrap.io 2525
```

## 📋 **Checklist de validation :**

- [ ] Script test-email.php exécuté sans erreur
- [ ] Au moins 1 email reçu dans Mailtrap inbox
- [ ] Email template HTML bien formaté
- [ ] Configuration SMTP Mailtrap validée
- [ ] Test API envoie automatiquement email
- [ ] Aucune erreur dans les logs Laravel

## 🎯 **Une fois validé :**
Votre système d'email fonctionne parfaitement ! Chaque message envoyé via l'API génèrera automatiquement un email de notification vers Mailtrap.

## 🚀 **Prochaines étapes :**
1. Testez différents types de messages (privé, broadcast)
2. Vérifiez que les emails contiennent les bonnes informations
3. Configurez pour production avec un vrai serveur SMTP si nécessaire
