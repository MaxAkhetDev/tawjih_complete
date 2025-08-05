<?php

namespace App\Http\Controllers;

use App\Models\Branche;

use Illuminate\Http\Request;

class BrancheController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Branche::all());
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $req)
    {

        $br = $req->validate([
            'nom_ar'=> "required",
            'nom_fr'=> "required",
            'description_fr'=> "required",
            'description_ar'=> "required",
            'niveau'=> "required",
            'domaine_ar'=> "required",
            'domaine_fr'=> "required",
            'specialite_ar'=> "required",
            'specialite_fr'=> "required",
     
        ]);


        $branche = Branche::create($br);
        return response()->json($branche, 201);
    }

    /**
     * Display the specified resource.
     */

    public function show(Branche $branch)
    {
        return $branch;
    }


 
    /**
     * Update the specified resource in storage.
     */
    public function update(Request $req, Branche $branch)
    {
        $br = $req->validate([
            'nom_ar'=> "required",
            'nom_fr'=> "required",
            'description_fr'=> "required",
            'description_ar'=> "required",
            'niveau'=> "required",
        
     
            'domaine_ar'=> "required",
            'domaine_fr'=> "required",
            'specialite_ar'=> "required",
            'specialite_fr'=> "required",
        ]);

        $branch->update($br);
        return response()->json($branch);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Branche $branch)
    {
        $branch->delete();
        return response()->json(['message' => "branche supprimé"]);
    }
}
