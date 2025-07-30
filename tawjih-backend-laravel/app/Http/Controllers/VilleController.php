<?php

namespace App\Http\Controllers;

use App\Models\Ville;
use Illuminate\Http\Request;

class VilleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Ville::all());
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $vl = $request->validate([
            'nom_fr' => 'required',
            'nom_ar' => 'required',
            'region_ar' => 'required',
            'region_fr' => 'required',
            'pays_ar' => 'required',
            'pays_fr' => 'required',
        ]);
        $ville = Ville::create($vl);
        return response()->json($ville);
    }

    /**
     * Display the specified resource.
     */
    public function show(Ville $ville)
    {
        return response()->json($ville);
    }

    

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Ville $ville)
    {
        $vl = $request->validate([
            'nom_fr' => 'required',
            'nom_ar' => 'required',
            'region_ar' => 'required',
            'region_fr' => 'required',
            'pays_ar' => 'required',
            'pays_fr' => 'required',
        ]);
        $ville->update($vl);
        return response()->json($ville);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Ville $ville)
    {
        $ville->delete();
        return response()->json(['message' => "ville supprimé"]);
    }
}
