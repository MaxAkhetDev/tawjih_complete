<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use App\Notifications\CustomNotification;
use Illuminate\Notifications\DatabaseNotification;

class TestNotificationSend extends Command
{
    protected $signature = 'test:notification-send';
    protected $description = 'Tester l\'envoi de notification simple';

    public function handle()
    {
        $this->info('🧪 **TEST D\'ENVOI DE NOTIFICATION**');
        $this->newLine();
        
        // 1. Trouver un admin et un utilisateur normal
        $admin = User::role('admin')->first();
        $user = User::whereDoesntHave('roles', function($query) {
            $query->where('name', 'admin');
        })->first();
        
        if (!$admin) {
            $this->error('❌ Aucun admin trouvé');
            return;
        }
        
        if (!$user) {
            $this->error('❌ Aucun utilisateur non-admin trouvé');
            return;
        }
        
        $this->info("🎯 Admin destinataire: {$admin->email} (ID: {$admin->id})");
        $this->info("🎭 Expéditeur: {$user->email} (ID: {$user->id})");
        $this->newLine();
        
        // 2. Compter les notifications avant
        $countBefore = DatabaseNotification::count();
        $adminNotifsBefore = $admin->notifications()->count();
        
        $this->line("📊 Total notifications avant: {$countBefore}");
        $this->line("📊 Notifications admin avant: {$adminNotifsBefore}");
        $this->newLine();
        
        // 3. Créer et envoyer une notification de test
        try {
            $notification = new CustomNotification(
                'test_command',
                'Test depuis Artisan',
                'Ceci est un test d\'envoi direct de notification',
                $user,
                ['source' => 'artisan_command'],
                'terminal',
                'blue'
            );
            
            $this->info('📤 Envoi de la notification...');
            $admin->notify($notification);
            
            // 4. Vérifier les résultats
            sleep(1); // Attendre un peu
            
            $countAfter = DatabaseNotification::count();
            $adminNotifsAfter = $admin->notifications()->count();
            
            $this->line("📊 Total notifications après: {$countAfter}");
            $this->line("📊 Notifications admin après: {$adminNotifsAfter}");
            $this->newLine();
            
            if ($countAfter > $countBefore) {
                $this->info('✅ SUCCÈS! Notification créée en base de données');
                
                // Afficher la dernière notification
                $lastNotif = $admin->notifications()->latest()->first();
                if ($lastNotif) {
                    $data = $lastNotif->data;
                    $this->line("📋 Détails de la notification:");
                    $this->line("   - ID: {$lastNotif->id}");
                    $this->line("   - Type: {$data['type']}");
                    $this->line("   - Titre: {$data['title']}");
                    $this->line("   - Message: {$data['message']}");
                    $this->line("   - Créée: {$lastNotif->created_at}");
                }
            } else {
                $this->error('❌ ÉCHEC! Aucune notification créée');
            }
            
        } catch (\Exception $e) {
            $this->error('❌ ERREUR lors de l\'envoi:');
            $this->error($e->getMessage());
            $this->newLine();
            $this->line('Stack trace:');
            $this->line($e->getTraceAsString());
        }
        
        $this->newLine();
        $this->info('✅ Test terminé.');
    }
}
