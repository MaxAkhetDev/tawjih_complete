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
        return Ville::all();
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

        Ville::create($vl);

        return $vl;

    }

    /**
     * Display the specified resource.
     */
    public function show(Ville $ville)
    {
        return $ville;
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

        return $vl;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Ville $ville)
    {
        $ville->delete();
        return ['message' => "ville supprimé"];
    }
}
