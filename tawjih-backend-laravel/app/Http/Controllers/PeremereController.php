<?php

namespace App\Http\Controllers;

use App\Models\Parentmp;
use Illuminate\Http\Request;

class PeremereController extends Controller
{
    // Création des parents (si aucun n'existe pour l'étudiant)
    public function store(Request $req){
        $pr = $req->validate([
            "pere_vivant"=>"required",
            "nom_pere"=>"required",
            "nom_ar_pere"=>"required",
            "prenom_pere"=>"required",
            "prenom_ar_pere"=>"required",
            "cin_pere"=>"required",
            "profession_pere"=>"required",
            "profession_ar_pere"=>"required",
            "tel_pere"=>"required",
            "email_pere"=>"nullable",
            "lieu_travail_pere"=>"required",
            "lieu_ar_pere"=>"required",
            "date_naiss_pere"=>"required",
            "mere_vivant"=>"required",
            "nom_mere"=>"required",
            "nom_ar_mere"=>"required",
            "prenom_mere"=>"required",
            "prenom_ar_mere"=>"required",
            "cin_mere"=>"required",
            "profession_mere"=>"required",
            "profession_ar_mere"=>"required",
            "tel_mere"=>"required",
            "email_mere"=>"nullable",
            "lieu_travail_mere"=>"required",
            "lieu_ar_mere"=>"required",
            "date_naiss_mere"=>"required",
            "etudiant_id"=>"required",
        ]);
        try {
            // Vérifier qu'il n'existe pas déjà un père ou une mère pour cet étudiant
            $pereExists = Parentmp::where('etudiant_id', $req->etudiant_id)->where('relation', 'pere')->exists();
            $mereExists = Parentmp::where('etudiant_id', $req->etudiant_id)->where('relation', 'mere')->exists();
            if ($pereExists || $mereExists) {
                return response()->json([
                    'status' => false,
                    'message' => "Un parent existe déjà pour cet étudiant. Utilisez la route update.",
                ], 409);
            }
            // Création père
            $pere = new Parentmp();
            $pere->relation = "pere";
            $pere->parent_vivant = $req->pere_vivant;
            $pere->nom = $req->nom_pere;
            $pere->nom_ar = $req->nom_pere;
            $pere->prenom = $req->prenom_pere;
            $pere->prenom_ar = $req->prenom_ar_pere;
            $pere->cin = $req->cin_pere;
            $pere->profession_ar = $req->profession_ar_pere;
            $pere->profession_fr = $req->profession_pere;
            $pere->email = $req->email_pere;
            $pere->tel = $req->tel_pere;
            $pere->lieu_travail_fr = $req->lieu_travail_pere;
            $pere->lieu_travail_ar = $req->lieu_ar_pere;
            $pere->date_naiss = $req->date_naiss_pere;
            $pere->etudiant_id = $req->etudiant_id;
            $pere->save();
            // Création mère
            $mere = new Parentmp();
            $mere->relation = "mere";
            $mere->parent_vivant = $req->mere_vivant;
            $mere->nom = $req->nom_mere;
            $mere->nom_ar = $req->nom_mere;
            $mere->prenom = $req->prenom_mere;
            $mere->prenom_ar = $req->prenom_ar_mere;
            $mere->cin = $req->cin_mere;
            $mere->profession_ar = $req->profession_ar_mere;
            $mere->profession_fr = $req->profession_mere;
            $mere->email = $req->email_mere;
            $mere->tel = $req->tel_mere;
            $mere->lieu_travail_fr = $req->lieu_travail_mere;
            $mere->lieu_travail_ar = $req->lieu_ar_mere;
            $mere->date_naiss = $req->date_naiss_mere;
            $mere->etudiant_id = $req->etudiant_id;
            $mere->save();
            return response()->json([
                'status' => true,
                'pere' => $pere,
                'mere' => $mere,
                'message' => "Père et mère créés avec succès !",
            ], 201);
        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => $th->getMessage(),
            ], 400);
        }
    }

    // Mise à jour des parents existants
    public function update(Request $req){
        $pr = $req->validate([
            "pere_vivant"=>"required",
            "nom_pere"=>"required",
            "nom_ar_pere"=>"required",
            "prenom_pere"=>"required",
            "prenom_ar_pere"=>"required",
            "cin_pere"=>"required",
            "profession_pere"=>"required",
            "profession_ar_pere"=>"required",
            "tel_pere"=>"required",
            "email_pere"=>"nullable",
            "lieu_travail_pere"=>"required",
            "lieu_ar_pere"=>"required",
            "date_naiss_pere"=>"required",
            "mere_vivant"=>"required",
            "nom_mere"=>"required",
            "nom_ar_mere"=>"required",
            "prenom_mere"=>"required",
            "prenom_ar_mere"=>"required",
            "cin_mere"=>"required",
            "profession_mere"=>"required",
            "profession_ar_mere"=>"required",
            "tel_mere"=>"required",
            "email_mere"=>"nullable",
            "lieu_travail_mere"=>"required",
            "lieu_ar_mere"=>"required",
            "date_naiss_mere"=>"required",
            "etudiant_id"=>"required",
        ]);
        try {
            // Update père
            $pere = Parentmp::where('etudiant_id', $req->etudiant_id)->where('relation', 'pere')->first();
            if (!$pere) {
                return response()->json([
                    'status' => false,
                    'message' => "Aucun père trouvé pour cet étudiant.",
                ], 404);
            }
            $pere->parent_vivant = $req->pere_vivant;
            $pere->nom = $req->nom_pere;
            $pere->nom_ar = $req->nom_pere;
            $pere->prenom = $req->prenom_pere;
            $pere->prenom_ar = $req->prenom_ar_pere;
            $pere->cin = $req->cin_pere;
            $pere->profession_ar = $req->profession_ar_pere;
            $pere->profession_fr = $req->profession_pere;
            $pere->email = $req->email_pere;
            $pere->tel = $req->tel_pere;
            $pere->lieu_travail_fr = $req->lieu_travail_pere;
            $pere->lieu_travail_ar = $req->lieu_ar_pere;
            $pere->date_naiss = $req->date_naiss_pere;
            $pere->save();
            // Update mère
            $mere = Parentmp::where('etudiant_id', $req->etudiant_id)->where('relation', 'mere')->first();
            if (!$mere) {
                return response()->json([
                    'status' => false,
                    'message' => "Aucune mère trouvée pour cet étudiant.",
                ], 404);
            }
            $mere->parent_vivant = $req->mere_vivant;
            $mere->nom = $req->nom_mere;
            $mere->nom_ar = $req->nom_mere;
            $mere->prenom = $req->prenom_mere;
            $mere->prenom_ar = $req->prenom_ar_mere;
            $mere->cin = $req->cin_mere;
            $mere->profession_ar = $req->profession_ar_mere;
            $mere->profession_fr = $req->profession_mere;
            $mere->email = $req->email_mere;
            $mere->tel = $req->tel_mere;
            $mere->lieu_travail_fr = $req->lieu_travail_mere;
            $mere->lieu_travail_ar = $req->lieu_ar_mere;
            $mere->date_naiss = $req->date_naiss_mere;
            $mere->save();
            return response()->json([
                'status' => true,
                'pere' => $pere,
                'mere' => $mere,
                'message' => "Père et mère mis à jour avec succès !",
            ], 200);
        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => $th->getMessage(),
            ], 400);
        }
    }


    public function show($id)
    {
        $pere = Parentmp::where('etudiant_id', $id)->where('relation', 'pere')->first();
        $mere = Parentmp::where('etudiant_id', $id)->where('relation', 'mere')->first();
        logger()->info("Recherche des parents pour l'étudiant avec ID: $id",
            ['mere' => $mere, 'pere' => $pere]
        );

        if (!$pere && !$mere) {
            return response()->json([
                'status' => false,
                'message' => "Aucun parent trouvé pour cet étudiant.",
            ], 404);
        }

        return response()->json([
            'status' => true,
            'pere' => $pere,
            'mere' => $mere,
        ], 200);
    }
}
