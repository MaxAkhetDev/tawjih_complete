<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class TestUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Créer un utilisateur de test avec tous les nouveaux champs
        $user = User::create([
            'first_name' => 'Test',
            'last_name' => 'User',
            'email' => 'test@example.com',
            'password' => Hash::make('password123'),
            'phone' => '+212123456789',
            'address' => '123 Rue Example, Casablanca, Maroc',
            'profile_picture' => 'https://example.com/avatar.jpg',
            'status' => 'active',
            'position' => 'Senior Developer',
            'last_login' => now()->subHours(2),
        ]);

        // Assigner le rôle admin
        $user->assignRole('admin');

        $this->command->info('Test user created with all profile fields!');
    }
}
