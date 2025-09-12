<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use App\Services\AdminNotificationService;
use Illuminate\Notifications\DatabaseNotification;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\DB;

class DiagnoseNotifications extends Command
{
    protected $signature = 'diagnose:notifications';
    protected $description = 'Diagnostiquer le système de notifications et les rôles Spatie';

    public function handle()
    {
        $this->info('🔍 **DIAGNOSTIC COMPLET DU SYSTÈME**');
        $this->newLine();
        
        // 1. Vérifier les tables Spatie Permission
        $this->info('1. Vérification des tables Spatie Permission:');
        try {
            $rolesCount = DB::table('roles')->count();
            $modelHasRolesCount = DB::table('model_has_roles')->count();
            
            $this->line("   ✅ Table 'roles': {$rolesCount} rôles");
            $this->line("   ✅ Table 'model_has_roles': {$modelHasRolesCount} assignations");
            
            // Lister les rôles
            $roles = DB::table('roles')->get();
            $this->line("   📋 Rôles existants:");
            foreach ($roles as $role) {
                $this->line("   - {$role->name} (ID: {$role->id})");
            }
            
        } catch (\Exception $e) {
            $this->error("   ❌ Erreur Spatie: " . $e->getMessage());
        }
        
        $this->newLine();
        
        // 2. Vérifier les utilisateurs avec rôles
        $this->info('2. Vérification des utilisateurs et leurs rôles:');
        try {
            $users = User::with('roles')->get();
            $this->line("   📋 Total utilisateurs: " . $users->count());
            
            foreach ($users as $user) {
                $roles = $user->roles->pluck('name')->join(', ');
                $roles = $roles ?: 'Aucun rôle';
                $this->line("   - {$user->email} (ID: {$user->id}) → Rôles: {$roles}");
            }
            
            // Utilisateurs admin spécifiquement
            $admins = User::role('admin')->get();
            $this->line("   🔑 Administrateurs trouvés: " . $admins->count());
            foreach ($admins as $admin) {
                $notifCount = $admin->notifications()->count();
                $this->line("   - {$admin->email} → {$notifCount} notifications");
            }
            
        } catch (\Exception $e) {
            $this->error("   ❌ Erreur utilisateurs: " . $e->getMessage());
        }
        
        $this->newLine();
        
        // 3. Vérifier les notifications existantes
        $this->info('3. Vérification des notifications:');
        try {
            $total = DatabaseNotification::count();
            $this->line("   📊 Total notifications: {$total}");
            
            if ($total > 0) {
                $recent = DatabaseNotification::latest()->limit(5)->get();
                $this->line("   📋 Dernières notifications:");
                foreach ($recent as $notif) {
                    // $notif->data est déjà un array en Laravel, pas une chaîne JSON
                    $data = is_string($notif->data) ? json_decode($notif->data, true) : $notif->data;
                    $type = $data['type'] ?? 'inconnu';
                    $this->line("   - {$notif->id} → Type: {$type} | Pour: {$notif->notifiable_id} | Lu: " . ($notif->read_at ? 'Oui' : 'Non'));
                }
            }
        } catch (\Exception $e) {
            $this->error("   ❌ Erreur notifications: " . $e->getMessage());
        }
        
        $this->newLine();
        
        // 4. Test pratique de création de notification
        $this->info('4. Test de création de notification:');
        try {
            // Vérifier qu'on a un admin et un utilisateur normal
            $admin = User::role('admin')->first();
            $nonAdmin = User::whereDoesntHave('roles', function($query) {
                $query->where('name', 'admin');
            })->orWhereHas('roles', function($query) {
                $query->where('name', '!=', 'admin');
            })->first();
            
            if (!$admin) {
                $this->warn("   ⚠️ Aucun administrateur trouvé. Créons-en un...");
                
                // Créer le rôle admin s'il n'existe pas
                $adminRole = Role::firstOrCreate(['name' => 'admin']);
                
                // Créer un utilisateur admin
                $admin = User::create([
                    'first_name' => 'Admin',
                    'last_name' => 'Test',
                    'email' => 'admin@test.local',
                    'password' => bcrypt('password'),
                    'tel' => '0600000000',
                    'address' => 'Test Address',
                    'status' => 'active'
                ]);
                
                $admin->assignRole('admin');
                $this->info("   ✅ Administrateur créé: {$admin->email}");
            }
            
            if (!$nonAdmin) {
                $this->warn("   ⚠️ Aucun utilisateur non-admin trouvé. Créons-en un...");
                
                $nonAdmin = User::create([
                    'first_name' => 'User',
                    'last_name' => 'Test',
                    'email' => 'user@test.local',
                    'password' => bcrypt('password'),
                    'tel' => '0600000001',
                    'address' => 'Test Address 2',
                    'status' => 'active'
                ]);
                
                $this->info("   ✅ Utilisateur créé: {$nonAdmin->email}");
            }
            
            // Maintenant tester la notification
            $this->line("   🎯 Test avec Admin: {$admin->email}");
            $this->line("   🎭 Acteur: {$nonAdmin->email}");
            
            $countBefore = DatabaseNotification::count();
            
            AdminNotificationService::notifyAdmins(
                'diagnostic_test',
                $nonAdmin,
                null,
                ['description' => 'Test diagnostic - ' . now()]
            );
            
            $countAfter = DatabaseNotification::count();
            
            $this->line("   📊 Notifications avant: {$countBefore}");
            $this->line("   📊 Notifications après: {$countAfter}");
            
            if ($countAfter > $countBefore) {
                $this->info("   ✅ SUCCÈS! Notification créée.");
            } else {
                $this->error("   ❌ ÉCHEC! Aucune notification créée.");
            }
            
        } catch (\Exception $e) {
            $this->error("   ❌ Erreur test: " . $e->getMessage());
            $this->error("   Stack trace: " . $e->getTraceAsString());
        }
        
        $this->newLine();
        $this->info('✅ Diagnostic terminé.');
    }
}
