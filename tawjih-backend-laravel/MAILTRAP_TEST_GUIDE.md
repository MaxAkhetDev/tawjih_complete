# 🧪 Test Email avec Mailtrap

## ✅ **Configuration Mailtrap détectée :**
```env
MAIL_MAILER=smtp
MAIL_HOST=sandbox.smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=67bf772f5fe14a
MAIL_PASSWORD=8c02debe34c8ea
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=test_mail@gmail.com
MAIL_FROM_NAME="Tawjih Ba3d Lbac"
```

## 🔧 **Tests à effectuer :**

### 1. Test simple avec Tinker :
```bash
php artisan tinker
```
Puis dans Tinker :
```php
use Illuminate\Support\Facades\Mail;

// Test simple
Mail::raw('Test email from Laravel', function ($message) {
    $message->to('test@mailtrap.io')
            ->subject('Test Email Mailtrap');
});

echo "Email sent!";
exit
```

### 2. Test avec notre système de messagerie :
```bash
# Créer un message via API et vérifier l'email
POST /api/v1/messages/send-private
{
    "receiver_id": 2,
    "content": "Test email notification avec Mailtrap"
}
```

### 3. Test de la commande artisan :
```bash
php artisan test:email --email=test@mailtrap.io
```

## 📧 **Vérification dans Mailtrap :**

1. **Connectez-vous** à votre compte Mailtrap
2. **Allez** dans votre inbox sandbox
3. **Cherchez** l'email de test
4. **Vérifiez** le contenu HTML et le formatage

## 🔍 **Diagnostic en cas d'erreur :**

### Erreur de connexion SMTP :
```bash
# Vérifier la config
php artisan config:show mail
```

### Logs d'erreur :
```bash
# Vérifier les logs Laravel
type storage\logs\laravel.log | findstr mail
```

### Test de connectivité Mailtrap :
```bash
# Depuis cmd/PowerShell
telnet sandbox.smtp.mailtrap.io 2525
```

## 🎯 **Résultats attendus :**

✅ **Email reçu dans Mailtrap avec :**
- Expéditeur : "Tawjih Ba3d Lbac" <test_mail@gmail.com>
- Sujet : "Nouveau message de [Nom Expéditeur]"
- Contenu HTML formaté avec le template
- Informations complètes du message

## 🚀 **Une fois validé :**
Le système d'email fonctionne et tous les messages envoyés via l'API génèreront automatiquement un email vers Mailtrap ! 📧
