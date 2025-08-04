<?php

namespace App\Http\Controllers;

use App\Models\Loisir;
use Illuminate\Http\Request;

class LoisirController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $loisirs = Loisir::where("nom_fr", "!=", "autre")->get();
        return response()->json([
            'status' => true,
            'loisirs' => $loisirs
        ], 200);
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $ls = $request->validate([
            'nom_ar' => 'required',
            'nom_fr' => 'required'
        ]);
        $loisir = Loisir::create($ls);
        return response()->json([
            'status' => true,
            'message' => 'Loisir ajouté avec succès !',
            'loisir' => $loisir
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Loisir $loisir)
    {
        return response()->json([
            'status' => true,
            'loisir' => $loisir
        ], 200);
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Loisir $loisir)
    {
        $ls = $request->validate([
            'nom_ar' => 'required',
            'nom_fr' => 'required'
        ]);
        $loisir->update($ls);
        return response()->json([
            'status' => true,
            'message' => 'Loisir modifié avec succès !',
            'loisir' => $loisir
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Loisir $loisir)
    {
        $loisir->delete();
        return response()->json([
            'status' => true,
            'message' => 'Loisir supprimé avec succès !'
        ], 200);
    }
}
