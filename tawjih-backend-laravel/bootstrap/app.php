<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        // Middleware de session (déjà présent)
        $middleware->append(
            \Illuminate\Session\Middleware\StartSession::class,
        );
        $middleware->statefulApi();

        /* -------------------------------------------------
           Enregistrement des alias de middleware
        ------------------------------------------------- */
        $middleware->alias([
            // Sanctum: 'auth:sanctum' est fourni par Laravel
            'abonnement.actif' => \App\Http\Middleware\AbonnementActif::class,
            // Spatie role/permission middlewares (FQCN strings)
            'role'                => 'Spatie\\Permission\\Middlewares\\RoleMiddleware',
            'permission'          => 'Spatie\\Permission\\Middlewares\\PermissionMiddleware',
            'role_or_permission'  => 'Spatie\\Permission\\Middlewares\\RoleOrPermissionMiddleware',
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();