<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class EnsureSecretary
{
    public function handle(Request $request, Closure $next)
    {
        if (! $request->user() || ! in_array($request->user()->role, ['secretaire', 'admin'])) {
            return response()->json(['message' => 'Accès réservé aux secrétaires'], 403);
        }
        return $next($request);
    }
}