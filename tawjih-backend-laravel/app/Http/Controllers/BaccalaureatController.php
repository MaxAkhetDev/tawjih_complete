<?php

namespace App\Http\Controllers;

use App\Models\Baccalaureat;
use Illuminate\Http\Request;

class BaccalaureatController extends Controller

   
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Baccalaureat::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'etab_nom_1bac' => "required",
            'etab_adresse' => "required",
            'etab_nom_2bac' => "required",
            'etab_type' => "required",
            'filiere_1bac' => "required",
            'filiere_2bac' => "required",
            'option' => "required",
            'bac_type' => "required",
            'annee_1bac' => "required",
            'annee_2bac' => "required",
            'etudiant_id' => "required",

        ]);
        $bac = new Baccalaureat();
        $bac->etab_nom_1bac =  $request->etab_nom_1bac;
        $bac->etab_adresse =  $request->etab_adresse;
        $bac->etab_nom_2bac =  $request->etab_nom_2bac;
        $bac->etab_type =  $request->etab_type;
        $bac->filiere_1bac =  $request->filiere_1bac;
        $bac->filiere_2bac =  $request->filiere_2bac;
        $bac->option =  $request->option;
        $bac->bac_type =  $request->bac_type;
        $bac->annee_1bac =  $request->annee_1bac;
        $bac->annee_2bac =  $request->annee_2bac;
        $bac->etudiant_id =  $request->etudiant_id;
        $bac->save();
        // Baccalaureat::create($bac);
        return  response()->json(
            [
                'status' => true,
                'message' => "Bacc ajouté avec succès !",
                'id' => $bac->id,
            ],
            200
        );
    }

    /**
     * Display the specified resource.
     */
    public function show(Baccalaureat $baccalaureat)
    {
        return response()->json($baccalaureat);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Baccalaureat $baccalaureat)
    {
        $bac = $request->validate([
            'etab_nom_1bac' => "required",
            'etab_adresse' => "required",
            'etab_nom_2bac' => "required",
            'etab_type' => "required",
            'filiere_1bac' => "required",
            'filiere_2bac' => "required",
            'option' => "required",
            'bac_type' => "required",
            'annee_sc_1bac' => "required",
            'annee_sc_2bac' => "required",
            'etudiant_id' => "required",
        ]);
        $baccalaureat->update($bac);
        return response()->json($baccalaureat);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Baccalaureat $baccalaureat)
    {
        $baccalaureat->delete();
        return response()->json(['message' => "bacalauriat supprimé"]);
    }

     /**
     * Récupérer les baccalauréats d'un étudiant donné.
     */
    public function byEtudiant($etudiant_id)
    {
        $bacs = Baccalaureat::where('etudiant_id', $etudiant_id)->get();
        return response()->json($bacs);
    }
}
