<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Ville>
 */
class VilleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nom_fr' => fake()->city(),
            'nom_ar' => fake()->city(),
            'region' => fake()->numberBetween(1,12),
            'pays' => fake()->country(),
        ];
    }
}
