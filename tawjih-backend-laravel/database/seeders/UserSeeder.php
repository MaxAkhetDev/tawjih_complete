<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
         $user = User::create([
            'first_name' => 'admin',
            'last_name' => 'alaoui',
            'email' => 'admin123@gmail.com',
            'password' => bcrypt('admin'),
            'tel' => '0654789631',
        ]);
        $user->assignRole('admin');
    }
}
