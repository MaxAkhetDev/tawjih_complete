<?php

namespace App\Http\Controllers;

use App\Models\Etudiant;
use App\Models\Parentmp;
use Illuminate\Http\Request;
use Mockery\Undefined;

class ParentmpController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $req )
    {
        return Parentmp::all();
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $pr = $request->validate([
            'id' => 'sometimes|exists:parentmps,id',
            'parent_vivant' => 'required',
            'relation' => 'required',
            'nom' => 'required',
            'nom_ar' => 'required',
            'prenom' => 'required',
            'prenom_ar' => 'required',
            'cin' => 'required',
            'profession_ar' => 'required',
            'profession_fr' => 'required',
            'email' => 'required',
            'tel' => 'required',
            'lieu_travail_fr' => 'required',
            'lieu_travail_ar' => 'required',
            'date_naiss' => 'required',
            'etudiant_id' => 'required',
        ]);

        if (isset($pr['id'])) {
            $parent = Parentmp::find($pr['id']);
            $parent->update($pr);
            $message = "Parent mis à jour avec succès !";
        } else {
            $parent = Parentmp::create($pr);
            $message = "Parent ajouté avec succès !";
        }

        return response()->json([
            'status' => true,
            'message' => $message,
            'parent' => $parent
        ], 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(Parentmp $parentmp)
    {
        return $parentmp;
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Parentmp $parentmp)
    {
        $pr = $request->validate([
            'parent_vivant' => 'required',
            'relation' => 'required',
            'nom' => 'required',
            'nom_ar' => 'required',
            'prenom' => 'required',
            'prenom_ar' => 'required',
            'cin' => 'required',
            'profession_ar' => 'required',
            'profession_fr' => 'required',
            'email' => 'required',
            'tel' => 'required',
            'lieu_travail_fr' => 'required',
            'lieu_travail_ar' => 'required',
            'date_naiss' => 'required',
            'etudiant_id' => 'required',
        ]);
        $parentmp->update($pr);
        return response()->json(
            [ 
                'status' => true,
                'message' => "Parent modifié avec succès !",
            ],200
        );
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Parentmp $parentmp)
    {
        $parentmp->delete();
        return response()->json(
            [ 
                'status' => true,
                'message' => "Parent supprimé avec succès !",
            ],200
        );
    }
}
