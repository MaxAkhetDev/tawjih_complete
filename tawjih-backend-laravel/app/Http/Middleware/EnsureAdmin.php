<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class EnsureAdmin
{
    public function handle(Request $request, Closure $next)
    {
        $user = $request->user();
        if (! $user || ! $user->hasRole('admin')) {
            return response()->json(['message' => 'Accès réservé aux administrateurs'], 403);
        }
        return $next($request);
    }
}

