<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use App\Models\Etudiant;
use App\Services\AdminNotificationService;
use Illuminate\Notifications\DatabaseNotification;

class TestConseillerAssignation extends Command
{
    protected $signature = 'test:conseiller-assignation';
    protected $description = 'Tester le système de notification d\'assignation de conseiller';

    public function handle()
    {
        $this->info('🧪 **TEST ASSIGNATION CONSEILLER**');
        $this->newLine();
        
        // 1. Trouver les utilisateurs nécessaires
        $admin = User::role('admin')->first();
        $conseiller = User::role('employee')->first() ?? User::whereHas('roles', function($q) {
            $q->where('name', '!=', 'admin');
        })->first();
        $etudiant = Etudiant::first();
        
        if (!$admin) {
            $this->error('❌ Aucun admin trouvé');
            return;
        }
        
        if (!$conseiller) {
            $this->error('❌ Aucun conseiller/employé trouvé');
            return;
        }
        
        if (!$etudiant) {
            $this->error('❌ Aucun étudiant trouvé');
            return;
        }
        
        $this->info("🎯 Admin assignateur: {$admin->email} (ID: {$admin->id})");
        $this->info("👨‍💼 Conseiller: {$conseiller->email} (ID: {$conseiller->id})");
        $this->info("👨‍🎓 Étudiant: {$etudiant->nom} {$etudiant->prenom} (ID: {$etudiant->id})");
        $this->newLine();
        
        // 2. Compter les notifications avant
        $totalBefore = DatabaseNotification::count();
        $adminNotifsBefore = $admin->notifications()->count();
        $conseillerNotifsBefore = $conseiller->notifications()->count();
        
        $this->line("📊 Total notifications avant: {$totalBefore}");
        $this->line("📊 Notifications admin avant: {$adminNotifsBefore}");
        $this->line("📊 Notifications conseiller avant: {$conseillerNotifsBefore}");
        $this->newLine();
        
        // 3. Tester l'assignation
        try {
            $this->info('📤 Test de l\'assignation...');
            
            AdminNotificationService::conseillerAssigned(
                $admin,
                $etudiant,
                $conseiller,
                [
                    'assigned_by_role' => 'admin',
                    'test_mode' => true,
                    'assignation_id' => 'test-' . time()
                ]
            );
            
            // 4. Attendre et vérifier
            sleep(1);
            
            $totalAfter = DatabaseNotification::count();
            $adminNotifsAfter = $admin->notifications()->count();
            $conseillerNotifsAfter = $conseiller->notifications()->count();
            
            $this->line("📊 Total notifications après: {$totalAfter}");
            $this->line("📊 Notifications admin après: {$adminNotifsAfter}");
            $this->line("📊 Notifications conseiller après: {$conseillerNotifsAfter}");
            $this->newLine();
            
            // 5. Analyser les résultats
            $totalCreated = $totalAfter - $totalBefore;
            $adminCreated = $adminNotifsAfter - $adminNotifsBefore;
            $conseillerCreated = $conseillerNotifsAfter - $conseillerNotifsBefore;
            
            $this->info("📈 Résultats:");
            $this->line("   ✅ Notifications créées au total: {$totalCreated}");
            $this->line("   🔹 Pour l'admin: {$adminCreated}");
            $this->line("   🔹 Pour le conseiller: {$conseillerCreated}");
            $this->newLine();
            
            // 6. Afficher les détails des nouvelles notifications
            if ($conseillerCreated > 0) {
                $this->info("📋 Notification du conseiller:");
                $conseillerNotif = $conseiller->notifications()->latest()->first();
                if ($conseillerNotif) {
                    $data = $conseillerNotif->data;
                    $this->line("   - Type: {$data['type']}");
                    $this->line("   - Titre: {$data['title']}");
                    $this->line("   - Message: {$data['message']}");
                    $this->line("   - Étudiant: {$data['data']['etudiant']['nom']} {$data['data']['etudiant']['prenom']}");
                }
                $this->newLine();
            }
            
            if ($adminCreated > 0) {
                $this->info("📋 Notification de l'admin:");
                $adminNotif = $admin->notifications()->latest()->first();
                if ($adminNotif) {
                    $data = $adminNotif->data;
                    $this->line("   - Type: {$data['type']}");
                    $this->line("   - Titre: {$data['title']}");
                    $this->line("   - Message: {$data['message']}");
                }
            }
            
            if ($totalCreated >= 2) {
                $this->info('✅ SUCCÈS! Les deux notifications ont été créées');
            } else {
                $this->warn('⚠️ Seulement ' . $totalCreated . ' notification(s) créée(s)');
            }
            
        } catch (\Exception $e) {
            $this->error('❌ ERREUR lors du test:');
            $this->error($e->getMessage());
            $this->newLine();
            $this->line('Stack trace:');
            $this->line($e->getTraceAsString());
        }
        
        $this->newLine();
        $this->info('✅ Test terminé.');
    }
}
