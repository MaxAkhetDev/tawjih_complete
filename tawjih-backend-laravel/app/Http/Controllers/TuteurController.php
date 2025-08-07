<?php

namespace App\Http\Controllers;

use App\Models\Tuteur;
use App\Http\Requests\StoreTuteurRequest;
use App\Http\Requests\UpdateTuteurRequest;
use Illuminate\Http\Request;

class TuteurController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Tuteur::all());
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $req)
    {
        $tut = $req->validate([
            'id' => 'nullable',
            'relation'=>'required',
            'nom'=>'required',
            'nom_ar'=>'required',
            'prenom'=>'required',
            'prenom_ar'=>'required',
            'cin'=>'required',
            'profession_ar'=>'required',
            'profession_fr'=>'required',
            'tel'=>'required',
            'email'=>'nullable',
            'lieu_travail_fr'=>'required',
            'lieu_travail_ar'=>'required',
            'date_naiss'=>'required',
            'etudiant_id'=>'required'
        ]);

        if (isset($tut['id'])) {
            $tuteur = Tuteur::find($tut['id']);
            if (!$tuteur) {
                $tuteur = Tuteur::create($tut);
                $message = "Tuteur ajouté avec succès !";
            } else {
                $tuteur->update($tut);
                $message = "Tuteur modifié avec succès !";
            }
        } else {
            $tuteur = Tuteur::create($tut);
            $message = "Tuteur ajouté avec succès !";
        }

        return response()->json(
            [ 
                'status' => true,
                'message' => $message,
                'tuteur' => $tuteur
            ],200
        );
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $tuteur = Tuteur::where('etudiant_id', $id)->first();
        if (!$tuteur) {
            return response()->json(
                [ 
                    'status' => false,
                    'message' => "Aucun tuteur trouvé pour cet étudiant.",
                ],404
            );
        }
        return response()->json([ 
                    'status' => true,
                    'tuteur' => $tuteur
            ], 200);
    }
   

   /**
     * Update the specified resource in storage.
     */
    public function update(Request $req, Tuteur $tuteur)
    {
        $tut = $req->validate([
            'relation'=>'required',
            'nom'=>'required',
            'nom_ar'=>'required',
            'prenom'=>'required',
            'prenom_ar'=>'required',
            'cin'=>'required',
            'profession_ar'=>'required',
            'profession_fr'=>'required',
            'tel'=>'required',
            'email'=>'required',
            'lieu_travail_fr'=>'required',
            'lieu_travail_ar'=>'required',
            'date_naiss'=>'required'
        ]);
        
        $tuteur->update($tut);

        return response()->json(
            [ 
                'status' => true,
                'message' => "Tuteur modifié avec succès !",
            ],200
        );
    }


        /**
     * Récupère le tuteur à partir de l'id de l'étudiant.
     */
    public function getByEtudiantId($etudiant_id)
    {
        $tuteur = Tuteur::where('etudiant_id', $etudiant_id)->first();
        if (!$tuteur) {
            return response()->json([
                'status' => false,
                'message' => "Aucun tuteur trouvé pour cet étudiant.",
            ], 404);
        }
        return response()->json([
            'status' => true,
            'tuteur' => $tuteur
        ], 200);
    }

    /**
     * Met à jour le tuteur à partir de l'id de l'étudiant.
     */
    public function updateByEtudiantId(Request $req, $etudiant_id)
    {
        $tut = $req->validate([
            'relation'=>'required',
            'nom'=>'required',
            'nom_ar'=>'required',
            'prenom'=>'required',
            'prenom_ar'=>'required',
            'cin'=>'required',
            'profession_ar'=>'required',
            'profession_fr'=>'required',
            'tel'=>'required',
            'email'=>'required',
            'lieu_travail_fr'=>'required',
            'lieu_travail_ar'=>'required',
            'date_naiss'=>'required'
        ]);
        $tuteur = Tuteur::where('etudiant_id', $etudiant_id)->first();
        if (!$tuteur) {
            return response()->json([
                'status' => false,
                'message' => "Aucun tuteur trouvé pour cet étudiant.",
            ], 404);
        }
        $tuteur->update($tut);
        return response()->json([
            'status' => true,
            'message' => "Tuteur modifié avec succès !",
            'tuteur' => $tuteur
        ], 200);
    }



    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Tuteur $tuteur)
    {
        $tuteur->delete();
        return response()->json(
            [ 
                'status' => true,
                'message' => "Tuteur supprimé avec succès !",
            ],200
        );
    }
}
