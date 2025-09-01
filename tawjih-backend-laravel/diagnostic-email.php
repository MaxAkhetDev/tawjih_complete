<?php

require_once __DIR__ . '/vendor/autoload.php';

// Bootstrap Laravel
$app = require_once __DIR__ . '/bootstrap/app.php';
$app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap();

echo "🔍 Diagnostic Email API\n";
echo "=====================\n\n";

// Vérifier l'utilisateur ID 2
$user2 = \App\Models\User::find(2);
if ($user2) {
    echo "✅ Utilisateur ID 2 trouvé:\n";
    echo "   - Nom: {$user2->first_name} {$user2->last_name}\n";
    echo "   - Email: {$user2->email}\n\n";
} else {
    echo "❌ Utilisateur ID 2 introuvable!\n\n";
}

// Vérifier les derniers messages
echo "📝 Derniers messages:\n";
$lastMessages = \App\Models\Message::orderBy('created_at', 'desc')->take(3)->get();
foreach ($lastMessages as $msg) {
    echo "   - ID {$msg->id}: {$msg->content} (sender: {$msg->sender_id}, receiver: {$msg->receiver_id})\n";
}
echo "\n";

// Vérifier la config email
echo "📧 Configuration email:\n";
echo "   - MAIL_MAILER: " . config('mail.default') . "\n";
echo "   - MAIL_HOST: " . config('mail.mailers.smtp.host') . "\n";
echo "   - MAIL_FROM: " . config('mail.from.address') . "\n\n";

// Test d'email simple
echo "🧪 Test d'email simple...\n";
try {
    \Illuminate\Support\Facades\Mail::raw('Test diagnostic depuis script PHP', function ($message) {
        $message->to('diagnostic@mailtrap.io')
                ->subject('Test Diagnostic Email - ' . now()->format('H:i:s'));
    });
    echo "✅ Email de diagnostic envoyé!\n";
} catch (\Exception $e) {
    echo "❌ Erreur email: " . $e->getMessage() . "\n";
}

echo "\nDiagnostic terminé.\n";
