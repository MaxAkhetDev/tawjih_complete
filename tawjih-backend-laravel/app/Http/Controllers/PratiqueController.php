<?php

namespace App\Http\Controllers;

use App\Models\Pratique;
use Illuminate\Http\Request;

class PratiqueController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Pratique::all());
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $pr = $request->validate([
            'etudiant_id' => 'required',
            'loisir_id' => 'required',
            'ordre_loisir' => 'required',
            'loisir_personalise' => 'required',
        ]);
        $created = Pratique::create($pr);
        return response()->json($created);
    }

    /**
     * Display the specified resource.
     */
    public function show(Pratique $pratique)
    {
        return response()->json($pratique);
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Pratique $pratique)
    {
        $pr = $request->validate([
            'etudiant_id' => 'required',
            'loisir_id' => 'required',
            'ordre_loisir' => 'required',
            'loisir_personalise' => 'required',
        ]);
        $pratique->update($pr);
        return response()->json($pratique);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Pratique $pratique)
    {
        $pratique->delete();
        return response()->json(['message' => "pratique supprimé"]);
    }
}
