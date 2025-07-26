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
            'student'        => \App\Http\Middleware\EnsureStudent::class,
            'employee'       => \App\Http\Middleware\EnsureEmployee::class,
            'secretary'      => \App\Http\Middleware\EnsureSecretary::class,
            'admin'          => \App\Http\Middleware\EnsureAdmin::class,
            'abonnement.actif' => \App\Http\Middleware\AbonnementActif::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();