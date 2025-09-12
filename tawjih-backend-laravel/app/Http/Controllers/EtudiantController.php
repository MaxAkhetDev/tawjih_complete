<?php

namespace App\Http\Controllers;

use App\Models\Baccalaureat;
use App\Models\Etudiant;
use App\Models\Parentmp;
use App\Models\User;
use App\Services\AdminNotificationService;
use Illuminate\Http\Request;

class EtudiantController extends Controller{
    // Attribuer un conseiller à un étudiant (secrétaire et admin uniquement)
    public function assignConseiller(Request $request, $etudiant_id)
    {
        $user = $request->user();
        if (!$user || ! $user->hasAnyRole(['admin', 'secretaire'])) {
            return response()->json([
                'status' => false,
                'message' => 'Seul un secrétaire ou l\'admin peut assigner un conseiller à un étudiant.'
            ], 403);
        }
        $request->validate([
            'conseiller_id' => 'required|exists:users,id'
        ]);
        $etudiant = Etudiant::findOrFail($etudiant_id);
        $etudiant->conseiller_id = $request->conseiller_id;
        $etudiant->save();

        // Récupérer le conseiller assigné et envoyer les notifications
        $conseiller = User::findOrFail($request->conseiller_id);
        try {
            AdminNotificationService::conseillerAssigned($user, $etudiant, $conseiller);
        } catch (\Exception $e) {
            \Log::error('Erreur lors de l\'envoi des notifications d\'assignation: ' . $e->getMessage());
        }

        return response()->json(['status' => true, 'message' => 'Conseiller attribué avec succès !']);
    }

    // Lister les étudiants d'un conseiller (admin, employé, secrétaire, conseiller)
    public function etudiantsDuConseiller(Request $request, $conseiller_id)
    {
        $user = $request->user();
        $allowedRoles = ['admin', 'employee', 'secretaire'];
        if (!$user || ! $user->hasAnyRole($allowedRoles)) {
            return response()->json([
                'status' => false,
                'message' => "Accès refusé."
            ], 403);
        }
        $etudiants = Etudiant::where('conseiller_id', $conseiller_id)->get();
        return response()->json(['etudiants' => $etudiants]);
    }

