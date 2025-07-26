<?php

namespace App\Http\Middleware;

use Closure;
use App\Models\Abonnement;

class AbonnementActif
{
    public function handle($request, Closure $next)
    {
        $user = $request->user();
        if (! $user || ! $user->etudiant) {
            return response()->json(['message' => 'Étudiant introuvable'], 403);
        }

        $actif = $user->etudiant
                      ->abonnements()
                      ->where('status', 'actif')
                      ->where('created_at', '>', now()->subDays(30)) // durée libre
                      ->exists();

        if (! $actif) {
            return response()->json(['message' => 'Abonnement requis ou expiré'], 403);
        }

        return $next($request);
    }
}