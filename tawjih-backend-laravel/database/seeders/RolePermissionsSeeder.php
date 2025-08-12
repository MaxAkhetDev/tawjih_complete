<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RolePermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create roles if not exist (plans removed)
        $roles = ['admin', 'employee', 'secretaire', 'etudiant'];
        foreach ($roles as $r) {
            Role::firstOrCreate(['name' => $r]);
        }

        // Example permissions (adjust as needed)
        $perms = [
            'manage users',
            'view students',
            'assign conseiller',
        ];
        foreach ($perms as $p) {
            Permission::firstOrCreate(['name' => $p]);
        }

        // Assign some default permissions
        Role::findByName('admin')->givePermissionTo($perms);
        Role::findByName('secretaire')->givePermissionTo(['assign conseiller', 'view students']);
        Role::findByName('employee')->givePermissionTo(['view students']);
    }
}
