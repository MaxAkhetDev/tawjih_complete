<?php

namespace App\Http\Controllers;

use App\Models\Parentmp;
use Illuminate\Http\Request;

class PeremereController extends Controller
{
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
            "id_pere" => "nullable|integer",
            "id_mere" => "nullable|integer",
        ]);

        try {
            // Père
            if ($req->filled('id_pere')) {
                $pere = Parentmp::find($req->id_pere);
                if (!$pere) {
                    return response()->json([
                        'status' => false,
                        'message' => "Père non trouvé.",
                    ], 404);
                }
            } else {
                $pere = new Parentmp();
                $pere->relation = "pere";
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
            $pere->etudiant_id = $req->etudiant_id;
            $pere->save();

            // Mère
            if ($req->filled('id_mere')) {
                $mere = Parentmp::find($req->id_mere);
                if (!$mere) {
                    return response()->json([
                        'status' => false,
                        'message' => "Mère non trouvée.",
                    ], 404);
                }
            } else {
                $mere = new Parentmp();
                $mere->relation = "mere";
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
            $mere->etudiant_id = $req->etudiant_id;
            $mere->save();

            return response()->json(
                [ 
                    'status' => true,
                    'pere' => $pere,
                    'mere' => $mere,
                    'message' => "Père et mère ajoutés/mis à jour avec succès !",
                ],200
            );

        } catch (\Throwable $th) {
            return response()->json(
                [ 
                    'status' => false,
                    'message' => $th->getMessage(),
                ],400
            );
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
