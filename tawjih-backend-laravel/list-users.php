<?php

require_once __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap();

echo "👥 Liste des utilisateurs disponibles:\n";
echo "=====================================\n\n";

$users = \App\Models\User::select('id', 'first_name', 'last_name', 'email')->orderBy('id')->get();

foreach ($users as $user) {
    echo "ID {$user->id}: {$user->first_name} {$user->last_name} ({$user->email})\n";
}

echo "\n📊 Total: " . $users->count() . " utilisateurs\n";
echo "\n💡 Utilisez un de ces IDs dans votre test Fiddler!\n";
