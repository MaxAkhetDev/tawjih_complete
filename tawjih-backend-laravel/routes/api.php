<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AbonementController;
use App\Http\Controllers\AbonnementController;
use App\Http\Controllers\ActiviteController;
use App\Http\Controllers\ArticleController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BacalauriatController;
use App\Http\Controllers\BaccalaureatController;
use App\Http\Controllers\BacnoteController;
use App\Http\Controllers\BrancheController;
use App\Http\Controllers\CandidatureController;
use App\Http\Controllers\EtudiantController;
use App\Http\Controllers\FichierController;
use App\Http\Controllers\LangueController;
use App\Http\Controllers\LoisirController;
use App\Http\Controllers\NoteController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\OffreController;
use App\Http\Controllers\OptionController;
use App\Http\Controllers\ParentmpController;
use App\Http\Controllers\ParleController;
use App\Http\Controllers\PeremereController;
use App\Http\Controllers\PratiqueController;
use App\Http\Controllers\SupinfoController;
use App\Http\Controllers\TacheController;
use App\Http\Controllers\TestController;
use App\Http\Controllers\TuteurController;
use App\Http\Controllers\UniversiteController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\VilleController;




Route::apiResource('tests',TestController::class);
Route::apiResource('abonnements',AbonnementController::class);
Route::get('/abonnements/etudiant/{id}',[AbonnementController::class, 'getByEtdId']);
// Route::apiResource('activites',ActiviteController::class);
Route::apiResource('articles',ArticleController::class);

Route::post('/articles/{id}',[ArticleController::class,'update']);
Route::put('/articles/{id}',[ArticleController::class,'update']);


Route::apiResource('baccalaureats',BaccalaureatController::class);
Route::apiResource('branches',BrancheController::class);
// Route::apiResource('candidatures',CandidatureController::class);
Route::get('/candidatures/{etudiant_id}', [CandidatureController::class, 'index']);
Route::get('/options', [CandidatureController::class, 'getOptions']);
Route::post('/candidatures', [CandidatureController::class, 'store']);
Route::get('/candidatures/show/{candidature}', [CandidatureController::class, 'show']);
Route::put('/candidatures/{candidature}', [CandidatureController::class, 'update']);
Route::delete('/candidatures/{candidature}', [CandidatureController::class, 'destroy']);
// Route::apiResource('diplomes',DiplomeController::class);
// Route::apiResource('distinctions',DistinctionController::class);
Route::apiResource('etudiants',EtudiantController::class);
Route::get('/user/etudiants/{id}', [EtudiantController::class, 'getEtudiantByUserId']);

Route::apiResource('fichiers',FichierController::class);
// Route::apiResource('gain',GainController::class);
Route::apiResource('langues',LangueController::class);
Route::apiResource('loisirs',LoisirController::class);
// Route::apiResource('loisiretu',LoisirEtuController::class);

Route::apiResource('notifications',NotificationController::class);

// Route::apiResource('obtenus',ObtenuController::class);

Route::apiResource('offres',OffreController::class)->middleware('auth:sanctum');
Route::apiResource('options',OptionController::class);
Route::apiResource('parentmps',ParentmpController::class);
Route::apiResource('parles',ParleController::class);
Route::apiResource('pratiques',PratiqueController::class);
Route::apiResource('taches',TacheController::class);
Route::apiResource('tuteurs',TuteurController::class);
Route::apiResource('universites',UniversiteController::class);
// Route::apiResource('utilisateur',UtilisateurController::class);
Route::apiResource('villes',VilleController::class);
Route::apiResource('users',UserController::class);
Route::apiResource('notes',NoteController::class);


Route::post('bacnotes',[BacnoteController::class,"store"]);
Route::get('bacnotes/{id}',[BacnoteController::class,"show"]);
Route::post('peremere',[PeremereController::class,"store"]);
Route::get('peremere/{id}',[PeremereController::class,"show"]);




Route::post('supinfo',[SupinfoController::class,"store"]);
Route::get('supinfo/{id}',[SupinfoController::class,"getByEtudiantId"]);


Route::get('/notifications', [NotificationController::class, 'index']);

// Attribution d'un conseiller à un étudiant
Route::post('/etudiants/{id}/assign-conseiller', [EtudiantController::class, 'assignConseiller']);
// Lister tous les conseillers
Route::get('/conseillers', [UserController::class, 'getConseillers']);
// Lister les étudiants d'un conseiller
Route::get('/conseillers/{id}/etudiants', [EtudiantController::class, 'etudiantsDuConseiller']);


Route::post('/register' , [AuthController::class , 'register']);
Route::post('/login' , [AuthController::class , 'login']);
Route::middleware('auth:sanctum')->get('/user', [AuthController::class, 'me']);
Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);

