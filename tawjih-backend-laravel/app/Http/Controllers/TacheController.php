<?php

namespace App\Http\Controllers;

use App\Models\Tache;
use Illuminate\Http\Request;

class TacheController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Tache::all());
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'titre' => 'required',
            'categorie' => 'required',
            'date_debut' => 'required',
            'date_fin' => 'required',
            'className' => 'required',
            'description' => 'required',
            'user_id' => 'required',
        ]);
        $tach = new Tache();
        $tach->titre = $request->titre;
        $tach->categorie = $request->categorie;
        $tach->date_debut = $request->date_debut;
        $tach->date_fin = $request->date_fin;
        $tach->className = $request->className;
        $tach->description = $request->description;
        $tach->user_id = 1;
        $tach->save();
        return response()->json($tach);
    }

    /**
     * Display the specified resource.
     */
    public function show(Tache $tach)
    {
        return response()->json($tach);
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Tache $tach)
    {
        $tc = $request->validate([
            'titre' => 'required',
            'categorie' => 'required',
            'date_debut' => 'required',
            'date_fin' => 'required',
            'className' => 'required',
            'description' => 'required',
            'user_id' => 'required',
        ]);
        $tach->update($tc);
        return response()->json($tach);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy( Tache $tach)
    {
        $tach->delete();
        return response()->json(['message' => 'tache supprimé']);
    }
}
