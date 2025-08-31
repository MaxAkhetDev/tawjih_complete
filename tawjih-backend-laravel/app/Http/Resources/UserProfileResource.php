<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserProfileResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => (string) $this->id,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'email' => $this->email,
            'tel' => $this->tel,
            'address' => $this->address,
            'role' => $this->role, // utilise l'accessor pour Spatie
            'created_at' => $this->created_at ? $this->created_at->toISOString() : null,
            'profile_picture' => $this->profile_picture ? asset('storage/' . $this->profile_picture) : null,
            'status' => $this->status ?? 'active',
            'position' => $this->position,
            'last_login' => $this->last_login ? $this->last_login->toISOString() : null,
        ];
    }
}