    // Voir le conseiller d'un étudiant (admin, employé, secrétaire, conseiller)
    public function conseillerDeEtudiant(Request $request, $etudiant_id)
    {
        $user = $request->user();
        $allowedRoles = ['admin', 'employee', 'secretaire'];
        if (!$user || ! $user->hasAnyRole($allowedRoles)) {
            return response()->json([
                'status' => false,
                'message' => "Accès refusé."
            ], 403);
        }
        $etudiant = Etudiant::findOrFail($etudiant_id);
        $conseiller = $etudiant->conseiller;
        return response()->json(['conseiller' => $conseiller]);
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // $etuds=Etudiant::with(["offres"])->get();
        // $list=[];
        // foreach ($etuds as $et) {
        //     $et->parentmps();
        //     array_push($list,$et);
        // }
        return Etudiant::with(["offres","parentmps","tuteur","conseiller"])->get();
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nom' => 'required',
            'prenom' => 'required',
            'nom_ar' => 'required',
            'prenom_ar' => 'required',
            'cne' => 'required',
            'cin' => 'required',
            'dfv_cin' => 'required',
            'date_naissance' => 'required',
            'genre' => 'required',
            'lieu_naissance_fr' => 'required',
            'lieu_naissance_ar' => 'required',
            'ville_ar' => 'required',
            'ville_fr' => 'required',
            'email' => 'required',
            'email_mdp' => 'required',
            'email_aca' => 'required',
            'email_aca_mdp' => 'required',
            'tel' => 'required',
            'tel_fixe' => 'required',
            'tel_sec' => 'required',
            'tel_verf' => 'required',
            'adresse_fr' => 'required',
            'adresse_ar' => 'required',
            'taille_poids' => 'required',
            'taille_longueure' => 'required',
            'code_postale' => 'required',
            'couverture_medicale' => 'required',
            'carte_postal' => 'required',
            'compte_bancaire' => 'required',
            'handicap' => 'nullable',
            'identifiant_digitale_cs' => 'required',
            'date_creation' => 'required',
            'user_id' => 'nullable',
            'id' => 'nullable',
        ]);

        if ($request->id) {
            $etu = Etudiant::find($request->id);
            if (!$etu) {
                return response()->json(
                    [
                        'status' => false,
                        'message' => "Etudiant non trouvé !",
                    ],
                    404
                );
            }
        } else {
            $etu = new Etudiant();
        }

        $etu->nom = $request->nom;
        $etu->prenom = $request->prenom;
        $etu->nom_ar = $request->nom_ar;
        $etu->prenom_ar = $request->prenom_ar;
        $etu->cne = $request->cne;
        $etu->cin = $request->cin;
        $etu->dfv_cin = date("Y-m-d", strtotime($request->dfv_cin));
        $etu->date_naissance = date("Y-m-d", strtotime($request->date_naissance));
        $etu->genre = $request->genre;
        $etu->lieu_naissance_fr = $request->lieu_naissance_fr;
        $etu->lieu_naissance_ar = $request->lieu_naissance_ar;
        $etu->ville_ar = $request->ville_ar;
        $etu->ville_fr = $request->ville_fr;
        $etu->email = $request->email;
        $etu->email_mdp = $request->email_mdp;
        $etu->email_aca = $request->email_aca;
        $etu->email_aca_mdp = $request->email_aca_mdp;
        $etu->tel = $request->tel;
        $etu->tel_fixe = $request->tel_fixe;
        $etu->tel_sec = $request->tel_sec;
        $etu->tel_verf = $request->tel_verf;
        $etu->adresse_fr = $request->adresse_fr;
        $etu->adresse_ar = $request->adresse_ar;
        $etu->taille_poids = (float)$request->taille_poids;
        $etu->taille_longueure = (float)$request->taille_longueure;
        $etu->code_postale = (int)$request->code_postale;
        $etu->couverture_medicale = $request->couverture_medicale;
        $etu->carte_postal = (int)$request->carte_postal;
        $etu->compte_bancaire = (int)$request->compte_bancaire;
        $etu->handicap = $request->handicap;
        $etu->user_id = $request->user_id;
        $etu->identifiant_digitale_cs = $request->identifiant_digitale_cs;
        $etu->date_creation = $request->date_creation;

        // Bloc 1: Handle photo upload with meaningful filename
        if ($request->hasFile('photo')) {
            $photoFile = $request->file('photo');
            $photoName = 'photo_' . $etu->cne . '_' . time() . '.' . $photoFile->getClientOriginalExtension();
            $etu->photo = $photoFile->storeAs("Etudiants/etudiant_" . $request->date_creation, $photoName, 'public');
        }

        // Bloc 2: Handle cin_recto upload with meaningful filename
        if ($request->hasFile('cin_recto')) {
            $cinRectoFile = $request->file('cin_recto');
            $cinRectoName = 'cin_recto_' . $etu->cne . '_' . time() . '.' . $cinRectoFile->getClientOriginalExtension();
            $etu->cin_recto = $cinRectoFile->storeAs("Etudiants/etudiant_" . $request->date_creation, $cinRectoName, 'public');
        }

        // Bloc 3: Handle cin_verso upload with meaningful filename
        if ($request->hasFile('cin_verso')) {
            $cinVersoFile = $request->file('cin_verso');
            $cinVersoName = 'cin_verso_' . $etu->cne . '_' . time() . '.' . $cinVersoFile->getClientOriginalExtension();
            $etu->cin_verso = $cinVersoFile->storeAs("Etudiants/etudiant_" . $request->date_creation, $cinVersoName, 'public');
        }

        try {
            $etu->save();
            return response()->json(
                [
                    'status' => true,
                    'message' => "Etudiant ajouté avec succès !",
                    'id' => $etu->id,
                    'etudiant' => $etu,
                ],
                200
            );
        } catch (\Throwable $th) {
            return response()->json(
                [
                    'status' => false,
                    'message' => "Erreur d'ajout !",
                    'error' => $th,
                ],
                500
            );
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return Etudiant::find($id);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'nom' => 'required',
            'prenom' => 'required',
            'nom_ar' => 'required',
            'prenom_ar' => 'required',
            'cne' => 'required',
            'cin' => 'required',
            'dfv_cin' => 'required',
            'date_naissance' => 'required',
            'genre' => 'required',
            'lieu_naissance_fr' => 'required',
            'lieu_naissance_ar' => 'required',
            'ville_ar' => 'required',
            'ville_fr' => 'required',
            'email' => 'required',
            'email_mdp' => 'required',
            'email_aca' => 'required',
            'email_aca_mdp' => 'required',
            'tel' => 'required',
            'tel_fixe' => 'required',
            'tel_sec' => 'required',
            'tel_verf' => 'required',
            'adresse_fr' => 'required',
            'adresse_ar' => 'required',
            'taille_poids' => 'required',
            'taille_longueure' => 'required',
            'code_postale' => 'required',
            'couverture_medicale' => 'required',
            'carte_postal' => 'required',
            'compte_bancaire' => 'required',
            'handicap' => 'nullable',
            'user_id' => 'nullable',
            'id' => 'nullable',
        ]);

        $etu = Etudiant::find($id);
        $etu->nom = $request->nom;
        $etu->prenom = $request->prenom;
        $etu->nom_ar = $request->nom_ar;
        $etu->prenom_ar = $request->prenom_ar;
        $etu->cne = $request->cne;
        $etu->cin = $request->cin;
        $etu->dfv_cin = $request->dfv_cin;
        $etu->date_naissance = $request->date_naissance;
        $etu->genre = $request->genre;
        $etu->lieu_naissance_fr = $request->lieu_naissance_fr;
        $etu->lieu_naissance_ar = $request->lieu_naissance_ar;
        $etu->ville_ar = $request->ville_ar;
        $etu->ville_fr = $request->ville_fr;
        $etu->email = $request->email;
        $etu->email_mdp = $request->email_mdp;
        $etu->email_aca = $request->email_aca;
        $etu->email_aca_mdp = $request->email_aca_mdp;
        $etu->tel = $request->tel;
        $etu->tel_fixe = $request->tel_fixe;
        $etu->tel_sec = $request->tel_sec;
        $etu->tel_verf = $request->tel_verf;
        $etu->adresse_fr = $request->adresse_fr;
        $etu->adresse_ar = $request->adresse_ar;
        $etu->taille_poids = (float)$request->taille_poids;
        $etu->taille_longueure = (float)$request->taille_longueure;
        $etu->code_postale = (int)$request->code_postale;
        $etu->couverture_medicale = $request->couverture_medicale;
        $etu->carte_postal = (int)$request->carte_postal;
        $etu->compte_bancaire = (int)$request->compte_bancaire;
        $etu->handicap = $request->handicap;
        $etu->user_id = $request->user_id;

        $etu->save();

        return ["status"=>true,"message"=>"Etudiant modifié avec succès !"];
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $etu = Etudiant::find($id);
        $etu->delete();
        return ["status"=>true,"message"=>"Etudiant supprimé avec succès !"];
    }

    // Récupérer un étudiant par son user_id
    public function getEtudiantByUserId(string $userId)
    {
        $etudiant = Etudiant::with(['parentmps','tuteur','baccalaureats','langues','abonnements'])
            ->where('user_id', $userId)
            ->first();

        if (!$etudiant) {
            return response()->json(['message' => 'Etudiant non trouvé'], 404);
        }

        // Récupérer les loisirs via la table pratiques -> loisir
        $loisirs = \App\Models\Pratique::with('loisir')
            ->where('etudiant_id', $etudiant->id)
            ->get()
            ->pluck('loisir')
            ->filter()
            ->values();

        // Optionnel: éviter de dupliquer les relations dans l'objet principal
        $etudiantClean = (clone $etudiant)->makeHidden(['parentmps','tuteur','baccalaureats','langues','abonnements']);

        return response()->json([
            'etudiant'      => $etudiantClean,
            'parents'       => $etudiant->parentmps,
            'tuteur'        => $etudiant->tuteur,
            'baccalaureat'  => $etudiant->baccalaureats,
            'loisirs'       => $loisirs,
            'langues'       => $etudiant->langues,
            'abonnements'   => $etudiant->abonnements,
        ]);
    }

    /**
     * Calculer le pourcentage de complétude du profil étudiant
     */
    public function getProfileCompletionPercentage(Request $request, $etudiant_id)
    {
        try {
            $user = $request->user();
            
            // Vérifier les permissions
            if (!$user || !$user->hasAnyRole(['admin', 'employee', 'secretaire', 'etudiant'])) {
                return response()->json([
                    'status' => false,
                    'message' => 'Accès non autorisé.'
                ], 403);
            }

            // Si c'est un étudiant, il ne peut voir que son propre profil
            if ($user->hasRole('etudiant')) {
                $etudiantUser = Etudiant::where('user_id', $user->id)->first();
                if (!$etudiantUser || $etudiantUser->id != $etudiant_id) {
                    return response()->json([
                        'status' => false,
                        'message' => 'Vous ne pouvez voir que votre propre profil.'
                    ], 403);
                }
            }

            // Récupérer l'étudiant avec ses relations
            $etudiant = Etudiant::with(['parentmps', 'tuteur', 'baccalaureats'])
                                ->findOrFail($etudiant_id);
            
            // Critères de complétude (4 sections = 25% chacune)
            $completion = [];
            $totalSections = 4;
            $completedSections = 0;

            // 1. Informations personnelles (nom, prenom, nom_ar, prenom_ar de l'étudiant)
            $personalInfoComplete = !empty($etudiant->nom) && 
                                  !empty($etudiant->prenom) && 
                                  !empty($etudiant->nom_ar) && 
                                  !empty($etudiant->prenom_ar);
            
            $completion['personal_info'] = [
                'completed' => $personalInfoComplete,
                'details' => [
                    'nom' => !empty($etudiant->nom),
                    'prenom' => !empty($etudiant->prenom),
                    'nom_ar' => !empty($etudiant->nom_ar),
                    'prenom_ar' => !empty($etudiant->prenom_ar)
                ]
            ];
            
            if ($personalInfoComplete) $completedSections++;

            // 2. Parents (au moins un parent dans parentmps)
            $parentsComplete = $etudiant->parentmps && $etudiant->parentmps->count() > 0;
            
            $completion['parents'] = [
                'completed' => $parentsComplete,
                'count' => $etudiant->parentmps ? $etudiant->parentmps->count() : 0
            ];
            
            if ($parentsComplete) $completedSections++;

            // 3. Tuteur
            $tuteurComplete = $etudiant->tuteur !== null;
            
            $completion['tuteur'] = [
                'completed' => $tuteurComplete,
                'has_tuteur' => $tuteurComplete
            ];
            
            if ($tuteurComplete) $completedSections++;

            // 4. Baccalauréat (au moins un bac enregistré)
            $bacComplete = $etudiant->baccalaureats && $etudiant->baccalaureats->count() > 0;
            
            $completion['baccalaureat'] = [
                'completed' => $bacComplete,
                'count' => $etudiant->baccalaureats ? $etudiant->baccalaureats->count() : 0
            ];
            
            if ($bacComplete) $completedSections++;

            // Calcul du pourcentage
            $percentage = round(($completedSections / $totalSections) * 100, 1);

            return response()->json([
                'status' => true,
                'data' => [
                    'etudiant_id' => $etudiant->id,
                    'etudiant_name' => $etudiant->prenom . ' ' . $etudiant->nom,
                    'etudiant_name_ar' => $etudiant->prenom_ar . ' ' . $etudiant->nom_ar,
                    'completion_percentage' => $percentage,
                    'completed_sections' => $completedSections,
                    'total_sections' => $totalSections,
                    'is_complete' => $percentage == 100,
                    'sections' => $completion,
                    'missing_sections' => array_keys(array_filter($completion, function($section) {
                        return !$section['completed'];
                    }))
                ]
            ]);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors du calcul de complétude du profil.',
                'error' => $th->getMessage()
            ], 500);
        }
    }
}
