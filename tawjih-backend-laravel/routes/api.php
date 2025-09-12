<?php

use Illuminate\Support\Facades\Route;
use \App\Http\Controllers\EventController;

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

// Test temporaire pour vérifier la correction des notifications de documents
include __DIR__ . '/test-document-fix.php';

/* ------------------------------------------
   AUTHENTICATED – v1
-------------------------------------------*/
Route::prefix('v1')->middleware(['auth:sanctum'])->group(function () {


    /* ---- ADMIN only -----------------------------------------------------*/
    //Route::middleware('role:admin')->group(function () {
        Route::apiResource('users',        \App\Http\Controllers\UserController::class);
        
        // Routes pour la gestion des photos de profil
        Route::post('users/{id}/profile-picture', [\App\Http\Controllers\UserController::class, 'uploadProfilePicture']);
        Route::delete('users/{id}/profile-picture', [\App\Http\Controllers\UserController::class, 'deleteProfilePicture']);
        Route::get('profile', [\App\Http\Controllers\UserController::class, 'profile']);
        Route::put('profile', [\App\Http\Controllers\UserController::class, 'updateProfile']);
        
        Route::apiResource('offres',       \App\Http\Controllers\OffreController::class);
        Route::apiResource('universites',  \App\Http\Controllers\UniversiteController::class);
        Route::apiResource('branches',     \App\Http\Controllers\BrancheController::class);
        Route::apiResource('villes',       \App\Http\Controllers\VilleController::class);
        Route::apiResource('tests',        \App\Http\Controllers\TestController::class);
        Route::apiResource('langues',      \App\Http\Controllers\LangueController::class);
        Route::apiResource('loisirs',      \App\Http\Controllers\LoisirController::class);
        
    //});

    /* ---- EMPLOYEE + ADMIN ----------------------------------------------*/
    //Route::middleware('role:employee|admin|secretaire')->group(function () {
        Route::apiResource('etudiants', \App\Http\Controllers\EtudiantController::class);
        Route::get('conseillers', [\App\Http\Controllers\UserController::class, 'getConseillers']);
        Route::get('conseillers/{id}/etudiants', [\App\Http\Controllers\EtudiantController::class, 'etudiantsDuConseiller']);
        Route::get('etudiants/{id}/conseiller', [\App\Http\Controllers\EtudiantController::class, 'conseillerDeEtudiant']);
        Route::post('etudiants/{id}/assign-conseiller', [\App\Http\Controllers\EtudiantController::class, 'assignConseiller']);
        Route::get('etudiants/{id}/completion', [\App\Http\Controllers\EtudiantController::class, 'getProfileCompletionPercentage']); // Pourcentage de complétude profil
    //});

    /* ---- SECRETARY = employee + reassign --------------------------------*/
    Route::middleware('role:secretaire|admin')->group(function () {
        // acces aux fonctions d'assignations assignations (secrétaire)
        Route::apiResource('assignations', \App\Http\Controllers\AssignationController::class);
    });

    /* ---- STUDENT (+ abonnement actif) ----------------------------------*/
        Route::get('candidatures/{etudiant_id}', [\App\Http\Controllers\CandidatureController::class, 'index']);
        
        // Nouvelles routes pour obtenir toutes les candidatures
        Route::get('all-candidatures/by-students', [\App\Http\Controllers\CandidatureController::class, 'getAllCandidaturesByStudents']);
        Route::get('all-candidatures', [\App\Http\Controllers\CandidatureController::class, 'getAllCandidatures']);
        Route::get('candidatures-stats', [\App\Http\Controllers\CandidatureController::class, 'getCandidaturesStats']);
        
        Route::apiResource('candidatures', \App\Http\Controllers\CandidatureController::class)->only(['store', 'update', 'destroy']);

        Route::apiResource('abonnements', \App\Http\Controllers\AbonnementController::class)->only(['index', 'store']);
        Route::get('abonnements/etudiant/{id}', [\App\Http\Controllers\AbonnementController::class, 'getByEtdId']);
        
        // Routes pour l'approbation/rejet des abonnements (admins/employés)
        Route::patch('abonnements/{abonnement}/approve', [\App\Http\Controllers\AbonnementController::class, 'approve']);
        Route::patch('abonnements/{abonnement}/reject', [\App\Http\Controllers\AbonnementController::class, 'reject']);

    /* ---- SHARED by any authenticated user ------------------------------*/
    Route::get('user', [\App\Http\Controllers\AuthController::class, 'me']);
    Route::get('profile', [\App\Http\Controllers\UserController::class, 'profile']);
    Route::put('profile', [\App\Http\Controllers\UserController::class, 'updateProfile']);
    Route::post('logout', [\App\Http\Controllers\AuthController::class, 'logout']);
    Route::apiResource('users', \App\Http\Controllers\UserController::class);


    Route::apiResource('articles',      \App\Http\Controllers\ArticleController::class);
    Route::put('articles/{article}',    [\App\Http\Controllers\ArticleController::class, 'update']);
    //fichiers endpoints
    Route::get('fichiers/grouped-by-students', [\App\Http\Controllers\FichierController::class, 'getGroupedByStudents']);
    Route::put('fichiers/validate/{fichier}', [\App\Http\Controllers\FichierController::class, 'validateDocument']);
    Route::get('fichiers/by-conseiller/{conseiller_id}', [\App\Http\Controllers\FichierController::class, 'byConseiller']);
    Route::get('fichiers/by-etudiant/{etudiant_id}', [\App\Http\Controllers\FichierController::class, 'byEtudiant']);
    Route::apiResource('fichiers',      \App\Http\Controllers\FichierController::class);
    Route::apiResource('notes',         \App\Http\Controllers\NoteController::class);
    Route::apiResource('options',       \App\Http\Controllers\OptionController::class);
    Route::apiResource('parentmps',     \App\Http\Controllers\ParentmpController::class);
    Route::apiResource('tuteurs',       \App\Http\Controllers\TuteurController::class);
    Route::apiResource('taches',        \App\Http\Controllers\TacheController::class);
    Route::apiResource('notifications', \App\Http\Controllers\NotificationController::class)->only(['index', 'destroy']);
    
    // Routes supplémentaires pour les notifications
    Route::patch('notifications/{id}/read', [\App\Http\Controllers\NotificationController::class, 'markAsRead']);
    Route::patch('notifications/mark-all-read', [\App\Http\Controllers\NotificationController::class, 'markAllAsRead']);
    Route::get('notifications/unread-count', [\App\Http\Controllers\NotificationController::class, 'getUnreadCount']);
    Route::get('notifications/unread', [\App\Http\Controllers\NotificationController::class, 'getUnread']);
    
    // Routes pour créer et envoyer des notifications depuis le frontend
    Route::post('notifications/send', [\App\Http\Controllers\NotificationController::class, 'create']);
    Route::post('notifications/send-to-role', [\App\Http\Controllers\NotificationController::class, 'sendToRole']);
    Route::get('notifications/recipients', [\App\Http\Controllers\NotificationController::class, 'getRecipients']);
    Route::apiResource('parles',        \App\Http\Controllers\ParleController::class);
    Route::apiResource('pratiques',     \App\Http\Controllers\PratiqueController::class);
   
    /* ---- Custom endpoints ---------------------------------------------*/
    Route::get('options',               [\App\Http\Controllers\CandidatureController::class, 'getOptions']);
    Route::post('bacnotes',             [\App\Http\Controllers\BacnoteController::class, 'store']);
    Route::get('bacnotes/{id}',         [\App\Http\Controllers\BacnoteController::class, 'show']);
    Route::post('peremere',             [\App\Http\Controllers\PeremereController::class, 'store']);
    Route::put('peremere',              [\App\Http\Controllers\PeremereController::class, 'update']);
    Route::get('peremere/{id}',         [\App\Http\Controllers\PeremereController::class, 'show']);
    Route::post('supinfo',              [\App\Http\Controllers\SupinfoController::class, 'store']);
    Route::get('supinfo/{id}',          [\App\Http\Controllers\SupinfoController::class, 'getByEtudiantId']);
    Route::get('tuteurs/by-etudiant/{etudiant_id}', [\App\Http\Controllers\TuteurController::class, 'getByEtudiantId']);
    Route::put('bacnote/by-etudiant/{etudiant_id}', [\App\Http\Controllers\BacnoteController::class, 'updateByEtudiantId']);
    Route::put('tuteurs/by-etudiant/{etudiant_id}', [\App\Http\Controllers\TuteurController::class, 'updateByEtudiantId']);


    //baccalaureat endpoints:
    Route::get('baccalaureats/by-etudiant/{etudiant_id}', [\App\Http\Controllers\BaccalaureatController::class, 'byEtudiant']);
    Route::apiResource('baccalaureats', \App\Http\Controllers\BaccalaureatController::class);

    //endpoints pour la gestion des certificats
    Route::get('etudiants/{etudiantId}/certificats', [\App\Http\Controllers\CertificatController::class, 'getByEtudiant']);
    Route::put('certificats/{certificat}/statut', [\App\Http\Controllers\CertificatController::class, 'updateStatut']);
    Route::get('certificats/{certificat}/download', [\App\Http\Controllers\CertificatController::class, 'downloadFile']);
    Route::get('certificats/statistiques', [\App\Http\Controllers\CertificatController::class, 'getStats']);
    Route::post('certificats/batch-validate', [\App\Http\Controllers\CertificatController::class, 'validateBatch']);
    Route::get('certificats/export', [\App\Http\Controllers\CertificatController::class, 'export']);
    Route::apiResource('certificats', \App\Http\Controllers\CertificatController::class);


    // Event endpoints for event management and reminders
    
    Route::get('user/etudiants/{id}', [\App\Http\Controllers\EtudiantController::class, 'getEtudiantByUserId']);

    Route::get('events/my-events', [EventController::class, 'myEvents']);
    Route::post('events/create', [EventController::class, 'store']);
    Route::get('events/type/{type}', [EventController::class, 'fetchByType']);
    Route::get('events/range', [EventController::class, 'fetchByDateRange']);
    Route::get('events/upcoming', [EventController::class, 'fetchUpcoming']);
    Route::patch('events/{id}/complete', [EventController::class, 'markAsCompleted']);
    Route::patch('events/{id}/participation', [EventController::class, 'confirmParticipation']);
    Route::get('events/{eventId}/reminders', [EventController::class, 'getReminders']);
    Route::post('events/{eventId}/reminders', [EventController::class, 'createReminder']);
    Route::delete('reminders/{reminderId}', [EventController::class, 'deleteReminder']);
    Route::get('events/export', [EventController::class, 'exportCalendar']);
    Route::get('events/export/ical', [EventController::class, 'exportToIcal']);
    Route::post('events/application-deadline', [EventController::class, 'createApplicationDeadline']);
    Route::post('events/payment-reminder', [EventController::class, 'createPaymentReminder']);
    Route::apiResource('events', EventController::class)->except([
        'index', // GET /events (remplacé par my-events, fetchByType, fetchByDateRange, fetchUpcoming)
        'show',  // GET /events/{event} (aucune route show directe, tout est custom)
    ]);

    // Simple Messaging System endpoints
    Route::prefix('messages')->group(function () {
        Route::get('/', [\App\Http\Controllers\MessageController::class, 'index']); // Lister tous les messages
        Route::post('/send-private', [\App\Http\Controllers\MessageController::class, 'sendPrivate']); // Envoyer message privé
        Route::post('/send-broadcast', [\App\Http\Controllers\MessageController::class, 'sendBroadcast']); // Envoyer message broadcast
        Route::get('/conversation/{userId}', [\App\Http\Controllers\MessageController::class, 'getConversation']); // Conversation avec un utilisateur
        Route::post('/mark-read', [\App\Http\Controllers\MessageController::class, 'markAsRead']); // Marquer comme lu
        Route::get('/unread-count', [\App\Http\Controllers\MessageController::class, 'getUnreadCount']); // Compter non lus
        Route::get('/contacts', [\App\Http\Controllers\MessageController::class, 'getContacts']); // Liste des contacts
        Route::get('/available-users', [\App\Http\Controllers\MessageController::class, 'getAvailableUsers']); // Utilisateurs disponibles pour nouvelle conversation
        Route::get('/my-counselor', [\App\Http\Controllers\MessageController::class, 'getMyCounselor']); // Info conseiller (étudiants seulement)
        Route::delete('/{id}', [\App\Http\Controllers\MessageController::class, 'destroy']); // Supprimer message
    });


});