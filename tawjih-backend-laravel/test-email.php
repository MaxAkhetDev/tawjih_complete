<?php

require_once __DIR__ . '/vendor/autoload.php';

// Bootstrap Laravel
$app = require_once __DIR__ . '/bootstrap/app.php';
$app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use Illuminate\Support\Facades\Mail;

echo "🚀 Test d'envoi d'email avec Mailtrap...\n";

try {
    // Test simple
    Mail::raw('Test email from Laravel to Mailtrap - ' . now(), function ($message) {
        $message->to('test@mailtrap.io')
                ->subject('Test Email Mailtrap - ' . now()->format('H:i:s'));
    });
    
    echo "✅ Email simple envoyé avec succès!\n";
    echo "📧 Vérifiez votre inbox Mailtrap: https://mailtrap.io/inboxes\n";
    
    // Test avec template de message
    $fakeMessage = new \App\Models\Message([
        'content' => 'Ceci est un message de test pour vérifier la configuration email avec Mailtrap.',
        'type' => 'private',
        'created_at' => now()
    ]);
    
    $fakeSender = new \App\Models\User([
        'first_name' => 'Test',
        'last_name' => 'Sender',
        'email' => 'sender@example.com'
    ]);
    
    $fakeReceiver = new \App\Models\User([
        'first_name' => 'Test',
        'last_name' => 'Receiver',
        'email' => 'receiver@mailtrap.io'
    ]);
    
    Mail::to('receiver@mailtrap.io')->send(new \App\Mail\MessageNotification($fakeMessage, $fakeSender, $fakeReceiver));
    
    echo "✅ Email avec template envoyé avec succès!\n";
    echo "🎯 Vous devriez voir 2 emails dans votre inbox Mailtrap\n";
    
} catch (\Exception $e) {
    echo "❌ Erreur: " . $e->getMessage() . "\n";
    echo "📋 Stack trace: " . $e->getTraceAsString() . "\n";
}

echo "\n🔧 Configuration email utilisée:\n";
echo "   - MAIL_HOST: " . config('mail.mailers.smtp.host') . "\n";
echo "   - MAIL_PORT: " . config('mail.mailers.smtp.port') . "\n";
echo "   - MAIL_USERNAME: " . config('mail.mailers.smtp.username') . "\n";
echo "   - MAIL_FROM: " . config('mail.from.address') . "\n";
echo "\nTest terminé !\n";
