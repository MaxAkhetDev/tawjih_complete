<?php

namespace App\Http\Controllers;

use App\Models\Baccalaureat;
use App\Models\Etudiant;
use App\Models\Parentmp;
use Illuminate\Http\Request;

class EtudiantController extends Controller{
    // Attribuer un conseiller à un étudiant (secrétaire uniquement)
    public function assignConseiller(Request $request, $etudiant_id)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'secretary') {
            return response()->json([
                'status' => false,
                'message' => 'Seul un secrétaire peut assigner un conseiller à un étudiant.'
            ], 403);
        }
        $request->validate([
            'conseiller_id' => 'required|exists:users,id'
        ]);
        $etudiant = Etudiant::findOrFail($etudiant_id);
        $etudiant->conseiller_id = $request->conseiller_id;
        $etudiant->save();
        return response()->json(['status' => true, 'message' => 'Conseiller attribué avec succès !']);
    }

    // Lister les étudiants d'un conseiller (admin, employé, secrétaire, conseiller)
    public function etudiantsDuConseiller(Request $request, $conseiller_id)
    {
        $user = $request->user();
        $allowedRoles = ['admin', 'employee', 'secretary', 'conseiller'];
        if (!$user || !in_array($user->role, $allowedRoles)) {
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
        $allowedRoles = ['admin', 'employee', 'secretary', 'conseiller'];
        if (!$user || !in_array($user->role, $allowedRoles)) {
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
                    "status" => false,
                    "message" => $th->getMessage(),
                ], 500
            );
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Etudiant $etudiant)
    {
        $bac = [];
        foreach ($etudiant->baccalaureats as $bc) {
            $bc->note;
            array_push($bac, $bc);
        }
        
        return
            response()->json(
                [
                    "etudiant" => $etudiant,
                    "parents"=>$etudiant->parentmps,
                    "tuteur"=>$etudiant->tuteur,
                    "baccalaureat"=>$etudiant->baccalaureats,
                ],
                200
            );
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Etudiant $etudiant)
    {
        $etu = $request->validate([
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
            'tel_ver' => 'required',
            'adresse_fr' => 'required',
            'adresse_ar' => 'required',
            'photo' => 'required',
            'taille_poids' => 'required',
            'taille_longueure' => 'required',
            'code_postale' => 'required',
            'couverture_medicale' => 'required',
            'carte_postal' => 'required',
            'compte_bancaire' => 'required',
            'handicap' => 'required',
            'identifiant_digitale_cs' => 'required',
            // 'user_id'=>'required',  

        ]);


        $etudiant->update($etu);


        return response()->json(
            [
                'status' => true,
                'message' => "Etudiant modifié avec succès !",
            ],
            200
        );
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Etudiant $etudiant)
    {
        $etudiant->delete();
        return response()->json(
            [
                'status' => true,
                'message' => "Etudiant supprimé avec succès !",
            ],
            200
        );
    }


    public function getEtudiantByUserId($id)
    {
        $etudiant = Etudiant::where('user_id', $id)->first();
        if ($etudiant) {
            return response()->json(
                [
                    'status' => true,
                    'etudiant' => $etudiant,
                    'parents' => $etudiant->parentmps,
                    'tuteur' => $etudiant->tuteur,
                    "baccalaureat" => $etudiant->baccalaureats,
                    // 'loisirs' => $etudiant->loisirs,
                    'langues' => $etudiant->langues,
                    'abonnements' => $etudiant->abonnements,
                ],
                200
            );
        } else {
            return response()->json(
                [
                    'status' => false,
                    'message' => "Aucun étudiant trouvé pour cet utilisateur.",
                ],
                404
            );
        }
    }

    public function getEtudiantByCne($cne)
    {
        $etudiant = Etudiant::where('cne', $cne)->first();
        if ($etudiant) {
            return response()->json(
                [
                    'status' => true,
                    'etudiant' => $etudiant,
                ],
                200
            );
        } else {
            return response()->json(
                [
                    'status' => false,
                    'message' => "Aucun étudiant trouvé avec ce CNE.",
                ],
                404
            );
        }
    }
    public function getEtudiantByCin($cin)
    {
        $etudiant = Etudiant::where('cin', $cin)->first();
        if ($etudiant) {
            return response()->json(
                [
                    'status' => true,
                    'etudiant' => $etudiant,
                ],
                200
            );
        } else {
            return response()->json(
                [
                    'status' => false,
                    'message' => "Aucun étudiant trouvé avec ce CIN.",
                ],
                404
            );
        }
    }
    public function getEtudiantByEmail($email)
    {
        $etudiant = Etudiant::where('email', $email)->first();
        if ($etudiant) {
            return response()->json(
                [
                    'status' => true,
                    'etudiant' => $etudiant,
                ],
                200
            );
        } else {
            return response()->json(
                [
                    'status' => false,
                    'message' => "Aucun étudiant trouvé avec cet email.",
                ],
                404
            );
        }
    }

    


}
