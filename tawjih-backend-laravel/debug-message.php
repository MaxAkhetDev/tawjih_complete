<?php

require_once 'vendor/autoload.php';

use App\Models\Message;
use App\Models\User;
use App\Mail\MessageNotification;
use Illuminate\Support\Facades\Mail;

// Initialiser Laravel
$app = require_once 'bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

echo "=== TEST DE DEBUG EMAIL ===\n";

try {
    // Lister les utilisateurs disponibles
    $users = User::all();
    echo "Utilisateurs disponibles:\n";
    foreach ($users as $u) {
        echo "ID: {$u->id} - {$u->first_name} {$u->last_name} ({$u->email})\n";
    }
    
    if ($users->count() < 2) {
        echo "Pas assez d'utilisateurs pour le test\n";
        exit;
    }
    
    // Prendre les 2 premiers utilisateurs
    $sender = $users->first();
    $receiver = $users->skip(1)->first();
    
    echo "\nUtilisateurs sélectionnés:\n";
    echo "Sender: ID {$sender->id} - {$sender->first_name} {$sender->last_name}\n";
    echo "Receiver: ID {$receiver->id} - {$receiver->first_name} {$receiver->last_name} ({$receiver->email})\n";
    
    // Créer un message de test
    $message = new Message();
    $message->sender_id = $sender->id;
    $message->receiver_id = $receiver->id;
    $message->content = "Test message";
    $message->type = "private";
    $message->save();
    
    echo "\nMessage créé avec ID: " . $message->id . "\n";
    echo "Message created_at: " . $message->created_at . "\n";
    echo "Message content: " . $message->content . "\n";
    
    // Tester le Mailable
    echo "\n=== TEST MAILABLE ===\n";
    $mailable = new MessageNotification($message, $sender, $receiver);
    
    echo "Mailable créé avec succès\n";
    echo "messageModel ID: " . $mailable->messageModel->id . "\n";
    echo "messageModel created_at: " . $mailable->messageModel->created_at . "\n";
    
    // Tester l'envoi
    echo "\n=== TEST ENVOI EMAIL ===\n";
    Mail::to($receiver->email)->send($mailable);
    echo "Email envoyé avec succès!\n";
    
} catch (Exception $e) {
    echo "ERREUR: " . $e->getMessage() . "\n";
    echo "Trace: " . $e->getTraceAsString() . "\n";
}
