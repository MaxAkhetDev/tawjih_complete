<?php

require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use Illuminate\Support\Facades\Mail;

echo "=== TEST EMAIL REEL ===\n";

try {
    Mail::raw('Test email depuis Laravel', function ($message) {
        $message->to('martiniengaba123@gmail.com')
                ->subject('Test Email Tawjih')
                ->from(config('mail.from.address'), config('mail.from.name'));
    });
    
    echo "Email de test envoyé avec succès!\n";
    echo "Vérifiez votre boîte email: martiniengaba123@gmail.com\n";
    
} catch (Exception $e) {
    echo "ERREUR: " . $e->getMessage() . "\n";
}
