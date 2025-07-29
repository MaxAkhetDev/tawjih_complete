<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes – TAWJIH BA3D LBAC – v1
|--------------------------------------------------------------------------
*/

/* ------------------------------------------
   AUTH (public)
-------------------------------------------*/
Route::prefix('v1')->group(function () {
    Route::post('register', [\App\Http\Controllers\AuthController::class, 'register']);
    Route::post('login',    [\App\Http\Controllers\AuthController::class, 'login']);

    /* --------------------------------------
       TEST CMI (public)
    ---------------------------------------*/
    Route::prefix('test')->group(function () {
        Route::post('cmi/success', [\App\Http\Controllers\CmiLocalTestController::class, 'success']);
        Route::post('cmi/fail',    [\App\Http\Controllers\CmiLocalTestController::class, 'fail']);
    });
});

/* ------------------------------------------
   AUTHENTICATED – v1
-------------------------------------------*/
Route::prefix('v1')->middleware(['auth:sanctum'])->group(function () {


    /* ---- ADMIN only -----------------------------------------------------*/
    Route::middleware('admin')->group(function () {
        Route::apiResource('users',        \App\Http\Controllers\UserController::class);
        Route::apiResource('offres',       \App\Http\Controllers\OffreController::class);
        Route::apiResource('universites',  \App\Http\Controllers\UniversiteController::class);
        Route::apiResource('branches',     \App\Http\Controllers\BrancheController::class);
        Route::apiResource('villes',       \App\Http\Controllers\VilleController::class);
        Route::apiResource('tests',        \App\Http\Controllers\TestController::class);
        Route::apiResource('langues',      \App\Http\Controllers\LangueController::class);
        Route::apiResource('loisirs',      \App\Http\Controllers\LoisirController::class);
        // Historique des assignations (admin)
        Route::apiResource('assignations', \App\Http\Controllers\AssignationController::class);
        // Endpoint pour l'assignation active d'un étudiant
        Route::get('assignations/active/{etudiant_id}', [\App\Http\Controllers\AssignationController::class, 'activeByEtudiant']);
    });

    /* ---- EMPLOYEE + ADMIN ----------------------------------------------*/
    Route::middleware('employee')->group(function () {
        Route::apiResource('etudiants', \App\Http\Controllers\EtudiantController::class);
        Route::get('conseillers', [\App\Http\Controllers\UserController::class, 'getConseillers']);
        Route::get('conseillers/{id}/etudiants', [\App\Http\Controllers\EtudiantController::class, 'etudiantsDuConseiller']);
        Route::get('etudiants/{id}/conseiller', [\App\Http\Controllers\EtudiantController::class, 'conseillerDeEtudiant']);
    });

    /* ---- SECRETARY = employee + reassign --------------------------------*/
    Route::middleware('secretary')->group(function () {
        // routes déjà couvertes par employee*
        Route::post('etudiants/{id}/assign-conseiller', [\App\Http\Controllers\EtudiantController::class, 'assignConseiller']);
        Route::get('conseillers/{id}/etudiants', [\App\Http\Controllers\EtudiantController::class, 'etudiantsDuConseiller']);
        Route::get('etudiants/{id}/conseiller', [\App\Http\Controllers\EtudiantController::class, 'conseillerDeEtudiant']);
        // Historique des assignations (secrétaire)
        Route::apiResource('assignations', \App\Http\Controllers\AssignationController::class);
        // Endpoint pour l'assignation active d'un étudiant
        Route::get('assignations/active/{etudiant_id}', [\App\Http\Controllers\AssignationController::class, 'activeByEtudiant']);
    });

    /* ---- STUDENT (+ abonnement actif) ----------------------------------*/
    Route::middleware(['student', 'abonnement.actif'])->group(function () {
        Route::get('candidatures/{etudiant_id}', [\App\Http\Controllers\CandidatureController::class, 'index']);
        Route::apiResource('candidatures', \App\Http\Controllers\CandidatureController::class)->only(['store', 'update', 'destroy']);
        Route::get('user/etudiants/{id}', [\App\Http\Controllers\EtudiantController::class, 'getEtudiantByUserId']);
        Route::apiResource('abonnements', \App\Http\Controllers\AbonnementController::class)->only(['index', 'store']);
        Route::get('abonnements/etudiant/{id}', [\App\Http\Controllers\AbonnementController::class, 'getByEtdId']);
    });

    /* ---- SHARED by any authenticated user ------------------------------*/
    Route::get('user', [\App\Http\Controllers\AuthController::class, 'me']);
    Route::post('logout', [\App\Http\Controllers\AuthController::class, 'logout']);

    Route::apiResource('articles',      \App\Http\Controllers\ArticleController::class);
    Route::put('articles/{article}',    [\App\Http\Controllers\ArticleController::class, 'update']);
    Route::apiResource('baccalaureats', \App\Http\Controllers\BaccalaureatController::class);
    Route::apiResource('fichiers',      \App\Http\Controllers\FichierController::class);
    Route::apiResource('notes',         \App\Http\Controllers\NoteController::class);
    Route::apiResource('options',       \App\Http\Controllers\OptionController::class);
    Route::apiResource('parentmps',     \App\Http\Controllers\ParentmpController::class);
    Route::apiResource('tuteurs',       \App\Http\Controllers\TuteurController::class);
    Route::apiResource('taches',        \App\Http\Controllers\TacheController::class);
    Route::apiResource('notifications', \App\Http\Controllers\NotificationController::class)->only(['index', 'destroy']);
    Route::apiResource('parles',        \App\Http\Controllers\ParleController::class);
    Route::apiResource('pratiques',     \App\Http\Controllers\PratiqueController::class);
    // Calendar endpoints for event management and reminders
    Route::apiResource('calendars',     \App\Http\Controllers\CalendarController::class);

    /* ---- Custom endpoints ---------------------------------------------*/
    Route::get('options',               [\App\Http\Controllers\CandidatureController::class, 'getOptions']);
    Route::post('bacnotes',             [\App\Http\Controllers\BacnoteController::class, 'store']);
    Route::get('bacnotes/{id}',         [\App\Http\Controllers\BacnoteController::class, 'show']);
    Route::post('peremere',             [\App\Http\Controllers\PeremereController::class, 'store']);
    Route::get('peremere/{id}',         [\App\Http\Controllers\PeremereController::class, 'show']);
    Route::post('supinfo',              [\App\Http\Controllers\SupinfoController::class, 'store']);
    Route::get('supinfo/{id}',          [\App\Http\Controllers\SupinfoController::class, 'getByEtudiantId']);
});