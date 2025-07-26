<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class EnsureStudent
{
    public function handle(Request $request, Closure $next)
    {
        if (! $request->user() || $request->user()->role !== 'etudiant') {
            return response()->json(['message' => 'Accès réservé aux étudiants'], 403);
        }
        return $next($request);
    }
}